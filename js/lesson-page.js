/* ==========================================================================
   LUMORA — Shared Lesson Workspace Initialization
   Builds the sidebar, loads the requested lesson, and boots the lesson engine.
   ========================================================================== */
(function () {
  'use strict';

  function setupMobileSidebar() {
    const btnToggle = document.getElementById('btn-toggle-sidebar');
    const sidebar = document.getElementById('lesson-sidebar');
    const backdrop = document.getElementById('lesson-sidebar-backdrop');
    const workspace = document.getElementById('lesson-workspace');
    if (!btnToggle || !sidebar || !workspace) return;

    function setSidebar(open) {
      sidebar.classList.toggle('lesson-sidebar--open', open);
      btnToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (backdrop) {
        backdrop.classList.toggle('is-visible', open);
        backdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
      }
      document.body.classList.toggle('sidebar-open', open);
    }

    btnToggle.addEventListener('click', function () {
      setSidebar(!sidebar.classList.contains('lesson-sidebar--open'));
    });

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setSidebar(false);
        btnToggle.focus();
      });
    }

    sidebar.addEventListener('click', function (e) {
      if (window.innerWidth > 900) return;
      if (e.target.closest('a')) setSidebar(false);
    });

    workspace.addEventListener('click', function (e) {
      if (window.innerWidth > 900) return;
      if (!sidebar.classList.contains('lesson-sidebar--open')) return;
      if (e.target.closest('.lesson-sidebar')) return;
      setSidebar(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('lesson-sidebar--open')) {
        setSidebar(false);
        btnToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && sidebar.classList.contains('lesson-sidebar--open')) {
        setSidebar(false);
      }
    });
  }

  function init() {
    if (!window.LUMORA_LESSONS || !window.LUMORA) return;

    const params = new URLSearchParams(window.location.search);
    const lessonId = params.get('id') || 'lesson-01';
    const course = LUMORA_LESSONS.course;
    const courseSlug = course.id;
    const allLessons = LUMORA_LESSONS.lessons;
    const lessonData = allLessons[lessonId];

    const stageContent = document.getElementById('lesson-stage-content');
    const bottomNav = document.getElementById('lesson-bottom-nav');
    const progressHeader = document.getElementById('lesson-progress-header');
    const breadcrumbTitle = document.getElementById('breadcrumb-lesson-title');
    const breadcrumbCourse = document.getElementById('breadcrumb-course-title');
    const progressTitle = document.getElementById('lesson-progress-title');
    const sidebarCourseTitle = document.getElementById('sidebar-course-title');

    if (breadcrumbCourse) breadcrumbCourse.textContent = course.title;
    if (!lessonData) {
      if (breadcrumbTitle) breadcrumbTitle.textContent = 'Lesson Not Found';
      if (progressHeader) progressHeader.hidden = true;
      if (bottomNav) bottomNav.hidden = true;
      if (stageContent) {
        stageContent.innerHTML = `
          <div class="lumora-empty-state">
            <h2>Lesson Not Found</h2>
            <p>The requested lesson does not exist.</p>
            <a href="dashboard.html" class="lumora-btn lumora-btn--primary">Return to Dashboard</a>
          </div>
        `;
      }
      return;
    }

    const available = lessonData.available === true && lessonData.stages.length > 0;

    if (breadcrumbTitle) breadcrumbTitle.textContent = lessonData.title;
    if (progressTitle) progressTitle.textContent = lessonData.title;
    if (sidebarCourseTitle) sidebarCourseTitle.textContent = course.title;
    document.title = lessonData.title + ' | Lumora';

    const sidebarList = document.getElementById('lesson-sidebar-list');
    let sidebarHtml = '';
    const modules = LUMORA_LESSONS.course.modules || [];

    modules.forEach((module) => {
      const moduleLessons = (module.lessons || []).filter((lid) => allLessons[lid]);
      sidebarHtml += `
        <li class="lesson-sidebar-module">
          <h3 class="lesson-sidebar-module-title">
            <span>Module ${module.number}: ${module.title}</span>
            <span class="lesson-sidebar-module-progress" data-module-progress="${module.id}">0 of 0</span>
          </h3>
          <p class="lesson-sidebar-module-desc">${module.description}</p>
          <ul class="lesson-sidebar-list">
      `;

      moduleLessons.forEach((lid) => {
        const lesson = allLessons[lid];
        const isAvailable = lesson.available === true && lesson.stages.length > 0;
        const saved = LUMORA.storage.getLessonProgress(courseSlug, lid);
        const isCompleted = isAvailable && saved && saved.completed;
        const isActive = lid === lessonId;

        let badgeText;
        let badgeClass;
        if (!isAvailable) {
          badgeText = 'Soon';
          badgeClass = 'lesson-sidebar-badge--upcoming';
        } else if (isCompleted) {
          badgeText = 'Done';
          badgeClass = 'lesson-sidebar-badge--done';
        } else if (isActive) {
          badgeText = 'Current';
          badgeClass = 'lesson-sidebar-badge--current';
        } else {
          badgeText = 'Start';
          badgeClass = 'lesson-sidebar-badge--available';
        }

        const classes = ['lesson-sidebar-lesson'];
        if (!isAvailable) classes.push('lesson-sidebar-lesson--upcoming');
        if (isActive && isAvailable) classes.push('lesson-sidebar-lesson--active');
        if (isCompleted) classes.push('lesson-sidebar-lesson--completed');

        const inner = `
          <span class="lesson-sidebar-number">${lid.replace('lesson-', '')}</span>
          <span class="lesson-sidebar-title">${lesson.title}</span>
          <span class="lesson-sidebar-badge ${badgeClass}">${badgeText}</span>
        `;

        if (isAvailable) {
          sidebarHtml += `
            <li>
              <a href="lesson.html?id=${lid}" class="${classes.join(' ')}" data-lesson-id="${lid}">
                ${inner}
              </a>
            </li>
          `;
        } else {
          sidebarHtml += `
            <li>
              <div class="${classes.join(' ')}" data-lesson-id="${lid}" aria-disabled="true">
                ${inner}
              </div>
            </li>
          `;
        }
      });

      sidebarHtml += `</ul></li>`;
    });

    if (sidebarList) sidebarList.innerHTML = sidebarHtml;
    LUMORA.engine.updateSidebar();

    if (!available) {
      if (progressHeader) progressHeader.hidden = true;
      if (bottomNav) bottomNav.hidden = true;
      if (stageContent) {
        stageContent.innerHTML = `
          <div class="lumora-empty-state">
            <span class="lumora-stage-badge">Coming Soon</span>
            <h2>${lessonData.title}</h2>
            <p>This lesson is not available yet. Finish the available lessons and check back soon.</p>
            <a href="dashboard.html" class="lumora-btn lumora-btn--primary">Return to Dashboard</a>
          </div>
        `;
      }
      setupMobileSidebar();
      return;
    }

    LUMORA.init(lessonId, lessonData);
    setupMobileSidebar();
  }

  window.LUMORA_PAGE = { init: init };
})();
