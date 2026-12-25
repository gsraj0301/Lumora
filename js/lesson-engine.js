/* ==========================================================================
   LUMORA — Lesson Engine
   Core interactive learning platform logic.
   Handles stage rendering, navigation, progress tracking, localStorage.
   ========================================================================== */

// ------------------------------------------------------------------
// Configuration: Detect current course and lesson from URL
// ------------------------------------------------------------------
const LUMORA = (function () {
  'use strict';

  // Parse path to determine course and lesson
  const path = window.location.pathname;
  const pathParts = path.split('/').filter(Boolean);
  const coursesIndex = pathParts.indexOf('courses');
  const detectedCourse = coursesIndex !== -1 ? pathParts[coursesIndex + 1] : null;

  const config = {
    courseSlug: detectedCourse || 'prompt-engineering', // e.g., "prompt-engineering"
    lessonId: null, // Set when lesson page loads
    storageKey: 'lumora_progress',
    defaultCourse: 'prompt-engineering'
  };

  // ------------------------------------------------------------------
  // Progress Storage (localStorage)
  // ------------------------------------------------------------------
  const storage = {
    get: function () {
      try {
        const raw = localStorage.getItem(config.storageKey);
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    },
    set: function (data) {
      try {
        localStorage.setItem(config.storageKey, JSON.stringify(data));
      } catch (e) {
        // localStorage unavailable (private mode, etc.) — silently ignore
      }
    },
    getLessonProgress: function (courseSlug, lessonId) {
      const data = storage.get();
      const course = data[courseSlug];
      if (!course) return null;
      return course.lessons ? course.lessons[lessonId] : null;
    },
    saveLessonProgress: function (courseSlug, lessonId, progress) {
      const data = storage.get();
      if (!data[courseSlug]) data[courseSlug] = { lessons: {} };
      if (!data[courseSlug].lessons) data[courseSlug].lessons = {};
      data[courseSlug].lessons[lessonId] = progress;
      storage.set(data);
    },
    getCourseProgress: function (courseSlug, totalLessons) {
      const data = storage.get();
      const course = data[courseSlug];
      const savedIds = course && course.lessons ? Object.keys(course.lessons) : [];
      const completed = savedIds.filter(id => course.lessons[id] && course.lessons[id].completed).length;
      const total = (typeof totalLessons === 'number' && totalLessons > 0) ? totalLessons : savedIds.length;
      return { completed, total, percent: total > 0 ? Math.round((completed / total) * 100) : 0 };
    },
    markLessonComplete: function (courseSlug, lessonId, score) {
      const data = storage.get();
      if (!data[courseSlug]) data[courseSlug] = { lessons: {} };
      if (!data[courseSlug].lessons) data[courseSlug].lessons = {};
      data[courseSlug].lessons[lessonId] = {
        completed: true,
        completedAt: new Date().toISOString(),
        score: score || 0,
        currentStage: 0,
        lastAccessed: new Date().toISOString()
      };
      storage.set(data);
    },
    updateLessonStage: function (courseSlug, lessonId, stageIndex) {
      const data = storage.get();
      if (!data[courseSlug]) data[courseSlug] = { lessons: {} };
      if (!data[courseSlug].lessons) data[courseSlug].lessons = {};
      if (!data[courseSlug].lessons[lessonId]) {
        data[courseSlug].lessons[lessonId] = { completed: false, currentStage: 0, lastAccessed: new Date().toISOString() };
      }
      data[courseSlug].lessons[lessonId].currentStage = stageIndex;
      data[courseSlug].lessons[lessonId].lastAccessed = new Date().toISOString();
      storage.set(data);
    },
    saveLessonState: function (courseSlug, lessonId, patch) {
      const data = storage.get();
      if (!data[courseSlug]) data[courseSlug] = { lessons: {} };
      if (!data[courseSlug].lessons) data[courseSlug].lessons = {};
      const existing = data[courseSlug].lessons[lessonId] || {
        completed: false,
        currentStage: 0,
        lastAccessed: new Date().toISOString()
      };
      Object.assign(existing, patch || {});
      existing.lastAccessed = new Date().toISOString();
      data[courseSlug].lessons[lessonId] = existing;
      storage.set(data);
    }
  };

  // ------------------------------------------------------------------
  // Lesson Engine
  // ------------------------------------------------------------------
  const engine = {
    currentLessonData: null,
    currentStageIndex: 0,
    courseSlug: config.courseSlug,
    lessonId: null,
    challengeState: { lessonId: null, passed: false, checked: false, answer: '', message: '' },
    stageStates: {},
    gateStates: {},
    customStageTypes: {},

    init: function (lessonId, lessonData) {
      // Prefer the course defined in lesson data over URL parsing
      if (window.LUMORA_LESSONS && LUMORA_LESSONS.course && LUMORA_LESSONS.course.id) {
        this.courseSlug = LUMORA_LESSONS.course.id;
      }
      this.lessonId = lessonId;
      this.currentLessonData = lessonData;
      this.challengeState = { lessonId: lessonId, passed: false, checked: false, answer: '', message: '' };

      const stages = (lessonData && lessonData.stages) ? lessonData.stages : [];
      const saved = storage.getLessonProgress(this.courseSlug, lessonId);
      this.stageStates = (saved && saved.stageStates) ? saved.stageStates : {};
      this.gateStates = (saved && saved.gateStates) ? saved.gateStates : {};
      let startIndex = saved ? saved.currentStage : 0;
      if (!startIndex || startIndex < 0 || startIndex >= stages.length || (saved && saved.completed)) {
        startIndex = 0;
      }
      this.currentStageIndex = startIndex;
      this.render();
    },

    getChallengeStageInfo: function () {
      const stages = (this.currentLessonData && this.currentLessonData.stages) ? this.currentLessonData.stages : [];
      const index = stages.findIndex(stage => stage && stage.type === 'challenge');
      return {
        exists: index !== -1,
        index: index,
        stage: index !== -1 ? stages[index] : null
      };
    },

    isChallengePassed: function () {
      return !!(this.challengeState &&
        this.challengeState.lessonId === this.lessonId &&
        this.challengeState.passed);
    },

    registerStageType: function (type, definition) {
      if (!type || !definition) return;
      this.customStageTypes[type] = definition;
    },

    getStageState: function (index) {
      return this.stageStates[index];
    },

    setStageState: function (index, state) {
      this.stageStates[index] = state;
      this.persistStageState();
    },

    updateStageState: function (index, patch) {
      this.stageStates[index] = Object.assign({}, this.stageStates[index] || {}, patch || {});
      this.persistStageState();
      return this.stageStates[index];
    },

    persistStageState: function () {
      if (!this.lessonId) return;
      storage.saveLessonState(this.courseSlug, this.lessonId, {
        currentStage: this.currentStageIndex,
        stageStates: this.stageStates,
        gateStates: this.gateStates
      });
    },

    isStageGated: function (stage) {
      if (!stage) return false;
      if (stage.type === 'challenge') return stage.gate !== false;
      return stage.gate === true;
    },

    isStageGatePassed: function (index) {
      const stages = (this.currentLessonData && this.currentLessonData.stages) ? this.currentLessonData.stages : [];
      const stage = stages[index];
      if (!this.isStageGated(stage)) return true;
      if (stage.type === 'challenge') return this.isChallengePassed();
      return !!(this.gateStates && this.gateStates[index]);
    },

    setStageGate: function (index, passed) {
      const stages = (this.currentLessonData && this.currentLessonData.stages) ? this.currentLessonData.stages : [];
      if (!stages[index]) return;
      if (passed) {
        this.gateStates[index] = true;
      } else {
        delete this.gateStates[index];
      }
      this.persistStageState();
      this.updateNextButtonState();
      return !!passed;
    },

    getPendingGate: function () {
      const stages = (this.currentLessonData && this.currentLessonData.stages) ? this.currentLessonData.stages : [];
      for (let i = 0; i < stages.length; i++) {
        const stage = stages[i];
        if (this.isStageGated(stage) && !this.isStageGatePassed(i)) {
          return { index: i, stage: stage, isChallenge: stage.type === 'challenge' };
        }
      }
      return null;
    },

    guardPendingGates: function () {
      const pending = this.getPendingGate();
      if (!pending) return false;
      if (pending.isChallenge) {
        window.alert('Check your challenge answer correctly before completing this lesson.');
      } else {
        window.alert(pending.stage.gateMessage || 'Complete the required activity before finishing this lesson.');
      }
      this.updateNextButtonState();
      return true;
    },

    getGateLockMessage: function (stage) {
      if (!stage) return '';
      if (stage.type === 'challenge') return 'Check your answer correctly before continuing';
      return stage.lockMessage || stage.gateMessage || 'Complete this activity before continuing';
    },

    escapeHtml: function (value) {
      return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    normalizeChallengeText: function (value) {
      return String(value || '')
        .toLowerCase()
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/\s+/g, ' ')
        .trim();
    },

    normalizeForComparison: function (value) {
      return this.normalizeChallengeText(value)
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    },

    isCriterionMatched: function (criterion, normalizedAnswer, rawLower) {
      if (!criterion) return false;
      let hasMatcher = false;

      if (Array.isArray(criterion.any) && criterion.any.length > 0) {
        hasMatcher = true;
        if (!criterion.any.some(phrase => normalizedAnswer.includes(this.normalizeChallengeText(phrase)))) {
          return false;
        }
      }

      if (Array.isArray(criterion.all) && criterion.all.length > 0) {
        hasMatcher = true;
        if (!criterion.all.every(phrase => normalizedAnswer.includes(this.normalizeChallengeText(phrase)))) {
          return false;
        }
      }

      if (Array.isArray(criterion.regex) && criterion.regex.length > 0) {
        hasMatcher = true;
        let matches = 0;
        criterion.regex.forEach(pattern => {
          try {
            const found = rawLower.match(new RegExp(pattern, 'gi'));
            if (found) matches += found.length;
          } catch (e) {
            // Ignore invalid patterns in lesson data.
          }
        });
        const requiredMatches = typeof criterion.regexMin === 'number' ? criterion.regexMin : 1;
        if (matches < requiredMatches) return false;
      }

      if (Array.isArray(criterion.allRegex) && criterion.allRegex.length > 0) {
        hasMatcher = true;
        const allMatch = criterion.allRegex.every(pattern => {
          try {
            return new RegExp(pattern, 'i').test(rawLower);
          } catch (e) {
            return false;
          }
        });
        if (!allMatch) return false;
      }

      if (typeof criterion.minExamples === 'number') {
        hasMatcher = true;
        const quoteCount = (rawLower.match(/["“][^"”]{4,}["”]|'[^']{4,}'/g) || []).length;
        const exampleMarkerCount = (rawLower.match(/\bexamples?\b|\be\.g\.\b|\bfor instance\b/g) || []).length;
        const arrowCount = (rawLower.match(/->|→/g) || []).length;
        const labelLineCount = (rawLower.match(/(?:^|\n)\s*(?:positive|negative|neutral)\s*:/g) || []).length;
        const exampleUnits = Math.max(quoteCount, exampleMarkerCount, arrowCount, labelLineCount);
        if (exampleUnits < criterion.minExamples) return false;
      }

      return hasMatcher;
    },

    validateChallengeAnswer: function (stage, rawAnswer) {
      const raw = typeof rawAnswer === 'string' ? rawAnswer.trim() : '';
      if (!raw) {
        return {
          passed: false,
          status: 'empty',
          missing: [],
          message: 'Please write your answer before checking.'
        };
      }

      const normalized = this.normalizeChallengeText(raw);
      const rawLower = String(raw).toLowerCase()
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"');
      const words = raw.split(/\s+/).filter(Boolean).length;

      if (stage && stage.weakPrompt &&
          this.normalizeForComparison(raw) === this.normalizeForComparison(stage.weakPrompt)) {
        return {
          passed: false,
          status: 'copied',
          missing: [],
          message: 'Wrong — rewrite the weak prompt in your own words instead of copying it.'
        };
      }

      const rubric = stage && stage.answerCheck;
      const criteria = rubric && Array.isArray(rubric.criteria) ? rubric.criteria : [];

      if (criteria.length === 0) {
        const fallbackPassed = raw.length >= 15;
        return {
          passed: fallbackPassed,
          status: fallbackPassed ? 'correct' : 'wrong',
          missing: [],
          message: fallbackPassed
            ? 'Correct! Your challenge answer passed the check and has been recorded. You can now continue to the next stage.'
            : 'Wrong — add a little more detail and try again.'
        };
      }

      const minWords = typeof rubric.minWords === 'number' ? rubric.minWords : 1;
      const minCriteria = typeof rubric.minCriteria === 'number' ? rubric.minCriteria : criteria.length;
      const evaluated = criteria.map(criterion => ({
        criterion: criterion,
        matched: this.isCriterionMatched(criterion, normalized, rawLower)
      }));
      const matchedCount = evaluated.filter(item => item.matched).length;
      const missing = evaluated.filter(item => !item.matched).map(item => item.criterion.label || 'Criterion');
      const requiredMissing = evaluated
        .filter(item => !item.matched && item.criterion.required)
        .map(item => item.criterion.label || 'Criterion');

      if (words < minWords) {
        return {
          passed: false,
          status: 'wrong',
          missing: missing,
          message: 'Wrong — add more detail and try again (at least ' + minWords + ' words).'
        };
      }

      if (requiredMissing.length > 0 || matchedCount < minCriteria) {
        const labelsToReport = requiredMissing.length > 0 ? requiredMissing : missing;
        const missingText = labelsToReport.length > 0
          ? 'include: ' + labelsToReport.join(', ')
          : 'cover more of the prompt components';
        return {
          passed: false,
          status: 'wrong',
          missing: missing,
          message: 'Wrong — ' + missingText + '. Check the hint and try again.'
        };
      }

      return {
        passed: true,
        status: 'correct',
        missing: [],
        message: 'Correct! Your challenge answer passed the check and has been recorded. You can now continue to the next stage.'
      };
    },

    updateNextButtonState: function () {
      const stages = (this.currentLessonData && this.currentLessonData.stages) ? this.currentLessonData.stages : [];
      const stage = stages[this.currentStageIndex];
      const btnNext = document.getElementById('btn-next');
      if (!stage || !btnNext) return;
      if (stage.type === 'complete') {
        btnNext.disabled = true;
        btnNext.removeAttribute('title');
        return;
      }

      const locked = this.isStageGated(stage) && !this.isStageGatePassed(this.currentStageIndex);
      btnNext.disabled = locked;
      if (locked) {
        btnNext.title = this.getGateLockMessage(stage);
      } else {
        btnNext.removeAttribute('title');
      }
    },

    updateChallengeNextButton: function () {
      this.updateNextButtonState();
    },

    // Navigate to a specific stage index
    goToStage: function (index) {
      const stages = (this.currentLessonData && this.currentLessonData.stages) ? this.currentLessonData.stages : [];
      if (stages.length === 0) return;
      if (index < 0) index = 0;
      if (index >= stages.length) index = stages.length - 1;
      const targetStage = stages[index];

      // Entering the completion stage marks the lesson complete only when all gates pass
      if (targetStage && targetStage.type === 'complete') {
        if (this.guardPendingGates()) return;
        this.currentStageIndex = index;
        this.completeLesson(100);
        return;
      }

      this.currentStageIndex = index;
      storage.updateLessonStage(this.courseSlug, this.lessonId, index);
      this.render();
    },

    nextStage: function () {
      this.goToStage(this.currentStageIndex + 1);
    },

    prevStage: function () {
      this.goToStage(this.currentStageIndex - 1);
    },

    // Mark current lesson complete
    completeLesson: function (score) {
      if (this.guardPendingGates()) return;
      storage.markLessonComplete(this.courseSlug, this.lessonId, score);
      this.render();
    },

    // Render the current stage
    render: function () {
      const stages = (this.currentLessonData && this.currentLessonData.stages) ? this.currentLessonData.stages : [];
      const stage = stages[this.currentStageIndex];
      const contentEl = document.getElementById('lesson-stage-content');
      if (!stage) {
        if (contentEl) {
          contentEl.innerHTML = `
            <div class="lumora-empty-state">
              <h2>Lesson Content Unavailable</h2>
              <p>This lesson has no stages yet.</p>
              <a href="dashboard.html" class="lumora-btn lumora-btn--primary">Return to Dashboard</a>
            </div>
          `;
        }
        return;
      }

      const isLast = this.currentStageIndex === stages.length - 1;
      const isFirst = this.currentStageIndex === 0;
      const isCompleteStage = stage.type === 'complete';

      // Render stage content based on type
      const stageHtml = this.renderStageContent(stage);

      // Build the full workspace layout
      if (contentEl) contentEl.innerHTML = stageHtml;

      // Update progress header
      const progressFill = document.getElementById('lesson-progress-fill');
      if (progressFill) {
        progressFill.style.width = ((this.currentStageIndex + 1) / stages.length) * 100 + '%';
      }
      const progressText = document.getElementById('lesson-progress-text');
      if (progressText) {
        progressText.textContent = isCompleteStage
          ? 'Lesson Complete'
          : 'Stage ' + (this.currentStageIndex + 1) + ' of ' + stages.length;
      }

      // Update back/next buttons
      const btnBack = document.getElementById('btn-back');
      const btnNext = document.getElementById('btn-next');

      if (btnBack) btnBack.disabled = isFirst;
      if (btnNext) {
        const gateLocked = this.isStageGated(stage) && !this.isStageGatePassed(this.currentStageIndex);
        btnNext.disabled = isCompleteStage || gateLocked;
        if (isCompleteStage) {
          btnNext.textContent = 'Lesson Completed';
        } else if (isLast) {
          btnNext.textContent = 'Complete Lesson';
        } else {
          btnNext.textContent = 'Next Stage';
        }
        if (gateLocked) {
          btnNext.title = this.getGateLockMessage(stage);
        } else {
          btnNext.removeAttribute('title');
        }
      }

      // Update lesson list active state in sidebar
      this.updateSidebar();

      // Initialize stage-specific interactivity after render
      this.initStageInteractivity(stage);
    },

    renderStageContent: function (stage) {
      const customType = this.customStageTypes[stage.type];
      if (customType) {
        return typeof customType.render === 'function'
          ? customType.render.call(this, stage, this)
          : '<div class="lumora-empty-state"><p>Stage content not available.</p></div>';
      }

      switch (stage.type) {
        case 'discover': return this.renderDiscover(stage);
        case 'understand': return this.renderUnderstand(stage);
        case 'explore': return this.renderExplore(stage);
        case 'learn': return this.renderLearn(stage);
        case 'experiment': return this.renderExperiment(stage);
        case 'challenge': return this.renderChallenge(stage);
        case 'complete': return this.renderComplete(stage);
        default: return '<div class="lumora-empty-state"><p>Stage content not available.</p></div>';
      }
    },

    // ----- Stage Renderers -----

    renderDiscover: function (s) {
      return `
        <div class="lumora-stage lumora-stage--discover">
          <div class="lumora-stage-badge">${s.badge || 'Stage 1 — Discover'}</div>
          <h2 class="lumora-stage-title">${s.heading || s.title}</h2>
          <div class="lumora-stage-grid">
            <div class="lumora-discover-problem">
              <h3>The Problem</h3>
              <p>${s.problem}</p>
            </div>
            <div class="lumora-discover-example">
              <h3>Example</h3>
              <div class="lumora-visual-example">${s.exampleHtml || ''}</div>
            </div>
          </div>
          <div class="lumora-objective">
            <strong>Learning Objective:</strong> ${s.objective}
          </div>
        </div>
      `;
    },

    renderUnderstand: function (s) {
      let paragraphsHtml = (s.paragraphs || []).map(p => `<p>${p}</p>`).join('');
      let diagramsHtml = s.diagrams ? s.diagrams.map(d => `
        <div class="lumora-diagram">
          ${d.html || ''}
          ${d.caption ? `<p class="lumora-diagram-caption">${d.caption}</p>` : ''}
        </div>
      `).join('') : '';
      let expandableHtml = s.expandable ? s.expandable.map(item => `
        <div class="lumora-expandable">
          <button class="lumora-expandable-trigger" type="button" aria-expanded="false">
            ${item.title}
            <span class="lumora-expandable-icon">+</span>
          </button>
          <div class="lumora-expandable-content" hidden>
            <p>${item.content}</p>
          </div>
        </div>
      `).join('') : '';

      return `
        <div class="lumora-stage lumora-stage--understand">
          <div class="lumora-stage-badge">${s.badge || 'Stage 2 — Understand'}</div>
          <h2 class="lumora-stage-title">${s.heading || s.title}</h2>
          <div class="lumora-understand-content">
            ${paragraphsHtml}
            ${diagramsHtml}
            ${expandableHtml}
          </div>
        </div>
      `;
    },

    renderExplore: function (s) {
      let comparisonsHtml = s.comparisons ? s.comparisons.map((comp, idx) => `
        <div class="lumora-explore-card">
          <div class="lumora-explore-header">
            <span class="lumora-explore-label lumora-explore-label--weak">Weak</span>
            <span class="lumora-explore-arrow">→</span>
            <span class="lumora-explore-label lumora-explore-label--strong">Structured</span>
          </div>
          <div class="lumora-explore-pair">
            <div class="lumora-explore-side lumora-explore-side--weak">
              <p class="lumora-prompt-text">"${comp.weak}"</p>
            </div>
            <div class="lumora-explore-side lumora-explore-side--strong">
              <p class="lumora-prompt-text">"${comp.strong}"</p>
            </div>
          </div>
          <p class="lumora-explore-note">${comp.note}</p>
        </div>
      `).join('') : '';

      return `
        <div class="lumora-stage lumora-stage--explore">
          <div class="lumora-stage-badge">${s.badge || 'Stage 3 — Explore'}</div>
          <h2 class="lumora-stage-title">${s.heading || s.title}</h2>
          <p class="lumora-stage-intro">${s.intro}</p>
          <div class="lumora-explore-grid">
            ${comparisonsHtml}
          </div>
        </div>
      `;
    },

    renderLearn: function (s) {
      let tabsHtml = '';
      let panelsHtml = '';

      if (s.tabs && s.tabs.length > 0) {
        tabsHtml = `<div class="lumora-tabs" role="tablist">`;
        panelsHtml = `<div class="lumora-tab-panels">`;
        s.tabs.forEach((tab, idx) => {
          const active = idx === 0 ? 'lumora-tab--active' : '';
          const panelActive = idx === 0 ? 'lumora-tab-panel--active' : '';
          tabsHtml += `<button class="lumora-tab ${active}" type="button" role="tab" id="tab-${idx}" aria-controls="tab-panel-${idx}" aria-selected="${idx === 0}" data-tab="${idx}">${tab.title}</button>`;
          panelsHtml += `<div class="lumora-tab-panel ${panelActive}" role="tabpanel" id="tab-panel-${idx}" aria-labelledby="tab-${idx}">${tab.content}</div>`;
        });
        tabsHtml += `</div>`;
        panelsHtml += `</div>`;
      }

      return `
        <div class="lumora-stage lumora-stage--learn">
          <div class="lumora-stage-badge">${s.badge || 'Stage 4 — Learn'}</div>
          <h2 class="lumora-stage-title">${s.heading || s.title}</h2>
          ${tabsHtml}
          ${panelsHtml}
        </div>
      `;
    },

    renderExperiment: function (s) {
      const fields = s.fields && s.fields.length > 0 ? s.fields : ['role', 'task', 'context', 'constraints', 'output'];
      let fieldsHtml = fields.map(field => {
        const label = s.fieldLabels ? (s.fieldLabels[field] || field) : field.charAt(0).toUpperCase() + field.slice(1);
        const placeholder = s.fieldPlaceholders ? (s.fieldPlaceholders[field] || '') : '';
        return `
        <div class="lumora-builder-field">
          <label for="builder-${field}">${label}</label>
          <textarea id="builder-${field}" class="lumora-builder-input" data-label="${label}" placeholder="${placeholder}" rows="3"></textarea>
        </div>
      `;
      }).join('');

      return `
        <div class="lumora-stage lumora-stage--experiment">
          <div class="lumora-stage-badge">${s.badge || 'Stage 5 — Experiment'}</div>
          <h2 class="lumora-stage-title">${s.heading || s.title}</h2>
          <p class="lumora-stage-intro">${s.intro}</p>
          <form class="lumora-prompt-builder" id="prompt-builder-form" novalidate>
            ${fieldsHtml}
          </form>
          <div class="lumora-builder-actions">
            <button type="button" class="lumora-btn lumora-btn--outline" id="btn-reset-prompt">Reset</button>
            <button type="button" class="lumora-btn lumora-btn--primary" id="btn-copy-prompt">Copy Prompt</button>
          </div>
          <div class="lumora-builder-output">
            <h3>Generated Prompt</h3>
            <div class="lumora-builder-preview" id="builder-preview">Fill in the fields above to build your prompt.</div>
          </div>
          ${s.exampleResponse ? `
          <div class="lumora-example-response">
            <p><strong>Example AI Response (illustrative):</strong></p>
            <p>${s.exampleResponse}</p>
            <p class="lumora-example-note">This is an illustrative example, not a real AI-generated response.</p>
          </div>
          ` : ''}
        </div>
      `;
    },

    renderChallenge: function (s) {
      const state = (this.challengeState && this.challengeState.lessonId === this.lessonId) ? this.challengeState : null;
      const savedAnswer = state && state.answer ? this.escapeHtml(state.answer) : '';
      const feedbackShown = !!(state && state.checked);
      const feedbackClass = 'lumora-feedback' +
        (feedbackShown ? (state.passed ? ' lumora-feedback--success' : ' lumora-feedback--error') : '');
      const feedbackText = feedbackShown ? this.escapeHtml(state.message || '') : '';

      return `
        <div class="lumora-stage lumora-stage--challenge">
          <div class="lumora-stage-badge">${s.badge || 'Stage 6 — Challenge'}</div>
          <h2 class="lumora-stage-title">${s.heading || s.title}</h2>
          <div class="lumora-challenge-card">
            <p class="lumora-challenge-instruction">${s.instruction}</p>
            ${s.weakPrompt ? `
            <div class="lumora-challenge-weak">
              <span class="lumora-challenge-weak-label">${this.escapeHtml(s.weakLabel || 'Weak prompt')}</span>
              <p class="lumora-prompt-text">"${s.weakPrompt}"</p>
            </div>
            ` : ''}
            <textarea id="challenge-input" class="lumora-challenge-input" placeholder="${this.escapeHtml(s.placeholder || 'Type your improved prompt here...')}" rows="6">${savedAnswer}</textarea>
            <div class="lumora-challenge-hint">
              <button type="button" class="lumora-btn lumora-btn--outline lumora-btn--small" id="btn-show-hint">Show Hint</button>
              <div id="challenge-hint" class="lumora-hint-content" hidden>${s.hint}</div>
            </div>
            <div class="lumora-challenge-actions">
              <button type="button" class="lumora-btn lumora-btn--outline" id="btn-reset-challenge">Reset</button>
              <button type="button" class="lumora-btn lumora-btn--primary" id="btn-check-answer">Check Answer</button>
            </div>
            <div id="challenge-feedback" class="${feedbackClass}"${feedbackShown ? '' : ' hidden'}>${feedbackText}</div>
          </div>
        </div>
      `;
    },

    renderComplete: function (s) {
      const totalLessons = (window.LUMORA_LESSONS && LUMORA_LESSONS.lessons)
        ? Object.keys(LUMORA_LESSONS.lessons).length
        : undefined;
      const courseProgress = storage.getCourseProgress(this.courseSlug, totalLessons);
      let takeawaysHtml = s.takeaways ? s.takeaways.map(t => `<li>${t}</li>`).join('') : '';
      let skillsHtml = s.skills ? s.skills.map(sk => `<li>${sk}</li>`).join('') : '';

      const nextLesson = (s.nextLesson && window.LUMORA_LESSONS)
        ? LUMORA_LESSONS.lessons[s.nextLesson]
        : null;
      const nextAvailable = nextLesson && nextLesson.available === true &&
        nextLesson.stages && nextLesson.stages.length > 0;

      const allLessonIds = (window.LUMORA_LESSONS && LUMORA_LESSONS.lessons)
        ? Object.keys(LUMORA_LESSONS.lessons)
        : [];
      const isFinalLesson = !s.nextLesson || this.lessonId === allLessonIds[allLessonIds.length - 1];

      return `
        <div class="lumora-stage lumora-stage--complete">
          <div class="lumora-stage-badge">${s.badge || 'Stage 7 — Complete'}</div>
          <h2 class="lumora-stage-title">${s.heading || 'Lesson Complete!'}</h2>
          <div class="lumora-completion-card">
            <div class="lumora-completion-stats">
              <div class="lumora-stat">
                <span class="lumora-stat-value">${courseProgress.percent}%</span>
                <span class="lumora-stat-label">Course Progress</span>
              </div>
              <div class="lumora-stat">
                <span class="lumora-stat-value">✓</span>
                <span class="lumora-stat-label">Lesson Completed</span>
              </div>
            </div>
            <h3>Key Takeaways</h3>
            <ul class="lumora-takeaways">${takeawaysHtml}</ul>
            <h3>Skills Learned</h3>
            <ul class="lumora-skills">${skillsHtml}</ul>
          </div>
          <div class="lumora-completion-actions">
            <a href="dashboard.html" class="lumora-btn lumora-btn--outline" id="btn-return-course">Return to Course</a>
            ${nextAvailable
              ? `<a href="lesson.html?id=${s.nextLesson}" class="lumora-btn lumora-btn--primary" id="btn-next-lesson">Next Lesson →</a>`
              : isFinalLesson
                ? `<span class="lumora-course-complete">You've completed all lessons in this course</span>`
                : `<button type="button" class="lumora-btn lumora-btn--primary" id="btn-next-lesson" disabled>More Lessons Coming Soon</button>`}
          </div>
        </div>
      `;
    },

    // ----- Stage Interactivity Initialization -----

    initStageInteractivity: function (stage) {
      // Expandable sections (Understand stage)
      document.querySelectorAll('.lumora-expandable-trigger').forEach(trigger => {
        trigger.onclick = function () {
          const expanded = this.getAttribute('aria-expanded') === 'true';
          this.setAttribute('aria-expanded', !expanded);
          const content = this.nextElementSibling;
          if (content) content.hidden = expanded;
          this.querySelector('.lumora-expandable-icon').textContent = expanded ? '+' : '−';
        };
      });

      // Tabs (Learn stage)
      document.querySelectorAll('.lumora-tab').forEach(tab => {
        tab.onclick = function () {
          const tabIndex = this.getAttribute('data-tab');
          document.querySelectorAll('.lumora-tab').forEach(t => {
            t.classList.remove('lumora-tab--active');
            t.setAttribute('aria-selected', 'false');
          });
          document.querySelectorAll('.lumora-tab-panel').forEach(p => p.classList.remove('lumora-tab-panel--active'));
          this.classList.add('lumora-tab--active');
          this.setAttribute('aria-selected', 'true');
          const panel = document.getElementById(`tab-panel-${tabIndex}`);
          if (panel) panel.classList.add('lumora-tab-panel--active');
        };
      });

      // Prompt Builder (Experiment stage)
      const builderForm = document.getElementById('prompt-builder-form');
      if (builderForm) {
        const inputs = Array.from(builderForm.querySelectorAll('textarea'));
        const preview = document.getElementById('builder-preview');

        const updatePreview = function () {
          const parts = [];
          inputs.forEach(input => {
            const val = input.value.trim();
            if (val) {
              const label = input.getAttribute('data-label');
              parts.push(label + ': ' + val);
            }
          });
          preview.textContent = parts.length > 0 ? parts.join('\n\n') : 'Fill in the fields above to build your prompt.';
        };

        inputs.forEach(input => {
          input.addEventListener('input', updatePreview);
        });

        const copyFallback = function (text) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.className = 'lumora-visually-hidden';
          document.body.appendChild(ta);
          ta.select();
          let ok = false;
          try {
            ok = document.execCommand('copy');
          } catch (e) {
            ok = false;
          }
          document.body.removeChild(ta);
          return ok;
        };

        // Copy button
        const btnCopy = document.getElementById('btn-copy-prompt');
        if (btnCopy) {
          btnCopy.onclick = function () {
            const original = btnCopy.textContent;
            const hasInput = inputs.some(input => input.value.trim().length > 0);
            if (!hasInput) {
              btnCopy.textContent = 'Add fields first';
              setTimeout(() => { btnCopy.textContent = original; }, 1500);
              return;
            }
            const text = preview.textContent;
            const showResult = message => {
              btnCopy.textContent = message;
              setTimeout(() => { btnCopy.textContent = original; }, 1500);
            };
            const fallback = () => {
              if (copyFallback(text)) showResult('Copied!');
              else showResult('Copy unavailable');
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(text).then(() => showResult('Copied!')).catch(fallback);
            } else {
              fallback();
            }
          };
        }

        // Reset button
        const btnReset = document.getElementById('btn-reset-prompt');
        if (btnReset) {
          btnReset.onclick = function () {
            inputs.forEach(input => input.value = '');
            updatePreview();
          };
        }
      }

      // Challenge (Challenge stage)
      const self = this;
      const challengeInput = document.getElementById('challenge-input');
      const challengeFeedback = document.getElementById('challenge-feedback');

      const btnShowHint = document.getElementById('btn-show-hint');
      if (btnShowHint) {
        btnShowHint.onclick = function () {
          const hint = document.getElementById('challenge-hint');
          if (hint) hint.hidden = !hint.hidden;
          btnShowHint.textContent = hint.hidden ? 'Show Hint' : 'Hide Hint';
        };
      }

      if (challengeInput) {
        challengeInput.addEventListener('input', function () {
          if (!self.challengeState || self.challengeState.lessonId !== self.lessonId) {
            self.challengeState = { lessonId: self.lessonId, passed: false, checked: false, answer: '', message: '' };
          }
          self.challengeState.answer = challengeInput.value;
          if (self.challengeState.passed || self.challengeState.checked) {
            self.challengeState.passed = false;
            self.challengeState.checked = false;
            self.challengeState.message = '';
            if (challengeFeedback) {
              challengeFeedback.hidden = true;
              challengeFeedback.textContent = '';
              challengeFeedback.className = 'lumora-feedback';
            }
          }
          self.updateChallengeNextButton();
        });
      }

      const btnCheckAnswer = document.getElementById('btn-check-answer');
      if (btnCheckAnswer) {
        btnCheckAnswer.onclick = function () {
          const inputEl = document.getElementById('challenge-input');
          const feedback = document.getElementById('challenge-feedback');
          const stages = (self.currentLessonData && self.currentLessonData.stages) ? self.currentLessonData.stages : [];
          const stage = stages[self.currentStageIndex];
          if (!stage || stage.type !== 'challenge') return;

          const input = inputEl ? inputEl.value.trim() : '';
          const result = self.validateChallengeAnswer(stage, input);
          const message = result.message;

          self.challengeState = {
            lessonId: self.lessonId,
            passed: result.passed,
            checked: true,
            answer: input,
            message: message
          };

          if (feedback) {
            feedback.hidden = false;
            feedback.className = 'lumora-feedback ' + (result.passed ? 'lumora-feedback--success' : 'lumora-feedback--error');
            feedback.textContent = message;
          }

          self.updateChallengeNextButton();
          window.alert(message);
        };
      }

      const btnResetChallenge = document.getElementById('btn-reset-challenge');
      if (btnResetChallenge) {
        btnResetChallenge.onclick = function () {
          const inputEl = document.getElementById('challenge-input');
          const feedback = document.getElementById('challenge-feedback');
          if (inputEl) inputEl.value = '';
          if (feedback) {
            feedback.hidden = true;
            feedback.textContent = '';
            feedback.className = 'lumora-feedback';
          }
          self.challengeState = { lessonId: self.lessonId, passed: false, checked: false, answer: '', message: '' };
          self.updateChallengeNextButton();
        };
      }

      // Custom stage renderers (registered through LUMORA.registerStageType)
      const customType = this.customStageTypes[stage.type];
      if (customType && typeof customType.init === 'function') {
        customType.init.call(this, stage, this);
      }

      // Bottom navigation
      const btnBack = document.getElementById('btn-back');
      const btnNext = document.getElementById('btn-next');
      const stages = this.currentLessonData.stages || [];
      const isLastStage = this.currentStageIndex === stages.length - 1;
      const currentStage = stages[this.currentStageIndex];

      if (btnBack) btnBack.onclick = () => this.prevStage();
      if (btnNext) btnNext.onclick = () => {
        if (btnNext.disabled) return;
        if (isLastStage) {
          if (currentStage && currentStage.type !== 'complete') this.completeLesson(100);
        } else {
          this.nextStage();
        }
      };
    },

    updateSidebar: function () {
      const totalLessons = (window.LUMORA_LESSONS && LUMORA_LESSONS.lessons)
        ? Object.keys(LUMORA_LESSONS.lessons).length
        : undefined;

      document.querySelectorAll('.lesson-sidebar-lesson').forEach(el => {
        const lid = el.getAttribute('data-lesson-id');
        const isUpcoming = el.classList.contains('lesson-sidebar-lesson--upcoming');
        const isCurrent = lid === this.lessonId;
        const prog = storage.getLessonProgress(this.courseSlug, lid);
        const isCompleted = !!(prog && prog.completed);

        el.classList.toggle('lesson-sidebar-lesson--completed', isCompleted);
        if (!isUpcoming) {
          el.classList.toggle('lesson-sidebar-lesson--active', isCurrent);
        }

        const badge = el.querySelector('.lesson-sidebar-badge');
        if (badge && !isUpcoming) {
          badge.classList.remove(
            'lesson-sidebar-badge--done',
            'lesson-sidebar-badge--current',
            'lesson-sidebar-badge--available'
          );
          if (isCompleted) {
            badge.classList.add('lesson-sidebar-badge--done');
            badge.textContent = 'Done';
          } else if (isCurrent) {
            badge.classList.add('lesson-sidebar-badge--current');
            badge.textContent = 'Current';
          } else {
            badge.classList.add('lesson-sidebar-badge--available');
            badge.textContent = 'Start';
          }
        }
      });

      const sidebarProgress = document.getElementById('sidebar-course-progress');
      if (sidebarProgress) {
        const cp = storage.getCourseProgress(this.courseSlug, totalLessons);
        sidebarProgress.textContent = cp.completed + ' of ' + cp.total + ' lessons • ' + cp.percent + '%';
      }

      document.querySelectorAll('[data-module-progress]').forEach((el) => {
        const moduleId = el.getAttribute('data-module-progress');
        const module = (window.LUMORA_LESSONS && LUMORA_LESSONS.course && LUMORA_LESSONS.course.modules)
          ? LUMORA_LESSONS.course.modules.find((m) => m.id === moduleId)
          : null;
        if (!module) return;
        const completed = (module.lessons || []).filter((lid) => {
          const lesson = LUMORA_LESSONS.lessons[lid];
          const saved = storage.getLessonProgress(this.courseSlug, lid);
          return lesson && lesson.available === true && saved && saved.completed;
        }).length;
        el.textContent = completed + ' of ' + (module.lessons || []).length;
      });
    }
  };

  // ------------------------------------------------------------------
  // Public API
  // ------------------------------------------------------------------
  return {
    config: config,
    storage: storage,
    engine: engine,
    init: function (lessonId, lessonData) {
      engine.init(lessonId, lessonData);
    },
    registerStageType: function (type, definition) {
      engine.registerStageType(type, definition);
    }
  };
})();

// Expose to global scope for inline HTML usage
window.LUMORA = LUMORA;
