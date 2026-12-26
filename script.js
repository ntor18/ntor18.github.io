'use strict';

(function () {
  /* ================= ANTI-CLICKJACKING ================= */
  try {
    if (window.top !== window.self) {
      document.documentElement.innerHTML = '';
      try { window.top.location = window.self.location.href; } catch (_e) {}
      return;
    }
  } catch (_e) {
    document.documentElement.innerHTML = '';
    return;
  }

  const ACCESS_API_URL = 'https://api.github.com/repos/ntor18/ntor18.github.io/contents/access-control.json';
  const VAULT_API_URL = 'https://api.github.com/repos/ntor18/ntor18.github.io/contents/vault.enc.json';
  const VAULT_URL = 'vault.enc.json';

  // Códigos multi-cliente que descifran con su llave base pero asignan automáticamente un sub-código único persistente por dispositivo (ej. NOVA3137-K7M4)
  const SHARED_MULTI_CODES = new Set(['NOVA3137']);
  const SUBCODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

  let PRODUCTOS = [];
  let PAYMENT_ACCOUNTS = null;
  let WHOLESALE_MIX_ITEMS = [];
  let FEATURED_NAMES = [];
  let WHATSAPP_DEST = null;
  let LOG_ENDPOINT = '';
  let LOG_ENDPOINTS = [];
  let LOG_BROADCAST = false;
  let SESSION_MASTER_BYTES = null;
  let cachedVault = null;
  let storeBound = false;
  let lastRevealedPayText = '';
  let revocationTimer = null;
  let heartbeatTimer = null;
  let retryFlushTimer = null;
  let searchTrackTimer = null;
  let enteredViaLink = false;
  let currentStorePage = 'detal';
  let currentViewedItem = '';
  const SESSION_ID = (function () {
    try {
      const existing = sessionStorage.getItem('cvs_sid');
      if (existing) return existing;
      const b = crypto.getRandomValues(new Uint8Array(6));
      let s = 's_';
      for (let i = 0; i < b.length; i++) s += b[i].toString(16).padStart(2, '0');
      sessionStorage.setItem('cvs_sid', s);
      return s;
    } catch (_e) {
      return 's_' + Math.random().toString(36).slice(2, 10);
    }
  })();

  const state = {
    currency: 'USD',
    tasaUsdt: 1131.56,
    category: 'Todos',
    search: '',
    sort: 'featured',
    quizType: 'nuevo',
    quizBudget: 'any',
    cart: [],
    whMixQty: { wh_fume: 0, wh_cali: 0, wh_hqd: 0, wh_elf: 0, wh_death: 0, wh_fern: 0 },
    modalProduct: null,
    modalVariant: '',
    modalVariantPrice: null,
    activeAccessCode: '',
    activeCodeRevHash: ''
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeCode(raw) {
    let c = String(raw || '')
      .replace(/[\u200B-\u200D\uFEFF\u00A0\s]+/g, '')
      .replace(/[\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g, '-')
      .replace(/^[\*_"':;,.()\[\]«»]+|[\*_"':;,.()\[\]«»]+$/g, '')
      .toUpperCase();
    if (/^ENC\d{6}$/.test(c)) c = 'ENC-' + c.slice(3);
    else if (/^(VN|NV|VP)(\d{4})([A-Z0-9]{4})$/.test(c)) c = c.replace(/^(VN|NV|VP)(\d{4})([A-Z0-9]{4})$/, '$1-$2-$3');
    else if (/^(25|26)\d{2}\d{6}$/.test(c)) c = c.slice(0, 4) + '-' + c.slice(4);
    return c;
  }

  function extractExplicitCodeFromText(raw) {
    let str = String(raw || '');
    if (/%[0-9A-Fa-f]{2}/.test(str)) {
      try { str = decodeURIComponent(str); } catch (_e) {}
    }
    const clean = str
      .replace(/[\u200B-\u200D\uFEFF\u00A0]+/g, ' ')
      .replace(/[\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g, '-');
    const m = clean.match(/\b(ENC-?\d{6}(?:-[A-Z0-9]{3,6})?|(?:VAPE|POD|KIT|CLOUD|ZONE|NOVA|STAR|VAPER|VAP|WEB)\d{3,4}(?:-[A-Z0-9]{3,6})?|(?:VN|NV|VP)-?\d{4}-?[A-Z0-9]{4}|(?:25|26)\d{2}-?\d{6})\b/i);
    return m ? normalizeCode(m[1]) : '';
  }

  function parseSharedMultiCode(normCode, extraSharedList) {
    const c = normalizeCode(normCode);
    if (!c) return { isShared: false, baseCode: '', subTag: '' };
    const sharedSet = new Set(SHARED_MULTI_CODES);
    if (Array.isArray(extraSharedList)) {
      extraSharedList.forEach((x) => { const nx = normalizeCode(x); if (nx) sharedSet.add(nx); });
    }
    if (sharedSet.has(c)) {
      return { isShared: true, baseCode: c, subTag: '' };
    }
    const m = c.match(/^([A-Z0-9-]+)-([A-Z0-9]{3,6})$/);
    if (m && sharedSet.has(m[1])) {
      return { isShared: true, baseCode: m[1], subTag: m[2] };
    }
    return { isShared: false, baseCode: c, subTag: '' };
  }

  function normalizeWelcomeMsg(raw) {
    let s = String(raw || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u200B-\u200D\uFEFF\u00A0]/g, ' ')
      .replace(/https?:\/\/\S+/gi, ' ')
      .replace(/(?:wa\.me|t\.me)\/\S+/gi, ' ')
      .replace(/\+?\d[\d\s().-]{7,}\d/g, ' ')
      .replace(/[^a-zA-Z0-9\s]/g, ' ')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
    const mStart = s.match(/\b(hola|buenas|hey|saludos|que gusto|bienvenid|por politicas|debido a las normas|por restricciones|si realizamos|claro que si|te comentamos|te explicamos|te resumo)\b/);
    if (mStart && mStart.index > 0 && mStart.index < 60) s = s.slice(mStart.index);
    s = s.replace(/\bwhatsapp\s*$/i, '').replace(/\b\d{1,2}\s+\d{2}\s*(a\s*m|p\s*m)?\s*$/i, '').trim();
    return s;
  }

  function fmtBs(usd) {
    const val = Number(usd || 0) * state.tasaUsdt;
    return val.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Bs';
  }

  function fmtRate(rateVal) {
    const n = Number(rateVal || 0);
    return n.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Bs';
  }

  function renderRateDisplays() {
    const txt = fmtRate(state.tasaUsdt);
    const ratePill = $('heroRatePill');
    if (ratePill) {
      ratePill.textContent = 'Tasa USDT oficial: ' + txt;
    }
    const oldInp = $('rateInput');
    if (oldInp) {
      const box = oldInp.closest('.rate-box');
      if (box) {
        box.classList.add('rate-locked');
        box.setAttribute('title', 'Tasa oficial USDT fijada por la tienda (no editable)');
      }
      const badge = document.createElement('strong');
      badge.id = 'rateDisplayVal';
      badge.className = 'rate-val-locked';
      badge.textContent = txt;
      const lockIco = document.createElement('span');
      lockIco.className = 'rate-lock-ico';
      lockIco.setAttribute('aria-hidden', 'true');
      lockIco.textContent = '🔒';
      oldInp.replaceWith(badge, lockIco);
      return;
    }
    const rateVal = $('rateDisplayVal');
    if (rateVal) {
      rateVal.textContent = txt;
    }
  }

  function fmtUsd(usd) {
    const n = Number(usd || 0);
    return '$' + (Number.isInteger(n) ? n : n.toFixed(2)) + ' USDT';
  }

  function fmtPricePair(usd) {
    if (state.currency === 'USD') {
      return { main: fmtUsd(usd), sub: '≈ ' + fmtBs(usd) };
    }
    return { main: fmtBs(usd), sub: fmtUsd(usd) };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ================= WEBCRYPTO HELPERS ================= */
  function b64ToBytes(b64) {
    const clean = String(b64 || '').replace(/\s+/g, '');
    const bin = atob(clean);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function b64DecodeUtf8(b64) {
    return new TextDecoder('utf-8').decode(b64ToBytes(b64));
  }

  async function sha256Hex(str) {
    const data = new TextEncoder().encode(String(str || ''));
    const digest = await crypto.subtle.digest('SHA-256', data);
    const arr = new Uint8Array(digest);
    let hex = '';
    for (let i = 0; i < arr.length; i++) hex += arr[i].toString(16).padStart(2, '0');
    return hex;
  }

  async function deriveCodeKey(normCode, kdfSaltBytes, iter) {
    const baseKey = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(normCode),
      'PBKDF2',
      false,
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: kdfSaltBytes, iterations: iter, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt']
    );
  }

  function bytesToB64(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  let cachedUaModel = '';
  let cachedGpuTag = null;
  let cachedHwFp = '';

  (function probeHighEntropyDeviceModel() {
    try {
      if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === 'function') {
        navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']).then((vals) => {
          const mdl = String((vals && vals.model) || '').trim();
          if (mdl && mdl.length >= 2) cachedUaModel = mdl.slice(0, 28);
        }).catch(() => {});
      }
    } catch (_e) {}
  })();

  function detectGpuShort() {
    if (cachedGpuTag !== null) return cachedGpuTag;
    cachedGpuTag = '';
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) {
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        const raw = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || '');
        const clean = raw
          .replace(/ANGLE\s*\(([^)]+)\)/i, '$1')
          .replace(/\b(Direct3D11|vs_\d+_\d+|ps_\d+_\d+|OpenGL\s*ES\s*[\d.]+|Vulkan|Metal|Google\s*Inc\.?|Qualcomm|ARM|NVIDIA\s*Corporation|Intel\(R\))\b/gi, ' ')
          .replace(/[,()/]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        const mChip = clean.match(/\b(Adreno\s*\(TM\)\s*\d+|Adreno\s*\d+|Mali-[A-Z0-9-]+|Apple\s*GPU|Apple\s*M\d[A-Za-z0-9 ]*|PowerVR\s*[A-Z0-9-]+|GeForce\s*[A-Z0-9 ]+|Radeon\s*[A-Z0-9 ]+|UHD\s*Graphics\s*\d*|Iris\s*[A-Za-z0-9 ]*)/i);
        cachedGpuTag = (mChip ? mChip[1].replace(/\(TM\)\s*/i, '') : clean.split(' ').slice(0, 3).join(' ')).trim().slice(0, 22);
      }
    } catch (_e) {}
    return cachedGpuTag;
  }

  function computeQuickHwHash() {
    if (cachedHwFp) return cachedHwFp;
    try {
      const ua = String(navigator.userAgent || '');
      const sw = window.screen ? (window.screen.width + 'x' + window.screen.height + 'x' + (window.screen.colorDepth || 24)) : '';
      const dpr = Number(window.devicePixelRatio || 1).toFixed(2);
      const cores = String(navigator.hardwareConcurrency || '');
      const mem = String(navigator.deviceMemory || '');
      const tp = String(navigator.maxTouchPoints || 0);
      const tz = (Intl && Intl.DateTimeFormat) ? (Intl.DateTimeFormat().resolvedOptions().timeZone || '') : '';
      const gpu = detectGpuShort();
      const raw = [ua, sw, dpr, cores, mem, tp, tz, navigator.language || '', gpu].join('|');
      let h1 = 0x811c9dc5;
      for (let i = 0; i < raw.length; i++) {
        h1 ^= raw.charCodeAt(i);
        h1 = Math.imul(h1, 0x01000193) >>> 0;
      }
      cachedHwFp = h1.toString(16).toUpperCase().padStart(8, '0').slice(0, 6);
    } catch (_e) {
      cachedHwFp = '000000';
    }
    return cachedHwFp;
  }

  function detectDeviceSummary() {
    const ua = String(navigator.userAgent || '');
    let os = 'Otro';
    const mAnd = ua.match(/Android\s+([\d.]+)/i);
    const mIos = ua.match(/OS\s+(\d+)[._](\d+)/i);
    if (mAnd) os = 'Android ' + mAnd[1].split('.')[0];
    else if (/Android/i.test(ua)) os = 'Android';
    else if (/iPhone/i.test(ua)) os = 'iPhone' + (mIos ? ' iOS ' + mIos[1] : '');
    else if (/iPad/i.test(ua)) os = 'iPad' + (mIos ? ' iOS ' + mIos[1] : '');
    else if (/Windows/i.test(ua)) os = 'Windows';
    else if (/Mac OS X/i.test(ua)) os = 'macOS';
    else if (/Linux/i.test(ua)) os = 'Linux';

    // Extraer modelo de teléfono en Android si viene en el User-Agent o Client Hints
    let model = cachedUaModel;
    if (!model && /Android/i.test(ua)) {
      const mMod = ua.match(/Android\s+[\d.]+;\s*([^;)]+?)(?:\s+Build\/|\))/i);
      if (mMod) {
        const cand = mMod[1].trim();
        if (cand && cand !== 'K' && cand.length >= 2 && !/^(wv|Linux|Mobile)$/i.test(cand)) {
          model = cand.slice(0, 24);
        }
      }
    }

    const br = /FBIOS|FBAN|FB_IAB/i.test(ua) ? 'FB-App'
      : /Instagram/i.test(ua) ? 'IG-App'
      : /Edg\//i.test(ua) ? 'Edge'
      : /OPR\//i.test(ua) ? 'Opera'
      : /SamsungBrowser\//i.test(ua) ? 'SamsungBrw'
      : /Chrome\//i.test(ua) ? 'Chrome'
      : /Firefox\//i.test(ua) ? 'Firefox'
      : /Safari\//i.test(ua) ? 'Safari' : 'Web';

    const gpu = detectGpuShort();
    const ram = navigator.deviceMemory ? (navigator.deviceMemory + 'GB') : '';
    const extra = [model, gpu, ram].filter(Boolean).join('/');
    return os + (extra ? ' [' + extra + ']' : '') + ' · ' + br;
  }

  function getRememberedClientIdentity() {
    let alias = '';
    let phone = '';
    try {
      alias = (localStorage.getItem('cvs_wa_user_alias') || sessionStorage.getItem('cvs_wa_user_alias') || '').trim();
      phone = (localStorage.getItem('cvs_wa_user_phone') || sessionStorage.getItem('cvs_wa_user_phone') || '').trim();
    } catch (_e) {}
    return { alias, phone };
  }

  const EV_RETRY_LS_KEY = 'cvs_ev_retry_q_v1';

  function buildCandidateEndpoints(primaryEp) {
    const out = [];
    const pushEp = (u) => {
      const s = String(u || '').trim();
      if (s && !out.includes(s)) out.push(s);
    };
    if (Array.isArray(LOG_ENDPOINTS)) LOG_ENDPOINTS.forEach(pushEp);
    pushEp(primaryEp);
    pushEp(LOG_ENDPOINT);
    return out;
  }

  async function postEncryptedBlob(endpointUrl, bodyStr, persistMode) {
    const isNtfy = /\/[^/]+$/.test(endpointUrl) && /ntfy\./i.test(endpointUrl);
    const targetUrl = isNtfy
      ? endpointUrl
      : (endpointUrl + (endpointUrl.includes('?') ? '&' : '?') + 'p=' + encodeURIComponent(persistMode || '2'));
    const headers = isNtfy
      ? { 'Content-Type': 'text/plain', 'Cache': 'yes' }
      : { 'Content-Type': 'text/plain' };
    try {
      const r = await fetch(targetUrl, {
        method: 'POST',
        body: bodyStr,
        keepalive: true,
        headers: headers
      });
      return r.ok;
    } catch (_e) {
      return false;
    }
  }

  function enqueuePendingEventBlob(bodyStr, persistMode) {
    try {
      const raw = localStorage.getItem(EV_RETRY_LS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(arr) ? arr : [];
      list.push({ b: bodyStr, p: String(persistMode || '2'), t: Date.now() });
      localStorage.setItem(EV_RETRY_LS_KEY, JSON.stringify(list.slice(-30)));
    } catch (_e) {}
  }

  async function flushPendingEncryptedEvents(endpoints) {
    const eps = buildCandidateEndpoints(endpoints && endpoints[0]);
    if (!eps.length) return;
    let list = [];
    try {
      const raw = localStorage.getItem(EV_RETRY_LS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || !parsed.length) return;
      list = parsed;
    } catch (_e) {
      return;
    }
    const remaining = [];
    for (const item of list) {
      if (!item || !item.b) continue;
      let sent = false;
      for (const ep of eps) {
        if (await postEncryptedBlob(ep, item.b, item.p || '2')) {
          sent = true;
          break;
        }
      }
      if (!sent) remaining.push(item);
    }
    try {
      if (remaining.length) localStorage.setItem(EV_RETRY_LS_KEY, JSON.stringify(remaining.slice(-30)));
      else localStorage.removeItem(EV_RETRY_LS_KEY);
    } catch (_e) {}
  }

  async function sendEncryptedEvent(rawMasterBytes, logEndpoint, recordObj) {
    const eps = buildCandidateEndpoints(logEndpoint);
    if (!eps.length || !rawMasterBytes) return false;
    try {
      const suffix = new TextEncoder().encode(':login-log-v2');
      const combined = new Uint8Array(rawMasterBytes.length + suffix.length);
      combined.set(rawMasterBytes, 0);
      combined.set(suffix, rawMasterBytes.length);
      const logKeyRaw = await crypto.subtle.digest('SHA-256', combined);
      const logKey = await crypto.subtle.importKey('raw', logKeyRaw, { name: 'AES-GCM' }, false, ['encrypt']);

      const rnd = crypto.getRandomValues(new Uint8Array(8));
      let evId = '';
      for (let i = 0; i < rnd.length; i++) evId += rnd[i].toString(16).padStart(2, '0');

      const record = Object.assign({ id: evId, ts: new Date().toISOString() }, recordObj);
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(
        await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, logKey, new TextEncoder().encode(JSON.stringify(record)))
      );
      const bodyStr = 'v2:' + bytesToB64(iv) + ':' + bytesToB64(ct);
      const persistMode = recordObj && recordObj.type === 'heartbeat'
        ? '0'
        : ((recordObj && (recordObj.type === 'login' || recordObj.type === 'wa_contact' || (recordObj.type === 'action' && recordObj.action === 'order_submit'))) ? '2' : '1');

      if (LOG_BROADCAST && persistMode !== '0' && eps.length > 1) {
        const primaryEps = eps.filter((u) => !/ntfy\.sh/i.test(u));
        const sendList = primaryEps.length ? primaryEps : eps;
        const results = await Promise.all(sendList.map((ep) => postEncryptedBlob(ep, bodyStr, persistMode)));
        if (results.some(Boolean)) return true;
      } else {
        for (const ep of eps) {
          if (await postEncryptedBlob(ep, bodyStr, persistMode)) {
            return true;
          }
        }
      }
      if (persistMode !== '0') enqueuePendingEventBlob(bodyStr, persistMode);
      return false;
    } catch (_e) {
      return false;
    }
  }

  function getClientScreenInfo() {
    try {
      const dpr = window.devicePixelRatio ? ('@' + Number(window.devicePixelRatio).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1') + 'x') : '';
      const hw = computeQuickHwHash();
      const sw = window.screen ? (window.screen.width + 'x' + window.screen.height + dpr + (hw ? ' #' + hw : '')) : '';
      const tz = (Intl && Intl.DateTimeFormat) ? (Intl.DateTimeFormat().resolvedOptions().timeZone || '') : '';
      return { screen: sw, tz: tz, lang: String(navigator.language || ''), hwFp: hw };
    } catch (_e) {
      return { screen: '', tz: '', lang: '', hwFp: '' };
    }
  }

  function trackWebAction(action, detailObj) {
    if (!SESSION_MASTER_BYTES || !LOG_ENDPOINT || !state.activeAccessCode) return;
    const meta = getClientScreenInfo();
    const ident = getRememberedClientIdentity();
    const enrichedDetail = Object.assign({}, detailObj || {});
    if (ident.alias && !enrichedDetail.alias) enrichedDetail.clientAlias = ident.alias;
    if (ident.phone && !enrichedDetail.contactValue) enrichedDetail.clientPhone = ident.phone;
    sendEncryptedEvent(SESSION_MASTER_BYTES, LOG_ENDPOINT, {
      type: 'action',
      action: String(action || 'event'),
      code: state.activeAccessCode,
      sid: SESSION_ID,
      page: currentStorePage,
      detail: enrichedDetail,
      ip: cachedClientIp || '',
      device: detectDeviceSummary(),
      screen: meta.screen,
      hwFp: meta.hwFp
    });
  }

  let lastHeartbeatSentMs = 0;

  function sendPresencePing(status, force) {
    if (!SESSION_MASTER_BYTES || !LOG_ENDPOINT || !state.activeAccessCode) return;
    const now = Date.now();
    // Presencia cada 35-45s para no perder sesiones cortas
    if (!force && (now - lastHeartbeatSentMs) < 35000) return;
    lastHeartbeatSentMs = now;
    flushPendingEncryptedEvents();
    const meta = getClientScreenInfo();
    const ident = getRememberedClientIdentity();
    sendEncryptedEvent(SESSION_MASTER_BYTES, LOG_ENDPOINT, {
      type: 'heartbeat',
      status: status || 'online',
      code: state.activeAccessCode,
      sid: SESSION_ID,
      page: currentStorePage,
      activeItem: currentViewedItem || '',
      cartCount: state.cart.reduce((a, it) => a + (it.cantidad || 0), 0),
      alias: ident.alias || '',
      phone: ident.phone || '',
      ip: cachedClientIp || '',
      device: detectDeviceSummary(),
      screen: meta.screen,
      hwFp: meta.hwFp
    });
  }

  function startPresenceHeartbeat() {
    clearInterval(heartbeatTimer);
    clearInterval(retryFlushTimer);
    // No enviar heartbeat inmediato si acaba de enviarse el login (el login ya lo marca En Vivo en el Admin)
    lastHeartbeatSentMs = Date.now();
    heartbeatTimer = setInterval(() => {
      if (!state.activeAccessCode) return;
      if (document.visibilityState === 'visible') {
        sendPresencePing('online');
      }
    }, 45000);
    retryFlushTimer = setInterval(() => {
      if (!state.activeAccessCode) return;
      flushPendingEncryptedEvents();
    }, 15000);
  }

  async function reportEncryptedLogin(code, ip, rawMasterBytes, logEndpoint, via) {
    if (!logEndpoint || !rawMasterBytes) return;
    try {
      if (sessionStorage.getItem('cvs_logged_code') === code) return;
    } catch (_e) {}
    const meta = getClientScreenInfo();
    const ok = await sendEncryptedEvent(rawMasterBytes, logEndpoint, {
      type: 'login',
      code: code,
      sid: SESSION_ID,
      ip: ip || '',
      device: detectDeviceSummary(),
      screen: meta.screen,
      tz: meta.tz,
      lang: meta.lang,
      via: via || 'manual'
    });
    if (ok) {
      try { sessionStorage.setItem('cvs_logged_code', code); } catch (_e) {}
    }
  }

  async function decryptVaultWithCode(vault, normCode) {
    const candidates = [normCode];
    const noDash = normCode.replace(/-/g, '');
    if (noDash && noDash !== normCode) candidates.push(noDash);

    let matchedCode = '';
    let wrappedB64 = '';
    for (const cand of candidates) {
      const lookupId = (await sha256Hex(vault.idSalt + ':key:' + cand)).slice(0, 16);
      if (vault.keys && vault.keys[lookupId]) {
        matchedCode = cand;
        wrappedB64 = vault.keys[lookupId];
        break;
      }
    }
    if (!wrappedB64) return null;

    try {
      const wrapped = b64ToBytes(wrappedB64);
      const wrapIv = wrapped.slice(0, 12);
      const wrapCt = wrapped.slice(12);
      const codeKey = await deriveCodeKey(matchedCode, b64ToBytes(vault.kdfSalt), Number(vault.iter) || 25000);
      const rawMaster = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: wrapIv },
        codeKey,
        wrapCt
      );
      const rawMasterBytes = new Uint8Array(rawMaster);
      const masterKey = await crypto.subtle.importKey(
        'raw',
        rawMasterBytes,
        { name: 'AES-GCM' },
        false,
        ['decrypt']
      );
      const plainBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: b64ToBytes(vault.iv) },
        masterKey,
        b64ToBytes(vault.cipher)
      );
      const parsed = JSON.parse(new TextDecoder('utf-8').decode(plainBuf));
      return { parsed, rawMasterBytes, resolvedCode: matchedCode };
    } catch (_e) {
      return null;
    }
  }

  async function decryptVaultWithWelcomeMsg(vault, rawText) {
    if (!vault || !vault.msgKeys) return null;
    const normMsg = normalizeWelcomeMsg(rawText);
    if (!normMsg || normMsg.length < 35) return null;

    const lookupId = (await sha256Hex(vault.idSalt + ':msg:' + normMsg)).slice(0, 16);
    const wrappedB64 = vault.msgKeys[lookupId];
    if (!wrappedB64) return null;

    try {
      const wrapped = b64ToBytes(wrappedB64);
      const wrapIv = wrapped.slice(0, 12);
      const wrapCt = wrapped.slice(12);
      const msgKey = await deriveCodeKey(normMsg, b64ToBytes(vault.kdfSalt), Number(vault.iter) || 25000);
      const innerBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: wrapIv },
        msgKey,
        wrapCt
      );
      const innerObj = JSON.parse(new TextDecoder('utf-8').decode(innerBuf));
      if (!innerObj || !innerObj.code || !innerObj.mk) return null;

      const rawMasterBytes = b64ToBytes(innerObj.mk);
      const masterKey = await crypto.subtle.importKey(
        'raw',
        rawMasterBytes,
        { name: 'AES-GCM' },
        false,
        ['decrypt']
      );
      const plainBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: b64ToBytes(vault.iv) },
        masterKey,
        b64ToBytes(vault.cipher)
      );
      const parsed = JSON.parse(new TextDecoder('utf-8').decode(plainBuf));
      return { parsed, rawMasterBytes, resolvedCode: normalizeCode(innerObj.code), viaMsg: true };
    } catch (_e) {
      return null;
    }
  }

  /* ================= 3-LAYER PERSISTENT LOCKOUT (LS + COOKIE + INDEXEDDB) ================= */
  const IDB_NAME = 'cvs_sec_guard_v2';
  const IDB_STORE = 'state';

  function idbOpen() {
    return new Promise((resolve) => {
      try {
        if (!window.indexedDB) return resolve(null);
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_e) {
        resolve(null);
      }
    });
  }

  async function idbGet(key) {
    const db = await idbOpen();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result !== undefined ? req.result : null);
        req.onerror = () => resolve(null);
      } catch (_e) {
        resolve(null);
      }
    });
  }

  async function idbSet(key, val) {
    const db = await idbOpen();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_e) {
        resolve();
      }
    });
  }

  async function getSecurityState() {
    let fails = 0;
    let locked = false;

    try {
      fails = Math.max(fails, parseInt(localStorage.getItem('cvs_fail_cnt') || '0', 10) || 0);
      if (localStorage.getItem('cvs_ip_locked') === '1') locked = true;
    } catch (_e) {}

    try {
      const m = document.cookie.match(/(?:^|;\s*)cvs_fail_cnt=(\d+)/);
      if (m) fails = Math.max(fails, parseInt(m[1], 10) || 0);
      if (/(?:^|;\s*)cvs_ip_locked=1/.test(document.cookie)) locked = true;
    } catch (_e) {}

    try {
      const idbFails = await idbGet('fails');
      const idbLocked = await idbGet('locked');
      if (typeof idbFails === 'number') fails = Math.max(fails, idbFails);
      if (idbLocked === 1) locked = true;
    } catch (_e) {}

    // Re-sync lock across all layers if any layer reports locked
    if (locked) await saveSecurityState(Math.max(fails, 99), true);
    return { fails, locked };
  }

  async function saveSecurityState(fails, locked) {
    try {
      localStorage.setItem('cvs_fail_cnt', String(fails));
      if (locked) localStorage.setItem('cvs_ip_locked', '1');
    } catch (_e) {}
    try {
      const exp = 'max-age=31536000; path=/; SameSite=Strict; Secure';
      document.cookie = 'cvs_fail_cnt=' + fails + '; ' + exp;
      if (locked) document.cookie = 'cvs_ip_locked=1; ' + exp;
    } catch (_e) {}
    try {
      await idbSet('fails', fails);
      if (locked) await idbSet('locked', 1);
    } catch (_e) {}
  }

  async function clearAllLocalLockouts() {
    try {
      localStorage.removeItem('cvs_fail_cnt');
      localStorage.removeItem('cvs_ip_locked');
    } catch (_e) {}
    try {
      document.cookie = 'cvs_fail_cnt=0; max-age=0; path=/';
      document.cookie = 'cvs_ip_locked=0; max-age=0; path=/';
    } catch (_e) {}
    try {
      await idbSet('fails', 0);
      await idbSet('locked', 0);
    } catch (_e) {}
  }

  async function clearFailedAttempts() {
    await clearAllLocalLockouts();
  }

  async function getOrCreatePersistentDeviceSubCode(baseCode, preferredTag) {
    const base = normalizeCode(baseCode);
    const lsKey = 'cvs_sub_' + base;
    const idbKey = 'sub_' + base;
    let tag = '';

    if (preferredTag && /^[A-Z0-9]{3,6}$/.test(String(preferredTag).toUpperCase())) {
      tag = String(preferredTag).toUpperCase();
    }

    if (!tag) {
      try {
        const fromLs = String(localStorage.getItem(lsKey) || '').trim().toUpperCase();
        if (/^[A-Z0-9]{3,6}$/.test(fromLs)) tag = fromLs;
      } catch (_e) {}
    }

    if (!tag) {
      try {
        const reCk = new RegExp('(?:^|;\\s*)' + lsKey.replace(/[^A-Za-z0-9_]/g, '') + '=([A-Z0-9]{3,6})');
        const mCk = document.cookie.match(reCk);
        if (mCk && mCk[1]) tag = mCk[1].toUpperCase();
      } catch (_e) {}
    }

    if (!tag) {
      try {
        const fromIdb = await idbGet(idbKey);
        if (typeof fromIdb === 'string' && /^[A-Z0-9]{3,6}$/.test(fromIdb.toUpperCase())) {
          tag = fromIdb.toUpperCase();
        }
      } catch (_e) {}
    }

    if (!tag) {
      const rnd = crypto.getRandomValues(new Uint8Array(4));
      let gen = '';
      for (let i = 0; i < 4; i++) {
        gen += SUBCODE_ALPHABET[rnd[i] % SUBCODE_ALPHABET.length];
      }
      tag = gen;
    }

    // Persistir en las 3 capas del dispositivo para que este teléfono conserve siempre el mismo sub-código único
    try { localStorage.setItem(lsKey, tag); } catch (_e) {}
    try {
      const ckName = lsKey.replace(/[^A-Za-z0-9_]/g, '');
      document.cookie = ckName + '=' + tag + '; max-age=31536000; path=/; SameSite=Strict; Secure';
    } catch (_e) {}
    try { await idbSet(idbKey, tag); } catch (_e) {}

    return base + '-' + tag;
  }

  function delayMs(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /* ================= LIVE ACCESS & VAULT FETCH ================= */
  async function fetchLiveAccessControl() {
    try {
      const r = await fetch(ACCESS_API_URL + '?t=' + Date.now(), {
        cache: 'no-store',
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (r.ok) {
        const j = await r.json();
        if (j && j.content) return JSON.parse(b64DecodeUtf8(j.content));
      }
    } catch (_e) {}

    try {
      const r2 = await fetch('access-control.json?t=' + Date.now(), { cache: 'no-store' });
      if (r2.ok) return await r2.json();
    } catch (_e) {}

    return null;
  }

  async function fetchVault(forceRefresh, preferLiveApi) {
    if (cachedVault && !forceRefresh && !preferLiveApi) return cachedVault;
    if (preferLiveApi) {
      try {
        const ra = await fetch(VAULT_API_URL + '?t=' + Date.now(), {
          cache: 'no-store',
          headers: { Accept: 'application/vnd.github+json' }
        });
        if (ra.ok) {
          const ja = await ra.json();
          if (ja && ja.content) {
            cachedVault = JSON.parse(b64DecodeUtf8(ja.content));
            return cachedVault;
          }
          if (ja && ja.git_url) {
            const rb = await fetch(ja.git_url, {
              cache: 'no-store',
              headers: { Accept: 'application/vnd.github+json' }
            });
            if (rb.ok) {
              const jb = await rb.json();
              if (jb && jb.content) {
                cachedVault = JSON.parse(b64DecodeUtf8(jb.content));
                return cachedVault;
              }
            }
          }
        }
      } catch (_e) {}
    }
    const r = await fetch(VAULT_URL + '?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('No se pudo cargar la bóveda segura.');
    cachedVault = await r.json();
    return cachedVault;
  }

  let cachedClientIp = '';
  async function fetchClientIp() {
    if (cachedClientIp) return cachedClientIp;
    const endpoints = ['https://api.ipify.org?format=json', 'https://api64.ipify.org?format=json'];
    for (const url of endpoints) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 2200);
        const r = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
        clearTimeout(timer);
        if (r.ok) {
          const j = await r.json();
          if (j && j.ip) {
            cachedClientIp = String(j.ip).trim();
            return cachedClientIp;
          }
        }
      } catch (_e) {}
    }
    return '';
  }

  function wipeStoreMemory() {
    clearInterval(revocationTimer);
    clearInterval(heartbeatTimer);
    clearInterval(retryFlushTimer);
    clearTimeout(searchTrackTimer);
    PRODUCTOS = [];
    PAYMENT_ACCOUNTS = null;
    WHOLESALE_MIX_ITEMS = [];
    FEATURED_NAMES = [];
    WHATSAPP_DEST = null;
    LOG_ENDPOINT = '';
    LOG_ENDPOINTS = [];
    LOG_BROADCAST = false;
    SESSION_MASTER_BYTES = null;
    lastRevealedPayText = '';
    state.cart = [];
    state.modalProduct = null;
    state.activeAccessCode = '';
    state.activeCodeRevHash = '';
    storeBound = false;
    try { sessionStorage.removeItem('cvs_access_code'); } catch (_e) {}
    try { localStorage.removeItem('cvs_access_code'); } catch (_e) {}
    const app = $('storeApp');
    if (app) {
      app.innerHTML = '';
      app.classList.add('hidden');
    }
  }

  function showPermanentLockout(msg) {
    wipeStoreMemory();
    $('accessGate').classList.remove('hidden');
    document.body.classList.add('no-scroll');
    $('accessForm').classList.add('hidden');
    const box = $('accessLockedBox');
    const reasonEl = $('accessLockedReason');
    if (reasonEl) reasonEl.textContent = msg || 'Acceso bloqueado permanentemente por seguridad.';
    if (box) box.classList.remove('hidden');
  }

  function lockStore(reason) {
    wipeStoreMemory();
    $('accessGate').classList.remove('hidden');
    document.body.classList.add('no-scroll');
    if (reason) {
      const errEl = $('accessError');
      errEl.textContent = reason;
      errEl.classList.remove('hidden');
    }
  }

  async function verifyAccessAndDecrypt(rawInput, alreadyDecrypted) {
    const rawStr = String(rawInput || '').trim();
    if (!rawStr) return { ok: false, countAsFail: false, reason: 'Pega el primer mensaje de Facebook o escribe tu clave de acceso.' };

    const extracted = extractExplicitCodeFromText(rawStr);
    const isShortDirectCode = rawStr.length <= 36 && !/\s/.test(rawStr);
    const candidateCode = extracted || (isShortDirectCode ? normalizeCode(rawStr) : '');

    const [cfg, ip] = await Promise.all([fetchLiveAccessControl(), fetchClientIp()]);
    if (!cfg) {
      return { ok: false, countAsFail: false, reason: 'Error de conexión verificando el acceso. Intenta nuevamente.' };
    }

    const idSalt = String(cfg.idSalt || '');

    // Bloqueo por IP solo si el administrador agregó esa IP manualmente en /admin.html
    if (ip && idSalt && Array.isArray(cfg.blockedIpHashes) && cfg.blockedIpHashes.length) {
      const myIpHash = await sha256Hex(idSalt + ':ip:' + ip);
      if (cfg.blockedIpHashes.includes(myIpHash)) {
        return { ok: false, hardBlock: true, reason: 'Tu conexión (' + ip + ') está bloqueada por el administrador.' };
      }
    }

    if (cfg.sitePaused) {
      return { ok: false, countAsFail: false, reason: 'El catálogo está en pausa temporalmente. Escríbenos por el chat.' };
    }

    const liveTasaUsdt = (Number(cfg.tasaUsdt) > 0 && Number.isFinite(Number(cfg.tasaUsdt))) ? Number(cfg.tasaUsdt) : null;
    const sharedInfo = candidateCode ? parseSharedMultiCode(candidateCode, cfg.sharedCodes) : { isShared: false, baseCode: '', subTag: '' };
    const vaultCandidateCode = sharedInfo.isShared ? sharedInfo.baseCode : candidateCode;

    if (candidateCode) {
      const effectiveCandidate = sharedInfo.isShared
        ? await getOrCreatePersistentDeviceSubCode(sharedInfo.baseCode, sharedInfo.subTag)
        : candidateCode;
      const revHash = await sha256Hex(idSalt + ':rev:' + effectiveCandidate);
      const baseRevHash = sharedInfo.isShared ? await sha256Hex(idSalt + ':rev:' + sharedInfo.baseCode) : revHash;
      if (Array.isArray(cfg.revokedHashes) && (cfg.revokedHashes.includes(revHash) || cfg.revokedHashes.includes(baseRevHash))) {
        return { ok: false, hardBlock: true, ip, reason: 'Esta clave o sesión ha sido bloqueada o revocada.' };
      }
      if (alreadyDecrypted) {
        return { ok: true, code: effectiveCandidate, revHash, liveTasaUsdt };
      }
    } else if (alreadyDecrypted) {
      return { ok: false, countAsFail: false, reason: 'Sesión inválida.' };
    }

    let vault = await fetchVault(false);
    let decRes = null;
    if (vaultCandidateCode) {
      decRes = await decryptVaultWithCode(vault, vaultCandidateCode);
    }
    if (!decRes && rawStr.length >= 35) {
      decRes = await decryptVaultWithWelcomeMsg(vault, rawStr);
    }
    if (!decRes) {
      // Retry once against live GitHub Contents API in case admin just generated this unique link seconds ago (bypassing CDN lag)
      vault = await fetchVault(true, true);
      if (vaultCandidateCode) decRes = await decryptVaultWithCode(vault, vaultCandidateCode);
      if (!decRes && rawStr.length >= 35) decRes = await decryptVaultWithWelcomeMsg(vault, rawStr);
    }

    if (!decRes || !decRes.parsed || !decRes.parsed.storeHtml || !decRes.parsed.payload) {
      return { ok: false, countAsFail: true, ip, reason: 'No reconocimos esa clave ni ese mensaje. Asegúrate de copiar completo el primer mensaje que te enviamos por Facebook o verifica tu código.' };
    }

    const rawResolved = decRes.resolvedCode || vaultCandidateCode || candidateCode;
    const resolvedShared = parseSharedMultiCode(rawResolved, cfg.sharedCodes);
    const finalCode = resolvedShared.isShared
      ? await getOrCreatePersistentDeviceSubCode(resolvedShared.baseCode, sharedInfo.subTag || resolvedShared.subTag)
      : rawResolved;

    const finalRevHash = await sha256Hex(idSalt + ':rev:' + finalCode);
    const finalBaseRevHash = resolvedShared.isShared ? await sha256Hex(idSalt + ':rev:' + resolvedShared.baseCode) : finalRevHash;
    if (Array.isArray(cfg.revokedHashes) && (cfg.revokedHashes.includes(finalRevHash) || cfg.revokedHashes.includes(finalBaseRevHash))) {
      return { ok: false, hardBlock: true, ip, reason: 'Esta clave o sesión ha sido bloqueada o revocada.' };
    }

    return {
      ok: true,
      code: finalCode,
      baseSharedCode: resolvedShared.isShared ? resolvedShared.baseCode : '',
      revHash: finalRevHash,
      ip,
      liveTasaUsdt,
      viaMsg: Boolean(decRes.viaMsg),
      decrypted: decRes.parsed,
      rawMasterBytes: decRes.rawMasterBytes
    };
  }

  function mountDecryptedStore(code, revHash, decrypted, rawMasterBytes, liveTasaUsdt) {
    const payload = decrypted.payload || {};
    PRODUCTOS = (Array.isArray(payload.productos) ? payload.productos : []).filter((p) => !p.agotado).map((p) => {
      const cat = p.cat || p.categoria || 'Otros';
      const gal = Array.isArray(p.galeria) && p.galeria.length
        ? p.galeria
        : (Array.isArray(p.gallery) && p.gallery.length ? p.gallery : [p.img]);
      const specs = Array.isArray(p.specs) && p.specs.length
        ? p.specs
        : [p.puffs, p.nicotina].filter((x) => x && x !== '-' && x !== 'N/A');
      const isNew = p.isNew !== undefined
        ? Boolean(p.isNew)
        : Boolean(/nuevo/i.test(p.badge || '') || (Array.isArray(p.tags) && p.tags.includes('nuevo')));
      const sinNicotina = p.sinNicotina !== undefined
        ? Boolean(p.sinNicotina)
        : Boolean(p.id === 56 || /0\s*mg|0%|sin nicotina/i.test((p.nicotina || '') + ' ' + (p.badge || '') + ' ' + (p.nombre || '')));
      return Object.assign({}, p, { cat, categoria: cat, galeria: gal, gallery: gal, specs, isNew, sinNicotina });
    });
    PAYMENT_ACCOUNTS = payload.paymentAccounts || null;
    WHOLESALE_MIX_ITEMS = Array.isArray(payload.wholesaleMix) ? payload.wholesaleMix : [];
    FEATURED_NAMES = Array.isArray(payload.featuredNames) ? payload.featuredNames : [];
    WHATSAPP_DEST = payload.whatsappDestino || null;
    LOG_ENDPOINT = payload.logConfig?.endpoint || '';
    LOG_BROADCAST = Boolean(payload.logConfig?.broadcast);
    LOG_ENDPOINTS = [
      payload.logConfig?.endpoint,
      ...(Array.isArray(payload.logConfig?.endpoints) ? payload.logConfig.endpoints : []),
      payload.logConfig?.fallbackEndpoint
    ].map((u) => String(u || '').trim()).filter((u, idx, arr) => u && arr.indexOf(u) === idx);
    SESSION_MASTER_BYTES = rawMasterBytes || null;
    state.tasaUsdt = (Number(liveTasaUsdt) > 0 && Number.isFinite(Number(liveTasaUsdt)))
      ? Number(liveTasaUsdt)
      : (Number(payload.tasaUsdtDefault) || 1131.56);
    state.activeAccessCode = code;
    state.activeCodeRevHash = revHash;

    const app = $('storeApp');
    app.innerHTML = decrypted.storeHtml;
    renderRateDisplays();

    try { sessionStorage.setItem('cvs_access_code', code); } catch (_e) {}
    try { localStorage.setItem('cvs_access_code', code); } catch (_e) {}
    const badge = $('activeCodeBadge');
    if (badge) badge.textContent = 'Clave activa: ' + code;

    $('accessError').classList.add('hidden');
    $('accessGate').classList.add('hidden');
    app.classList.remove('hidden');
    document.body.classList.remove('no-scroll');

    renderHeroShowcase();
    renderQuizResults();
    renderCatalog();
    renderWholesaleMix();
    renderCart();
    if (!storeBound) {
      bindStoreEvents();
      storeBound = true;
    }
    playIntroSplash();
    startLiveRevocationWatch();
    startPresenceHeartbeat();
    flushPendingEncryptedEvents();
  }

  function playIntroSplash() {
    const intro = $('cvsIntro');
    if (!intro) return;
    let seen = false;
    try { seen = sessionStorage.getItem('cvs_intro_seen') === '1'; } catch (_e) {}
    const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduceMotion) {
      intro.remove();
      return;
    }
    try { sessionStorage.setItem('cvs_intro_seen', '1'); } catch (_e) {}
    intro.classList.remove('hidden');
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      intro.classList.add('done');
      setTimeout(() => { try { intro.remove(); } catch (_e) {} }, 650);
    };
    const skipBtn = $('btnSkipIntro');
    if (skipBtn) skipBtn.addEventListener('click', finish, { once: true });
    setTimeout(finish, 2500);
  }

  function startLiveRevocationWatch() {
    clearInterval(revocationTimer);
    revocationTimer = setInterval(async () => {
      if (!state.activeAccessCode) return;
      const check = await verifyAccessAndDecrypt(state.activeAccessCode, true);
      if (!check.ok) {
        if (check.hardBlock) {
          await saveSecurityState(99, true);
          showPermanentLockout(check.reason);
        } else {
          lockStore(check.reason);
        }
      } else if (Number(check.liveTasaUsdt) > 0 && Number(check.liveTasaUsdt) !== state.tasaUsdt) {
        state.tasaUsdt = Number(check.liveTasaUsdt);
        refreshAllPrices();
      }
    }, 45000);
  }

  /* ================= ACCESS GATE INIT ================= */
  async function initAccessGate() {
    const inp = $('accessCodeInput');
    const chk = $('chkAge18');
    const errEl = $('accessError');
    const btn = $('btnAccessEnter');

    // Limpiar cualquier bloqueo local antiguo por intentos fallidos para que clientes reales puedan entrar
    await clearAllLocalLockouts();

    // Verificar únicamente si la IP fue bloqueada manualmente en /admin.html
    Promise.all([fetchLiveAccessControl(), fetchClientIp()]).then(async ([cfg, ip]) => {
      if (cfg && ip && cfg.idSalt && Array.isArray(cfg.blockedIpHashes) && cfg.blockedIpHashes.length) {
        const myHash = await sha256Hex(cfg.idSalt + ':ip:' + ip);
        if (cfg.blockedIpHashes.includes(myHash)) {
          showPermanentLockout('Acceso bloqueado para tu IP (' + ip + ').');
        }
      }
    });

    const gateTitle = $('gateTitle');
    const gateLead = document.querySelector('#accessGate .age-lead');
    const gateForm = $('accessForm');
    const origTitleHtml = gateTitle ? gateTitle.innerHTML : 'Ingresa tu clave de acceso';
    const origLeadHtml = gateLead ? gateLead.innerHTML : '';

    function setDirectLoadingMode(active, subtitle) {
      if (active) {
        if (gateTitle) gateTitle.textContent = 'Abriendo catálogo privado...';
        if (gateLead) gateLead.textContent = subtitle || 'Verificando tu enlace único de acceso directo...';
        if (gateForm) gateForm.classList.add('hidden');
      } else {
        if (gateTitle) gateTitle.innerHTML = origTitleHtml;
        if (gateLead) gateLead.innerHTML = origLeadHtml;
        if (gateForm) gateForm.classList.remove('hidden');
      }
    }

    // Read ?k=CODE (or ?code=CODE or #k=CODE) and immediately scrub it from the URL bar for privacy
    let qCode = '';
    try {
      const params = new URLSearchParams(window.location.search);
      qCode = normalizeCode(params.get('k') || params.get('code') || '');
      if (!qCode && window.location.hash) {
        const rawHash = window.location.hash.replace(/^#/, '');
        const hashParams = new URLSearchParams(rawHash);
        qCode = normalizeCode(hashParams.get('k') || hashParams.get('code') || extractExplicitCodeFromText(rawHash) || '');
      }
      if (qCode) {
        if (inp) inp.value = qCode;
        enteredViaLink = true;
        try { window.history.replaceState({}, '', window.location.pathname); } catch (_e) {}
      }
    } catch (_e) {}

    // Direct automatic entry via unique link (?k=ENC-XXXXXX) or previously unlocked device session
    try {
      let saved = '';
      try { saved = normalizeCode(sessionStorage.getItem('cvs_access_code') || localStorage.getItem('cvs_access_code') || ''); } catch (_e) {}
      const autoCode = qCode || saved;
      if (autoCode) {
        if (inp) inp.value = autoCode;
        if (chk) chk.checked = true;
        setDirectLoadingMode(true, qCode ? 'Entrando directo con tu enlace único personal...' : 'Restaurando tu acceso al catálogo...');
        btn.disabled = true;
        btn.textContent = 'Abriendo catálogo...';
        const res = await verifyAccessAndDecrypt(autoCode, false);
        btn.disabled = false;
        btn.textContent = 'Entrar al Catálogo';
        if (res.ok) {
          await clearFailedAttempts();
          mountDecryptedStore(res.code, res.revHash, res.decrypted, res.rawMasterBytes, res.liveTasaUsdt);
          if (res.decrypted?.payload?.logConfig?.endpoint && res.rawMasterBytes) {
            reportEncryptedLogin(res.code, res.ip, res.rawMasterBytes, res.decrypted.payload.logConfig.endpoint, qCode ? 'link' : 'session');
          }
          if (qCode) showToast('Bienvenido a Caracas Vap Shop · Acceso directo activado');
        } else if (res.hardBlock) {
          setDirectLoadingMode(false);
          await saveSecurityState(99, true);
          showPermanentLockout(res.reason);
        } else {
          setDirectLoadingMode(false);
          if (inp) inp.value = qCode || '';
          lockStore(res.reason);
        }
      }
    } catch (_e) {
      setDirectLoadingMode(false);
    }

    const hintPill = $('accessHintPill');
    function updateAccessInputVisual() {
      if (!inp) return;
      const val = String(inp.value || '');
      const isLong = val.length > 26 || val.includes('\n');
      inp.classList.toggle('is-msg', isLong);
      if (hintPill) {
        const ext = extractExplicitCodeFromText(val);
        if (ext && isLong) {
          hintPill.textContent = '✓ Código detectado en tu mensaje: ' + ext;
          hintPill.classList.remove('hidden');
        } else if (val.trim().length >= 45) {
          hintPill.textContent = '✓ Mensaje completo pegado · Marca "+18" y pulsa Entrar';
          hintPill.classList.remove('hidden');
        } else {
          hintPill.classList.add('hidden');
        }
      }
    }
    if (inp) {
      inp.addEventListener('input', updateAccessInputVisual);
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          $('accessForm').requestSubmit();
        }
      });
    }

    $('accessForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      errEl.classList.add('hidden');

      const rawInput = String(inp ? inp.value : '').trim();
      if (!rawInput) {
        errEl.textContent = 'Pega el primer mensaje de Facebook o escribe tu clave de acceso para continuar.';
        errEl.classList.remove('hidden');
        inp && inp.focus();
        return;
      }
      if (!chk || !chk.checked) {
        errEl.textContent = 'Debes confirmar que eres mayor de 18 años para acceder.';
        errEl.classList.remove('hidden');
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Verificando acceso...';
      const res = await verifyAccessAndDecrypt(rawInput, false);

      if (!res.ok) {
        if (res.hardBlock) {
          btn.disabled = false;
          btn.textContent = 'Entrar al Catálogo';
          showPermanentLockout(res.reason);
          return;
        }
        if (res.countAsFail) {
          // Sin bloqueo permanente de IP/dispositivo por error de tipeo: pausa breve anti-bot de 2s
          errEl.textContent = res.reason;
          errEl.classList.remove('hidden');
          btn.textContent = 'Espera 2s...';
          await delayMs(2000);
          btn.disabled = false;
          btn.textContent = 'Entrar al Catálogo';
          return;
        }
        btn.disabled = false;
        btn.textContent = 'Entrar al Catálogo';
        errEl.textContent = res.reason;
        errEl.classList.remove('hidden');
        return;
      }

      btn.disabled = false;
      btn.textContent = 'Entrar al Catálogo';
      await clearFailedAttempts();
      const loginVia = res.viaMsg ? 'welcome_msg' : (enteredViaLink ? 'link' : 'manual');
      mountDecryptedStore(res.code, res.revHash, res.decrypted, res.rawMasterBytes, res.liveTasaUsdt);
      if (res.decrypted?.payload?.logConfig?.endpoint && res.rawMasterBytes) {
        reportEncryptedLogin(res.code, res.ip, res.rawMasterBytes, res.decrypted.payload.logConfig.endpoint, loginVia);
      }
      showToast('Acceso confirmado (' + res.code + ') · Bienvenido a Caracas Vap Shop');
    });
  }

  /* ================= STOREFRONT RENDERING (RUNS ONLY AFTER DECRYPTION) ================= */
  function renderHeroShowcase() {
    const wrap = $('heroShowcaseGrid');
    if (!wrap) return;
    const items = FEATURED_NAMES.map((n) => PRODUCTOS.find((p) => p.nombre === n)).filter(Boolean);

    wrap.innerHTML = items
      .map((p) => {
        const pr = fmtPricePair(p.precio);
        return (
          '<button type="button" class="mini-prod" data-open-id="' + p.id + '">' +
          '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '" loading="eager" />' +
          '<strong>' + esc(p.nombre.split('(')[0].trim()) + '</strong>' +
          '<span>' + esc(pr.main) + '</span>' +
          '</button>'
        );
      })
      .join('');

    renderRateDisplays();
  }

  function renderQuizResults() {
    const wrap = $('quizResults');
    if (!wrap) return;
    const list = PRODUCTOS.filter((p) => {
      if (state.quizType === 'nuevo' && !p.isNew) return false;
      if (state.quizType === 'desechable' && p.cat !== 'Desechables') return false;
      if (state.quizType === 'principiante') {
        const ok = p.sinNicotina || (p.cat === 'Equipos y Mods' && p.precio <= 55);
        if (!ok) return false;
      }
      if (state.quizType === 'combo' && p.cat !== 'Combos Full') return false;
      if (state.quizType === 'potente') {
        const ok = p.cat === 'Equipos y Mods' && p.precio >= 75;
        if (!ok) return false;
      }
      if (state.quizType === 'extracto' && !(p.cat === 'Extractos Premium' || p.sinNicotina || /thc/i.test((p.nombre || '') + ' ' + (p.badge || '')))) return false;

      if (state.quizBudget === 'low' && p.precio > 55) return false;
      if (state.quizBudget === 'mid' && (p.precio < 56 || p.precio > 110)) return false;
      if (state.quizBudget === 'high' && p.precio <= 110) return false;
      return true;
    }).slice(0, 3);

    if (!list.length) {
      wrap.innerHTML =
        '<div class="empty-catalog" style="grid-column:1/-1;">No hay coincidencias exactas con ese filtro. Prueba con "Cualquier monto".</div>';
      return;
    }

    wrap.innerHTML = list
      .map((p) => {
        const pr = fmtPricePair(p.precio);
        return (
          '<article class="advisor-card">' +
          '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '" loading="lazy" />' +
          '<div class="advisor-body">' +
          '<span class="card-cat">' + esc(p.cat) + '</span>' +
          '<h4>' + esc(p.nombre) + '</h4>' +
          '<div class="adv-price">' + esc(pr.main) + ' <small style="color:var(--muted);font-weight:500;">(' + esc(pr.sub) + ')</small></div>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-open-id="' + p.id + '">Ver fotos y opciones</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTOS.filter((p) => {
      if (state.category === 'NUEVOS' && !p.isNew) return false;
      else if (state.category === 'SIN_NICOTINA' && !p.sinNicotina) return false;
      else if (state.category === 'ECONOMICOS' && p.precio > 55) return false;
      else if (
        state.category !== 'Todos' &&
        state.category !== 'NUEVOS' &&
        state.category !== 'SIN_NICOTINA' &&
        state.category !== 'ECONOMICOS' &&
        p.cat !== state.category
      ) {
        return false;
      }

      if (q) {
        const hay = [
          p.nombre,
          p.cat,
          p.badge,
          p.desc,
          (p.specs || []).join(' '),
          (p.variantes || []).map((v) => v.nombre).join(' ')
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') list = list.slice().sort((a, b) => a.precio - b.precio);
    else if (state.sort === 'price-desc') list = list.slice().sort((a, b) => b.precio - a.precio);
    return list;
  }

  function renderCatalog() {
    const grid = $('productGrid');
    if (!grid) return;
    const list = getFilteredProducts();
    const countEl = $('catalogCountText');
    if (countEl) {
      countEl.textContent = 'Mostrando ' + list.length + ' de ' + PRODUCTOS.length + ' productos disponibles';
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-catalog">No encontramos productos con esa búsqueda. Borra el filtro o prueba otra palabra.</div>';
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const pr = fmtPricePair(p.precio);
        const varCount = (p.variantes || []).length;
        const galCount = (p.galeria || []).length;
        const badgeCls = p.isNew
          ? 'card-badge new'
          : p.sinNicotina
            ? 'card-badge ok'
            : p.precio >= 75
              ? 'card-badge gold'
              : 'card-badge';
        return (
          '<article class="product-card">' +
          '<div class="card-media" data-open-id="' + p.id + '" style="cursor:pointer;">' +
          '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '" loading="lazy" />' +
          (p.badge ? '<span class="' + badgeCls + '">' + esc(p.badge) + '</span>' : '') +
          (galCount > 1 ? '<span class="card-photos">' + galCount + ' fotos</span>' : '') +
          '</div>' +
          '<div class="card-body">' +
          '<span class="card-cat">' + esc(p.cat) + '</span>' +
          '<h3 class="card-title">' + esc(p.nombre) + '</h3>' +
          '<p class="card-desc">' + esc(p.desc) + '</p>' +
          '<div class="card-specs">' +
          (p.specs || []).slice(0, 3).map((s) => '<span class="spec-pill">' + esc(s) + '</span>').join('') +
          '</div>' +
          '<div class="card-foot">' +
          '<div class="price-col">' +
          '<strong class="price-main">' + esc(pr.main) + '</strong>' +
          '<span class="price-sub">' + esc(pr.sub) + '</span>' +
          '</div>' +
          '<div class="card-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-open-id="' + p.id + '">' +
          (varCount > 1 ? 'Ver opciones' : 'Ver fotos') +
          '</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-quick-add="' + p.id + '">+ Agregar</button>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  /* ================= MODAL ================= */
  function openProductModal(id) {
    const p = PRODUCTOS.find((x) => x.id === Number(id));
    if (!p) return;
    state.modalProduct = p;
    const firstVar = p.variantes && p.variantes.length ? p.variantes[0] : null;
    state.modalVariant = firstVar ? firstVar.nombre : '';
    state.modalVariantPrice = firstVar && Number(firstVar.precio) > 0 ? Number(firstVar.precio) : p.precio;

    const pr = fmtPricePair(state.modalVariantPrice);
    $('modalCat').textContent = p.cat;
    $('modalTitle').textContent = p.nombre;
    $('modalPriceMain').textContent = pr.main;
    $('modalPriceAlt').textContent = pr.sub;
    $('modalDesc').textContent = p.desc;
    $('modalQty').value = 1;

    $('modalSpecs').innerHTML = (p.specs || []).map((s) => '<span class="spec-pill">' + esc(s) + '</span>').join('');

    const gal = p.galeria && p.galeria.length ? p.galeria : [p.img];
    setModalImage(firstVar && firstVar.img ? firstVar.img : gal[0], p.nombre);
    $('modalThumbs').innerHTML = gal
      .map(
        (src, i) =>
          '<button type="button" class="thumb-btn' + (i === 0 ? ' active' : '') + '" data-thumb-src="' + esc(src) + '" aria-label="Foto ' + (i + 1) + '">' +
          '<img src="' + esc(src) + '" alt="' + esc(p.nombre) + ' foto ' + (i + 1) + '" />' +
          '</button>'
      )
      .join('');

    const varWrap = $('modalVariantsWrap');
    if (p.variantes && p.variantes.length) {
      varWrap.classList.remove('hidden');
      $('modalVariants').innerHTML = p.variantes
        .map(
          (v, idx) =>
            '<button type="button" class="var-pill' + (idx === 0 ? ' active' : '') + '" data-var-name="' + esc(v.nombre) + '" data-var-img="' + esc(v.img || p.img) + '"' + (Number(v.precio) > 0 ? ' data-var-price="' + Number(v.precio) + '"' : '') + '>' +
            esc(v.nombre) +
            '</button>'
        )
        .join('');
    } else {
      varWrap.classList.add('hidden');
      $('modalVariants').innerHTML = '';
    }

    $('productModal').classList.remove('hidden');
    document.body.classList.add('no-scroll');
    currentViewedItem = p.nombre;
    trackWebAction('product_view', { id: p.id, nombre: p.nombre, cat: p.cat, precio: state.modalVariantPrice });
    sendPresencePing('online');
  }

  function setModalImage(src, alt) {
    const img = $('modalMainImg');
    if (!img) return;
    img.src = src;
    if (alt) img.alt = alt;
  }

  function closeProductModal() {
    const m = $('productModal');
    if (m) m.classList.add('hidden');
    const drawer = $('cartDrawer');
    if (drawer && drawer.classList.contains('hidden')) document.body.classList.remove('no-scroll');
  }

  /* ================= WHOLESALE ================= */
  function renderWholesaleMix() {
    const list = $('whMixList');
    if (!list) return;
    list.innerHTML = WHOLESALE_MIX_ITEMS.map((it) => {
      const qty = state.whMixQty[it.id] || 0;
      return (
        '<div class="wh-mix-row">' +
        '<div class="wh-mix-top">' +
        '<img src="' + esc(it.img) + '" alt="' + esc(it.nombre) + '" loading="lazy" />' +
        '<div class="wh-mix-meta">' +
        '<strong>' + esc(it.nombre) + '</strong>' +
        '<div class="wh-mix-prices"><span class="wh-tag-mayor">Mayor: $' + it.mayor + ' c/u</span> <span class="wh-tag-detal">Detal $' + it.detal + '</span></div>' +
        '</div>' +
        '</div>' +
        '<div class="wh-mix-bottom">' +
        '<span class="wh-qty-label">Unidades:</span>' +
        '<div class="qty-inline">' +
        '<button type="button" class="qty-btn" data-wh-step="' + it.id + '" data-delta="-1" aria-label="Restar">−</button>' +
        '<input type="number" min="0" max="200" value="' + qty + '" data-wh-input="' + it.id + '" aria-label="Cantidad ' + esc(it.nombre) + '" />' +
        '<button type="button" class="qty-btn" data-wh-step="' + it.id + '" data-delta="1" aria-label="Sumar">+</button>' +
        '</div>' +
        '</div>' +
        '</div>'
      );
    }).join('');
    updateWholesaleTotals();
  }

  function updateWholesaleTotals() {
    const caliEl = $('caliMidQty');
    if (!caliEl) return;
    const caliQty = Math.min(11, Math.max(6, parseInt(caliEl.value, 10) || 6));
    caliEl.value = caliQty;
    $('caliMidTotal').textContent = fmtUsd(caliQty === 9 ? 150 : caliQty * 31);

    let units = 0;
    let totalUsd = 0;
    let detalUsd = 0;
    WHOLESALE_MIX_ITEMS.forEach((it) => {
      const q = Math.max(0, parseInt(state.whMixQty[it.id], 10) || 0);
      units += q;
      totalUsd += q * it.mayor;
      detalUsd += q * it.detal;
    });

    const save = Math.max(0, detalUsd - totalUsd);
    $('whMixUnits').textContent = units + ' / 12 uds mín.';
    $('whMixTotal').textContent = state.currency === 'USD' ? fmtUsd(totalUsd) : fmtBs(totalUsd);
    $('whMixSave').textContent = 'Ahorro: ' + fmtUsd(save);

    const btn = $('btnAddWhMix');
    if (units >= 12) {
      btn.disabled = false;
      btn.textContent = 'Agregar Lote Surtido (' + units + ' uds · ' + fmtUsd(totalUsd) + ')';
    } else {
      btn.disabled = true;
      btn.textContent = 'Faltan ' + (12 - units) + ' uds para activar Mayor 12+';
    }
  }

  /* ================= CART & DIRECT PAYMENT (FROM DECRYPTED RAM ONLY) ================= */
  function addToCart(item) {
    const existing = state.cart.find((c) => c.key === item.key);
    if (existing) existing.cantidad += item.cantidad;
    else state.cart.push(item);
    renderCart();
    showToast('Agregado: ' + item.nombre);
    trackWebAction('add_cart', {
      nombre: item.nombre,
      variante: item.variante || '',
      qty: item.cantidad,
      precioUnit: item.precioUnit,
      totalUsd: Number((item.precioUnit * item.cantidad).toFixed(2))
    });
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter((c) => c.key !== key);
    renderCart();
  }

  function openCart() {
    $('cartBackdrop')?.classList.remove('hidden');
    $('cartDrawer')?.classList.remove('hidden');
    document.body.classList.add('no-scroll');
    const sub = state.cart.reduce((a, it) => a + it.precioUnit * it.cantidad, 0);
    trackWebAction('open_cart', { items: state.cart.reduce((a, it) => a + it.cantidad, 0), subtotalUsd: Number(sub.toFixed(2)) });
  }

  function closeCart() {
    $('cartBackdrop')?.classList.add('hidden');
    $('cartDrawer')?.classList.add('hidden');
    const m = $('productModal');
    if (m && m.classList.contains('hidden')) document.body.classList.remove('no-scroll');
  }

  function renderRevealedPayment(payCode, subtotalUsd) {
    const card = $('revealedPayCard');
    const titleEl = $('revealedPayTitle');
    const bodyEl = $('revealedPayBody');
    if (!card || !titleEl || !bodyEl || !PAYMENT_ACCOUNTS) return;

    const pm = PAYMENT_ACCOUNTS.pagoMovil;
    const bp = PAYMENT_ACCOUNTS.binancePay;

    if (payCode === 'BINANCE') {
      titleEl.textContent = 'Cuenta Oficial — Binance Pay (USDT)';
      const lines = [
        'Binance Pay',
        'ID: ' + bp.id,
        'Nombre: ' + bp.nombre,
        'Monto productos: ' + fmtUsd(subtotalUsd)
      ];
      lastRevealedPayText = lines.join('\n');
    } else {
      titleEl.textContent = 'Cuenta Oficial — Pago Móvil (Bs)';
      const lines = [
        'Banco: ' + pm.banco,
        'Teléfono: ' + pm.telefono,
        'Cédula: ' + pm.cedula,
        'Monto aprox. productos: ' + fmtBs(subtotalUsd) + ' (tasa ' + fmtRate(state.tasaUsdt) + ')'
      ];
      lastRevealedPayText = lines.join('\n');
    }
    bodyEl.textContent = lastRevealedPayText;
    card.classList.remove('hidden');
  }

  function renderCart() {
    const totalCount = state.cart.reduce((acc, it) => acc + it.cantidad, 0);
    const countEl = $('cartCount');
    if (countEl) countEl.textContent = totalCount;

    const wrap = $('cartItems');
    const form = $('checkoutForm');
    if (!wrap || !form) return;

    if (!state.cart.length) {
      wrap.innerHTML =
        '<div class="cart-empty">Tu carrito está vacío.<br />Agrega equipos, desechables, esencias o lotes al mayor para generar tu pedido.</div>';
      form.classList.add('hidden');
      $('orderSummaryBox')?.classList.add('hidden');
      return;
    }

    form.classList.remove('hidden');
    let subtotalUsd = 0;

    wrap.innerHTML = state.cart
      .map((it) => {
        const sub = it.precioUnit * it.cantidad;
        subtotalUsd += sub;
        return (
          '<div class="cart-row">' +
          '<img src="' + esc(it.img) + '" alt="' + esc(it.nombre) + '" />' +
          '<div>' +
          '<strong>' + esc(it.nombre) + '</strong>' +
          (it.variante ? '<small>' + esc(it.variante) + '</small>' : '') +
          '<div class="cart-row-price">' + it.cantidad + ' x ' + fmtUsd(it.precioUnit) + ' = ' + fmtUsd(sub) + '</div>' +
          '</div>' +
          '<button type="button" class="cart-remove" data-remove-key="' + esc(it.key) + '" aria-label="Quitar">✕</button>' +
          '</div>'
        );
      })
      .join('');

    $('totUsd').textContent = fmtUsd(subtotalUsd);
    $('totBs').textContent = fmtBs(subtotalUsd);

    const paySel = $('paymentMethod');
    renderRevealedPayment(paySel ? paySel.value : 'PAGO_MOVIL', subtotalUsd);
  }

  function generateOrderCode() {
    const rnd = crypto.getRandomValues(new Uint32Array(1))[0] % 9000 + 1000;
    return 'CVS-' + String(rnd);
  }

  function buildOrderSummaryText(orderRef) {
    const mode = $('deliveryMode').value;
    const zone = $('deliveryZone').value.trim();
    const alias = $('customerAlias').value.trim();
    const channel = $('contactChannel').value;
    const contact = $('contactValue').value.trim();
    const payCode = $('paymentMethod').value;
    const payLabel = payCode === 'BINANCE' ? 'Binance Pay (USDT)' : 'Pago Móvil (Bs a tasa USDT)';
    const notes = $('customerNotes').value.trim();

    let subtotal = 0;
    const activeCod = String(state.activeAccessCode || '').trim();
    const lines = [];
    if (activeCod) lines.push(activeCod);
    lines.push(
      'PEDIDO CARACAS VAP SHOP · REF ' + orderRef,
      '------------------------------------'
    );
    state.cart.forEach((it, idx) => {
      const sub = it.precioUnit * it.cantidad;
      subtotal += sub;
      lines.push(
        (idx + 1) + '. ' + it.nombre + (it.variante ? ' [' + it.variante + ']' : '') +
        ' x' + it.cantidad + ' — ' + fmtUsd(sub)
      );
    });
    lines.push('------------------------------------');
    lines.push('Subtotal productos: ' + fmtUsd(subtotal) + ' (Ref.: ' + fmtBs(subtotal) + ' a tasa ' + fmtRate(state.tasaUsdt) + ')');
    lines.push('Cliente / Alias: ' + alias);
    lines.push('Contacto: ' + channel + ' · ' + contact);
    lines.push('Entrega: ' + mode + ' (' + zone + ')');
    lines.push('Pago: ' + payLabel);
    if (notes) lines.push('Notas: ' + notes);
    lines.push('Listo para enviar capture del pago y coordinar el despacho.');
    return { text: lines.join('\n'), subtotal, payCode, payLabel };
  }

  async function handleOrderSubmit(e) {
    e.preventDefault();
    if (!state.cart.length) return;

    const zone = $('deliveryZone').value.trim();
    const alias = $('customerAlias').value.trim();
    const contact = $('contactValue').value.trim();
    if (!zone) { $('deliveryZone').focus(); showToast('Indica tu zona en Caracas o agencia MRW/Zoom'); return; }
    if (!alias) { $('customerAlias').focus(); showToast('Indica tu nombre o alias'); return; }
    if (!contact) { $('contactValue').focus(); showToast('Indica tu WhatsApp o Telegram'); return; }

    const btn = $('btnSubmitOrder');
    btn.disabled = true;
    btn.textContent = 'Validando pedido...';

    const liveCheck = await verifyAccessAndDecrypt(state.activeAccessCode, true);
    if (!liveCheck.ok) {
      btn.disabled = false;
      btn.textContent = 'Generar Resumen del Pedido';
      if (liveCheck.hardBlock) {
        await saveSecurityState(99, true);
        showPermanentLockout(liveCheck.reason);
      } else {
        lockStore(liveCheck.reason);
      }
      return;
    }

    const orderRef = generateOrderCode();
    const { text, subtotal, payCode } = buildOrderSummaryText(orderRef);

    renderRevealedPayment(payCode, subtotal);
    $('orderRefBadge').textContent = 'Pedido ' + orderRef;
    $('orderSaveStatus').textContent = '✓ Resumen listo. Cópialo y envíalo junto al capture de tu pago por el chat.';
    $('orderSummaryText').value = text;
    $('orderSummaryBox').classList.remove('hidden');

    btn.disabled = false;
    btn.textContent = 'Generar Resumen del Pedido';
    showToast('Resumen ' + orderRef + ' generado');

    try {
      if (alias) {
        sessionStorage.setItem('cvs_wa_user_alias', alias);
        localStorage.setItem('cvs_wa_user_alias', alias);
      }
      if (($('contactChannel')?.value || '') === 'WhatsApp' && contact) {
        sessionStorage.setItem('cvs_wa_user_phone', contact);
        localStorage.setItem('cvs_wa_user_phone', contact);
      }
    } catch (_e) {}

    trackWebAction('order_submit', {
      orderRef: orderRef,
      subtotalUsd: Number(subtotal.toFixed(2)),
      deliveryMode: $('deliveryMode')?.value || '',
      zone: zone,
      alias: alias,
      contactChannel: $('contactChannel')?.value || '',
      contactValue: contact,
      payMethod: payCode,
      items: state.cart.map((it) => it.cantidad + 'x ' + it.nombre + (it.variante ? ' (' + it.variante + ')' : '')).join(' | ').slice(0, 420)
    });
  }

  /* ================= EVENTS ================= */
  function selectCategory(cat) {
    state.category = cat;
    document.querySelectorAll('#categoryFilters .filter-btn').forEach((b) => {
      const active = b.dataset.cat === cat;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderCatalog();
  }

  function refreshAllPrices() {
    renderHeroShowcase();
    renderQuizResults();
    renderCatalog();
    updateWholesaleTotals();
    renderCart();
  }

  function switchStorePage(pageName) {
    const valid = ['detal', 'mayorista', 'info'];
    const target = valid.includes(pageName) ? pageName : 'detal';
    const prev = currentStorePage;
    currentStorePage = target;
    currentViewedItem = '';
    valid.forEach((p) => {
      const sec = $('page-' + p);
      if (sec) sec.classList.toggle('hidden', p !== target);
    });
    document.querySelectorAll('.page-tab-btn[data-page-nav]').forEach((b) => {
      b.classList.toggle('active', b.dataset.pageNav === target);
    });
    try {
      if (window.location.hash !== '#' + target) {
        window.history.replaceState({}, '', '#' + target);
      }
    } catch (_e) {}
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (prev !== target && state.activeAccessCode) {
      trackWebAction('page_view', { page: target });
    }
  }

  function bindStoreEvents() {
    const app = $('storeApp');
    if (!app) return;

    // Inicializar página según hash (#mayorista / #info / #detal)
    const initHash = String(window.location.hash || '').replace(/^#/, '');
    if (initHash === 'mayorista' || initHash === 'info') {
      switchStorePage(initHash);
    } else {
      switchStorePage('detal');
    }

    app.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-page-nav]');
      if (navBtn) {
        e.preventDefault();
        switchStorePage(navBtn.dataset.pageNav);
        return;
      }
    });

    app.querySelectorAll('.cur-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        app.querySelectorAll('.cur-btn').forEach((b) => {
          const active = b.dataset.currency === state.currency;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        refreshAllPrices();
      });
    });

    $('btnHeroNuevos')?.addEventListener('click', () => selectCategory('NUEVOS'));

    // Tasa USDT bloqueada para clientes (solo lectura, fijada por la tienda)
    renderRateDisplays();

    $('searchInput')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      $('btnClearSearch')?.classList.toggle('hidden', !state.search);
      renderCatalog();
      clearTimeout(searchTrackTimer);
      const qTrim = String(state.search || '').trim();
      if (qTrim.length >= 2) {
        searchTrackTimer = setTimeout(() => {
          trackWebAction('search', { query: qTrim.slice(0, 80), results: getFilteredProducts().length });
        }, 1500);
      }
    });
    $('btnClearSearch')?.addEventListener('click', () => {
      state.search = '';
      if ($('searchInput')) $('searchInput').value = '';
      $('btnClearSearch')?.classList.add('hidden');
      renderCatalog();
    });
    $('sortSelect')?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    $('categoryFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      selectCategory(btn.dataset.cat);
      trackWebAction('filter', { category: btn.dataset.cat });
    });

    $('quizTypeRow')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      state.quizType = btn.dataset.qtype;
      $('quizTypeRow').querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderQuizResults();
    });
    $('quizBudgetRow')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      state.quizBudget = btn.dataset.qbudget;
      $('quizBudgetRow').querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderQuizResults();
    });

    app.addEventListener('click', (e) => {
      const quickBtn = e.target.closest('[data-quick-add]');
      if (quickBtn) {
        const p = PRODUCTOS.find((x) => x.id === Number(quickBtn.dataset.quickAdd));
        if (!p) return;
        if (p.variantes && p.variantes.length > 1) {
          openProductModal(p.id);
          return;
        }
        addToCart({
          key: 'p_' + p.id,
          nombre: p.nombre,
          variante: p.variantes && p.variantes[0] ? p.variantes[0].nombre : '',
          precioUnit: p.precio,
          cantidad: 1,
          img: p.img
        });
        return;
      }

      const openEl = e.target.closest('[data-open-id]');
      if (openEl) {
        openProductModal(openEl.dataset.openId);
        return;
      }

      const rmBtn = e.target.closest('[data-remove-key]');
      if (rmBtn) removeFromCart(rmBtn.dataset.removeKey);
    });

    $('modalThumbs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.thumb-btn');
      if (!btn) return;
      setModalImage(btn.dataset.thumbSrc);
      $('modalThumbs').querySelectorAll('.thumb-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });

    $('modalVariants')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.var-pill');
      if (!btn) return;
      state.modalVariant = btn.dataset.varName;
      if (btn.dataset.varImg) setModalImage(btn.dataset.varImg);
      const vp = Number(btn.dataset.varPrice);
      const unitPrice = vp > 0 ? vp : (state.modalProduct ? state.modalProduct.precio : 0);
      state.modalVariantPrice = unitPrice;
      const pr = fmtPricePair(unitPrice);
      if ($('modalPriceMain')) $('modalPriceMain').textContent = pr.main;
      if ($('modalPriceAlt')) $('modalPriceAlt').textContent = pr.sub;
      $('modalVariants').querySelectorAll('.var-pill').forEach((b) => b.classList.toggle('active', b === btn));
    });

    $('btnModalMinus')?.addEventListener('click', () => {
      $('modalQty').value = Math.max(1, (parseInt($('modalQty').value, 10) || 1) - 1);
    });
    $('btnModalPlus')?.addEventListener('click', () => {
      $('modalQty').value = Math.min(50, (parseInt($('modalQty').value, 10) || 1) + 1);
    });
    $('btnModalAdd')?.addEventListener('click', () => {
      const p = state.modalProduct;
      if (!p) return;
      const qty = Math.min(50, Math.max(1, parseInt($('modalQty').value, 10) || 1));
      const unitPrice = Number(state.modalVariantPrice) > 0 ? Number(state.modalVariantPrice) : p.precio;
      addToCart({
        key: 'p_' + p.id + '_' + state.modalVariant,
        nombre: p.nombre,
        variante: state.modalVariant,
        precioUnit: unitPrice,
        cantidad: qty,
        img: $('modalMainImg').src || p.img
      });
      closeProductModal();
    });

    $('btnCloseModal')?.addEventListener('click', closeProductModal);
    $('productModal')?.addEventListener('click', (e) => {
      if (e.target === $('productModal')) closeProductModal();
    });

    // Lightbox para ampliar fotos reales de mercancía mayorista
    function openPhotoLightbox(src, cap) {
      const lb = $('photoLightbox');
      if (!lb || !src) return;
      if ($('lightboxImg')) {
        $('lightboxImg').src = src;
        $('lightboxImg').alt = cap || 'Stock mayorista Caracas Vap Shop';
      }
      if ($('lightboxCap')) $('lightboxCap').textContent = cap || '';
      lb.classList.remove('hidden');
      document.body.classList.add('no-scroll');
    }
    function closePhotoLightbox() {
      const lb = $('photoLightbox');
      if (lb) lb.classList.add('hidden');
      const pm = $('productModal');
      const dr = $('cartDrawer');
      if ((!pm || pm.classList.contains('hidden')) && (!dr || dr.classList.contains('hidden'))) {
        document.body.classList.remove('no-scroll');
      }
    }
    app.addEventListener('click', (e) => {
      const z = e.target.closest('[data-zoom-src]');
      if (z) {
        e.preventDefault();
        openPhotoLightbox(z.dataset.zoomSrc, z.dataset.zoomCap || '');
      }
    });
    $('btnCloseLightbox')?.addEventListener('click', closePhotoLightbox);
    $('photoLightbox')?.addEventListener('click', (e) => {
      if (e.target === $('photoLightbox')) closePhotoLightbox();
    });

    // Combos Mayoristas Directos (Death Row 6x $250, Cali 10-Pack / Medio Mayor, Cali 12x $200)
    $('btnAddWhDeathRow6')?.addEventListener('click', () => {
      addToCart({
        key: 'wh_deathrow_6pack',
        nombre: '[MAYOR] Combo Death Row 3.5 ml (6 uds)',
        variante: 'Sabores surtidos THC-A · Oferta 6x $250 USDT',
        precioUnit: 250,
        cantidad: 1,
        img: 'img/wh_deathrow_pack.jpg'
      });
      openCart();
    });

    $('btnAddWhCali12')?.addEventListener('click', () => {
      addToCart({
        key: 'wh_cali_12pack',
        nombre: '[MAYOR] Lote Cali UL20000 (12 uds)',
        variante: 'Sabores surtidos ($16.67 c/u · 12 uds)',
        precioUnit: 200,
        cantidad: 1,
        img: 'img/wh_cali_boxes5.jpg'
      });
      openCart();
    });

    $('btnAddWhAetherThc6')?.addEventListener('click', () => {
      addToCart({
        key: 'wh_aether_thc_6pack',
        nombre: '[MAYOR] Caja Aether Labs Full Spectrum THC (6 uds)',
        variante: 'Caja display 6 uds × 50 ml · Cepas surtidas ($28.33 c/u)',
        precioUnit: 170,
        cantidad: 1,
        img: 'img/es_aether_thc_box.jpg'
      });
      openCart();
    });

    $('btnAddWhAetherNic6')?.addEventListener('click', () => {
      addToCart({
        key: 'wh_aether_nic_6pack',
        nombre: '[MAYOR] Caja Aether Labs 3% Nicotina (6 uds)',
        variante: 'Caja display 6 uds × 50 ml · Sabores surtidos ($13.33 c/u)',
        precioUnit: 80,
        cantidad: 1,
        img: 'img/es_aether_nic_trays.jpg'
      });
      openCart();
    });

    let selectedCali6Flavor = 'Blue Mint';
    let selectedCali6Img = 'img/wh_cali_6_blue_mint.jpg';

    function updateCaliCardPreview(qty) {
      const imgEl = $('whCaliCardImg');
      const mediaEl = $('whCaliCardMedia');
      const tagEl = $('whCaliCardTag');
      if (qty === 9) {
        if (imgEl) imgEl.src = 'img/wh_cali_box1.jpg';
        if (mediaEl) {
          mediaEl.dataset.zoomSrc = 'img/wh_cali_box1.jpg';
          mediaEl.dataset.zoomCap = 'Caja Display Surtida Cali UL20000 — 9 unidades';
        }
        if (tagEl) tagEl.textContent = 'CAJA SURTIDA 9 UDS';
      } else {
        if (imgEl) imgEl.src = selectedCali6Img;
        if (mediaEl) {
          mediaEl.dataset.zoomSrc = selectedCali6Img;
          mediaEl.dataset.zoomCap = 'Cali UL20000 — Caja 6 unidades (6PCS/PACK) · ' + selectedCali6Flavor;
        }
        if (tagEl) tagEl.textContent = 'CAJA 6 UDS (6PCS/PACK) · ' + selectedCali6Flavor.toUpperCase();
      }
    }

    $('whCali6Flavors')?.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-cali6-flavor]');
      if (!pill) return;
      selectedCali6Flavor = pill.dataset.cali6Flavor || 'Blue Mint';
      selectedCali6Img = pill.dataset.cali6Img || 'img/wh_cali_6_blue_mint.jpg';
      $('whCali6Flavors').querySelectorAll('.wh-flv-pill').forEach((b) => b.classList.toggle('active', b === pill));
      if ($('caliMidQty')) $('caliMidQty').value = 6;
      app.querySelectorAll('[data-cali-preset]').forEach((b) => b.classList.toggle('active', b.dataset.caliPreset === '6'));
      updateCaliCardPreview(6);
      updateWholesaleTotals();
    });

    app.querySelectorAll('[data-cali-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.caliPreset, 10) || 6;
        if ($('caliMidQty')) $('caliMidQty').value = val;
        app.querySelectorAll('[data-cali-preset]').forEach((b) => b.classList.toggle('active', b === btn));
        updateCaliCardPreview(val);
        updateWholesaleTotals();
      });
    });

    $('btnCaliMidMinus')?.addEventListener('click', () => {
      const next = Math.max(6, (parseInt($('caliMidQty').value, 10) || 6) - 1);
      $('caliMidQty').value = next;
      updateCaliCardPreview(next);
      updateWholesaleTotals();
    });
    $('btnCaliMidPlus')?.addEventListener('click', () => {
      const next = Math.min(11, (parseInt($('caliMidQty').value, 10) || 6) + 1);
      $('caliMidQty').value = next;
      updateCaliCardPreview(next);
      updateWholesaleTotals();
    });
    $('caliMidQty')?.addEventListener('input', () => {
      const next = Math.min(11, Math.max(6, parseInt($('caliMidQty').value, 10) || 6));
      updateCaliCardPreview(next);
      updateWholesaleTotals();
    });
    $('btnAddCaliMid')?.addEventListener('click', () => {
      const qty = Math.min(11, Math.max(6, parseInt($('caliMidQty').value, 10) || 6));
      const isBox6 = qty === 6;
      const isBox9 = qty === 9;
      addToCart({
        key: 'wh_cali_mid_' + qty + (isBox6 ? '_' + selectedCali6Flavor : ''),
        nombre: isBox9 ? '[MAYOR] Caja Cali UL20000 (9 uds)' : '[MAYOR] Cali UL20000 (' + qty + ' uds)',
        variante: isBox6
          ? 'Caja 6 uds (6PCS/PACK) · ' + selectedCali6Flavor + ' ($31 c/u)'
          : isBox9
            ? 'Caja display surtida 9 uds (Oferta 24h $150)'
            : 'Sabores surtidos ($31 c/u)',
        precioUnit: isBox9 ? 150 : 31,
        cantidad: isBox9 ? 1 : qty,
        img: isBox9 ? 'img/wh_cali_box1.jpg' : selectedCali6Img
      });
      openCart();
    });

    $('whMixList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wh-step]');
      if (!btn) return;
      const id = btn.dataset.whStep;
      const delta = parseInt(btn.dataset.delta, 10) || 0;
      const next = Math.max(0, Math.min(200, (state.whMixQty[id] || 0) + delta));
      state.whMixQty[id] = next;
      const inp = $('whMixList').querySelector('[data-wh-input="' + id + '"]');
      if (inp) inp.value = next;
      updateWholesaleTotals();
    });
    $('whMixList')?.addEventListener('input', (e) => {
      const inp = e.target.closest('[data-wh-input]');
      if (!inp) return;
      state.whMixQty[inp.dataset.whInput] = Math.max(0, Math.min(200, parseInt(inp.value, 10) || 0));
      updateWholesaleTotals();
    });
    $('btnAddWhMix')?.addEventListener('click', () => {
      const chosen = WHOLESALE_MIX_ITEMS.filter((it) => (state.whMixQty[it.id] || 0) > 0);
      const totalUds = chosen.reduce((a, it) => a + state.whMixQty[it.id], 0);
      if (totalUds < 12) return;
      const totalUsd = chosen.reduce((a, it) => a + state.whMixQty[it.id] * it.mayor, 0);
      const detalle = chosen.map((it) => state.whMixQty[it.id] + 'x ' + it.nombre.split('(')[0].trim()).join(' · ');
      addToCart({
        key: 'wh_mix_' + Date.now(),
        nombre: '[MAYOR 12+] Lote Surtido (' + totalUds + ' uds)',
        variante: detalle,
        precioUnit: totalUsd,
        cantidad: 1,
        img: chosen[0].img
      });
      openCart();
    });

    $('btnOpenCart')?.addEventListener('click', openCart);
    $('btnCloseCart')?.addEventListener('click', closeCart);
    $('cartBackdrop')?.addEventListener('click', closeCart);
    $('paymentMethod')?.addEventListener('change', renderCart);
    $('checkoutForm')?.addEventListener('submit', handleOrderSubmit);

    $('btnCopyPayData')?.addEventListener('click', async () => {
      if (!lastRevealedPayText) return;
      const sub = state.cart.reduce((a, it) => a + it.precioUnit * it.cantidad, 0);
      trackWebAction('copy_pay', { payMethod: $('paymentMethod')?.value || 'PAGO_MOVIL', subtotalUsd: Number(sub.toFixed(2)) });
      try {
        await navigator.clipboard.writeText(lastRevealedPayText);
        showToast('Datos de pago copiados');
      } catch (_e) {
        showToast('Selecciona y copia los datos de pago');
      }
    });

    $('btnCopyOrder')?.addEventListener('click', async () => {
      const txt = $('orderSummaryText').value;
      if (!txt) return;
      trackWebAction('copy_order', { ref: $('orderRefBadge')?.textContent || '' });
      try {
        await navigator.clipboard.writeText(txt);
        showToast('Resumen copiado al portapapeles');
      } catch (_e) {
        $('orderSummaryText').select();
        document.execCommand('copy');
        showToast('Resumen copiado');
      }
    });

    /* ================= BOTÓN WHATSAPP CON REGISTRO OBLIGATORIO DE TELÉFONO ================= */
    function openWaLeadModal(prefillNote) {
      const modal = $('waLeadModal');
      if (!modal) return;
      const phoneInp = $('waLeadPhone');
      const aliasInp = $('waLeadAlias');
      const noteInp = $('waLeadNote');
      const errEl = $('waLeadError');
      if (errEl) errEl.classList.add('hidden');

      try {
        const savedPhone = sessionStorage.getItem('cvs_wa_user_phone') || localStorage.getItem('cvs_wa_user_phone') || '';
        const savedAlias = sessionStorage.getItem('cvs_wa_user_alias') || localStorage.getItem('cvs_wa_user_alias') || '';
        if (phoneInp && !phoneInp.value) {
          phoneInp.value = savedPhone || ($('contactChannel')?.value === 'WhatsApp' ? ($('contactValue')?.value || '').trim() : '');
        }
        if (aliasInp && !aliasInp.value) {
          aliasInp.value = savedAlias || ($('customerAlias')?.value || '').trim();
        }
      } catch (_e) {}

      if (noteInp) {
        if (prefillNote) {
          noteInp.value = prefillNote;
        } else if (!noteInp.value && state.cart.length) {
          const itemsStr = state.cart.map((it) => it.cantidad + 'x ' + it.nombre + (it.variante ? ' (' + it.variante + ')' : '')).join(', ');
          noteInp.value = 'Me interesa: ' + itemsStr;
        }
      }

      modal.classList.remove('hidden');
      document.body.classList.add('no-scroll');
      if (phoneInp) setTimeout(() => phoneInp.focus(), 60);
    }

    function closeWaLeadModal() {
      const modal = $('waLeadModal');
      if (modal) modal.classList.add('hidden');
      const pm = $('productModal');
      const dr = $('cartDrawer');
      if ((!pm || pm.classList.contains('hidden')) && (!dr || dr.classList.contains('hidden'))) {
        document.body.classList.remove('no-scroll');
      }
    }

    $('btnFloatWa')?.addEventListener('click', () => {
      trackWebAction('wa_open', { source: 'float_btn' });
      openWaLeadModal('');
    });
    app.addEventListener('click', (e) => {
      const waBtn = e.target.closest('[data-open-wa-modal]');
      if (!waBtn) return;
      e.preventDefault();
      trackWebAction('wa_open', { source: waBtn.dataset.openWaModal || 'page_btn' });
      openWaLeadModal('');
    });
    $('btnSendOrderWa')?.addEventListener('click', () => {
      trackWebAction('wa_open', { source: 'order_summary' });
      const summary = ($('orderSummaryText')?.value || '').trim();
      openWaLeadModal(summary);
    });
    $('btnCloseWaModal')?.addEventListener('click', closeWaLeadModal);
    $('waLeadModal')?.addEventListener('click', (e) => {
      if (e.target === $('waLeadModal')) closeWaLeadModal();
    });

    $('waLeadForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = $('waLeadError');
      const phoneInp = $('waLeadPhone');
      const aliasInp = $('waLeadAlias');
      const noteInp = $('waLeadNote');
      const submitBtn = $('btnWaLeadSubmit');
      if (errEl) errEl.classList.add('hidden');

      const rawPhone = (phoneInp?.value || '').trim();
      const digits = rawPhone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        if (errEl) {
          errEl.textContent = 'Ingresa un número de WhatsApp válido (mínimo 10 dígitos, ej. 0412 1234567 o +58 414...).';
          errEl.classList.remove('hidden');
        }
        phoneInp && phoneInp.focus();
        return;
      }

      if (!WHATSAPP_DEST || !WHATSAPP_DEST.digits) {
        if (errEl) {
          errEl.textContent = 'WhatsApp no disponible temporalmente. Intenta de nuevo en unos momentos.';
          errEl.classList.remove('hidden');
        }
        return;
      }

      const alias = (aliasInp?.value || '').trim();
      const note = (noteInp?.value || '').trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Abriendo WhatsApp...';
      }

      try {
        sessionStorage.setItem('cvs_wa_user_phone', rawPhone);
        localStorage.setItem('cvs_wa_user_phone', rawPhone);
        if (alias) {
          sessionStorage.setItem('cvs_wa_user_alias', alias);
          localStorage.setItem('cvs_wa_user_alias', alias);
        }
      } catch (_e) {}

      const ip = await fetchClientIp();
      const meta = getClientScreenInfo();
      await sendEncryptedEvent(SESSION_MASTER_BYTES, LOG_ENDPOINT, {
        type: 'wa_contact',
        code: state.activeAccessCode || '',
        sid: SESSION_ID,
        phone: rawPhone,
        phoneDigits: digits,
        alias: alias,
        note: note.slice(0, 600),
        ip: ip || '',
        device: detectDeviceSummary(),
        screen: meta.screen,
        hwFp: meta.hwFp
      });

      const activeCod = String(state.activeAccessCode || '').trim();
      const noteAlreadyHasOrder = activeCod && note && note.indexOf(activeCod) === 0;
      const msgLines = [];
      if (noteAlreadyHasOrder) {
        msgLines.push(note);
      } else {
        if (activeCod) msgLines.push(activeCod);
        msgLines.push('Hola Caracas Vap Shop, vengo del catálogo web.');
        if (alias) msgLines.push('Soy ' + alias + '.');
        if (note) {
          msgLines.push('');
          msgLines.push(note);
        }
      }
      const waUrl = 'https://wa.me/' + WHATSAPP_DEST.digits + '?text=' + encodeURIComponent(msgLines.join('\n'));

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Continuar a WhatsApp';
      }
      closeWaLeadModal();
      showToast('Abriendo WhatsApp...');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCart();
      const wm = $('waLeadModal');
      if (wm) wm.classList.add('hidden');
      const lb = $('photoLightbox');
      if (lb) lb.classList.add('hidden');
      document.body.classList.remove('no-scroll');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!state.activeAccessCode) return;
    flushPendingEncryptedEvents();
    if (document.visibilityState === 'visible') sendPresencePing('online');
  });

  window.addEventListener('online', () => {
    if (state.activeAccessCode) flushPendingEncryptedEvents();
  });

  window.addEventListener('pagehide', () => {
    if (state.activeAccessCode) flushPendingEncryptedEvents();
  });

  document.addEventListener('DOMContentLoaded', () => {
    initAccessGate();
  });
})();
