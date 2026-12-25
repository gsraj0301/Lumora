/* ==========================================================================
   LUMORA — Prompt Engineering Course Data
   Course metadata, modules, and Lesson 1 content.
   Module lessons (Lessons 2–16) live in data/module-*.js files that load
   before this file and merge into the shared course lesson map.
   ========================================================================== */

const LUMORA_LESSONS = {
  course: {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    description: 'Learn to write clear, structured instructions that produce more useful AI responses.',
    level: 'Beginner',
    estimatedTime: '4–6 hours',
    totalLessons: 16,
    modules: [
      {
        id: 'module-1',
        number: 1,
        title: 'Foundations',
        description: 'Understanding AI and prompt engineering fundamentals.',
        lessons: ['lesson-01', 'lesson-02', 'lesson-03']
      },
      {
        id: 'module-2',
        number: 2,
        title: 'Prompt Building',
        description: 'Learning the individual components of effective prompts.',
        lessons: ['lesson-04', 'lesson-05', 'lesson-06', 'lesson-07', 'lesson-08']
      },
      {
        id: 'module-3',
        number: 3,
        title: 'Prompting Techniques',
        description: 'Improving accuracy, consistency and response quality.',
        lessons: ['lesson-09', 'lesson-10', 'lesson-11']
      },
      {
        id: 'module-4',
        number: 4,
        title: 'Real-World Applications',
        description: 'Applying prompting to practical tasks and workflows.',
        lessons: ['lesson-12', 'lesson-13', 'lesson-14', 'lesson-15', 'lesson-16']
      }
    ]
  },
  lessons: Object.assign(
    {
      'lesson-01': {
        id: 'lesson-01',
        title: 'Introduction to Prompt Engineering',
        difficulty: 'Beginner',
        estimatedTime: '10–15 minutes',
        description: 'Learn what a prompt is, how AI processes language, and why the way you ask matters.',
        available: true,
        stages: [
          {
            type: 'discover',
            title: 'The Prompt Problem',
            problem: 'Most people treat AI like a search engine — typing vague questions and hoping for good results. But AI works best when you give it clear, structured instructions. A weak prompt leads to a weak answer.',
            objective: 'Understand what a prompt is and why prompt engineering matters.',
            exampleHtml: `
              <div class="lumora-compare-box">
                <div class="lumora-compare-side lumora-compare-side--weak">
                  <h4>Weak Prompt</h4>
                  <p class="lumora-prompt-text">"Teach me neural networks."</p>
                  <p class="lumora-compare-result">Likely result: A generic explanation that may be too advanced, too basic, or unrelated to what you actually need.</p>
                </div>
                <div class="lumora-compare-arrow">→</div>
                <div class="lumora-compare-side lumora-compare-side--strong">
                  <h4>Structured Prompt</h4>
                  <p class="lumora-prompt-text">"Act as an AI tutor. Teach me neural networks. I am a second-year engineering student who knows basic Python and have an exam in two hours. Use simple analogies, explain the important concepts, and provide five practice questions."</p>
                  <p class="lumora-compare-result">Likely result: A focused, exam-ready explanation tailored to your knowledge level and time constraint.</p>
                </div>
              </div>
            `
          },
          {
            type: 'understand',
            title: 'What Is a Prompt?',
            paragraphs: [
              'A prompt is the input you give an AI model to guide its response. It can be a question, an instruction, an example, or background information — or all of these combined.',
              'Think of a prompt like giving directions to someone. The more specific and clear your directions, the more likely they are to reach the right destination.',
              'Prompt engineering is the practice of designing and refining these instructions to get more useful, relevant, and consistent responses from AI models.'
            ],
            diagrams: [
              {
                caption: 'How a prompt flows through an AI system',
                html: `
                  <div class="lumora-flow-diagram">
                    <div class="lumora-flow-step">You</div>
                    <div class="lumora-flow-arrow">→</div>
                    <div class="lumora-flow-step">Prompt</div>
                    <div class="lumora-flow-arrow">→</div>
                    <div class="lumora-flow-step">AI Model</div>
                    <div class="lumora-flow-arrow">→</div>
                    <div class="lumora-flow-step">Response</div>
                  </div>
                `
              }
            ],
            expandable: [
              {
                title: 'Why does prompt quality matter?',
                content: 'AI models don\'t "understand" intent the way humans do. They predict the most likely next word based on patterns in their training data. A vague prompt gives the model too much freedom, leading to generic or off-target responses.'
              },
              {
                title: 'What makes a good prompt?',
                content: 'A good prompt provides clear direction: who the AI should act as (Role), what it should do (Task), what background it needs (Context), what boundaries to follow (Constraints), and how to format the answer (Output).'
              }
            ]
          },
          {
            type: 'explore',
            title: 'Weak vs Structured Prompts',
            intro: 'See how the same topic produces very different results depending on how the prompt is structured.',
            comparisons: [
              {
                weak: 'Teach me neural networks.',
                strong: 'Act as an AI tutor. Teach me neural networks. I am a second-year engineering student who knows basic Python and have an exam in two hours. Use simple analogies, explain the important concepts, and provide five practice questions.',
                note: 'The structured prompt gives the AI a role, your background, a time constraint, and specific output requirements — all of which shape a more relevant response.'
              }
            ]
          },
          {
            type: 'learn',
            title: 'The R-T-C-C-O Framework',
            tabs: [
              {
                title: 'Role — Who?',
                content: '<p>The Role tells the AI what perspective or persona to adopt. This sets the tone and expertise level of the response.</p><p><strong>Example:</strong> "Act as a patient engineering tutor."</p>'
              },
              {
                title: 'Task — What?',
                content: '<p>The Task tells the AI exactly what to do. Be specific about the action you want.</p><p><strong>Example:</strong> "Explain neural networks using simple analogies."</p>'
              },
              {
                title: 'Context — Background?',
                content: '<p>Context gives the AI information about you, your situation, or your goals. This helps it tailor the response.</p><p><strong>Example:</strong> "I am a second-year engineering student with an exam in two hours."</p>'
              },
              {
                title: 'Constraints — Boundaries?',
                content: '<p>Constraints set limits on what the AI should or shouldn\'t include. This keeps the response focused.</p><p><strong>Example:</strong> "Avoid advanced mathematics and keep it under 500 words."</p>'
              },
              {
                title: 'Output — Format?',
                content: '<p>Output tells the AI how to present its answer — as a list, table, code block, summary, etc.</p><p><strong>Example:</strong> "Provide five practice questions at the end."</p>'
              }
            ]
          },
          {
            type: 'experiment',
            title: 'Prompt Builder',
            intro: 'Practice building a structured prompt using the R-T-C-C-O framework. Fill in each field to generate a complete prompt.',
            fieldLabels: {
              role: 'Role',
              task: 'Task',
              context: 'Context',
              constraints: 'Constraints',
              output: 'Expected Output'
            },
            fieldPlaceholders: {
              role: 'e.g., Act as a patient coding tutor',
              task: 'e.g., Explain how loops work in Python',
              context: 'e.g., I am a beginner who knows basic variables',
              constraints: 'e.g., Keep it under 200 words, use simple language',
              output: 'e.g., Include 3 examples and 2 practice exercises'
            },
            exampleResponse: 'Based on your inputs, the AI would generate a tailored response that matches your role, task, context, constraints, and output requirements. This is an illustrative example — actual AI responses will vary by model.'
          },
          {
            type: 'challenge',
            title: 'Improve a Weak Prompt',
            instruction: 'Take this weak prompt and improve it using the R-T-C-C-O framework. Write your improved version below.',
            hint: 'Think about: Who should the AI act as? What exactly should it do? What background does it need? What constraints should apply? How should the answer be formatted?',
            weakPrompt: 'Tell me about climate change.',
            answerCheck: {
              minWords: 15,
              minCriteria: 3,
              criteria: [
                { label: 'Specific role', any: ['act as', 'you are', 'role:', 'as a ', 'as an '], required: true },
                { label: 'Clear task', any: ['explain', 'summarize', 'analyze', 'compare', 'describe', 'write', 'outline', 'list'], required: true },
                { label: 'Audience or context', any: ['audience', 'context', 'for a', 'for an', 'background', 'student', 'policymaker', 'reader', 'beginner'] },
                { label: 'Constraints', any: ['constraint', 'limit', 'under ', 'at most', 'avoid', 'must', 'no more than', 'focus on', 'within '] },
                { label: 'Output format', any: ['format', 'bullet', 'list', 'table', 'steps', 'sections', 'output'], required: true }
              ]
            }
          },
          {
            type: 'complete',
            title: 'Lesson Complete',
            takeaways: [
              'A prompt is the input that guides an AI model\'s response.',
              'Prompt engineering is the practice of designing better instructions for AI.',
              'The R-T-C-C-O framework (Role, Task, Context, Constraints, Output) helps structure effective prompts.',
              'Not every prompt needs all five components — use what fits your goal.',
              'Better prompts lead to more relevant responses, but they don\'t guarantee factual accuracy.'
            ],
            skills: ['Prompt writing', 'Prompt structure', 'AI communication'],
            nextLesson: 'lesson-02'
          }
        ]
      }
    },
    window.LUMORA_MODULE_LESSONS || {}
  )
};

// Expose to global scope
window.LUMORA_LESSONS = LUMORA_LESSONS;
