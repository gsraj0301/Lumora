/* ==========================================================================
   LUMORA — Prompt Engineering · Module 1: Foundations (Lessons 02–03)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-02': {
    id: 'lesson-02',
    title: 'How AI Processes Language',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'Understand tokens, context windows, and how AI models generate responses.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'How AI Reads a Prompt',
        problem: 'AI models don\'t read sentences the way people do. They split text into tokens, then predict what should come next using your prompt as context. That is why extra noise, unclear references and missing background can change the response.',
        objective: 'Understand tokens, context windows and prediction well enough to write clearer, more efficient prompts.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Explain this."</p>
              <p class="lumora-compare-result">Likely result: The model has to guess what "this" means and gives a generic or unhelpful answer.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Explain how a bill becomes a law to a first-time voter in five short steps. Use plain language and avoid legal jargon."</p>
              <p class="lumora-compare-result">Likely result: A focused explanation with the right audience, length and format built into the prompt.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Tokens, Context and Prediction',
        paragraphs: [
          'AI language models break text into tokens — small chunks that can be whole words, parts of words, or punctuation. The exact split depends on the model, and tokens are the units the model actually processes.',
          'A context window is the model\'s working memory for one interaction. It has to hold your prompt, any conversation history and the response it is generating. When that space is full, earlier or lower-priority details may be dropped.',
          'Models generate responses one token at a time by predicting what is likely to come next given the context so far. They don\'t look up a guaranteed answer the way a database does, which is why clear prompts and fact-checking both matter.'
        ],
        diagrams: [
          {
            caption: 'From your words to a response',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Prompt</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Tokens</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Context Window</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Next-Token Prediction</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What is a token?',
            content: 'A token is a chunk of text the model processes as one unit. Common short words are often one token, while longer or less common words may be split into several. Different models use different tokenization rules, so the same sentence can use a different number of tokens in different systems.'
          },
          {
            title: 'What is a context window?',
            content: 'Think of it as a budget for everything in one interaction: your instructions, attached context, conversation history and the answer. If you include lots of irrelevant material, important instructions can get crowded out. Put the goal and key details early, and summarize long background.'
          },
          {
            title: 'Does prediction mean the AI always knows?',
            content: 'No. Predicting likely text can produce fluent, useful answers, but it can also produce confident mistakes. Treat responses as drafts or explanations to check, especially for facts, numbers, code and decisions.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Same Idea, Different Context',
        intro: 'Compare vague requests with prompts that give the model the context it needs to predict the right shape of answer.',
        comparisons: [
          {
            weak: 'Summarize this article.',
            strong: 'Summarize this article in three bullet points for a busy manager. Focus on decisions, deadlines and risks, and leave out background the team already knows.',
            note: 'The stronger prompt defines the audience, length, focus and what to omit. That gives the model a much narrower target.'
          },
          {
            weak: 'Fix my code.',
            strong: 'Find why this Python function returns None for an empty list. Assume Python 3.11. Explain the cause in two sentences, then show the corrected function.',
            note: 'Language, version, symptom, explanation depth and output structure all reduce guesswork.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'How Models Use Your Prompt',
        tabs: [
          {
            title: 'Tokens',
            content: `
              <p>Tokens are the small pieces of text a model reads and writes. A prompt like <strong>"Unbelievable!"</strong> may be split into several tokens even though it looks like one word.</p>
              <ul class="lumora-points">
                <li>Tokens can represent words, word fragments, spaces or punctuation.</li>
                <li>Token counts vary by model and affect cost and context usage.</li>
                <li>Short, direct prompts leave more room for useful context and the response.</li>
              </ul>
            `
          },
          {
            title: 'Context window',
            content: `
              <p>The context window is the total text the model can consider at once. It includes your prompt, prior messages and generated output.</p>
              <ul class="lumora-points">
                <li>Put the most important instructions and facts near the start.</li>
                <li>Trim irrelevant paragraphs, duplicated notes and long pasted logs.</li>
                <li>If a conversation gets long, summarize the important points before continuing.</li>
              </ul>
            `
          },
          {
            title: 'Prediction, not lookup',
            content: `
              <p>The model generates text by predicting likely next tokens based on patterns. That is powerful for drafting, explaining and transforming text.</p>
              <p>It also means an answer can sound certain while being wrong. Prompt for an explanation of uncertainty when accuracy matters, and verify important facts in reliable sources.</p>
            `
          },
          {
            title: 'Prompt implications',
            content: `
              <ul class="lumora-points">
                <li>Be explicit: replace "it", "this" and "that" with the actual subject.</li>
                <li>Put the goal and key context early instead of burying them.</li>
                <li>Remove details that don\'t change the answer.</li>
                <li>Ask for the format you need so the response is easy to use.</li>
              </ul>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Token-Conscious Prompt Builder',
        intro: 'Write a compact prompt for a real request. Include only the context that changes the answer, then choose a clear output format.',
        fields: ['goal', 'essential_context', 'format_limits'],
        fieldLabels: {
          goal: 'Goal',
          essential_context: 'Essential Context',
          format_limits: 'Format and Limits'
        },
        fieldPlaceholders: {
          goal: 'e.g., Rewrite my bio for a student portfolio',
          essential_context: 'e.g., I am a second-year design student; focus on two class projects',
          format_limits: 'e.g., 80 words, friendly tone, first person'
        },
        exampleResponse: 'Example illustration: The resulting prompt asks for a specific outcome, gives only the context that shapes it and states the length and tone — leaving less room for generic guesses. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Tame a Bloated Prompt',
        instruction: 'The prompt below buries the real request in unnecessary detail. Rewrite it so the goal, essential context and desired format are clear.',
        hint: 'Ask yourself: What is the one outcome I want? Which details actually change the answer? What should the response look like?',
        weakPrompt: 'Hi, I have been working on a project for a while and I have tried lots of things, some worked and some did not, and my notes are a bit messy, and anyway I want to know if you can help me make it better because I have a deadline soon and I am not sure what to do.',
        answerCheck: {
          minWords: 15,
          minCriteria: 3,
          criteria: [
            { label: 'Clear goal or outcome', any: ['goal', 'outcome', 'objective', 'i want', 'i need', 'help me', 'produce', 'deliverable'], required: true },
            { label: 'Essential context', any: ['context', 'project', 'report', 'assignment', 'background', 'because', 'audience', 'deadline', 'due', 'currently'], required: true },
            { label: 'Desired format', any: ['format', 'list', 'table', 'bullet', 'steps', 'plan', 'checklist', 'output', 'return', 'sections'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'AI models process text as tokens and predict responses using the context they are given.',
          'The context window is a limited working memory for the prompt, conversation and response.',
          'Clear prompts remove ambiguity and keep the model focused on relevant context.',
          'Fluent answers can still be wrong — verify facts that matter.'
        ],
        skills: ['Token-conscious writing', 'Context-aware prompting', 'Instruction clarity'],
        nextLesson: 'lesson-03'
      }
    ]
  },

  'lesson-03': {
    id: 'lesson-03',
    title: 'Anatomy of a Good Prompt',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'Break down how prompt components work together and diagnose what is missing.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'More Than a Checklist',
        problem: 'A strong prompt is not five fancy phrases crammed together. It is a set of cooperating parts — Role, Task, Context, Constraints and Output — and the skill is choosing which parts do the real work for your goal.',
        objective: 'Analyze prompts by component, combine them cleanly and diagnose what is missing when an answer disappoints.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Make me a study plan. I have exams."</p>
              <p class="lumora-compare-result">Likely result: A vague timetable that ignores your subjects, strengths and available time.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Act as a study coach. Create a five-day study plan for my three exams: physics (strong), calculus (weak) and history (medium). I can study two hours on weekdays and four hours on Saturday. Put the plan in a table and leave Sunday for review."</p>
              <p class="lumora-compare-result">Likely result: A tailored, usable schedule shaped by role, context, constraints and output format.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'How the Components Fit Together',
        paragraphs: [
          'Each component answers a different question. Role asks who is responding, Task asks what to do, Context asks what background matters, Constraints ask what limits apply, and Output asks how the answer should be shaped.',
          'Components work together. A role without a task is decoration; context without a task leaves the model unsure what to do with it; constraints without a clear task can feel like random rules. Start with a sharp task, then add only the pieces that change the result.',
          'Diagnosing a weak prompt is easier when you match the symptom to a component. Generic answer? Strengthen Context. Wrong shape? Add Output. Too broad or rambling? Add Constraints. Wrong perspective? Add Role. Unclear action? Rewrite Task.'
        ],
        diagrams: [
          {
            caption: 'Assembling a prompt by purpose',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Goal</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Choose Components</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Draft Prompt</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Check for Gaps</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Do I always need all five components?',
            content: 'No. A quick translation might only need a task and an output format. A complex recommendation may need all five. Treat the framework as a menu of levers, not a form you must fill out completely.'
          },
          {
            title: 'How do I know which part is missing?',
            content: 'Look at what went wrong. If the answer is accurate but useless to you, the Context is probably missing. If it is too long or covers irrelevant angles, add Constraints. If it is hard to scan or reuse, specify Output.'
          },
          {
            title: 'Does order matter?',
            content: 'Usually put the task and role early, then context and constraints, and finish with output requirements. That matches how people read instructions and keeps the model from losing the main request in a wall of background.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Diagnosing Weak Prompts',
        intro: 'Each pair shows what changes when the missing components are added in the right places.',
        comparisons: [
          {
            weak: 'Write something about renewable energy.',
            strong: 'Write a 200-word explainer for high-school students comparing solar and wind power. Include one advantage and one limitation of each, and finish with one takeaway.',
            note: 'The task becomes specific, the audience is clear, the structure is constrained, and the output has a required ending.'
          },
          {
            weak: 'Help me prepare for my job interview.',
            strong: 'Act as a hiring manager for a junior data analyst role. Ask me five practice interview questions one at a time, wait for my answer, then give one specific improvement.',
            note: 'Role, context and interaction rules turn a vague request into a focused rehearsal.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Component Playbook',
        tabs: [
          {
            title: 'Lead with Task',
            content: `
              <p>The task is the engine of the prompt. Use a concrete verb and name exactly what the model should produce.</p>
              <ul class="lumora-points">
                <li><strong>Vague:</strong> "Help me with my report."</li>
                <li><strong>Sharp:</strong> "Draft a one-paragraph executive summary of this report for a non-technical client."</li>
                <li>If the action is missing, no other component can fix it.</li>
              </ul>
            `
          },
          {
            title: 'Role and Context',
            content: `
              <p><strong>Role</strong> sets the perspective and expertise. <strong>Context</strong> gives the situation, audience or background that should shape the answer.</p>
              <ul class="lumora-points">
                <li>Role: "Act as a patient writing tutor."</li>
                <li>Context: "I am preparing for a university entrance essay and my English is a second language."</li>
                <li>Skip either one when it adds nothing to the task.</li>
              </ul>
            `
          },
          {
            title: 'Constraints that help',
            content: `
              <p>Constraints turn a broad answer into a usable one: length, scope, tone, required elements and things to avoid.</p>
              <ul class="lumora-points">
                <li>"Under 150 words" is clearer than "short".</li>
                <li>"Compare two options" is clearer than "cover everything".</li>
                <li>Check constraints for conflicts, such as "be brief" and "explain every detail".</li>
              </ul>
            `
          },
          {
            title: 'Output contract',
            content: `
              <p>Tell the model how to present the answer so you can use it immediately.</p>
              <ul class="lumora-points">
                <li>"Use a three-row table with columns: Option, Benefit, Trade-off."</li>
                <li>"Give numbered steps, then one warning."</li>
                <li>"Return valid JSON with keys: title, summary, next_step."</li>
              </ul>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Component Assembly Builder',
        intro: 'Build a prompt for a real task one component at a time. Leave a field blank if that component is not needed.',
        fields: ['role', 'task', 'context', 'constraints', 'output'],
        fieldLabels: {
          role: 'Role',
          task: 'Task',
          context: 'Context',
          constraints: 'Constraints',
          output: 'Output Format'
        },
        fieldPlaceholders: {
          role: 'e.g., Act as a supportive career coach',
          task: 'e.g., Review my internship application email',
          context: 'e.g., Applying to a marketing internship; I have one campus event project',
          constraints: 'e.g., Keep my voice, under 180 words, no clichés',
          output: 'e.g., Give the revised email, then 3 short improvement notes'
        },
        exampleResponse: 'Example illustration: A complete assembled prompt combines the fields you filled in, giving the model a clear action, relevant background and a usable output shape. Actual responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Rebuild a Missing-Pieces Prompt',
        instruction: 'The prompt below leaves the model guessing. Rewrite it by adding only the components that matter, and write your revised prompt below.',
        hint: 'Identify what the task actually needs: a more specific action, an audience or situation, useful limits and a clear format.',
        weakPrompt: 'Give me some tips for saving money.',
        answerCheck: {
          minWords: 15,
          minCriteria: 4,
          criteria: [
            { label: 'Specific action', any: ['create', 'build', 'write', 'explain', 'outline', 'list', 'compare', 'plan'], required: true },
            { label: 'Audience or situation', any: ['for a', 'for an', 'audience', 'student', 'graduate', 'family', 'beginner', 'situation', 'context', 'living'], required: true },
            { label: 'Useful limits', any: ['limit', 'under ', 'within ', 'at least', 'at most', 'avoid', 'only ', 'constraints', 'no more than', 'budget', 'per month'], required: true },
            { label: 'Clear format', any: ['format', 'list', 'table', 'steps', 'checklist', 'bullets', 'output', 'categories', 'numbered'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'The five prompt components answer different questions: who, what, background, limits and format.',
          'Strong prompts use only the components that change the result — more parts is not automatically better.',
          'Match the symptom of a weak answer to the missing component.',
          'A clear task is the foundation; role, context, constraints and output shape it.'
        ],
        skills: ['Prompt analysis', 'Component selection', 'Prompt diagnostics'],
        nextLesson: 'lesson-04'
      }
    ]
  }

});
