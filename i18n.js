(function () {
  'use strict';

  var STRINGS = {
    en: {
      pageTitle: 'MAC Vendor Lookup',
      heading: 'MAC Vendor Lookup',
      subtitle: 'Paste a MAC address to look up its vendor. No network requests are made \u2014 everything runs locally in your browser.',
      dbBadgeOk: 'Vendor database loaded ({count} entries, running offline)',
      dbBadgeError: 'Failed to load the vendor database (check oui-data.js)',
      inputLabel: 'MAC address(es) (multiple lines, spaces, or commas are fine)',
      placeholder: 'Examples:\n00:1A:2B:3C:4D:5E\n00-50-56-C0-00-08\n3c5ab4112233\nYou can paste several at once.',
      lookupBtn: 'Look up vendor',
      clearBtn: 'Clear',
      pasteBtn: 'Paste from clipboard',
      countHint: '{count} detected',
      resultHeaderMac: 'MAC Address',
      resultHeaderVendor: 'Vendor',
      emptyDefault: 'Results will appear here.',
      emptyNoMatches: 'No valid MAC addresses were found.',
      msgTooShort: 'Not enough hex digits (at least 6 required)',
      msgParseError: 'Could not parse the address',
      msgMulticast: 'Multicast / broadcast address',
      msgLocalNoVendor: 'Locally administered address (likely a random or virtual MAC \u2014 no vendor info)',
      msgNoMatch: 'No matching vendor found in the database',
      localBitSuffix: ' / locally administered bit set',
      clipboardUnsupported: 'Clipboard reading is not supported in this browser/environment. Please paste directly into the text area (Ctrl+V).',
      clipboardFailed: 'Failed to read the clipboard. Please paste directly into the text area (Ctrl+V).',
      footerLine1: 'The vendor database bundles public data (MA-L / MA-M / MA-S) from the IEEE Registration Authority (standards-oui.ieee.org).',
      footerLine2: 'Data is loaded from <code>oui-data.js</code> on this device; nothing is sent externally.'
    },
    ja: {
      pageTitle: 'MAC Vendor Lookup',
      heading: 'MAC Vendor Lookup',
      subtitle: 'MAC\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308A\u4ED8\u3051\u308B\u3068\u3001\u30D9\u30F3\u30C0\u30FC\uFF08\u88FD\u9020\u5143\uFF09\u540D\u3092\u8ABF\u3079\u307E\u3059\u3002\u901A\u4FE1\u306F\u4E00\u5207\u767A\u751F\u305B\u305A\u3001\u3059\u3079\u3066\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u5185\u3060\u3051\u3067\u51E6\u7406\u3055\u308C\u307E\u3059\u3002',
      dbBadgeOk: '\u30D9\u30F3\u30C0\u30FC DB \u8AAD\u307F\u8FBC\u307F\u6E08\u307F\uFF08{count} \u4EF6\u3001\u30AA\u30D5\u30E9\u30A4\u30F3\u52D5\u4F5C\u4E2D\uFF09',
      dbBadgeError: '\u30D9\u30F3\u30C0\u30FC DB \u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\uFF08oui-data.js \u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\uFF09',
      inputLabel: 'MAC\u30A2\u30C9\u30EC\u30B9\uFF08\u8907\u6570\u884C\u30FB\u30B9\u30DA\u30FC\u30B9\u533A\u5207\u308A\u30FB\u30AB\u30F3\u30DE\u533A\u5207\u308AOK\uFF09',
      placeholder: '\u4F8B:\n00:1A:2B:3C:4D:5E\n00-50-56-C0-00-08\n3c5ab4112233\n\u8907\u6570\u307E\u3068\u3081\u3066\u8CBC\u308A\u4ED8\u3051\u3066\u3082OK\u3067\u3059',
      lookupBtn: '\u30D9\u30F3\u30C0\u30FC\u3092\u8ABF\u3079\u308B',
      clearBtn: '\u30AF\u30EA\u30A2',
      pasteBtn: '\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u304B\u3089\u8CBC\u308A\u4ED8\u3051',
      countHint: '{count} \u4EF6\u691C\u51FA',
      resultHeaderMac: 'MAC\u30A2\u30C9\u30EC\u30B9',
      resultHeaderVendor: '\u30D9\u30F3\u30C0\u30FC',
      emptyDefault: '\u7D50\u679C\u306F\u3053\u3053\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002',
      emptyNoMatches: '\u6709\u52B9\u306AMAC\u30A2\u30C9\u30EC\u30B9\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002',
      msgTooShort: '\u6841\u6570\u304C\u4E0D\u8DB3\u3057\u3066\u3044\u307E\u3059\uFF08\u5148\u982D6\u6841\u4EE5\u4E0A\u5FC5\u8981\uFF09',
      msgParseError: '\u89E3\u6790\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F',
      msgMulticast: '\u30DE\u30EB\u30C1\u30AD\u30E3\u30B9\u30C8 / \u30D6\u30ED\u30FC\u30C9\u30AD\u30E3\u30B9\u30C8\u30A2\u30C9\u30EC\u30B9',
      msgLocalNoVendor: '\u30ED\u30FC\u30AB\u30EB\u7BA1\u7406\u30A2\u30C9\u30EC\u30B9\uFF08\u30E9\u30F3\u30C0\u30E0/\u4EEE\u60F3MAC\u306E\u53EF\u80FD\u6027\u304C\u9AD8\u304F\u3001\u30D9\u30F3\u30C0\u30FC\u60C5\u5831\u306A\u3057\uFF09',
      msgNoMatch: '\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u306B\u4E00\u81F4\u3059\u308B\u30D9\u30F3\u30C0\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093',
      localBitSuffix: ' / \u30ED\u30FC\u30AB\u30EB\u7BA1\u7406\u30D3\u30C3\u30C8\u6709',
      clipboardUnsupported: '\u3053\u306E\u30D6\u30E9\u30A6\u30B6/\u74B0\u5883\u3067\u306F\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u8AAD\u307F\u53D6\u308A\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002\u30C6\u30AD\u30B9\u30C8\u30A8\u30EA\u30A2\u306B\u76F4\u63A5\u8CBC\u308A\u4ED8\u3051\uFF08Ctrl+V\uFF09\u3057\u3066\u304F\u3060\u3055\u3044\u3002',
      clipboardFailed: '\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306E\u8AAD\u307F\u53D6\u308A\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u30C6\u30AD\u30B9\u30C8\u30A8\u30EA\u30A2\u306B\u76F4\u63A5\u8CBC\u308A\u4ED8\u3051\uFF08Ctrl+V\uFF09\u3057\u3066\u304F\u3060\u3055\u3044\u3002',
      footerLine1: '\u30D9\u30F3\u30C0\u30FC DB \u306F IEEE Registration Authority (standards-oui.ieee.org) \u306E\u516C\u958B\u30C7\u30FC\u30BF (MA-L / MA-M / MA-S) \u3092\u540C\u68B1\u3057\u3066\u3044\u307E\u3059\u3002',
      footerLine2: '\u30C7\u30FC\u30BF\u306F\u3053\u306E\u7AEF\u672B\u4E0A\u306E <code>oui-data.js</code> \u304B\u3089\u8AAD\u307F\u8FBC\u307E\u308C\u3001\u5916\u90E8\u3078\u306E\u901A\u4FE1\u306F\u884C\u3044\u307E\u305B\u3093\u3002'
    }
  };

  function detectLocale() {
    var candidates = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || 'en'];
    for (var i = 0; i < candidates.length; i++) {
      var lang = (candidates[i] || '').toLowerCase();
      if (lang.indexOf('ja') === 0) return 'ja';
    }
    return 'en';
  }

  var locale = detectLocale();
  var dict = STRINGS[locale] || STRINGS.en;

  function t(key, params) {
    var str = dict[key] !== undefined ? dict[key] : (STRINGS.en[key] || key);
    if (params) {
      Object.keys(params).forEach(function (p) {
        str = str.replace('{' + p + '}', params[p]);
      });
    }
    return str;
  }

  window.I18N = { locale: locale, t: t };
})();
