/* Flutter Kits — live demo behaviour.
   Three self-contained demos: voice state machine, streaming chat, kanban engine.
   Plain DOM, no dependencies, no framework. */

(function () {
  'use strict';

  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  function esc(s) {
    return String(s).replace(/[&<>]/g, function (c) {
      return c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;';
    });
  }
  function md(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }
  function toast(el, msg, ms) {
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, ms || 2200);
  }
  function copyText(text, btn) {
    var done = function () {
      var old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = old; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = 'Ctrl+C'; }
      document.body.removeChild(ta);
    }
  }

  /* =====================================================================
     DEMO 1 · VoiceMode — 5-state machine, breathing orb, waveform, transcript
     ===================================================================== */
  (function voiceDemo() {
    var screen = document.getElementById('voiceScreen');
    if (!screen) return;

    var orb = document.getElementById('orb');
    var statusEl = document.getElementById('orbState');
    var waveEl = document.getElementById('wave');
    var transcript = document.getElementById('transcript');
    var mic = document.getElementById('micBtn');
    var seg = document.getElementById('waveStyle');
    var chips = document.getElementById('stateChips');
    var denyBtn = document.getElementById('denyBtn');
    var toastEl = document.getElementById('voiceToast');

    var LABEL = {
      idle: 'Tap to talk',
      listening: 'Listening…',
      thinking: 'Thinking…',
      speaking: 'Speaking…',
      error: 'Microphone denied'
    };
    var AMP = { idle: 0.22, listening: 1, thinking: 0.2, speaking: 0.85, error: 0.12 };

    var BARS = 30;
    var bars = [];
    for (var i = 0; i < BARS; i++) {
      var b = document.createElement('span');
      waveEl.appendChild(b);
      bars.push(b);
    }

    var state = 'idle';
    var amp = 0.2;
    var target = 0.2;

    function frame(t) {
      amp += (target - amp) * 0.12;
      for (var i = 0; i < BARS; i++) {
        var centre = 1 - Math.abs(i - (BARS - 1) / 2) / ((BARS - 1) / 2);
        var jitter = 0.55 + 0.45 * Math.sin(t / 240 + i * 0.75) + 0.26 * Math.sin(t / 95 + i * 1.9);
        var h = Math.max(0.05, amp * (0.32 + centre * 0.95) * Math.abs(jitter));
        bars[i].style.transform = 'scaleY(' + h.toFixed(3) + ')';
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    function setState(s) {
      state = s;
      orb.setAttribute('data-state', s);
      statusEl.textContent = LABEL[s];
      target = AMP[s] || 0.07;
      mic.classList.toggle('recording', s === 'listening');
      mic.setAttribute('aria-label', s === 'listening' ? 'Stop listening' : 'Start a voice turn');
      Array.prototype.forEach.call(chips.children, function (c) {
        c.classList.toggle('on', c.getAttribute('data-s') === s);
      });
    }

    function scrollDown() { transcript.scrollTop = transcript.scrollHeight; }

    var TURNS = [
      {
        say: "What's on my plate today?",
        partial: ["What's", 'on my', 'plate', 'today?'],
        reply: 'Three things: the review call at 2, the payout check, and a retro at 4:30.'
      },
      {
        say: 'Move the retro to tomorrow',
        partial: ['Move', 'the', 'retro', 'to', 'tomorrow'],
        reply: 'Done — the sprint retro moved to tomorrow at 4:30 pm.'
      },
      {
        say: 'Read me the last thing I wrote',
        partial: ['Read me', 'the last', 'thing I', 'wrote'],
        reply: 'Your last note says: ship the demo page, then fix the suite pricing copy.'
      }
    ];
    var turnIdx = 0;
    var busy = false;
    var abortListen = false;

    async function runTurn() {
      if (busy) { if (state === 'listening') abortListen = true; return; }
      busy = true;
      abortListen = false;

      var t = TURNS[turnIdx % TURNS.length];
      turnIdx++;

      var empty = document.getElementById('tEmpty');
      if (empty) empty.remove();

      var row = document.createElement('div');
      row.className = 'turn user partial';
      var span = document.createElement('span');
      var caret = document.createElement('i');
      caret.className = 'caret';
      row.appendChild(span);
      row.appendChild(caret);
      transcript.appendChild(row);
      while (transcript.querySelectorAll('.turn').length > 6) {
        transcript.removeChild(transcript.querySelector('.turn'));
      }
      scrollDown();

      setState('listening');
      for (var w = 0; w < t.partial.length; w++) {
        if (abortListen) break;
        span.textContent += (span.textContent ? ' ' : '') + t.partial[w];
        scrollDown();
        await sleep(150 + Math.random() * 130);
      }
      caret.remove();
      row.classList.remove('partial');
      span.textContent = t.say;
      scrollDown();

      setState('thinking');
      await sleep(1000 + Math.random() * 400);

      var row2 = document.createElement('div');
      row2.className = 'turn bot';
      var span2 = document.createElement('span');
      var caret2 = document.createElement('i');
      caret2.className = 'caret';
      row2.appendChild(span2);
      row2.appendChild(caret2);
      transcript.appendChild(row2);
      while (transcript.querySelectorAll('.turn').length > 6) {
        transcript.removeChild(transcript.querySelector('.turn'));
      }
      scrollDown();

      setState('speaking');
      var words = t.reply.split(' ');
      for (var k = 0; k < words.length; k++) {
        span2.textContent += (span2.textContent ? ' ' : '') + words[k];
        scrollDown();
        await sleep(45 + Math.random() * 65);
      }
      caret2.remove();
      await sleep(420);
      setState('idle');
      busy = false;
    }

    mic.addEventListener('click', runTurn);

    seg.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-style]');
      if (!btn) return;
      Array.prototype.forEach.call(seg.children, function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      waveEl.classList.toggle('mirror', btn.getAttribute('data-style') === 'mirror');
      waveEl.classList.toggle('bars', btn.getAttribute('data-style') === 'bars');
    });

    denyBtn.addEventListener('click', async function () {
      if (busy) return;
      busy = true;
      var empty = document.getElementById('tEmpty');
      if (empty) empty.remove();
      setState('error');
      toast(toastEl, 'permission denied → typed fallback', 1900);
      var row = document.createElement('div');
      row.className = 'turn bot';
      row.textContent = 'Microphone is off. You can still type — the primer screen routes here, and the kit remembers the choice.';
      transcript.appendChild(row);
      scrollDown();
      await sleep(1700);
      setState('idle');
      busy = false;
    });
  })();

  /* =====================================================================
     DEMO 2 · AI Starter — streaming reply, code card, tool call, paywall
     ===================================================================== */
  (function chatDemo() {
    var screen = document.getElementById('chatScreen');
    if (!screen) return;

    var msgs = document.getElementById('msgs');
    var empty = document.getElementById('emptyState');
    var chips = document.getElementById('promptChips');
    var input = document.getElementById('chatInput');
    var composer = document.getElementById('composer');
    var sendBtn = document.getElementById('sendBtn');
    var quotaFill = document.getElementById('quotaFill');
    var quotaText = document.getElementById('quotaText');
    var quotaBar = quotaFill.parentNode;
    var modelBtn = document.getElementById('modelBtn');
    var modelSheet = document.getElementById('modelSheet');
    var paywall = document.getElementById('paywallSheet');
    var toastEl = document.getElementById('chatToast');

    var scrim = document.createElement('div');
    scrim.className = 'scrim';
    screen.insertBefore(scrim, modelSheet);

    var DART = [
      'class MirrorWave extends StatelessWidget {',
      '  const MirrorWave({super.key, required this.levels});',
      '  final List<double> levels; // 0..1 amplitude history',
      '',
      '  @override',
      '  Widget build(BuildContext context) {',
      '    return Row(',
      '      crossAxisAlignment: CrossAxisAlignment.center,',
      '      children: [',
      '        for (final v in levels)',
      '          Expanded(',
      '            child: Transform.scale(',
      '              scaleY: v.clamp(0.04, 1.0),',
      '              child: Container(',
      '                height: 48,',
      '                margin: const EdgeInsets.symmetric(horizontal: 1.5),',
      '                decoration: BoxDecoration(',
      '                  borderRadius: BorderRadius.circular(3),',
      '                  gradient: const LinearGradient(',
      '                    colors: [Color(0xFFC4B5FD), Color(0xFF22D3EE)],',
      '                  ),',
      '                ),',
      '              ),',
      '            ),',
      '          ),',
      '      ],',
      '    );',
      '  }',
      '}'
    ].join('\n');

    var RESPONSES = {
      rank: {
        text: 'Fractional rank keys replace a `position int` per card. A drop between two ' +
          'neighbours writes **one string** — the midpoint of those two ranks — so nothing ' +
          'else in the lane is renumbered, and two devices dragging at once merge instead of ' +
          'overwriting each other. Drag a card in the board demo below and watch its rank chip ' +
          "change while its neighbours' don't."
      },
      code: {
        text: 'Here is the smallest correct version: keep a full-height bar and scale it around ' +
          '`center`, so the waveform mirrors without re-laying-out a single child.',
        code: { lang: 'dart', src: DART }
      },
      weather: {
        text: 'Shenzhen is **24 °C**, humid, with a light haze — air quality 58, which is the ' +
          'part worth watching if you are heading out for a run.',
        tool: {
          name: 'lookup_weather',
          args: '{"city":"Shenzhen","units":"c"}',
          result: '{"temp_c":24,"feels_like_c":26,"conditions":"humid haze","aqi":58}',
          ms: 243
        }
      }
    };

    function pick(prompt) {
      var p = prompt.toLowerCase();
      if (/weather|temperature|°c/.test(p)) return 'weather';
      if (/dart|widget|waveform|code/.test(p)) return 'code';
      if (/rank|kanban|order|board/.test(p)) return 'rank';
      return 'rank';
    }

    var free = 5;
    var busy = false;

    function updateQuota() {
      quotaText.textContent = free + ' left';
      quotaFill.style.width = (free / 5 * 100) + '%';
      quotaBar.classList.toggle('low', free <= 2);
    }
    updateQuota();

    function addMsg(kind, html) {
      if (empty && empty.parentNode) empty.remove();
      var d = document.createElement('div');
      d.className = 'msg ' + kind;
      d.innerHTML = html || '';
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      return d;
    }

    function codeCard(code) {
      var d = document.createElement('div');
      d.className = 'codecard';
      d.innerHTML =
        '<header><span class="lang">' + esc(code.lang) + '</span>' +
        '<button class="copybtn" type="button">Copy</button></header>' +
        '<pre><code>' + esc(code.src) + '</code></pre>';
      var btn = d.querySelector('.copybtn');
      btn.addEventListener('click', function () { copyText(code.src, btn); });
      return d;
    }

    function toolCard(tool) {
      var d = document.createElement('div');
      d.className = 'toolcard';
      d.innerHTML =
        '<header>tool call · ' + esc(tool.name) + '<span class="okdot" title="200 OK"></span></header>' +
        '<div class="tool-body"><b>args</b> ' + esc(tool.args) + '<br>' +
        '<b>result</b> ' + esc(tool.result) + '<br>' +
        '<span style="opacity:.7">200 OK · ' + tool.ms + ' ms</span></div>';
      return d;
    }

    async function streamReply(key) {
      var r = RESPONSES[key];
      var bubble = addMsg('bot', '<span class="stream-caret"></span>');
      var acc = '';
      var tokens = r.text.split(/(\s+)/);
      for (var i = 0; i < tokens.length; i++) {
        acc += tokens[i];
        bubble.innerHTML = md(acc) + '<span class="stream-caret"></span>';
        msgs.scrollTop = msgs.scrollHeight;
        if (tokens[i].trim()) await sleep(16 + Math.random() * 34);
      }
      bubble.innerHTML = md(r.text);
      if (r.code) {
        bubble.appendChild(codeCard(r.code));
      }
      if (r.tool) {
        var t = toolCard(r.tool);
        bubble.appendChild(t);
      }
      msgs.scrollTop = msgs.scrollHeight;
    }

    async function send(text) {
      text = (text || '').trim();
      if (!text || busy) return;
      if (free <= 0) { openPaywall(); return; }
      busy = true;
      sendBtn.disabled = true;
      input.value = '';

      addMsg('user', esc(text));
      free -= 1;
      updateQuota();

      var typing = addMsg('bot', '<span class="dots"><i></i><i></i><i></i></span>');
      await sleep(420 + Math.random() * 300);
      typing.remove();

      await streamReply(pick(text));

      busy = false;
      sendBtn.disabled = false;
      if (free <= 0) {
        await sleep(700);
        openPaywall();
      }
    }

    chips.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-prompt]');
      if (!btn) return;
      send(btn.getAttribute('data-prompt'));
    });

    composer.addEventListener('submit', function (e) {
      e.preventDefault();
      send(input.value);
    });

    /* --- model sheet --- */
    function openSheet(sheet) {
      sheet.classList.add('open');
      screen.classList.add('dimmed');
    }
    function closeSheets() {
      modelSheet.classList.remove('open');
      paywall.classList.remove('open');
      screen.classList.remove('dimmed');
    }
    modelBtn.addEventListener('click', function () {
      if (modelSheet.classList.contains('open')) closeSheets();
      else openSheet(modelSheet);
    });
    modelSheet.addEventListener('click', function (e) {
      var row = e.target.closest('.model-row');
      if (!row) return;
      Array.prototype.forEach.call(modelSheet.querySelectorAll('.model-row'), function (r) {
        r.classList.remove('on');
      });
      row.classList.add('on');
      modelBtn.innerHTML = esc(row.getAttribute('data-model')) + ' <span aria-hidden="true">▾</span>';
      closeSheets();
      toast(toastEl, row.getAttribute('data-model') + ' selected', 1500);
    });
    scrim.addEventListener('click', closeSheets);

    /* --- paywall --- */
    var plans = paywall.querySelectorAll('.plan');
    Array.prototype.forEach.call(plans, function (p) {
      p.addEventListener('click', function () {
        Array.prototype.forEach.call(plans, function (q) { q.classList.remove('on'); });
        p.classList.add('on');
      });
    });
    var saveBadge = document.getElementById('saveBadge');
    if (saveBadge) {
      var monthly = 9.99, yearly = 65.99;
      var save = Math.round((1 - yearly / (monthly * 12)) * 100);
      saveBadge.textContent = '\u2212' + save + '%';
      document.getElementById('perMonth').textContent = '$' + (yearly / 12).toFixed(2) + ' / month';
    }

    function openPaywall() {
      openSheet(paywall);
    }
    document.getElementById('paywallClose').addEventListener('click', closeSheets);

    var trial = document.getElementById('trialBtn');
    var trialLink = null;
    trial.addEventListener('click', function () {
      toast(toastEl, 'Demo paywall — nothing is charged here.', 2000);
      if (!trialLink) {
        trialLink = document.createElement('a');
        trialLink.className = 'btn btn-ghost btn-block';
        trialLink.style.marginTop = '10px';
        trialLink.href = 'https://stephencolor.gumroad.com/l/flutter-ai-starter-kit';
        trialLink.target = '_blank';
        trialLink.rel = 'noopener';
        trialLink.textContent = 'In the real kit this calls your store — buy it for $1.90 →';
        trial.appendChild(trialLink);
      }
    });
  })();

  /* =====================================================================
     DEMO 3 · BoardForge — fractional ranks, WIP limits, batch undo
     ===================================================================== */
  (function boardDemo() {
    var lanesEl = document.getElementById('lanes');
    if (!lanesEl) return;

    var screen = document.getElementById('boardScreen');
    var bulkCount = document.getElementById('bulkCount');
    var bulkBtns = document.querySelectorAll('.bulkbar button');
    var moveBtn = document.querySelector('.bulkbar button[data-move]');
    var undoBtn = document.getElementById('undoBtn');
    var searchEl = document.getElementById('boardSearch');
    var toastEl = document.getElementById('boardToast');
    var resetBtn = document.getElementById('resetBoard');

    var LANES = ['Backlog', 'In progress', 'Review', 'Done'];
    var LIMIT = { 'Backlog': 99, 'In progress': 3, 'Review': 2, 'Done': 99 };

    /* ---- fractional rank keys (base36, lexicographic) ---- */
    var A = '0123456789abcdefghijklmnopqrstuvwxyz';
    function charBefore(c) {
      var i = A.indexOf(c);
      return i > 0 ? A[i - 1] : null;
    }
    function before(key) {
      var c = charBefore(key[0]);
      if (c) return c;
      if (key.length > 1) {
        var sub = before(key.slice(1));
        return sub ? key[0] + sub : null;
      }
      return null;
    }
    function between(a, b) {
      if (a === null && b === null) return 'm';
      if (a === null) return before(b);
      if (b === null) return a + 'm';
      var i = 0;
      while (i < a.length && i < b.length && a[i] === b[i]) i++;
      var prefix = a.slice(0, i);
      if (i >= b.length) {
        /* a is a prefix of b */
        return a + '0';
      }
      var ca = i < a.length ? a[i] : null;
      var cb = b[i];
      if (ca === null) return prefix + '0';
      var ia = A.indexOf(ca), ib = A.indexOf(cb);
      if (ib - ia > 1) return prefix + A[Math.floor((ia + ib) / 2)];
      return prefix + ca + 'z';
    }
    function rankBetween(prev, next) {
      var k = between(prev, next);
      if (k === null) k = (prev || '') + 'm';
      if (prev !== null && !(prev < k)) k = prev + 'm';
      if (next !== null && !(k < next)) k = prev + '0';
      return k;
    }
    window.__bfRank = { between: between, rankBetween: rankBetween };

    /* ---- state ---- */
    var SEED = [
      { id: 'c1', lane: 'Backlog', title: 'Rank keys: drop between neighbours', tag: 'engine', cls: '' },
      { id: 'c2', lane: 'Backlog', title: 'WIP refusal before the finger lifts', tag: 'bug', cls: 'red' },
      { id: 'c3', lane: 'Backlog', title: 'Batch move five cards to Review', tag: 'chore', cls: 'cyan' },
      { id: 'c4', lane: 'Backlog', title: 'Search: dotted İ must not break highlight', tag: 'bug', cls: 'red' },
      { id: 'c5', lane: 'In progress', title: 'Drag ghost + drop indicator', tag: 'feature', cls: '' },
      { id: 'c6', lane: 'In progress', title: 'Snapshot undo stack', tag: 'engine', cls: '' },
      { id: 'c7', lane: 'In progress', title: 'Lane occupancy badge', tag: 'ui', cls: 'cyan' },
      { id: 'c8', lane: 'Review', title: 'RTL: mirrored lanes and arrows', tag: 'i18n', cls: 'green' },
      { id: 'c9', lane: 'Review', title: 'Card sheet on long press', tag: 'ui', cls: 'cyan' },
      { id: 'c10', lane: 'Done', title: 'Cold-start board load under 16 ms', tag: 'perf', cls: 'green' },
      { id: 'c11', lane: 'Done', title: 'Offline draft card survives restart', tag: 'engine', cls: '' }
    ];

    var state = [];
    var undoStack = [];
    var selected = {};

    function seed(ranks) {
      state = SEED.map(function (c) { return Object.assign({}, c); });
      state.forEach(function (c) {
        c.rank = ranks[c.id];
      });
      undoStack = [];
      selected = {};
    }

    var START_RANKS = {
      c1: 'm', c2: 's', c3: 'y', c4: 'z6',
      c5: 'm', c6: 's', c7: 'z',
      c8: 'm', c9: 's',
      c10: 'm', c11: 's'
    };
    seed(START_RANKS);

    function byRank(a, b) { return a.rank < b.rank ? -1 : a.rank > b.rank ? 1 : 0; }
    function inLane(lane) { return state.filter(function (c) { return c.lane === lane; }).sort(byRank); }

    /* ---- render ---- */
    function render() {
      var q = (searchEl.value || '').trim().toLowerCase();
      lanesEl.innerHTML = '';

      LANES.forEach(function (lane) {
        var laneEl = document.createElement('div');
        laneEl.className = 'lane';
        laneEl.setAttribute('data-lane', lane);

        var cards = inLane(lane);
        var limit = LIMIT[lane];
        var full = limit < 99 && cards.length >= limit;

        var head = document.createElement('div');
        head.className = 'lane-head';
        head.innerHTML = '<span>' + lane + '</span><b class="' + (full ? 'full' : '') + '">' +
          cards.length + (limit < 99 ? '/' + limit : '') + '</b>';
        laneEl.appendChild(head);

        var body = document.createElement('div');
        body.className = 'lane-body';
        cards.forEach(function (card) {
          var el = document.createElement('div');
          el.className = 'card' + (selected[card.id] ? ' selected' : '');
          if (q && card.title.toLowerCase().indexOf(q) === -1) el.style.display = 'none';
          el.setAttribute('data-id', card.id);

          var title = card.title;
          if (q) {
            var idx = title.toLowerCase().indexOf(q);
            if (idx >= 0) {
              title = esc(title.slice(0, idx)) + '<mark style="background:rgba(167,139,250,.45);color:#fff;border-radius:3px;padding:0 1px">' +
                esc(title.slice(idx, idx + q.length)) + '</mark>' + esc(title.slice(idx + q.length));
            }
          }

          el.innerHTML =
            '<div class="card-top"><button class="tick" type="button" aria-label="Select card"></button>' +
            '<span class="card-title">' + title + '</span></div>' +
            '<div class="card-foot"><span class="tag ' + card.cls + '">' + card.tag + '</span>' +
            '<span class="rank">' + esc(card.rank) + '</span></div>';

          el.querySelector('.tick').addEventListener('click', function (e) {
            e.stopPropagation();
            toggleSelect(card.id);
          });
          body.appendChild(el);
        });
        laneEl.appendChild(body);
        lanesEl.appendChild(laneEl);
      });

      updateBulkBar();
    }

    function toggleSelect(id) {
      if (selected[id]) delete selected[id];
      else selected[id] = true;
      render();
    }

    function updateBulkBar() {
      var ids = Object.keys(selected);
      bulkCount.textContent = ids.length
        ? ids.length + ' selected'
        : 'Tap a card\u2019s circle to select';
      moveBtn.disabled = ids.length === 0;
      undoBtn.disabled = undoStack.length === 0;
    }

    /* ---- moves ---- */
    function snapshot() {
      undoStack.push(state.map(function (c) { return Object.assign({}, c); }));
      if (undoStack.length > 12) undoStack.shift();
    }

    function tryMove(ids, lane, index) {
      if (!ids.length) return false;
      var cards = ids.map(function (id) {
        return state.filter(function (c) { return c.id === id; })[0];
      }).filter(Boolean);
      var incoming = cards.filter(function (c) { return c.lane !== lane; });
      var destCount = inLane(lane).length + incoming.length;
      if (LIMIT[lane] < 99 && destCount > LIMIT[lane]) {
        var laneEl = lanesEl.querySelector('[data-lane="' + lane + '"]');
        if (laneEl) {
          laneEl.classList.add('refuse');
          setTimeout(function () { laneEl.classList.remove('refuse'); }, 620);
        }
        toast(toastEl, lane + ' is full (WIP limit ' + LIMIT[lane] + ') — move refused', 2400);
        return false;
      }

      snapshot();
      var rest = inLane(lane).filter(function (c) { return ids.indexOf(c.id) === -1; });
      var at = Math.max(0, Math.min(index, rest.length));
      var prev = at > 0 ? rest[at - 1].rank : null;
      var next = at < rest.length ? rest[at].rank : null;
      var key = rankBetween(prev, next);

      cards.forEach(function (c, i) {
        c.lane = lane;
        c.rank = i === 0 ? key : rankBetween(key, next);
        key = c.rank;
      });
      return true;
    }

    /* ---- drag ---- */
    var drag = null;

    function startDrag(el, card, ev) {
      var rect = el.getBoundingClientRect();
      var ghost = el.cloneNode(true);
      ghost.className = 'ghost';
      ghost.style.width = rect.width + 'px';
      ghost.style.left = rect.left + 'px';
      ghost.style.top = rect.top + 'px';
      document.body.appendChild(ghost);
      el.classList.add('dragging');
      drag = {
        id: card.id,
        el: el,
        ghost: ghost,
        dx: ev.clientX - rect.left,
        dy: ev.clientY - rect.top,
        lane: null,
        index: 0
      };
      document.body.style.userSelect = 'none';
    }

    function updateDrag(ev) {
      if (!drag) return;
      drag.ghost.style.left = (ev.clientX - drag.dx) + 'px';
      drag.ghost.style.top = (ev.clientY - drag.dy) + 'px';

      var under = document.elementFromPoint(ev.clientX, ev.clientY);
      var laneEl = under ? under.closest('.lane') : null;
      document.querySelectorAll('.lane').forEach(function (l) {
        l.classList.remove('over', 'refuse');
      });
      document.querySelectorAll('.drop-ind').forEach(function (d) { d.remove(); });
      if (!laneEl) return;

      drag.lane = laneEl.getAttribute('data-lane');
      var body = laneEl.querySelector('.lane-body');
      var kids = Array.prototype.slice.call(body.querySelectorAll('.card')).filter(function (c) {
        return c !== drag.el && c.style.display !== 'none';
      });

      /* paint the refusal while hovering, the way the kit does */
      var moving = state.filter(function (c) { return c.id === drag.id; })[0];
      var incoming = moving && moving.lane === drag.lane ? 0 : 1;
      var would = inLane(drag.lane).length + incoming;
      var full = LIMIT[drag.lane] < 99 && would > LIMIT[drag.lane];
      if (full) {
        laneEl.classList.add('refuse');
        return;
      }

      var index = kids.length;
      for (var i = 0; i < kids.length; i++) {
        var r = kids[i].getBoundingClientRect();
        if (ev.clientY < r.top + r.height / 2) { index = i; break; }
      }
      drag.index = index;

      laneEl.classList.add('over');
      var ind = document.createElement('div');
      ind.className = 'drop-ind';
      if (index >= kids.length) body.appendChild(ind);
      else body.insertBefore(ind, kids[index]);
    }

    function endDrag() {
      if (!drag) return;
      var d = drag;
      drag = null;
      d.ghost.remove();
      d.el.classList.remove('dragging');
      document.querySelectorAll('.lane').forEach(function (l) { l.classList.remove('over', 'refuse'); });
      document.querySelectorAll('.drop-ind').forEach(function (x) { x.remove(); });
      document.body.style.userSelect = '';
      if (!d.lane) return;
      var ok = tryMove([d.id], d.lane, d.index);
      if (ok) {
        render();
        toast(toastEl, 'Moved to ' + d.lane + ' \u00b7 rank written for one card only', 1900);
      }
    }

    lanesEl.addEventListener('pointerdown', function (ev) {
      var cardEl = ev.target.closest('.card');
      if (!cardEl) return;
      if (ev.target.closest('.tick')) return;
      if (ev.button !== undefined && ev.button !== 0) return;
      var card = state.filter(function (c) { return c.id === cardEl.getAttribute('data-id'); })[0];
      if (!card) return;

      var startX = ev.clientX, startY = ev.clientY;
      var started = false;

      function onMove(e) {
        if (!started && Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 7) {
          started = true;
          startDrag(cardEl, card, e);
        }
        if (started) {
          e.preventDefault();
          updateDrag(e);
        }
      }
      function onUp() {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        if (started) endDrag();
      }
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });

    moveBtn.addEventListener('click', function () {
      var ids = Object.keys(selected);
      if (!ids.length) return;
      var target = moveBtn.getAttribute('data-move');
      var ok = tryMove(ids, target, inLane(target).length);
      if (!ok) return;
      selected = {};
      render();
      toast(toastEl, ids.length + ' cards moved to ' + target + ' \u00b7 one undo step', 2200);
    });

    undoBtn.addEventListener('click', function () {
      if (!undoStack.length) return;
      state = undoStack.pop();
      render();
      toast(toastEl, 'Undid the last move', 1800);
    });

    searchEl.addEventListener('input', render);

    resetBtn.addEventListener('click', function () {
      seed(START_RANKS);
      searchEl.value = '';
      render();
      toast(toastEl, 'Board reset', 1400);
    });

    render();
  })();
})();
