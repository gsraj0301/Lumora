/* ==========================================================================
   LUMORA — Shared Course Dashboard Initialization
   Reads LUMORA_LESSONS course metadata and renders progress + lesson cards.
   ========================================================================== */
(function () {
  'use strict';

  function init() {
    if (!window.LUMORA_LESSONS || !window.LUMORA) return;

    const course = LUMORA_LESSONS.course;
    const courseSlug = course.id;
    const lessons = LUMORA_LESSONS.lessons;
    const modules = course.modules || [];
    const lessonIds = Object.keys(lessons);
    const totalLessons = lessonIds.length;

    const lessonListEl = document.getElementById('dashboard-lesson-list');
    const progressFill = document.getElementById('dashboard-progress-fill');
    const progressPercent = document.getElementById('dashboard-progress-percent');
    const lessonsCompleted = document.getElementById('dashboard-lessons-completed');
    const lessonsTotal = document.getElementById('dashboard-lessons-total');
    const lessonCount = document.getElementById('dashboard-lesson-count');
    const courseLevel = document.getElementById('dashboard-course-level');
    const courseSize = document.getElementById('dashboard-course-size');
    const courseTime = document.getElementById('dashboard-course-time');
    const coursePrereq = document.getElementById('dashboard-course-prereq');
    const coursePrereqSep = document.getElementById('dashboard-course-prereq-sep');
    const courseTitle = document.querySelector('.dashboard-hero h1');
    const courseDescription = document.querySelector('.dashboard-hero p');
    const breadcrumbCourse = document.querySelector('.platform-breadcrumb-current');
    const continueSection = document.getElementById('dashboard-continue');
    const continueText = document.getElementById('dashboard-continue-text');
    const continueBtn = document.getElementById('btn-continue-learning');

    document.title = course.title + ' — Course Dashboard | Lumora';
    if (breadcrumbCourse) breadcrumbCourse.textContent = course.title;
    if (courseTitle) courseTitle.textContent = course.title;
    if (courseDescription) courseDescription.textContent = course.description;
    if (courseLevel) courseLevel.textContent = 'Level: ' + (course.level || '');
    if (courseSize) courseSize.textContent = totalLessons + ' lessons · ' + modules.length + ' modules';
    if (courseTime) courseTime.textContent = course.estimatedTime || '';
    if (coursePrereq) {
      if (course.prerequisite) {
        coursePrereq.textContent = course.prerequisiteLabel || ('Prerequisite: ' + course.prerequisite);
        coursePrereq.hidden = false;
        if (coursePrereqSep) coursePrereqSep.hidden = false;
      } else {
        coursePrereq.hidden = true;
        coursePrereq.textContent = '';
        if (coursePrereqSep) coursePrereqSep.hidden = true;
      }
    }

    const progress = LUMORA.storage.getCourseProgress(courseSlug, totalLessons);

    if (progressFill) progressFill.style.width = progress.percent + '%';
    if (progressPercent) progressPercent.textContent = progress.percent + '%';
    if (lessonsCompleted) lessonsCompleted.textContent = progress.completed;
    if (lessonsTotal) lessonsTotal.textContent = totalLessons;
    if (lessonCount) lessonCount.textContent = totalLessons + ' lessons';

    let lessonHtml = '';
    let resumeLesson = null;
    let resumeInProgress = false;

    modules.forEach((module) => {
      const moduleLessons = (module.lessons || []).filter((id) => lessons[id]);
      const moduleCompleted = moduleLessons.filter((id) => {
        const lesson = lessons[id];
        const saved = LUMORA.storage.getLessonProgress(courseSlug, id);
        return lesson && lesson.available === true && saved && saved.completed;
      }).length;

      lessonHtml += `
        <div class="dashboard-module-section">
          <h3 class="dashboard-module-title">
            <span>Module ${module.number}: ${module.title}</span>
            <span class="dashboard-module-progress">${moduleCompleted} of ${moduleLessons.length} complete</span>
          </h3>
          <p class="dashboard-module-description">${module.description}</p>
          <div class="dashboard-lesson-list">
      `;

      moduleLessons.forEach((lessonId) => {
        const lesson = lessons[lessonId];
        const available = lesson.available === true;
        const saved = LUMORA.storage.getLessonProgress(courseSlug, lessonId);
        const isCompleted = available && saved && saved.completed;
        const isInProgress = available && saved && !saved.completed && saved.currentStage > 0;

        if (available && !isCompleted) {
          if (isInProgress && !resumeInProgress) {
            resumeLesson = lessonId;
            resumeInProgress = true;
          } else if (!resumeLesson) {
            resumeLesson = lessonId;
          }
        }

        let statusText = 'Not Started';
        let stateClass = '';
        if (!available) {
          statusText = 'Coming Soon';
          stateClass = 'dashboard-lesson-item--upcoming';
        } else if (isCompleted) {
          statusText = 'Completed';
          stateClass = 'dashboard-lesson-item--completed';
        } else if (isInProgress) {
          statusText = 'In Progress';
          stateClass = 'dashboard-lesson-item--active';
        } else {
          statusText = 'Not Started';
          stateClass = 'dashboard-lesson-item--available';
        }

        const content = `
          <div class="dashboard-lesson-info">
            <span class="dashboard-lesson-number">${lessonId.replace('lesson-', '')}</span>
            <div>
              <div class="dashboard-lesson-title">${lesson.title}</div>
              <div class="dashboard-lesson-time">${lesson.estimatedTime}</div>
            </div>
          </div>
          <span class="dashboard-lesson-status">${statusText}</span>
        `;

        if (available) {
          lessonHtml += `
            <a href="lesson.html?id=${lessonId}" class="dashboard-lesson-item ${stateClass}" data-lesson-id="${lessonId}">
              ${content}
            </a>
          `;
        } else {
          lessonHtml += `
            <div class="dashboard-lesson-item ${stateClass}" data-lesson-id="${lessonId}" aria-disabled="true">
              ${content}
            </div>
          `;
        }
      });

      lessonHtml += `</div></div>`;
    });

    if (lessonListEl) lessonListEl.innerHTML = lessonHtml;

    if (continueSection && resumeLesson) {
      continueSection.hidden = false;
      continueBtn.href = 'lesson.html?id=' + resumeLesson;
      continueBtn.textContent = resumeInProgress ? 'Resume Lesson' : 'Start Lesson';
      continueText.textContent = resumeInProgress
        ? 'Pick up where you left off.'
        : 'Begin with the first available lesson.';
    } else if (continueSection) {
      continueSection.hidden = true;
    }
  }

  window.LUMORA_DASHBOARD = { init: init };
})();
