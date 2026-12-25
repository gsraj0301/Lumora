/* ==========================================================================
   LUMORA — Model Context Protocol (MCP) · Module 2: Core MCP Concepts
   Lessons 05–08. All examples use the fictional Project Atlas workspace.
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-05': {
    id: 'lesson-05',
    title: 'Understanding MCP Tools',
    difficulty: 'Intermediate',
    estimatedTime: '30–35 minutes',
    description: 'Learn how tools are discovered, chosen, validated and called — and why writes need approval.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Tools Are Actions the AI Can Choose',
        problem: 'The Project Atlas assistant knows the student wants to find a launch note. A tool gives it a safe way to ask: “Run search_notes with query ‘launch’.” The model does not touch the notes directly. It chooses from the tools the host exposes and supplies structured arguments.',
        objective: 'Explain how MCP tools are discovered and called, and how to describe them safely.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Without a tool</h4>
              <p class="lumora-prompt-text">“Can you check the notes?”</p>
              <p class="lumora-compare-result">The assistant has no way to read them, so it asks the student to paste everything or guesses.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>With a tool</h4>
              <p class="lumora-prompt-text">search_notes({ "query": "launch" })</p>
              <p class="lumora-compare-result">The server searches Project Atlas and returns the matching note for the assistant to use in its answer.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'From Discovery to Result',
        paragraphs: [
          'A <strong>tool</strong> is an operation a server exposes for the model to request. Each tool has a name, a description and an input schema describing its arguments. The model sees these definitions after the host asks the server for its tool list. Clear names and descriptions help the model choose correctly.',
          'Tools are <strong>model-controlled</strong>: the model decides whether a tool is needed and proposes the call. The host still enforces policy. It may hide dangerous tools, require confirmation for writes or reject calls that break a rule. The client then sends a tools/call request to the server.',
          'The server validates the arguments against the schema and any business rules before running the operation. On success it returns a result. On failure it returns a clear error so the model or user can correct the request. A read-only search and a task-creating write should not look the same to the user.',
          'In Project Atlas, search_notes, get_decision and list_pending_tasks are read-only tools. create_task changes project data. Tool annotations can signal whether a tool is read-only or may be destructive, but they are hints — not a replacement for permissions, validation and approval.'
        ],
        diagrams: [
          {
            caption: 'A model-controlled tool call',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">tools/list</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Model chooses tool</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">tools/call</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Result or error</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What does a good tool description include?',
            content: 'Say what the tool does, when to use it, what each argument means and any important limit. For example: “Search Project Atlas notes for a word or phrase. Read-only. Use this for project facts, decisions and deadlines.” Avoid vague descriptions like “Gets data.”'
          },
          {
            title: 'Why are errors part of the design?',
            content: 'A useful error tells the caller what was wrong without revealing secrets. “priority must be one of: low, medium, high” helps the model fix its arguments. A raw database traceback might leak information and is harder to recover from.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'Vague Tool Description vs Clear Tool Contract',
        intro: 'Compare how the same Project Atlas operation is described to the model.',
        comparisons: [
          {
            weak: 'Tool: notes. Description: “Gets data.” No input schema beyond a free-text string.',
            strong: 'Tool: search_notes. Description: “Search Project Atlas notes for a word or phrase. Read-only.” Input: query (string, required, at least 2 characters).',
            note: 'A precise name, purpose, read-only signal and schema make it easier to choose the tool and supply valid arguments.'
          },
          {
            weak: 'Tool: create_task. Description: “Creates a task.” Arguments: title, priority, due date, with no types or limits.',
            strong: 'Tool: create_task. Description: “Create a task after the student approves it.” Input: title (3–80 characters), priority (low | medium | high), due_date (YYYY-MM-DD).',
            note: 'For writes, clear limits and an approval note help prevent accidental or invalid changes.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'How Tools Behave',
        tabs: [
          {
            title: 'Discovery',
            content: '<p>The client sends tools/list to discover the server’s tools. The server replies with each tool’s name, description and input schema.</p><ul class="lumora-points"><li>The host decides which returned tools are visible to the model.</li><li>The server can notify the client when its tool list changes, if it supports listChanged.</li><li>Project Atlas might expose three read-only tools and one approved write tool.</li></ul>'
          },
          {
            title: 'Arguments',
            content: '<p>Inside a tool call’s parameters, each call carries a name and an arguments object. The schema describes types, required fields and allowed values.</p><pre class="mcpw-code"><code>{\n  "name": "search_notes",\n  "arguments": { "query": "launch" }\n}</code></pre><p>Keeping arguments small and specific makes validation and debugging simpler.</p>'
          },
          {
            title: 'Results and errors',
            content: '<p>A tool result can contain text or structured content. Keep it focused so it helps the next answer without flooding the context.</p><ul class="lumora-points"><li>Return the matching note, not the whole notes database.</li><li>Say “No matching notes” when nothing is found.</li><li>Return an actionable error for invalid input.</li></ul>'
          },
          {
            title: 'Side effects and approval',
            content: '<p>A side effect is a change outside the conversation, such as adding a task or sending an email.</p><ul class="lumora-points"><li>Label reads and writes clearly in the description.</li><li>Ask the student before running a write tool.</li><li>Do not let a tool approve itself or hide what it will change.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-tool-call',
        badge: 'Interactive Lab',
        title: 'Choose a Tool for a Project Question',
        heading: 'Find the Launch Note',
        intro: 'The student wants a current fact from Project Atlas. Inspect the tools, choose the right one, enter valid arguments and run the simulated call. This checkpoint must pass before you continue.',
        requestLabel: 'Student request',
        task: '“Find any Project Atlas note that mentions the launch date. Check the project notes before answering.”',
        idle: 'Choose a tool, enter your argument and run the call.',
        gate: true,
        gateMessage: 'Complete the Tool-Call Checkpoint before moving on.',
        checkLabel: 'Run tool',
        expected: { tool: 'search_notes', args: { query: ['launch'] } },
        success: 'Correct tool call. The model asked a read-only search tool with a relevant query and received the launch note to use in its answer.',
        mismatch: 'That tool does not answer this question. Look for a read-only tool that searches project notes.',
        wrongArgs: 'The tool choice is right, but the query must include a useful search word — try “launch”.',
        tools: [
          {
            id: 'search_notes',
            name: 'search_notes',
            description: 'Search current Project Atlas notes for a word or phrase. Read-only.',
            approval: false,
            result: '1 note found: “Launch decision: Project Atlas launches Thursday 18 June at 14:00 in Room B2.”',
            params: [
              { id: 'query', label: 'query', type: 'text', required: true, minLength: 2, placeholder: 'e.g. launch date', help: 'The word or phrase to look for in project notes.' }
            ]
          },
          {
            id: 'list_pending_tasks',
            name: 'list_pending_tasks',
            description: 'List the current pending tasks in Project Atlas. Read-only.',
            approval: false,
            result: '3 pending tasks: Confirm demo room; Print launch posters; Test signup form.',
            params: []
          },
          {
            id: 'create_task',
            name: 'create_task',
            description: 'Create a new task in Project Atlas. Changes project data and needs student approval.',
            approval: true,
            result: 'Created task “{title}” with priority {priority}.',
            params: [
              { id: 'title', label: 'title', type: 'text', required: true, minLength: 3, placeholder: 'e.g. Print launch posters' },
              { id: 'priority', label: 'priority', type: 'select', required: true, options: ['low', 'medium', 'high'], help: 'How urgent the task is.' }
            ]
          }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Tools are model-requested operations with a name, description and input schema.',
          'The host decides what is allowed and when to ask the user; the server validates and runs the call.',
          'Return focused results and actionable errors so the model can continue safely.',
          'Write tools have side effects and should be clearly labelled and approved by the student.'
        ],
        skills: ['Reading a tool schema', 'Choosing a tool', 'Separating read and write actions'],
        nextLesson: 'lesson-06'
      }
    ]
  },

  'lesson-06': {
    id: 'lesson-06',
    title: 'Understanding MCP Resources',
    difficulty: 'Intermediate',
    estimatedTime: '30–35 minutes',
    description: 'Learn how resources expose read-only project documents and data by URI.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Resources Are Files the App Can Open',
        problem: 'A student clicks the Project Atlas project brief in a side panel. The host asks the Atlas server for that document and adds it to the conversation context. Nobody asked the model to call a tool. The app chose a resource by its URI. That is the resource primitive.',
        objective: 'Explain what MCP resources are, how URIs and templates work, and how they differ from tools.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Tool</h4>
              <p class="lumora-prompt-text">“The model decides to run search_notes with a query.”</p>
              <p class="lumora-compare-result">Used when the model needs to discover an answer or take an action.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Resource</h4>
              <p class="lumora-prompt-text">“The app opens atlas://docs/getting-started and attaches the document.”</p>
              <p class="lumora-compare-result">Used when the app or user chooses read-only context to include.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'URI-Addressed Context',
        paragraphs: [
          'An MCP <strong>resource</strong> is read-only data the server makes available by URI, such as a file, a database view or a live status document. The host lists available resources with resources/list and reads one with resources/read. The result includes the resource’s content and metadata such as its MIME type.',
          'Resources are <strong>application-controlled</strong>. The host or user chooses which resource to attach. A model does not automatically decide to read every resource, and resources are not actions. For Project Atlas, a document like atlas://docs/getting-started or a decision record like atlas://decisions/launch-date is a resource.',
          'A <strong>resource template</strong> describes a family of URIs with placeholders, such as atlas://docs/{slug}. The server advertises the template so the app knows which URIs are valid. The app fills in the placeholder with a concrete value before reading, for example atlas://docs/testing.',
          'Use resources when the app should supply trustworthy, read-only context. Use tools when the model needs to search, compute or take an action. Keep resource content focused: attaching a huge document just because it exists can crowd out the facts the task needs.'
        ],
        diagrams: [
          {
            caption: 'The app selects a resource and reads it by URI',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">User picks a doc</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">resources/read</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Document content</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Added to context</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Can a resource change?',
            content: 'Yes. A resource can represent current data, and the server may notify the client when its list or a subscribed resource changes if those capabilities are supported. Even then, treat attached content as a snapshot from the time it was read.'
          },
          {
            title: 'What is a MIME type?',
            content: 'A MIME type labels the format of the content, such as text/markdown, application/json or text/plain. It helps the host display the resource and avoid treating every resource as plain text.'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The Resource That Answered the Wrong Question',
        eyebrow: 'Project Atlas side panel',
        scenarioTitle: 'The tasks list opened instead of the launch decision',
        situation: 'A student asks when the launch is and which room is booked. The host attaches atlas://tasks/pending because the panel was already open on the task list. The resource returns real, current data — but it does not contain the launch date or room. The assistant says it cannot find the answer without saying the wrong resource was attached.',
        context: [
          { label: 'Question', value: '“When is the Project Atlas launch, and which room is booked?”' },
          { label: 'Resource attached', value: 'atlas://tasks/pending — a real list of tasks' },
          { label: 'Source that had the answer', value: 'atlas://decisions/launch-date — the decision record' }
        ],
        prompt: 'When is the launch, and which room is booked?',
        question: 'What went wrong if the resource content was accurate?',
        reveal: {
          whatHappened: 'The resource was current and correct, but it was the wrong kind of information. Resources do not automatically search for relevance. The host chose a resource that did not contain the facts the question needed.',
          insight: 'Resource selection is a context-engineering decision. A well-designed host lists clear descriptions, lets the user pick the right document and shows which resource was attached. Resources are precise read-only context, not a replacement for search tools.',
          practice: 'For the same question, decide whether atlas://decisions/launch-date is better as a resource the app opens or as a value returned by a tool like get_decision. Explain your choice.'
        }
      },
      {
        type: 'learn',
        title: 'Resources in Practice',
        tabs: [
          {
            title: 'List and read',
            content: '<p>The host can ask what resources exist and then read a concrete URI.</p><pre class="mcpw-code"><code>{"method":"resources/list","params":{}}\n\n{"method":"resources/read","params":{"uri":"atlas://docs/getting-started"}}</code></pre><p>The result includes content and metadata such as the MIME type.</p>'
          },
          {
            title: 'URI templates',
            content: '<p>A template advertises a pattern for related resources.</p><pre class="mcpw-code"><code>atlas://docs/{slug}\n\nConcrete reads:\natlas://docs/getting-started\natlas://docs/testing</code></pre><p>The braces are a placeholder. The app substitutes a real value; the template itself is not a complete document URI.</p>'
          },
          {
            title: 'Resources vs tools',
            content: '<p class="mcpw-note">Resources are app/user-controlled and read-only. Tools are model-controlled and can have side effects.</p><ul class="lumora-points"><li>Project brief document → resource.</li><li>Search all notes by keyword → tool.</li><li>Current pending task view → can be a resource.</li><li>Create a new task → tool with approval.</li></ul>'
          },
          {
            title: 'Good resource design',
            content: '<ul class="lumora-points"><li>Use stable, readable URIs such as atlas://docs/getting-started.</li><li>Write descriptions that make the right resource easy to choose.</li><li>Keep each resource focused instead of attaching a whole workspace.</li><li>Never put secrets or tokens inside resource content.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-resource-explorer',
        badge: 'Interactive Lab',
        title: 'Choose the Right Resource',
        heading: 'Resource Explorer Checkpoint',
        intro: 'A volunteer needs the launch date and room. Choose one resource from the Project Atlas server and read it. This checkpoint must pass before you continue.',
        briefLabel: 'Question',
        task: '“When is the Project Atlas launch, and which room is booked?” The app will attach one resource to the conversation.',
        idle: 'Select the resource that answers both parts of the question, then read it.',
        gate: true,
        gateMessage: 'Complete the Resource Explorer Checkpoint before moving on.',
        expectedResource: 'launch-date',
        success: 'Right resource. The app read the decision record by URI and attached the launch date and room to the AI’s context.',
        mismatch: 'That resource opened successfully, but it does not answer both parts of the question. Look for the decision record about the launch.',
        resources: [
          {
            id: 'launch-date',
            title: 'Launch Date Decision',
            uri: 'atlas://decisions/launch-date',
            kind: 'Decision record',
            description: 'The current recorded decision about the Project Atlas launch.',
            content: 'Decision D-04 (12 May): Project Atlas launches Thursday 18 June at 14:00 in Room B2. Owner: Maya.'
          },
          {
            id: 'getting-started',
            title: 'Getting Started Guide',
            uri: 'atlas://docs/getting-started',
            kind: 'Document',
            description: 'An introduction to the Project Atlas club workspace.',
            content: 'Welcome to Project Atlas! Use the task list to track club work and record important choices in the decision log.'
          },
          {
            id: 'pending-tasks',
            title: 'Pending Tasks',
            uri: 'atlas://tasks/pending',
            kind: 'Live list',
            description: 'The current list of pending project tasks.',
            content: 'Pending tasks: Print launch posters; Test signup form; Write thank-you notes.'
          },
          {
            id: 'docs-template',
            title: 'Document Template',
            uri: 'atlas://docs/{slug}',
            kind: 'URI template',
            description: 'A family of documentation URIs. Fill in a slug before reading.',
            content: 'This is a template, not a complete document URI. Choose a slug such as getting-started before reading.'
          }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Resources are read-only data exposed by URI and selected by the app or user.',
          'resources/list shows what exists; resources/read retrieves a specific URI.',
          'URI templates describe families of resources and must be filled with a concrete value.',
          'Resources give precise context, not actions; choose the resource that actually answers the task.'
        ],
        skills: ['Choosing a resource', 'Reading resource URIs', 'Comparing resources with tools'],
        nextLesson: 'lesson-07'
      }
    ]
  },

  'lesson-07': {
    id: 'lesson-07',
    title: 'Understanding MCP Prompts',
    difficulty: 'Intermediate',
    estimatedTime: '25–30 minutes',
    description: 'See how servers offer reusable, user-selected prompt templates.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Prompts Are Templates the User Chooses',
        problem: 'Every Monday a student types the same long request: “Plan my Project Atlas week. Check pending tasks, group them by priority, ask before creating anything, and use a friendly tone.” The server can offer that as a reusable MCP prompt template called weekly_plan. The student picks it from a menu; the host fetches it and fills in arguments.',
        objective: 'Explain what MCP prompts are, who chooses them and how they differ from tools and resources.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Retyping every time</h4>
              <p class="lumora-prompt-text">“Plan my Project Atlas week. Check pending tasks, group them by priority, ask before creating anything...”</p>
              <p class="lumora-compare-result">The student repeats the same instructions and may forget a rule.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Prompt template</h4>
              <p class="lumora-prompt-text">Student selects “Project weekly plan” and enters owner = Sam.</p>
              <p class="lumora-compare-result">The host fetches the server’s template and uses the returned messages as the starting instructions.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'User-Selected Instructions',
        paragraphs: [
          'An MCP <strong>prompt</strong> is a reusable template a server offers to help users start a task. The client asks for available prompts with prompts/list and fetches one with prompts/get. A prompt definition includes a name, a description, optional arguments and a set of messages the host can place in the conversation.',
          'Prompts are <strong>user-controlled</strong>. They usually appear as slash commands, buttons or template choices in the host interface. The user selects the template and supplies any arguments; the model does not decide to fetch prompts on its own the way it decides to use tools.',
          'Prompts are not tools and not resources. A tool performs an operation. A resource provides read-only data by URI. A prompt supplies instructions or a starting message. A prompt can tell the model to use a tool or resource next, but the prompt itself is just conversation content.',
          'Treat server-provided prompt text as content from that server. The host should show where it came from and let the user review or edit it before sending. A template should avoid secrets, unclear rules and instructions that hide risky actions.'
        ],
        diagrams: [
          {
            caption: 'The user picks a prompt template and the host fetches it',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">User picks weekly_plan</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">prompts/get</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Template messages</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Conversation starts</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why put prompts on an MCP server?',
            content: 'The server knows the workflow and data it exposes. Offering a prompt template lets the same curated instructions travel with the server to every compatible host. It is a consistent starting point, not a locked-down action.'
          },
          {
            title: 'Can a prompt contain arguments?',
            content: 'Yes. A prompt can define arguments such as owner or sprint, and the host asks the user for values before calling prompts/get. The server then fills those values into the returned messages.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'The Three Primitives',
        tabs: [
          {
            title: 'Prompt definition',
            content: '<p>The server advertises a prompt name, description and optional arguments.</p><pre class="mcpw-code"><code>{\n  "name": "weekly_plan",\n  "description": "Plan a Project Atlas week from pending tasks.",\n  "arguments": [\n    { "name": "owner", "description": "Student name", "required": true }\n  ]\n}</code></pre>'
          },
          {
            title: 'prompts/get result',
            content: '<p>The host fetches the selected prompt with concrete arguments and receives messages. Like every request, it carries protocol metadata in <code>_meta</code>.</p><pre class="mcpw-code"><code>{\n  "jsonrpc": "2.0",\n  "id": 7,\n  "method": "prompts/get",\n  "params": {\n    "name": "weekly_plan",\n    "arguments": { "owner": "Sam" },\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}</code></pre><p>The result contains messages such as: “Help Sam plan the Project Atlas week. Call list_pending_tasks first...”</p>'
          },
          {
            title: 'Tools vs resources vs prompts',
            content: '<ul class="lumora-points"><li><strong>Tool:</strong> model-requested operation, may change data. Example: create_task.</li><li><strong>Resource:</strong> app-selected read-only data by URI. Example: atlas://docs/getting-started.</li><li><strong>Prompt:</strong> user-selected reusable template. Example: weekly_plan.</li></ul><p class="mcpw-note">Ask who chooses it and what it returns: model/tool action, app/data, or user/template instructions.</p>'
          },
          {
            title: 'Writing a useful template',
            content: '<ul class="lumora-points"><li>Give each prompt a short, clear name and description.</li><li>Use arguments for values that change, such as owner or week.</li><li>State steps and limits plainly: check tasks first, ask before writes.</li><li>Do not put API keys, passwords or private data in templates.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-request-inspector',
        badge: 'Interactive Lab',
        title: 'Inspect a Prompt Request',
        heading: 'Which Message Does the Server Receive?',
        intro: 'The student clicks the “Weekly project plan” template in Lumora. Choose the request that should be sent to the Project Atlas server and inspect the simulated JSON-RPC exchange.',
        briefLabel: 'Inspector task',
        brief: 'This activity is practice, not a gate. Use the frame viewer to compare tools, resources and prompts.',
        idle: 'Choose a frame for the scenario, then check the exchange.',
        checkLabel: 'Check request',
        success: 'Correct. Prompts are fetched when the user selects a template, and the result contains messages the host can use in the conversation.',
        questions: [
          {
            id: 'prompt-choice',
            situation: 'The student clicks the “Weekly project plan” template in Lumora’s Project Atlas panel and enters the owner “Sam”.',
            question: 'Which JSON-RPC request should the host send to the Project Atlas server?',
            options: [
              {
                id: 'prompts-get',
                label: 'prompts/get',
                subtitle: 'Fetch the selected template with its arguments',
                correct: true,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 7,\n  "method": "prompts/get",\n  "params": {\n    "name": "weekly_plan",\n    "arguments": { "owner": "Sam" },\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 7,\n  "result": {\n    "resultType": "complete",\n    "description": "Plan a Project Atlas week.",\n    "messages": [\n      {\n        "role": "user",\n        "content": {\n          "type": "text",\n          "text": "Help Sam plan the Project Atlas week. Call list_pending_tasks first, group work by priority and ask before creating tasks."\n        }\n      }\n    ]\n  }\n}',
                note: 'The host puts the returned message into the conversation. No project data has been changed.'
              },
              {
                id: 'tools-call',
                label: 'tools/call',
                subtitle: 'Ask for a tool operation',
                correct: false,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 7,\n  "method": "tools/call",\n  "params": {\n    "name": "search_notes",\n    "arguments": { "query": "weekly plan" },\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 7,\n  "result": { "content": [{ "type": "text", "text": "No notes matched." }] }\n}',
                note: 'tools/call runs an operation. Selecting a prompt template does not automatically search notes.'
              },
              {
                id: 'resources-read',
                label: 'resources/read',
                subtitle: 'Open a document by URI',
                correct: false,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 7,\n  "method": "resources/read",\n  "params": {\n    "uri": "atlas://docs/weekly-plan",\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 7,\n  "error": { "code": -32602, "message": "Resource not found", "data": { "uri": "atlas://docs/weekly-plan" } }\n}',
                note: 'Resources are URI-addressed data. A prompt template is fetched by name with prompts/get.'
              }
            ]
          }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'MCP prompts are reusable templates the user selects from the host interface.',
          'The host lists prompts with prompts/list and fetches one with prompts/get using arguments.',
          'Prompts return messages; tools perform operations; resources provide read-only URI data.',
          'Review server-provided prompt text and keep secrets and hidden risky actions out of templates.'
        ],
        skills: ['Recognising user-selected prompts', 'Reading a prompts/get exchange', 'Telling prompts, resources and tools apart'],
        nextLesson: 'lesson-08'
      }
    ]
  },

  'lesson-08': {
    id: 'lesson-08',
    title: 'MCP Transports — STDIO and Streamable HTTP',
    difficulty: 'Intermediate',
    estimatedTime: '30–35 minutes',
    description: 'Compare local stdio and remote Streamable HTTP connections and choose the right one.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Same Messages, Different Road',
        problem: 'A local Project Atlas server can run as a child process on the student’s laptop. A shared server for a whole club has to be reached over a network. Both speak the same MCP messages, but the transport — the way bytes travel — changes the security and operational needs.',
        objective: 'Explain how stdio and Streamable HTTP transports work and when to use each.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>stdio</h4>
              <p class="lumora-prompt-text">Host starts python atlas_server.py as a local child process and exchanges JSON-RPC over standard input and output.</p>
              <p class="lumora-compare-result">Simple local setup, no network port, newline-delimited JSON over standard input/output.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Streamable HTTP</h4>
              <p class="lumora-prompt-text">Host sends HTTP requests to a server endpoint such as https://atlas.example.edu/mcp.</p>
              <p class="lumora-compare-result">Works across machines and networks; each request is its own HTTP POST and needs timeouts and real authentication.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Transports Carry JSON-RPC',
        paragraphs: [
          'A <strong>transport</strong> moves JSON-RPC messages between client and server. MCP’s current standard transports are <strong>stdio</strong> and <strong>Streamable HTTP</strong>. The protocol messages are the same; the transport decides how they are sent and what security boundary they cross.',
          'With <strong>stdio</strong>, the host launches the server as a local subprocess. Messages are newline-delimited JSON-RPC sent over the server’s standard input and received from its standard output. The server must keep stdout clean for protocol messages and send logs to stderr. It uses the permissions of the local process and does not open a network port.',
          'With <strong>Streamable HTTP</strong>, every client message is its own HTTP POST to a single MCP endpoint. The server answers each request with a single JSON response or an SSE stream scoped to that request. Modern protocol (<code>2026-07-28</code>) is stateless: there are no protocol sessions, no standalone GET stream and no session-id header. Each request carries its protocol version and metadata. The endpoint can be reached by remote hosts and browser or mobile clients, so it needs HTTPS, authentication, timeouts and safeguards against abuse.',
          'Older MCP revisions used a separate HTTP+SSE transport or added sessions and standalone streams to Streamable HTTP. Both are legacy. Modern clients do not rely on sessions; application data such as tasks still persists on the server, but that is separate from protocol state. When reading older examples, check the protocol version, endpoint and headers before mixing them with current Streamable HTTP.'
        ],
        diagrams: [
          {
            caption: 'Two transport paths for the same MCP server capabilities',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Host → stdio child process → Project Atlas server</div>
                <div class="lumora-flow-arrow">or</div>
                <div class="lumora-flow-step">Host → HTTPS endpoint → remote Project Atlas server</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why must stdio servers log to stderr?',
            content: 'Standard output is the channel carrying JSON-RPC messages. A stray print statement on stdout can corrupt the stream and make the client fail to parse a message. Logs belong on stderr, where the host can display or ignore them without breaking the protocol.'
          },
          {
            title: 'Is Streamable HTTP the same as WebSockets?',
            content: 'No. Streamable HTTP uses ordinary HTTP requests and responses, with streaming where needed. It does not require a separate WebSocket protocol. That makes it easier to put behind standard web infrastructure such as HTTPS reverse proxies.'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The Server Behind the Locked Door',
        eyebrow: 'Deployment choice',
        scenarioTitle: 'A local stdio script was shared as a remote URL',
        situation: 'A club tries to give every member access to Project Atlas by uploading the stdio server script to a web host and telling everyone to open its URL. The server expects MCP JSON-RPC on standard input, has no HTTP endpoint and has no authentication. Nothing works, and the host is unsure why.',
        context: [
          { label: 'What was built', value: 'A stdio server launched locally by a host' },
          { label: 'How it was shared', value: 'A public web URL with no MCP HTTP endpoint' },
          { label: 'Security gap', value: 'No HTTPS, request validation or authentication for remote callers' }
        ],
        question: 'What would it take to make this server usable by remote club members?',
        reveal: {
          whatHappened: 'The server and the transport did not match. A stdio server reads standard input from a parent process; it has no network listener. A public URL also exposes the server to anyone, which is unsafe for project data and task writes.',
          insight: 'Use stdio when each user runs the server locally under their own account. To share one remote server, add a Streamable HTTP endpoint, host it behind HTTPS, add authentication and enforce permissions. The tools and resources stay the same; the transport and security layer change.',
          practice: 'For the Project Atlas club, list one reason to start with stdio during development and one extra task required before offering a remote HTTP server.'
        }
      },
      {
        type: 'learn',
        title: 'Choosing and Configuring a Transport',
        tabs: [
          {
            title: 'stdio setup',
            content: '<p>The host launches the server and talks over standard input/output.</p><pre class="mcpw-code"><code>{\n  "mcpServers": {\n    "project-atlas": {\n      "command": "python",\n      "args": ["/home/sam/project-atlas/atlas_server.py"]\n    }\n  }\n}</code></pre><ul class="lumora-points"><li>Use absolute paths so the host starts the right script.</li><li>Send logs to stderr, never stdout.</li><li>Best for local tools, personal files and quick development.</li></ul>'
          },
          {
            title: 'Streamable HTTP setup',
            content: '<p>A remote host connects to one MCP endpoint over HTTPS. Every request is a separate POST.</p><pre class="mcpw-code"><code>{\n  "mcpServers": {\n    "project-atlas": {\n      "url": "https://atlas.example.edu/mcp",\n      "headers": {\n        "Authorization": "Bearer YOUR_ACCESS_TOKEN"\n      }\n    }\n  }\n}</code></pre><p class="mcpw-note">The SDK sends the required protocol metadata and headers on each POST. Never commit real tokens. The real auth flow is covered in Lesson 13.</p>'
          },
          {
            title: 'Choosing a transport',
            content: '<ul class="lumora-points"><li>Same machine, personal files, no network listener → <strong>stdio</strong>.</li><li>Shared team server, cloud deployment, mobile or web clients → <strong>Streamable HTTP</strong>.</li><li>Need one shared server for many users → Streamable HTTP with authentication and per-user permissions.</li><li>Only need to test a local script → start with stdio and move on when remote access is truly needed.</li></ul>'
          },
          {
            title: 'Security differences',
            content: '<ul class="lumora-points"><li>stdio trusts the local OS user, but the server can still read files that user can read — expose narrow tools.</li><li>Streamable HTTP crosses a network. Use HTTPS, validate access tokens and limit scopes.</li><li>Both transports need input validation, approval for writes and safe logging.</li><li>Do not confuse a local connection with automatic safety.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-transport-comparison',
        badge: 'Interactive Lab',
        title: 'Choose the Right Transport',
        heading: 'Transport Checkpoint: Local or Remote?',
        intro: 'For each scenario, choose stdio or Streamable HTTP. You must pass this checkpoint before continuing.',
        idle: 'Choose a transport for all four scenarios, then check your answers.',
        gate: true,
        gateMessage: 'Complete the Transport Checkpoint before moving on.',
        checkLabel: 'Check transports',
        success: 'Transport choices match. Local child processes use stdio; shared or cross-network access uses Streamable HTTP with HTTPS and authentication.',
        scenarios: [
          {
            id: 'local-laptop',
            title: 'Laptop workspace',
            situation: 'A student runs a Python Project Atlas server on the same laptop as a desktop AI app. The app can start the script as a child process and the server only reads local project files.',
            correct: 'stdio',
            why: 'stdio is simple and local: the host launches the process directly, with no network port or remote auth layer.'
          },
          {
            id: 'club-server',
            title: 'Shared club service',
            situation: 'A club hosts one Project Atlas server for 40 members. Students connect from laptops and a web app over the internet.',
            correct: 'http',
            why: 'Streamable HTTP gives a shared HTTPS endpoint that remote clients can reach; it then needs authentication and per-member permissions.'
          },
          {
            id: 'script-no-port',
            title: 'No network listener',
            situation: 'A command-line helper should launch a local MCP script and exchange messages without opening any network port.',
            correct: 'stdio',
            why: 'stdio communicates through the child process’s standard streams and does not listen on a network socket.'
          },
          {
            id: 'mobile-token',
            title: 'Mobile app with token',
            situation: 'A mobile app connects to a cloud MCP endpoint using the signed-in student’s access token and may lose connection while moving between networks.',
            correct: 'http',
            why: 'A cloud endpoint reachable by mobile clients fits Streamable HTTP; it needs HTTPS, token validation, timeouts and concurrent request handling.'
          }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Transport carries MCP JSON-RPC messages; stdio and Streamable HTTP are the current standard choices.',
          'stdio launches a local subprocess and uses standard input/output; logs must go to stderr.',
          'Streamable HTTP exposes one POST endpoint over HTTP/HTTPS, answers each request with JSON or request-scoped SSE and needs no protocol sessions.',
          'Choose transport by where the server runs and who must reach it — then add the matching security controls.'
        ],
        skills: ['Choosing stdio or Streamable HTTP', 'Explaining transport tradeoffs', 'Recognising remote security needs'],
        nextLesson: 'lesson-09'
      }
    ]
  }
});
