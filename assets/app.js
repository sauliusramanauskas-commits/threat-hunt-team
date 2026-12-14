(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var KEY = 'tht-v1:';
  function store(k, v) { try { if (v === null) { localStorage.removeItem(KEY + k); } else { localStorage.setItem(KEY + k, v); } } catch (e) { /* storage unavailable */ } }
  function load(k) { try { return localStorage.getItem(KEY + k); } catch (e) { return null; } }
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // mobile nav
  var toggle = $('#navToggle'), nav = $('#siteNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // year + countdown
  var y = $('#year'); if (y) { y.textContent = new Date().getFullYear(); }
  var cd = $('#countdown');
  if (cd) {
    var now = new Date(), yr = now.getFullYear();
    if (now.getMonth() === 0 && now.getDate() <= 6) { yr -= 1; }
    var start = new Date(yr, 11, 20), end = new Date(yr + 1, 0, 7);
    var day = 86400000;
    if (now < start) {
      var d = Math.ceil((start - now) / day);
      if (d <= 60) { cd.textContent = d + (d === 1 ? ' day' : ' days') + ' until the Dec 20 hunt window'; }
    } else if (now < end) {
      cd.textContent = 'hunt window is active (until Jan 6)';
    }
  }

  // copy buttons
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(text); }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'sr';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); } finally { document.body.removeChild(ta); }
    });
  }
  $all('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = $('code', btn.closest('.qcard'));
      copyText(code.textContent).then(function () {
        btn.textContent = 'Copied'; btn.classList.add('done');
      }, function () { btn.textContent = 'Press Ctrl+C'; var r = document.createRange(); r.selectNodeContents(code); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); });
      setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1800);
    });
  });

  // platform filter
  var chips = $all('#platformFilter .chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var p = chip.getAttribute('data-platform');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      $all('.qcard').forEach(function (card) {
        card.hidden = !(p === 'all' || card.getAttribute('data-platform') === p);
      });
    });
  });

  // event table search
  var search = $('#eventSearch'), cat = $('#eventCat');
  var rows = $all('#eventTable tbody tr');
  function filterEvents() {
    var q = (search.value || '').toLowerCase().trim();
    var terms = q.split(/\s+/).filter(Boolean);
    var c = cat.value, shown = 0;
    rows.forEach(function (tr) {
      var text = tr.getAttribute('data-text');
      var ok = terms.every(function (t) { return text.indexOf(t) !== -1; }) && (!c || tr.getAttribute('data-cat') === c);
      tr.hidden = !ok; if (ok) { shown++; }
    });
    $('#eventStatus').textContent = shown + ' of ' + rows.length + ' events';
    $('#noEvents').hidden = shown !== 0;
  }
  if (search) {
    search.addEventListener('input', filterEvents);
    cat.addEventListener('change', filterEvents);
    filterEvents();
    $all('a[data-search]').forEach(function (a) {
      a.addEventListener('click', function () { search.value = a.getAttribute('data-search'); cat.value = ''; filterEvents(); });
    });
  }

  // checklist
  var boxes = $all('.cl-item input[type=checkbox]');
  function updateProgress() {
    var done = boxes.filter(function (b) { return b.checked; }).length;
    var p = $('#clProgress'); p.max = boxes.length; p.value = done;
    $('#clText').textContent = done + ' of ' + boxes.length + ' done';
  }
  boxes.forEach(function (b) {
    b.checked = load('cl:' + b.getAttribute('data-key')) === '1';
    b.addEventListener('change', function () { store('cl:' + b.getAttribute('data-key'), b.checked ? '1' : null); updateProgress(); });
  });
  updateProgress();
  var reset = $('#clReset');
  if (reset) { reset.addEventListener('click', function () {
    if (!window.confirm('Clear all checklist ticks in this browser?')) { return; }
    boxes.forEach(function (b) { b.checked = false; store('cl:' + b.getAttribute('data-key'), null); });
    updateProgress();
  }); }

  // editable placeholders + schedule
  var eds = $all('[contenteditable][data-key]');
  eds.forEach(function (el) {
    var saved = load('ed:' + el.getAttribute('data-key'));
    if (saved !== null) { el.textContent = saved; }
    el.addEventListener('input', function () { store('ed:' + el.getAttribute('data-key'), el.textContent); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
    el.addEventListener('paste', function (e) { e.preventDefault(); var t = (e.clipboardData || window.clipboardData).getData('text').replace(/\s+/g, ' '); document.execCommand('insertText', false, t); });
  });
  var scReset = $('#scReset');
  if (scReset) { scReset.addEventListener('click', function () {
    $all('td.ed').forEach(function (el) { el.textContent = el.getAttribute('data-default'); store('ed:' + el.getAttribute('data-key'), null); });
  }); }

  // print buttons
  $all('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cls = 'print-' + btn.getAttribute('data-print');
      document.body.classList.add(cls);
      var clear = function () { document.body.classList.remove(cls); window.removeEventListener('afterprint', clear); };
      window.addEventListener('afterprint', clear);
      window.print();
    });
  });
})();
