/* ==========================================================================
   LUMORA — Context Engineering · Module 3: Knowledge & Memory (Lessons 09–12)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-09': {
    id: 'lesson-09',
    title: 'External Knowledge Sources',
    difficulty: 'Intermediate',
    estimatedTime: '20–25 minutes',
    description: 'Connect an assistant to trusted, current class information and decide what to do when the answer is not there.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The AI Does Not Know Your Class',
        problem: 'An AI’s training does not include your teacher’s updated assignment sheet, this term’s quiz rules, the library’s opening hours today or your class notes from yesterday. If an assistant must answer questions about your class, it needs sources it can check.',
        objective: 'Choose trusted class sources and decide how they stay current, private and clearly cited.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Answering from memory</h4>
              <p class="lumora-prompt-text">“Our quiz allows one attempt, I think. The assignment is probably due Friday.”</p>
              <p class="lumora-compare-result">Sounds confident, but the rules may have changed and the answer has no source.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Answering from a source</h4>
              <p class="lumora-prompt-text">“The current course page, updated in March 2026, says two quiz attempts are allowed. Source: Biology 10 course page, section 2.”</p>
              <p class="lumora-compare-result">The answer uses the current source, shows where it came from and can be checked.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'From Source to Answer',
        paragraphs: [
          'Class information lives in different places: course pages, class notes, teacher handouts, textbooks and school websites. An AI does not read those directly. First, the material is copied, cleaned and split into small sections. The sections are stored in a search index so they can be found quickly.',
          'When a student asks a question, the assistant searches for the most useful sections, adds the source name and date, and puts them in the AI’s context window. This is the knowledge part of a context system. The answer is only as good as the sources it can find and how trusted they are.',
          'Choose sources on purpose. Prefer official class pages over old group chats. Record when each source was updated. Make sure students only see material they are allowed to see. If the search finds nothing, say so clearly instead of guessing.'
        ],
        diagrams: [
          {
            caption: 'How class information reaches the AI',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Class sources</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Copy &amp; split into sections</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Search index</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Find &amp; cite</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">AI context</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why keep details about each source?',
            content: 'The source name, link, version and date help you judge whether a fact is current and trustworthy, show citations and fix wrong answers. A copied paragraph with no source is hard to trust or update.'
          },
          {
            title: 'What makes a source trustworthy?',
            content: 'It is kept up to date by the person responsible for it and is accepted as the official source. For example, the teacher’s current course page should be trusted over an old club handout.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Source Choices Have Consequences',
        intro: 'Compare different ways to choose sources for the same study assistant.',
        comparisons: [
          {
            weak: 'Use every handout ever shared in the class group chat.',
            strong: 'Use the current course page, class notes and textbook, with the teacher and update date listed. Leave out old drafts.',
            note: 'A small set of official sources reduces conflicting and outdated answers.'
          },
          {
            weak: 'Trust whichever answer sounds most confident.',
            strong: 'When two sources disagree, use the current official course page and say which source was used.',
            note: 'A clear rule tells the AI what to do when sources disagree.'
          },
          {
            weak: 'If nothing is found, answer from general knowledge.',
            strong: 'If no class source covers the question, say the information is unavailable and tell the student to ask the teacher.',
            note: 'A clear fallback prevents invented rules and false confidence.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Building a Class Knowledge System',
        tabs: [
          {
            title: 'List your sources',
            content: '<p>List the places that hold the facts students ask about: course page, class notes, textbook and teacher handouts. Note who owns each one, how often it changes and which source is the official one for each topic.</p>'
          },
          {
            title: 'Prepare the content',
            content: '<p>Copy the material into clean text, keep headings and tables clear, and split it into short sections. Add the source name, section and update date to each section. Poorly split sections are a common cause of bad search results.</p>'
          },
          {
            title: 'Find the right section',
            content: '<p>Match the student’s question to the most useful sections using both meaning and exact words. Put the best matches first, prefer current versions and hide material the student is not allowed to see.</p>'
          },
          {
            title: 'Cite and have a fallback',
            content: '<p>Ask the AI to cite the sections it used, and only those. When no trusted source covers the question, say what is missing and point the student to the teacher or another next step.</p>'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'Two Study Guides, Two Answers',
        eyebrow: 'Student study assistant',
        scenarioTitle: 'An old guide wins by mistake',
        situation: 'A student asks how many pages the final project must be. The assistant finds an old 2024 guide that says 5 pages and the current 2026 course page that says 8 pages. It answers “5 pages” and cites the old guide.',
        context: [
          { label: 'Source A', value: 'project-guide-2024.pdf — 5 pages, no owner listed' },
          { label: 'Source B', value: 'course page (updated 2026) — 8 pages, owned by the teacher' },
          { label: 'Search result', value: 'Both sections returned with equal priority' },
          { label: 'Outcome', value: 'An outdated answer presented as current' }
        ],
        question: 'What is the root cause, and what would you change in the knowledge system?',
        reveal: {
          whatHappened: 'Both versions of the guide were in the search index, and neither the search rules nor the instructions said which was current. The AI treated the old guide as equally valid.',
          insight: 'Good knowledge sources are not just about finding text. Source ownership, version and update dates decide which source should win when an old file is still around.',
          practice: 'Remove old guides from the active index, add update dates and owners, and tell the AI to prefer the most recent official course page and cite it.'
        }
      },
      {
        type: 'challenge',
        badge: 'Challenge',
        title: 'Plan Where the AI Will Find Answers',
        instruction: 'You are helping design a study assistant for your class. Describe which trusted sources it should use, how you would keep them up to date, how it should show or limit where information comes from, and what it should do when no source has the answer.',
        hint: 'Cover four areas: trusted class sources, keeping them current, privacy or citations, and what to do when nothing is found.',
        weakPrompt: 'Let the AI use whatever it knows about the school.',
        answerCheck: {
          minWords: 25,
          minCriteria: 3,
          criteria: [
            { label: 'Trusted sources', any: ['syllabus', 'course', 'document', 'handbook', 'catalog', 'official', 'source', 'notes', 'policy', 'knowledge base', 'website', 'class notes', 'course page', 'teacher', 'textbook', 'rubric', 'school website'], required: false },
            { label: 'Freshness and versions', any: ['update', 'current', 'version', 'fresh', 'date', 'review', 'stale', 'latest', 'new term', 'remove old', 'outdated'], required: false },
            { label: 'Access or citation', any: ['permission', 'access', 'private', 'cite', 'citation', 'source link', 'reference', 'role-based', 'own class', 'allowed'], required: false },
            { label: 'No-result fallback', any: ['if no', 'nothing', 'not found', 'missing', 'unavailable', 'unknown', 'cannot find', 'say so', 'fallback', 'instructor', 'escalat', 'ask the teacher', 'tell the student'], required: false }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'An AI cannot know your current class rules by itself. Connect it to trusted class sources.',
          'Class information goes through copying, splitting, indexing, searching and adding to the context.',
          'Source owners, update dates, privacy and citations decide whether an answer can be trusted.',
          'Always decide what the assistant should do when no source covers the question.'
        ],
        skills: ['Choosing sources', 'Organizing class knowledge', 'Planning citations'],
        nextLesson: 'lesson-10'
      }
    ]
  },

  'lesson-10': {
    id: 'lesson-10',
    title: 'RAG',
    difficulty: 'Advanced',
    estimatedTime: '25–30 minutes',
    description: 'Follow a retrieval-augmented generation (RAG) pipeline and see how finding the right pages leads to a better answer.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Find the Right Pages, Then Answer',
        problem: 'A student asks whether unused printing credit can be carried over to next semester. The answer is in a policy document and an FAQ, but there are hundreds of pages of campus information. Pasting all of them wastes space and buries the answer. RAG finds the few useful passages first, then asks the AI to answer using them.',
        objective: 'Follow a RAG pipeline and pick the evidence a supported answer needs.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Paste everything</h4>
              <p class="lumora-prompt-text">“Here is the entire 400-page student handbook. Can unused printing credit be carried over to next semester?”</p>
              <p class="lumora-compare-result">Slow and expensive, and the right rule is buried among hundreds of unrelated pages.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Use RAG</h4>
              <p class="lumora-prompt-text">Find the printing policy and printing FAQ → add their source labels → ask the AI to answer using them and cite them.</p>
              <p class="lumora-compare-result">A focused context, a source the student can check and plenty of room for the answer.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'How RAG Works, Step by Step',
        paragraphs: [
          'RAG stands for Retrieval-Augmented Generation. In simple words: find the right pages first, then ask the AI to answer using them. There are two parts. First, source documents are copied, split into small sections and stored in a search index. Second, a student’s question is used to search for the best sections, which are added to the AI’s context before it answers.',
          'Finding the right section takes more than one search. A good system searches by meaning and by exact words, puts the best matches first, removes old or unrelated pages, filters by permission and skips near-duplicate sections. Only then are the chosen sections added to the context.',
          'The AI must then be told to use the found evidence, cite it and admit when something is missing. Each stage has its own possible failure: badly split sections, missed pages, poor ranking, too much unrelated text or a fluent answer that goes beyond the sources. When a RAG answer is wrong, check the found sections before blaming the AI.'
        ],
        diagrams: [
          {
            caption: 'The two parts of RAG',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Sources → split into sections</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Search index</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Find &amp; rank</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Add to context</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Answer &amp; cite</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why use both meaning and exact words?',
            content: 'Searching by meaning finds pages that say the same thing in different words. Searching by exact words catches course codes, names and numbers. Using both and ranking the results helps the right page show up without filling the context with unrelated pages.'
          },
          {
            title: 'How do I know RAG is failing at the search step?',
            content: 'Save the question and the sections that were found. If the right page is not there, fix how the pages were split or searched. If the page is there but the answer ignores it, fix the instructions or the order of the sections.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'The RAG Steps and Where They Fail',
        tabs: [
          {
            title: 'Split the notes',
            content: '<p>Split material where the topic changes, keeping headings, tables and source details together. A section that cuts a table in half or mixes two topics makes search and answering harder.</p>'
          },
          {
            title: 'Find and rank',
            content: '<p>Search by meaning and exact words, then put the most useful sections first. Remove old or off-limits pages before anything is added to the context.</p>'
          },
          {
            title: 'Add the evidence',
            content: '<p>Remove duplicate sections, label each one with its source and save room for the instructions, question and answer. Leave out less useful results instead of filling all the space.</p>'
          },
          {
            title: 'Answer and cite',
            content: '<p>Tell the AI to answer from the sections provided and cite their source labels. If the sections do not support an answer, say what information is missing.</p>'
          }
        ]
      },
      {
        type: 'rag-pipeline',
        badge: 'Interactive Lab',
        title: 'RAG Pipeline Builder',
        heading: 'Find the Right Pages, Then Answer',
        intro: 'A student asks: “Can unused printing credit be carried over to next semester?” Go through the pipeline. At the search step, choose only the pages that answer this question.',
        gate: true,
        gateMessage: 'Complete the RAG pipeline and pass its search step before continuing.',
        question: 'Can unused printing credit be carried over to next semester?'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'RAG finds relevant pages first, then asks the AI to answer using them.',
          'Good RAG systems split sources clearly, search by meaning and exact words, rank results and remove old pages.',
          'Add only the best evidence, with source labels, and save space for the answer.',
          'When a RAG answer is wrong, check which pages were found first.'
        ],
        skills: ['RAG steps', 'Grounded answers', 'Choosing evidence'],
        nextLesson: 'lesson-11'
      }
    ]
  },

  'lesson-11': {
    id: 'lesson-11',
    title: 'AI Memory Systems',
    difficulty: 'Advanced',
    estimatedTime: '25–30 minutes',
    description: 'Store lasting facts across chats on purpose — and decide what to remember, update or forget.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Assistant Forgets You Every Session',
        problem: 'A student tells a study assistant, “I’m building a Flask app for my attendance project, and I prefer short examples.” In the next chat, the assistant suggests a different tool and gives long explanations. Without memory, every conversation starts from zero. But saving every message would fill memory with greetings, moods and one-off questions.',
        objective: 'Decide which facts to remember, update or ignore as lasting memory.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Save every message</h4>
              <p class="lumora-prompt-text">“Student is hungry. Student said hi. Student is building a Flask app. Student prefers short examples. Student asked a one-off question.”</p>
              <p class="lumora-compare-result">Temporary remarks fill memory, and the useful facts are hard to find later.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Save lasting facts only</h4>
              <p class="lumora-prompt-text">“Project: attendance app in Flask and SQLite. Preference: short examples. Updated: this week.”</p>
              <p class="lumora-compare-result">A small set of current, useful facts that improve future chats.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Memory Is More Than a Storage Box',
        paragraphs: [
          'Memory is lasting information saved across chats. The context window is what the AI can see right now. Chat history is only the current conversation. Long-term memory holds things a student would expect the assistant to remember: study preferences, project facts and earlier decisions.',
          'A memory system has four jobs: decide what to save, update or forget old facts, find the useful memories for the current question, and add them neatly to the context. Saving is the hardest part. Most chat messages are not lasting facts and should never become memories.',
          'Students need control. Tell them what will be remembered when it matters, let them view or clear their memories, and keep private information out. An old or contradictory memory is worse than no memory, because the AI states it with confidence.'
        ],
        diagrams: [
          {
            caption: 'How a memory moves through the system',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Chat message</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Possible fact</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Save / update / ignore</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Memory store</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Find &amp; add to context</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What is worth remembering long-term?',
            content: 'Lasting preferences such as short explanations or a preferred study time, stable profile details a student shares, long-running project facts and rules, and decisions that affect future work. Not greetings, moods, one-off questions or private information.'
          },
          {
            title: 'What if a new fact disagrees with memory?',
            content: 'When a student changes a lasting fact, update the old memory instead of adding a second conflicting one. Keep the date, and trust the student’s most recent clear statement.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Three Responses to a New Fact',
        intro: 'The same assistant receives different messages. Decide whether each one belongs in lasting memory.',
        comparisons: [
          {
            weak: 'Save every message as a memory.',
            strong: 'Student: “I’m building a Flask app for my attendance project.” → Save a lasting project fact.',
            note: 'Clear preferences and project facts are the core of long-term memory.'
          },
          {
            weak: 'Keep the old memory and add the new one.',
            strong: 'Student: “Actually, I’m switching the project to FastAPI.” → Update the saved project fact to FastAPI.',
            note: 'Updates replace old facts. Keeping both would give future chats two conflicting answers.'
          },
          {
            weak: 'Save “I’m hungry” forever.',
            strong: 'Treat “I’m hungry — let’s finish later” as temporary chat and ignore it.',
            note: 'Most messages are not lasting facts and should not use memory or context space.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Designing Long-Term Memory',
        tabs: [
          {
            title: 'What to save',
            content: '<p>Save short, lasting facts with a type: preference, profile, project or decision. Each memory should make sense without the original chat and include when it was learned.</p>'
          },
          {
            title: 'Save, update, forget',
            content: '<p>Update an existing memory instead of making a duplicate. Delete sensitive or wrong memories when asked. Never save a guess as if the student said it.</p>'
          },
          {
            title: 'Find and add to context',
            content: '<p>Use only memories that help with the current question, and label them as saved facts separate from instructions and class notes. Limit how many are added.</p>'
          },
          {
            title: 'Explain and give control',
            content: '<p>Students should be able to see what is remembered and clear it. Showing when memory is being used helps them understand why the assistant knows something about them.</p>'
          }
        ]
      },
      {
        type: 'memory-simulator',
        badge: 'Interactive Lab',
        title: 'Memory Simulator',
        heading: 'Decide What the Assistant Should Remember',
        intro: 'Help an assistant decide what to do with new information during a project chat. Choose an action for each message, check your memory plan, then continue the conversation to see what the assistant remembers.',
        gate: true,
        gateMessage: 'Review the memory decisions and check your plan before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Memory saves lasting facts across chats. The context window only holds what the AI sees now.',
          'Decide on purpose whether a new fact should be saved, updated or ignored.',
          'Update old memories instead of creating duplicates and contradictions.',
          'Use only relevant memories, and let students see and control what is saved.'
        ],
        skills: ['Designing memory', 'Deciding what to save', 'Using long-term context'],
        nextLesson: 'lesson-12'
      }
    ]
  },

  'lesson-12': {
    id: 'lesson-12',
    title: 'Context Compression',
    difficulty: 'Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Fit more useful information into the context budget by keeping key facts and removing filler.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'When the Budget Runs Out',
        problem: 'A student chats with an AI for an hour while planning a group presentation. The chat has 45 messages, old drafts and repeated questions. Most of it is greetings, repeated plans or filler. Before the next group member takes over, the history is full — and the slide deadline and source rule are buried.',
        objective: 'Compress a long group-project chat while keeping every fact that affects the task.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Full chat</h4>
              <p class="lumora-prompt-text">“Hi! … Thanks … I tried sending the slides again … can you repeat the plan? … (4,000 tokens)”</p>
              <p class="lumora-compare-result">The real facts — slide limit, due date, presentation day and source rule — are hard to find.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Compressed handoff</h4>
              <p class="lumora-prompt-text">“Task: 5-minute group presentation on renewable energy. 6 slides. Slides due Friday, May 10. Present Monday, May 13. Rule: cite every fact or graph. 3 students.”</p>
              <p class="lumora-compare-result">Everything needed for the next step, in far fewer tokens.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'What to Keep and What to Cut',
        paragraphs: [
          'Compression means choosing what to keep. Names, dates, deadlines, rules, decisions and exact wording that must not change are high-value facts. Greetings, repeated explanations, filler, off-topic chat and long outputs whose useful part is already saved are low-value.',
          'There are two common ways to compress. Extractive compression keeps important lines word for word and drops the rest, which keeps them accurate. Summary compression rewrites the rest in fewer words, which saves more space but can lose detail. For critical rules, keep exact wording. For long chat, summarize.',
          'A simple fact sheet is often the best compression: a short labelled list with the task, facts, rules, decisions and open questions. Update it as the chat goes on and pass that on instead of the full conversation. Always check the result against the token budget so compression does not secretly grow.'
        ],
        diagrams: [
          {
            caption: 'Compressing context to fit the token budget',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Full context</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Keep the essentials</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Draft summary</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Remove duplicates</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Check facts &amp; budget</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What shows that compression went too far?',
            content: 'The AI asks for facts you already gave it, forgets a rule, invents details that were removed, or gives a different answer to the same question. Keep exact names, dates, numbers and rule wording when they matter.'
          },
          {
            title: 'How is this different from managing chat history?',
            content: 'Managing chat history decides which messages to keep, summarize or remove. Compression is the wider idea: it can also shorten class notes, tool results, memory and instructions, and it checks everything against the budget.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Same Case, Different Length',
        intro: 'Compare a long draft with two ways of compressing it.',
        comparisons: [
          {
            weak: '“The group talked about making a presentation on renewable energy. Someone said it should be about five minutes, and there was a limit of six slides. The slides are due on Friday, and the presentation is on Monday. The teacher wants sources for facts and graphs.”',
            strong: '5-minute group presentation on renewable energy · 6 slides · slides due Friday, May 10 · present Monday, May 13 · cite every fact or graph.',
            note: 'A short fact list keeps every important detail in fewer words.'
          },
          {
            weak: '“I think there was something about a presentation and some slides and maybe a deadline soon.”',
            strong: '5-minute group presentation on renewable energy · 6 slides · slides due Friday, May 10 · present Monday, May 13 · cite every fact or graph.',
            note: 'A vague summary loses numbers, dates and rules. Shorten the wording, never the facts that change the task.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Ways to Compress Context',
        tabs: [
          {
            title: 'Keep exact key lines',
            content: '<p>Pull out exact sentences, rules or numbers that must stay accurate. Drop the surrounding chat. This works well for class rules, deadlines and assignment requirements.</p>'
          },
          {
            title: 'Write a short summary',
            content: '<p>Rewrite long chat into short factual points. This works best for conversations and planning. Check names, numbers and promises after summarizing.</p>'
          },
          {
            title: 'Use a fact sheet',
            content: '<p>Keep fields like task, facts, rules, decisions, sources and open questions. Update it as you go so the prompt carries the current facts instead of the whole chat.</p>'
          },
          {
            title: 'Check the budget',
            content: '<p>Set a token target for each part, count before sending and check that key facts survived. A compressed context should be smaller and still answer the same questions.</p>'
          }
        ]
      },
      {
        type: 'compression-lab',
        badge: 'Interactive Lab',
        title: 'Compression Lab',
        heading: 'Compress a Group-Project Handoff',
        intro: 'A long group-project chat must fit a tight handoff summary. Keep every essential fact and drop filler, while keeping the compressed context within its token budget.',
        gate: true,
        gateMessage: 'Compress the handoff under budget and check it before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Compression keeps facts that affect the task and removes filler, repetition and long raw text.',
          'Keep exact wording for rules, dates and names. Summarize long chat.',
          'A simple fact sheet is a lasting compressed version of a conversation.',
          'Check that key facts survived and that the result fits the token budget.'
        ],
        skills: ['Compressing context', 'Structured summaries', 'Managing budgets'],
        nextLesson: 'lesson-13'
      }
    ]
  }

});
