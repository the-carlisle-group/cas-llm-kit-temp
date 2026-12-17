'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('casdash.' + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem('casdash.' + k, JSON.stringify(v)) };

/* ---------- formatting ---------- */
const fN = (v, d = 0) => (v == null || !isFinite(v)) ? '-' : v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const fMoney = v => { if (v == null || !isFinite(v)) return '-'; const a = Math.abs(v); return a >= 1e9 ? '$' + (v / 1e9).toFixed(2) + 'B' : a >= 1e6 ? '$' + (v / 1e6).toFixed(2) + 'M' : a >= 1e4 ? '$' + (v / 1e3).toFixed(1) + 'K' : '$' + fN(v, 0); };
const fFull = v => (v == null || !isFinite(v)) ? '-' : '$' + fN(v, 0);
const fPct = v => (v == null || !isFinite(v)) ? '-' : (v * 100).toFixed(1) + '%';
