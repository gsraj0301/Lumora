/* ==========================================================================
   LUMORA — Prompt Engineering · Module 2: Prompt Building (Lessons 04–08)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-04': {
    id: 'lesson-04',
    title: 'Role Prompting',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'Learn how giving AI a specific perspective or expertise improves responses.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Who Is Answering?',
        problem: 'Without a role, an AI defaults to a generic assistant voice — usually safe, but often unfocused. A specific role gives the model a perspective, vocabulary and set of priorities. The catch is that "Act as an expert" on its own does almost nothing.',
        objective: 'Choose a role that sharpens the answer and match it to the audience and task.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Explain contracts."</p>
              <p class="lumora-compare-result">Likely result: A broad textbook definition with legal terms that may not connect to your situation.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Act as a contracts lawyer advising a first-time freelance designer. Explain three clauses a freelancer should check before signing a client agreement, in plain English."</p>
              <p class="lumora-compare-result">Likely result: Practical, audience-aware guidance focused on exactly the clauses that matter to a freelancer.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'What a Role Actually Changes',
        paragraphs: [
          'A role tells the model which perspective to adopt. That influences the assumptions it makes, the vocabulary it chooses, the examples it reaches for and the standard it applies to the answer.',
          'A useful role is specific and connected to a task. "Act as a career coach helping a final-year student negotiate a first salary" gives the model far more direction than "Act as an expert".',
          'The role should serve the person reading the answer. A doctor explaining a report to a patient and a doctor advising another doctor need different language, depth and focus.'
        ],
        diagrams: [
          {
            caption: 'How a role steers a generic answer',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Generic Assistant</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Role + Audience</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Specific Perspective</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Tailored Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Is "Act as an expert" enough?',
            content: 'Rarely. It names no field, audience or standard. Compare "Act as an expert" with "Act as a cybersecurity trainer explaining phishing risks to new office staff" — the second version tells the model which expertise and which audience matter.'
          },
          {
            title: 'Can a role make an answer worse?',
            content: 'Yes. Stacking several roles can create conflicting priorities, and a role that does not fit the task adds fluff. A role can also sound more authoritative than the evidence deserves, so avoid using it to replace facts or careful verification.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Role in Action',
        intro: 'Notice how adding a specific role and audience reshapes the same request.',
        comparisons: [
          {
            weak: 'Give feedback on my cover letter.',
            strong: 'Act as a hiring manager reviewing a cover letter for a junior marketing role. Point out the two weakest sentences and rewrite one of them to show measurable impact.',
            note: 'The role sets the reviewer\'s perspective and prioritizes feedback a candidate can actually act on.'
          },
          {
            weak: 'Explain how vaccines work.',
            strong: 'Act as a high-school biology teacher explaining how vaccines train the immune system. Use one everyday analogy and avoid jargon unless you define it.',
            note: 'Teacher + high-school audience + analogy constraint creates an accessible explanation instead of a technical summary.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Role Prompting Patterns',
        tabs: [
          {
            title: 'What role changes',
            content: `
              <p>A role primarily changes <strong>perspective</strong>, not magical expertise.</p>
              <ul class="lumora-points">
                <li>Which details the model prioritizes.</li>
                <li>The tone and vocabulary it uses.</li>
                <li>The examples and standards it chooses.</li>
                <li>What it treats as relevant or a risk.</li>
              </ul>
            `
          },
          {
            title: 'Strong role patterns',
            content: `
              <p>A reliable pattern: <strong>Act as a [specific role] advising [audience] on [task].</strong></p>
              <ul class="lumora-points">
                <li>"Act as a patient math tutor coaching a first-year student through... "</li>
                <li>"Act as a product manager reviewing a feature request for... "</li>
                <li>"Act as a skeptical editor challenging the argument in... "</li>
              </ul>
            `
          },
          {
            title: 'Role plus context',
            content: `
              <p>Roles become most useful when paired with context about the reader or situation.</p>
              <p><strong>Role:</strong> "Act as a career adviser."</p>
              <p><strong>Context:</strong> "I am a final-year student with two internships applying for my first full-time role."</p>
              <p><strong>Task:</strong> "Review my LinkedIn headline and suggest three stronger versions."</p>
            `
          },
          {
            title: 'Common role mistakes',
            content: `
              <ul class="lumora-points">
                <li><strong>Vague:</strong> "Act as a genius" — gives no useful direction.</li>
                <li><strong>Stacked:</strong> "Act as a lawyer, doctor and marketer" — competing priorities.</li>
                <li><strong>Ornamental:</strong> a role that does not connect to the task.</li>
                <li><strong>Conflicting:</strong> a strict academic role paired with a request for slangy jokes.</li>
              </ul>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Role-Based Prompt Builder',
        intro: 'Build a prompt around a specific role and the person it serves. Keep the role relevant to the task.',
        fields: ['role', 'audience', 'task', 'tone_format'],
        fieldLabels: {
          role: 'Role',
          audience: 'Audience',
          task: 'Task',
          tone_format: 'Tone and Format'
        },
        fieldPlaceholders: {
          role: 'e.g., Act as a supportive interview coach',
          audience: 'e.g., A final-year student preparing for a first interview',
          task: 'e.g., Run a 10-minute mock interview for a data analyst role',
          tone_format: 'e.g., Encouraging but honest; end each answer with one improvement'
        },
        exampleResponse: 'Example illustration: The assembled prompt asks the model to respond from a clear perspective for a defined audience, with tone and format that support the task. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Add the Right Perspective',
        instruction: 'Rewrite this prompt using a role that fits the situation. Do not just add "Act as an expert" — choose a specific perspective and say who it serves.',
        hint: 'Who would give the most useful answer? Who is the advice for? What should the role focus on?',
        weakPrompt: 'Tell me how to price my first freelance design project.',
        answerCheck: {
          minWords: 20,
          minCriteria: 3,
          criteria: [
            { label: 'Specific role', any: ['act as', 'you are', 'role:', 'role of', 'perspective'], required: true },
            { label: 'Audience the role serves', any: ['audience', 'for a', 'for an', 'serves', 'new freelancer', 'new designer', 'first-time', 'beginner', 'student', 'client'], required: true },
            { label: 'Task focus', any: ['price', 'pricing', 'quote', 'rate', 'scope', 'value', 'project'], required: true },
            { label: 'Useful output', any: ['format', 'steps', 'list', 'framework', 'checklist', 'explain', 'recommend', 'advice', 'guidance'] }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'A role gives the model a perspective, vocabulary and priorities to work from.',
          'Specific roles connected to an audience and task outperform generic "expert" labels.',
          'Pair roles with context about the person or situation the answer is for.',
          'Roles shape tone and focus, but do not replace verification or clear tasks.'
        ],
        skills: ['Role prompting', 'Audience-aware writing', 'Perspective selection'],
        nextLesson: 'lesson-05'
      }
    ]
  },

  'lesson-05': {
    id: 'lesson-05',
    title: 'Task Definition',
    difficulty: 'Beginner',
    estimatedTime: '15–20 minutes',
    description: 'Write clear, specific and actionable task instructions.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'What Exactly Do You Want?',
        problem: 'Words like "help", "improve" and "look at" feel natural, but they ask the AI to guess what action to take. A strong task names the action, the target and the scope — and makes the outcome checkable.',
        objective: 'Write task instructions that are clear, specific and easy for an AI to act on.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Help me with my essay."</p>
              <p class="lumora-compare-result">Likely result: Generic writing advice, a complete rewrite you didn\'t ask for, or questions about what "help" means.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Review my 600-word persuasive essay introduction for a clear thesis and logical hook. Suggest two specific revisions, then rewrite the first paragraph."</p>
              <p class="lumora-compare-result">Likely result: Targeted feedback on the exact parts you named, followed by a revised paragraph.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Action, Target and Scope',
        paragraphs: [
          'A clear task starts with an action verb: explain, compare, outline, rewrite, classify, critique, summarize, generate or debug. The verb tells the model what kind of thinking or output you expect.',
          'Next, name the target — the paragraph, dataset, idea, option or code — and the scope, such as which minimum wage or which three options to compare. Without a target, the model fills in its own.',
          'Finally, define what done looks like. That might be a specific deliverable, a set of criteria or a sequence. If a request has several steps, number them or split them so the model can follow the order.'
        ],
        diagrams: [
          {
            caption: 'From vague wish to actionable task',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Vague Request</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Action Verb</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Target + Scope</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Success Check</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What if I have multiple tasks?',
            content: 'Either number the steps in a clear order, or ask for one step at a time. A long unordered list of goals often causes the model to do the easiest parts and skip the rest.'
          },
          {
            title: 'How specific is specific enough?',
            content: 'Use a simple test: could two capable people read the task and produce wildly different outputs? If yes, add the missing scope, audience or criteria. If no, stop adding detail — more words can bury the point.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Sharpening the Task',
        intro: 'Watch vague requests turn into actions the model can actually complete.',
        comparisons: [
          {
            weak: 'Make my resume better.',
            strong: 'Rewrite three software engineering resume bullets to include measurable outcomes. Keep each bullet under 25 words and preserve the original facts — do not invent numbers.',
            note: 'The action is concrete, the scope is three bullets, and the guardrail prevents made-up achievements.'
          },
          {
            weak: 'Tell me about marketing.',
            strong: 'Create a five-item checklist for planning a small product launch for a student club. Each item should include one sentence on why it matters.',
            note: 'The topic becomes a specific deliverable with a clear format and audience context.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Writing Tasks That Land',
        tabs: [
          {
            title: 'Start with an action verb',
            content: `
              <p>The verb sets the job. Choose one that matches the outcome you want.</p>
              <ul class="lumora-points">
                <li><strong>Explain:</strong> make a concept understandable.</li>
                <li><strong>Compare:</strong> weigh options against criteria.</li>
                <li><strong>Critique:</strong> identify strengths and weaknesses.</li>
                <li><strong>Rewrite:</strong> produce a new version of existing text.</li>
                <li><strong>Outline:</strong> give structure before details.</li>
              </ul>
            `
          },
          {
            title: 'Name the target and scope',
            content: `
              <p>Replace pronouns and vague nouns with the actual thing.</p>
              <ul class="lumora-points">
                <li><strong>Vague:</strong> "Look at this and tell me what is wrong."</li>
                <li><strong>Specific:</strong> "Find the two unclear steps in this recipe for a beginner cook."</li>
                <li>Bound the size: "three bullets", "two options", "one paragraph per section".</li>
              </ul>
            `
          },
          {
            title: 'Sequence multi-step work',
            content: `
              <p>When order matters, number the steps and tell the model whether to pause between them.</p>
              <ol class="lumora-points lumora-points--numbered">
                <li>Summarize the article in three bullets.</li>
                <li>Identify one unsupported claim.</li>
                <li>Suggest one sentence that would strengthen the evidence.</li>
              </ol>
            `
          },
          {
            title: 'Define done',
            content: `
              <p>Say what a successful answer contains so you can check it quickly.</p>
              <ul class="lumora-points">
                <li>"End with one recommended next step."</li>
                <li>"Include a table with four columns."</li>
                <li>"Flag any assumption you had to make."</li>
              </ul>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Task Sharpener',
        intro: 'Turn a vague request into a sharp, actionable task. Fill in each part to see the assembled instruction.',
        fields: ['action', 'target', 'scope', 'success'],
        fieldLabels: {
          action: 'Action Verb',
          target: 'Target',
          scope: 'Scope and Limits',
          success: 'Success Criteria'
        },
        fieldPlaceholders: {
          action: 'e.g., Rewrite',
          target: 'e.g., My three project descriptions on my portfolio site',
          scope: 'e.g., Keep each under 40 words and preserve all facts',
          success: 'e.g., Each description starts with a clear outcome'
        },
        exampleResponse: 'Example illustration: The prompt now tells the model exactly what action to take, which material to work on, how far to go and how to judge success. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Get Ready for a Presentation',
        instruction: 'Rewrite the weak prompt into a clear task. Include an action, a target, a reasonable scope and a success check.',
        hint: 'What should the AI actually produce? What should it focus on? What should be left out? How will you know the answer is useful?',
        weakPrompt: 'Can you help me get ready for my presentation?',
        answerCheck: {
          minWords: 20,
          minCriteria: 3,
          criteria: [
            { label: 'Concrete action', any: ['create', 'write', 'outline', 'draft', 'build', 'plan', 'design', 'produce', 'generate'], required: true },
            { label: 'Target or focus', any: ['focus on', 'about', 'topic', 'presentation on', 'target', 'audience', 'for a', 'for an', 'slide'] },
            { label: 'Reasonable scope', any: ['limit', 'only ', 'no more than', 'under ', 'within ', 'avoid', 'exclude', 'fewer', 'concise', 'scope'], required: true },
            { label: 'Success check', any: ['success', 'check', 'criteria', 'ensure', 'so that', 'verify', 'evaluate', 'make sure', 'how will i know', 'useful'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'A strong task starts with a concrete action verb.',
          'Naming the target and scope stops the model from guessing.',
          'Multi-step work is easier to follow when steps are numbered or split.',
          'Defining "done" makes the answer easier to evaluate and reuse.'
        ],
        skills: ['Task writing', 'Actionable instructions', 'Scope definition'],
        nextLesson: 'lesson-06'
      }
    ]
  },

  'lesson-06': {
    id: 'lesson-06',
    title: 'Context Engineering Basics',
    difficulty: 'Beginner to Intermediate',
    estimatedTime: '20–25 minutes',
    description: 'Learn how to provide relevant background information to AI systems.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Right Background, Not All the Background',
        problem: 'The same request can produce a generic answer or a perfect one depending on the context you provide. Context engineering is the skill of giving the AI the audience, situation, prior knowledge and goal it needs — without drowning it in irrelevant detail.',
        objective: 'Select and organize the background information that genuinely changes the response.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Write a cover letter."</p>
              <p class="lumora-compare-result">Likely result: A generic template with empty placeholders and no connection to your experience.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Write a three-paragraph cover letter for a junior web developer role at a local startup. I am a final-year computer science student with two React class projects and no formal work experience. Emphasize willingness to learn and connect my projects to the role. Keep it friendly and professional."</p>
              <p class="lumora-compare-result">Likely result: A letter that reflects your actual experience and targets the role instead of filling blanks.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'What Counts as Context',
        paragraphs: [
          'Context is the background that helps the model tailor its answer: who the answer is for, what situation prompted it, what you already know or have tried, and what outcome you need.',
          'Relevant context reduces generic filler. If you are writing to a landlord about a leaking tap, the fact that you reported it last week changes the message. The color of your curtains does not.',
          'Good context is concise and placed early, near the task it supports. Summaries often work better than long raw dumps, especially when the context window is limited.'
        ],
        diagrams: [
          {
            caption: 'Context shapes the same task around your situation',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Task</div>
                <div class="lumora-flow-arrow">+</div>
                <div class="lumora-flow-step">Audience</div>
                <div class="lumora-flow-arrow">+</div>
                <div class="lumora-flow-step">Situation</div>
                <div class="lumora-flow-arrow">+</div>
                <div class="lumora-flow-step">Goal</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Tailored Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How much context is too much?',
            content: 'Cut any detail that would not change the answer. A useful test: if the detail disappeared, would the model\'s response get noticeably worse? If not, leave it out. Long context also costs tokens and can bury the important instructions.'
          },
          {
            title: 'What context should I never include?',
            content: 'Do not paste passwords, API keys, private identification numbers or other sensitive data you would not share with a service provider. When you need to explain a situation, anonymize names and details first.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Context Changes the Answer',
        intro: 'Compare what the model can do with almost no context versus a useful, concise background.',
        comparisons: [
          {
            weak: 'Write an email to my professor.',
            strong: 'Write a polite two-paragraph email to my professor asking for a two-day extension on a database assignment. I was sick earlier this week, I have already submitted the first part, and this is my first extension request in the course.',
            note: 'Audience, reason, prior actions and tone constraints give the model everything it needs to draft a realistic message.'
          },
          {
            weak: 'Make me a workout plan.',
            strong: 'Create a beginner-friendly three-day home workout plan. I can train 30 minutes per day, have two dumbbells and a mat, and want to improve general fitness without a gym.',
            note: 'Limitations, experience level, available equipment and goal make the plan usable instead of generic.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Engineering Useful Context',
        tabs: [
          {
            title: 'What counts as context',
            content: `
              <ul class="lumora-points">
                <li><strong>Audience:</strong> who will read or use the answer.</li>
                <li><strong>Situation:</strong> what is happening and why now.</li>
                <li><strong>Prior knowledge:</strong> what the reader or you already know.</li>
                <li><strong>Goal:</strong> what success looks like beyond finishing the task.</li>
                <li><strong>Constraints:</strong> limits on time, budget, tools or scope.</li>
              </ul>
            `
          },
          {
            title: 'Choose relevant details',
            content: `
              <p>Sort details into two piles: <strong>changes the answer</strong> and <strong>nice to know</strong>. Keep only the first pile.</p>
              <ul class="lumora-points">
                <li>For a budget plan, income and fixed costs matter; your favorite movie does not.</li>
                <li>For a study guide, exam date and weak topics matter; your full course history may not.</li>
              </ul>
            `
          },
          {
            title: 'Pair context with the task',
            content: `
              <p>Context should clearly support the action. Use a simple order: task first, then the background that shapes it.</p>
              <p><strong>Task:</strong> "Rewrite my bio for a portfolio site."</p>
              <p><strong>Context:</strong> "I am a second-year design student applying for internships. I lead a campus art club and have two class projects in UX and branding. Keep the tone confident but not boastful."</p>
            `
          },
          {
            title: 'Privacy and accuracy',
            content: `
              <ul class="lumora-points">
                <li>Anonymize names, organizations and contact details.</li>
                <li>Never include passwords, keys or private records.</li>
                <li>Give facts, not assumptions the model should treat as true.</li>
                <li>When the answer depends on updated information, verify separately.</li>
              </ul>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Context Builder',
        intro: 'Write a task with just enough background to get a tailored response. Treat this as practice for applying context to any prompt.',
        fields: ['task', 'audience', 'situation', 'background'],
        fieldLabels: {
          task: 'Task',
          audience: 'Audience',
          situation: 'Situation',
          background: 'Relevant Background'
        },
        fieldPlaceholders: {
          task: 'e.g., Draft a reply to a project teammate',
          audience: 'e.g., A teammate who is new to the project',
          situation: 'e.g., They missed a deadline and need a polite nudge',
          background: 'e.g., We have a client review in two days; they finished the research but not the slides'
        },
        exampleResponse: 'Example illustration: The combined prompt gives the model a clear task plus only the background that changes the reply. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Give the AI What It Needs',
        instruction: 'Rewrite the prompt by adding concise context about the audience, situation and goal. Avoid adding irrelevant detail.',
        hint: 'Who is the message for? What has already happened? What outcome do you want?',
        weakPrompt: 'Write a message to my landlord.',
        answerCheck: {
          minWords: 15,
          minCriteria: 3,
          criteria: [
            { label: 'Audience', any: ['landlord', 'audience', 'to my', 'for my'], required: true },
            { label: 'Situation or context', any: ['because', 'since', 'situation', 'context', 'after', 'leak', 'repair', 'issue', 'problem', 'broken', 'damaged', 'faulty', 'recently', 'when '], required: true },
            { label: 'Desired outcome', any: ['goal', 'want', 'need', 'ask', 'request', 'expect', 'outcome', 'so that', 'resolve', 'fix', 'repair', 'refund', 'schedule', 'confirm'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Context includes audience, situation, prior knowledge, goal and limits.',
          'Relevant context makes answers specific; irrelevant context adds noise.',
          'Keep context concise, place it early and pair it with a clear task.',
          'Never include secrets or private data; verify facts that matter.'
        ],
        skills: ['Context selection', 'Audience awareness', 'Prompt personalization'],
        nextLesson: 'lesson-07'
      }
    ]
  },

  'lesson-07': {
    id: 'lesson-07',
    title: 'Constraints and Instructions',
    difficulty: 'Beginner to Intermediate',
    estimatedTime: '15–20 minutes',
    description: 'Learn to control length, scope, tone and limitations in AI responses.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Power of Limits',
        problem: 'Without limits, an AI tends to give you everything — more length, more tangents, more caveats than you need. Constraints narrow the response to something focused and usable. The key is choosing realistic limits that do not contradict each other.',
        objective: 'Write clear constraints for length, scope, tone and exclusions.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Explain credit scores."</p>
              <p class="lumora-compare-result">Likely result: A long overview covering history, formulas and every possible factor — too much for a quick answer.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Explain credit scores to a 20-year-old opening their first credit card. Use under 150 words, define three key terms, avoid financial advice, and end with one practical tip."</p>
              <p class="lumora-compare-result">Likely result: A concise, audience-appropriate explanation with a clear ending and no unwanted advice.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Types of Constraints',
        paragraphs: [
          'Constraints define the boundaries of an answer. They include length (word or item counts), scope (what to cover and skip), tone (formal, friendly, neutral), format (list, table, paragraph) and exclusions (what not to include).',
          'Measurable constraints work better than vague ones. "Under 120 words" is clearer than "short"; "two examples" is clearer than "a few examples"; "plain language" is clearer than "keep it simple".',
          'Constraints can conflict. "Be extremely brief" plus "explain every step in detail" pulls in two directions. When limits must compete, state the priority — for example, "cover only the two most important risks, with a one-sentence explanation each".',
        ],
        diagrams: [
          {
            caption: 'Constraints focus the response',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Task</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Constraints</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Focused Response</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What if I add too many constraints?',
            content: 'Too many rules can make the answer stiff and cause the model to drop one. Keep constraints that protect the outcome — length, scope and exclusions — and remove cosmetic rules that do not change how you will use the response.'
          },
          {
            title: 'How do I fix conflicting constraints?',
            content: 'Decide which constraint wins and say so explicitly. For example: "Keep the whole answer under 100 words; mention only the two biggest risks, not every possible issue."'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Constraints in Practice',
        intro: 'These prompts cover the same task, but the constrained versions are far easier to use.',
        comparisons: [
          {
            weak: 'Explain the water cycle to me.',
            strong: 'Explain the water cycle to a 12-year-old in under 80 words. Use one everyday analogy and avoid scientific names unless you define them.',
            note: 'Audience and length constraints force a focused explanation with no jargon dump.'
          },
          {
            weak: 'Write a SQL query to find inactive users.',
            strong: 'Write a single PostgreSQL query to find users with no login in the last 30 days. Use the tables users(id, last_login_at) and logins(user_id, created_at). Add comments only for non-obvious parts.',
            note: 'Scope, language and exclusion rules turn a broad request into a precise technical deliverable.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Constraint Techniques',
        tabs: [
          {
            title: 'Types of constraints',
            content: `
              <ul class="lumora-points">
                <li><strong>Length:</strong> "under 200 words", "exactly five bullets".</li>
                <li><strong>Scope:</strong> "only the first chapter", "compare just two options".</li>
                <li><strong>Tone:</strong> "professional", "encouraging", "neutral and factual".</li>
                <li><strong>Exclusions:</strong> "do not invent statistics", "avoid jargon".</li>
              </ul>
            `
          },
          {
            title: 'Make limits measurable',
            content: `
              <p>Replace hazy adjectives with something you can check.</p>
              <ul class="lumora-points">
                <li>"Short" → "three sentences".</li>
                <li>"A few examples" → "two concrete examples".</li>
                <li>"Simple" → "plain language for a first-year student".</li>
              </ul>
            `
          },
          {
            title: 'Handle conflicts',
            content: `
              <p>Look for rules that fight each other and set a priority.</p>
              <ul class="lumora-points">
                <li><strong>Conflict:</strong> "Be concise but explain everything in depth."</li>
                <li><strong>Fix:</strong> "Give a 100-word overview, then a short list of the two most important details."</li>
              </ul>
            `
          },
          {
            title: 'When to skip constraints',
            content: `
              <p>Do not add rules that do not serve the task. For brainstorming or exploratory questions, unnecessary limits can cut off useful ideas. Start with one or two constraints that protect the outcome, then add more only if the response drifts.</p>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Constraint Builder',
        intro: 'Add practical constraints to a task so the outcome is focused and easy to check.',
        fields: ['task', 'length_format', 'tone', 'avoid'],
        fieldLabels: {
          task: 'Task',
          length_format: 'Length and Format',
          tone: 'Tone',
          avoid: 'Avoid or Limit'
        },
        fieldPlaceholders: {
          task: 'e.g., Explain what a deductible is',
          length_format: 'e.g., Two short paragraphs, no bullet points',
          tone: 'e.g., Clear and reassuring for a first-time insurance buyer',
          avoid: 'e.g., Do not give advice on choosing a plan; avoid insurance jargon'
        },
        exampleResponse: 'Example illustration: The prompt sets measurable boundaries around a task, keeping the response focused and usable. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Bring an Answer Under Control',
        instruction: 'Rewrite this very broad prompt by adding realistic constraints on scope, length, tone and what to avoid.',
        hint: 'Narrow the topic, set a measurable length, name the audience or tone, and exclude something that would otherwise make the answer sprawl.',
        weakPrompt: 'Tell me everything about investing.',
        answerCheck: {
          minWords: 20,
          minCriteria: 4,
          criteria: [
            { label: 'Narrow scope', any: ['scope', 'focus on', 'only ', 'beginner', 'low-risk', 'index', 'retirement', 'first-time', 'basics', 'specific'], required: true },
            { label: 'Measurable length', any: ['words', 'sentences', 'bullets', 'steps', 'minutes', 'characters', 'no more than', 'at most', 'under '], required: true },
            { label: 'Tone or audience', any: ['tone', 'audience', 'beginner', 'for a', 'for an', 'plain', 'simple', 'friendly', 'neutral', 'cautious', 'non-technical', 'student'] },
            { label: 'Things to avoid', any: ['avoid', 'do not', 'don\'t', 'exclude', 'without', 'leave out', 'skip', 'steer clear'], required: true },
            { label: 'Output format', any: ['format', 'list', 'table', 'steps', 'bullets', 'sections', 'checklist'] }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Constraints define length, scope, tone, format and exclusions.',
          'Measurable limits are easier for a model to follow than vague adjectives.',
          'Conflicting constraints need an explicit priority.',
          'Use only constraints that protect the outcome you need.'
        ],
        skills: ['Constraint writing', 'Scope control', 'Instruction design'],
        nextLesson: 'lesson-08'
      }
    ]
  },

  'lesson-08': {
    id: 'lesson-08',
    title: 'Output Formatting',
    difficulty: 'Intermediate',
    estimatedTime: '20–25 minutes',
    description: 'Learn to get structured responses such as tables, lists and JSON.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Shaping the Answer',
        problem: 'A brilliant answer in a wall of text is still hard to use. Output formatting tells the AI how to organize its response — as a table, checklist, JSON object or step-by-step guide. Clear output contracts make answers scannable and ready for the next step.',
        objective: 'Specify output structures that fit the task and check that they are actually followed.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Compare three project management tools."</p>
              <p class="lumora-compare-result">Likely result: Long paragraphs that are hard to compare side by side.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Prompt</h4>
              <p class="lumora-prompt-text">"Compare Trello, Asana and Notion in a table with columns: Tool, Best For, Key Strength, Main Limitation. Add one two-sentence recommendation for a five-person student team."</p>
              <p class="lumora-compare-result">Likely result: A scannable table that makes comparing the options fast, followed by a focused recommendation.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Output Is a Contract',
        paragraphs: [
          'Think of output instructions as a contract for the response. You are not just asking for information; you are asking for it in a shape you can read, compare or feed into another tool.',
          'Different jobs need different shapes: tables for comparisons, numbered lists for procedures, checklists for audits, sections for reports and JSON for structured data that software will process.',
          'Formatting is not guaranteed, especially in long answers. Check that required fields or columns exist, and re-prompt with one specific correction if the structure drifts.'
        ],
        diagrams: [
          {
            caption: 'Task plus output contract produces a usable response',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Task</div>
                <div class="lumora-flow-arrow">+</div>
                <div class="lumora-flow-step">Output Contract</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Structured Response</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Use or Validate</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'When should I ask for JSON?',
            content: 'Use JSON when software will parse the response or when you need fixed fields across many items. Include the exact keys, value types and whether a JSON-only response is required. Always validate or test the output before relying on it.'
          },
          {
            title: 'Can I show an example format?',
            content: 'Yes — a mini template is one of the clearest ways to define output. Show the skeleton with placeholder text, then say which fields are required.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Output Formats That Work',
        intro: 'Compare unstructured answers with responses shaped for a clear purpose.',
        comparisons: [
          {
            weak: 'Extract the action items from these meeting notes.',
            strong: 'Extract action items from this meeting notes text as a table with columns: Owner, Task, Deadline. Use "Unassigned" when no owner is stated. If a deadline is missing, write "TBD".',
            note: 'Explicit columns and missing-value rules make the output predictable and ready to paste into a tracker.'
          },
          {
            weak: 'Give me a JSON object for this customer record.',
            strong: 'Return a JSON object with keys: name (string), email (string), plan (string), active (boolean). Use this record: [record text]. Return JSON only, with no explanation.',
            note: 'Listing keys and types turns a vague request into a checkable schema.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Choosing and Checking Formats',
        tabs: [
          {
            title: 'Pick the right format',
            content: `
              <ul class="lumora-points">
                <li><strong>Table:</strong> compare options across shared criteria.</li>
                <li><strong>Numbered list:</strong> steps that must happen in order.</li>
                <li><strong>Checklist:</strong> items to verify or complete.</li>
                <li><strong>Sections:</strong> reports with clear headings.</li>
                <li><strong>JSON:</strong> structured data for tools or code.</li>
              </ul>
            `
          },
          {
            title: 'Tables and lists',
            content: `
              <p>Name columns and constraints explicitly.</p>
              <div class="lumora-table-wrap">
                <table class="lumora-data-table">
                  <thead><tr><th>Scenario</th><th>Useful Format</th></tr></thead>
                  <tbody>
                    <tr><td>Compare plans</td><td>Table with fixed criteria</td></tr>
                    <tr><td>Follow a process</td><td>Numbered steps</td></tr>
                    <tr><td>Prepare for launch</td><td>Checklist</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            title: 'JSON and schemas',
            content: `
              <p>Specify keys, types and required fields. Show a skeleton if the structure is non-obvious.</p>
              <pre class="lumora-code">{
  "title": "string",
  "priority": "low | medium | high",
  "done": false
}</pre>
              <p>Models can still produce invalid JSON occasionally, so validate the result before automated use.</p>
            `
          },
          {
            title: 'Validate the output',
            content: `
              <ul class="lumora-points">
                <li>Check that every requested section or column is present.</li>
                <li>Confirm counts and constraints actually match.</li>
                <li>If the format drifts, reply with one precise fix: "Return only the table and add the missing Deadline column."</li>
                <li>Never parse or publish structured output without a quick check.</li>
              </ul>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Structured Output Builder',
        intro: 'Write a task and an output contract. Use the fields below to define the shape, required parts and validation rules.',
        fields: ['task', 'format', 'structure', 'rules'],
        fieldLabels: {
          task: 'Task',
          format: 'Format',
          structure: 'Required Structure',
          rules: 'Validation Rules'
        },
        fieldPlaceholders: {
          task: 'e.g., Summarize feedback from five customer interviews',
          format: 'e.g., Markdown table',
          structure: 'e.g., Columns: Theme, Evidence, Suggested Action',
          rules: 'e.g., Maximum 5 rows; use "Unclear" if evidence is missing'
        },
        exampleResponse: 'Example illustration: The assembled prompt tells the model exactly how to organize the answer and what to check. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Shape a Security Briefing',
        instruction: 'Rewrite the prompt so the answer is easy to scan for a non-technical team. Specify a format, required parts and at least one validation rule.',
        hint: 'A table or prioritized checklist works well. Name what each row/item should contain and what to leave out.',
        weakPrompt: 'List some common cybersecurity mistakes.',
        answerCheck: {
          minWords: 20,
          minCriteria: 4,
          criteria: [
            { label: 'Scannable format', any: ['table', 'checklist', 'bullets', 'numbered', 'sections', 'format'], required: true },
            { label: 'Required parts', any: ['include', 'each row', 'each item', 'column', 'must contain', 'should contain', 'parts', 'sections', 'priority', 'severity', 'example', 'fix'], required: true },
            { label: 'Non-technical audience', any: ['non-technical', 'team', 'staff', 'employees', 'audience', 'for a', 'for an', 'plain language'], required: true },
            { label: 'Validation rule', any: ['must', 'require', 'verify', 'validate', 'check', 'ensure', 'confirm', 'rule', 'if missing', 'label', 'do not'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Output instructions act as a contract for structure and presentation.',
          'Tables suit comparisons; lists suit steps; JSON suits data for tools.',
          'Name required columns, keys, types and missing-value rules.',
          'Check structured output and validate JSON before relying on it.'
        ],
        skills: ['Output formatting', 'Structured prompting', 'Schema writing'],
        nextLesson: 'lesson-09'
      }
    ]
  }

});
