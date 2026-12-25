/* ==========================================================================
   LUMORA — Model Context Protocol (MCP) Course Data
   Course metadata, modules and shared lesson map.
   ========================================================================== */

const LUMORA_LESSONS = {
  course: {
    id: 'mcp',
    title: 'Model Context Protocol (MCP)',
    shortTitle: 'MCP',
    description: 'Learn how AI applications connect safely to tools, resources and data using MCP.',
    level: 'Intermediate–Advanced',
    estimatedTime: '8–10 hours',
    prerequisite: 'Prompt Engineering, Context Engineering and basic Python',
    prerequisiteLabel: 'Prerequisites: Prompt Engineering, Context Engineering and basic Python',
    totalLessons: 16,
    modules: [
      {
        id: 'module-1',
        number: 1,
        title: 'MCP Foundations',
        description: 'Why MCP exists, what it connects, and who does which job.',
        lessons: ['lesson-01', 'lesson-02', 'lesson-03', 'lesson-04']
      },
      {
        id: 'module-2',
        number: 2,
        title: 'Core MCP Concepts',
        description: 'Tools, resources, prompts and the transports that carry them.',
        lessons: ['lesson-05', 'lesson-06', 'lesson-07', 'lesson-08']
      },
      {
        id: 'module-3',
        number: 3,
        title: 'Building MCP Servers',
        description: 'Set up Python, build a server, validate inputs and connect a client.',
        lessons: ['lesson-09', 'lesson-10', 'lesson-11', 'lesson-12']
      },
      {
        id: 'module-4',
        number: 4,
        title: 'Advanced MCP Engineering',
        description: 'Permissions, debugging, reliability and the Project Atlas capstone.',
        lessons: ['lesson-13', 'lesson-14', 'lesson-15', 'lesson-16']
      }
    ]
  },
  lessons: Object.assign({}, window.LUMORA_MODULE_LESSONS || {})
};

window.LUMORA_LESSONS = LUMORA_LESSONS;
