/* ==========================================================================
   LUMORA — Prompt Engineering · Module 4: Real-World Applications (Lessons 12–16)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-12': {
    id: 'lesson-12',
    title: 'Practical Challenges',
    difficulty: 'Intermediate',
    estimatedTime: '25–30 minutes',
    description: 'Apply everything you have learned to combined, real-world prompting scenarios.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Putting the Pieces Together',
        problem: 'Real requests rarely arrive neatly labeled as Role, Task or Context. They show up as "help me handle this email", "plan our event" or "making sense of this feedback" — and you have to decide which components matter, in what order, with which constraints.',
        objective: 'Choose and combine prompt components for messy real-world scenarios.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Help me handle a difficult email from my landlord."</p>
              <p class="lumora-compare-result">Likely result: Generic conflict-resolution advice instead of a reply you can actually send.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Act as a calm tenant-advocacy writer. Draft a short, polite email to my landlord asking them to confirm when the bathroom leak will be repaired, since I reported it six days ago and sent one follow-up. Keep it firm but not hostile, under 120 words, and leave a place to include my preferred repair times this week."</p>
              <p class="lumora-compare-result">Likely result: A ready-to-edit reply grounded in facts, tone and the outcome you need.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'A Prompt Is a Decision, Not a Form',
        paragraphs: [
          'The five-part framework is a menu, not a checklist. For some scenarios the role is the most useful lever; for others you need tight constraints or a specific output format. Experienced prompters look at the outcome first, then ask which components would change it.',
          'Messy scenarios often hide the real task. "Help me with my event" might mean write a flyer, build a budget, plan a schedule or draft an announcement. Name the deliverable first, then add the situation and limits that make it usable.',
          'Combined prompts still need a clear main action. When you add role, context and constraints, keep the task sentence easy to find. Then audit the whole prompt for conflicts, missing information and overload before sending it.'
        ],
        diagrams: [
          {
            caption: 'Choosing components for a scenario',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Scenario</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Deliverable</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Choose Components</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Audit Prompt</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How do I start from a messy request?',
            content: 'Write one sentence: "The deliverable I need is ___ for ___ so they can ___." That quickly reveals the task, audience and goal. Then add only the constraints and context that protect those three details.'
          },
          {
            title: 'What should I do first if a response is still weak?',
            content: 'Check whether the prompt named the deliverable and audience. If not, fix those before adding more role or detail. If both are clear, tighten constraints or give one concrete example of the desired output.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Applied Prompt Pairs',
        intro: 'Notice which components carry the biggest weight in each everyday scenario.',
        comparisons: [
          {
            weak: 'Reply to an unhappy customer.',
            strong: 'Act as a support agent for a small online store. Write a 90-word reply to a customer whose order arrived two days late. Apologize briefly, explain that the parcel was delayed at the regional depot, and offer either a full refund or a 20 percent discount on the next order. Do not make promises about future delivery dates.',
            note: 'Role, context, length and output constraints turn a blank "reply" into a specific, reliable draft.'
          },
          {
            weak: 'Plan a weekend trip.',
            strong: 'Create a Saturday day plan for two students visiting a nearby coastal town by train. Budget: under 40 dollars each. Include morning, afternoon and evening blocks with travel times, one free activity and one backup indoor option if it rains. Present it as a three-row table.',
            note: 'Audience, budget, logistics, a conditional backup and output format create a plan that can actually be followed.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'A Reusable Approach',
        tabs: [
          {
            title: 'Common scenario types',
            content: `
              <ul class="lumora-points">
                <li><strong>Writing:</strong> emails, messages, announcements — role, audience, tone and length matter most.</li>
                <li><strong>Planning:</strong> schedules, trips, events — context, constraints and output format matter most.</li>
                <li><strong>Analysis:</strong> feedback, reports, data — task, scope and evidence rules matter most.</li>
                <li><strong>Learning:</strong> explanations, study guides — role, context, depth and format matter most.</li>
              </ul>
            `
          },
          {
            title: 'All-in-one R-T-C-C-O builder',
            content: `
              <p>When a scenario matters, assemble the full framework cleanly:</p>
              <pre class="lumora-code">Role: Act as a volunteer coordinator
Task: Draft a 120-word announcement for a campus cleanup
Context: Saturday 9am-12pm; meet at the east gate;
         gloves and bags provided; sign-up required
Constraints: Friendly and urgent; mention sign-up deadline;
             no more than 120 words
Output: Subject line + 3 short paragraphs + sign-up link placeholder</pre>
              <p>Leave out any row that does not change the result.</p>
            `
          },
          {
            title: 'Diagnose, then revise',
            content: `
              <p>When a response disappoints, match the symptom to a fix.</p>
              <div class="lumora-table-wrap">
                <table class="lumora-data-table">
                  <thead><tr><th>Symptom</th><th>Likely Missing Component</th></tr></thead>
                  <tbody>
                    <tr><td>Generic or off-target</td><td>Context / audience</td></tr>
                    <tr><td>Wrong approach or voice</td><td>Role / tone</td></tr>
                    <tr><td>Too long or scattered</td><td>Constraints / scope</td></tr>
                    <tr><td>Hard to use or scan</td><td>Output format</td></tr>
                    <tr><td>Unclear action</td><td>Task definition</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            title: 'Practice routine',
            content: `
              <ol class="lumora-points lumora-points--numbered">
                <li>Pick one real request you actually need to send or solve.</li>
                <li>Name the deliverable and audience in one sentence.</li>
                <li>Add only the components that change the answer.</li>
                <li>Audit for conflicts, vague words and overload.</li>
                <li>Evaluate the response and make one targeted revision.</li>
              </ol>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Full Framework Builder',
        intro: 'Use every component on a real scenario. Skip or simplify parts that do not serve your goal.',
        fields: ['scenario', 'role', 'task', 'context', 'constraints', 'output'],
        fieldLabels: {
          scenario: 'Scenario',
          role: 'Role',
          task: 'Task',
          context: 'Context',
          constraints: 'Constraints',
          output: 'Output Format'
        },
        fieldPlaceholders: {
          scenario: 'e.g., Ask a professor to review a draft',
          role: 'e.g., Act as a supportive writing tutor',
          task: 'e.g., Review my introduction and suggest two improvements',
          context: 'e.g., First-year student; draft attached; focus on thesis clarity',
          constraints: 'e.g., Keep feedback under 150 words; do not rewrite it for me',
          output: 'e.g., Two bullet points, then one example opening sentence'
        },
        exampleResponse: 'Example illustration: The assembled prompt turns an everyday scenario into a clear request with the right perspective, background, boundary and output shape. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Coordinate the Cleanup Event',
        instruction: 'Rewrite this vague request into a complete prompt for a campus cleanup event. Include a clear task, audience, useful context, constraints and an output format.',
        hint: 'Decide what deliverable you need first — a flyer, announcement, schedule or checklist. Then add the event details and limits that make it usable.',
        weakPrompt: 'Help me plan the campus cleanup event on Saturday.',
        answerCheck: {
          minWords: 20,
          minCriteria: 5,
          criteria: [
            { label: 'Clear task', any: ['create', 'write', 'draft', 'design', 'plan', 'produce', 'make', 'develop', 'outline'], required: true },
            { label: 'Audience', any: ['students', 'volunteers', 'staff', 'faculty', 'audience', 'for a', 'for an', 'campus community', 'participants'], required: true },
            { label: 'Event context', any: ['saturday', 'campus', 'cleanup', 'event', 'date', 'time', 'location', 'goal', 'context', 'details'], required: true },
            { label: 'Constraints', any: ['limit', 'under ', 'within ', 'avoid', 'must', 'only ', 'no more than', 'at most', 'words', 'include', 'constraints'], required: true },
            { label: 'Output format', any: ['flyer', 'announcement', 'schedule', 'checklist', 'table', 'list', 'bullets', 'format', 'output', 'sections'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Real-world requests require choosing the components that change the outcome.',
          'Name the deliverable first, then add audience, context, limits and format.',
          'Match the symptom of a weak response to the missing component.',
          'Audit combined prompts for conflicts and overload before sending.'
        ],
        skills: ['Applied prompting', 'Prompt design', 'Scenario analysis'],
        nextLesson: 'lesson-13'
      }
    ]
  },

  'lesson-13': {
    id: 'lesson-13',
    title: 'Prompting for Coding',
    difficulty: 'Intermediate to Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Write precise prompts for generating, fixing and reviewing code.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Code Needs a Contract',
        problem: 'Code prompts fail when the model has to guess your language, version, input shape, expected behavior or edge cases. A useful coding prompt reads like a small specification: environment, task, requirements, examples and tests.',
        objective: 'Write coding prompts that include environment details, input/output contracts and verification checks.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Write a function to format prices."</p>
              <p class="lumora-compare-result">Likely result: Some language, some currency assumption and a formatting choice that may not match your app.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Write a Python 3.11 function format_price(cents: int, currency: str = 'USD') -> str. Return values like 1250 with 'USD' → '$12.50' and 0 with 'EUR' → '€0.00'. Raise ValueError for negative cents or unsupported currency. Use only the standard library and include three pytest cases."</p>
              <p class="lumora-compare-result">Likely result: A focused function with a known interface, clear edge cases and tests you can run immediately.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Specify, Then Generate',
        paragraphs: [
          'A coding prompt works best as a mini specification. Name the language and version, the exact function or file involved, the inputs and outputs, the behavior for edge cases and any libraries you can or cannot use.',
          'For debugging, include the failing code, the expected result, the actual result or error message, and what you have already tried. Include enough of the surrounding code to be meaningful, but trim unrelated parts.',
          'Ask for verification alongside the code: example calls, unit tests or a short list of cases the solution should handle. Always run generated code yourself — model answers can be plausible but incorrect.'
        ],
        diagrams: [
          {
            caption: 'From specification to verified code',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Environment</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Input/Output</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Edge Cases</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Code</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Tests</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How much code should I include?',
            content: 'Include the smallest complete example that shows the problem: imports, the function or class, and a minimal call or error traceback. Remove unrelated files and sensitive values. If the code is long, describe the relevant flow and quote only the failing part.'
          },
          {
            title: 'How do I ask for a fix without begging for a rewrite?',
            content: 'State a scope: "Fix the bug with the smallest change; keep the existing function signature and comments." That prevents a whole-file rewrite when you only need one line corrected.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Code Prompt Comparisons',
        intro: 'See how environment, error details and expected behavior sharpen coding prompts.',
        comparisons: [
          {
            weak: 'My JavaScript function does not work, fix it.',
            strong: 'This JavaScript function in a browser app should debounce search input by 300ms, but it runs on every keystroke. Environment: vanilla JS, no libraries. Expected: handler called once, 300ms after typing stops. Actual: handler called per keystroke. Show the corrected function and explain the changed line in one sentence.',
            note: 'Runtime, expected behavior, actual behavior and scope let the model locate the bug instead of guessing.'
          },
          {
            weak: 'Write a regex for an email.',
            strong: 'Write a JavaScript regex that validates a simple company email: one or more letters, digits, dots or underscores before @, then a company domain ending in .com or .org. Do not attempt full RFC email validation. Provide four test cases: two valid and two invalid.',
            note: 'Naming the language, acceptable scope and test cases makes the result checkable and avoids over-engineered patterns.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Coding Prompt Patterns',
        tabs: [
          {
            title: 'Specify the environment',
            content: `
              <ul class="lumora-points">
                <li>Language and version: Python 3.11, Node 20, TypeScript 5.</li>
                <li>Runtime or framework: browser, Django, React 18.</li>
                <li>Allowed libraries and restrictions: standard library only, no new dependencies.</li>
                <li>Existing code conventions: keep the function signature, use async/await.</li>
              </ul>
            `
          },
          {
            title: 'Describe the input/output contract',
            content: `
              <p>State types, shapes and return behavior.</p>
              <pre class="lumora-code">Function: group_by_status(rows: list[dict]) -> dict[str, list[dict]]
Input: rows have keys "id", "status" ("open" | "closed" | "pending")
Output: { "open": [...], "closed": [...], "pending": [...] }
Missing status values should be grouped under "unknown".
Do not mutate the input list.</pre>
            `
          },
          {
            title: 'Edge cases and tests',
            content: `
              <ul class="lumora-points">
                <li>Empty input, missing fields, duplicates, invalid types.</li>
                <li>Boundary values: zero, negative numbers, very long strings.</li>
                <li>Ordering and performance expectations.</li>
                <li>Ask for test cases: "Include three pytest tests covering empty input, a normal case and a duplicate."</li>
              </ul>
            `
          },
          {
            title: 'Debugging prompts',
            content: `
              <pre class="lumora-code">Goal: Fix the failing test below with the smallest code change.
Environment: Python 3.12, pytest, no third-party packages.
Expected: calculate_discount(100, 20) returns 80
Actual: returns 100
Traceback: (paste short error)
Current code: (paste relevant function)
I already tried: (one or two attempts)
Return: corrected function + one-sentence explanation</pre>
              <p>Paste only the relevant code and never include real secrets or private data.</p>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Coding Prompt Builder',
        intro: 'Write a coding prompt as a compact specification. Include the environment, exact requirements, edge cases and verification.',
        fields: ['language_version', 'task', 'requirements', 'edge_cases', 'tests'],
        fieldLabels: {
          language_version: 'Language and Version',
          task: 'Task',
          requirements: 'Requirements and Contract',
          edge_cases: 'Edge Cases',
          tests: 'Tests or Checks'
        },
        fieldPlaceholders: {
          language_version: 'e.g., Python 3.11, standard library only',
          task: 'e.g., Write a function that merges meeting intervals',
          requirements: 'e.g., Input: list of (start, end) integers; return merged sorted list; do not mutate input',
          edge_cases: 'e.g., Empty list, touching intervals [1,3],[3,5], fully contained intervals',
          tests: 'e.g., Include 4 pytest cases covering those edge cases'
        },
        exampleResponse: 'Example illustration: The assembled prompt turns a coding request into a precise, testable specification. Generated code should still be run and reviewed before use. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Fix the Failing Function',
        instruction: 'Rewrite this vague debugging request into a coding prompt that includes environment, expected vs actual behavior, the relevant code context and a check for the fix.',
        hint: 'Name the language and version, show a small reproducible example, say what the function should return, and ask for a test or example call.',
        weakPrompt: 'My function removes duplicates from a list but it does not work. Help me fix it.',
        answerCheck: {
          minWords: 30,
          minCriteria: 5,
          criteria: [
            { label: 'Environment or language', any: ['python', 'javascript', 'java', 'typescript', 'c++', 'c#', 'ruby', 'golang', 'rust', 'node', 'version', 'environment', 'browser'], required: true },
            { label: 'Expected behavior', any: ['expected', 'should return', 'should produce', 'supposed to', 'expected output', 'want it to'], required: true },
            { label: 'Actual behavior', any: ['actual', 'instead', 'returns', 'currently', 'but it', 'actual output', 'error', 'fails'], required: true },
            { label: 'Relevant code context', any: ['function', 'code', 'snippet', 'example', 'input', 'list', 'def ', 'const ', 'reproduce'], required: true },
            { label: 'Test or verification check', any: ['test', 'example call', 'verify', 'check', 'assert', 'expected output', 'run', 'validate'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Coding prompts work best as concise specifications: environment, interface, behavior and checks.',
          'For debugging, include the relevant code, expected vs actual result and error details.',
          'Edge cases and tests make generated code easier to verify and safer to reuse.',
          'Always run and review model-generated code before relying on it.'
        ],
        skills: ['Coding prompts', 'Debugging prompts', 'Specification writing'],
        nextLesson: 'lesson-14'
      }
    ]
  },

  'lesson-14': {
    id: 'lesson-14',
    title: 'Prompting for Research and Analysis',
    difficulty: 'Intermediate to Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Use AI to explore topics, compare evidence and produce structured analyses.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Curiosity Needs Guardrails',
        problem: 'AI can help you brainstorm questions, map a topic and compare arguments quickly. But research prompts need scope, criteria and evidence rules — and you must verify important claims. Without that, a fluent answer can look like solid research when it is mostly inference.',
        objective: 'Write research and analysis prompts that define the question, scope, sources, criteria and uncertainty.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Tell me about remote work."</p>
              <p class="lumora-compare-result">Likely result: Broad commentary with untraceable claims and no clear angle or use.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Act as a research assistant. Compare three evidence-backed benefits and three common risks of remote work for small software teams. Use criteria: productivity, communication, retention. For each point, label evidence as Strong, Mixed or Anecdotal and say what would be needed to verify it. Do not invent citations or statistics. End with three research questions to investigate further."</p>
              <p class="lumora-compare-result">Likely result: A structured, scoped analysis that flags uncertainty instead of confidently inventing sources.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'From Topic to Researchable Question',
        paragraphs: [
          'A good research prompt starts with a question specific enough to answer: not "remote work", but "How does remote work affect retention in small software teams?" Scope narrows the population, time frame, geography or type of study.',
          'State what counts as evidence and what the model should do with uncertainty. Ask it to distinguish facts you supplied, general knowledge, inferences and open questions. Instruct it not to invent citations, statistics, quotes or studies.',
          'Ask for structure: criteria, comparison table, evidence quality labels and next steps. AI is useful for organizing known information, generating hypotheses and suggesting search directions. Treat it as an assistant, not a source of guaranteed facts.'
        ],
        diagrams: [
          {
            caption: 'A research prompt workflow',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Question</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Scope</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Criteria</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Analyze + Label</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Verify</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Can I trust citations from an AI?',
            content: 'Not without checking. Models can invent plausible titles, authors, URLs and statistics. Only rely on citations you can locate and read in the original source. When you supply documents, ask the model to quote the exact passage so you can verify it.'
          },
          {
            title: 'What is AI actually useful for in research?',
            content: 'Generating research questions, comparing viewpoints, organizing notes, spotting gaps in an argument, summarizing text you provide and drafting structures for a literature review. Keep verification and judgment with you.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Research Prompt Comparisons',
        intro: 'See how scope, criteria and evidence rules change the quality and honesty of an analysis.',
        comparisons: [
          {
            weak: 'Summarize the debate about social media and teenagers.',
            strong: 'Analyze the debate on social media and teenage mental health by comparing evidence for harm, evidence for benefits and key methodological limitations. Use three criteria: strength of evidence, consistency across studies and relevance to ages 13–18. If you are unsure of a specific study, say so instead of naming one. End with four search terms for finding peer-reviewed studies.',
            note: 'Criteria and an uncertainty rule push the answer toward careful analysis rather than confident summary.'
          },
          {
            weak: 'Analyze this survey data for me.',
            strong: 'I will paste 12 short survey comments from a student dining survey. Identify the top three recurring themes, count how many comments mention each theme, and quote one short representative excerpt per theme (max 15 words). Separate complaints about food quality from complaints about wait time. Do not guess at numbers beyond the comments provided.',
            note: 'Clear task, category boundaries and grounding rules make the analysis auditable against the text you supplied.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Responsible Research Prompting',
        tabs: [
          {
            title: 'Define the question',
            content: `
              <ul class="lumora-points">
                <li><strong>PICO-style variables:</strong> population, intervention or factor, comparison and outcome.</li>
                <li><strong>Scope:</strong> time frame, region, industry or age group.</li>
                <li><strong>Purpose:</strong> a decision, a briefing, an essay or a hypothesis to test.</li>
                <li>One focused question beats a broad topic for usable output.</li>
              </ul>
            `
          },
          {
            title: 'Scope sources and evidence',
            content: `
              <ul class="lumora-points">
                <li>Say which sources you are providing and instruct the model to use only those when accuracy matters.</li>
                <li>Ask for evidence labels: Strong, Moderate, Weak, Anecdotal, Inference.</li>
                <li>Forbid invented citations; request "I don't know" when evidence is missing.</li>
                <li>Verify every claim that would affect a real decision.</li>
              </ul>
            `
          },
          {
            title: 'Structured analysis output',
            content: `
              <div class="lumora-table-wrap">
                <table class="lumora-data-table">
                  <thead>
                    <tr><th>Section</th><th>What It Should Contain</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Question and scope</td><td>Restated question and boundaries</td></tr>
                    <tr><td>Findings</td><td>Themes or arguments organized by criteria</td></tr>
                    <tr><td>Evidence quality</td><td>Strength label and gaps</td></tr>
                    <tr><td>Uncertainty</td><td>Conflicting evidence and assumptions</td></tr>
                    <tr><td>Next steps</td><td>Search terms or verification tasks</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            title: 'Verification workflow',
            content: `
              <pre class="lumora-code">Ask for:
1. Claims separated from assumptions
2. Exact source quotes when text is provided
3. Search terms for independent verification
4. A short list of what is still unknown

Then verify in the original source before citing
or acting on a claim.</pre>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Research Prompt Builder',
        intro: 'Design a research prompt with a focused question, clear scope, evaluation criteria and a specified output.',
        fields: ['question', 'scope_sources', 'criteria', 'output'],
        fieldLabels: {
          question: 'Research Question',
          scope_sources: 'Scope and Sources',
          criteria: 'Evaluation Criteria',
          output: 'Output and Rules'
        },
        fieldPlaceholders: {
          question: 'e.g., What affects adoption of campus bike-sharing programs?',
          scope_sources: 'e.g., University campuses, last 10 years; use only the three articles I provide',
          criteria: 'e.g., Cost, convenience, safety, campus size',
          output: 'e.g., Comparison table, evidence strength labels, no invented citations, 3 open questions'
        },
        exampleResponse: 'Example illustration: The assembled prompt produces a scoped analysis framework and forces uncertainty to be labeled. Always verify factual claims in original sources. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Scope a Research Request',
        instruction: 'Rewrite this vague topic into a focused research prompt. Include a clear question, scope, evaluation criteria, evidence rules and desired output.',
        hint: 'Narrow the population and use. Name criteria for comparison. Instruct the model to label uncertainty and avoid making up sources.',
        weakPrompt: 'Tell me about the effects of remote work.',
        answerCheck: {
          minWords: 30,
          minCriteria: 5,
          criteria: [
            { label: 'Clear research question', any: ['question', 'whether', 'how does', 'what is', 'compare', 'evaluate', 'assess', 'impact of', 'effect of'], required: true },
            { label: 'Scope or population', any: ['scope', 'focus on', 'population', 'within ', 'only ', 'limit', 'specific', 'remote work', 'remote workers', 'for ', 'industry', 'region', 'years'], required: true },
            { label: 'Evaluation criteria', any: ['criteria', 'compare', 'evaluate', 'measure', 'metrics', 'factors', 'pros and cons', 'productivity', 'well-being', 'wellbeing'], required: true },
            { label: 'Evidence rules', any: ['source', 'cite', 'citation', 'evidence', 'uncertainty', 'do not', 'avoid', 'label', 'verify', 'peer-reviewed', 'reliable'], required: true },
            { label: 'Desired output', any: ['format', 'output', 'table', 'summary', 'sections', 'findings', 'recommendations', 'return', 'list'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'A focused question and explicit scope make research prompts far more useful than broad topics.',
          'Define criteria, evidence rules and how uncertainty should be labeled.',
          'AI can organize and compare information, but citations and claims must be verified.',
          'Structure the output around findings, evidence quality, gaps and next steps.'
        ],
        skills: ['Research prompting', 'Evidence evaluation', 'Structured analysis'],
        nextLesson: 'lesson-15'
      }
    ]
  },

  'lesson-15': {
    id: 'lesson-15',
    title: 'Prompt Chaining and Workflows',
    difficulty: 'Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Break large tasks into linked prompts with clear handoffs and validation checks.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'One Prompt Is Not Always Enough',
        problem: 'Big jobs — research a topic, write a report, create a campaign — overwhelm a single prompt. The model skips parts, loses details or mixes stages. Prompt chaining splits the job into focused steps where the output of one prompt becomes a clean input to the next.',
        objective: 'Design a prompt chain with clear steps, handoffs and checkpoints between them.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Mega-Prompt</h4>
              <p class="lumora-prompt-text">"Research our new coffee shop, write a marketing plan, create social posts, design a loyalty program and make a budget, all in one response."</p>
              <p class="lumora-compare-result">Likely result: A shallow skim of each request; several pieces missing or too generic to use.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Prompt Chain</h4>
              <p class="lumora-prompt-text">Step 1: Define three target customer segments. Step 2: Using only Step 1's output, choose the top segment and write three campaign angles. Step 3: Using the chosen angle, draft five social posts and a loyalty-program concept.</p>
              <p class="lumora-compare-result">Likely result: Each stage builds on a reviewed handoff, so the final output is specific and coherent.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Steps, Handoffs and Checkpoints',
        paragraphs: [
          'A prompt chain breaks a large task into smaller prompts, each with one clear job. Steps can run one after another with you reviewing between them, or an automated workflow can pass outputs directly if validation is built in.',
          'A handoff is the structured output of one step that becomes the input to the next. Make handoffs explicit: a list of three bullets, a table with fixed columns, a JSON object with named fields. Clean handoffs prevent the next step from inheriting guesswork.',
          'Add validation checkpoints between steps. Check that required fields exist, facts are consistent and constraints were met. If a step fails, fix or rerun that step instead of letting bad output flow downstream.'
        ],
        diagrams: [
          {
            caption: 'A chain with a validation checkpoint',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Step 1</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Output 1</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Check</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Step 2</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Final</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'When should I split a task into steps?',
            content: 'Split when a task has distinct stages, when quality depends on checking an intermediate decision, or when one prompt keeps dropping parts of the job. If a task is small and produces a good answer in one pass, do not add chain overhead.'
          },
          {
            title: 'How do I keep the chain from drifting?',
            content: 'Have each step restate only the needed facts from the previous handoff, and tell the model not to invent new assumptions. Keep a short running summary of decisions if the chain gets long.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Chains in Action',
        intro: 'See how splitting a task changes the focus and reliability of each step.',
        comparisons: [
          {
            weak: 'Plan a whole event, make the budget and write all the invitations.',
            strong: 'Step 1: Propose three event formats suited for 50 students with a $500 budget. Step 2: Using only the chosen format, produce a line-item budget table that totals $500. Step 3: Using the format and budget, draft a 100-word invitation with date, venue and registration link placeholder.',
            note: 'Each prompt has one job, and each output feeds the next through explicit content.'
          },
          {
            weak: 'Summarize this report and turn it into a 10-slide presentation.',
            strong: 'Step 1: Extract the report\'s five key findings, each with one supporting detail, as a numbered list. Step 2: Using only those findings, create a 10-slide outline with one headline and three bullets per slide. Step 3: Review the outline for repeated points and list any slide that lacks evidence from Step 1.',
            note: 'The intermediate list becomes a constrained handoff, and the final check catches drift.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Workflow Design',
        tabs: [
          {
            title: 'Decompose the task',
            content: `
              <ol class="lumora-points lumora-points--numbered">
                <li>Write the final deliverable.</li>
                <li>List the major decisions or transformations needed to reach it.</li>
                <li>Group them into steps with one main job each.</li>
                <li>Decide where a human review is required.</li>
              </ol>
            `
          },
          {
            title: 'Define each handoff',
            content: `
              <p>Name the shape of the output the next step will receive.</p>
              <pre class="lumora-code">Step 1 output:
- exactly 3 ideas, each with: name, audience, why it fits
Step 2 input:
"Using only these 3 ideas, select one and write
3 content angles for it. Do not add new ideas."</pre>
              <p>Structured handoffs reduce ambiguity and are easier to validate automatically.</p>
            `
          },
          {
            title: 'Add validation checkpoints',
            content: `
              <ul class="lumora-points">
                <li>Does every required field exist?</li>
                <li>Are counts and constraints respected?</li>
                <li>Do facts match what was supplied?</li>
                <li>Did the step introduce unsupported assumptions?</li>
                <li>If a check fails, regenerate that step before continuing.</li>
              </ul>
            `
          },
          {
            title: 'Handle errors and drift',
            content: `
              <ul class="lumora-points">
                <li>Keep the context focused on the current step and its inputs.</li>
                <li>Restate the handoff instead of relying on a long chat history.</li>
                <li>If quality drops, shorten the chain or add a review step.</li>
                <li>For repeated workflows, save a reusable template with placeholders.</li>
              </ul>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Prompt Chain Designer',
        intro: 'Choose a goal and define three linked steps with a clear handoff. Keep each step focused on one job.',
        fields: ['goal', 'step_1', 'step_2', 'step_3', 'handoff'],
        fieldLabels: {
          goal: 'End Goal',
          step_1: 'Step 1 Prompt',
          step_2: 'Step 2 Prompt',
          step_3: 'Step 3 Prompt',
          handoff: 'Handoff / Check'
        },
        fieldPlaceholders: {
          goal: 'e.g., Launch a podcast for a small design club',
          step_1: 'e.g., Brainstorm 5 episode topics with one target listener and one takeaway each',
          step_2: 'e.g., Using only the chosen topic, write a 10-point episode outline',
          step_3: 'e.g., Using the outline, draft a 60-second promo script and three social captions',
          handoff: 'e.g., After each step check required counts; do not add new topics after Step 1'
        },
        exampleResponse: 'Example illustration: The assembled chain shows how a large goal splits into focused steps with explicit handoffs and validation rules. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Break Up the Launch Request',
        instruction: 'Rewrite this mega-prompt as a clear 3-step prompt chain. Give each step one job, define what each output contains and add at least one validation check.',
        hint: 'Separate research or planning from drafting and review. Make Step 2 depend only on a specific output from Step 1.',
        weakPrompt: 'Create a whole marketing campaign for our student startup, including research, positioning, social posts and a launch schedule.',
        answerCheck: {
          minWords: 30,
          minCriteria: 4,
          criteria: [
            { label: 'Three clear steps', allRegex: ['(?:step\\s*1\\b|(?:^|\\s)1[\\.\\):])', '(?:step\\s*2\\b|(?:^|\\s)2[\\.\\):])', '(?:step\\s*3\\b|(?:^|\\s)3[\\.\\):])'], required: true },
            { label: 'Each step has one job', any: ['research', 'plan', 'position', 'draft', 'write', 'review', 'validate', 'schedule', 'outline', 'create'], required: true },
            { label: 'Defined outputs or handoffs', any: ['output', 'return', 'deliverable', 'handoff', 'hand off', 'pass ', 'produce', 'include', 'each step', 'format'], required: true },
            { label: 'Validation check', any: ['validate', 'validation', 'check', 'verify', 'review', 'criteria', 'ensure', 'confirm', 'test'], required: true },
            { label: 'Step dependency', any: ['use the', 'using the', 'using step', 'based on', 'depends', 'from step', 'take the', 'from the previous'] }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Prompt chaining splits large tasks into focused steps that each do one job well.',
          'Explicit handoffs define exactly what the next step receives.',
          'Validation checkpoints catch missing or inconsistent output before it spreads.',
          'Automate only after the chain is reliable with review.'
        ],
        skills: ['Prompt chaining', 'Workflow design', 'Output validation'],
        nextLesson: 'lesson-16'
      }
    ]
  },

  'lesson-16': {
    id: 'lesson-16',
    title: 'Final Project – Build a Reusable Prompt System',
    difficulty: 'Intermediate to Advanced',
    estimatedTime: '30–40 minutes',
    description: 'Design a documented, reusable prompt system that combines everything you have learned.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'From One-Off Prompt to System',
        problem: 'A good prompt solves one task once. A reusable prompt system solves a recurring task reliably: it has a clear purpose, a template with variables, a quality checklist, a way to iterate and short documentation so future you — or a teammate — can use it.',
        objective: 'Build a reusable prompt system with a template, variables, checks and iteration guidance.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Throwaway Prompt</h4>
              <p class="lumora-prompt-text">"Write a weekly newsletter for my club about what happened this week."</p>
              <p class="lumora-compare-result">Likely result: Different quality each week; you re-explain the audience, tone and length every time.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Prompt System</h4>
              <p class="lumora-prompt-text">A saved template with variables {audience}, {events}, {deadline}, {tone}; fixed constraints on length and structure; a checklist; and an example of a good response. Each week you fill in the variables and review against the checklist.</p>
              <p class="lumora-compare-result">Likely result: Faster drafting with consistent structure and quality, plus an easy path to improve the template over time.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'What Makes a System Reusable',
        paragraphs: [
          'A reusable prompt system has four parts: a clear purpose, a template with replaceable variables, verification criteria and iteration notes. The template separates what stays the same every time from what changes per use.',
          'Variables should be obvious and few. Use names like {audience}, {key_points}, {length_limit} and {source_text}; include one brief line explaining what each variable expects. Keep fixed rules for format and quality outside the variables.',
          'A system also needs a checklist and a revision loop. The checklist states what a good output must include; the revision notes give one or two common fixes when it does not. Document the purpose, the variables and any limitations in a few lines so it can be shared.'
        ],
        diagrams: [
          {
            caption: 'Anatomy of a reusable prompt system',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Purpose</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Template + Variables</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Run Prompt</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Checklist</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Revise + Save</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How many variables should a template have?',
            content: 'Usually three to seven. If there are more, group related items such as {audience_and_goal} or offer sensible defaults. Fewer variables mean less to fill in wrong; more fixed structure means more consistency.'
          },
          {
            title: 'When should I update the system rather than the prompt?',
            content: 'If you have made the same revision several times, move that rule into the fixed part of the template. If an issue happens only occasionally, add it to the iteration notes instead.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'One-Off vs Reusable',
        intro: 'Compare a prompt written for today with a documented template you can use every week.',
        comparisons: [
          {
            weak: 'Write a weekly project update for my team.',
            strong: 'Purpose: Weekly project update for a five-person software team. Template: "Write a {length} project update for {audience}. Include sections {sections}. Summarize {progress}; list {risks}; state {next_steps}. Use {tone}; do not invent facts beyond the inputs. Output: {format}." Variables: audience, length, sections, progress, risks, next_steps, tone, format. Check: every risk has an owner or a question; no invented claims.',
            note: 'The reusable version names its variables, keeps fixed rules in the template and adds a verification step.'
          },
          {
            weak: 'Draft a friendly reminder to my club members about Saturday.',
            strong: 'Purpose: Club event reminder (email + text). Template: "Write a friendly reminder for {event} on {date} at {place}. Include {what_to_bring}. Deadline for RSVP: {deadline}. Keep under {length} words. Include one line about why attending matters: {reason}. Output: email subject + 2 short paragraphs, then a 25-word text version." Check: date, place, RSVP deadline and what to bring are present and consistent.',
            note: 'Variables isolate the changing event details while format and completeness rules stay reusable.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Building Your System',
        tabs: [
          {
            title: 'Write the template',
            content: `
              <p>Separate fixed structure from changing variables. Put the role, task, rules and output contract in the fixed text; put only inputs in variables.</p>
              <pre class="lumora-code">Act as a {role} writing for {audience}.
Task: {task}
Context: {essential_context}
Constraints: {format_and_length}; use {tone}; do not invent facts.
Output: {output_contract}</pre>
              <p>Prefer specific variable names over generic ones like {input1}.</p>
            `
          },
          {
            title: 'Define a quality checklist',
            content: `
              <ol class="lumora-points lumora-points--numbered">
                <li>Does the response match the format and length limits?</li>
                <li>Are all supplied facts included and no new facts invented?</li>
                <li>Does it serve the stated audience and purpose?</li>
                <li>Are required sections or fields complete?</li>
                <li>Is the tone appropriate for the context?</li>
              </ol>
            `
          },
          {
            title: 'Iterate and improve',
            content: `
              <ul class="lumora-points">
                <li>Save one strong example output as a reference.</li>
                <li>Note the two most common fixes, for example: "If too long, cut the background first."</li>
                <li>If the same issue repeats, move its fix into the template rules.</li>
                <li>Test the template on a second input to check it generalizes.</li>
              </ul>
            `
          },
          {
            title: 'Document and share',
            content: `
              <div class="lumora-table-wrap">
                <table class="lumora-data-table">
                  <thead><tr><th>Field</th><th>What to Write</th></tr></thead>
                  <tbody>
                    <tr><td>Purpose</td><td>What task this system handles and when to use it</td></tr>
                    <tr><td>Variables</td><td>Each name and what to provide</td></tr>
                    <tr><td>Checklist</td><td>Pass/fail quality checks</td></tr>
                    <tr><td>Limitations</td><td>What it is not for; facts to verify</td></tr>
                    <tr><td>Example</td><td>One filled prompt and a good response</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Prompt System Builder',
        intro: 'Design your reusable system. State its purpose and audience, write the template with variables, list the variables and define quality checks.',
        fields: ['purpose', 'audience', 'template', 'variables', 'checks'],
        fieldLabels: {
          purpose: 'Purpose',
          audience: 'Audience',
          template: 'Prompt Template',
          variables: 'Variables',
          checks: 'Quality Checks'
        },
        fieldPlaceholders: {
          purpose: 'e.g., Draft a monthly newsletter for a campus club',
          audience: 'e.g., Student members and two faculty advisers',
          template: 'e.g., Write a {length}-word newsletter for {audience} covering {events}. Use {tone}. Include {sections}. Do not invent details.',
          variables: 'e.g., {length}, {events}, {tone}, {sections}',
          checks: 'e.g., Every event has date and location; under word limit; no invented facts'
        },
        exampleResponse: 'Example illustration: The assembled prompt system records purpose, audience, a reusable template, variables and checks so the task can be repeated consistently. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Build Your Own System',
        instruction: 'Choose a task you actually repeat — a status update, study plan, newsletter, report or email — and build a reusable prompt system for it. Include a purpose, a template with at least three variables, and a short checklist.',
        hint: 'Separate fixed rules from changing inputs. Pick variable names that explain what to fill in. Add checks that catch the mistakes you have seen before.',
        weakPrompt: 'Write a reusable prompt for anything.',
        answerCheck: {
          minWords: 30,
          minCriteria: 4,
          criteria: [
            { label: 'Clear purpose or recurring task', any: ['purpose', 'goal', 'task', 'status update', 'study plan', 'newsletter', 'report', 'email', 'weekly', 'reusable', 'repeat'], required: true },
            { label: 'Reusable template', any: ['template', 'prompt:', 'role:', 'instructions:', 'structure', 'system:'], required: true },
            { label: 'At least three variables', regex: ['\\{\\{\\s*[^{}]+\\s*\\}\\}', '\\{[A-Za-z_][^{}]*\\}', '\\[[A-Za-z_][A-Za-z0-9_ -]*\\]', '<[A-Za-z_][A-Za-z0-9_ -]*>'], regexMin: 3, required: true },
            { label: 'Short quality checklist', any: ['checklist', 'check:', 'verify', 'validate', 'before sending', 'quality check', 'review', 'must contain'], required: true },
            { label: 'Fixed rules or variable guidance', any: ['fixed', 'variable', 'always', 'never', 'rules', 'fill in', 'replace'] }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Course Complete',
        takeaways: [
          'A reusable prompt system has a purpose, template, variables, checklist and iteration notes.',
          'Keep fixed rules in the template and only changing inputs in variables.',
          'A quality checklist and revision loop make outputs consistent over time.',
          'Move repeated fixes into the template, and document limitations so others can use it safely.'
        ],
        skills: ['Prompt systems', 'Template design', 'Quality assurance', 'Prompt documentation']
      }
    ]
  }

});
