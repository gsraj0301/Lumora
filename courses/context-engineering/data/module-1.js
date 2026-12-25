/* ==========================================================================
   LUMORA — Context Engineering · Module 1: Foundations (Lessons 01–04)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-01': {
    id: 'lesson-01',
    title: 'Introduction to Context Engineering',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'Understand why the information around a prompt matters as much as the wording of the prompt itself.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Missing Context Problem',
        problem: 'Two teams ask the same AI model to fix the same bug. One gets a vague guess; the other gets a precise fix. The prompt wording is similar — the difference is what else the model can see: project state, constraints, history and trusted sources.',
        objective: 'Explain what context engineering is and why it matters beyond writing a good prompt.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Prompt alone</h4>
              <p class="lumora-prompt-text">"Fix my app."</p>
              <p class="lumora-compare-result">Likely result: The model has to guess the stack, the error, the constraints and what a useful fix looks like.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Prompt plus context</h4>
              <p class="lumora-prompt-text">"Project: Flask + SQLite attendance app. Symptom: IntegrityError when a duplicate roll number is submitted. Constraint: reports must stay under 2 seconds. Return the likely cause, a patch and one pytest test."</p>
              <p class="lumora-compare-result">Likely result: A focused diagnosis grounded in the actual system and its boundaries.</p>
            </div>
          </div>
        `
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The Assistant That Forgot the Deployment Rules',
        eyebrow: 'RajOS engineering team',
        scenarioTitle: 'Same prompt, wrong environment',
        situation: 'A developer asks a coding assistant to prepare a release. The instruction says “Run the standard deployment steps.” The assistant suggests commands from a generic cloud tutorial. The project actually deploys with a custom CLI and requires a staging check first.',
        context: [
          { label: 'What was in the prompt', value: '“Run the standard deployment steps.”' },
          { label: 'What was missing', value: 'Deployment runbook, environment names, staging requirement and the custom CLI' },
          { label: 'What the model did', value: 'Filled the gap with likely-sounding generic steps' }
        ],
        prompt: 'Run the standard deployment steps.',
        question: 'Was this a prompting failure, a context failure, or both?',
        reveal: {
          whatHappened: 'The wording was clear, but the model had no access to the team’s deployment runbook or current environment state. It produced the most likely generic answer instead of the correct one for this project.',
          insight: 'Prompt engineering shapes the request. Context engineering designs everything the model can see when it answers: instructions, retrieved knowledge, history, memory and tool state.',
          practice: 'Before improving the wording, list the facts the model would need to answer correctly. That list is your context specification.'
        }
      },
      {
        type: 'understand',
        title: 'What Is Context Engineering?',
        paragraphs: [
          'Context engineering is the discipline of assembling the right information, instructions and state for an AI system at the moment it needs to act. A prompt is one part of that context; knowledge, conversation history, user memory, tool outputs and output format are often just as important.',
          'The goal is not to include everything. It is to include what changes the answer, leave out what distracts, and keep the context accurate, current and within the model’s budget.',
          'This course treats context as a designed system: you decide what to store, what to retrieve, what to summarize, when to refresh it, and how to present it.'
        ],
        diagrams: [
          {
            caption: 'A context system feeds the model before it answers',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">User goal</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Context assembly</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Model</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How is this different from prompt engineering?',
            content: 'Prompt engineering focuses on wording and structure of instructions. Context engineering zooms out to the whole information environment: what sources feed the prompt, what is remembered between sessions, how history is managed, and how tools and agents update state.'
          },
          {
            title: 'Why is more context not always better?',
            content: 'Every extra token adds cost and latency. Irrelevant facts compete with important instructions, stale facts create contradictions, and long contexts hit window limits or lose details in the middle.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'The Four Context Jobs',
        tabs: [
          {
            title: 'Gather',
            content: '<p>Collect the ingredients the task needs: instructions, user state, trusted knowledge, recent history, memory and tool results.</p><ul class="lumora-points"><li>Ask what the model must know to answer correctly.</li><li>Prefer authoritative, current sources over convenient ones.</li><li>Notice what is missing before the model has to guess.</li></ul>'
          },
          {
            title: 'Select',
            content: '<p>Not every fact belongs in the window. Filter for relevance, recency and reliability, and remove duplicates.</p><ul class="lumora-points"><li>A fact is relevant if it could change the answer.</li><li>Contradictory versions are worse than one missing fact.</li><li>Keep the highest-value material closest to the task.</li></ul>'
          },
          {
            title: 'Shape',
            content: '<p>Format context so the model can use it: clear sections, concise summaries, labelled sources and an explicit output contract.</p><ul class="lumora-points"><li>Separate durable rules from task-specific details.</li><li>Summarize long conversations before they crowd the window.</li><li>State the format you want back.</li></ul>'
          },
          {
            title: 'Maintain',
            content: '<p>Context is not static. Update memory when facts change, refresh live data, expire stale entries and remove sensitive material when it is no longer needed.</p><ul class="lumora-points"><li>Record the source and timestamp of important facts.</li><li>Replace outdated facts instead of piling up versions.</li><li>Let users inspect or correct what is remembered.</li></ul>'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Prompt-Only vs Context-Engineered',
        intro: 'Compare requests that rely on wording alone with requests that bring the right surrounding information.',
        comparisons: [
          {
            weak: 'Improve this lesson.',
            strong: 'You are editing a beginner lesson on context windows for university students. Keep the current objective, shorten the introduction to three sentences, and add one concrete example before the quiz. Return the revised lesson as Markdown.',
            note: 'The stronger request supplies audience, scope, source of truth, constraints and output format — the context needed to make a useful edit.'
          },
          {
            weak: 'Why is my report slow?',
            strong: 'This sales report runs in 42 seconds on a 2-million-row Postgres table. The query joins orders to customers, then filters by order_date in the WHERE clause. Find the likely bottleneck, propose one index, and explain the trade-off in under 150 words.',
            note: 'Debugging needs system state and evidence. Without it, the model can only list generic database tips.'
          }
        ]
      },
      {
        type: 'challenge',
        badge: 'Challenge',
        title: 'Write a Context Brief',
        instruction: 'Your team lead asks an AI assistant to “fix the checkout bug.” Before rewriting the prompt, write a short context brief that specifies what the assistant needs to know. Cover the goal, relevant project or error context, constraints and desired output.',
        hint: 'Name the app or stack and the symptom, state a constraint or source of truth, and define the response format. Avoid vague phrases like “all relevant information.”',
        weakPrompt: 'Fix the checkout bug.',
        answerCheck: {
          minWords: 25,
          minCriteria: 3,
          criteria: [
            { label: 'Clear goal or task', any: ['fix', 'debug', 'diagnose', 'resolve', 'checkout', 'bug'], required: true },
            { label: 'Relevant project or error context', any: ['flask', 'python', 'database', 'app', 'stack', 'error', 'symptom', 'reproduce', 'log', '500'], required: true },
            { label: 'Constraint or source of truth', any: ['constraint', 'must', 'source', 'policy', 'runbook', 'docs', 'budget', 'do not', 'without', 'keep'], required: true },
            { label: 'Desired output format', any: ['output', 'return', 'format', 'table', 'list', 'test', 'patch', 'steps', 'explanation'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Context engineering designs everything the model can see when it answers, not just the wording of the prompt.',
          'More context is not automatically better — relevance, accuracy and freshness matter.',
          'A useful context brief covers the goal, relevant state, constraints and expected output.',
          'Context must be maintained: updated, summarized, refreshed and trimmed.'
        ],
        skills: ['Context specification', 'Problem framing', 'Information triage'],
        nextLesson: 'lesson-02'
      }
    ]
  },

  'lesson-02': {
    id: 'lesson-02',
    title: 'Prompt vs Context Engineering',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'Separate the instruction layer from the wider information environment an AI system depends on.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Same Words, Different Information',
        problem: 'Two assistants receive the exact same request: “Help this customer with their return.” The first has no order details or policy. The second can see the current return policy, the order record and recent support messages. The wording did not change — the context did.',
        objective: 'Distinguish prompt engineering from context engineering and see how the two layers work together.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Prompt only</h4>
              <p class="lumora-prompt-text">"Help this customer with their return."</p>
              <p class="lumora-compare-result">The model asks generic questions or invents a typical return policy.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Prompt plus context</h4>
              <p class="lumora-prompt-text">"Help this customer with their return."</p>
              <p class="lumora-compare-result">The assistant sees order #4821, the current 30-day policy, a photo of the damaged item and the customer’s earlier message. It can answer accurately and cite the policy.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Two Layers of the Same System',
        paragraphs: [
          'Prompt engineering is about crafting the instruction: the role, task, constraints, examples and output format. It answers the question, “How should I ask?”',
          'Context engineering is about designing the information environment around that instruction: which documents are retrieved, what history is kept, what memory persists, how tool outputs are represented, and which rules take priority.',
          'The layers overlap. A system prompt is both an instruction and context. The practical difference is scope: prompt engineering improves one request, while context engineering builds a repeatable pipeline that supplies the right material to every request.'
        ],
        diagrams: [
          {
            caption: 'The prompt sits inside a larger context system',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">System rules</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Retrieved knowledge</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">History + memory</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Prompt</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'When should I focus on the prompt?',
            content: 'Fix the prompt first when the needed information is already present but the instruction is ambiguous, badly structured, missing a constraint or asking for the wrong output format.'
          },
          {
            title: 'When is the problem really context?',
            content: 'Look at context when the prompt is clear but the model lacks facts, sees stale or conflicting sources, forgets earlier decisions, retrieves irrelevant documents or runs out of budget.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Diagnose the Layer',
        intro: 'Each request below has one clear instruction but still fails. Decide whether better wording or better context is the main fix.',
        comparisons: [
          {
            weak: 'Instruction: “Summarize the Q3 report for the leadership team.”',
            strong: 'Context fix: attach the current Q3 report, name the leadership audience and include last quarter’s priorities. Now the same instruction produces a relevant summary.',
            note: 'The instruction was already clear. The missing ingredient was the document and audience context.'
          },
          {
            weak: 'Instruction: “Make it shorter.”',
            strong: 'Prompt fix: “Rewrite the paragraph in two sentences for a busy manager, keeping the budget figure and the deadline.”',
            note: 'No external information is missing. The wording simply needs a concrete target, constraint and format.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'What Each Layer Owns',
        tabs: [
          {
            title: 'Prompt engineering',
            content: '<ul class="lumora-points"><li>Role and task framing</li><li>Clear constraints and examples</li><li>Output format and tone</li><li>Step-by-step reasoning requests when useful</li></ul><p>Use it to make the instruction unambiguous and easy to follow.</p>'
          },
          {
            title: 'Context engineering',
            content: '<ul class="lumora-points"><li>Which knowledge sources are retrieved and when</li><li>What conversation history is kept or summarized</li><li>What user and project memory persists across sessions</li><li>How tool results and live state enter the window</li><li>How conflicts, freshness and token budgets are handled</li></ul>'
          },
          {
            title: 'Where they meet',
            content: '<p>System prompts define durable rules, few-shot examples shape behavior and output schemas constrain format. Treat these as shared interfaces: the prompt references context sources, and the context pipeline must honour the prompt’s priorities.</p>'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The Return Policy Disappeared',
        eyebrow: 'Customer support assistant',
        scenarioTitle: 'A polite answer with the wrong policy',
        situation: 'A store updates its return window from 14 days to 30 days. The support assistant’s prompt still says “Answer customer questions using our refund policy.” The assistant keeps giving 14-day answers because the only policy in its retrieval index is last year’s PDF.',
        context: [
          { label: 'Prompt', value: '“Answer customer questions using our refund policy.”' },
          { label: 'Retrieved source', value: '2024 policy PDF — 14-day window' },
          { label: 'Current source', value: '2026 policy page — 30-day window, not indexed' },
          { label: 'Outcome', value: 'Confident, polite and outdated answers' }
        ],
        question: 'If you rewrote the prompt to say “use the current policy,” would the problem be fixed?',
        reveal: {
          whatHappened: 'The instruction was fine. The context pipeline pointed at an outdated document and had no freshness check. Better wording cannot recover a fact that was never supplied correctly.',
          insight: 'A prompt can define how to resolve conflicts, but the context pipeline must first make the current authoritative source available. Source freshness is an engineering responsibility.',
          practice: 'Add a version and timestamp to every policy document, refresh the index when policies change, and instruct the assistant to prefer the newest authoritative version.'
        }
      },
      {
        type: 'challenge',
        badge: 'Challenge',
        title: 'Define the Context Contract',
        instruction: 'Rewrite the weak instruction so it defines where policy information comes from, which source wins when the user or an old document disagrees, and what the assistant should do when the information is missing.',
        hint: 'Your instruction should name a trusted source, set a precedence rule for conflicts, and say what happens when the answer cannot be found.',
        weakPrompt: 'Answer customer questions using our refund policy.',
        answerCheck: {
          minWords: 20,
          minCriteria: 3,
          criteria: [
            { label: 'Trusted source named', any: ['policy', 'knowledge base', 'database', 'document', 'docs', 'source', 'look up', 'retrieve', 'handbook'], required: true },
            { label: 'Conflict or precedence rule', any: ['conflict', 'override', 'precedence', 'priority', 'newest', 'current', 'version', 'if the user claims', 'supersede'], required: true },
            { label: 'Missing-information fallback', any: ['missing', 'unknown', 'not found', 'cannot find', 'escalate', 'ask', 'human', 'don’t guess', 'do not guess', 'uncertain', "don't guess"], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Prompt engineering shapes the instruction; context engineering designs the information environment around it.',
          'A clear prompt cannot compensate for missing, stale or conflicting context.',
          'Context rules should name trusted sources, resolve conflicts and define what happens when information is missing.',
          'Diagnose the layer before rewriting: is the information absent, or is the instruction unclear?'
        ],
        skills: ['Layer diagnosis', 'Context contracts', 'Source precedence'],
        nextLesson: 'lesson-03'
      }
    ]
  },

  'lesson-03': {
    id: 'lesson-03',
    title: 'Context Windows and Tokens',
    difficulty: 'Beginner',
    estimatedTime: '20–25 minutes',
    description: 'Learn how token budgets work and how to allocate context window space deliberately.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Token Budget',
        problem: 'A model does not have unlimited working memory. Its context window is a fixed token budget shared by instructions, conversation history, retrieved documents, memory and the response it is writing. If you spend the whole budget on background, there is no room left for the answer.',
        objective: 'Read a context window budget and decide what to keep, trim and reserve.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Unplanned budget</h4>
              <p class="lumora-prompt-text">Paste the full wiki, every chat message and ten PDFs “just in case.”</p>
              <p class="lumora-compare-result">The window overflows, older messages are truncated and the model loses the instruction that mattered most.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Designed budget</h4>
              <p class="lumora-prompt-text">Instructions 2,000 · History 3,000 · Retrieved docs 5,000 · Memory 1,500 · Reserve 4,500</p>
              <p class="lumora-compare-result">Every part has a purpose and the remaining space protects the response and follow-up turns.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Tokens and the Context Window',
        paragraphs: [
          'Language models process text as tokens — chunks that may be whole words, parts of words or punctuation. Token counts vary by model, but a rough estimate is that 1,000 English words are about 1,300–1,500 tokens.',
          'The context window is the total number of tokens the model can consider in one request. It includes the system instructions, user message, conversation history, retrieved passages, memory, tool definitions and the response being generated.',
          'Because the window is shared, adding context has a real cost. More input can improve accuracy up to a point, then irrelevant material starts competing with the important details and increasing latency and expense.'
        ],
        diagrams: [
          {
            caption: 'One window, many competing consumers',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Instructions</div>
                <div class="lumora-flow-step">History</div>
                <div class="lumora-flow-step">Documents</div>
                <div class="lumora-flow-step">Memory</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Context window</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What happens when the window overflows?',
            content: 'Different systems handle overflow differently: they may reject the request, truncate the oldest messages, drop retrieved passages or summarize history. In every case, content you assumed was present can disappear — often including the original instructions.'
          },
          {
            title: 'What is a safe response reserve?',
            content: 'Reserve enough room for the longest useful answer plus a little follow-up space. A short classification may need only a few hundred tokens; a code review or detailed report may need thousands. Never plan to use 100% of the window for input.'
          }
        ]
      },
      {
        type: 'context-window',
        badge: 'Interactive Lab',
        title: 'Context Window Simulator',
        heading: 'Spend 16,000 Tokens Wisely',
        intro: 'A support assistant has a 16,000-token window. Adjust the four context blocks and watch the budget for the response. Try overloading the window, then trim it back.',
        mode: 'explore',
        capacity: 16000,
        gate: false
      },
      {
        type: 'learn',
        title: 'Budgeting Rules of Thumb',
        tabs: [
          {
            title: 'Count the whole request',
            content: '<p>Estimate every input block, not just the user message. Instructions, retrieved chunks and history often use far more tokens than the question itself.</p><ul class="lumora-points"><li>Use rough token counts during design, then measure real usage.</li><li>Track the average and worst-case request size.</li><li>Include tool schemas and examples in the count.</li></ul>'
          },
          {
            title: 'Trim in priority order',
            content: '<p>When the budget gets tight, trim the least valuable material first:</p><ul class="lumora-points lumora-points--numbered"><li>Duplicate, outdated or irrelevant context</li><li>Verbose old conversation history and repeated tool output</li><li>Low-relevance documents and optional examples</li><li>Only then shorten lower-priority instructions — never silently drop core rules</li></ul>'
          },
          {
            title: 'Protect the response',
            content: '<p>A response reserve keeps the model from starting an answer it cannot finish. Leave headroom for follow-up turns too, especially in chat where history grows.</p><p>If the answer must be long, consider summarizing the input, splitting the task, or streaming sections across steps.</p>'
          },
          {
            title: 'Position matters',
            content: '<p>Models do not attend equally to every position. Put durable rules and the current task where they are easy to see, keep the most important retrieved evidence close to the question, and avoid burying critical constraints in the middle of a huge block.</p>'
          }
        ]
      },
      {
        type: 'challenge',
        badge: 'Challenge',
        title: 'Plan a Context Budget',
        instruction: 'A support assistant has a 16,000-token context window. Write a short budget plan covering instructions, conversation history, retrieved documents, memory and the response reserve. Explain what you would trim first if the window starts to fill.',
        hint: 'Give rough token allocations, keep room for the response, and name a trimming priority such as old history or irrelevant documents.',
        weakPrompt: 'Put everything in the prompt.',
        answerCheck: {
          minWords: 25,
          minCriteria: 3,
          criteria: [
            { label: 'Names context categories', any: ['instructions', 'history', 'documents', 'memory', 'system prompt', 'conversation', 'retrieval'], required: true },
            { label: 'Budget or token allocations', any: ['token', 'tokens', 'budget', 'allocate', 'allocation', 'capacity', '16,000', '16000'], required: true },
            { label: 'Response reserve or headroom', any: ['reserve', 'leave room', 'remaining', 'response', 'output', 'headroom'], required: true },
            { label: 'Trimming priority', any: ['trim', 'summarize', 'remove', 'drop', 'prioritize', 'cut', 'compress', 'oldest'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'The context window is a shared token budget for instructions, history, documents, memory and the response.',
          'Overflow causes truncation or dropped details, so plan a response reserve.',
          'Trim duplicate, stale and low-relevance material before shortening core instructions.',
          'Position matters: keep rules and key evidence visible rather than buried.'
        ],
        skills: ['Token budgeting', 'Context triage', 'Response planning'],
        nextLesson: 'lesson-04'
      }
    ]
  },

  'lesson-04': {
    id: 'lesson-04',
    title: 'How AI Uses Context',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'See how relevance, ordering, competing instructions and noise shape what a model notices.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'What the Model Actually Sees',
        problem: 'A model does not know your project, your priorities or your company’s rules unless they are in the context. Even when the right facts are present, ordering, repetition and conflicting instructions change what gets used. Context engineering is partly about designing for how attention works.',
        objective: 'Predict which context items deserve the highest priority and explain why ordering matters.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Buried priority</h4>
              <p class="lumora-prompt-text">Six pages of background, then one sentence near the end: “Never share customer emails.”</p>
              <p class="lumora-compare-result">The critical rule competes with pages of noise and is easy to miss or forget.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Visible priority</h4>
              <p class="lumora-prompt-text">“Privacy rule (highest priority): never reveal customer emails.” Then the task, then only the relevant background.</p>
              <p class="lumora-compare-result">The rule is prominent, labelled and easy to apply alongside the current request.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Attention, Order and Interference',
        paragraphs: [
          'A language model reads the whole context and predicts a response token by token. During that process, some parts of the context influence the output more than others. The model has no separate “importance field” — relevance is inferred from the content, position, repetition and structure you provide.',
          'Four practical forces matter. First, relevant context helps; irrelevant context dilutes attention and increases cost. Second, position matters: important rules and evidence are safer near the beginning or close to the question than buried in the middle. Third, contradictions confuse the model, so one authoritative version beats two plausible ones. Fourth, instruction hierarchy matters: durable system rules should clearly outrank casual user suggestions.',
          'Good context design makes the priority obvious to both a human reviewer and the model: clear sections, explicit labels, the task near the top and noise removed.'
        ],
        diagrams: [
          {
            caption: 'What competes for attention in a request',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Relevant task</div>
                <div class="lumora-flow-step">Key constraints</div>
                <div class="lumora-flow-step">Supporting evidence</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Noise</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Diluted response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why does ordering matter?',
            content: 'Long contexts can lose details in the middle — often called the “lost in the middle” problem. Put durable rules and the main task in clear, visible positions, and keep the most important evidence adjacent to the question.'
          },
          {
            title: 'What if sources conflict?',
            content: 'Do not leave two conflicting facts for the model to average. Remove the stale source or explicitly state a precedence rule: for example, “the current handbook overrides older tickets.”'
          }
        ]
      },
      {
        type: 'context-priority',
        badge: 'Interactive Lab',
        title: 'Context Priority Triage',
        heading: 'Put the Most Important Context First',
        intro: 'A travel assistant is planning a three-day Kyoto trip. Reorder the context items so the task and hard constraints are seen first and the irrelevant marketing slogan stays last.',
        gate: true,
        gateMessage: 'Arrange the context in priority order before continuing.',
        scenario: 'Your travel assistant is planning a three-day Kyoto trip. It can only focus on a limited amount of context, so order the items below from highest to lowest priority.',
        initialOrder: ['guides', 'task', 'style', 'constraints', 'saved_state', 'slogan'],
        expectedTop: ['task', 'constraints'],
        expectedLast: 'slogan',
        items: [
          { id: 'guides', label: 'Destination guides', detail: 'Long lists of temples, restaurants and neighbourhood notes.' },
          { id: 'task', label: 'Task and output format', detail: 'Plan a three-day Kyoto itinerary for two travellers and return a table with morning, afternoon and evening rows.' },
          { id: 'style', label: 'Optional tone preference', detail: 'Use an upbeat, friendly tone in the descriptions.' },
          { id: 'constraints', label: 'Hard constraints', detail: 'Dates: May 3–5. Total budget: $600. One traveller cannot walk more than 20 minutes at a time.' },
          { id: 'saved_state', label: 'Saved trip state', detail: 'Already booked: hotel near Kyoto Station and a tea ceremony on May 4 at 3 p.m.' },
          { id: 'slogan', label: 'Old marketing slogan', detail: '“Kyoto: where every street tells a story!” from a 2019 brochure.' }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Models infer relevance from content, structure, position and repetition rather than a separate importance score.',
          'Relevant context helps, irrelevant context dilutes attention and costs tokens.',
          'Put durable rules and the current task in visible positions; avoid burying critical details in long middles.',
          'Resolve conflicts explicitly instead of sending two competing versions.'
        ],
        skills: ['Attention-aware design', 'Context ordering', 'Conflict prevention'],
        nextLesson: 'lesson-05'
      }
    ]
  }

});
