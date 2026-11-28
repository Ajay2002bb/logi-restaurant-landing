#!/usr/bin/env python3
"""Local reservation-request receiver. Local data only; no external booking."""
from contextlib import closing
import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import sqlite3
from urllib.parse import urlparse

DB = Path(__file__).with_name('requests.sqlite3')
DEFAULT_ORIGINS = {
    'http://127.0.0.1:5173',
    'http://localhost:5173',
    'http://127.0.0.1:4173',
    'http://localhost:4173',
}
EXTRA_ORIGINS = {
    origin.strip()
    for origin in os.getenv('CORS_ALLOW_ORIGINS', '').split(',')
    if origin.strip()
}
ALLOWED_ORIGINS = DEFAULT_ORIGINS | EXTRA_ORIGINS


def init_db():
    """Initialize the local SQLite table if it does not exist."""
    with closing(sqlite3.connect(DB)) as conn, conn:
        conn.execute(
            'CREATE TABLE IF NOT EXISTS requests ('
            'id INTEGER PRIMARY KEY, '
            'name TEXT NOT NULL, '
            'email TEXT NOT NULL, '
            'party_size INTEGER NOT NULL, '
            'consent INTEGER NOT NULL, '
            'created_at TEXT NOT NULL)'
        )


init_db()


class Handler(BaseHTTPRequestHandler):
    """HTTP request handler for local reservation intake."""

    def _cors_origin(self):
        origin = self.headers.get('Origin', '')
        if origin in ALLOWED_ORIGINS:
            return origin
        return 'http://127.0.0.1:5173'

    def reply(self, status, obj):
        body = json.dumps(obj).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', self._cors_origin())
        self.send_header('Vary', 'Origin')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.reply(200, {'ok': True})

    def do_GET(self):
        if urlparse(self.path).path == '/health':
            self.reply(200, {'status': 'ok', 'service': 'reservation-request-receiver'})
        else:
            self.reply(404, {'error': 'Not found'})

    def do_POST(self):
        if urlparse(self.path).path != '/api/register':
            return self.reply(404, {'error': 'Not found'})
        try:
            size = int(self.headers.get('Content-Length', '0'))
        except ValueError:
            return self.reply(400, {'error': 'Invalid Content-Length header'})

        if size > 8192 or size <= 0:
            return self.reply(413, {'error': 'Invalid payload length'})

        try:
            payload = json.loads(self.rfile.read(size).decode('utf-8'))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return self.reply(400, {'error': 'Malformed JSON'})

        if not isinstance(payload, dict):
            return self.reply(400, {'error': 'JSON body must be an object'})

        name = str(payload.get('name', '')).strip()
        email = str(payload.get('email', '')).strip()
        party = payload.get('partySize')
        consent = payload.get('consent')
        if not (
            2 <= len(name) <= 80
            and re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', email)
            and type(party) is int
            and 1 <= party <= 12
            and consent is True
        ):
            return self.reply(422, {'error': 'Check name, email, party size and consent'})

        with closing(sqlite3.connect(DB)) as conn, conn:
            cur = conn.execute(
                'INSERT INTO requests (name, email, party_size, consent, created_at) '
                'VALUES (?, ?, ?, ?, ?)',
                (name, email, party, 1, datetime.datetime.now(datetime.timezone.utc).isoformat()),
            )
            rid = cur.lastrowid
        self.reply(201, {'requestId': f'LR-{rid:05d}', 'status': 'received'})


if __name__ == '__main__':
    port = int(os.getenv('PORT', '8767'))
    print('Local API on', port, flush=True)
    ThreadingHTTPServer(('127.0.0.1', port), Handler).serve_forever()
