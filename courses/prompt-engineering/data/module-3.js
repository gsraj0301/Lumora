/* ==========================================================================
   LUMORA — Prompt Engineering · Module 3: Prompting Techniques (Lessons 09–11)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-09': {
    id: 'lesson-09',
    title: 'Example-Based Prompting',
    difficulty: 'Intermediate',
    estimatedTime: '20–25 minutes',
    description: 'Use zero-shot, one-shot and few-shot examples to guide AI behavior.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Show, Don\'t Just Tell',
        problem: 'Some instructions are easier to demonstrate than to describe. If you want a specific label, tone or format, showing one or two examples can teach the pattern faster than a paragraph of rules. This is the heart of zero-shot, one-shot and few-shot prompting.',
        objective: 'Choose when to use examples and write consistent examples that guide the response.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Prompt</h4>
              <p class="lumora-prompt-text">"Classify this customer message as Billing, Technical or General: 'My invoice shows a charge I do not recognize.'"</p>
              <p class="lumora-compare-result">Likely result: Usually fine, but labels and reasoning can vary across messages and feel inconsistent.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Few-Shot Prompt</h4>
              <p class="lumora-prompt-text">"Classify messages into Billing, Technical or General. Examples: 'The app closes when I export.' → Technical. 'How do I reset my password?' → General. 'Why was I charged twice?' → Billing. Now classify: 'My invoice shows a charge I do not recognize.' Return only the label."</p>
              <p class="lumora-compare-result">Likely result: A consistent label in the requested format, guided by the patterns you demonstrated.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Zero, One and Few',
        paragraphs: [
          'Zero-shot prompting gives instructions with no examples. It works well for common tasks such as summarizing, explaining or drafting when the desired behavior is easy to describe.',
          'One-shot prompting provides a single example; few-shot prompting provides several. Examples are especially useful when the output must follow a specific label set, tone, format or decision pattern.',
          'The quality of examples matters more than the quantity. Each example should be correct, representative of the real inputs and consistent with the others. Contradictory or unrepresentative examples teach the wrong pattern.'
        ],
        diagrams: [
          {
            caption: 'Examples help the model infer the pattern',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Instructions</div>
                <div class="lumora-flow-arrow">+</div>
                <div class="lumora-flow-step">Examples</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Pattern</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Consistent Output</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'When should I use examples?',
            content: 'Use examples when the task involves classification, a house style, a tricky format or edge cases that are hard to explain. Skip them for simple one-off tasks where clear instructions are enough.'
          },
          {
            title: 'How many examples do I need?',
            content: 'Often two to five well-chosen examples are enough to establish a pattern. Include an edge case if it matters. More examples consume context and can add noise if they repeat the same thing.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Instructions vs Examples',
        intro: 'See how adding examples makes an output pattern easier to follow consistently.',
        comparisons: [
          {
            weak: 'Rewrite this sentence to be more professional: "Hey, send me that file ASAP."',
            strong: 'Rewrite messages to be polite and professional. Example: "Can you send me the report by Friday?" becomes "Could you please share the report by Friday?" Now rewrite: "Hey, send me that file ASAP."',
            note: 'The example demonstrates the level of formality and how much rewriting is expected.'
          },
          {
            weak: 'Extract the date and amount from this receipt.',
            strong: 'Extract receipt details as JSON with keys date (YYYY-MM-DD) and amount (number). Example: "Paid on 3 March 2026: $42.50" → {"date":"2026-03-03","amount":42.5}. Now process: "Paid on 18 April 2026: $19.99". Return JSON only.',
            note: 'A single example communicates the schema, date format and numeric style in one compact block.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Using Examples Well',
        tabs: [
          {
            title: 'Zero, one and few-shot',
            content: `
              <ul class="lumora-points">
                <li><strong>Zero-shot:</strong> instructions only — fast and flexible.</li>
                <li><strong>One-shot:</strong> one example — establishes a format or tone.</li>
                <li><strong>Few-shot:</strong> several examples — teaches labels, edge cases and patterns.</li>
                <li>Fewer examples leave more room for the actual input; more examples can improve consistency.</li>
              </ul>
            `
          },
          {
            title: 'What makes a good example',
            content: `
              <ul class="lumora-points">
                <li>It is correct and genuinely represents the task.</li>
                <li>It matches the format you want for the final answer.</li>
                <li>Examples agree with one another — no hidden contradictions.</li>
                <li>Include an edge case when the boundary matters.</li>
              </ul>
            `
          },
          {
            title: 'Formatting examples clearly',
            content: `
              <p>Make the input and desired output easy to tell apart. A simple repeated pattern works best.</p>
              <pre class="lumora-code">Input: "The app crashes on upload."
Label: Technical

Input: "How do I change my email?"
Label: General

Input: "I was charged twice this month."
Label: Billing</pre>
              <p>Then state clearly what the model should do for the new input.</p>
            `
          },
          {
            title: 'Common pitfalls',
            content: `
              <ul class="lumora-points">
                <li><strong>Contradictory examples</strong> that apply different rules.</li>
                <li><strong>Too many examples</strong> that crowd out the task and context.</li>
                <li><strong>Examples with wrong answers</strong> — the model may copy the mistake.</li>
                <li><strong>Examples that do not match the real input</strong>, such as short examples when real inputs are long and messy.</li>
              </ul>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Few-Shot Prompt Builder',
        intro: 'Teach the model a pattern with examples. Define the task, rules, example inputs/outputs and the output format.',
        fields: ['task', 'categories_or_rules', 'examples', 'output_format'],
        fieldLabels: {
          task: 'Task',
          categories_or_rules: 'Labels or Rules',
          examples: 'Examples (Input → Output)',
          output_format: 'Output Format'
        },
        fieldPlaceholders: {
          task: 'e.g., Label student questions by topic',
          categories_or_rules: 'e.g., Algebra, Geometry, Probability, Other',
          examples: 'e.g., "Solve 2x + 3 = 7" → Algebra; "Find the circle area" → Geometry',
          output_format: 'e.g., Label only; if unclear, use Other'
        },
        exampleResponse: 'Example illustration: The assembled prompt combines a clear task, label rules, demonstration examples and an output rule. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Teach the Pattern',
        instruction: 'Rewrite the prompt so it uses examples to classify reviews as Positive, Negative or Neutral. Include at least two examples and a clear output format.',
        hint: 'Demonstrate the exact label format with real-sounding review snippets. Add one neutral example if the middle category is easy to confuse.',
        weakPrompt: 'Sort these reviews into positive or negative.',
        answerCheck: {
          minWords: 30,
          minCriteria: 4,
          criteria: [
            { label: 'All three labels', all: ['positive', 'negative', 'neutral'], required: true },
            { label: 'At least two examples', minExamples: 2, required: true },
            { label: 'Clear output format', any: ['format', 'return', 'output', 'label', 'json', 'list', 'table'], required: true },
            { label: 'Classification task', any: ['classify', 'categorize', 'label', 'sort', 'identify'], required: true }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Zero-shot uses instructions only; one-shot and few-shot add examples.',
          'Examples are powerful for labels, tone, formats and edge-case patterns.',
          'Good examples are correct, representative and mutually consistent.',
          'More examples are not always better — examples consume context and can add noise.'
        ],
        skills: ['Few-shot prompting', 'Pattern demonstration', 'Example design'],
        nextLesson: 'lesson-10'
      }
    ]
  },

  'lesson-10': {
    id: 'lesson-10',
    title: 'Iterative Prompting',
    difficulty: 'Intermediate',
    estimatedTime: '20–25 minutes',
    description: 'Refine AI responses through feedback, critique and repeated interactions.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'First Draft, Then Refinement',
        problem: 'A single prompt rarely gets the best answer on the first try. Iterative prompting treats the first response as a draft: you evaluate it against what you need, give specific feedback, and ask for a targeted revision.',
        objective: 'Run a useful refinement loop using clear criteria and specific feedback.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Weak Iteration</h4>
              <p class="lumora-prompt-text">"Explain recursion." → "Make it better."</p>
              <p class="lumora-compare-result">Likely result: Another vague rewrite with no clear direction.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Structured Iteration</h4>
              <p class="lumora-prompt-text">"Explain recursion to a first-year student with no programming background." → "The mirror analogy is unclear. Rewrite only the first paragraph using a set of nested boxes, and keep it under 70 words."</p>
              <p class="lumora-compare-result">Likely result: A focused revision that fixes the exact problem without losing what already worked.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The Refinement Loop',
        paragraphs: [
          'Iteration is a loop: generate a draft, evaluate it against explicit criteria, turn the gaps into specific feedback, then ask for a targeted revision. The loop stops when the answer meets your criteria or when more changes stop helping.',
          'Vague follow-ups like "make it better" force the model to guess. Useful feedback names the problem and the direction: "The introduction repeats the conclusion; rewrite it to add a concrete example."',
          'You can also ask the model to critique its own draft against your criteria before revising. Self-critique is a useful lens, but you still decide what matters and verify facts.'
        ],
        diagrams: [
          {
            caption: 'A simple iterative refinement loop',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Prompt</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Draft</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Evaluate</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Specific Feedback</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Revised Prompt</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How do I give useful feedback?',
            content: 'Use three parts: what is wrong, why it matters and what should change. For example: "The second paragraph is too technical for my audience; replace the jargon with a plain-language analogy."'
          },
          {
            title: 'Can the AI critique its own work?',
            content: 'Yes, as a starting point. Ask it to compare the draft against your checklist and list gaps without rewriting yet. Then choose the changes you agree with; don\'t accept the critique or the revision blindly.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Feedback That Moves Forward',
        intro: 'Compare vague follow-ups with targeted revisions that preserve what already works.',
        comparisons: [
          {
            weak: 'Write a product description for a reusable water bottle.',
            strong: 'The draft is too generic. Rewrite paragraph 2 with one concrete use case for a commuter who refills during the day. Keep it under 60 words and keep the calm tone.',
            note: 'The follow-up names the weak section, gives a direction and protects the length and tone already chosen.'
          },
          {
            weak: 'Explain how compound interest works.',
            strong: 'Your explanation is accurate but includes three formulas. Keep the opening sentence, remove two formulas and add a short numerical example with a small monthly saving.',
            note: 'Feedback can remove as well as add: it tells the model what to keep, cut and add.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Iteration Skills',
        tabs: [
          {
            title: 'The refinement loop',
            content: `
              <ol class="lumora-points lumora-points--numbered">
                <li>Write a clear first prompt with a target output.</li>
                <li>Compare the draft against your criteria.</li>
                <li>Name the single most important gap.</li>
                <li>Ask for a targeted revision that preserves what works.</li>
                <li>Re-check and repeat only if needed.</li>
              </ol>
            `
          },
          {
            title: 'Feedback that works',
            content: `
              <p>Replace "better" with observable instructions.</p>
              <ul class="lumora-points">
                <li><strong>Vague:</strong> "Make it shorter."</li>
                <li><strong>Specific:</strong> "Cut the answer to 80 words and remove the history section."</li>
                <li><strong>Vague:</strong> "Use a friendlier tone."</li>
                <li><strong>Specific:</strong> "Rewrite the opening in a warmer tone and keep the facts unchanged."</li>
              </ul>
            `
          },
          {
            title: 'Self-critique prompts',
            content: `
              <p>Ask for diagnosis before revision, for example:</p>
              <pre class="lumora-code">Review the draft against these criteria:
1. Clear main point in the first paragraph.
2. One concrete example for each claim.
List only the gaps in a short list. Do not rewrite yet.</pre>
              <p>After you choose the gaps, request the revision with clear priorities.</p>
            `
          },
          {
            title: 'Knowing when to stop',
            content: `
              <p>Stop when the answer meets your criteria or when revisions stop improving it. Endless rephrasing can make a response worse. If you are stuck, rewrite the original prompt instead of adding more follow-up rules.</p>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Iteration Planner',
        intro: 'Plan a refinement prompt by naming the draft, the review focus and the exact revision instruction.',
        fields: ['draft_prompt', 'review_focus', 'revision_instruction'],
        fieldLabels: {
          draft_prompt: 'Draft Prompt',
          review_focus: 'Review Focus',
          revision_instruction: 'Revision Instruction'
        },
        fieldPlaceholders: {
          draft_prompt: 'e.g., Write a 150-word summary of this report for new employees',
          review_focus: 'e.g., Check clarity, length and whether the key risk is included',
          revision_instruction: 'e.g., Rewrite only the second paragraph in plain language, keep the summary under 150 words'
        },
        exampleResponse: 'Example illustration: The assembled prompt shows how to evaluate a draft and request a focused revision. Iteration with a real AI would involve sharing the actual draft and repeating until your criteria are met.'
      },
      {
        type: 'challenge',
        title: 'Turn "Better" Into a Revision',
        instruction: 'Replace this vague follow-up with an iterative refinement prompt: include what to evaluate, what to keep and what specific change you want.',
        hint: 'Reference the previous draft, name an observable target such as length or audience, and ask for one focused revision rather than "improve everything".',
        weakPrompt: 'That answer was okay. Make it better.',
        answerCheck: {
          minWords: 15,
          minCriteria: 4,
          criteria: [
            { label: 'References the previous draft', any: ['previous', 'draft', 'answer', 'response', 'above', 'current version', 'this version'], required: true },
            { label: 'What to evaluate', any: ['evaluate', 'review', 'assess', 'criteria', 'check', 'audit', 'compare'], required: true },
            { label: 'What to keep', any: ['keep', 'preserve', 'retain', 'do not change', 'leave ', 'maintain'], required: true },
            { label: 'Specific change', any: ['change', 'revise', 'shorten', 'tighten', 'rewrite', 'replace', 'focus on', 'reduce', 'expand', 'clarify', 'one focused'], required: true },
            { label: 'Observable target', any: ['words', 'sentences', 'audience', 'tone', 'length', 'examples', 'steps'] }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Treat the first response as a draft and refine it against clear criteria.',
          'Specific feedback names the issue, the direction and what to preserve.',
          'Self-critique can surface gaps, but you decide what matters.',
          'Stop iterating when criteria are met or changes stop helping.'
        ],
        skills: ['Iterative prompting', 'Constructive feedback', 'Draft revision'],
        nextLesson: 'lesson-11'
      }
    ]
  },

  'lesson-11': {
    id: 'lesson-11',
    title: 'Common Prompting Mistakes',
    difficulty: 'Intermediate',
    estimatedTime: '15–20 minutes',
    description: 'Identify and fix ambiguity, missing context, conflicting instructions and overloaded prompts.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Why Good Prompts Still Fail',
        problem: 'Even a well-meaning prompt can go sideways. The usual culprits are ambiguity, missing context, conflicting instructions, overloaded requests and unstated assumptions. Learning to spot these patterns makes fixing a prompt much faster than rewriting from scratch.',
        objective: 'Audit a prompt for common mistakes and fix the highest-impact problem first.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Overloaded Prompt</h4>
              <p class="lumora-prompt-text">"Write a detailed but short professional casual friendly email to my boss about the thing we discussed yesterday and make it funny but serious."</p>
              <p class="lumora-compare-result">Likely result: The model cannot satisfy several contradictory instructions at once, so it picks a random compromise.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Fixed Prompt</h4>
              <p class="lumora-prompt-text">"Write a friendly but professional two-paragraph email to my manager, Priya, asking for a short meeting about the project timeline we discussed yesterday. Keep it under 120 words and include two possible times from my calendar."</p>
              <p class="lumora-compare-result">Likely result: One clear task with a consistent tone, known recipient and concrete details.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The Four Usual Suspects',
        paragraphs: [
          'Ambiguity: vague verbs, pronouns and adjectives such as "this", "improve" or "professional" leave the model guessing. Fix by naming the action, the target and the desired standard.',
          'Missing context: the model does not know the audience, purpose or background. Fix by adding only the context that changes the answer. Conflicting instructions: rules such as "brief" and "cover everything in detail" cannot both fully apply. Fix by removing the loser or setting a priority.',
          'Overloading: cramming many unrelated asks into one prompt causes parts to be skipped. Fix by splitting into steps or asking for one deliverable at a time. Also check hidden assumptions — facts the model might invent to fill gaps.'
        ],
        diagrams: [
          {
            caption: 'A quick audit before sending a prompt',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Draft Prompt</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Audit</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Clarify</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Trim</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Revised Prompt</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'How can I audit a prompt quickly?',
            content: 'Ask four questions: Is the action clear? Does the model know the audience and situation? Do any two instructions fight each other? Am I asking for too many things at once? Fix the most damaging yes first.'
          },
          {
            title: 'Does adding more words fix ambiguity?',
            content: 'Rarely by itself. Extra words help only when they add decisions: a specific audience, a concrete example, a measurable limit. Repeating vague adjectives such as "really high quality" adds no information.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Spotting and Fixing Problems',
        intro: 'Look at what makes each weak prompt hard to follow, then see the corrected version.',
        comparisons: [
          {
            weak: 'Write a long one-paragraph summary and include every detail, but keep it super short and skimmable.',
            strong: 'Write a 120-word executive summary of the attached report in one paragraph. Focus on the main decision, the top risk and the deadline.',
            note: 'The fixed version resolves the length conflict by setting one target and prioritizing what the paragraph must include.'
          },
          {
            weak: 'Fix my thing from yesterday — you know what I mean — also make it sound better and maybe add some stuff.',
            strong: 'Review the second section of my research proposal, which I shared yesterday. Rewrite it to make the research question clearer in two sentences, then list one missing piece of evidence.',
            note: 'Pronouns and vague verbs are replaced with a specific target, action and output.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Mistake Audit Guide',
        tabs: [
          {
            title: 'Ambiguity and vague words',
            content: `
              <p>Watch for verbs and descriptors that could mean many things.</p>
              <ul class="lumora-points">
                <li>"Improve" → say what change counts as improvement.</li>
                <li>"Professional" → describe tone and audience.</li>
                <li>"This/that/it" → name the actual object.</li>
                <li>"A few" → give a number or range.</li>
              </ul>
            `
          },
          {
            title: 'Missing context and audience',
            content: `
              <ul class="lumora-points">
                <li>Who will read or use the answer?</li>
                <li>What situation or prior attempt does the model need to know?</li>
                <li>What outcome are you working toward?</li>
                <li>What should the model not assume or invent?</li>
              </ul>
            `
          },
          {
            title: 'Conflicts and overload',
            content: `
              <ul class="lumora-points">
                <li>Scan for opposite instructions: brief vs exhaustive, formal vs slangy.</li>
                <li>Give a priority when both matter: "three bullets max, covering only the top two risks".</li>
                <li>Count the deliverables. If there are more than two, number or split them.</li>
                <li>Remove requests that belong in a separate prompt.</li>
              </ul>
            `
          },
          {
            title: 'Quick audit checklist',
            content: `
              <ol class="lumora-points lumora-points--numbered">
                <li>Can I underline the exact action verb?</li>
                <li>Have I named the target and audience or situation?</li>
                <li>Do any constraints contradict each other?</li>
                <li>Is there one clear deliverable with a usable format?</li>
              </ol>
            `
          }
        ]
      },
      {
        type: 'experiment',
        title: 'Prompt Audit Builder',
        intro: 'Take a vague prompt, record the issues you spot and write a cleaner version.',
        fields: ['vague_prompt', 'issues_found', 'revised_prompt'],
        fieldLabels: {
          vague_prompt: 'Original Prompt',
          issues_found: 'Issues Found',
          revised_prompt: 'Revised Prompt'
        },
        fieldPlaceholders: {
          vague_prompt: 'e.g., Make my presentation better somehow',
          issues_found: 'e.g., Vague action, no audience, no format, no criteria for better',
          revised_prompt: 'e.g., Review my five-slide class presentation ...'
        },
        exampleResponse: 'Example illustration: The assembled prompt documents the audit before the fix, which makes a rewritten prompt easier to review and reuse. Actual AI responses will vary by model.'
      },
      {
        type: 'challenge',
        title: 'Audit and Repair',
        instruction: 'Rewrite this prompt to fix at least three common problems: ambiguity, missing context, conflicting instructions or overload. Write the improved version below.',
        hint: 'Decide on one deliverable, choose a consistent tone, name the audience and replace vague phrases with concrete details.',
        weakPrompt: 'Write me a long but short and detailed general thing about productivity tips for everyone that is fun but super formal, and include all the best tips and also make it personal to me even though I did not tell you anything about myself.',
        answerCheck: {
          minWords: 20,
          minCriteria: 4,
          criteria: [
            { label: 'One clear deliverable', any: ['deliverable', 'one ', 'single', 'specific', 'clearly', 'defined', 'exactly'], required: true },
            { label: 'Audience or context', any: ['audience', 'for a', 'for an', 'for new', 'student', 'professional', 'context', 'situation', 'who '], required: true },
            { label: 'Consistent tone', any: ['tone', 'formal', 'casual', 'friendly', 'professional', 'consistent'], required: true },
            { label: 'Concrete constraints', any: ['words', 'sentences', 'bullets', 'items', 'under ', 'at most', 'no more than', 'limit', 'avoid', 'exclude', 'only '], required: true },
            { label: 'Clear output format', any: ['format', 'list', 'steps', 'table', 'checklist', 'output', 'return', 'summarize'] }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Ambiguity, missing context, conflicting instructions and overload are the most common prompt failures.',
          'Replace vague words with specific actions, targets and standards.',
          'Resolve conflicts explicitly and split multi-part requests.',
          'A quick four-question audit catches most issues before you send a prompt.'
        ],
        skills: ['Prompt auditing', 'Ambiguity removal', 'Prompt repair'],
        nextLesson: 'lesson-12'
      }
    ]
  }

});
