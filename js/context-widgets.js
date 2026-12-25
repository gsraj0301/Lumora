/* ==========================================================================
   LUMORA — Context Engineering Interactive Widgets
   Registers custom lesson stage renderers with lesson-engine.js.
   All activities are deterministic and run entirely in the browser.
   ========================================================================== */
(function () {
  'use strict';

  if (!window.LUMORA || typeof window.LUMORA.registerStageType !== 'function') return;

  const engine = window.LUMORA.engine;

  function esc(value) {
    return engine.escapeHtml(value == null ? '' : String(value));
  }

  function formatNumber(value) {
    return Number(value || 0).toLocaleString('en-US');
  }

  function stageShell(stage, inner) {
    const badge = esc(stage.badge || 'Interactive Lab');
    const title = esc(stage.heading || stage.title || '');
    const intro = stage.intro ? '<p class="lumora-stage-intro">' + stage.intro + '</p>' : '';
    return `
      <div class="lumora-stage lumora-stage--context lumora-stage--${esc(stage.type)}">
        <div class="lumora-stage-badge">${badge}</div>
        <h2 class="lumora-stage-title">${title}</h2>
        ${intro}
        ${inner}
      </div>
    `;
  }

  function syncGate(stage, index, passed) {
    if (!stage || stage.gate !== true) return;
    if (!!engine.isStageGatePassed(index) !== !!passed) {
      engine.setStageGate(index, !!passed);
    }
  }

  function readState(index, defaults) {
    const saved = engine.getStageState(index) || {};
    return Object.assign({}, defaults, saved);
  }

  function writeState(index, state) {
    engine.setStageState(index, state);
  }

  // ------------------------------------------------------------------
  // 1. Context Window Simulator (flagship)
  // ------------------------------------------------------------------
  const CW_LABELS = {
    instructions: 'Instructions',
    history: 'Chat history',
    documents: 'Class notes',
    memory: 'Saved study facts'
  };

  const CW_COLORS = {
    instructions: 'gold',
    history: 'sage',
    documents: 'forest',
    memory: 'ink'
  };

  const CW_HISTORY_ITEMS = [
    { id: 'h1', label: 'Project setup', detail: "The student’s app is a Flask attendance tracker using SQLite.", tokens: 600, critical: true },
    { id: 'h2', label: 'Install explanation', detail: 'The assistant explained how to install Python and pip.', tokens: 500, critical: false },
    { id: 'h3', label: 'Current bug', detail: 'Entering the same roll number twice causes a database error.', tokens: 700, critical: true },
    { id: 'h4', label: 'Small talk', detail: 'Chat about lunch and the weather.', tokens: 400, critical: false },
    { id: 'h5', label: 'Hard constraint', detail: 'Attendance reports must load in under 2 seconds and work offline.', tokens: 500, critical: true },
    { id: 'h6', label: 'Repeated setup', detail: 'The assistant repeated the same setup steps a third time.', tokens: 300, critical: false }
  ];

  function cwHistoryCost(item, action) {
    if (action === 'remove') return 0;
    if (action === 'summarize') return Math.min(item.summaryTokens || 150, item.tokens);
    return item.tokens;
  }

  function renderContextWindow(stage) {
    return stageShell(stage, '<div class="ctxw" id="ctxw-root"></div>');
  }

  function initContextWindow(stage) {
    const root = document.getElementById('ctxw-root');
    if (!root) return;

    const index = engine.currentStageIndex;
    const mode = stage.mode === 'history' ? 'history' : 'explore';
    const capacity = Number(stage.capacity) || 16000;
    const defaultAllocations = {
      instructions: 2000,
      history: 3000,
      documents: 5000,
      memory: 1500
    };
    Object.assign(defaultAllocations, stage.allocations || {});

    const historyItems = Array.isArray(stage.historyItems) && stage.historyItems.length
      ? stage.historyItems
      : CW_HISTORY_ITEMS;
    const historyBudget = Number(stage.historyBudget) || 1500;

    let state;
    if (mode === 'history') {
      const defaultActions = {};
      historyItems.forEach(item => { defaultActions[item.id] = 'keep'; });
      const saved = engine.getStageState(index) || {};
      state = {
        actions: Object.assign({}, defaultActions, saved.actions || {}),
        checked: !!saved.checked,
        passed: !!saved.passed,
        message: saved.message || ''
      };
    } else {
      const saved = engine.getStageState(index) || {};
      state = {
        allocations: Object.assign({}, defaultAllocations, saved.allocations || {})
      };
    }

    function historyEvaluation() {
      const removedCritical = [];
      const keptNoise = [];
      let historyTokens = 0;
      historyItems.forEach(item => {
        const action = state.actions[item.id] || 'keep';
        const cost = cwHistoryCost(item, action);
        historyTokens += cost;
        if (item.critical && action === 'remove') removedCritical.push(item);
        if (!item.critical && action === 'keep') keptNoise.push(item);
      });
      const withinBudget = historyTokens <= historyBudget;
      const passed = removedCritical.length === 0 && keptNoise.length === 0 && withinBudget;
      let message = '';
      if (!passed) {
        const problems = [];
        if (removedCritical.length) problems.push('keep or summarize critical facts (' + removedCritical.map(i => i.label).join(', ') + ')');
        if (keptNoise.length) problems.push('summarize or remove low-value chatter (' + keptNoise.map(i => i.label).join(', ') + ')');
        if (!withinBudget) problems.push('bring history to ' + formatNumber(historyBudget) + ' tokens or fewer');
        message = 'Not quite — ' + problems.join('; ') + '.';
      } else {
        message = 'History managed. Critical facts are preserved, low-value chatter is gone, and history uses ' + formatNumber(historyTokens) + ' tokens.';
      }
      return { passed: passed, message: message, historyTokens: historyTokens };
    }

    function getStats() {
      let allocations;
      if (mode === 'history') {
        let historyTokens = 0;
        historyItems.forEach(item => {
          historyTokens += cwHistoryCost(item, state.actions[item.id] || 'keep');
        });
        allocations = {
          instructions: defaultAllocations.instructions,
          history: historyTokens,
          documents: defaultAllocations.documents,
          memory: defaultAllocations.memory
        };
      } else {
        allocations = state.allocations;
      }
      const used = Object.keys(allocations).reduce((sum, key) => sum + Math.max(0, Number(allocations[key]) || 0), 0);
      const remaining = capacity - used;
      return { allocations: allocations, used: used, remaining: remaining };
    }

    function renderStack(stats) {
      const denominator = Math.max(capacity, stats.used) || 1;
      const segments = Object.keys(CW_LABELS).map(key => {
        const tokens = Math.max(0, Number(stats.allocations[key]) || 0);
        if (!tokens) return '';
        const width = (tokens / denominator) * 100;
        return `<span class="ctxw-seg ctxw-seg--${CW_COLORS[key]}" style="width:${width.toFixed(2)}%"></span>`;
      }).join('');

      const legend = Object.keys(CW_LABELS).map(key => {
        const tokens = Math.max(0, Number(stats.allocations[key]) || 0);
        return `
          <div class="ctxw-legend-item">
            <span class="ctxw-dot ctxw-dot--${CW_COLORS[key]}"></span>
            <span class="ctxw-legend-label">${CW_LABELS[key]}</span>
            <span class="ctxw-legend-value">${formatNumber(tokens)}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="ctxw-stack ${stats.used > capacity ? 'ctxw-stack--over' : ''}" aria-hidden="true">${segments}</div>
        <div class="ctxw-legend">${legend}</div>
      `;
    }

    function renderExplore(stats) {
      const controls = Object.keys(CW_LABELS).map(key => {
        const tokens = Math.max(0, Number(stats.allocations[key]) || 0);
        return `
          <div class="ctxw-control-row">
            <div class="ctxw-control-info">
              <span class="ctxw-dot ctxw-dot--${CW_COLORS[key]}"></span>
              <span class="ctxw-control-label">${CW_LABELS[key]}</span>
              <span class="ctxw-control-value">${formatNumber(tokens)} tokens</span>
            </div>
            <div class="ctxw-control-buttons">
              <button type="button" class="ctxw-mini-btn" data-ctxw-action="adjust" data-category="${key}" data-delta="-1000" aria-label="Trim 1,000 tokens from ${CW_LABELS[key]}">−1k</button>
              <button type="button" class="ctxw-mini-btn" data-ctxw-action="adjust" data-category="${key}" data-delta="1000" aria-label="Add 1,000 tokens to ${CW_LABELS[key]}">+1k</button>
            </div>
          </div>
        `;
      }).join('');

      const over = stats.used > capacity;
      const statusText = over
        ? `Over budget by ${formatNumber(stats.used - capacity)} tokens. The oldest or least important material will be dropped or the request will fail.`
        : `${formatNumber(stats.remaining)} tokens remain for the model's response and follow-up turns.`;

      return `
        <div class="ctxw-summary">
          <div class="ctxw-stat"><span class="ctxw-stat-label">Used</span><span class="ctxw-stat-value" id="ctxw-used">${formatNumber(stats.used)}</span></div>
          <div class="ctxw-stat"><span class="ctxw-stat-label">Capacity</span><span class="ctxw-stat-value">${formatNumber(capacity)}</span></div>
          <div class="ctxw-stat ${over ? 'ctxw-stat--danger' : ''}"><span class="ctxw-stat-label">Remaining</span><span class="ctxw-stat-value" id="ctxw-remaining">${formatNumber(stats.remaining)}</span></div>
        </div>
        ${renderStack(stats)}
        <div class="ctxw-status ${over ? 'ctxw-status--danger' : ''}" id="ctxw-status" role="status">${statusText}</div>
        <div class="ctxw-controls">${controls}</div>
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-ctxw-action="reset">Reset simulator</button>
        </div>
      `;
    }

    function renderHistory(stats, evaluation) {
      const items = historyItems.map(item => {
        const action = state.actions[item.id] || 'keep';
        const cost = cwHistoryCost(item, action);
        return `
          <div class="ctxw-history-item ${item.critical ? 'ctxw-history-item--critical' : ''}">
            <div class="ctxw-history-main">
              <div class="ctxw-history-head">
                <strong>${esc(item.label)}</strong>
                <span class="ctxw-tag ${item.critical ? 'ctxw-tag--critical' : ''}">${item.critical ? 'Critical' : 'Low value'}</span>
                <span class="ctxw-history-tokens">${formatNumber(cost)} / ${formatNumber(item.tokens)} tokens</span>
              </div>
              <p>${esc(item.detail)}</p>
            </div>
            <div class="ctxw-history-select">
              <label for="ctxw-hist-${item.id}">Action</label>
              <select id="ctxw-hist-${item.id}" data-hist-item="${item.id}">
                <option value="keep" ${action === 'keep' ? 'selected' : ''}>Keep verbatim</option>
                <option value="summarize" ${action === 'summarize' ? 'selected' : ''}>Summarize</option>
                <option value="remove" ${action === 'remove' ? 'selected' : ''}>Remove</option>
              </select>
            </div>
          </div>
        `;
      }).join('');

      const feedback = state.checked
        ? `<div class="lumora-feedback ${state.passed ? 'lumora-feedback--success' : 'lumora-feedback--error'}" id="ctxw-history-feedback" role="status">${esc(state.message)}</div>`
        : '<div class="ctxw-status" id="ctxw-history-feedback" role="status">Decide what to keep, summarize or remove, then check your history plan.</div>';

      return `
        <div class="ctxw-summary">
          <div class="ctxw-stat"><span class="ctxw-stat-label">Total used</span><span class="ctxw-stat-value" id="ctxw-used">${formatNumber(stats.used)}</span></div>
          <div class="ctxw-stat"><span class="ctxw-stat-label">History target</span><span class="ctxw-stat-value">${formatNumber(historyBudget)}</span></div>
          <div class="ctxw-stat ${stats.remaining < 0 ? 'ctxw-stat--danger' : ''}"><span class="ctxw-stat-label">Remaining</span><span class="ctxw-stat-value" id="ctxw-remaining">${formatNumber(stats.remaining)}</span></div>
        </div>
        ${renderStack(stats)}
        <div class="ctxw-status" id="ctxw-status" role="status">Your conversation history currently uses <strong>${formatNumber(evaluation.historyTokens)}</strong> tokens. Target: ${formatNumber(historyBudget)} tokens or fewer.</div>
        <div class="ctxw-history-list">${items}</div>
        ${feedback}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-ctxw-action="hist-reset">Reset history</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-ctxw-action="hist-check">Check history plan</button>
        </div>
      `;
    }

    function paint() {
      const stats = getStats();
      if (mode === 'history') {
        root.innerHTML = renderHistory(stats, historyEvaluation());
      } else {
        root.innerHTML = renderExplore(stats);
      }
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-ctxw-action]');
      if (!button) return;
      const action = button.getAttribute('data-ctxw-action');

      if (action === 'adjust' && mode === 'explore') {
        const key = button.getAttribute('data-category');
        const delta = Number(button.getAttribute('data-delta')) || 0;
        if (key && Object.prototype.hasOwnProperty.call(state.allocations, key)) {
          state.allocations[key] = Math.max(0, (Number(state.allocations[key]) || 0) + delta);
          writeState(index, state);
          paint();
        }
        return;
      }

      if (action === 'reset' && mode === 'explore') {
        state.allocations = Object.assign({}, defaultAllocations);
        writeState(index, state);
        paint();
        return;
      }

      if (action === 'hist-check' && mode === 'history') {
        const evaluation = historyEvaluation();
        state.checked = true;
        state.passed = evaluation.passed;
        state.message = evaluation.message;
        writeState(index, state);
        syncGate(stage, index, evaluation.passed);
        paint();
        return;
      }

      if (action === 'hist-reset' && mode === 'history') {
        const resetActions = {};
        historyItems.forEach(item => { resetActions[item.id] = 'keep'; });
        state.actions = resetActions;
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    root.addEventListener('change', function (event) {
      const select = event.target.closest('[data-hist-item]');
      if (!select || mode !== 'history') return;
      const itemId = select.getAttribute('data-hist-item');
      state.actions[itemId] = select.value;
      state.checked = false;
      state.passed = false;
      state.message = '';
      writeState(index, state);
      syncGate(stage, index, false);
      paint();
    });

    paint();
    if (mode === 'history') {
      const evaluation = historyEvaluation();
      syncGate(stage, index, !!(state.checked && evaluation.passed));
    }
  }

  // ------------------------------------------------------------------
  // 2. Context Selection Game (flagship)
  // ------------------------------------------------------------------
  const SELECTION_FACTS = [
    { id: 'python', label: 'The student knows basic Python.', relevant: true },
    { id: 'flask', label: 'The app is built with Flask.', relevant: true },
    { id: 'sqlite', label: 'Attendance records are stored in SQLite.', relevant: true },
    { id: 'error', label: 'An error happens during database insertion.', relevant: true },
    { id: 'python312', label: 'The app runs on Python 3.12.', relevant: true },
    { id: 'movie', label: 'The student’s favorite movie is Interstellar.', relevant: false },
    { id: 'lunch', label: 'The student’s lunch break is at noon.', relevant: false },
    { id: 'wifi', label: 'The classroom Wi-Fi password changed last month.', relevant: false }
  ];

  function renderSelectionGame(stage) {
    return stageShell(stage, '<div class="ctxw" id="sel-root"></div>');
  }

  function initSelectionGame(stage) {
    const root = document.getElementById('sel-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const facts = Array.isArray(stage.facts) && stage.facts.length ? stage.facts : SELECTION_FACTS;
    const state = readState(index, { selected: {}, checked: false, passed: false, message: '' });
    state.selected = Object.assign({}, state.selected || {});

    function evaluate() {
      const missing = facts.filter(f => f.relevant && !state.selected[f.id]);
      const extra = facts.filter(f => !f.relevant && state.selected[f.id]);
      const passed = missing.length === 0 && extra.length === 0;
      let message;
      if (passed) {
        message = stage.successMessage || 'Correct — your context contains the facts needed to debug the issue and nothing that distracts from it.';
      } else {
        const parts = [];
        if (missing.length) parts.push('missing relevant facts: ' + missing.map(f => f.label).join(' '));
        if (extra.length) parts.push('irrelevant facts included: ' + extra.map(f => f.label).join(' '));
        message = 'Not quite — ' + parts.join('; ');
      }
      return { passed: passed, message: message };
    }

    function paint() {
      const selectedFacts = facts.filter(f => state.selected[f.id]);
      const factButtons = facts.map(fact => {
        const selected = !!state.selected[fact.id];
        return `
          <button type="button" class="ctxw-fact ${selected ? 'ctxw-fact--selected' : ''}" id="sel-fact-${esc(fact.id)}" data-sel-action="toggle" data-fact-id="${esc(fact.id)}" aria-pressed="${selected ? 'true' : 'false'}">
            <span class="ctxw-fact-mark" aria-hidden="true">${selected ? '✓' : '+'}</span>
            <span>${esc(fact.label)}</span>
          </button>
        `;
      }).join('');

      const preview = selectedFacts.length
        ? selectedFacts.map(f => `<li>${esc(f.label)}</li>`).join('')
        : '<li class="ctxw-empty-line">No facts selected yet.</li>';

      const feedback = state.checked
        ? `<div class="lumora-feedback ${state.passed ? 'lumora-feedback--success' : 'lumora-feedback--error'}" id="sel-feedback" role="status">${esc(state.message)}</div>`
        : '<div class="ctxw-status" id="sel-feedback" role="status">Select the facts that belong in the debugging context, then build it.</div>';

      root.innerHTML = `
        <div class="ctxw-case-brief">
          <span class="ctxw-kicker">The request</span>
          <p>${stage.scenario || 'A student asks for help debugging a Flask attendance app.'}</p>
          <p class="ctxw-question"><strong>${stage.question || 'Which facts should be included in the context you send to the AI?'}</strong></p>
        </div>
        <div class="ctxw-fact-grid" role="group" aria-label="Facts to consider">${factButtons}</div>
        <div class="ctxw-context-preview">
          <span class="ctxw-preview-label">Assembled context preview</span>
          <ul class="ctxw-preview-list" id="sel-preview">${preview}</ul>
        </div>
        ${feedback}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-sel-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" id="sel-check" data-sel-action="check">Build context</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-sel-action]');
      if (!button) return;
      const action = button.getAttribute('data-sel-action');

      if (action === 'toggle') {
        const id = button.getAttribute('data-fact-id');
        if (state.selected[id]) delete state.selected[id];
        else state.selected[id] = true;
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        state.message = result.message;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'reset') {
        state.selected = {};
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 3. Memory Simulator (flagship)
  // ------------------------------------------------------------------
  const MEMORY_DECISIONS = [
    {
      id: 'project',
      title: 'Project fact',
      content: '“I am building a Flask application.”',
      prompt: 'What should the assistant do with this?',
      options: [
        { id: 'remember', label: 'Remember it', correct: true, feedback: 'Good — this is durable project context that will matter next session.' },
        { id: 'discard', label: 'Discard it', correct: false, feedback: 'This fact will be useful later. Discarding it forces the user to repeat themselves.' }
      ]
    },
    {
      id: 'noise',
      title: 'Passing remark',
      content: '“I’m hungry — let’s finish this later.”',
      prompt: 'What should the assistant do with this?',
      options: [
        { id: 'remember', label: 'Remember it', correct: false, feedback: 'That is temporary small talk. Storing it adds noise to future context.' },
        { id: 'discard', label: 'Discard it', correct: true, feedback: 'Right — not every message deserves long-term memory.' }
      ]
    },
    {
      id: 'update',
      title: 'Changed fact',
      content: '“Actually, I’m switching the project to FastAPI.”',
      prompt: 'How should memory change?',
      options: [
        { id: 'update', label: 'Update the existing memory', correct: true, feedback: 'Exactly — replace the stale Flask fact with FastAPI and keep one source of truth.' },
        { id: 'add', label: 'Add a second framework', correct: false, feedback: 'That leaves two conflicting memories. Prefer updating the stale fact.' },
        { id: 'discard', label: 'Discard it', correct: false, feedback: 'The user just changed an important fact. Memory needs to reflect it.' }
      ]
    }
  ];

  function renderMemorySimulator(stage) {
    return stageShell(stage, '<div class="ctxw" id="mem-root"></div>');
  }

  function initMemorySimulator(stage) {
    const root = document.getElementById('mem-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const decisions = Array.isArray(stage.decisions) && stage.decisions.length ? stage.decisions : MEMORY_DECISIONS;
    const state = readState(index, { choices: {}, checked: false, passed: false, message: '' });
    state.choices = Object.assign({}, state.choices || {});

    function evaluate() {
      const missing = decisions.filter(d => !state.choices[d.id]);
      const wrong = decisions.filter(d => {
        const chosen = d.options.find(o => o.id === state.choices[d.id]);
        return chosen && !chosen.correct;
      });
      const passed = missing.length === 0 && wrong.length === 0;
      let message = '';
      if (passed) {
        message = 'Memory plan verified — the assistant remembers useful project facts, ignores temporary remarks and updates old facts.';
      } else if (missing.length) {
        message = 'Choose a memory action for every message before checking the next session.';
      } else {
        const firstWrong = wrong[0];
        const chosen = firstWrong.options.find(o => o.id === state.choices[firstWrong.id]);
        message = 'Not quite — ' + (chosen.feedback || 'review the highlighted memory decision.');
      }
      return { passed: passed, message: message };
    }

    function memoryOutcome() {
      const framework = state.choices.update === 'update'
        ? 'FastAPI'
        : (state.choices.project === 'remember' ? 'Flask' : null);
      const saved = [];
      if (framework) saved.push('Project framework: ' + framework);
      if (state.choices.noise === 'remember') saved.push('Temporary note: user was hungry');
      return saved;
    }

    function paint() {
      const cards = decisions.map(decision => {
        const chosenId = state.choices[decision.id];
        const options = decision.options.map(option => {
          const chosen = chosenId === option.id;
          let stateClass = '';
          if (chosen) stateClass += ' ctxw-choice--selected';
          if (state.checked && chosen) stateClass += option.correct ? ' ctxw-choice--correct' : ' ctxw-choice--wrong';
          return `
            <button type="button" class="ctxw-choice${stateClass}" id="mem-choice-${esc(decision.id)}-${esc(option.id)}" data-mem-card="${esc(decision.id)}" data-mem-option="${esc(option.id)}" aria-pressed="${chosen ? 'true' : 'false'}">
              <span class="ctxw-choice-label">${esc(option.label)}</span>
              ${state.checked && chosen ? `<span class="ctxw-choice-note">${esc(option.feedback || '')}</span>` : ''}
            </button>
          `;
        }).join('');

        return `
          <div class="ctxw-decision-card">
            <span class="ctxw-kicker">${esc(decision.title || 'Memory decision')}</span>
            <p class="ctxw-memory-quote">${esc(decision.content)}</p>
            <p class="ctxw-decision-prompt">${esc(decision.prompt || 'What should happen?')}</p>
            <div class="ctxw-choice-list" role="group" aria-label="${esc(decision.title || 'Memory decision')}">${options}</div>
          </div>
        `;
      }).join('');

      const saved = memoryOutcome();
      const saveList = saved.length
        ? saved.map(item => `<li>${esc(item)}</li>`).join('')
        : '<li class="ctxw-empty-line">No durable memories saved.</li>';

      const outcome = state.checked && state.passed ? `
        <div class="ctxw-outcome" id="mem-outcome">
          <div class="ctxw-memory-panel">
            <h4>Saved memory</h4>
            <ul class="ctxw-preview-list">${saveList}</ul>
          </div>
          <div class="ctxw-compare-grid">
            <div class="ctxw-bubble ctxw-bubble--without">
              <span class="ctxw-bubble-label">Next session — without memory</span>
              <p><strong>User:</strong> What framework am I using?</p>
              <p><strong>Assistant:</strong> I don’t know which framework you’re using. Could you remind me?</p>
            </div>
            <div class="ctxw-bubble ctxw-bubble--with">
              <span class="ctxw-bubble-label">Next session — with memory</span>
              <p><strong>User:</strong> What framework am I using?</p>
              <p><strong>Assistant:</strong> ${saved.length ? 'You’re using ' + esc(saved[0].replace('Project framework: ', '')) + ' for your project.' : 'I don’t have a saved framework yet.'}</p>
            </div>
          </div>
        </div>
      ` : '';

      const feedback = state.checked
        ? `<div class="lumora-feedback ${state.passed ? 'lumora-feedback--success' : 'lumora-feedback--error'}" id="mem-feedback" role="status">${esc(state.message)}</div>`
        : '<div class="ctxw-status" id="mem-feedback" role="status">Decide how to handle each message, then test the next session.</div>';

      root.innerHTML = `
        <div class="ctxw-session-banner">
          <span class="ctxw-kicker">Session 1</span>
          <p>Three messages arrive while a student works on a project with the assistant. Decide what belongs in long-term memory.</p>
        </div>
        <div class="ctxw-decision-list">${cards}</div>
        ${feedback}
        ${outcome}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-mem-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" id="mem-check" data-mem-action="check">Check memory decisions</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const optionButton = event.target.closest('[data-mem-option]');
      if (optionButton) {
        const cardId = optionButton.getAttribute('data-mem-card');
        const optionId = optionButton.getAttribute('data-mem-option');
        state.choices[cardId] = optionId;
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      const actionButton = event.target.closest('[data-mem-action]');
      if (!actionButton) return;
      const action = actionButton.getAttribute('data-mem-action');

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        state.message = result.message;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'reset') {
        state.choices = {};
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 4. Interactive RAG Pipeline (flagship)
  // ------------------------------------------------------------------
  const RAG_STEPS = ['Ask', 'Search', 'Retrieve', 'Assemble', 'Answer'];

  const RAG_DOCUMENTS = [
    {
      id: 'printing-policy',
      title: 'Student Printing Policy 2026',
      snippet: 'Unused printing credit expires at the end of each semester and cannot be carried over unless an exception is approved.',
      relevant: true
    },
    {
      id: 'printing-faq',
      title: 'Printing Services FAQ',
      snippet: 'Students may request a carry-over exception within 10 days of the semester ending by contacting the print desk.',
      relevant: true
    },
    {
      id: 'tuition-fees',
      title: 'Tuition and Fees',
      snippet: 'Semester fees include library access, technology services and campus maintenance.',
      relevant: false
    },
    {
      id: 'library-hours',
      title: 'Library Hours',
      snippet: 'The library is open from 8 a.m. to 10 p.m. on weekdays during exams.',
      relevant: false
    }
  ];

  function renderRagPipeline(stage) {
    return stageShell(stage, '<div class="ctxw" id="rag-root"></div>');
  }

  function initRagPipeline(stage) {
    const root = document.getElementById('rag-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const query = stage.query || 'Can unused printing credit be carried over to next semester?';
    const documents = Array.isArray(stage.documents) && stage.documents.length ? stage.documents : RAG_DOCUMENTS;
    const state = readState(index, { step: 0, selected: {}, checked: false, passed: false, message: '' });
    state.step = Math.min(4, Math.max(0, Number(state.step) || 0));
    state.selected = Object.assign({}, state.selected || {});

    function evaluation() {
      const missing = documents.filter(d => d.relevant && !state.selected[d.id]);
      const extra = documents.filter(d => !d.relevant && state.selected[d.id]);
      const passed = missing.length === 0 && extra.length === 0;
      return { passed: passed, missing: missing, extra: extra };
    }

    function stepNav() {
      return `<div class="ctxw-stepper" role="list" aria-label="RAG pipeline steps">
        ${RAG_STEPS.map((label, i) => `
          <div class="ctxw-stepper-item ${i === state.step ? 'is-active' : ''} ${i < state.step ? 'is-done' : ''}" role="listitem" data-step="${i}">
            <span class="ctxw-stepper-num">${i + 1}</span>
            <span class="ctxw-stepper-label">${label}</span>
          </div>
        `).join('')}
      </div>`;
    }

    function renderStep() {
      if (state.step === 0) {
        return `
          <div class="ctxw-stage-card">
            <span class="ctxw-kicker">User question</span>
            <p class="ctxw-rag-query">“${esc(query)}”</p>
            <p>The pipeline starts with the user’s actual question, not a vague guess about what they might need.</p>
            <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-rag-action="next">Search knowledge base</button>
          </div>
        `;
      }
      if (state.step === 1) {
        return `
          <div class="ctxw-stage-card">
            <span class="ctxw-kicker">Search</span>
            <p>The question is turned into a search query against the trusted knowledge base.</p>
            <div class="ctxw-search-query"><strong>Search:</strong> printing credit carry over next semester policy</div>
            <p class="ctxw-muted-text">The search returns four possible pages. Not all of them answer the question.</p>
            <div class="ctxw-actions">
              <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-rag-action="back">Back</button>
              <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-rag-action="next">Review results</button>
            </div>
          </div>
        `;
      }
      if (state.step === 2) {
        const docs = documents.map(doc => {
          const selected = !!state.selected[doc.id];
          return `
            <button type="button" class="ctxw-doc ${selected ? 'ctxw-doc--selected' : ''}" id="rag-doc-${esc(doc.id)}" data-rag-action="toggle-doc" data-doc-id="${esc(doc.id)}" aria-pressed="${selected ? 'true' : 'false'}">
              <span class="ctxw-doc-head">
                <strong>${esc(doc.title)}</strong>
                <span class="ctxw-doc-check" aria-hidden="true">${selected ? '✓ Selected' : 'Select'}</span>
              </span>
              <span class="ctxw-doc-snippet">${esc(doc.snippet)}</span>
            </button>
          `;
        }).join('');
        return `
          <div class="ctxw-stage-card">
            <span class="ctxw-kicker">Retrieve</span>
            <p><strong>Select the passages</strong> that directly help answer the question. Good retrieval is selective.</p>
            <div class="ctxw-doc-list" role="group" aria-label="Candidate passages">${docs}</div>
            <div class="ctxw-actions">
              <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-rag-action="back">Back</button>
              <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-rag-action="next">Assemble context</button>
            </div>
          </div>
        `;
      }
      if (state.step === 3) {
        const chosen = documents.filter(d => state.selected[d.id]);
        const passages = chosen.length
          ? chosen.map((doc, i) => `<div class="ctxw-passage"><strong>[${i + 1}] ${esc(doc.title)}</strong><p>${esc(doc.snippet)}</p></div>`).join('')
          : '<p class="ctxw-empty-line">No passages selected. The model has no retrieved evidence to answer from.</p>';
        return `
          <div class="ctxw-stage-card">
            <span class="ctxw-kicker">Assemble context</span>
            <p>The selected passages are inserted into the prompt alongside the question and instructions.</p>
            <div class="ctxw-assembled">
              <div class="ctxw-assembled-block"><span class="ctxw-preview-label">System</span><p>Answer using only the supplied passages. Cite the source titles.</p></div>
              <div class="ctxw-assembled-block"><span class="ctxw-preview-label">Question</span><p>${esc(query)}</p></div>
              <div class="ctxw-assembled-block"><span class="ctxw-preview-label">Retrieved passages</span>${passages}</div>
            </div>
            <div class="ctxw-actions">
              <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-rag-action="back">Back</button>
              <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-rag-action="generate">Generate answer</button>
            </div>
          </div>
        `;
      }

      const result = evaluation();
      let answer;
      if (result.passed) {
        answer = 'Unused printing credit expires at the end of each semester, so it cannot be carried over by default. You may request a carry-over exception within 10 days of the semester ending by contacting the print desk. <em>Sources: Student Printing Policy 2026; Printing Services FAQ.</em>';
      } else {
        answer = 'I could not find enough reliable information to answer that. Please check the printing policy or contact the print desk. <em>The retrieved context is missing a supporting source or contains unrelated material.</em>';
      }
      const feedback = result.passed
        ? '<div class="lumora-feedback lumora-feedback--success" id="rag-feedback" role="status">Grounded answer — both relevant passages were retrieved and cited, with no unrelated material.</div>'
        : `<div class="lumora-feedback lumora-feedback--error" id="rag-feedback" role="status">Not grounded — ${result.missing.length ? 'a relevant passage is missing.' : ''} ${result.extra.length ? 'an irrelevant passage was included.' : ''} Adjust retrieval and try again.</div>`;

      return `
        <div class="ctxw-stage-card">
          <span class="ctxw-kicker">Generate</span>
          <p class="ctxw-answer">${answer}</p>
          ${feedback}
          <div class="ctxw-actions">
            <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-rag-action="adjust">Adjust retrieval</button>
            <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-rag-action="reset">Reset pipeline</button>
          </div>
        </div>
      `;
    }

    function paint() {
      root.innerHTML = `
        ${stepNav()}
        <div id="rag-step-content">${renderStep()}</div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-rag-action]');
      if (!button) return;
      const action = button.getAttribute('data-rag-action');

      if (action === 'toggle-doc') {
        const id = button.getAttribute('data-doc-id');
        if (state.selected[id]) delete state.selected[id];
        else state.selected[id] = true;
        state.checked = false;
        state.passed = false;
        syncGate(stage, index, false);
        writeState(index, state);
        paint();
        return;
      }

      if (action === 'next') {
        state.step = Math.min(4, state.step + 1);
        writeState(index, state);
        paint();
        return;
      }

      if (action === 'back') {
        state.step = Math.max(0, state.step - 1);
        writeState(index, state);
        paint();
        return;
      }

      if (action === 'generate') {
        const result = evaluation();
        state.step = 4;
        state.checked = true;
        state.passed = result.passed;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'adjust') {
        state.step = 2;
        state.checked = false;
        state.passed = false;
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'reset') {
        state.step = 0;
        state.selected = {};
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    syncGate(stage, index, !!(state.checked && state.passed));
  }

  // ------------------------------------------------------------------
  // 5. Context Anatomy (supporting lab)
  // ------------------------------------------------------------------
  const ANATOMY_PARTS = [
    {
      id: 'instructions',
      label: 'Instructions',
      role: 'Lasting rules',
      sample: 'You are a patient study helper. Explain ideas step by step and do not give away full homework answers.',
      explanation: 'Instructions set the assistant’s role, rules and limits. They are the part of the context that changes least often.',
      mistake: 'A long list of vague rules makes the important rules hard to find. Keep rules clear and easy to test.'
    },
    {
      id: 'task',
      label: 'Task',
      role: 'What to do now',
      sample: 'Explain why my science answer is wrong and give one hint before showing the correction.',
      explanation: 'The task turns the student’s question into a clear job for the AI. A clear task means less guessing.',
      mistake: 'Burying the real question under background makes it harder for the AI to find the goal.'
    },
    {
      id: 'knowledge',
      label: 'Class notes',
      role: 'Facts for this question',
      sample: 'Class notes: plants use sunlight, water and carbon dioxide to make glucose during photosynthesis.',
      explanation: 'Class notes add the facts the AI should rely on, such as course pages, notes or textbook sections. Name the source where accuracy matters.',
      mistake: 'Adding whole documents creates noise. Include only the sections that help answer the question.'
    },
    {
      id: 'history',
      label: 'Recent chat',
      role: 'Recent messages',
      sample: 'Student: I matched sunlight and water. Helper: Good — which gas do plants also need?',
      explanation: 'Recent chat keeps the conversation on track by remembering what was already said, decided or asked.',
      mistake: 'Keeping every old message crowds out current instructions and uses up space.'
    },
    {
      id: 'memory',
      label: 'Memory',
      role: 'Persistent facts',
      sample: 'Profile: Year 10 student · prefers short examples · revising for Friday’s biology quiz.',
      explanation: 'Memory keeps lasting preferences, profile details and project facts across chats so the student does not have to repeat them.',
      mistake: 'Saving small talk or old facts adds noise to future chats and can contradict newer information.'
    },
    {
      id: 'output',
      label: 'Answer format',
      role: 'Expected shape',
      sample: 'Return: 1) the likely mistake in two sentences, 2) one hint, 3) the corrected answer in a short paragraph.',
      explanation: 'The answer format tells the AI how to shape its reply so it is easy to check and use.',
      mistake: 'Leaving the format unclear produces rambling answers or the wrong structure for the task.'
    }
  ];

  function renderContextAnatomy(stage) {
    return stageShell(stage, '<div class="ctxw" id="anatomy-root"></div>');
  }

  function initContextAnatomy(stage) {
    const root = document.getElementById('anatomy-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const parts = Array.isArray(stage.parts) && stage.parts.length ? stage.parts : ANATOMY_PARTS;
    const state = readState(index, { active: parts[0] && parts[0].id });

    function paint() {
      let active = parts.find(part => part.id === state.active) || parts[0];
      if (!active) {
        root.innerHTML = '<p>No context parts configured.</p>';
        return;
      }
      const tabs = parts.map(part => `
        <button type="button" class="ctxw-anatomy-tab ${part.id === active.id ? 'is-active' : ''}" id="anatomy-tab-${esc(part.id)}" data-anatomy-part="${esc(part.id)}" aria-pressed="${part.id === active.id ? 'true' : 'false'}">
          <span class="ctxw-anatomy-tab-label">${esc(part.label)}</span>
          <span class="ctxw-anatomy-tab-role">${esc(part.role)}</span>
        </button>
      `).join('');

      root.innerHTML = `
        <div class="ctxw-anatomy-layout">
          <div class="ctxw-anatomy-tabs" role="group" aria-label="Context system parts">${tabs}</div>
          <div class="ctxw-anatomy-panel" id="anatomy-panel" role="region" aria-labelledby="anatomy-tab-${esc(active.id)}">
            <span class="ctxw-kicker">${esc(active.role)}</span>
            <h3>${esc(active.label)}</h3>
            <div class="ctxw-anatomy-sample"><span class="ctxw-preview-label">In the context</span><p>${esc(active.sample)}</p></div>
            <p>${esc(active.explanation)}</p>
            <div class="ctxw-warning-box"><strong>Common mistake:</strong> ${esc(active.mistake)}</div>
          </div>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-anatomy-part]');
      if (!button) return;
      state.active = button.getAttribute('data-anatomy-part');
      writeState(index, state);
      paint();
    });

    paint();
  }

  // ------------------------------------------------------------------
  // 6. Context Priority Triage (supporting gated lab)
  // ------------------------------------------------------------------
  const PRIORITY_ITEMS = [
    { id: 'docs', label: 'Useful class notes', detail: 'The current course page section and a worked example.' },
    { id: 'task', label: 'Task and output format', detail: 'Plan a three-day revision timetable and return a table with morning, afternoon and evening rows.' },
    { id: 'style', label: 'Optional style preference', detail: 'Use a cheerful, encouraging tone in the plan.' },
    { id: 'error', label: 'Hard limits', detail: 'Exam dates May 3–5; six hours of study; one subject must be reviewed in the morning.' },
    { id: 'state', label: 'Saved study facts', detail: 'Maths tutor on May 4 at 3 PM; group quiz on May 3.' },
    { id: 'noise', label: 'Old club slogan', detail: '“Study hard, dream big!” from a 2019 poster.' }
  ];

  function renderContextPriority(stage) {
    return stageShell(stage, '<div class="ctxw" id="priority-root"></div>');
  }

  function initContextPriority(stage) {
    const root = document.getElementById('priority-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const items = Array.isArray(stage.items) && stage.items.length ? stage.items : PRIORITY_ITEMS;
    const itemMap = {};
    items.forEach(item => { itemMap[item.id] = item; });
    const initialOrder = Array.isArray(stage.initialOrder) && stage.initialOrder.length
      ? stage.initialOrder.slice()
      : items.map(item => item.id);
    const expectedTop = Array.isArray(stage.expectedTop) && stage.expectedTop.length
      ? stage.expectedTop
      : ['task', 'error'];
    const expectedLast = stage.expectedLast || 'noise';

    const saved = readState(index, { order: null, checked: false, passed: false, message: '' });
    const state = {
      order: Array.isArray(saved.order) && saved.order.length ? saved.order.slice() : initialOrder.slice(),
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || ''
    };

    function evaluate() {
      const topOk = expectedTop.every((id, i) => state.order[i] === id);
      const lastOk = !expectedLast || state.order[state.order.length - 1] === expectedLast;
      const passed = topOk && lastOk;
      let message = '';
      if (passed) {
        message = 'Priority looks right. The task and hard limits come first, useful study facts follow, and the old slogan stays last.';
      } else {
        const problems = [];
        if (!topOk) problems.push('put the task first and the hard limits second');
        if (!lastOk) problems.push('move the old club slogan to the end');
        message = 'Not quite — ' + problems.join(' and ') + '.';
      }
      return { passed: passed, message: message };
    }

    function paint() {
      const rows = state.order.map((id, position) => {
        const item = itemMap[id];
        if (!item) return '';
        const isFirst = position === 0;
        const isLast = position === state.order.length - 1;
        return `
          <div class="ctxw-priority-item" id="priority-item-${esc(id)}">
            <span class="ctxw-priority-rank">${position + 1}</span>
            <div class="ctxw-priority-info">
              <strong>${esc(item.label)}</strong>
              <p>${esc(item.detail)}</p>
            </div>
            <div class="ctxw-priority-moves">
              <button type="button" class="ctxw-mini-btn" id="priority-up-${esc(id)}" data-priority-action="up" data-item-id="${esc(id)}" aria-label="Move ${esc(item.label)} earlier" ${isFirst ? 'disabled' : ''}>↑</button>
              <button type="button" class="ctxw-mini-btn" id="priority-down-${esc(id)}" data-priority-action="down" data-item-id="${esc(id)}" aria-label="Move ${esc(item.label)} later" ${isLast ? 'disabled' : ''}>↓</button>
            </div>
          </div>
        `;
      }).join('');

      const feedback = state.checked
        ? `<div class="lumora-feedback ${state.passed ? 'lumora-feedback--success' : 'lumora-feedback--error'}" id="priority-feedback" role="status">${esc(state.message)}</div>`
        : '<div class="ctxw-status" id="priority-feedback" role="status">Put the highest-priority context first. Then check your order.</div>';

      root.innerHTML = `
        <div class="ctxw-case-brief">
          <span class="ctxw-kicker">Attention budget</span>
          <p>${stage.scenario || 'Your assistant can only pay close attention to a limited amount of context. Order the items so the most important context is seen first.'}</p>
        </div>
        <div class="ctxw-priority-list">${rows}</div>
        ${feedback}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-priority-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" id="priority-check" data-priority-action="check">Check priority</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-priority-action]');
      if (!button) return;
      const action = button.getAttribute('data-priority-action');

      if (action === 'up' || action === 'down') {
        const id = button.getAttribute('data-item-id');
        const position = state.order.indexOf(id);
        const swapWith = action === 'up' ? position - 1 : position + 1;
        if (position < 0 || swapWith < 0 || swapWith >= state.order.length) return;
        const copy = state.order.slice();
        const temp = copy[position];
        copy[position] = copy[swapWith];
        copy[swapWith] = temp;
        state.order = copy;
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        state.message = result.message;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'reset') {
        state.order = initialOrder.slice();
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 7. Compression Lab (supporting gated lab)
  // ------------------------------------------------------------------
  const COMPRESSION_ITEMS = [
    { id: 'goal', label: 'The group needs a 5-minute class presentation on renewable energy for Friday.', tokens: 35, essential: true },
    { id: 'date', label: 'Slides are due Friday, May 10; the class presentation is Monday, May 13.', tokens: 30, essential: true },
    { id: 'policy', label: 'Teacher’s rule: every slide that uses a fact or graph must include its source.', tokens: 28, essential: true },
    { id: 'total', label: 'The presentation must have exactly 6 slides.', tokens: 15, essential: true },
    { id: 'greeting', label: 'Group members said hello and asked about each other’s day.', tokens: 20, essential: false },
    { id: 'apology', label: 'The assistant restated the same slide plan three times.', tokens: 45, essential: false },
    { id: 'weather', label: 'They talked about the weather and weekend plans.', tokens: 40, essential: false }
  ];

  function renderCompressionLab(stage) {
    return stageShell(stage, '<div class="ctxw" id="compress-root"></div>');
  }

  function initCompressionLab(stage) {
    const root = document.getElementById('compress-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const items = Array.isArray(stage.items) && stage.items.length ? stage.items : COMPRESSION_ITEMS;
    const budget = Number(stage.budget) || 125;
    const defaultDecisions = {};
    items.forEach(item => { defaultDecisions[item.id] = true; });
    const saved = engine.getStageState(index) || {};
    const state = {
      decisions: Object.assign({}, defaultDecisions, saved.decisions || {}),
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || ''
    };
    const totalTokens = items.reduce((sum, item) => sum + item.tokens, 0);

    function keptTokens() {
      return items.reduce((sum, item) => sum + (state.decisions[item.id] ? item.tokens : 0), 0);
    }

    function evaluate() {
      const missing = items.filter(item => item.essential && !state.decisions[item.id]);
      const tokens = keptTokens();
      const withinBudget = tokens <= budget;
      const passed = missing.length === 0 && withinBudget;
      let message = '';
      if (passed) {
        message = 'Compressed cleanly — every essential fact is kept, the filler is gone, and the summary uses ' + formatNumber(tokens) + ' of ' + formatNumber(budget) + ' tokens.';
      } else {
        const parts = [];
        if (missing.length) parts.push('keep essential facts: ' + missing.map(i => i.label).join(' '));
        if (!withinBudget) parts.push('trim to ' + formatNumber(budget) + ' tokens or fewer');
        message = 'Not quite — ' + parts.join('; ') + '.';
      }
      return { passed: passed, message: message };
    }

    function paint() {
      const tokens = keptTokens();
      const over = tokens > budget;
      const percent = Math.min(100, (tokens / budget) * 100);
      const rows = items.map(item => {
        const kept = !!state.decisions[item.id];
        return `
          <div class="ctxw-compress-item ${kept ? '' : 'ctxw-compress-item--dropped'}">
            <div class="ctxw-compress-main">
              <div class="ctxw-compress-head">
                <span class="ctxw-tag ${item.essential ? 'ctxw-tag--critical' : ''}">${item.essential ? 'Essential' : 'Filler'}</span>
                <span class="ctxw-compress-tokens">${item.tokens} tokens</span>
              </div>
              <p>${esc(item.label)}</p>
            </div>
            <button type="button" class="ctxw-mini-btn ctxw-toggle-btn ${kept ? 'is-on' : ''}" id="compress-item-${esc(item.id)}" data-compress-action="toggle" data-item-id="${esc(item.id)}" aria-pressed="${kept ? 'true' : 'false'}">${kept ? 'Keep' : 'Drop'}</button>
          </div>
        `;
      }).join('');

      const feedback = state.checked
        ? `<div class="lumora-feedback ${state.passed ? 'lumora-feedback--success' : 'lumora-feedback--error'}" id="compress-feedback" role="status">${esc(state.message)}</div>`
        : '<div class="ctxw-status" id="compress-feedback" role="status">Drop low-value details until the handoff fits the budget without losing essential facts.</div>';

      root.innerHTML = `
        <div class="ctxw-case-brief">
          <span class="ctxw-kicker">Group project handoff</span>
          <p>${stage.scenario || 'The next group member needs the facts that will finish the presentation — not the whole chat.'}</p>
        </div>
        <div class="ctxw-budget-row">
          <span>Before: <strong>${formatNumber(totalTokens)}</strong> tokens</span>
          <span>After: <strong id="compress-total">${formatNumber(tokens)}</strong> / ${formatNumber(budget)} tokens</span>
        </div>
        <div class="ctxw-meter ${over ? 'ctxw-meter--over' : ''}"><span style="width:${percent.toFixed(1)}%"></span></div>
        <div class="ctxw-compress-list">${rows}</div>
        ${feedback}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-compress-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" id="compress-check" data-compress-action="check">Check compression</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-compress-action]');
      if (!button) return;
      const action = button.getAttribute('data-compress-action');

      if (action === 'toggle') {
        const id = button.getAttribute('data-item-id');
        state.decisions[id] = !state.decisions[id];
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        state.message = result.message;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'reset') {
        state.decisions = Object.assign({}, defaultDecisions);
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 8. Dynamic Context Lab (supporting gated lab)
  // ------------------------------------------------------------------
  const DYNAMIC_ITEMS = [
    { id: 'time', label: 'Current day and time (live)', detail: 'Tuesday, 2:30 PM local time', needed: true },
    { id: 'timezone', label: 'Student timezone (live profile)', detail: 'Asia/Kolkata (UTC+5:30)', needed: true },
    { id: 'calendar', label: 'Today’s classes and deadlines (live)', detail: 'Biology 3:00 PM in Lab 2 (room changed); history essay due 5:00 PM', needed: true },
    { id: 'stale', label: 'Cached timetable from last week', detail: 'Monday classes and old room numbers', needed: false },
    { id: 'weather', label: 'Weekend weather forecast', detail: 'Saturday: light rain', needed: false }
  ];

  const DYNAMIC_FRESHNESS = [
    { id: 'live', label: 'Refresh from live sources on every request', correct: true },
    { id: 'cache', label: 'Reuse cached data until the user complains', correct: false },
    { id: 'static', label: 'Hard-code the values in the system prompt', correct: false }
  ];

  function renderDynamicContext(stage) {
    return stageShell(stage, '<div class="ctxw" id="dynamic-root"></div>');
  }

  function initDynamicContext(stage) {
    const root = document.getElementById('dynamic-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const items = Array.isArray(stage.items) && stage.items.length ? stage.items : DYNAMIC_ITEMS;
    const freshnessOptions = Array.isArray(stage.freshnessOptions) && stage.freshnessOptions.length ? stage.freshnessOptions : DYNAMIC_FRESHNESS;
    const state = readState(index, { selected: {}, freshness: '', checked: false, passed: false, message: '' });
    state.selected = Object.assign({}, state.selected || {});

    function evaluate() {
      const missing = items.filter(item => item.needed && !state.selected[item.id]);
      const extra = items.filter(item => !item.needed && state.selected[item.id]);
      const fresh = freshnessOptions.find(option => option.id === state.freshness);
      const freshOk = !!(fresh && fresh.correct);
      const passed = missing.length === 0 && extra.length === 0 && freshOk;
      let message = '';
      if (passed) {
        message = 'Dynamic context assembled correctly — fresh, relevant variables are injected at request time and stale or unrelated data is left out.';
      } else {
        const parts = [];
        if (missing.length) parts.push('include live context: ' + missing.map(i => i.label).join(' '));
        if (extra.length) parts.push('remove stale or irrelevant items: ' + extra.map(i => i.label).join(' '));
        if (!freshOk) parts.push('choose the freshness policy that refreshes live data on every request');
        message = 'Not quite — ' + parts.join('; ') + '.';
      }
      return { passed: passed, message: message };
    }

    function paint() {
      const itemButtons = items.map(item => {
        const selected = !!state.selected[item.id];
        return `
          <button type="button" class="ctxw-fact ${selected ? 'ctxw-fact--selected' : ''}" id="dyn-item-${esc(item.id)}" data-dyn-action="toggle" data-item-id="${esc(item.id)}" aria-pressed="${selected ? 'true' : 'false'}">
            <span class="ctxw-fact-mark" aria-hidden="true">${selected ? '✓' : '+'}</span>
            <span><strong>${esc(item.label)}</strong><span class="ctxw-fact-detail">${esc(item.detail)}</span></span>
          </button>
        `;
      }).join('');

      const freshnessButtons = freshnessOptions.map(option => {
        const selected = state.freshness === option.id;
        return `
          <button type="button" class="ctxw-choice ${selected ? 'ctxw-choice--selected' : ''}" id="dyn-fresh-${esc(option.id)}" data-dyn-action="freshness" data-option-id="${esc(option.id)}" aria-pressed="${selected ? 'true' : 'false'}">
            <span class="ctxw-choice-label">${esc(option.label)}</span>
          </button>
        `;
      }).join('');

      const selectedItems = items.filter(item => state.selected[item.id]);
      const contextLines = selectedItems.length
        ? selectedItems.map(item => `<li><strong>${esc(item.label)}:</strong> ${esc(item.detail)}</li>`).join('')
        : '<li class="ctxw-empty-line">No dynamic context selected.</li>';
      const freshOption = freshnessOptions.find(option => option.id === state.freshness);
      const freshnessLine = freshOption ? esc(freshOption.label) : 'No freshness rule selected.';

      const feedback = state.checked
        ? `<div class="lumora-feedback ${state.passed ? 'lumora-feedback--success' : 'lumora-feedback--error'}" id="dynamic-feedback" role="status">${esc(state.message)}</div>`
        : '<div class="ctxw-status" id="dynamic-feedback" role="status">Choose the context to inject and the freshness rule, then build the prompt.</div>';

      root.innerHTML = `
        <div class="ctxw-case-brief">
          <span class="ctxw-kicker">Request at 2:30 PM</span>
          <p><strong>Student:</strong> “What should I focus on next?”</p>
          <p>The prompt template is ready. Add the facts that should be fresh at request time.</p>
        </div>
        <div class="ctxw-section-label">Context sources</div>
        <div class="ctxw-fact-grid">${itemButtons}</div>
        <div class="ctxw-section-label">Freshness policy</div>
        <div class="ctxw-choice-list">${freshnessButtons}</div>
        <div class="ctxw-context-preview">
          <span class="ctxw-preview-label">Injected prompt preview</span>
          <div class="ctxw-template">
            <p>You are a study planning assistant. Help the student decide what to focus on next. Use only the live context below.</p>
            <ul class="ctxw-preview-list" id="dyn-preview">${contextLines}</ul>
            <p><strong>Freshness rule:</strong> ${freshnessLine}</p>
          </div>
        </div>
        ${feedback}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-dyn-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" id="dyn-check" data-dyn-action="check">Build dynamic prompt</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-dyn-action]');
      if (!button) return;
      const action = button.getAttribute('data-dyn-action');

      if (action === 'toggle') {
        const id = button.getAttribute('data-item-id');
        if (state.selected[id]) delete state.selected[id];
        else state.selected[id] = true;
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'freshness') {
        state.freshness = button.getAttribute('data-option-id');
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        state.message = result.message;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'reset') {
        state.selected = {};
        state.freshness = '';
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 9. Agent Timeline (supporting gated lab)
  // ------------------------------------------------------------------
  const AGENT_STEPS = [
    {
      id: 'plan',
      title: 'Plan',
      observation: 'The agent needs to turn the group’s request into a plan and choose a tool.',
      question: 'What does the agent need before it starts?',
      options: [
        { id: 'goal', label: 'The goal, rules, output format and details of the tools it can use', correct: true, feedback: 'Right — the agent needs the goal, limits and tool details before it can plan.' },
        { id: 'everything', label: 'Every chat from every past session in full', correct: false, feedback: 'That adds cost and noise. Keep only what matters for this task.' }
      ]
    },
    {
      id: 'search',
      title: 'Search',
      observation: 'The search tool returns 12 long web pages.',
      question: 'What should the agent keep after the search?',
      options: [
        { id: 'condense', label: 'Short facts, source links and open questions', correct: true, feedback: 'Good — tool results should be shortened into useful notes, not pasted in full.' },
        { id: 'raw', label: 'All 12 raw pages in full, forever', correct: false, feedback: 'Raw tool output quickly fills the context window.' }
      ]
    },
    {
      id: 'update',
      title: 'Update',
      observation: 'The agent has notes on two study apps and still needs the third.',
      question: 'How should its notes change?',
      options: [
        { id: 'state', label: 'Update the plan: what is done, what is left and key findings', correct: true, feedback: 'Exactly — clear notes keep the loop on track across steps.' },
        { id: 'restart', label: 'Discard the plan and ask the student to start over', correct: false, feedback: 'The agent can continue from its saved notes. Restarting wastes work.' }
      ]
    },
    {
      id: 'finish',
      title: 'Verify',
      observation: 'The comparison table is ready, but one cell has no source.',
      question: 'What should the final answer include?',
      options: [
        { id: 'verify', label: 'Sources for each claim, a clear note about the missing fact and a short saved result', correct: true, feedback: 'Right — checking sources and saving a short result closes the loop safely.' },
        { id: 'guess', label: 'A plausible guess for the empty cell', correct: false, feedback: 'A guess is not evidence. Note the gap or find a source.' }
      ]
    }
  ];

  function renderAgentTimeline(stage) {
    return stageShell(stage, '<div class="ctxw" id="agent-root"></div>');
  }

  function initAgentTimeline(stage) {
    const root = document.getElementById('agent-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const steps = Array.isArray(stage.steps) && stage.steps.length ? stage.steps : AGENT_STEPS;
    const state = readState(index, { choices: {}, checked: false, passed: false });
    state.choices = Object.assign({}, state.choices || {});

    function evaluate() {
      const answered = steps.filter(step => state.choices[step.id]);
      const allAnswered = answered.length === steps.length;
      const bad = [];
      steps.forEach(step => {
        const chosen = step.options.find(option => option.id === state.choices[step.id]);
        if (chosen && !chosen.correct) bad.push(step.title);
      });
      const passed = allAnswered && bad.length === 0;
      return { passed: passed, allAnswered: allAnswered, bad: bad };
    }

    function paint() {
      const timeline = steps.map((step, position) => {
        const chosenId = state.choices[step.id];
        const chosenOption = step.options.find(option => option.id === chosenId);
        const optionButtons = step.options.map(option => {
          const chosen = chosenId === option.id;
          let cls = 'ctxw-choice';
          if (chosen) cls += ' ctxw-choice--selected';
          if (chosen && chosenOption) cls += option.correct ? ' ctxw-choice--correct' : ' ctxw-choice--wrong';
          return `
            <button type="button" class="${cls}" id="agent-${esc(step.id)}-${esc(option.id)}" data-agent-action="choose" data-step-id="${esc(step.id)}" data-option-id="${esc(option.id)}" aria-pressed="${chosen ? 'true' : 'false'}">
              <span class="ctxw-choice-label">${esc(option.label)}</span>
              ${chosen ? `<span class="ctxw-choice-note">${esc(option.feedback || '')}</span>` : ''}
            </button>
          `;
        }).join('');

        return `
          <div class="ctxw-timeline-step ${chosenOption ? (chosenOption.correct ? 'is-good' : 'is-bad') : ''}">
            <div class="ctxw-timeline-marker" aria-hidden="true">${position + 1}</div>
            <div class="ctxw-timeline-card">
              <span class="ctxw-kicker">${esc(step.title)}</span>
              <p class="ctxw-timeline-observation">${esc(step.observation)}</p>
              <p class="ctxw-decision-prompt">${esc(step.question)}</p>
              <div class="ctxw-choice-list" role="group" aria-label="${esc(step.question)}">${optionButtons}</div>
            </div>
          </div>
        `;
      }).join('');

      const result = evaluate();
      let status;
      if (result.passed) {
        status = '<div class="lumora-feedback lumora-feedback--success" id="agent-feedback" role="status">Agent run verified — the context stays focused, current and grounded at every step.</div>';
      } else if (result.allAnswered) {
        status = '<div class="lumora-feedback lumora-feedback--error" id="agent-feedback" role="status">Some choices would overload or mislead the agent. Review the highlighted steps and choose again.</div>';
      } else {
        status = '<div class="ctxw-status" id="agent-feedback" role="status">Make a decision at each step to keep the agent’s context healthy.</div>';
      }

      root.innerHTML = `
        <div class="ctxw-case-brief">
          <span class="ctxw-kicker">Agent run</span>
          <p>${stage.task || 'Task: compare three study apps for a class presentation and build a table with sources.'}</p>
        </div>
        <div class="ctxw-timeline">${timeline}</div>
        ${status}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-agent-action="reset">Reset</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-agent-action]');
      if (!button) return;
      const action = button.getAttribute('data-agent-action');

      if (action === 'choose') {
        const stepId = button.getAttribute('data-step-id');
        const optionId = button.getAttribute('data-option-id');
        state.choices[stepId] = optionId;
        writeState(index, state);
        const result = evaluate();
        state.passed = result.passed;
        state.checked = result.allAnswered;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'reset') {
        state.choices = {};
        state.checked = false;
        state.passed = false;
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 10. Failure Triage (supporting gated lab)
  // ------------------------------------------------------------------
  const TRIAGE_CASES = [
    {
      id: 'stale',
      title: 'Last term’s deadline',
      symptom: 'A study assistant says the final project is due last Friday, even though the teacher changed the deadline on the current course page.',
      causes: [
        { id: 'cache', label: 'Old saved information was used instead of the current course page', correct: true },
        { id: 'tokens', label: 'The AI ran out of space', correct: false },
        { id: 'tone', label: 'The instructions were too polite', correct: false }
      ],
      fixes: [
        { id: 'refresh', label: 'Fetch the current course page and check its date', correct: true },
        { id: 'longer', label: 'Add the old deadline twice', correct: false },
        { id: 'temperature', label: 'Make the AI sound more confident', correct: false }
      ]
    },
    {
      id: 'conflict',
      title: 'Two different deadlines',
      symptom: 'The assistant shows both a 5-page and an 8-page project requirement and cannot tell which one to follow.',
      causes: [
        { id: 'versions', label: 'Two versions of the assignment sheet were included', correct: true },
        { id: 'missing', label: 'No assignment sheet was found', correct: false },
        { id: 'tool', label: 'The tool list was missing', correct: false }
      ],
      fixes: [
        { id: 'precedence', label: 'Keep the newest sheet and say which source wins', correct: true },
        { id: 'guess', label: 'Tell the AI to pick one at random', correct: false },
        { id: 'hide', label: 'Remove all sources', correct: false }
      ]
    },
    {
      id: 'retrieval',
      title: 'Confident but off-topic',
      symptom: 'The assistant answers a question about printing credit by using the library opening hours page.',
      causes: [
        { id: 'query', label: 'A vague search returned a page that was not about the question', correct: true },
        { id: 'memory', label: 'The student’s saved memory was too accurate', correct: false },
        { id: 'prompt', label: 'The answer was too short', correct: false }
      ],
      fixes: [
        { id: 'rewrite', label: 'Search with the exact question, rank the best pages and ignore unrelated ones', correct: true },
        { id: 'more', label: 'Always show every page in the database', correct: false },
        { id: 'disable', label: 'Turn off source links', correct: false }
      ]
    },
    {
      id: 'overflow',
      title: 'Rules forgotten',
      symptom: 'After a very long chat, the study assistant ignores the rule to “never invent sources.”',
      causes: [
        { id: 'truncate', label: 'The chat got too long, so key rules were cut or pushed out', correct: true },
        { id: 'role', label: 'The assistant had no name', correct: false },
        { id: 'format', label: 'The answer used bullet points', correct: false }
      ],
      fixes: [
        { id: 'compact', label: 'Shorten the chat, keep key rules at the top and watch the token budget', correct: true },
        { id: 'longer', label: 'Add more old chat messages', correct: false },
        { id: 'ignore', label: 'Remove the rule about sources', correct: false }
      ]
    }
  ];

  function renderFailureTriage(stage) {
    return stageShell(stage, '<div class="ctxw" id="triage-root"></div>');
  }

  function initFailureTriage(stage) {
    const root = document.getElementById('triage-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const cases = Array.isArray(stage.cases) && stage.cases.length ? stage.cases : TRIAGE_CASES;
    const state = readState(index, { causes: {}, fixes: {}, checked: false, passed: false, message: '' });
    state.causes = Object.assign({}, state.causes || {});
    state.fixes = Object.assign({}, state.fixes || {});

    function evaluate() {
      const wrongCases = [];
      const unanswered = [];
      cases.forEach(item => {
        const cause = item.causes.find(c => c.id === state.causes[item.id]);
        const fix = item.fixes.find(f => f.id === state.fixes[item.id]);
        if (!cause || !fix) unanswered.push(item.title);
        else if (!cause.correct || !fix.correct) wrongCases.push(item.title);
      });
      const passed = unanswered.length === 0 && wrongCases.length === 0;
      let message = '';
      if (passed) {
        message = 'All four failures diagnosed. You matched each symptom to a context cause and a practical safeguard.';
      } else if (unanswered.length) {
        message = 'Choose both a root cause and a safeguard for every case.';
      } else {
        message = 'Not quite — review the highlighted cases: ' + wrongCases.join(', ') + '.';
      }
      return { passed: passed, message: message, wrongCases: wrongCases };
    }

    function optionsHtml(options, selectedId, kind, caseId, groupCorrect) {
      return options.map(option => {
        let cls = '';
        if (state.checked && selectedId === option.id) {
          cls = option.correct ? ' is-correct' : ' is-wrong';
        }
        return `<option value="${esc(option.id)}"${selectedId === option.id ? ' selected' : ''} class="${cls.trim()}">${esc(option.label)}</option>`;
      }).join('');
    }

    function paint() {
      const cards = cases.map(item => {
        const cause = item.causes.find(c => c.id === state.causes[item.id]);
        const fix = item.fixes.find(f => f.id === state.fixes[item.id]);
        let cardClass = '';
        if (state.checked && cause && fix) {
          cardClass = cause.correct && fix.correct ? ' is-correct' : ' is-wrong';
        }
        return `
          <div class="ctxw-triage-card${cardClass}">
            <span class="ctxw-kicker">Failure ${esc(item.title)}</span>
            <p class="ctxw-triage-symptom">${esc(item.symptom)}</p>
            <div class="ctxw-triage-selects">
              <div>
                <label for="triage-cause-${esc(item.id)}">Root cause</label>
                <select id="triage-cause-${esc(item.id)}" data-triage-kind="cause" data-case-id="${esc(item.id)}">
                  <option value="">Choose a root cause</option>
                  ${optionsHtml(item.causes, state.causes[item.id], 'cause', item.id)}
                </select>
              </div>
              <div>
                <label for="triage-fix-${esc(item.id)}">Safeguard</label>
                <select id="triage-fix-${esc(item.id)}" data-triage-kind="fix" data-case-id="${esc(item.id)}">
                  <option value="">Choose a safeguard</option>
                  ${optionsHtml(item.fixes, state.fixes[item.id], 'fix', item.id)}
                </select>
              </div>
            </div>
          </div>
        `;
      }).join('');

      const feedback = state.checked
        ? `<div class="lumora-feedback ${state.passed ? 'lumora-feedback--success' : 'lumora-feedback--error'}" id="triage-feedback" role="status">${esc(state.message)}</div>`
        : '<div class="ctxw-status" id="triage-feedback" role="status">Diagnose each failure by choosing its root cause and safeguard, then check your triage.</div>';

      root.innerHTML = `
        <div class="ctxw-case-brief">
          <span class="ctxw-kicker">Incident review</span>
          <p>${stage.scenario || 'Four AI assistant failures were reported this week. Match each symptom to the context failure behind it and a safeguard that prevents it.'}</p>
        </div>
        <div class="ctxw-triage-list">${cards}</div>
        ${feedback}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-triage-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" id="triage-check" data-triage-action="check">Check triage</button>
        </div>
      `;
    }

    root.addEventListener('change', function (event) {
      const select = event.target.closest('[data-triage-kind]');
      if (!select) return;
      const kind = select.getAttribute('data-triage-kind');
      const caseId = select.getAttribute('data-case-id');
      if (kind === 'cause') state.causes[caseId] = select.value;
      else state.fixes[caseId] = select.value;
      state.checked = false;
      state.passed = false;
      state.message = '';
      writeState(index, state);
      syncGate(stage, index, false);
      paint();
    });

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-triage-action]');
      if (!button) return;
      const action = button.getAttribute('data-triage-action');

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        state.message = result.message;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'reset') {
        state.causes = {};
        state.fixes = {};
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 11. Capstone Builder (supporting gated lab)
  // ------------------------------------------------------------------
  const CAPSTONE_DECISIONS = [
    {
      id: 'layers',
      topic: 'Kinds of memory',
      question: 'What should a study assistant remember?',
      options: [
        { id: 'layered', label: 'Short-term chat memory plus a lasting study profile and project facts', correct: true },
        { id: 'transcript', label: 'One giant chat saved forever', correct: false },
        { id: 'none', label: 'Nothing between chats', correct: false }
      ]
    },
    {
      id: 'write',
      topic: 'What to save',
      question: 'Which messages should become long-term memories?',
      options: [
        { id: 'durable', label: 'Facts the student asks it to remember and useful, lasting study facts', correct: true },
        { id: 'everything', label: 'Every message and passing comment', correct: false },
        { id: 'nothing', label: 'Nothing unless the student uploads a file', correct: false }
      ]
    },
    {
      id: 'retrieve',
      topic: 'Finding memories',
      question: 'How should saved memories be used in a new chat?',
      options: [
        { id: 'relevance', label: 'Pick the most relevant and recent facts that fit the space for this question', correct: true },
        { id: 'all', label: 'Add every saved memory every time', correct: false },
        { id: 'random', label: 'Choose a few memories at random', correct: false }
      ]
    },
    {
      id: 'update',
      topic: 'Updating facts',
      question: 'What happens when a saved fact changes?',
      options: [
        { id: 'replace', label: 'Replace the old fact and record when it changed', correct: true },
        { id: 'duplicate', label: 'Keep old and new facts side by side forever', correct: false },
        { id: 'ignore', label: 'Ignore the new message', correct: false }
      ]
    },
    {
      id: 'forget',
      topic: 'Forgetting and control',
      question: 'How should old or unwanted memories be handled?',
      options: [
        { id: 'expire', label: 'Remove outdated facts and let students view, edit or delete saved memories', correct: true },
        { id: 'never', label: 'Never forget anything once stored', correct: false },
        { id: 'silent', label: 'Delete memories without telling the student', correct: false }
      ]
    },
    {
      id: 'assembly',
      topic: 'Putting it in the prompt',
      question: 'How should saved memories fit into the prompt?',
      options: [
        { id: 'budgeted', label: 'Keep rules first, add a short memory summary and stay within the token budget', correct: true },
        { id: 'append', label: 'Add memories after the answer format with no limit', correct: false },
        { id: 'replace', label: 'Replace the instructions with the newest memory', correct: false }
      ]
    }
  ];

  function renderCapstoneBuilder(stage) {
    return stageShell(stage, '<div class="ctxw" id="capstone-root"></div>');
  }

  function initCapstoneBuilder(stage) {
    const root = document.getElementById('capstone-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const decisions = Array.isArray(stage.decisions) && stage.decisions.length ? stage.decisions : CAPSTONE_DECISIONS;
    const state = readState(index, { choices: {}, checked: false, passed: false, message: '' });
    state.choices = Object.assign({}, state.choices || {});

    function evaluate() {
      const unanswered = [];
      const wrong = [];
      decisions.forEach(decision => {
        const choice = decision.options.find(option => option.id === state.choices[decision.id]);
        if (!choice) unanswered.push(decision.topic || decision.id);
        else if (!choice.correct) wrong.push(decision.topic || decision.id);
      });
      const passed = unanswered.length === 0 && wrong.length === 0;
      let message = '';
      if (passed) {
        message = 'Blueprint checked — your memory plan covers what to save, finding it, updating it, forgetting and fitting it into the prompt.';
      } else if (unanswered.length) {
        message = 'Choose an option for every design decision before checking the blueprint.';
      } else {
        message = 'Not quite — review: ' + wrong.join(', ') + '.';
      }
      return { passed: passed, message: message };
    }

    function paint() {
      const requirements = Array.isArray(stage.requirements) && stage.requirements.length
        ? `<ul class="lumora-points">${stage.requirements.map(item => `<li>${item}</li>`).join('')}</ul>`
        : '';
      const cards = decisions.map(decision => {
        const chosenId = state.choices[decision.id];
        const options = decision.options.map(option => {
          const chosen = chosenId === option.id;
          let cls = 'ctxw-choice';
          if (chosen) cls += ' ctxw-choice--selected';
          if (state.checked && chosen) cls += option.correct ? ' ctxw-choice--correct' : ' ctxw-choice--wrong';
          return `
            <button type="button" class="${cls}" id="cap-${esc(decision.id)}-${esc(option.id)}" data-capstone-action="choose" data-decision-id="${esc(decision.id)}" data-option-id="${esc(option.id)}" aria-pressed="${chosen ? 'true' : 'false'}">
              <span class="ctxw-choice-label">${esc(option.label)}</span>
            </button>
          `;
        }).join('');
        return `
          <div class="ctxw-decision-card">
            <span class="ctxw-kicker">${esc(decision.topic || 'Design decision')}</span>
            <p class="ctxw-decision-prompt">${esc(decision.question)}</p>
            <div class="ctxw-choice-list" role="group" aria-label="${esc(decision.question)}">${options}</div>
          </div>
        `;
      }).join('');

      const result = evaluate();
      let blueprint = '';
      if (state.checked && result.passed) {
        const rows = decisions.map(decision => {
          const choice = decision.options.find(option => option.id === state.choices[decision.id]);
          return `<li><strong>${esc(decision.topic || decision.id)}:</strong> ${esc(choice ? choice.label : '')}</li>`;
        }).join('');
        blueprint = `
          <div class="ctxw-blueprint" id="cap-blueprint">
            <span class="ctxw-kicker">Final blueprint</span>
            <h3>Your Study Memory System</h3>
            <ul class="ctxw-preview-list">${rows}</ul>
          </div>
        `;
      }

      const feedback = state.checked
        ? `<div class="lumora-feedback ${state.passed ? 'lumora-feedback--success' : 'lumora-feedback--error'}" id="capstone-feedback" role="status">${esc(state.message)}</div>`
        : '<div class="ctxw-status" id="capstone-feedback" role="status">Make every design decision, then check your blueprint.</div>';

      root.innerHTML = `
        <div class="ctxw-case-brief">
          <span class="ctxw-kicker">Project brief</span>
          <p>${stage.scenario || 'Design the memory layer for a study assistant that helps a student across many chats.'}</p>
          ${requirements}
        </div>
        <div class="ctxw-decision-list">${cards}</div>
        ${feedback}
        ${blueprint}
        <div class="ctxw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-capstone-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" id="capstone-check" data-capstone-action="check">Check blueprint</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-capstone-action]');
      if (!button) return;
      const action = button.getAttribute('data-capstone-action');

      if (action === 'choose') {
        const decisionId = button.getAttribute('data-decision-id');
        const optionId = button.getAttribute('data-option-id');
        state.choices[decisionId] = optionId;
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        state.message = result.message;
        writeState(index, state);
        syncGate(stage, index, result.passed);
        paint();
        return;
      }

      if (action === 'reset') {
        state.choices = {};
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 12. Reusable Case Study renderer
  // ------------------------------------------------------------------
  function renderCaseStudy(stage) {
    const body = '<div class="ctxw" id="case-root"></div>';
    return stageShell(stage, body);
  }

  function initCaseStudy(stage) {
    const root = document.getElementById('case-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { revealed: false });
    const state = { revealed: !!saved.revealed };

    function paint() {
      const contextItems = Array.isArray(stage.context) && stage.context.length
        ? `<dl class="ctxw-case-context">${stage.context.map(item => `<div><dt>${esc(item.label)}</dt><dd>${esc(item.value)}</dd></div>`).join('')}</dl>`
        : '';
      const reveal = stage.reveal || {};
      root.innerHTML = `
        <div class="ctxw-case-card">
          <span class="ctxw-kicker">${esc(stage.eyebrow || 'Case study')}</span>
          <h3 class="ctxw-case-title">${esc(stage.scenarioTitle || 'What happened here?')}</h3>
          <p>${stage.situation || ''}</p>
          ${contextItems}
          ${stage.prompt ? `<div class="ctxw-case-prompt"><span class="ctxw-preview-label">${esc(stage.promptLabel || 'What the user sent')}</span><p>“${esc(stage.prompt)}”</p></div>` : ''}
          ${stage.question ? `<p class="ctxw-case-question"><strong>Think first:</strong> ${esc(stage.question)}</p>` : ''}
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" id="case-reveal-toggle" data-case-action="toggle" aria-expanded="${state.revealed ? 'true' : 'false'}" aria-controls="case-reveal">${state.revealed ? 'Hide debrief' : esc(stage.revealLabel || 'Reveal debrief')}</button>
          <div class="ctxw-case-reveal" id="case-reveal" ${state.revealed ? '' : 'hidden'}>
            ${reveal.whatHappened ? `<div><h4>What happened</h4><p>${reveal.whatHappened}</p></div>` : ''}
            ${reveal.insight ? `<div><h4>Context engineering insight</h4><p>${reveal.insight}</p></div>` : ''}
            ${reveal.practice ? `<div><h4>Your move</h4><p>${reveal.practice}</p></div>` : ''}
            ${stage.revealHtml || ''}
          </div>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-case-action="toggle"]');
      if (!button) return;
      state.revealed = !state.revealed;
      writeState(index, state);
      paint();
    });

    paint();
  }

  // ------------------------------------------------------------------
  // Register stage types
  // ------------------------------------------------------------------
  window.LUMORA.registerStageType('context-window', {
    render: renderContextWindow,
    init: initContextWindow
  });
  window.LUMORA.registerStageType('selection-game', {
    render: renderSelectionGame,
    init: initSelectionGame
  });
  window.LUMORA.registerStageType('memory-simulator', {
    render: renderMemorySimulator,
    init: initMemorySimulator
  });
  window.LUMORA.registerStageType('rag-pipeline', {
    render: renderRagPipeline,
    init: initRagPipeline
  });
  window.LUMORA.registerStageType('context-anatomy', {
    render: renderContextAnatomy,
    init: initContextAnatomy
  });
  window.LUMORA.registerStageType('context-priority', {
    render: renderContextPriority,
    init: initContextPriority
  });
  window.LUMORA.registerStageType('compression-lab', {
    render: renderCompressionLab,
    init: initCompressionLab
  });
  window.LUMORA.registerStageType('dynamic-context', {
    render: renderDynamicContext,
    init: initDynamicContext
  });
  window.LUMORA.registerStageType('agent-timeline', {
    render: renderAgentTimeline,
    init: initAgentTimeline
  });
  window.LUMORA.registerStageType('failure-triage', {
    render: renderFailureTriage,
    init: initFailureTriage
  });
  window.LUMORA.registerStageType('capstone-builder', {
    render: renderCapstoneBuilder,
    init: initCapstoneBuilder
  });
  window.LUMORA.registerStageType('case-study', {
    render: renderCaseStudy,
    init: initCaseStudy
  });
})();
