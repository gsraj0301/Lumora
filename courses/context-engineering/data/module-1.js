/* ==========================================================================
   LUMORA — Context Engineering · Module 1: Foundations (Lessons 01–04)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-01': {
    id: 'lesson-01',
    title: 'Introduction to Context Engineering',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'See why the information around your question matters as much as the words you use.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Missing Context Problem',
        problem: 'Two students ask an AI the same thing: “Help me fix my app.” One gets a vague guess. The other shares the error message, the code and what the app is supposed to do — and gets a specific fix. The question did not change. What the AI could see did.',
        objective: 'Explain why the information around a prompt matters as much as the words in the prompt.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Prompt alone</h4>
              <p class="lumora-prompt-text">"Fix my app."</p>
              <p class="lumora-compare-result">The AI has to guess what the app does, what broke and what a good fix looks like.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Prompt plus context</h4>
              <p class="lumora-prompt-text">"I’m making a Python attendance app. When I enter the same roll number twice, it crashes with this error: [error message]. Here is my code. It must keep working without internet. Explain the cause and show the corrected code."</p>
              <p class="lumora-compare-result">The AI has the goal, error, code and rule it needs, so it can give a useful fix instead of generic tips.</p>
            </div>
          </div>
        `
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The AI Gave Steps for the Wrong Website',
        eyebrow: 'Student group project',
        scenarioTitle: 'Same prompt, wrong instructions',
        situation: 'A student asks an AI to “publish our class project.” The project uses the school’s publishing checklist, a special school command and a required check before going live. The AI has none of those instructions, so it suggests a generic website tutorial.',
        context: [
          { label: 'What was in the prompt', value: '“Publish our class project.”' },
          { label: 'What was missing', value: 'School publishing checklist, project folder, required check and the school’s publish command' },
          { label: 'What the AI did', value: 'Filled the gap with a generic tutorial' }
        ],
        prompt: 'Publish our class project.',
        question: 'Was this a prompting failure, a context failure, or both?',
        reveal: {
          whatHappened: 'The wording was clear, but the AI could not see the school’s checklist or the project files. It produced the most likely generic answer instead of the correct one for this project.',
          insight: 'Prompt engineering shapes what you ask. Context engineering designs everything the AI can see when it answers: instructions, class notes, earlier chat, saved facts and tool results.',
          practice: 'Before improving the wording, list the facts the AI would need to answer correctly. That list is your context plan.'
        }
      },
      {
        type: 'understand',
        title: 'What Is Context Engineering?',
        paragraphs: [
          'Context engineering is the work of giving an AI the right information, instructions and current state when it needs to act. Your prompt is one part of that. Class notes, earlier chat, saved preferences, tool results and the answer format often matter just as much.',
          'The goal is not to include everything. It is to include what changes the answer, leave out what distracts, and keep the rest accurate, current and small enough for the AI’s limit.',
          'In this course, you will design context as a system: what to store, what to look up, what to summarize, when to refresh it and how to present it clearly.'
        ],
        diagrams: [
          {
            caption: 'A context system gives the AI the right material before it answers',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Student goal</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Gather context</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">AI</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Answer</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How is this different from prompt engineering?',
            content: 'Prompt engineering focuses on the wording and structure of your request. Context engineering looks wider: where the information comes from, what is remembered between chats, how chat history is managed, and how tools or agents update what the AI can see.'
          },
          {
            title: 'Why is more context not always better?',
            content: 'Every extra word costs time and space. Irrelevant facts compete with important instructions, old facts create contradictions, and very long context can hit the limit or hide details in the middle.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'The Four Context Jobs',
        tabs: [
          {
            title: 'Gather',
            content: '<p>Collect what the task needs: instructions, class notes or trusted sources, recent chat, saved facts and tool results.</p><ul class="lumora-points"><li>Ask what the AI must know to answer correctly.</li><li>Prefer current official sources over random ones.</li><li>Notice what is missing before the AI has to guess.</li></ul>'
          },
          {
            title: 'Select',
            content: '<p>Not every fact belongs in the AI’s view. Keep facts that help, and remove duplicates, old versions and distractions.</p><ul class="lumora-points"><li>A fact belongs if it could change the answer.</li><li>One current fact is better than two conflicting ones.</li><li>Keep the most useful material closest to the task.</li></ul>'
          },
          {
            title: 'Organize',
            content: '<p>Arrange the context so it is easy to use: clear headings, short summaries, labelled sources and a clear answer format.</p><ul class="lumora-points"><li>Separate lasting rules from details for this task.</li><li>Summarize long chats before they fill the space.</li><li>Say what format you want back.</li></ul>'
          },
          {
            title: 'Update',
            content: '<p>Context is not a one-time job. Update saved facts when things change, refresh live details and delete information you no longer need.</p><ul class="lumora-points"><li>Record where a fact came from and when it changed.</li><li>Replace outdated facts instead of keeping both versions.</li><li>Let students see and correct what is remembered.</li></ul>'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Prompt Only vs Prompt Plus Context',
        intro: 'Compare a short request with one that also brings the right information.',
        comparisons: [
          {
            weak: 'Help me make my history presentation.',
            strong: 'My presentation is on the causes of World War I for a 10-minute Year 10 history class. Use the attached class notes and assignment rubric. Return six slides with a title, two bullet points and speaker notes for each.',
            note: 'The stronger request gives the topic, audience, class notes, rubric and output format — the context needed for a useful presentation.'
          },
          {
            weak: 'Why is my app slow?',
            strong: 'My attendance app takes 8 seconds to show the class list. It is built with Python and SQLite on a laptop and should load in under 2 seconds. Find the likely cause, suggest one fix and explain it in under 150 words.',
            note: 'Debugging needs facts about the app and its limits. Without them, the AI can only list generic tips.'
          }
        ]
      },
      {
        type: 'challenge',
        badge: 'Challenge',
        title: 'Write a Context Brief',
        instruction: 'Your classmate asks an AI to “fix our project bug.” Before changing the words of the request, write a short context brief that tells the AI what it needs to know. Include the goal, the project or error details, one important rule and the output you want.',
        hint: 'Name the app or code, what goes wrong, one rule or source of truth, and the format you want back. Avoid vague phrases like “all relevant information.”',
        weakPrompt: 'Fix our project bug.',
        answerCheck: {
          minWords: 25,
          minCriteria: 3,
          criteria: [
            { label: 'Clear goal or task', any: ['fix', 'debug', 'diagnose', 'resolve', 'checkout', 'bug', 'project', 'solve', 'repair'], required: true },
            { label: 'Relevant project or error context', any: ['flask', 'python', 'database', 'app', 'stack', 'error', 'symptom', 'reproduce', 'log', '500', 'code', 'crash', 'project', 'website', 'assignment', 'button'], required: true },
            { label: 'Constraint or source of truth', any: ['constraint', 'must', 'source', 'policy', 'runbook', 'docs', 'budget', 'do not', 'without', 'keep', 'need', 'should', 'only', 'rule', 'offline', 'work'], required: true },
            { label: 'Desired output format', any: ['output', 'return', 'format', 'table', 'list', 'test', 'patch', 'steps', 'explanation', 'show', 'give', 'explain', 'code', 'answer'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'The words you use are only one part of what shapes an AI answer. What the AI can see matters too.',
          'More context is not always better — relevance, accuracy and freshness matter.',
          'A useful context brief gives the goal, relevant details, important rules and expected output.',
          'Good context must be looked after: updated, summarized, refreshed and trimmed.'
        ],
        skills: ['Writing a context brief', 'Framing the problem', 'Choosing what matters'],
        nextLesson: 'lesson-02'
      }
    ]
  },

  'lesson-02': {
    id: 'lesson-02',
    title: 'Prompt vs Context Engineering',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'Learn the difference between what you ask and what the AI can see when it answers.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Same Question, More Information',
        problem: 'Two students ask the exact same question: “Help me plan my study week.” The first AI gives a generic timetable. The second can see the student’s class timetable, exam date, assignment deadline and an earlier message saying they study best in the morning. The question is the same. The information around it is different.',
        objective: 'See how better wording and better information solve different problems.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Prompt only</h4>
              <p class="lumora-prompt-text">"Help me plan my study week."</p>
              <p class="lumora-compare-result">The AI has to guess your classes, deadlines, free time and how much you need to study.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Prompt plus context</h4>
              <p class="lumora-prompt-text">"Help me plan my study week."</p>
              <p class="lumora-compare-result">The AI can see your class timetable, exam date, assignment deadline and the message where you said you study best in the morning. It can build a plan that fits your real week.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Two Layers of the Same System',
        paragraphs: [
          'Prompt engineering is about what you ask and how you ask it: the task, rules, examples, tone and answer format. It answers the question, “How should I ask?”',
          'Context engineering is about what the AI can see when it answers: class notes, earlier chat, saved preferences, rules and facts from trusted sources. It answers the question, “What information is available?”',
          'The two layers work together. Your question needs to be clear, but a clear question cannot fix missing or wrong information. Context can supply facts, but the AI still needs a clear task.'
        ],
        diagrams: [
          {
            caption: 'Your prompt sits inside a larger context system',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Rules + class notes</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Earlier chat + saved facts</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Your prompt</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Answer</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'When is the prompt the problem?',
            content: 'Fix the prompt first when the needed information is already there, but the task is unclear, the rules are missing or the answer format is not what you wanted. For example: “Make it shorter” could become “Rewrite this paragraph in two sentences for my teacher.”'
          },
          {
            title: 'When is the problem really context?',
            content: 'Look at context when your question is clear but the AI is missing facts, uses an old source, forgets earlier details, sees two conflicting versions or runs out of space.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Check What Is Missing',
        intro: 'Each request below fails for a different reason. Decide whether better wording or better context is the main fix.',
        comparisons: [
          {
            weak: 'Instruction: “Summarize Chapter 5 for tomorrow’s class.”',
            strong: 'Context fix: give the AI Chapter 5, the teacher’s instructions and the earlier message naming the three topics to focus on. Now the same instruction produces a useful summary.',
            note: 'The instruction was already clear. What was missing was the source material and the teacher’s focus.'
          },
          {
            weak: 'Instruction: “Make this shorter.”',
            strong: 'Prompt fix: “Rewrite my paragraph in two sentences for my teacher, keeping the deadline and the main idea.”',
            note: 'No outside information is missing. The wording just needs a clear goal, limit and format.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'What Each Layer Owns',
        tabs: [
          {
            title: 'What the prompt controls',
            content: '<ul class="lumora-points"><li>The role and task you give the AI</li><li>Clear rules and examples</li><li>Answer format and tone</li><li>How to break a task into steps</li></ul><p>Use the prompt to make your request clear and easy to follow.</p>'
          },
          {
            title: 'What context controls',
            content: '<ul class="lumora-points"><li>Which class notes or trusted sources are looked up</li><li>What earlier chat is kept, summarized or removed</li><li>What study preferences and facts are saved between chats</li><li>How live information and tool results enter the chat</li><li>How old or conflicting facts are handled, and how much fits</li></ul>'
          },
          {
            title: 'Where they meet',
            content: '<p>Some rules belong in both places. A system prompt can set lasting rules and answer formats, while the context system makes sure the right sources are available. The prompt should point to the context, and the context should respect the rules in the prompt.</p>'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The AI Used Last Year’s Exam Rules',
        eyebrow: 'Student study assistant',
        scenarioTitle: 'A confident answer from an old handout',
        situation: 'A study assistant is asked, “How many attempts do we get on the final quiz?” The teacher changed the rule this term from one attempt to two. The assistant keeps saying one attempt because it can only find last year’s PDF, not the updated course page.',
        context: [
          { label: 'Prompt', value: '“Answer student questions using the course rules.”' },
          { label: 'Retrieved source', value: '2025 handout — one quiz attempt' },
          { label: 'Current source', value: '2026 course page — two attempts, not in the search index' },
          { label: 'Outcome', value: 'A confident but outdated answer' }
        ],
        question: 'If we changed the prompt to say “use the current rules,” would that fix it?',
        reveal: {
          whatHappened: 'The wording was fine. The context system was looking at an old document and never found the current course page. Better wording cannot fix information that was never available.',
          insight: 'A prompt can say which source should win, but the context system must first make that source available. Keeping sources up to date is part of context engineering.',
          practice: 'Add a date or version to each handout, update the search index when rules change, and tell the assistant to prefer the newest official course page.'
        }
      },
      {
        type: 'challenge',
        badge: 'Challenge',
        title: 'Tell the AI Where to Look',
        instruction: 'Rewrite the weak instruction so the AI knows where to find the course rules, which source wins if an old handout disagrees, and what to do if it cannot find the answer.',
        hint: 'Name a trusted source, say which version wins when sources disagree, and explain what the AI should tell the student when it cannot find an answer.',
        weakPrompt: 'Answer student questions using our course rules.',
        answerCheck: {
          minWords: 20,
          minCriteria: 3,
          criteria: [
            { label: 'Trusted source named', any: ['policy', 'knowledge base', 'database', 'document', 'docs', 'source', 'look up', 'retrieve', 'handbook', 'course page', 'website', 'syllabus', 'handout', 'teacher', 'class notes', 'rules page'], required: true },
            { label: 'Conflict or precedence rule', any: ['conflict', 'override', 'precedence', 'priority', 'newest', 'current', 'version', 'if the user claims', 'supersede', 'latest', 'most recent', 'newer', 'if an old', 'disagree', 'wins'], required: true },
            { label: 'Missing-information fallback', any: ['missing', 'unknown', 'not found', 'cannot find', 'escalate', 'ask', 'human', 'don’t guess', 'do not guess', 'uncertain', "don't guess", 'teacher', 'tell the student', 'say you don’t know'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'The prompt is what you ask. The context is what the AI can see when it answers.',
          'A clear question cannot fix missing, old or conflicting context.',
          'An answer can only be as useful as the information available to the AI.',
          'Before rewriting a prompt, check whether the AI has the facts and sources it needs.'
        ],
        skills: ['Checking what the AI can see', 'Comparing sources', 'Using the newest source'],
        nextLesson: 'lesson-03'
      }
    ]
  },

  'lesson-03': {
    id: 'lesson-03',
    title: 'Context Windows and Tokens',
    difficulty: 'Beginner',
    estimatedTime: '20–25 minutes',
    description: 'Learn how the space inside an AI’s context window works and how to share it wisely.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Token Budget',
        problem: 'An AI does not have unlimited room to read. Its context window is a fixed amount of space shared by instructions, chat history, class notes, saved study facts and the answer it is writing. If you fill it all with background, there is no room left for the answer.',
        objective: 'Read a context window budget and decide what to keep, trim and save room for.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Unplanned budget</h4>
              <p class="lumora-prompt-text">Paste every class note, the whole group chat and ten PDFs “just in case.”</p>
              <p class="lumora-compare-result">The window overflows. Older messages are cut off and the AI loses the instruction that mattered most.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Planned budget</h4>
              <p class="lumora-prompt-text">Instructions 2,000 · Chat history 3,000 · Class notes 5,000 · Saved facts 1,500 · Space for answer 4,500</p>
              <p class="lumora-compare-result">Every part has a purpose, and the remaining space protects the answer and follow-up questions.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Tokens and the Context Window',
        paragraphs: [
          'AI models read text in small pieces called tokens. A token can be a whole word, part of a word or a punctuation mark. Counts vary, but a rough guide is that 1,000 English words are about 1,300–1,500 tokens.',
          'The context window is the total amount of space the AI can read in one request. It includes the instructions, your message, earlier chat, class notes, saved facts, tool details and the answer being written.',
          'Because this space is shared, adding context has a real cost. A little useful context can improve an answer, but too much irrelevant material starts to push out important details and makes the answer slower.'
        ],
        diagrams: [
          {
            caption: 'One window shared by many parts',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Instructions</div>
                <div class="lumora-flow-step">Chat history</div>
                <div class="lumora-flow-step">Class notes</div>
                <div class="lumora-flow-step">Saved facts</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Context window</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Answer</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What happens when the window overflows?',
            content: 'Different systems handle overflow in different ways. They may reject the request, cut off the oldest messages, drop searched notes or summarize the chat. In every case, something you expected the AI to see can disappear — often the original instructions.'
          },
          {
            title: 'How much space should I save for the answer?',
            content: 'Save enough room for the longest useful answer plus a little space for follow-up questions. A short answer may need only a few hundred tokens, while a detailed explanation or code review may need thousands. Do not plan to use all the space for input.'
          }
        ]
      },
      {
        type: 'context-window',
        badge: 'Interactive Lab',
        title: 'Context Window Simulator',
        heading: 'Spend 16,000 Tokens Wisely',
        intro: 'A study assistant has a 16,000-token window. Adjust the four context blocks and watch how much space is left for the answer. Try filling the window, then trim it back.',
        mode: 'explore',
        capacity: 16000,
        gate: false
      },
      {
        type: 'learn',
        title: 'Budgeting Rules of Thumb',
        tabs: [
          {
            title: 'Count everything the AI reads',
            content: '<p>Count every input block, not just your question. Instructions, class notes and chat history often use far more tokens than the question itself.</p><ul class="lumora-points"><li>Use rough counts while planning, then check real usage.</li><li>Track the average and worst-case request size.</li><li>Include tool descriptions and examples in the count.</li></ul>'
          },
          {
            title: 'Trim in priority order',
            content: '<p>When space gets tight, cut the least useful material first:</p><ul class="lumora-points lumora-points--numbered"><li>Duplicate, old or irrelevant context</li><li>Long old chat and repeated tool output</li><li>Less useful notes and optional examples</li><li>Only then shorten lower-priority instructions — never silently drop core rules</li></ul>'
          },
          {
            title: 'Protect the answer',
            content: '<p>Saving response space stops the AI from starting an answer it cannot finish. Leave room for follow-up turns too, especially in a chat where history keeps growing.</p><p>If the answer must be long, summarize the input, split the task or write the answer in sections across steps.</p>'
          },
          {
            title: 'Position matters',
            content: '<p>AI models do not pay equal attention to every part of the window. Put lasting rules and the current task where they are easy to see, keep the most useful notes close to the question, and avoid burying important rules in the middle of a huge block of text.</p>'
          }
        ]
      },
      {
        type: 'challenge',
        badge: 'Challenge',
        title: 'Plan a Token Budget',
        instruction: 'A study assistant has a 16,000-token context window. Write a short budget plan covering instructions, chat history, class notes, saved study facts and space for the answer. Explain what you would trim first when the window starts to fill.',
        hint: 'Give rough token amounts, leave room for the answer, and name what you would trim first, such as old chat or irrelevant class notes.',
        weakPrompt: 'Put everything in the prompt.',
        answerCheck: {
          minWords: 25,
          minCriteria: 3,
          criteria: [
            { label: 'Names context categories', any: ['instructions', 'history', 'documents', 'memory', 'system prompt', 'conversation', 'retrieval', 'class notes', 'saved facts', 'chat history'], required: true },
            { label: 'Budget or token allocations', any: ['token', 'tokens', 'budget', 'allocate', 'allocation', 'capacity', '16,000', '16000'], required: true },
            { label: 'Response reserve or headroom', any: ['reserve', 'leave room', 'remaining', 'response', 'output', 'headroom', 'space for the answer', 'save room'], required: true },
            { label: 'Trimming priority', any: ['trim', 'summarize', 'remove', 'drop', 'prioritize', 'cut', 'compress', 'oldest', 'old chat'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'The context window is a shared space for instructions, chat history, class notes, saved facts and the answer.',
          'When the window overflows, details get cut off, so always save room for the answer.',
          'Trim duplicates, old material and less useful notes before shortening core instructions.',
          'Keep rules and key facts easy to see instead of buried in a long middle section.'
        ],
        skills: ['Planning a token budget', 'Choosing what to keep', 'Leaving room for the answer'],
        nextLesson: 'lesson-04'
      }
    ]
  },

  'lesson-04': {
    id: 'lesson-04',
    title: 'How AI Uses Context',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'See how the order of information, clear rules and extra noise change what an AI notices.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'What the AI Actually Sees',
        problem: 'An AI does not know your deadlines, preferences or class rules unless they are included in the context. Even when the right facts are there, their order, repetition and nearby noise affect how well the AI uses them.',
        objective: 'Decide which context deserves the most attention and explain why order matters.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Buried priority</h4>
              <p class="lumora-prompt-text">Six pages of class notes, then one line near the end: “The assignment must be handed in by Friday.”</p>
              <p class="lumora-compare-result">The important rule is surrounded by pages of other detail and is easy to miss.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Visible priority</h4>
              <p class="lumora-prompt-text">“Deadline (most important): Friday.” Then the task, then only the class notes that help.</p>
              <p class="lumora-compare-result">The rule is easy to see, clearly labelled and ready to use alongside the task.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Attention, Order and Interference',
        paragraphs: [
          'An AI reads the whole context and writes its answer one token at a time. Some parts of the context affect that answer more than others. The AI has no separate “importance button” — it picks up clues from the words, position, repetition and structure you provide.',
          'Four things matter in practice. Useful context helps, while irrelevant context distracts and uses space. Position matters: important rules and facts are easier to use near the start or close to the question than buried in the middle. Conflicts confuse the answer, so one trusted version beats two competing ones. Clear rules matter too: lasting instructions should not be overruled by a casual side comment.',
          'Good context makes the priority obvious to both a human reader and the AI: clear sections, helpful labels, the task near the top and noise removed.'
        ],
        diagrams: [
          {
            caption: 'What competes for the AI’s attention',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Main task</div>
                <div class="lumora-flow-step">Important rules</div>
                <div class="lumora-flow-step">Useful notes</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Noise</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Weaker answer</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why does ordering matter?',
            content: 'In long contexts, details in the middle can get less attention — often called the “lost in the middle” problem. Put lasting rules and the main task where they are easy to see, and keep the most important facts close to the question.'
          },
          {
            title: 'What if sources conflict?',
            content: 'Do not leave two conflicting facts for the AI to mix together. Remove the old source or state clearly which one wins, for example: “The current course page overrides old handouts.”'
          }
        ]
      },
      {
        type: 'context-priority',
        badge: 'Interactive Lab',
        title: 'Context Priority Triage',
        heading: 'Put the Most Important Context First',
        intro: 'A study assistant is planning three days of exam revision. Reorder the items so the task and hard limits appear first and the old club slogan stays last.',
        gate: true,
        gateMessage: 'Arrange the context in priority order before continuing.',
        scenario: 'Your study assistant is planning three days of revision for two exams. It can only focus on a limited amount of context, so order the items below from most to least important.',
        initialOrder: ['guides', 'task', 'style', 'constraints', 'saved_state', 'slogan'],
        expectedTop: ['task', 'constraints'],
        expectedLast: 'slogan',
        items: [
          { id: 'guides', label: 'Extra study tips', detail: 'Long lists of revision websites, videos and general advice.' },
          { id: 'task', label: 'Task and output format', detail: 'Plan a three-day revision timetable for two subjects and return a table with morning, afternoon and evening rows.' },
          { id: 'style', label: 'Optional tone preference', detail: 'Use a cheerful, encouraging tone in the plan.' },
          { id: 'constraints', label: 'Hard constraints', detail: 'Exam dates: May 3–5. Total study time: 6 hours. One subject must be reviewed in the morning.' },
          { id: 'saved_state', label: 'Saved study state', detail: 'Already scheduled: a maths tutor session on May 4 at 3 p.m. and a group quiz on May 3.' },
          { id: 'slogan', label: 'Old club slogan', detail: '“Study hard, dream big!” from a 2019 poster.' }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'The AI works out what matters from the words, structure, position and repetition in the context.',
          'Useful context helps. Irrelevant context distracts and takes up space.',
          'Put lasting rules and the current task where they are easy to see, not buried in a long middle section.',
          'If two facts conflict, make it clear which one is current and trusted.'
        ],
        skills: ['Ordering context', 'Setting priorities', 'Avoiding conflicting facts'],
        nextLesson: 'lesson-05'
      }
    ]
  }

});
