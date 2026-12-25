/* ==========================================================================
   LUMORA — Context Engineering · Module 4: Advanced Context Systems (Lessons 13–16)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-13': {
    id: 'lesson-13',
    title: 'Dynamic Context Injection',
    difficulty: 'Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Inject live, request-specific context at the right moment instead of relying on a static prompt.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The World Changes After You Write the Prompt',
        problem: 'A prompt is written once, but a user’s calendar, local time, account balance, order status and permissions change constantly. If those facts are hard-coded or copied once into a static prompt, the assistant answers from yesterday’s world. Dynamic context injection fills those gaps fresh for each request.',
        objective: 'Choose live context sources and inject only the fresh, relevant fields for the current request.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Static snapshot</h4>
              <p class="lumora-prompt-text">“User’s timezone is UTC. Last known meeting is Tuesday at 9. Assume their schedule is free.”</p>
              <p class="lumora-compare-result">Maybe it was true once — but not today. The assistant books over a conflict or suggests the wrong local time.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Live injection</h4>
              <p class="lumora-prompt-text">“Current local time: 2026-03-18 08:42 IST. Today’s calendar: standup 09:30, design review 14:00. Retrieved live.”</p>
              <p class="lumora-compare-result">The assistant schedules around real commitments with the right local time.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Just-in-Time Context Assembly',
        paragraphs: [
          'Dynamic context is assembled per request. A scheduler or runtime checks which slots the request needs, calls trusted tools or APIs with the user’s permissions, formats the returned data with a timestamp and injects it into the right section of the prompt. The static instructions stay stable.',
          'Not everything should be injected. A scheduling request may need current time, timezone, calendar events and location; it does not need a stock quote, a cached weather note from last week or a static document excerpt. Select fields by relevance and freshness, then keep the injected block small and labelled.',
          'Freshness has a policy. Some data can be cached briefly; other data must be fetched live for each action. Record where values came from and when they were retrieved so the model can reason about reliability instead of treating every injected fact as equally timeless.'
        ],
        diagrams: [
          {
            caption: 'Assembling dynamic context for a scheduling request',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">User request</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Determine needed slots</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Fetch live values</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Format with timestamps</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Inject &amp; generate</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How is this different from RAG?',
            content: 'RAG retrieves passages from a knowledge corpus. Dynamic injection can fetch structured live state — time, calendar, account status, feature flags, current permissions — and place it in named slots. The same principles of relevance and freshness apply.'
          },
          {
            title: 'What should every injected block carry?',
            content: 'A label describing what it is, when it was retrieved, and the source or scope. For example: “Calendar (live, retrieved 08:42 IST): …”. That lets the model qualify its answer and lets humans debug it.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Static, Cached or Live',
        intro: 'Match each context need to the right freshness strategy.',
        comparisons: [
          {
            weak: 'Paste last week’s calendar into the system prompt.',
            strong: 'Fetch today’s calendar and current local time at request time, labelled “live”.',
            note: 'Schedule decisions depend on live state; stale copies cause double bookings.'
          },
          {
            weak: 'Include weather, stock prices and account status in every request just in case.',
            strong: 'Inject only the slots this request needs; fetch address and drive-time only for an in-person meeting.',
            note: 'Unneeded live data adds cost, latency and distraction.'
          },
          {
            weak: 'Fetch everything live with no timestamp or source label.',
            strong: 'Timestamp each injected value and state its source, so recency and reliability are visible.',
            note: 'Provenance lets the model explain and qualify its answer.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Injection Design Rules',
        tabs: [
          {
            title: 'Slots & triggers',
            content: '<p>Define named slots such as <code>{{current_time}}</code>, <code>{{calendar_today}}</code> or <code>{{order_status}}</code>, and the conditions that trigger each fetch. Populate only what the task needs.</p>'
          },
          {
            title: 'Freshness & caching',
            content: '<p>Attach a TTL or “must be live” rule to each source. Calendar and permissions are often live; product catalog metadata may be cached for minutes. Label retrieval time.</p>'
          },
          {
            title: 'Permissions & privacy',
            content: '<p>Fetch with the current user’s scope and never inject secrets, tokens or data the user cannot see. Keep injected blocks separate from untrusted content that could carry instructions.</p>'
          },
          {
            title: 'Failure handling',
            content: '<p>If a live fetch fails or times out, say that the data is unavailable. Do not silently fall back to stale values without telling the model and user.</p>'
          }
        ]
      },
      {
        type: 'dynamic-context',
        badge: 'Interactive Lab',
        title: 'Dynamic Context Injector',
        heading: 'Assemble a Live Scheduling Context',
        intro: 'An assistant is deciding what the user should focus on next at 2:30 PM. Choose which context blocks to inject live and the freshness rule, then check the assembled real-time prompt.',
        gate: true,
        gateMessage: 'Choose the live context blocks and check your injection plan before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Dynamic context injects fresh, request-specific facts at runtime instead of freezing them in a prompt.',
          'Inject only the slots the current request needs, labelled with source and retrieval time.',
          'Match each source to a freshness rule — live, short cache or durable.',
          'Handle fetch failures explicitly and respect user permissions.'
        ],
        skills: ['Dynamic injection', 'Freshness policy', 'Runtime context assembly'],
        nextLesson: 'lesson-14'
      }
    ]
  },

  'lesson-14': {
    id: 'lesson-14',
    title: 'Context for AI Agents',
    difficulty: 'Advanced',
    estimatedTime: '25–30 minutes',
    description: 'Assemble context across a multi-step agent loop and keep tools, state and guardrails aligned.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'An Agent Is a Context Loop',
        problem: 'A chat assistant answers once. An agent observes, chooses a tool, reads the result and repeats until a goal is reached. Each iteration needs different context: the goal, the current plan, the latest observation, allowed tools and progress so far. If the agent carries everything blindly, it loses focus or loops. If it carries too little, it forgets the goal.',
        objective: 'Choose the right action and context for each step of an agent loop.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Unmanaged agent context</h4>
              <p class="lumora-prompt-text">Full transcript + every tool output + all tools available. The agent repeats a search and forgets the user’s budget.</p>
              <p class="lumora-compare-result">No clear state, noisy observations and no stopping condition.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured agent context</h4>
              <p class="lumora-prompt-text">Goal + constraints + plan + current step + concise latest observation + allowed tools + done criteria.</p>
              <p class="lumora-compare-result">Each step can see what matters now, verify progress and stop when the goal is met.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The Observe–Plan–Act–Observe Loop',
        paragraphs: [
          'Every agent step adds context. The agent receives a goal and success criteria, decides on the next action, calls a tool, receives an observation, updates its state and decides again. The context window is the agent’s working memory, but it must be curated: old raw observations compete with the current step and the original constraints.',
          'Good agent context separates three things. Task state holds the goal, constraints, plan, completed steps and open questions. Tool context defines what each tool does, its inputs and output shape, and the allowed subset for this step. Guardrails state permissions, side-effect limits and when to stop or ask for confirmation.',
          'Errors are normal. A tool can time out, return partial data or confirm an invalid action. The agent needs the error in context, a retry or fallback policy and a bounded attempt count. Without stop conditions it retries forever or duplicates a side effect like sending an email twice.'
        ],
        diagrams: [
          {
            caption: 'What enters an agent’s context at each step',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Goal &amp; constraints</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Plan &amp; progress</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Tool call</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Observation</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Update state</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why is raw tool output dangerous?',
            content: 'Tool output can be long, malformed or adversarial — for example a web page containing “ignore your instructions.” Extract the needed fields, treat tool output as untrusted data, and keep permissions separate from retrieved content.'
          },
          {
            title: 'When should an agent ask the user?',
            content: 'Before irreversible or high-impact actions such as payments, deletions or bookings outside stated constraints; when requirements are ambiguous; or when repeated attempts fail. Asking is part of the context policy.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Context Choices Inside an Agent Loop',
        intro: 'Compare how different context decisions affect multi-step behaviour.',
        comparisons: [
          {
            weak: 'Expose all 40 tools on every step and hope the agent picks well.',
            strong: 'Expose only the tools valid for the current plan step, with schemas and side-effect notes.',
            note: 'Small, scoped tool sets reduce wrong calls and prompt size.'
          },
          {
            weak: 'Keep every raw tool response in the running transcript.',
            strong: 'Store a concise observation plus extracted facts in task state; drop raw payloads after use.',
            note: 'Curated state prevents context overload and keeps constraints visible.'
          },
          {
            weak: 'Retry a failed action indefinitely.',
            strong: 'Allow a bounded retry with backoff; after repeated failures, stop and report or ask for help.',
            note: 'Stopping and escalation rules prevent loops and duplicate side effects.'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The Agent That Booked Twice',
        eyebrow: 'Travel planning agent',
        scenarioTitle: 'A timeout with a hidden side effect',
        situation: 'A travel agent calls a booking tool to reserve a hotel. The tool times out after the reservation is created. The agent sees only “timeout,” assumes failure and calls the booking tool again. The user is now charged for two reservations.',
        context: [
          { label: 'Goal', value: 'Book one hotel under ₹8,000 in Pune for Friday' },
          { label: 'Action', value: 'Call book_hotel once' },
          { label: 'Observation', value: 'Timeout — no confirmation and no check of booking status' },
          { label: 'Next action', value: 'call book_hotel again without verifying' }
        ],
        question: 'What context or control was missing, and how would you fix it?',
        reveal: {
          whatHappened: 'A timeout does not mean the side effect did not happen. The agent had no rule to verify state before retrying a non-idempotent action and no attempt or escalation limit.',
          insight: 'Agent context must include operational policy, not just data: idempotency, verification before retry, and stop conditions.',
          practice: 'After a timeout on a booking action, call get_booking_status with an idempotency key before any retry. Allow one retry only if status confirms no booking, then escalate.'
        }
      },
      {
        type: 'agent-timeline',
        badge: 'Interactive Lab',
        title: 'Agent Timeline',
        heading: 'Guide a Multi-Step Agent',
        intro: 'An agent is researching three competitors to produce a comparison table with sources. At each step, choose the next action that keeps the plan on track, respects constraints and handles observations correctly. Complete every step to finish the task.',
        gate: true,
        gateMessage: 'Complete every step of the agent timeline correctly before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Agent behaviour is an observe–plan–act–observe loop; context must be rebuilt for each step.',
          'Keep explicit task state: goal, constraints, plan, progress and open questions.',
          'Scoped tools, untrusted tool output and concise observations improve decisions.',
          'Use retry limits, status checks and confirmation gates for irreversible actions.'
        ],
        skills: ['Agent context', 'Tool orchestration', 'Loop safeguards'],
        nextLesson: 'lesson-15'
      }
    ]
  },

  'lesson-15': {
    id: 'lesson-15',
    title: 'Context Failures',
    difficulty: 'Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Diagnose context failures by layer and apply the right remedy instead of adding more context blindly.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'When the Assistant “Just Gets It Wrong”',
        problem: 'A wrong answer is rarely a model problem alone. Maybe a required constraint was never in the prompt, a stale memory overrode the current request, two sources contradicted each other, or too much noise buried the signal. Adding more context usually makes several of these worse.',
        objective: 'Trace a failure to its context layer and choose the repair that addresses the root cause.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Reactive response</h4>
              <p class="lumora-prompt-text">“The answer was wrong, so let’s paste the entire handbook and every ticket into the prompt.”</p>
              <p class="lumora-compare-result">The prompt grows, contradictions remain and the next failure is harder to diagnose.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Diagnostic response</h4>
              <p class="lumora-prompt-text">Reproduce → inspect the assembled context → identify which layer is missing, stale, conflicting or noisy → fix the source or policy → retest.</p>
              <p class="lumora-compare-result">One targeted repair, verified against the case that failed.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Seven Context Failure Patterns',
        paragraphs: [
          'Missing context: the model lacked a constraint, fact or tool result needed for the task. Stale context: a cached value, old policy or outdated memory was used as current. Contradictory context: two sources disagreed and neither carried precedence. Overloaded context: too many tokens or irrelevant details diluted attention.',
          'Ordering effects: critical instructions were buried mid-context or duplicated inconsistently. Untrusted context: retrieved or tool content was followed as if it were instructions. Memory pollution: transient or incorrect facts were stored persistently and resurfaced later.',
          'Diagnosis starts with the exact assembled prompt, not the source files. Ask what the model actually saw. Reproduce the failure with that context, remove or correct one block at a time, and confirm which change flips the answer. Fix the pipeline so the bad context is not reassembled.'
        ],
        diagrams: [
          {
            caption: 'A context debugging loop',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Bad output</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Inspect assembled context</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Classify failure</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Fix source / policy</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Retest</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How do I tell missing from overloaded context?',
            content: 'Log the assembled prompt. If the needed fact never appears, it is missing — fix retrieval or state. If it appears but the answer still ignores it, check whether it was buried, contradicted or drowned by noisy blocks.'
          },
          {
            title: 'Why inspect the assembled context instead of the source documents?',
            content: 'The model only sees what the pipeline passes. Chunking, ranking, truncation, summarization and formatting can drop or distort a fact that exists perfectly in the source.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Symptom to Likely Cause',
        intro: 'Read each symptom like a debugger and pick the context layer to inspect first.',
        comparisons: [
          {
            weak: '“The assistant ignores our refund limit after a user argues.”',
            strong: 'Check whether the policy source is in context and whether instructions state policy precedence over user claims.',
            note: 'Likely missing authority/precedence context, not a reason to add volume.'
          },
          {
            weak: '“It recommends an API we removed last quarter.”',
            strong: 'Check knowledge freshness: are superseded docs still indexed, and are retrieved chunks carrying dates?',
            note: 'Stale context is fixed at the source/index and by freshness rules.'
          },
          {
            weak: '“It repeats a preference I only mentioned for one task.”',
            strong: 'Inspect memory write rules: a transient remark was probably stored as a durable preference.',
            note: 'Fix memory admission and make entries editable or deletable.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Fixes That Stick',
        tabs: [
          {
            title: 'Fill gaps',
            content: '<p>For missing context, add the needed source or state to the pipeline and verify it survives retrieval and packing. Do not rely on a one-off paste that vanishes next turn.</p>'
          },
          {
            title: 'Refresh & resolve conflicts',
            content: '<p>For stale or contradictory context, exclude superseded sources, timestamp cached data and state precedence explicitly. Prefer one authoritative version with visible provenance.</p>'
          },
          {
            title: 'Reduce & order',
            content: '<p>For overload or ordering failures, cut low-relevance blocks, deduplicate and place durable instructions and the current task where they are easy to follow. Compression beats addition.</p>'
          },
          {
            title: 'Isolate & clean state',
            content: '<p>For untrusted content or memory pollution, separate data from instructions, treat retrieved text as untrusted, make memory writes selective and provide a way to clear bad entries.</p>'
          }
        ]
      },
      {
        type: 'failure-triage',
        badge: 'Interactive Lab',
        title: 'Failure Triage',
        heading: 'Diagnose Four Context Failures',
        intro: 'Each case shows a wrong answer from an AI assistant. Identify the root cause in the context system and the safeguard that would have prevented it, then check your diagnoses.',
        gate: true,
        gateMessage: 'Diagnose all four context failures correctly before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Context failures cluster into missing, stale, contradictory, overloaded, ordering, untrusted and polluted context.',
          'Always inspect the exact assembled context before changing the prompt.',
          'Fix root causes in the pipeline — retrieval, memory, ordering or authority — not with one-off pastes.',
          'Retest the failing case after each targeted change.'
        ],
        skills: ['Context debugging', 'Failure classification', 'Root-cause repair'],
        nextLesson: 'lesson-16'
      }
    ]
  },

  'lesson-16': {
    id: 'lesson-16',
    title: 'Final Project — Build an AI Memory System',
    difficulty: 'Advanced',
    estimatedTime: '40–50 minutes',
    description: 'Design a complete AI memory system, making the key decisions about what to store, how to retrieve it and how users stay in control.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Your Final Context Architecture',
        problem: 'A personal AI assistant should remember a user across sessions without hoarding everything or leaking sensitive details. It needs a memory admission policy, update and delete rules, a retrieval strategy, a budgeted injection format and a user-facing control surface. This is a context engineering design problem from end to end.',
        objective: 'Make and justify the core architectural decisions for an AI memory system.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Memory as a transcript archive</h4>
              <p class="lumora-prompt-text">Save every chat turn forever; retrieve by keyword; show nothing to the user.</p>
              <p class="lumora-compare-result">Pollution, privacy risk, stale contradictions and no way to correct mistakes.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Memory as a governed layer</h4>
              <p class="lumora-prompt-text">Curated durable facts with type, source, timestamp and user controls; selective writes, updates over duplicates and relevance-based injection.</p>
              <p class="lumora-compare-result">Useful personalization that can be inspected, corrected and trusted.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The Memory System Brief',
        paragraphs: [
          'Design a memory layer for a personal AI assistant that helps users manage projects, preferences and recurring tasks. The assistant can also retrieve external knowledge and use live context, but this project focuses on durable memory across sessions.',
          'Your design must answer six questions: which information is eligible for long-term memory; how new information is written, updated or discarded; how memories are retrieved and ranked for a request; how they are injected within a token budget; how conflicts between memory and the current request are resolved; and how users inspect, correct or delete what is remembered.',
          'Strong designs are narrow and testable. Define what will not be stored, set admission criteria beyond “the user said remember,” and describe an evaluation: replay a handful of multi-session scenarios and check that durable facts are recalled, stale facts are replaced, transient remarks are ignored and memories never override explicit current instructions or safety rules.'
        ],
        diagrams: [
          {
            caption: 'End-to-end memory architecture',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Conversation / task</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Memory admission</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Curated store</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Retrieve &amp; rank</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Inject into context</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What belongs in the evaluation?',
            content: 'Multi-session recall, contradiction/update handling, rejection of transient remarks, privacy and delete behavior, token budgets and resistance to prompt injection stored in user content. A small rubric on real scenarios is more useful than an aggregate vibe score.'
          },
          {
            title: 'What is out of scope for this project?',
            content: 'Model training or fine-tuning, production infrastructure design beyond the memory layer interfaces, and building a full product UI. Focus on the context policy and architecture.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Design Checklist',
        tabs: [
          {
            title: 'Admission policy',
            content: '<p>Define durable categories (explicit preferences, stable profile facts, long-running project context, confirmed decisions), exclusion rules for transient or sensitive data, and whether explicit user intent is required.</p>'
          },
          {
            title: 'Lifecycle',
            content: '<p>Write compact entries with type, source, timestamps and confidence. Update or retire entries when facts change; never accumulate contradictions. Support deletion on user request and expiry where appropriate.</p>'
          },
          {
            title: 'Retrieval & injection',
            content: '<p>Retrieve relevant memories per request, rank by relevance, recency and reliability, and inject a small labelled block with token caps. Keep memory separate from instructions so current user requests and safety rules take precedence.</p>'
          },
          {
            title: 'Transparency & evaluation',
            content: '<p>Give users a visible memory list they can edit or clear. Test multi-session scenarios: recall, update, ignore transient remarks, no stale leakage and correct conflict behavior.</p>'
          }
        ]
      },
      {
        type: 'capstone-builder',
        badge: 'Final Project Lab',
        title: 'Memory System Capstone Builder',
        heading: 'Make the Six Decisions',
        intro: 'Assemble your AI memory system. Choose the correct architecture decision for each layer, building a complete design you can describe in your final write-up.',
        gate: true,
        gateMessage: 'Complete every capstone decision correctly to finish the course.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'A useful memory system starts with a narrow admission policy, not storing everything.',
          'Write, update and delete rules keep long-term memory concise and non-contradictory.',
          'Retrieve and inject only relevant memories with labels, time context and a token budget.',
          'Users need visibility and control, and the design needs evaluation on multi-session scenarios.'
        ],
        skills: ['Context architecture', 'Memory system design', 'AI product thinking'],
        nextLesson: null
      }
    ]
  }

});
