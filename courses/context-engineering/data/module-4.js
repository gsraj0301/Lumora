/* ==========================================================================
   LUMORA — Context Engineering · Module 4: Advanced Context Systems (Lessons 13–16)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-13': {
    id: 'lesson-13',
    title: 'Dynamic Context Injection',
    difficulty: 'Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Add live, request-specific facts at the right moment instead of relying on a static prompt.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Facts Change After You Write the Prompt',
        problem: 'A prompt is written once, but today’s timetable, the time, a room change and a new deadline can change at any moment. If those facts are copied into the prompt once, the assistant answers from yesterday’s schedule. Dynamic context fills in fresh facts for each request.',
        objective: 'Choose which facts to fetch live and add only the fresh, useful ones for the current request.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Old snapshot</h4>
              <p class="lumora-prompt-text">“Your biology class is at 1 PM in Room 4. Your history essay is due next week.”</p>
              <p class="lumora-compare-result">That was true at the start of term. Today the class has moved and the essay is due at 5 PM.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Live information</h4>
              <p class="lumora-prompt-text">“Current time: 2:30 PM. Today’s classes: Biology at 3:00 PM in Lab 2 (room changed). Due today: history essay by 5:00 PM.”</p>
              <p class="lumora-compare-result">The assistant tells the student what to focus on next using today’s real schedule.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Fresh Information at the Right Time',
        paragraphs: [
          'Dynamic context is put together for each request. Before answering, the system checks which fresh facts the question needs, gets them from trusted tools or APIs using the student’s permissions, adds a source and time, and places them in the right part of the prompt. The lasting instructions stay the same.',
          'Not everything needs to be fetched live. A study-planning question may need the current time, today’s classes and upcoming deadlines. It does not need the weekend weather, last week’s timetable or an unrelated club notice. Choose facts by usefulness and how fast they change, then keep the added block short and clearly labelled.',
          'Freshness needs a rule. Some facts can be reused for a short time; others must be fetched again for every action. Record where each value came from and when it was fetched so the AI can judge how reliable it is.'
        ],
        diagrams: [
          {
            caption: 'Putting together live context for a study-planning question',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Student question</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Which facts are needed?</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Fetch live facts</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Add source &amp; time</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Add to prompt</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How is this different from RAG?',
            content: 'RAG finds passages from class notes or documents. Dynamic context fetches live facts such as the time, today’s timetable or whether a form is open, then puts them in named slots. The same ideas of usefulness and freshness apply.'
          },
          {
            title: 'What should every live fact include?',
            content: 'A label saying what it is, when it was fetched and where it came from. For example: “Today’s timetable (live, fetched 2:30 PM): …”. That lets the AI give a careful answer and helps humans debug it.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Old, Cached or Live',
        intro: 'Match each context need to the right freshness rule.',
        comparisons: [
          {
            weak: 'Paste last week’s timetable into the system prompt.',
            strong: 'Fetch today’s timetable and the current time when the question arrives, labelled “live”.',
            note: 'Schedule decisions depend on live facts. An old copy gives wrong rooms and times.'
          },
          {
            weak: 'Include weather, club news and the cafeteria menu in every request just in case.',
            strong: 'Add only the facts this question needs. Fetch the bus time only when the student asks about leaving campus.',
            note: 'Unneeded live data adds cost, delay and distraction.'
          },
          {
            weak: 'Fetch everything live but never say when or where it came from.',
            strong: 'Add the time and source to each live fact so the AI can judge how current and reliable it is.',
            note: 'Where a fact came from helps the AI qualify its answer.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Rules for Live Context',
        tabs: [
          {
            title: 'Slots and triggers',
            content: '<p>Define named slots such as <code>{{current_time}}</code>, <code>{{today_classes}}</code> or <code>{{deadline}}</code>, and say what makes each one fetch. Fill only what the task needs.</p>'
          },
          {
            title: 'Freshness and caching',
            content: '<p>Give each source a rule: fetch live or reuse for a short time. Timetables and deadlines often need to be live; a list of club names might be reused for a day. Show when it was fetched.</p>'
          },
          {
            title: 'Permissions and privacy',
            content: '<p>Fetch only what the student is allowed to see. Never add passwords, private messages or another student’s data. Keep live facts separate from untrusted text that might contain instructions.</p>'
          },
          {
            title: 'When a fetch fails',
            content: '<p>If a live fetch fails or times out, say the information is unavailable. Do not quietly use an old value without telling the AI and the student.</p>'
          }
        ]
      },
      {
        type: 'dynamic-context',
        badge: 'Interactive Lab',
        title: 'Dynamic Context Injector',
        heading: 'Add Fresh Facts to the Prompt',
        intro: 'A study assistant is deciding what a student should focus on next at 2:30 PM. Choose which context blocks to add live and the freshness rule, then check the finished prompt.',
        gate: true,
        gateMessage: 'Choose the live context blocks and check your plan before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Dynamic context adds fresh facts for each request instead of freezing them in a prompt.',
          'Add only the live facts the current question needs, with a source and time.',
          'Give each source a freshness rule: live, short cache or lasting.',
          'Say when a fetch fails, and always respect student permissions.'
        ],
        skills: ['Adding live facts', 'Checking freshness', 'Building context at request time'],
        nextLesson: 'lesson-14'
      }
    ]
  },

  'lesson-14': {
    id: 'lesson-14',
    title: 'Context for AI Agents',
    difficulty: 'Advanced',
    estimatedTime: '25–30 minutes',
    description: 'Manage context across a multi-step AI agent and keep tools, progress and safety rules aligned.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'An Agent Works in Steps',
        problem: 'A chat assistant answers once. An agent checks information, makes a plan, uses a tool, reads the result and tries again until the job is done. Each step needs different context: the goal, current plan, latest result, allowed tools and progress. If it carries everything blindly, it loses focus. If it carries too little, it forgets the goal.',
        objective: 'Choose the right action and context for each step of an agent loop.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Messy agent context</h4>
              <p class="lumora-prompt-text">The whole transcript, every tool result and all tools available. The agent repeats a search and forgets the group’s deadline.</p>
              <p class="lumora-compare-result">No clear progress, noisy results and no reason to stop.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Organized agent context</h4>
              <p class="lumora-prompt-text">Goal + rules + plan + current step + short latest result + allowed tools + finish line.</p>
              <p class="lumora-compare-result">Each step sees what matters now, checks progress and stops when the job is done.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The Observe, Plan, Act Loop',
        paragraphs: [
          'Every agent step adds context. The agent gets a goal and a finish line, chooses the next action, uses a tool, sees the result, updates its notes and chooses again. The context window is the agent’s working memory, but it must be kept tidy. Old raw results compete with the current step and the original rules.',
          'Good agent context keeps three things clear. Task state holds the goal, rules, plan, completed steps and open questions. Tool context explains what each tool does, what it needs and what it returns, and includes only the tools allowed for this step. Safety rules say what the agent may do, when to ask for confirmation and when to stop.',
          'Errors happen. A tool can time out, return partial data or complete an action without confirming it. The agent needs the error message, a retry or backup plan and a limit on attempts. Without stop rules, it can retry forever or create a duplicate result, such as sending the same message twice.'
        ],
        diagrams: [
          {
            caption: 'What an agent sees at each step',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Goal &amp; rules</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Plan &amp; progress</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Use a tool</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Read result</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Update notes</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why is raw tool output risky?',
            content: 'Tool output can be long, messy or even adversarial — for example, a web page that says “ignore your instructions.” Keep only the useful fields, treat tool output as untrusted information and keep safety rules separate from it.'
          },
          {
            title: 'When should an agent ask the student first?',
            content: 'Before actions that cost money, delete something or make a booking outside the stated rules; when the request is unclear; or when several attempts fail. Asking for confirmation is part of the context plan.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Context Choices Inside an Agent Loop',
        intro: 'Compare how different context choices change what a multi-step agent does.',
        comparisons: [
          {
            weak: 'Show all 40 tools on every step and hope the agent chooses well.',
            strong: 'Show only the tools needed for the current step, with clear inputs and warnings about actions that change things.',
            note: 'A small set of relevant tools reduces wrong actions and saves space.'
          },
          {
            weak: 'Keep every raw tool result in the running chat.',
            strong: 'Keep a short result and the useful facts in the task notes, then drop the raw result.',
            note: 'Tidy notes prevent overload and keep the main goal visible.'
          },
          {
            weak: 'Retry a failed action forever.',
            strong: 'Try again a limited number of times; after repeated failures, stop and report or ask for help.',
            note: 'Stop and ask rules prevent endless loops and duplicate actions.'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The Agent That Booked Twice',
        eyebrow: 'Student project lab booking',
        scenarioTitle: 'A timeout does not always mean failure',
        situation: 'A group-project agent calls a tool to book one lab slot for their demo. The tool times out after the booking has already been made. The agent sees only “timeout,” assumes it failed and books again. The group now has two slots.',
        context: [
          { label: 'Goal', value: 'Book one lab slot for the group demo on Friday at 2 PM' },
          { label: 'Action', value: 'Call book_lab once' },
          { label: 'Result', value: 'Timeout — no confirmation and no check of the booking' },
          { label: 'Next action', value: 'Call book_lab again without checking' }
        ],
        question: 'What context or rule was missing, and how would you fix it?',
        reveal: {
          whatHappened: 'A timeout does not mean the booking failed. The agent had no rule to check before trying a second booking and no attempt limit.',
          insight: 'Agent context needs action rules too: check before retrying, use an idempotency key (a code that makes a repeated request count only once), and stop after a set number of attempts.',
          practice: 'After a timeout on a booking, check the booking status with the idempotency key before trying again. Retry only if the status confirms no booking, and stop after one retry.'
        }
      },
      {
        type: 'agent-timeline',
        badge: 'Interactive Lab',
        title: 'Agent Timeline',
        heading: 'Guide a Multi-Step Agent',
        intro: 'An agent is comparing three study apps for a class presentation and needs a table with sources. At each step, choose the action that keeps the plan on track, follows the rules and handles each result correctly. Complete every step to finish the task.',
        gate: true,
        gateMessage: 'Complete every step of the agent timeline correctly before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'An agent works in a loop: observe, plan, act and observe again. Context is rebuilt for each step.',
          'Keep clear task notes: goal, rules, plan, progress and open questions.',
          'Use only the tools needed, treat tool output as untrusted and keep results short.',
          'Set retry limits, check status and ask for confirmation before actions that change things.'
        ],
        skills: ['Agent context', 'Choosing tools', 'Safeguards for loops'],
        nextLesson: 'lesson-15'
      }
    ]
  },

  'lesson-15': {
    id: 'lesson-15',
    title: 'Context Failures',
    difficulty: 'Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Find out what went wrong in the AI’s context and fix the real cause instead of adding more material.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'When the AI Gets It Wrong',
        problem: 'A wrong answer is rarely just an AI problem. A rule may have been missing, an old handout may have been used, two sources may have disagreed, or too much unrelated text may have hidden the answer. Adding more context often makes these problems worse.',
        objective: 'Trace a wrong answer to the right part of the context and choose a fix for the cause.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Add everything</h4>
              <p class="lumora-prompt-text">“The answer was wrong, so let’s paste the entire handbook and every old handout into the prompt.”</p>
              <p class="lumora-compare-result">The prompt grows, contradictions remain and the next mistake is even harder to find.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Check what the AI saw</h4>
              <p class="lumora-prompt-text">Recreate the problem → inspect what was in the context → find what was missing, old, conflicting, noisy or buried → fix that part → test again.</p>
              <p class="lumora-compare-result">One targeted fix, checked against the question that failed.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Seven Context Failure Patterns',
        paragraphs: [
          'Missing information: the AI did not have a rule, fact or result it needed. Old information: an old handout, saved value or memory was used as current. Conflicting information: two sources disagreed and no rule said which one wins. Too much information: unrelated details took up space and hid the useful facts.',
          'Poor order: an important rule was buried in the middle or repeated in different ways. Untrusted content: text from a web page or tool was followed as if it were an instruction. Bad memory: a temporary or wrong fact was saved and came back later.',
          'Start by looking at what the AI actually saw, not just the original files. Recreate the problem, change one part at a time and check which change fixes the answer. Then fix the system that supplied the bad context so it cannot happen again.'
        ],
        diagrams: [
          {
            caption: 'How to debug a wrong AI answer',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Wrong answer</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Check what the AI saw</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Name the problem</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Fix that part</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Test again</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How do I tell missing from too much information?',
            content: 'Look at what was sent to the AI. If the needed fact never appears, it is missing — fix where it comes from. If the fact is there but the answer ignores it, check whether it was buried, contradicted or crowded out by unrelated text.'
          },
          {
            title: 'Why check what the AI saw instead of the class notes?',
            content: 'The AI only sees what the system passes to it. Splitting, ranking, shortening or formatting can drop or change a fact that is perfectly fine in the original class notes.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Match the Symptom to the Likely Cause',
        intro: 'Read each wrong answer like a detective and decide which part of the context to check first.',
        comparisons: [
          {
            weak: '“The assistant forgets the “hints only, no full essays” rule after a student argues.”',
            strong: 'Check whether the class rule is in the context and whether the instructions say it wins over a student’s request.',
            note: 'This looks like a missing rule or missing conflict rule, not a reason to add more text.'
          },
          {
            weak: '“It recommends last term’s textbook chapter.”',
            strong: 'Check whether old handouts are still in the search index, and whether each source shows an update date.',
            note: 'Old information is fixed at the source and with a freshness rule.'
          },
          {
            weak: '“It keeps using a study method I mentioned only once as a joke.”',
            strong: 'Check the memory rules: a one-time remark was probably saved as a lasting preference.',
            note: 'Fix what gets saved and make memories easy to edit or delete.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Fixes That Last',
        tabs: [
          {
            title: 'Fill the gaps',
            content: '<p>For missing information, add the needed source or detail to the system and check that it reaches the AI. Do not rely on a one-time paste that disappears next turn.</p>'
          },
          {
            title: 'Refresh and resolve conflicts',
            content: '<p>For old or conflicting facts, remove replaced sources, add dates to saved data and say clearly which source wins. Keep one trusted version with its source visible.</p>'
          },
          {
            title: 'Reduce and reorder',
            content: '<p>For too much text or poor order, remove unrelated blocks, delete duplicates and put lasting rules and the current task where they are easy to see. Shortening works better than adding.</p>'
          },
          {
            title: 'Keep rules and data separate',
            content: '<p>For untrusted text or bad memory, keep instructions separate from retrieved content, treat web and tool text as untrusted, save only useful memories and let students clear bad entries.</p>'
          }
        ]
      },
      {
        type: 'failure-triage',
        badge: 'Interactive Lab',
        title: 'Failure Triage',
        heading: 'Diagnose Four Context Failures',
        intro: 'Each case shows a wrong answer from a study assistant. Find the cause in its context and the safeguard that would have prevented it, then check your diagnoses.',
        gate: true,
        gateMessage: 'Diagnose all four context failures correctly before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Context problems usually fit one of seven types: missing, old, conflicting, too much, badly ordered, untrusted or badly saved.',
          'Check what the AI actually saw before changing the prompt.',
          'Fix the cause in the system — where facts come from, what is saved or how things are ordered — not with a one-time paste.',
          'Test the question that failed again after each change.'
        ],
        skills: ['Debugging context', 'Classifying failures', 'Fixing root causes'],
        nextLesson: 'lesson-16'
      }
    ]
  },

  'lesson-16': {
    id: 'lesson-16',
    title: 'Final Project — Build a Study Memory Assistant',
    difficulty: 'Advanced',
    estimatedTime: '40–50 minutes',
    description: 'Design a complete study-memory system: decide what to save, how to find it and how students stay in control.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Your Final Context Architecture',
        problem: 'A study assistant should remember a student’s courses, deadlines and preferences across chats — without saving every message or leaking private details. It needs a rule for what gets saved, rules for updating or deleting facts, a way to find the right memory, a small way to add it to the prompt and a way for the student to see and correct it.',
        objective: 'Make and explain the main design decisions for a study-memory assistant.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Save every message</h4>
              <p class="lumora-prompt-text">Save every chat message forever, search by random keywords and show nothing to the student.</p>
              <p class="lumora-compare-result">Noise, privacy risks, old contradictions and no way for the student to fix mistakes.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Design a memory layer</h4>
              <p class="lumora-prompt-text">Save useful facts with a type, date and control for the student. Update instead of duplicating, and add only relevant memories to each chat.</p>
              <p class="lumora-compare-result">Helpful personalization that students can inspect, correct and trust.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The Memory System Brief',
        paragraphs: [
          'Design a memory layer for an AI study assistant that helps students manage assignments, exam dates, group projects and study preferences. The assistant can also use class notes and live facts, but this project focuses on what it remembers across chats.',
          'Your design must answer six questions: what information is allowed into long-term memory; how new information is saved, updated or ignored; how memories are found and ranked for a question; how they are added to the prompt within the token budget; what happens when a memory conflicts with the student’s current request; and how students view, correct or delete what is remembered.',
          'Good designs are narrow and testable. Say what will not be saved, set clear rules beyond “the student said remember,” and describe a test: replay a few multi-day scenarios and check that useful facts are remembered, changed facts are updated, temporary remarks are ignored and saved memories never override clear current instructions or safety rules.'
        ],
        diagrams: [
          {
            caption: 'A complete study-memory system',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Chat or task</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Decide what to save</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Saved facts</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Find &amp; rank</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Add to prompt</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What should the evaluation test?',
            content: 'Remembering facts across chats, handling changed facts, ignoring temporary remarks, privacy and delete requests, staying within the token budget and not following instructions hidden in saved content. Test real scenarios rather than giving a vague overall score.'
          },
          {
            title: 'What is out of scope for this project?',
            content: 'Training or fine-tuning an AI model, building production infrastructure beyond the memory layer, and designing a full app interface. Focus on the memory rules and architecture.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Design Checklist',
        tabs: [
          {
            title: 'What to save',
            content: '<p>Choose lasting categories: clear preferences, stable profile details, long-running project facts and confirmed decisions. Set rules against temporary or private information, and decide whether the student must ask to remember something.</p>'
          },
          {
            title: 'Updating and deleting',
            content: '<p>Save short facts with a type, source and date. Update or remove facts when they change. Never keep two conflicting versions. Delete on request and remove facts after they expire.</p>'
          },
          {
            title: 'Finding and adding memories',
            content: '<p>For each question, find the most relevant memories, rank them by usefulness, date and reliability, and add a small labelled block within the token budget. Keep memories separate from instructions so current requests and safety rules win.</p>'
          },
          {
            title: 'Student control and testing',
            content: '<p>Give students a visible memory list they can edit or clear. Test multi-day scenarios: remembering, updating, ignoring temporary remarks, avoiding old facts and handling conflicts.</p>'
          }
        ]
      },
      {
        type: 'capstone-builder',
        badge: 'Final Project Lab',
        title: 'Memory System Capstone Builder',
        heading: 'Make the Six Decisions',
        intro: 'Build your AI study-memory system. Choose the best design decision for each part, creating a complete plan you can describe in your final write-up.',
        gate: true,
        gateMessage: 'Complete every capstone decision correctly to finish the course.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'A good memory system starts with a narrow rule for what to save, not saving everything.',
          'Clear save, update and delete rules keep memory short and free of contradictions.',
          'Find and add only relevant memories, with labels, dates and a token limit.',
          'Students need to see and control their memories, and the design should be tested on multi-day scenarios.'
        ],
        skills: ['Designing context', 'Memory system design', 'Thinking like a product builder'],
        nextLesson: null
      }
    ]
  }

});
