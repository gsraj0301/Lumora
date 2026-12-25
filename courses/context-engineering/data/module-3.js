/* ==========================================================================
   LUMORA — Context Engineering · Module 3: Knowledge & Memory (Lessons 09–12)
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-09': {
    id: 'lesson-09',
    title: 'External Knowledge Sources',
    difficulty: 'Intermediate',
    estimatedTime: '20–25 minutes',
    description: 'Connect assistants to authoritative, current knowledge and handle what the model cannot know alone.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Model Doesn’t Know Your World',
        problem: 'A model’s training data does not include your current return policy, today’s inventory, the notes from last week’s meeting or a student’s latest grade. If an assistant must answer questions about your organization, it needs external sources of truth.',
        objective: 'Choose authoritative knowledge sources and define how they are kept current and cited.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Answering from memory</h4>
              <p class="lumora-prompt-text">“Our return window is probably 30 days, unless it changed recently. As of my training, shipping takes 3–5 business days.”</p>
              <p class="lumora-compare-result">Sounds confident, but the policy may have changed and the answer has no source.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Answering from a source</h4>
              <p class="lumora-prompt-text">“Current policy (updated March 2026): returns within 45 days with receipt. Source: Return Policy v4, section 2.”</p>
              <p class="lumora-compare-result">The answer reflects the live source, shows its provenance and can be checked.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'From Source to Context',
        paragraphs: [
          'External knowledge lives in source systems: handbooks and documentation, product databases, support tickets, web pages or course materials. An assistant does not use those systems directly. First, content is ingested, cleaned, split into chunks and indexed so it can be retrieved quickly.',
          'When a question arrives, the retriever selects relevant chunks, attaches source and version metadata, and packs them into the context window. This is the knowledge layer of a context system. The quality of the answer depends on whether the right source was findable and whether the model was told how much authority to give it.',
          'Choose sources deliberately. Prefer official, maintained sources over informal archives; record update dates and authority level; and enforce access control so users only retrieve what they are permitted to see. Define what happens when retrieval finds nothing — say so and offer a path forward rather than guessing.'
        ],
        diagrams: [
          {
            caption: 'How external knowledge reaches the context window',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Sources</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Ingest &amp; chunk</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Index</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Retrieve &amp; cite</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Context</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why keep source metadata?',
            content: 'A source name, URL, version and date let you judge authority and freshness, show citations to users and debug wrong answers. A retrieved paragraph without provenance is hard to trust or update.'
          },
          {
            title: 'What makes a source authoritative?',
            content: 'It is owned by the team responsible for the fact, maintained on a known cadence, and preferred by policy when sources disagree. A stale wiki page should not outrank the current handbook.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Source Choices Have Consequences',
        intro: 'Compare knowledge source configurations for the same assistant.',
        comparisons: [
          {
            weak: 'Index every PDF ever shared on the company drive.',
            strong: 'Index the current handbook and policy pages, tagged with owner, version and review date. Exclude superseded drafts.',
            note: 'Curated official sources reduce conflicts and stale answers.'
          },
          {
            weak: 'Answer from the most confident-sounding retrieved paragraph.',
            strong: 'Use the authoritative policy source when sources conflict, and cite the sections used.',
            note: 'Authority rules tell the model what to do when retrieval returns disagreement.'
          },
          {
            weak: 'If nothing is retrieved, answer from general knowledge.',
            strong: 'If nothing is retrieved from approved sources, say the information is unavailable and offer a human contact or next step.',
            note: 'A clear fallback prevents invented policies and false confidence.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Building a Knowledge Layer',
        tabs: [
          {
            title: 'Source inventory',
            content: '<p>List the sources that contain the facts users ask about, who owns each one, how often it changes and who may access it. Mark the authoritative source for each topic.</p>'
          },
          {
            title: 'Ingestion & chunking',
            content: '<p>Convert documents to clean text, preserve headings and tables, and split into focused chunks with source, section, version and date metadata. Bad chunks are a leading cause of bad retrieval.</p>'
          },
          {
            title: 'Retrieval & freshness',
            content: '<p>Match the question to relevant chunks using semantic and keyword signals, then rerank. Prefer current versions and filter by permissions before anything enters the context.</p>'
          },
          {
            title: 'Citations & fallback',
            content: '<p>Ask the model to cite the chunks it used, and only those chunks. When no approved source covers the question, state the gap and route to a person or form.</p>'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'Two Policies, Two Answers',
        eyebrow: 'HR knowledge assistant',
        scenarioTitle: 'A stale PDF outranks the intranet',
        situation: 'An HR assistant is asked, “How many days of remote work are employees allowed per week?” It retrieves an old PDF from 2024 that says one day and a current intranet page that says three days. The assistant answers “one day” and cites the PDF.',
        context: [
          { label: 'Source A', value: 'remote-work-2024.pdf — one day per week, no owner listed' },
          { label: 'Source B', value: 'intranet/remote-work (updated 2026) — three days per week, owner People Ops' },
          { label: 'Retriever', value: 'Both chunks returned with equal weight' },
          { label: 'Outcome', value: 'Outdated answer presented as current policy' }
        ],
        question: 'What is the root cause, and what would you change in the knowledge layer?',
        reveal: {
          whatHappened: 'Both versions of the policy were indexed, and neither the retriever nor the instructions carried authority or freshness rules. The assistant treated an outdated source as equally valid.',
          insight: 'Knowledge quality is not just retrieval accuracy. Source ownership, versioning and precedence decide which chunk should win when the index contains history.',
          practice: 'Exclude superseded documents from the active index, attach version and owner metadata, and instruct the model to prefer the most recent authoritative source and cite it.'
        }
      },
      {
        type: 'challenge',
        badge: 'Challenge',
        title: 'Plan a Knowledge Source System',
        instruction: 'You are building an assistant for a university course. Describe the external sources it should use, how you would keep them current and verify authority, how you would handle permissions or citations, and what the assistant should do when no source covers a question.',
        hint: 'Cover four areas: authoritative sources, freshness/versioning, access or citation handling, and the no-information fallback.',
        weakPrompt: 'Let the AI use whatever it knows about the university.',
        answerCheck: {
          minWords: 25,
          minCriteria: 3,
          criteria: [
            { label: 'Authoritative sources', any: ['syllabus', 'course', 'document', 'handbook', 'catalog', 'official', 'source', 'notes', 'policy', 'knowledge base', 'website'], required: false },
            { label: 'Freshness and versioning', any: ['update', 'current', 'version', 'fresh', 'date', 'review', 'stale', 'latest'], required: false },
            { label: 'Access or citation', any: ['permission', 'access', 'private', 'cite', 'citation', 'source link', 'reference', 'role-based'], required: false },
            { label: 'No-result fallback', any: ['if no', 'nothing', 'not found', 'missing', 'unavailable', 'unknown', 'cannot find', 'say so', 'fallback', 'instructor', 'escalat'], required: false }
          ]
        }
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'The model cannot know your current private or changing facts; connect it to external sources.',
          'Knowledge flows through ingestion, chunking, indexing, retrieval and context packing.',
          'Authority, freshness, permissions and citations determine whether retrieved facts are trustworthy.',
          'Define a no-information fallback instead of letting the model guess.'
        ],
        skills: ['Source selection', 'Knowledge layering', 'Citation planning'],
        nextLesson: 'lesson-10'
      }
    ]
  },

  'lesson-10': {
    id: 'lesson-10',
    title: 'RAG',
    difficulty: 'Advanced',
    estimatedTime: '25–30 minutes',
    description: 'Walk a full retrieval-augmented generation pipeline and see where retrieval and grounding fail.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Retrieve, Then Generate',
        problem: 'A student asks whether unused printing credit can be carried over to next semester. The answer exists in a policy document and an FAQ, but there are hundreds of pages of campus information. Pasting all of them wastes tokens and buries the answer. RAG retrieves the few relevant passages, then lets the model generate with them.',
        objective: 'Trace a RAG pipeline and select the evidence a grounded answer needs.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Long-context stuffing</h4>
              <p class="lumora-prompt-text">“Here is the entire 400-page student handbook. Can unused printing credit be carried over to next semester?”</p>
              <p class="lumora-compare-result">Expensive, slow, and the relevant policy section competes with hundreds of unrelated pages.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Retrieval-augmented</h4>
              <p class="lumora-prompt-text">Retrieve the printing policy and printing FAQ → pack them with source labels → ask the model to answer and cite them.</p>
              <p class="lumora-compare-result">A focused context, a checkable source and room for instructions and the response.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The RAG Pipeline',
        paragraphs: [
          'RAG has two loops. Offline, source documents are ingested and split into chunks, embedded and indexed alongside metadata. Online, a user question is turned into a query, relevant chunks are retrieved and ranked, the best ones are packed into a bounded context, and the model generates an answer grounded in them.',
          'Retrieval is not one step. A good pipeline may combine semantic search with keyword matching, rerank candidates by relevance, apply filters for source, date or permission, and deduplicate near-identical passages. Only then should chunks consume the context budget.',
          'Generation must be instructed to use the retrieved evidence, cite it and admit gaps. Each stage has a distinct failure: bad chunks, missed retrieval, poor ranking, irrelevant packing, or a fluent answer that oversteps its sources. Debug by inspecting the retrieved chunks before blaming the model.'
        ],
        diagrams: [
          {
            caption: 'The two loops of RAG',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Sources → chunk → embed</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Vector + keyword index</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Retrieve &amp; rerank</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Pack context</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Generate + cite</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why combine semantic and keyword retrieval?',
            content: 'Semantic search handles paraphrases and conceptual matches; keyword or lexical search catches exact error codes, product names and rare terms. Combining them and reranking improves recall without flooding the prompt.'
          },
          {
            title: 'How do I know RAG is failing because of retrieval?',
            content: 'Log the query and retrieved chunks. If the needed passage is absent, tune chunking or retrieval. If the passage is present but the answer ignores or misreads it, fix packing and generation instructions.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'RAG Stages and Failure Points',
        tabs: [
          {
            title: 'Ingest & chunk',
            content: '<p>Split source material along meaningful boundaries with source metadata. Chunks that cut tables, split procedures or mix topics hurt retrieval and generation.</p>'
          },
          {
            title: 'Retrieve & rerank',
            content: '<p>Fetch candidates with hybrid search, then rerank by relevance and trust. Apply freshness and permission filters before results enter the context.</p>'
          },
          {
            title: 'Pack evidence',
            content: '<p>Deduplicate, order and label selected chunks with source IDs. Leave room for instructions, task and the answer. Exclude low-value candidates instead of filling every token.</p>'
          },
          {
            title: 'Generate & cite',
            content: '<p>Instruct the model to answer from the provided evidence and cite its source IDs. If the evidence does not support an answer, say what is missing.</p>'
          }
        ]
      },
      {
        type: 'rag-pipeline',
        badge: 'Interactive Lab',
        title: 'RAG Pipeline Builder',
        heading: 'Run a Grounded Retrieval Pipeline',
        intro: 'A student asks: “Can unused printing credit be carried over to next semester?” Walk through the pipeline. At the retrieval step, choose only the documents that answer this question.',
        gate: true,
        gateMessage: 'Complete the RAG pipeline and pass its retrieval step before continuing.',
        question: 'Can unused printing credit be carried over to next semester?'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'RAG retrieves relevant passages first, then generates an answer grounded in them.',
          'Good pipelines use chunking, hybrid retrieval, reranking, filtering and deduplication.',
          'Pack the best evidence with source labels instead of filling the context budget.',
          'Inspect retrieved chunks first when a grounded answer goes wrong.'
        ],
        skills: ['RAG stages', 'Grounded generation', 'Evidence selection'],
        nextLesson: 'lesson-11'
      }
    ]
  },

  'lesson-11': {
    id: 'lesson-11',
    title: 'AI Memory Systems',
    difficulty: 'Advanced',
    estimatedTime: '25–30 minutes',
    description: 'Store durable facts across sessions deliberately — and know what to remember, update or discard.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The Assistant Forgets You Every Session',
        problem: 'A user tells an assistant, “Remember that I’m building a Flask app with SQLite.” In the next session, the assistant suggests a completely different stack. Without memory, every conversation starts from zero. But storing every utterance creates noise, sensitive data and contradictions.',
        objective: 'Decide which facts to remember, update or discard as a durable user memory.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Write everything to memory</h4>
              <p class="lumora-prompt-text">“User is hungry. User prefers Python. User said hello. User wants a refund. User’s project uses Flask.”</p>
              <p class="lumora-compare-result">Temporary remarks pollute long-term memory and the useful preferences are hard to find.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Curated durable memory</h4>
              <p class="lumora-prompt-text">“Project stack: FastAPI (updated from Flask). Long-running project: attendance portal.”</p>
              <p class="lumora-compare-result">A small set of current, relevant facts that genuinely improve future sessions.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Memory Is a Lifecycle, Not a Bucket',
        paragraphs: [
          'Memory is durable information kept across sessions or beyond the active conversation. Working memory is the current context window; conversation history is the current session; long-term memory holds stable preferences, profile facts, project context and past decisions the user would expect the assistant to retain.',
          'A memory system has four responsibilities: deciding what to write, updating or deleting stale entries, retrieving relevant memories for the current task, and injecting them compactly into context. Writing is the hardest: most conversational remarks are not durable facts and should never become memory.',
          'Users need control. Confirm what will be remembered when appropriate, let them inspect or clear their memory, and restrict sensitive data. Memory that is outdated or contradictory is worse than no memory because the model states it confidently.'
        ],
        diagrams: [
          {
            caption: 'The memory lifecycle',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Conversation</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Candidate fact</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Write / update / discard</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Memory store</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Retrieve &amp; inject</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What is worth remembering long-term?',
            content: 'Durable preferences such as language, stack or accessibility needs; stable profile details the user volunteers; long-running project facts and constraints; and decisions that will affect future work. Not greetings, moods, one-off questions or sensitive data.'
          },
          {
            title: 'How should memory conflicts be handled?',
            content: 'When a user changes a durable fact, update the existing memory instead of adding a second contradictory card. Keep timestamps and source, and prefer the most recent explicit user statement.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Three Responses to a New Fact',
        intro: 'The same assistant receives different messages. Decide whether each is memory-worthy.',
        comparisons: [
          {
            weak: 'Store every message as a memory card.',
            strong: '“Remember: I use Flask and SQLite for my project.” → write a durable project-stack memory.',
            note: 'Explicit durable preferences and project facts are the core of long-term memory.'
          },
          {
            weak: 'Keep the old memory silently.',
            strong: '“Actually, I switched the project to FastAPI.” → update the existing stack memory to FastAPI.',
            note: 'Updates replace stale facts; otherwise future sessions retrieve conflicting stacks.'
          },
          {
            weak: 'Remember “I’m hungry” forever.',
            strong: 'Treat “I’m hungry” as temporary conversation, not memory. Discard it.',
            note: 'Most utterances are not durable and should not spend memory or context tokens.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Designing Long-Term Memory',
        tabs: [
          {
            title: 'What to store',
            content: '<p>Store compact, durable facts with a type: preference, profile, project or decision. Each entry should be understandable without the original chat and include when it was learned.</p>'
          },
          {
            title: 'Write, update, delete',
            content: '<p>Prefer updating an existing entry over duplicating. Delete sensitive or incorrect entries on request. Avoid writing inferred facts as if the user stated them.</p>'
          },
          {
            title: 'Retrieve & inject',
            content: '<p>Retrieve only memories relevant to the current request, and inject them as labelled facts separate from instructions and retrieved documents. Cap the number and size.</p>'
          },
          {
            title: 'Explainability & control',
            content: '<p>Users should be able to see what is remembered and clear it. Visually distinct memory use helps them understand why an assistant knows something about them.</p>'
          }
        ]
      },
      {
        type: 'memory-simulator',
        badge: 'Interactive Lab',
        title: 'Memory Simulator',
        heading: 'Run a Session Memory Update',
        intro: 'Help an assistant decide what to do with new information during a project chat. Choose an action for each message, check your memory plan, then continue the conversation to confirm the assistant remembers what matters.',
        gate: true,
        gateMessage: 'Review the memory decisions and check your plan before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Memory carries durable facts beyond the current conversation; working context does not.',
          'Decide deliberately whether a new fact is written, updated or discarded.',
          'Avoid duplicate and contradictory memories by updating existing entries.',
          'Retrieve only relevant memories and give users visibility and control.'
        ],
        skills: ['Memory design', 'Write/update policy', 'Long-term context'],
        nextLesson: 'lesson-12'
      }
    ]
  },

  'lesson-12': {
    id: 'lesson-12',
    title: 'Context Compression',
    difficulty: 'Advanced',
    estimatedTime: '20–25 minutes',
    description: 'Fit more useful signal into the context budget by extracting and compressing facts without losing what matters.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'When the Budget Runs Out',
        problem: 'A support conversation has 45 turns, six pasted logs and three policy excerpts. Most sentences are small talk, repeated context or raw tool output. Before the assistant can solve the case, the window is full — and the original refund details are buried.',
        objective: 'Compress a long support context while preserving every decision-critical fact.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Full transcript</h4>
              <p class="lumora-prompt-text">“Hi! … Thanks for reaching out … I tried refreshing … here is the same order number again … (4,000 tokens)”</p>
              <p class="lumora-compare-result">The real facts — order number, delivery date, defect, total and policy deadline — are hard to find.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Compressed context</h4>
              <p class="lumora-prompt-text">“Order #4821 · delivered March 3 · item arrived cracked · total $64 · refund requested. Policy: photo required for damaged items over $50; refund window closes March 17.”</p>
              <p class="lumora-compare-result">Every fact needed for the next reply, in a fraction of the tokens.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'What to Preserve vs Compress',
        paragraphs: [
          'Compression is selective: keep what changes a decision and compress or remove what does not. Names, IDs, dates, explicit user constraints, decisions and policy deadlines are high-value facts. Greetings, repetitions, filler, tangents and raw payloads whose useful result has been captured are low-value.',
          'There are two broad approaches. Extractive compression keeps exact quotes and drops everything else, which preserves precision. Abstractive compression rewrites into a tight summary, which saves more tokens but can lose nuance or hallucinate. For critical rules, extract exact wording; for narrative history, summarize.',
          'A structured state is often the best compression: a small labelled object with goal, confirmed facts, constraints, decisions and open questions. Update it as the conversation evolves and send that state instead of the full transcript. Always measure the result against a token budget so compression does not quietly expand.'
        ],
        diagrams: [
          {
            caption: 'Compressing a context under a token budget',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Raw context</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Extract essentials</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Draft summary</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Deduplicate &amp; trim</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Verify facts &amp; budget</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What signals that compression went too far?',
            content: 'The model asks for information already provided, can no longer trace a constraint, invents specifics that were removed, or gives a different answer to the same question. Keep exact IDs, dates and rule wording when nuance matters.'
          },
          {
            title: 'Does compression replace history management?',
            content: 'They overlap. History management decides which turns to keep, summarize or drop. Compression is the broader tool: it can also shrink retrieved documents, tool output, memory and instructions, and it checks the whole context against the budget.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Same Case, Different Density',
        intro: 'Compare a raw passage with two compression strategies.',
        comparisons: [
          {
            weak: '“The customer ordered a refund request because the item arrived cracked. It was delivered on March 3, the order total was $64, and a photo is required for damaged items over $50.”',
            strong: 'Order #4821 · delivered March 3 · item cracked · total $64 · refund requested. Policy: photo required for damaged items over $50; refund window closes March 17.',
            note: 'Structured facts keep every decision detail in fewer tokens.'
          },
          {
            weak: '“I think the customer might have an order and there was some issue with the item and a refund may have been mentioned.”',
            strong: 'Order #4821, delivered March 3, item arrived cracked, total $64. Refund window closes March 17; photo required for damaged items over $50.',
            note: 'A vague summary loses identifiers, dates and policy rules. Compress wording, never the facts that change the outcome.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Compression Tactics',
        tabs: [
          {
            title: 'Extractive trimming',
            content: '<p>Pull out exact sentences, quotes and rule text that must stay precise. Drop surrounding narrative. Ideal for policy clauses, constraints and contract terms.</p>'
          },
          {
            title: 'Abstractive summary',
            content: '<p>Rewrite long context into short factual prose or bullets. Best for narrative history and long chains of conversation. Verify names, numbers and commitments after summarizing.</p>'
          },
          {
            title: 'Structured state',
            content: '<p>Maintain fields like goal, facts, constraints, decisions, sources and open questions. Update incrementally so the prompt carries the current state rather than the whole transcript.</p>'
          },
          {
            title: 'Budgets and verification',
            content: '<p>Allocate token targets per block, count before sending and re-check that critical facts survived. A compressed context should be smaller and still answer the same questions.</p>'
          }
        ]
      },
      {
        type: 'compression-lab',
        badge: 'Interactive Lab',
        title: 'Compression Lab',
        heading: 'Compress a Support Handoff',
        intro: 'A long customer support chat must fit a tight handoff summary. Select every essential fact and drop filler, while keeping the compressed context within its token budget.',
        gate: true,
        gateMessage: 'Compress the handoff under budget and check it before continuing.'
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Compression keeps decision-critical facts and shrinks filler, repetition and raw payloads.',
          'Extract exact wording for rules and identifiers; summarize narrative context.',
          'Structured state is a durable compressed form of a conversation.',
          'Verify that critical facts survive and that the result meets the token budget.'
        ],
        skills: ['Context compression', 'Structured summarization', 'Budget management'],
        nextLesson: 'lesson-13'
      }
    ]
  }

});
