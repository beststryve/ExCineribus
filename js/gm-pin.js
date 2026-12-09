window.DEFAULT_GM_PIN_HASH = '1158539a';
    window.GM_PIN_HASH_KEY = 'gh2e_gm_pin_hash_v1';
    window.GM_UNLOCKED_KEY = 'gh2e_gm_unlocked_v1';
    window.hashGmPin = function(pin) {
      var str = 'gh2e-gm-salt:' + String(pin);
      var h = 0x811c9dc5;
      for (var i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
      }
      return (h >>> 0).toString(16).padStart(8, '0');
    };
    (function() {
      var gate = document.getElementById('gm-pin-gate');
      if (!gate) return;
      var storedHash = window.DEFAULT_GM_PIN_HASH;
      var remembered = false;
      try {
        storedHash = localStorage.getItem(window.GM_PIN_HASH_KEY) || window.DEFAULT_GM_PIN_HASH;
        remembered = (localStorage.getItem(window.GM_UNLOCKED_KEY) === storedHash) || (sessionStorage.getItem(window.GM_UNLOCKED_KEY) === storedHash);
      } catch (e) {}
      if (remembered) {
        gate.style.display = 'none';
        return;
      }
      var entered = '';
      var dotsEl = document.getElementById('gm-pin-dots');
      var errEl = document.getElementById('gm-pin-error');
      var rememberEl = document.getElementById('gm-pin-remember');
      function updateDots() {
        if (!dotsEl) return;
        var children = dotsEl.children;
        for (var i = 0; i < children.length; i++) {
          var filled = i < entered.length;
          children[i].style.backgroundColor = filled ? '#fbbf24' : '#1c1917';
          children[i].style.borderColor = filled ? '#fbbf24' : '#57534e';
        }
      }
      function submitKey(k) {
        if (entered.length >= 4) return;
        entered += String(k);
        if (errEl) errEl.textContent = '';
        updateDots();
        if (entered.length === 4) {
          var activeHash = window.DEFAULT_GM_PIN_HASH;
          try { activeHash = localStorage.getItem(window.GM_PIN_HASH_KEY) || window.DEFAULT_GM_PIN_HASH; } catch (e) {}
          if (window.hashGmPin(entered) === activeHash) {
            try {
              sessionStorage.setItem(window.GM_UNLOCKED_KEY, activeHash);
              if (rememberEl && rememberEl.checked) localStorage.setItem(window.GM_UNLOCKED_KEY, activeHash);
            } catch (e) {}
            gate.style.display = 'none';
          } else {
            if (errEl) errEl.textContent = 'Incorrect PIN';
            setTimeout(function() {
              entered = '';
              updateDots();
            }, 320);
          }
        }
      }
      gate.addEventListener('click', function(e) {
        var keyBtn = e.target.closest('[data-pin-key]');
        if (keyBtn) { submitKey(keyBtn.getAttribute('data-pin-key')); return; }
        if (e.target.closest('#gm-pin-clear')) {
          entered = '';
          if (errEl) errEl.textContent = '';
          updateDots();
          return;
        }
        if (e.target.closest('#gm-pin-back')) {
          entered = entered.slice(0, -1);
          updateDots();
        }
      });
      document.addEventListener('keydown', function(e) {
        if (gate.style.display === 'none') return;
        if (/^[0-9]$/.test(e.key)) submitKey(e.key);
        else if (e.key === 'Backspace') {
          entered = entered.slice(0, -1);
          updateDots();
        }
      });
    })();
