/* ==========================================================================
   LUMORA — Context Engineering Course Data
   Course metadata, modules, and shared lesson map.
   Lessons live in data/module-*.js files that load before this file and
   merge into the shared course lesson map.
   ========================================================================== */

const LUMORA_LESSONS = {
  course: {
    id: 'context-engineering',
    title: 'Context Engineering',
    description: 'Learn how to give AI the right information at the right time so it produces useful, accurate answers.',
    level: 'Intermediate',
    estimatedTime: '6–8 hours',
    prerequisite: 'Prompt Engineering',
    totalLessons: 16,
    modules: [
      {
        id: 'module-1',
        number: 1,
        title: 'Foundations',
        description: 'How context works and why it matters.',
        lessons: ['lesson-01', 'lesson-02', 'lesson-03', 'lesson-04']
      },
      {
        id: 'module-2',
        number: 2,
        title: 'Context Design',
        description: 'The parts that make up a useful AI context.',
        lessons: ['lesson-05', 'lesson-06', 'lesson-07', 'lesson-08']
      },
      {
        id: 'module-3',
        number: 3,
        title: 'Knowledge & Memory',
        description: 'Giving AI helpful notes and lasting memory.',
        lessons: ['lesson-09', 'lesson-10', 'lesson-11', 'lesson-12']
      },
      {
        id: 'module-4',
        number: 4,
        title: 'Advanced Context Systems',
        description: 'Live information, multi-step helpers and fixing context problems.',
        lessons: ['lesson-13', 'lesson-14', 'lesson-15', 'lesson-16']
      }
    ]
  },
  lessons: Object.assign({}, window.LUMORA_MODULE_LESSONS || {})
};

// Expose to global scope
window.LUMORA_LESSONS = LUMORA_LESSONS;
