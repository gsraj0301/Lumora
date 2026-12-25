/* ==========================================================================
   LUMORA — Model Context Protocol (MCP) Interactive Widgets
   Registers deterministic browser-only stage renderers with lesson-engine.js.
   ========================================================================== */
(function () {
  'use strict';

  if (!window.LUMORA || typeof window.LUMORA.registerStageType !== 'function') return;

  const engine = window.LUMORA.engine;

  function esc(value) {
    return engine.escapeHtml(value == null ? '' : String(value));
  }

  function stageShell(stage, inner) {
    const badge = esc(stage.badge || 'Interactive Lab');
    const title = esc(stage.heading || stage.title || '');
    const intro = stage.intro ? '<p class="lumora-stage-intro">' + stage.intro + '</p>' : '';
    return `
      <div class="lumora-stage lumora-stage--mcp lumora-stage--${esc(stage.type)}">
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

  function statusHtml(id, checked, passed, message, idleText) {
    const cls = checked
      ? (passed ? 'mcpw-status mcpw-status--pass' : 'mcpw-status mcpw-status--fail')
      : 'mcpw-status';
    const text = checked ? message : idleText;
    return `<div class="${cls}" id="${id}" role="status">${esc(text)}</div>`;
  }

  function wrongList(list, labelFn) {
    return list.map(item => labelFn ? labelFn(item) : item).join(', ');
  }

  // ------------------------------------------------------------------
  // 1. Architecture Simulator
  // ------------------------------------------------------------------
  const ARCH_ROLES = [
    { id: 'host', label: 'Host', summary: 'The AI app the person uses. It owns the chat, the model and permission prompts.' },
    { id: 'client', label: 'MCP client', summary: 'The connector inside the host that talks to one MCP server.' },
    { id: 'server', label: 'MCP server', summary: 'The program that exposes tools, resources or prompts and reaches project data or services.' }
  ];

  function architectureEvaluate(stage, state) {
    const unanswered = [];
    const wrong = [];
    (stage.components || []).forEach(component => {
      const choice = state.choices[component.id] || '';
      if (!choice) unanswered.push(component);
      else if (choice !== component.answer) wrong.push(component);
    });
    return { passed: unanswered.length === 0 && wrong.length === 0, unanswered: unanswered, wrong: wrong };
  }

  function renderArchitecture(stage) {
    return stageShell(stage, '<div class="mcpw" id="mcp-arch-root"></div>');
  }

  function initArchitecture(stage) {
    const root = document.getElementById('mcp-arch-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { choices: {}, checked: false, passed: false, message: '' });
    const state = {
      choices: Object.assign({}, saved.choices || {}),
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || ''
    };

    function paint() {
      const flow = Array.isArray(stage.flow) && stage.flow.length
        ? `<div class="mcpw-flow" aria-label="Request flow">${stage.flow.map((step, i) => `<span class="mcpw-flow-step">${esc(step)}</span>${i < stage.flow.length - 1 ? '<span class="mcpw-flow-arrow" aria-hidden="true">→</span>' : ''}`).join('')}</div>`
        : '';
      const components = (stage.components || []).map((component, i) => {
        const selected = state.choices[component.id] || '';
        const buttons = ARCH_ROLES.map(role => {
          let cls = 'mcpw-choice';
          if (selected === role.id) cls += ' mcpw-choice--selected';
          if (state.checked && selected === role.id) {
            cls += role.id === component.answer ? ' mcpw-choice--correct' : ' mcpw-choice--wrong';
          }
          return `<button type="button" class="${cls}" data-arch-action="choose" data-component-id="${esc(component.id)}" data-role-id="${esc(role.id)}" aria-pressed="${selected === role.id ? 'true' : 'false'}">${esc(role.label)}</button>`;
        }).join('');
        return `
          <div class="mcpw-card">
            <span class="mcpw-kicker">Component ${i + 1}</span>
            <p class="mcpw-card-text">${esc(component.text)}</p>
            <div class="mcpw-choice-row" role="group" aria-label="Role for component ${i + 1}">${buttons}</div>
            ${state.checked && selected && selected === component.answer && component.note ? `<p class="mcpw-note">${esc(component.note)}</p>` : ''}
          </div>
        `;
      }).join('');
      const legend = ARCH_ROLES.map(role => `
        <div class="mcpw-legend-item">
          <span class="mcpw-legend-name">${esc(role.label)}</span>
          <span>${esc(role.summary)}</span>
        </div>
      `).join('');
      const feedback = statusHtml('mcp-arch-feedback', state.checked, state.passed, state.message, stage.idle || 'Assign a role to every component, then check your model.');

      root.innerHTML = `
        ${stage.brief ? `<div class="mcpw-brief"><span class="mcpw-kicker">${esc(stage.briefLabel || 'Scenario')}</span><p>${esc(stage.brief)}</p></div>` : ''}
        ${flow}
        <div class="mcpw-card-list">${components}</div>
        <div class="mcpw-legend" aria-label="Role guide">${legend}</div>
        ${feedback}
        <div class="mcpw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-arch-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-arch-action="check">${esc(stage.checkLabel || 'Check roles')}</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-arch-action]');
      if (!button) return;
      const action = button.getAttribute('data-arch-action');

      if (action === 'choose') {
        state.choices[button.getAttribute('data-component-id')] = button.getAttribute('data-role-id');
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'check') {
        const result = architectureEvaluate(stage, state);
        state.checked = true;
        state.passed = result.passed;
        if (result.unanswered.length) {
          state.message = 'Choose a role for every component first.';
          state.passed = false;
        } else if (result.passed) {
          state.message = stage.success || 'Architecture matched. The host owns the app, each client handles one server connection, and servers expose the capabilities.';
        } else {
          state.message = stage.mismatch || 'Not quite. Recheck which part runs the app, which part connects to one server, and which part exposes tools or data.';
        }
        writeState(index, state);
        syncGate(stage, index, state.passed);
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
    const result = architectureEvaluate(stage, state);
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 2. Tool-call Simulator
  // ------------------------------------------------------------------
  function toolSchema(tool) {
    const properties = {};
    const required = [];
    (tool.params || []).forEach(param => {
      const prop = { type: 'string', description: param.label || param.id };
      if (param.options) prop.enum = param.options.slice();
      if (param.minLength) prop.minLength = param.minLength;
      if (param.maxLength) prop.maxLength = param.maxLength;
      if (param.pattern) prop.pattern = param.pattern;
      properties[param.id] = prop;
      if (param.required) required.push(param.id);
    });
    const schema = { type: 'object', properties: properties };
    if (required.length) schema.required = required;
    return JSON.stringify(schema, null, 2);
  }

  function validateToolArgs(tool, args) {
    const errors = [];
    (tool.params || []).forEach(param => {
      const raw = args[param.id] == null ? '' : String(args[param.id]).trim();
      if (param.required && !raw) {
        errors.push(param.label + ' is required.');
        return;
      }
      if (!raw) return;
      if (param.minLength && raw.length < param.minLength) {
        errors.push(param.label + ' must be at least ' + param.minLength + ' characters.');
      }
      if (param.maxLength && raw.length > param.maxLength) {
        errors.push(param.label + ' must be at most ' + param.maxLength + ' characters.');
      }
      if (param.options && param.options.indexOf(raw) === -1) {
        errors.push(param.label + ' must be one of: ' + param.options.join(', ') + '.');
      }
      if (param.pattern && !(new RegExp(param.pattern).test(raw))) {
        errors.push(param.patternMessage || (param.label + ' has the wrong format.'));
      }
    });
    return errors;
  }

  function expectedArgsMatch(expected, args) {
    if (!expected) return true;
    return Object.keys(expected).every(key => {
      const actual = String(args[key] == null ? '' : args[key]).trim().toLowerCase();
      const wanted = expected[key];
      if (Array.isArray(wanted)) {
        return wanted.every(word => actual.indexOf(String(word).toLowerCase()) !== -1);
      }
      return actual === String(wanted).trim().toLowerCase();
    });
  }

  function formatToolResult(template, args) {
    return String(template || '').replace(/\{(\w+)\}/g, function (_, key) {
      return args[key] == null ? '' : String(args[key]);
    });
  }

  function renderToolCall(stage) {
    return stageShell(stage, '<div class="mcpw" id="mcp-tool-root"></div>');
  }

  function initToolCall(stage) {
    const root = document.getElementById('mcp-tool-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { selectedTool: '', args: {}, approved: false, checked: false, passed: false, message: '', result: '' });
    const state = {
      selectedTool: saved.selectedTool || '',
      args: Object.assign({}, saved.args || {}),
      approved: !!saved.approved,
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || '',
      result: saved.result || ''
    };

    function currentTool() {
      return (stage.tools || []).find(tool => tool.id === state.selectedTool) || null;
    }

    function toolChoices() {
      return (stage.tools || []).map(tool => {
        const selected = state.selectedTool === tool.id;
        return `
          <button type="button" class="mcpw-tool-card${selected ? ' mcpw-tool-card--selected' : ''}" data-tool-action="choose" data-tool-id="${esc(tool.id)}" aria-pressed="${selected ? 'true' : 'false'}">
            <span class="mcpw-tool-name">${esc(tool.name)}</span>
            <span class="mcpw-tool-desc">${esc(tool.description)}</span>
            <span class="mcpw-tag ${tool.approval ? 'mcpw-tag--warn' : 'mcpw-tag--read'}">${tool.approval ? 'Changes data — needs approval' : 'Read-only'}</span>
          </button>
        `;
      }).join('');
    }

    function paramFields(tool) {
      if (!tool.params || !tool.params.length) return '<p class="mcpw-note">This tool takes no arguments.</p>';
      return tool.params.map(param => {
        const value = state.args[param.id] == null ? '' : state.args[param.id];
        const id = 'tool-param-' + param.id;
        const label = `<label for="${id}">${esc(param.label || param.id)}${param.required ? ' <span class="mcpw-required">required</span>' : ' <span class="mcpw-optional">optional</span>'}</label>`;
        let control;
        if (param.type === 'select') {
          control = `<select id="${id}" class="mcpw-input" data-tool-arg="${esc(param.id)}"><option value="">Choose…</option>${(param.options || []).map(option => `<option value="${esc(option)}"${value === option ? ' selected' : ''}>${esc(option)}</option>`).join('')}</select>`;
        } else {
          control = `<input id="${id}" class="mcpw-input" type="text" data-tool-arg="${esc(param.id)}" value="${esc(value)}" placeholder="${esc(param.placeholder || '')}" autocomplete="off">`;
        }
        return `<div class="mcpw-field">${label}${control}${param.help ? `<p class="mcpw-help">${esc(param.help)}</p>` : ''}</div>`;
      }).join('');
    }

    function paint() {
      const tool = currentTool();
      const approval = tool && tool.approval
        ? `<label class="mcpw-check"><input type="checkbox" id="mcp-tool-approval" data-tool-approval${state.approved ? ' checked' : ''}> The student approved this action</label>`
        : '';
      const form = tool ? `
        <div class="mcpw-tool-form">
          <span class="mcpw-kicker">Selected tool</span>
          <h3 class="mcpw-subtitle">${esc(tool.name)}</h3>
          <p>${esc(tool.description)}</p>
          ${paramFields(tool)}
          ${approval}
          <details class="mcpw-details">
            <summary>View input schema</summary>
            <pre class="mcpw-code"><code>${esc(toolSchema(tool))}</code></pre>
          </details>
        </div>
      ` : '<p class="mcpw-note">Choose one tool to inspect its arguments.</p>';
      const feedback = statusHtml('mcp-tool-feedback', state.checked, state.passed, state.message, stage.idle || 'Choose a tool, fill its arguments, then run the call.');
      const result = state.result
        ? `<div class="mcpw-result${state.passed ? '' : ' mcpw-result--muted'}" id="mcp-tool-result"><span class="mcpw-kicker">${state.passed ? 'Simulated result' : 'What the tool returned'}</span><p>${esc(state.result)}</p></div>`
        : '<div id="mcp-tool-result" hidden></div>';

      root.innerHTML = `
        <div class="mcpw-brief">
          <span class="mcpw-kicker">${esc(stage.requestLabel || 'Student request')}</span>
          <p>${esc(stage.task)}</p>
        </div>
        <div class="mcpw-tool-grid" role="group" aria-label="Available tools">${toolChoices()}</div>
        ${form}
        ${feedback}
        ${result}
        <div class="mcpw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-tool-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-tool-action="run">Run tool</button>
        </div>
      `;
    }

    function markEdited() {
      if (!state.checked && !state.passed && !state.message) return;
      state.checked = false;
      state.passed = false;
      state.message = '';
      state.result = '';
      syncGate(stage, index, false);
      const feedback = document.getElementById('mcp-tool-feedback');
      if (feedback) {
        feedback.className = 'mcpw-status';
        feedback.textContent = 'Call changed — run the tool again to check it.';
      }
      const result = document.getElementById('mcp-tool-result');
      if (result) result.hidden = true;
    }

    function handleFieldEvent(event) {
      const argEl = event.target.closest('[data-tool-arg]');
      const approvalEl = event.target.closest('[data-tool-approval]');
      if (!argEl && !approvalEl) return;
      if (argEl) state.args[argEl.getAttribute('data-tool-arg')] = argEl.value;
      if (approvalEl) state.approved = approvalEl.checked;
      markEdited();
      writeState(index, state);
    }

    root.addEventListener('input', handleFieldEvent);
    root.addEventListener('change', handleFieldEvent);

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-tool-action]');
      if (!button) return;
      const action = button.getAttribute('data-tool-action');

      if (action === 'choose') {
        state.selectedTool = button.getAttribute('data-tool-id');
        state.args = {};
        state.approved = false;
        state.checked = false;
        state.passed = false;
        state.message = '';
        state.result = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'reset') {
        state.selectedTool = '';
        state.args = {};
        state.approved = false;
        state.checked = false;
        state.passed = false;
        state.message = '';
        state.result = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'run') {
        const tool = currentTool();
        if (!tool) {
          state.checked = true;
          state.passed = false;
          state.message = 'Choose a tool before running the call.';
          state.result = '';
          writeState(index, state);
          syncGate(stage, index, false);
          paint();
          return;
        }
        const errors = validateToolArgs(tool, state.args);
        if (errors.length) {
          state.checked = true;
          state.passed = false;
          state.message = 'Validation error: ' + errors.join(' ');
          state.result = '';
          writeState(index, state);
          syncGate(stage, index, false);
          paint();
          return;
        }
        if (tool.approval && !state.approved) {
          state.checked = true;
          state.passed = false;
          state.message = 'Approval needed: this tool changes project data. The student must approve the action before it runs.';
          state.result = '';
          writeState(index, state);
          syncGate(stage, index, false);
          paint();
          return;
        }
        const expected = stage.expected || {};
        const correctTool = tool.id === expected.tool;
        const correctArgs = expectedArgsMatch(expected.args, state.args);
        const resultText = formatToolResult(tool.result, state.args);
        state.checked = true;
        state.passed = correctTool && correctArgs;
        state.result = resultText;
        state.message = state.passed
          ? (stage.success || ('Valid call. ' + resultText))
          : (!correctTool
            ? (stage.mismatch || 'That is a real tool, but it is not the best one for this request. Compare the tool descriptions with what the student asked for.')
            : (stage.wrongArgs || 'The call is valid, but its arguments do not match the task. Check the values you sent.'));
        writeState(index, state);
        syncGate(stage, index, state.passed);
        paint();
      }
    });

    paint();
    const tool = currentTool();
    const valid = !!tool && !validateToolArgs(tool, state.args).length && (!tool.approval || state.approved);
    const expected = stage.expected || {};
    const currentPassed = !!(state.checked && tool && tool.id === expected.tool && expectedArgsMatch(expected.args, state.args) && valid);
    syncGate(stage, index, currentPassed);
  }

  // ------------------------------------------------------------------
  // 3. Resource Explorer
  // ------------------------------------------------------------------
  function renderResourceExplorer(stage) {
    return stageShell(stage, '<div class="mcpw" id="mcp-resource-root"></div>');
  }

  function initResourceExplorer(stage) {
    const root = document.getElementById('mcp-resource-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { selectedId: '', checked: false, passed: false, message: '' });
    const state = {
      selectedId: saved.selectedId || '',
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || ''
    };

    function selectedResource() {
      return (stage.resources || []).find(resource => resource.id === state.selectedId) || null;
    }

    function paint() {
      const selected = selectedResource();
      const cards = (stage.resources || []).map(resource => {
        const active = state.selectedId === resource.id;
        return `
          <button type="button" class="mcpw-resource-card${active ? ' mcpw-resource-card--selected' : ''}" data-resource-action="select" data-resource-id="${esc(resource.id)}" aria-pressed="${active ? 'true' : 'false'}">
            <span class="mcpw-kicker">${esc(resource.kind || 'Resource')}</span>
            <span class="mcpw-resource-title">${esc(resource.title)}</span>
            <code class="mcpw-uri">${esc(resource.uri)}</code>
            <span class="mcpw-tool-desc">${esc(resource.description)}</span>
          </button>
        `;
      }).join('');
      let preview = '<p class="mcpw-note">Select a resource from the app’s list to inspect its URI.</p>';
      if (selected) {
        preview = `
          <div class="mcpw-card">
            <span class="mcpw-kicker">App is about to read</span>
            <h3 class="mcpw-subtitle">${esc(selected.title)}</h3>
            <code class="mcpw-uri">${esc(selected.uri)}</code>
            <p class="mcpw-note">The host app chooses this resource. The model does not automatically call a resource like a tool.</p>
          </div>
        `;
      }
      let result = '';
      if (state.checked && selected) {
        result = `
          <div class="mcpw-result${state.passed ? '' : ' mcpw-result--muted'}" id="mcp-resource-result">
            <span class="mcpw-kicker">${state.passed ? 'resources/read result' : 'What this resource returned'}</span>
            <p>${esc(selected.content)}</p>
          </div>
        `;
      }
      const feedback = statusHtml('mcp-resource-feedback', state.checked, state.passed, state.message, stage.idle || 'Pick the resource that answers the question, then read it.');

      root.innerHTML = `
        <div class="mcpw-brief">
          <span class="mcpw-kicker">${esc(stage.briefLabel || 'Question')}</span>
          <p>${esc(stage.task)}</p>
        </div>
        <div class="mcpw-resource-grid" role="group" aria-label="Available resources">${cards}</div>
        ${preview}
        ${feedback}
        ${result}
        <div class="mcpw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-resource-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-resource-action="read">Read resource</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-resource-action]');
      if (!button) return;
      const action = button.getAttribute('data-resource-action');

      if (action === 'select') {
        state.selectedId = button.getAttribute('data-resource-id');
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'reset') {
        state.selectedId = '';
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
        return;
      }

      if (action === 'read') {
        const selected = selectedResource();
        if (!selected) {
          state.checked = true;
          state.passed = false;
          state.message = 'Choose a resource to read first.';
          writeState(index, state);
          syncGate(stage, index, false);
          paint();
          return;
        }
        state.checked = true;
        state.passed = selected.id === stage.expectedResource;
        state.message = state.passed
          ? (stage.success || 'Right resource. The app received the project fact it needed through a read-only resource.')
          : (stage.mismatch || 'That resource opened successfully, but it does not answer the question. Read the descriptions again and look for the most direct source.');
        writeState(index, state);
        syncGate(stage, index, state.passed);
        paint();
      }
    });

    paint();
    syncGate(stage, index, !!(state.checked && state.selectedId === stage.expectedResource));
  }

  // ------------------------------------------------------------------
  // 4. Transport Comparison
  // ------------------------------------------------------------------
  const TRANSPORT_NOTES = [
    { id: 'stdio', label: 'stdio', summary: 'The client starts a local process and talks over standard input and output. No network port, simple local boundary, one process per connection.' },
    { id: 'http', label: 'Streamable HTTP', summary: 'The client sends each request as an HTTP POST to a server endpoint. Works across machines and networks, needs timeouts and real authentication.' }
  ];

  function renderTransportComparison(stage) {
    return stageShell(stage, '<div class="mcpw" id="mcp-transport-root"></div>');
  }

  function initTransportComparison(stage) {
    const root = document.getElementById('mcp-transport-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { choices: {}, checked: false, passed: false, message: '' });
    const state = {
      choices: Object.assign({}, saved.choices || {}),
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || ''
    };

    function evaluate() {
      const unanswered = [];
      const wrong = [];
      (stage.scenarios || []).forEach(scenario => {
        const choice = state.choices[scenario.id] || '';
        if (!choice) unanswered.push(scenario);
        else if (choice !== scenario.correct) wrong.push(scenario);
      });
      return { passed: unanswered.length === 0 && wrong.length === 0, unanswered: unanswered, wrong: wrong };
    }

    function paint() {
      const cards = (stage.scenarios || []).map((scenario, i) => {
        const chosen = state.choices[scenario.id] || '';
        const buttons = TRANSPORT_NOTES.map(option => {
          let cls = 'mcpw-choice';
          if (chosen === option.id) cls += ' mcpw-choice--selected';
          if (state.checked && chosen === option.id) {
            cls += option.id === scenario.correct ? ' mcpw-choice--correct' : ' mcpw-choice--wrong';
          }
          return `<button type="button" class="${cls}" data-transport-action="choose" data-scenario-id="${esc(scenario.id)}" data-transport-id="${esc(option.id)}" aria-pressed="${chosen === option.id ? 'true' : 'false'}">${esc(option.label)}</button>`;
        }).join('');
        return `
          <div class="mcpw-card">
            <span class="mcpw-kicker">Scenario ${i + 1}${scenario.title ? ' · ' + esc(scenario.title) : ''}</span>
            <p class="mcpw-card-text">${esc(scenario.situation)}</p>
            <div class="mcpw-choice-row" role="group" aria-label="Transport for scenario ${i + 1}">${buttons}</div>
            ${state.checked && chosen === scenario.correct ? `<p class="mcpw-note">${esc(scenario.why)}</p>` : ''}
          </div>
        `;
      }).join('');
      const notes = TRANSPORT_NOTES.map(note => `<div class="mcpw-legend-item"><span class="mcpw-legend-name">${esc(note.label)}</span><span>${esc(note.summary)}</span></div>`).join('');
      const feedback = statusHtml('mcp-transport-feedback', state.checked, state.passed, state.message, stage.idle || 'Choose the transport that fits each scenario, then check your choices.');

      root.innerHTML = `
        <div class="mcpw-card-list">${cards}</div>
        <div class="mcpw-legend" aria-label="Transport guide">${notes}</div>
        ${feedback}
        <div class="mcpw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-transport-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-transport-action="check">${esc(stage.checkLabel || 'Check transports')}</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-transport-action]');
      if (!button) return;
      const action = button.getAttribute('data-transport-action');

      if (action === 'choose') {
        state.choices[button.getAttribute('data-scenario-id')] = button.getAttribute('data-transport-id');
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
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
        return;
      }

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        if (result.unanswered.length) {
          state.passed = false;
          state.message = 'Choose a transport for every scenario first.';
        } else if (result.passed) {
          state.message = stage.success || 'Transport choices matched: stdio for local processes, Streamable HTTP for remote network access.';
        } else {
          state.message = 'Not quite — review: ' + wrongList(result.wrong, item => item.title || 'scenario') + '. Think about where the server runs and how the client reaches it.';
        }
        writeState(index, state);
        syncGate(stage, index, state.passed);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 5. MCP Request Inspector
  // ------------------------------------------------------------------
  function renderRequestInspector(stage) {
    return stageShell(stage, '<div class="mcpw" id="mcp-inspector-root"></div>');
  }

  function initRequestInspector(stage) {
    const root = document.getElementById('mcp-inspector-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { choices: {}, checked: false, passed: false, message: '' });
    const state = {
      choices: Object.assign({}, saved.choices || {}),
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || ''
    };

    function evaluate() {
      const unanswered = [];
      const wrong = [];
      (stage.questions || []).forEach(question => {
        const choice = state.choices[question.id] || '';
        const selected = (question.options || []).find(option => option.id === choice);
        if (!selected) unanswered.push(question);
        else if (!selected.correct) wrong.push(question);
      });
      return { passed: unanswered.length === 0 && wrong.length === 0, unanswered: unanswered, wrong: wrong };
    }

    function frameHtml(question, selected) {
      if (!selected) return '<p class="mcpw-note">Choose a frame to inspect its request and response.</p>';
      const requestLabel = selected.requestLabel || 'Request JSON-RPC';
      const responseLabel = selected.responseLabel || 'Response JSON-RPC';
      return `
        <div class="mcpw-inspector-grid">
          <div class="mcpw-frame">
            <span class="mcpw-kicker">${esc(requestLabel)}</span>
            <pre class="mcpw-code"><code>${esc(selected.request || '')}</code></pre>
          </div>
          <div class="mcpw-frame">
            <span class="mcpw-kicker">${esc(responseLabel)}</span>
            <pre class="mcpw-code"><code>${esc(selected.response || '')}</code></pre>
          </div>
        </div>
        ${selected.note ? `<p class="mcpw-note">${esc(selected.note)}</p>` : ''}
      `;
    }

    function paint() {
      const cards = (stage.questions || []).map((question, i) => {
        const choice = state.choices[question.id] || '';
        const selected = (question.options || []).find(option => option.id === choice) || null;
        const buttons = (question.options || []).map(option => {
          let cls = 'mcpw-choice mcpw-choice--method';
          if (choice === option.id) cls += ' mcpw-choice--selected';
          if (state.checked && choice === option.id) {
            cls += option.correct ? ' mcpw-choice--correct' : ' mcpw-choice--wrong';
          }
          return `<button type="button" class="${cls}" data-inspector-action="choose" data-question-id="${esc(question.id)}" data-option-id="${esc(option.id)}" aria-pressed="${choice === option.id ? 'true' : 'false'}">${esc(option.label)}${option.subtitle ? `<span class="mcpw-choice-sub">${esc(option.subtitle)}</span>` : ''}</button>`;
        }).join('');
        return `
          <div class="mcpw-card mcpw-inspector-question">
            <span class="mcpw-kicker">Scenario ${i + 1}</span>
            <p class="mcpw-card-text">${esc(question.situation)}</p>
            <p class="mcpw-question"><strong>${esc(question.question)}</strong></p>
            <div class="mcpw-choice-row" role="group" aria-label="${esc(question.question)}">${buttons}</div>
            ${frameHtml(question, selected)}
          </div>
        `;
      }).join('');
      const feedback = statusHtml('mcp-inspector-feedback', state.checked, state.passed, state.message, stage.idle || 'Select the best message or response for each scenario, then check the exchange.');

      root.innerHTML = `
        ${stage.brief ? `<div class="mcpw-brief"><span class="mcpw-kicker">${esc(stage.briefLabel || 'Inspector task')}</span><p>${esc(stage.brief)}</p></div>` : ''}
        <div class="mcpw-card-list">${cards}</div>
        ${feedback}
        <div class="mcpw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-inspector-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-inspector-action="check">${esc(stage.checkLabel || 'Check exchange')}</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-inspector-action]');
      if (!button) return;
      const action = button.getAttribute('data-inspector-action');

      if (action === 'choose') {
        state.choices[button.getAttribute('data-question-id')] = button.getAttribute('data-option-id');
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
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
        return;
      }

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        if (result.unanswered.length) {
          state.passed = false;
          state.message = 'Answer every scenario before checking the exchange.';
        } else if (result.passed) {
          state.message = stage.success || 'Exchange decoded. The message type, method and parameters match what the app is trying to do.';
        } else {
          state.message = 'Not quite — inspect scenario ' + result.wrong.map((q, i) => ((stage.questions || []).indexOf(q) + 1)).join(', ') + ' again. Read the task and compare the method or response shown.';
        }
        writeState(index, state);
        syncGate(stage, index, state.passed);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 6. Server Builder (setup, basic server, capstone)
  // ------------------------------------------------------------------
  function renderServerBuilder(stage) {
    return stageShell(stage, '<div class="mcpw" id="mcp-builder-root"></div>');
  }

  function initServerBuilder(stage) {
    const root = document.getElementById('mcp-builder-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { choices: {}, checked: false, passed: false, message: '' });
    const state = {
      choices: Object.assign({}, saved.choices || {}),
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || ''
    };

    function evaluate() {
      const unanswered = [];
      const wrong = [];
      (stage.decisions || []).forEach(decision => {
        const choice = state.choices[decision.id] || '';
        const option = (decision.options || []).find(item => item.id === choice);
        if (!option) unanswered.push(decision);
        else if (!option.correct) wrong.push({ decision: decision, option: option });
      });
      return { passed: unanswered.length === 0 && wrong.length === 0, unanswered: unanswered, wrong: wrong };
    }

    function paint() {
      const decisions = (stage.decisions || []).map(decision => {
        const choice = state.choices[decision.id] || '';
        const options = (decision.options || []).map(option => {
          let cls = 'mcpw-choice mcpw-choice--block';
          if (choice === option.id) cls += ' mcpw-choice--selected';
          if (state.checked && choice === option.id) {
            cls += option.correct ? ' mcpw-choice--correct' : ' mcpw-choice--wrong';
          }
          return `<button type="button" class="${cls}" data-builder-action="choose" data-decision-id="${esc(decision.id)}" data-option-id="${esc(option.id)}" aria-pressed="${choice === option.id ? 'true' : 'false'}">${esc(option.label)}</button>`;
        }).join('');
        return `
          <div class="mcpw-card mcpw-decision-card">
            <span class="mcpw-kicker">${esc(decision.topic || 'Design decision')}</span>
            <p class="mcpw-question"><strong>${esc(decision.question)}</strong></p>
            <div class="mcpw-choice-list" role="group" aria-label="${esc(decision.question)}">${options}</div>
          </div>
        `;
      }).join('');
      const feedback = statusHtml('mcp-builder-feedback', state.checked, state.passed, state.message, stage.idle || 'Choose one option for every decision, then check the build.');
      const requirements = Array.isArray(stage.requirements) && stage.requirements.length
        ? `<ul class="mcpw-requirements">${stage.requirements.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`
        : '';
      let result = '';
      if (state.checked && state.passed) {
        const rows = (stage.decisions || []).map(decision => {
          const option = (decision.options || []).find(item => item.id === state.choices[decision.id]);
          return `<li><strong>${esc(decision.topic || decision.id)}:</strong> ${esc(option ? option.label : '')}</li>`;
        }).join('');
        result = `
          <div class="mcpw-result" id="mcp-builder-result">
            <span class="mcpw-kicker">${esc(stage.resultTitle || 'Validated configuration')}</span>
            <h3 class="mcpw-subtitle">${esc(stage.resultHeading || 'Your build')}</h3>
            <ul class="mcpw-result-list">${rows}</ul>
            ${stage.code ? `<pre class="mcpw-code mcpw-code--wide"><code>${esc(stage.code)}</code></pre>` : ''}
          </div>
        `;
      }

      root.innerHTML = `
        <div class="mcpw-brief">
          <span class="mcpw-kicker">${esc(stage.briefLabel || 'Build brief')}</span>
          <p>${esc(stage.scenario || '')}</p>
          ${requirements}
        </div>
        <div class="mcpw-card-list">${decisions}</div>
        ${feedback}
        ${result}
        <div class="mcpw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-builder-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-builder-action="check">${esc(stage.checkLabel || 'Check build')}</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-builder-action]');
      if (!button) return;
      const action = button.getAttribute('data-builder-action');

      if (action === 'choose') {
        state.choices[button.getAttribute('data-decision-id')] = button.getAttribute('data-option-id');
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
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
        return;
      }

      if (action === 'check') {
        const result = evaluate();
        state.checked = true;
        state.passed = result.passed;
        if (result.unanswered.length) {
          state.passed = false;
          state.message = 'Make a choice for every decision before checking the build.';
        } else if (result.passed) {
          state.message = stage.success || 'Build checked. Every choice matches the requirements.';
        } else {
          state.message = 'Not quite — revisit: ' + result.wrong.map(item => (item.decision.topic || item.decision.id)).join(', ') + '.';
        }
        writeState(index, state);
        syncGate(stage, index, state.passed);
        paint();
      }
    });

    paint();
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // 7. Troubleshooting Lab
  // ------------------------------------------------------------------
  function renderTroubleshooting(stage) {
    return stageShell(stage, '<div class="mcpw" id="mcp-trouble-root"></div>');
  }

  function initTroubleshooting(stage) {
    const root = document.getElementById('mcp-trouble-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { choices: {}, checked: false, passed: false, message: '' });
    const state = {
      choices: JSON.parse(JSON.stringify(saved.choices || {})),
      checked: !!saved.checked,
      passed: !!saved.passed,
      message: saved.message || ''
    };
    (stage.cases || []).forEach(item => {
      if (!state.choices[item.id]) state.choices[item.id] = { cause: '', fix: '' };
    });

    function isCorrect(item, choice) {
      if (!choice) return false;
      const cause = (item.causes || []).find(option => option.id === choice.cause);
      const fix = (item.fixes || []).find(option => option.id === choice.fix);
      return !!(cause && cause.correct && fix && fix.correct);
    }

    function evaluate() {
      const unanswered = [];
      const wrong = [];
      (stage.cases || []).forEach(item => {
        const choice = state.choices[item.id] || {};
        if (!choice.cause || !choice.fix) unanswered.push(item);
        else if (!isCorrect(item, choice)) wrong.push(item);
      });
      return { passed: unanswered.length === 0 && wrong.length === 0, unanswered: unanswered, wrong: wrong };
    }

    function optionButtons(item, kind, label) {
      const choice = state.choices[item.id] || {};
      const selectedId = kind === 'cause' ? choice.cause : choice.fix;
      const options = kind === 'cause' ? (item.causes || []) : (item.fixes || []);
      return options.map(option => {
        let cls = 'mcpw-choice mcpw-choice--block';
        if (selectedId === option.id) cls += ' mcpw-choice--selected';
        if (state.checked && selectedId === option.id) {
          cls += option.correct ? ' mcpw-choice--correct' : ' mcpw-choice--wrong';
        }
        return `<button type="button" class="${cls}" data-trouble-action="choose-${kind}" data-case-id="${esc(item.id)}" data-option-id="${esc(option.id)}" aria-pressed="${selectedId === option.id ? 'true' : 'false'}">${esc(option.label)}</button>`;
      }).join('');
    }

    function paint() {
      const cases = (stage.cases || []).map((item, i) => {
        const choice = state.choices[item.id] || {};
        const solved = state.checked && isCorrect(item, choice);
        return `
          <div class="mcpw-card mcpw-trouble-case${solved ? ' mcpw-trouble-case--solved' : ''}">
            <span class="mcpw-kicker">Case ${i + 1}</span>
            <h3 class="mcpw-subtitle">${esc(item.title)}</h3>
            <p class="mcpw-card-text">${esc(item.symptom)}</p>
            ${item.log ? `<pre class="mcpw-log"><code>${esc(item.log)}</code></pre>` : ''}
            <p class="mcpw-question"><strong>1. What is the likely cause?</strong></p>
            <div class="mcpw-choice-list" role="group" aria-label="Cause for ${esc(item.title)}">${optionButtons(item, 'cause')}</div>
            <p class="mcpw-question"><strong>2. What is the best next step?</strong></p>
            <div class="mcpw-choice-list" role="group" aria-label="Fix for ${esc(item.title)}">${optionButtons(item, 'fix')}</div>
            ${solved ? `<p class="mcpw-resolved"><strong>Resolved:</strong> ${esc(item.resolved || 'Both the cause and the fix are correct.')}</p>` : ''}
          </div>
        `;
      }).join('');
      const feedback = statusHtml('mcp-trouble-feedback', state.checked, state.passed, state.message, stage.idle || 'Diagnose each case by choosing a cause and a next step, then run the diagnosis.');

      root.innerHTML = `
        ${stage.brief ? `<div class="mcpw-brief"><span class="mcpw-kicker">${esc(stage.briefLabel || 'Debug brief')}</span><p>${esc(stage.brief)}</p></div>` : ''}
        <div class="mcpw-card-list">${cases}</div>
        ${feedback}
        <div class="mcpw-actions">
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" data-trouble-action="reset">Reset</button>
          <button type="button" class="lumora-btn lumora-btn--primary lumora-btn--small" data-trouble-action="check">${esc(stage.checkLabel || 'Run diagnosis')}</button>
        </div>
      `;
    }

    root.addEventListener('click', function (event) {
      const button = event.target.closest('[data-trouble-action]');
      if (!button) return;
      const action = button.getAttribute('data-trouble-action');
      if (action === 'reset') {
        state.choices = {};
        (stage.cases || []).forEach(item => { state.choices[item.id] = { cause: '', fix: '' }; });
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
        if (result.unanswered.length) {
          state.passed = false;
          state.message = 'Choose both a cause and a fix for every case before running the diagnosis.';
        } else if (result.passed) {
          state.message = stage.success || 'All cases diagnosed. You connected each symptom to its cause and safest fix.';
        } else {
          state.message = 'Not quite — look again at: ' + wrongList(result.wrong, item => item.title) + '.';
        }
        writeState(index, state);
        syncGate(stage, index, state.passed);
        paint();
        return;
      }
      if (action === 'choose-cause' || action === 'choose-fix') {
        const caseId = button.getAttribute('data-case-id');
        const kind = action === 'choose-cause' ? 'cause' : 'fix';
        if (!state.choices[caseId]) state.choices[caseId] = { cause: '', fix: '' };
        state.choices[caseId][kind] = button.getAttribute('data-option-id');
        state.checked = false;
        state.passed = false;
        state.message = '';
        writeState(index, state);
        syncGate(stage, index, false);
        paint();
      }
    });

    paint();
    // A saved pass is valid only when the selected cause and fix still evaluate correctly.
    const result = evaluate();
    syncGate(stage, index, !!(state.checked && result.passed));
  }

  // ------------------------------------------------------------------
  // Case Study (instructional reveal card)
  // ------------------------------------------------------------------
  function renderCaseStudy(stage) {
    return stageShell(stage, '<div class="mcpw" id="case-root"></div>');
  }

  function initCaseStudy(stage) {
    const root = document.getElementById('case-root');
    if (!root) return;
    const index = engine.currentStageIndex;
    const saved = readState(index, { revealed: false });
    const state = { revealed: !!saved.revealed };

    function paint() {
      const contextItems = Array.isArray(stage.context) && stage.context.length
        ? `<dl class="mcpw-case-context">${stage.context.map(item => `<div><dt>${esc(item.label)}</dt><dd>${esc(item.value)}</dd></div>`).join('')}</dl>`
        : '';
      const reveal = stage.reveal || {};
      root.innerHTML = `
        <div class="mcpw-case-card">
          <span class="mcpw-kicker">${esc(stage.eyebrow || 'Case study')}</span>
          <h3 class="mcpw-case-title">${esc(stage.scenarioTitle || 'What happened here?')}</h3>
          <p>${esc(stage.situation || '')}</p>
          ${contextItems}
          ${stage.prompt ? `<div class="mcpw-case-prompt"><span class="mcpw-kicker">${esc(stage.promptLabel || 'What the user sent')}</span><p>“${esc(stage.prompt)}”</p></div>` : ''}
          ${stage.question ? `<p class="mcpw-case-question"><strong>Think first:</strong> ${esc(stage.question)}</p>` : ''}
          <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" id="case-reveal-toggle" data-case-action="toggle" aria-expanded="${state.revealed ? 'true' : 'false'}" aria-controls="case-reveal">${state.revealed ? 'Hide debrief' : esc(stage.revealLabel || 'Reveal debrief')}</button>
          <div class="mcpw-case-reveal" id="case-reveal" ${state.revealed ? '' : 'hidden'}>
            ${reveal.whatHappened ? `<div><h4>What happened</h4><p>${esc(reveal.whatHappened)}</p></div>` : ''}
            ${reveal.insight ? `<div><h4>MCP insight</h4><p>${esc(reveal.insight)}</p></div>` : ''}
            ${reveal.practice ? `<div><h4>Your move</h4><p>${esc(reveal.practice)}</p></div>` : ''}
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
  // Register MCP stage types
  // ------------------------------------------------------------------
  window.LUMORA.registerStageType('mcp-architecture', { render: renderArchitecture, init: initArchitecture });
  window.LUMORA.registerStageType('mcp-tool-call', { render: renderToolCall, init: initToolCall });
  window.LUMORA.registerStageType('mcp-resource-explorer', { render: renderResourceExplorer, init: initResourceExplorer });
  window.LUMORA.registerStageType('mcp-transport-comparison', { render: renderTransportComparison, init: initTransportComparison });
  window.LUMORA.registerStageType('mcp-request-inspector', { render: renderRequestInspector, init: initRequestInspector });
  window.LUMORA.registerStageType('mcp-server-builder', { render: renderServerBuilder, init: initServerBuilder });
  window.LUMORA.registerStageType('mcp-troubleshooting', { render: renderTroubleshooting, init: initTroubleshooting });
  window.LUMORA.registerStageType('case-study', { render: renderCaseStudy, init: initCaseStudy });
})();
