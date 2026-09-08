(function () {
  'use strict';

  var DB = window.OUI_DATA || { l: {}, m: {}, s: {} };
  var t = (window.I18N && window.I18N.t) || function (key) { return key; };
  var locale = (window.I18N && window.I18N.locale) || 'en';

  document.documentElement.lang = locale;

  var input = document.getElementById('input');
  var lookupBtn = document.getElementById('lookupBtn');
  var clearBtn = document.getElementById('clearBtn');
  var pasteBtn = document.getElementById('pasteBtn');
  var countHint = document.getElementById('countHint');
  var dbBadge = document.getElementById('dbBadge');
  var emptyState = document.getElementById('emptyState');
  var resultTable = document.getElementById('resultTable');
  var resultBody = document.getElementById('resultBody');

  function countEntries(obj) {
    return Object.keys(obj).length;
  }

  (function applyStaticText() {
    document.title = t('pageTitle');
    document.getElementById('heading').textContent = t('heading');
    document.getElementById('subtitle').textContent = t('subtitle');
    document.getElementById('inputLabel').textContent = t('inputLabel');
    input.placeholder = t('placeholder');
    document.getElementById('lookupBtn').textContent = t('lookupBtn');
    document.getElementById('clearBtn').textContent = t('clearBtn');
    document.getElementById('pasteBtn').textContent = t('pasteBtn');
    document.getElementById('resultHeaderMac').textContent = t('resultHeaderMac');
    document.getElementById('resultHeaderVendor').textContent = t('resultHeaderVendor');
    emptyState.textContent = t('emptyDefault');
    document.getElementById('footerLine1').textContent = t('footerLine1');
    document.getElementById('footerLine2').innerHTML = t('footerLine2');
  })();

  (function initBadge() {
    var total = countEntries(DB.l) + countEntries(DB.m) + countEntries(DB.s);
    if (total > 0) {
      dbBadge.textContent = t('dbBadgeOk', { count: total.toLocaleString() });
    } else {
      dbBadge.textContent = t('dbBadgeError');
      dbBadge.style.color = 'var(--err-text)';
      dbBadge.style.background = 'var(--err-bg)';
      dbBadge.style.borderColor = 'var(--err-border)';
    }
  })();

  // Extract MAC-like tokens from free-form pasted text.
  function extractTokens(text) {
    var pattern = /\b([0-9A-Fa-f]{2}[:-]){2,5}[0-9A-Fa-f]{2}\b|\b([0-9A-Fa-f]{4}\.){2}[0-9A-Fa-f]{4}\b|\b[0-9A-Fa-f]{6,14}\b/g;
    var matches = text.match(pattern);
    return matches || [];
  }

  function toHex(token) {
    return token.replace(/[^0-9A-Fa-f]/g, '').toUpperCase();
  }

  function formatMac(hex) {
    var pairs = [];
    for (var i = 0; i < hex.length; i += 2) {
      pairs.push(hex.substr(i, 2));
    }
    return pairs.join(':');
  }

  function lookupVendor(hex) {
    if (hex.length >= 9 && DB.s[hex.slice(0, 9)]) {
      return { vendor: DB.s[hex.slice(0, 9)], scope: 'MA-S (/36)' };
    }
    if (hex.length >= 7 && DB.m[hex.slice(0, 7)]) {
      return { vendor: DB.m[hex.slice(0, 7)], scope: 'MA-M (/28)' };
    }
    if (hex.length >= 6 && DB.l[hex.slice(0, 6)]) {
      return { vendor: DB.l[hex.slice(0, 6)], scope: 'MA-L (/24)' };
    }
    return null;
  }

  function analyze(hex) {
    if (hex.length < 6) {
      return { ok: false, message: t('msgTooShort') };
    }
    var firstOctet = parseInt(hex.slice(0, 2), 16);
    if (isNaN(firstOctet)) {
      return { ok: false, message: t('msgParseError') };
    }
    var isMulticast = (firstOctet & 0x01) === 1;
    var isLocal = (firstOctet & 0x02) === 2;

    if (isMulticast) {
      return { ok: false, message: t('msgMulticast'), tag: 'multicast' };
    }

    var hit = lookupVendor(hex);
    if (hit) {
      return { ok: true, vendor: hit.vendor, scope: hit.scope, isLocal: isLocal };
    }

    if (isLocal) {
      return { ok: false, message: t('msgLocalNoVendor'), tag: 'local' };
    }

    return { ok: false, message: t('msgNoMatch') };
  }

  function render(rows) {
    resultBody.innerHTML = '';
    if (rows.length === 0) {
      emptyState.style.display = 'block';
      emptyState.textContent = t('emptyNoMatches');
      resultTable.style.display = 'none';
      return;
    }
    emptyState.style.display = 'none';
    resultTable.style.display = 'table';

    rows.forEach(function (row) {
      var tr = document.createElement('tr');

      var macTd = document.createElement('td');
      macTd.className = 'mac';
      macTd.textContent = row.display;
      tr.appendChild(macTd);

      var vendorTd = document.createElement('td');
      if (row.result.ok) {
        vendorTd.className = 'vendor-ok';
        vendorTd.textContent = row.result.vendor;
        var tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = row.result.scope + (row.result.isLocal ? t('localBitSuffix') : '');
        vendorTd.appendChild(tag);
      } else {
        vendorTd.className = 'vendor-err';
        vendorTd.textContent = row.result.message;
      }
      tr.appendChild(vendorTd);

      resultBody.appendChild(tr);
    });
  }

  function runLookup() {
    var text = input.value || '';
    var tokens = extractTokens(text);
    var seen = {};
    var rows = [];

    tokens.forEach(function (token) {
      var hex = toHex(token);
      if (hex.length < 6) return;
      var key = hex.slice(0, 12);
      if (seen[key]) return;
      seen[key] = true;
      var display = hex.length >= 12 ? formatMac(hex.slice(0, 12)) : formatMac(hex);
      rows.push({ display: display, result: analyze(hex) });
    });

    render(rows);
    countHint.textContent = rows.length > 0 ? t('countHint', { count: rows.length }) : '';
  }

  lookupBtn.addEventListener('click', runLookup);

  clearBtn.addEventListener('click', function () {
    input.value = '';
    countHint.textContent = '';
    emptyState.style.display = 'block';
    emptyState.textContent = t('emptyDefault');
    resultTable.style.display = 'none';
  });

  pasteBtn.addEventListener('click', function () {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      alert(t('clipboardUnsupported'));
      return;
    }
    navigator.clipboard.readText().then(function (text) {
      input.value = text;
      runLookup();
    }).catch(function () {
      alert(t('clipboardFailed'));
    });
  });

  input.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      runLookup();
    }
  });
})();
