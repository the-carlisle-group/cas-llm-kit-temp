'use strict';
// Settings and constants shared by the server modules.
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

module.exports = {
  PORT: Number(process.env.PORT) || 8765,
  HOST: '127.0.0.1',
  ROOT,
  PUBLIC_DIR: path.join(ROOT, 'public'),    // the page: index.html, css, js
  VENDOR_DIR: path.join(ROOT, 'vendor'),    // third-party libraries, fetched at start (server/get-vendor.js)
  DATA_DIR: path.join(ROOT, 'data'),        // local only: tile layout and the function help copied from CAS
  CAS_BASE: path.join(process.env.LOCALAPPDATA || '', 'CarlisleGroup', 'CAS 7.0'),
  MAX_BODY: 2 * 1024 * 1024,
  KINDS: ['dictionary', 'expression', 'data', 'objects', 'report', 'define', 'steps'],

  // Output files the page may fetch from a job folder
  FILE_TYPES: {
    html: 'text/html; charset=utf-8', csv: 'text/csv; charset=utf-8', json: 'application/json; charset=utf-8',
    txt: 'text/plain; charset=utf-8', pdf: 'application/pdf',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  },
  // Static files served from public\ and vendor\
  PUBLIC_TYPES: { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8' },
  VENDOR_TYPES: {
    js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', ttf: 'font/ttf', woff: 'font/woff', woff2: 'font/woff2',
    json: 'application/json; charset=utf-8', svg: 'image/svg+xml', txt: 'text/plain; charset=utf-8'
  },

  FOLDER_RE: /^\d{8}T\d{6}-[0-9a-f]{4}-[A-Za-z0-9-]{1,60}$/,   // job folders made by this server
  ID_RE: /^[A-Za-z0-9-]{1,60}$/,
  FILE_RE: /^[A-Za-z0-9._-]{1,100}$/
};
