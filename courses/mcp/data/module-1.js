/* ==========================================================================
   LUMORA — Model Context Protocol (MCP) · Module 1: MCP Foundations
   Lessons 01–04. Project Atlas is a fictional student project workspace.
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-01': {
    id: 'lesson-01',
    title: 'Introduction to MCP',
    difficulty: 'Intermediate',
    estimatedTime: '25–30 minutes',
    description: 'Meet the Model Context Protocol and see the integration problem it solves.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Every App Needs Its Own Adapter',
        problem: 'A student wants an AI assistant to help run Project Atlas, a fictional student club workspace. The assistant needs to search project notes, read decisions, list tasks and create a task after asking permission. At first glance, that means custom code for every AI app, every data source and every action. MCP gives those connections one shared way to talk.',
        objective: 'Explain what MCP is, why it exists and what it does not do.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Without a shared protocol</h4>
              <p class="lumora-prompt-text">Each AI app writes custom glue for notes, decisions, tasks and every other tool.</p>
              <p class="lumora-compare-result">Connections multiply, behave differently and are hard to reuse.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>With MCP</h4>
              <p class="lumora-prompt-text">A Project Atlas server exposes notes, decisions and task actions once. MCP-capable apps connect to it with the same protocol.</p>
              <p class="lumora-compare-result">One server can work with many hosts, and one host can connect to many servers.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'What Is the Model Context Protocol?',
        paragraphs: [
          'The <strong>Model Context Protocol (MCP)</strong> is an open protocol that lets AI applications connect to external tools, resources and data in a standard way. A <em>protocol</em> is simply an agreed set of message rules that two programs follow.',
          'MCP uses JSON-RPC 2.0 messages. One program asks for something with a method name and parameters, and the other program returns a result or an error. Because both sides follow the same rules, a server built for Project Atlas does not need a separate implementation for every AI app.',
          'MCP has three main roles. The <strong>host</strong> is the AI app the person uses. The <strong>client</strong> is the connector inside the host that talks to one server. The <strong>server</strong> exposes capabilities such as tools, resources and prompts. You will practise these roles shortly.',
          'MCP can expose read-only context, reusable prompt templates and actions. It does not make the model smarter, does not replace prompt or context engineering, and does not automatically grant permission to change data.'
        ],
        diagrams: [
          {
            caption: 'One host can connect to several MCP servers through separate clients',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Lumora host</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Project Atlas client</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Project Atlas server</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Notes · decisions · tasks</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Why not just paste everything into the prompt?',
            content: 'Pasting works for a small, fixed set of facts. MCP is useful when information changes, is too large to copy, lives behind an application, or needs an action. The assistant can discover what is available and ask for only what the task needs.'
          },
          {
            title: 'Is MCP only for coding assistants?',
            content: 'No. Any AI application can use MCP when it needs a standard connection to external data or actions: study planners, research tools, school dashboards, design apps and more. In this course you will use a student project assistant because its data is easy to picture.'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'The Assistant That Could Only Chat',
        eyebrow: 'Project Atlas',
        scenarioTitle: 'A helpful answer with no access to the project',
        situation: 'A club member asks an AI, “What still needs doing before the Atlas launch?” The AI has never seen the project notes or task list. It gives sensible generic advice about planning a launch. The student cannot tell which parts are true for Project Atlas and which are guesses.',
        context: [
          { label: 'Student question', value: '“What still needs doing before the Atlas launch?”' },
          { label: 'What the AI could see', value: 'Only the question and its general training knowledge' },
          { label: 'What was missing', value: 'Project notes, the launch decision, and the live list of pending tasks' }
        ],
        prompt: 'What still needs doing before the Atlas launch?',
        question: 'What would an MCP connection add here?',
        reveal: {
          whatHappened: 'Nothing was wrong with the wording. The AI simply had no route to the project’s current information, so it filled the gap with generic launch advice.',
          insight: 'MCP connects the host app to a Project Atlas server that exposes project tools and resources. The assistant can look up current facts instead of guessing. The MCP connection supplies access, while prompt and context engineering still shape the question and decide what belongs in the final context.',
          practice: 'List which parts need live project data and which parts are actions that change data. That list will guide the tools and resources you design later.'
        }
      },
      {
        type: 'learn',
        title: 'What MCP Standardizes',
        tabs: [
          {
            title: 'The problem',
            content: '<p>Every AI app and every data source used to need custom connection code. With many apps and many sources, the number of one-off integrations grows quickly.</p><ul class="lumora-points"><li>Each connection has its own configuration and error handling.</li><li>A tool built for one AI app is hard to reuse in another.</li><li>Users and administrators cannot easily see what an assistant can access.</li></ul>'
          },
          {
            title: 'The shared language',
            content: '<p>MCP standardizes how a host discovers and calls a server’s capabilities. Both sides exchange JSON-RPC messages, so a tool or resource is described in a predictable way.</p><ul class="lumora-points"><li><strong>Host:</strong> the AI application and its interface.</li><li><strong>Client:</strong> one connection from the host to one server.</li><li><strong>Server:</strong> the program exposing tools, resources or prompts.</li></ul>'
          },
          {
            title: 'The three primitives',
            content: '<p>An MCP server can expose three main kinds of capability. You will meet each one in Module 2.</p><ul class="lumora-points"><li><strong>Tools:</strong> actions the model can request, such as creating a task.</li><li><strong>Resources:</strong> read-only data the app can open, such as a project document.</li><li><strong>Prompts:</strong> reusable templates the user can choose, such as a weekly planning template.</li></ul>'
          },
          {
            title: 'What MCP is not',
            content: '<p>MCP is a connection standard, not a magic upgrade for the model.</p><ul class="lumora-points"><li>It does not guarantee that a model chooses the right capability.</li><li>It does not replace clear prompts or careful context selection.</li><li>It does not automatically give permission to read secrets or change data.</li><li>It does not make untrusted content safe — permissions and approval still matter.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-architecture',
        badge: 'Interactive Lab',
        title: 'Meet the Three Roles',
        heading: 'Who Does Which Job?',
        intro: 'Read the Project Atlas example and give each part of the system its role. This is a warm-up — you will go deeper in Lesson 04.',
        briefLabel: 'Project Atlas in Lumora',
        brief: 'A student uses Lumora’s chat interface to ask about Project Atlas. Lumora connects to a local Project Atlas program that can search notes and list tasks.',
        flow: ['Student asks in Lumora', 'MCP client sends request', 'Project Atlas server reads data', 'Result returns to Lumora'],
        idle: 'Assign a role to each component, then check your answer.',
        checkLabel: 'Check roles',
        success: 'You matched the roles. The host is the AI app, the client is the connection, and the server exposes the project capabilities.',
        mismatch: 'Not quite. Remember: the host is the app the student uses, a client is the connection inside it, and a server exposes tools or data.',
        components: [
          { id: 'app', text: 'The Lumora chat application where the student types questions and sees the assistant’s replies.', answer: 'host', note: 'The host owns the chat, the model and permission prompts.' },
          { id: 'link', text: 'The connector Lumora creates specifically to talk to the Project Atlas server.', answer: 'client', note: 'A client handles one server connection.' },
          { id: 'program', text: 'The program that exposes search_notes and list_pending_tasks and reads the project data.', answer: 'server', note: 'The server publishes capabilities and reaches the data.' }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'MCP is an open protocol that gives AI hosts a standard way to connect to external tools, resources and data.',
          'A host is the AI app, a client is one connection to a server, and a server exposes capabilities.',
          'MCP servers can provide tools for actions, resources for read-only data and prompts for reusable templates.',
          'MCP supplies a connection, not good judgment: prompts, context, validation and permissions are still your job.'
        ],
        skills: ['Explaining why MCP exists', 'Naming MCP roles', 'Recognising tools, resources and prompts'],
        nextLesson: 'lesson-02'
      }
    ]
  },

  'lesson-02': {
    id: 'lesson-02',
    title: 'Why AI Needs External Tools',
    difficulty: 'Intermediate',
    estimatedTime: '25–30 minutes',
    description: 'See when an AI needs live data or actions, and when a plain prompt is enough.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'The AI Cannot Know What It Has Never Seen',
        problem: 'A student asks an assistant, “Did we decide on a launch date for Project Atlas?” A model working only from its training data cannot know a club decision made last week. If the assistant can call a project tool, it can search the current project notes and answer from evidence instead of guessing.',
        objective: 'Explain when an assistant needs an external tool or data source and when it does not.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Model only</h4>
              <p class="lumora-prompt-text">“Did we decide on a launch date for Project Atlas?”</p>
              <p class="lumora-compare-result">The model has general knowledge, not the club’s current notes. It may guess or ask the student to supply everything.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Model plus a project tool</h4>
              <p class="lumora-prompt-text">The assistant calls search_notes with the query “launch date”, gets the current decision note, and answers with that fact.</p>
              <p class="lumora-compare-result">The answer can be traced to current project information.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'Fresh Facts and Real Actions',
        paragraphs: [
          'A language model works from what is in its context. Without a connection, it only sees the conversation, instructions and any files or text you give it. It does not automatically see your project tracker, today’s room booking or the note a teammate wrote this morning.',
          'External connections help in two different situations. The first is <strong>fresh or private knowledge</strong>: the launch date, current tasks, a class handout or a project document. The second is <strong>taking an action</strong>: creating a task, sending a message or updating a record. Actions need even more care because a mistake changes something outside the conversation.',
          'Tools are the MCP capability usually used for both lookup and action. A read-only tool can search data. A tool with side effects can write or change data. Good MCP design makes those purposes clear and asks the host to confirm actions that matter.',
          'Not every request needs MCP. If the task only needs reasoning, writing help or information already in the prompt, a plain conversation is simpler and safer. Use a connection when the assistant truly needs external data or the ability to act.'
        ],
        expandable: [
          {
            title: 'Why is a dedicated tool often better than raw database access?',
            content: 'A narrow tool like search_notes lets the server check the query, limit which records are visible and return a small useful result. A raw SQL or file tool exposes far more power and makes it harder to enforce permissions.'
          },
          {
            title: 'What does “tool call” mean?',
            content: 'The model does not reach into your files directly. It writes a structured request naming a tool and its arguments. The host decides whether to allow it, the client sends the JSON-RPC call, and the server runs the tool and returns a result. The result then becomes part of the context for the next answer.'
          }
        ]
      },
      {
        type: 'explore',
        title: 'When a Plain Prompt Is Enough vs When to Connect',
        intro: 'Imagine the student is working on Project Atlas. Which requests need an external connection?',
        comparisons: [
          {
            weak: 'Rewrite this launch announcement to sound friendlier.',
            strong: 'Rewrite this paragraph to sound friendlier. The text is already in the chat. No live data is needed.',
            note: 'A plain prompt is enough when all the needed material is already present and no action is required.'
          },
          {
            weak: 'Tell me what tasks are still pending for Project Atlas.',
            strong: 'Connect to Project Atlas and list the current pending tasks. Do not guess if the tool fails.',
            note: 'Pending tasks change over time, so the assistant needs live project data through a tool or resource.'
          },
          {
            weak: 'Create a task to print the posters and mark it done for me.',
            strong: 'After I approve, create a task to print the posters. Do not create it without confirmation.',
            note: 'This request changes project data. It needs a write tool, validation and explicit approval.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'The Tool-Call Loop',
        tabs: [
          {
            title: 'Discover',
            content: '<p>Before using tools, the host learns which tools the server offers. Each tool has a name, a description and an input schema describing its arguments.</p><ul class="lumora-points"><li>Good descriptions help the model choose the right tool.</li><li>Permissions decide which tools are available at all.</li><li>The model sees descriptions and schemas, not your private code.</li></ul>'
          },
          {
            title: 'Choose and call',
            content: '<p>The model reads the student’s request and the available tools. If it needs live data or an action, it requests a tool call with arguments. The host can require approval before sending a write action.</p><ul class="lumora-points"><li>The model proposes the call.</li><li>The host applies policy and user consent.</li><li>The client sends the JSON-RPC request to the server.</li></ul>'
          },
          {
            title: 'Return and answer',
            content: '<p>The server validates the arguments, runs the tool and returns a result or error. The result is added to the context so the model can answer from it.</p><ul class="lumora-points"><li>Results should be short and clear.</li><li>Errors should tell the model what to fix.</li><li>If nothing was found, the assistant should say so rather than invent a fact.</li></ul>'
          },
          {
            title: 'A permission layer',
            content: '<p>Connecting a tool is not the same as letting the model use it freely. The host and server should limit what each tool can do.</p><ul class="lumora-points"><li>Read-only search can run with less friction than a write.</li><li>Creating tasks should require student approval.</li><li>Secrets stay in server configuration, never in the prompt or model context.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-tool-call',
        badge: 'Interactive Lab',
        title: 'Choose the Right Connection',
        heading: 'A Question That Needs Live Project Data',
        intro: 'A student asks about the Project Atlas launch date. Choose a tool, fill in any arguments and run the simulated call.',
        requestLabel: 'Student request',
        task: '“What did the team decide about the Project Atlas launch date? Check the project notes.”',
        idle: 'Choose the best tool, enter your arguments, then run the call.',
        expected: { tool: 'search_project_notes', args: { query: ['launch'] } },
        success: 'Right call. The model asked a read-only search tool for current project notes, received the launch note and can now answer from evidence.',
        mismatch: 'That tool is not the best match. The student asked about a fact in project notes, so look for a read-only search tool.',
        wrongArgs: 'The tool choice is right, but the query should name the fact you are looking for — try including “launch”.',
        tools: [
          {
            id: 'search_project_notes',
            name: 'search_project_notes',
            description: 'Search current Project Atlas notes for a word or phrase. Read-only.',
            approval: false,
            result: '1 note found: “Launch decision: Project Atlas launches Thursday 18 June at 14:00 in Room B2.”',
            params: [
              { id: 'query', label: 'query', type: 'text', required: true, minLength: 2, placeholder: 'e.g. launch date', help: 'Words to search for in the project notes.' }
            ]
          },
          {
            id: 'list_pending_tasks',
            name: 'list_pending_tasks',
            description: 'List pending tasks for Project Atlas. Read-only.',
            approval: false,
            result: '3 pending tasks: Confirm demo room; Print launch posters; Test signup form.',
            params: []
          },
          {
            id: 'create_project_task',
            name: 'create_project_task',
            description: 'Create a new task in Project Atlas. Changes project data.',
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
          'Models only know what is in their context — they do not automatically see live project data.',
          'External tools provide fresh/private facts and actions; prompts alone handle tasks whose material is already present.',
          'A tool call is proposed by the model, checked by the host, sent by the client and run by the server.',
          'Write actions need clear descriptions, validation and user approval; secrets stay out of the model’s context.'
        ],
        skills: ['Spotting missing live data', 'Deciding when to use a tool', 'Explaining the tool-call loop'],
        nextLesson: 'lesson-03'
      }
    ]
  },

  'lesson-03': {
    id: 'lesson-03',
    title: 'Understanding MCP Architecture',
    difficulty: 'Intermediate',
    estimatedTime: '30–35 minutes',
    description: 'Follow one request through JSON-RPC messages, clients, servers and capabilities.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'One Question, Many Messages',
        problem: 'A student asks Lumora, “When is the Project Atlas launch?” Behind that one question, the host and server exchange JSON-RPC messages: the client may probe with server/discover, discovers tools with tools/list, calls search_notes and receives the note. Each request declares the protocol version and client capabilities it uses. MCP architecture is the path those messages travel.',
        objective: 'Describe how MCP hosts, clients and servers communicate using JSON-RPC, capabilities and lifecycle messages.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>What the student sees</h4>
              <p class="lumora-prompt-text">“When is the Project Atlas launch?”</p>
              <p class="lumora-compare-result">One short chat message and then an answer.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>What the protocol carries</h4>
              <p class="lumora-prompt-text">server/discover → tools/list → tools/call → result</p>
              <p class="lumora-compare-result">JSON-RPC requests, per-request metadata, capabilities and tool results moving between host and server.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'JSON-RPC and Stateless Requests',
        paragraphs: [
          'MCP messages are <strong>JSON-RPC 2.0</strong> objects. A request has a method name, optional parameters and an id. A response has the same id and either a result or an error. A notification is a one-way message with no id and no response. This makes every exchange easy to log, inspect and test.',
          'Modern MCP, starting with protocol version <strong>2026-07-28</strong>, is <strong>stateless</strong>. There is no connection-wide initialize handshake or protocol session. Every request is self-contained and carries its protocol version, client capabilities and optional client identity in <code>params._meta</code>. A server processes each request independently and must not assume state from an earlier request. A client may send <strong>server/discover</strong> first to learn the server’s supported versions, capabilities and identity, but it is optional.',
          '<strong>Capabilities</strong> describe optional features each side supports. Servers advertise tools, resources and prompts in their results; clients declare capabilities on every request. A server must not rely on a capability the client did not declare. Optional extensions are advertised in the capabilities object and follow the same rule.',
          'Servers expose three main primitives: <strong>tools</strong> for actions or lookups the model can request, <strong>resources</strong> for URI-addressed read-only data the app can open, and <strong>prompts</strong> for reusable templates the user can select. The host decides which servers to connect to and which capabilities to show the model.'
        ],
        diagrams: [
          {
            caption: 'A modern MCP exchange, with an optional discovery probe first',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">server/discover (optional)</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">tools/list</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">tools/call</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What is a notification?',
            content: 'A notification is a JSON-RPC message with no id, such as a progress update or a cancellation notification on stdio. It does not receive a direct response. Notifications are useful for one-way progress, status or cancellation signals.'
          },
          {
            title: 'Do MCP servers always call the model?',
            content: 'No. In the basic flow the host owns the model and calls the server. Modern MCP does not let servers send independent requests. If a server needs more input, it returns an input-required result and the client retries the original request with the answer (a multi-round-trip request), using capabilities the client declared. Sampling and roots are deprecated; a basic server does not need them.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Messages You Will Inspect',
        tabs: [
          {
            title: 'Discovery request',
            content: `
              <p>A client may optionally send server/discover first. Every request carries its protocol version and capabilities in <code>_meta</code>.</p>
              <pre class="mcpw-code"><code>{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "server/discover",
  "params": {
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientInfo": { "name": "lumora-desktop", "version": "1.0.0" },
      "io.modelcontextprotocol/clientCapabilities": {}
    }
  }
}</code></pre>
              <p class="mcpw-note">Discovery is optional in modern MCP. The client can also send tools/list directly and react if the version is unsupported.</p>
            `
          },
          {
            title: 'Discovery result',
            content: `
              <p>The server replies with the versions it supports, its capabilities, its identity and optional instructions.</p>
              <pre class="mcpw-code"><code>{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "resultType": "complete",
    "supportedVersions": ["2026-07-28"],
    "capabilities": {
      "tools": { "listChanged": true },
      "resources": {},
      "prompts": {}
    },
    "_meta": {
      "io.modelcontextprotocol/serverInfo": { "name": "project-atlas", "version": "0.1.0" }
    },
    "instructions": "Use search_notes for Project Atlas facts. Ask before creating tasks."
  }
}</code></pre>
            `
          },
          {
            title: 'Tool call and result',
            content: `
              <p>To call a tool, the client sends a self-contained request with the tool name, arguments and its protocol metadata.</p>
              <pre class="mcpw-code"><code>{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "search_notes",
    "arguments": { "query": "launch date" },
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientCapabilities": {}
    }
  }
}</code></pre>
              <p>The response carries the tool result or an error for the same id. No earlier request is needed to give this request meaning.</p>
            `
          },
          {
            title: 'IDs and errors',
            content: '<p>The <strong>id</strong> connects a response to its request. Requests can overlap, so the client must match the id rather than assume replies arrive in order.</p><p>MCP protocol errors use JSON-RPC codes, for example <code>-32022</code> for an unsupported protocol version, <code>-32021</code> for a missing client capability and, on Streamable HTTP, <code>-32020</code> for a header mismatch. A tool can also report a tool-level error in its result with <code>isError: true</code>. Both forms should be logged so you can tell a protocol problem from a data or validation problem.</p>'
          }
        ]
      },
      {
        type: 'mcp-architecture',
        badge: 'Interactive Lab',
        title: 'Trace a Request Through the Architecture',
        heading: 'Build the Message Path',
        intro: 'This time the flow is shown. Match each part of the Project Atlas connection to its role before moving on.',
        briefLabel: 'Scenario',
        brief: 'Lumora receives the question “When is the Atlas launch?” The host sees that search_notes is available, routes a tool call through the Project Atlas connection, and returns the note to the model.',
        flow: ['Student question', 'Host builds the request', 'MCP client sends JSON-RPC', 'MCP server runs search_notes', 'Result returns to host', 'Assistant answers'],
        idle: 'Assign each component, then check the path.',
        checkLabel: 'Check path',
        success: 'That is the request path. JSON-RPC messages travel between the client and server while the host manages the model and the overall conversation.',
        mismatch: 'Not quite. The host is the chat app, the client is the connection for one server, and the server runs the tool and returns the result.',
        components: [
          { id: 'chat', text: 'The Lumora chat window where the student types the question and reads the answer.', answer: 'host', note: 'The host coordinates the model, the conversation and the server connections.' },
          { id: 'jsonrpc', text: 'The connection object that sends self-contained requests such as server/discover and tools/call to Project Atlas.', answer: 'client', note: 'The client is the protocol endpoint for one server; it attaches metadata and matches replies by id.' },
          { id: 'tool', text: 'The program that holds the notes, runs search_notes and returns the matching launch note.', answer: 'server', note: 'The server exposes capabilities and accesses the project data.' }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'MCP messages are JSON-RPC 2.0 requests, responses and notifications.',
          'Modern MCP is stateless: each request carries its protocol version and client capabilities in _meta, with no initialize handshake or session.',
          'A client handles one server connection; a host can manage several clients.',
          'Servers expose tools, resources and prompts; server/discover can reveal supported versions, capabilities and identity.'
        ],
        skills: ['Reading JSON-RPC messages', 'Explaining per-request metadata', 'Tracing an MCP request'],
        nextLesson: 'lesson-04'
      }
    ]
  },

  'lesson-04': {
    id: 'lesson-04',
    title: 'MCP Clients, Servers and Hosts',
    difficulty: 'Intermediate',
    estimatedTime: '30–35 minutes',
    description: 'Separate host, client and server responsibilities and understand trust boundaries.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Who Is Allowed to Do What?',
        problem: 'A student sees one chat app, one Project Atlas server and a pile of MCP vocabulary. It is tempting to treat “client” and “host” as the same thing, or to imagine a server can approve its own actions. Clear role boundaries decide where user consent, authentication and validation live.',
        objective: 'Assign responsibilities to hosts, clients and servers and explain where trust boundaries sit.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Muddy roles</h4>
              <p class="lumora-prompt-text">“The server decides whether the student approved a task, and the client stores the API keys.”</p>
              <p class="lumora-compare-result">Responsibilities blur, so safety checks can be skipped or duplicated in the wrong place.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Clear roles</h4>
              <p class="lumora-prompt-text">Lumora asks the student for approval. Each Project Atlas connection enforces protocol rules. The server validates arguments and only performs the action it was given.</p>
              <p class="lumora-compare-result">Each layer has one job and can be tested on its own.</p>
            </div>
          </div>
        `
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'A Server That Tried to Approve Itself',
        eyebrow: 'Permission design',
        scenarioTitle: 'The create_task tool ran without asking',
        situation: 'A student asks an assistant to “sort out the launch checklist.” The model calls create_task immediately. The server accepts the call because it was written to be helpful and rarely checks who approved it. Two tasks appear, including one the student did not want.',
        context: [
          { label: 'Student goal', value: '“Sort out the launch checklist” — a planning request, not permission to write new tasks.' },
          { label: 'Host behaviour', value: 'Showed a tool request but did not require confirmation for writes.' },
          { label: 'Server behaviour', value: 'Created the task from valid arguments without any permission check.' }
        ],
        prompt: 'Sort out the launch checklist.',
        question: 'Which layer should have required approval before the task was created?',
        reveal: {
          whatHappened: 'The model proposed a reasonable-sounding action, and every layer passed it along. The host allows the person to consent, while the server enforces access rules. The server should not decide that a vague planning request counts as user approval.',
          insight: 'The host owns the user experience and should require confirmation before a write tool runs. The server still validates input and enforces authorization for the caller. The client carries the protocol messages between them.',
          practice: 'For every tool in Project Atlas, write who can invoke it, what permission it needs and where approval is shown.'
        }
      },
      {
        type: 'understand',
        title: 'Three Jobs, Three Boundaries',
        paragraphs: [
          'The <strong>host</strong> is the application the person uses. It runs the model, builds the conversation, decides which servers to connect to, shows tool activity and asks for user consent. The host also controls which tools reach the model in the first place. When a tool changes data, the host should pause and ask the user before sending the call.',
          'The <strong>MCP client</strong> is the protocol connector inside the host. The host creates one client for each server it connects to. The client sends self-contained requests carrying protocol version and client capabilities, matches request ids, handles the transport and surfaces errors. It does not own the model or decide permissions for the person.',
          'The <strong>MCP server</strong> publishes tools, resources and prompts and implements them. It validates arguments, enforces access rules for the caller, reads or writes its data and returns clear results or errors. For a remote server, it also authenticates remote requests. A server should expose narrow capabilities rather than handing out broad file or database power.',
          'A trust boundary is where one program must stop trusting another. The host must not assume tool output is safe instructions. The server must not assume the model supplied correct or authorized arguments. The client must not leak a server’s result to a different server. Clear boundaries keep mistakes in one layer from spreading.'
        ],
        diagrams: [
          {
            caption: 'One host with two clients and two servers',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Lumora host · model + UI + approvals</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Client A → Atlas server</div>
                <div class="lumora-flow-arrow">+</div>
                <div class="lumora-flow-step">Client B → Calendar server</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Can one host connect to many servers?',
            content: 'Yes. Each server gets its own client connection, with its own transport and requests. This keeps server names and capabilities separate. A server crash does not have to break every other connection. Modern MCP has no shared protocol session state.'
          },
          {
            title: 'Can one server be used by many hosts?',
            content: 'Yes. That is one of MCP’s main benefits. A Project Atlas server can be used by a desktop host, an editor extension and another compatible app, as long as they speak MCP and are given appropriate credentials.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Responsibilities at a Glance',
        tabs: [
          {
            title: 'Host responsibilities',
            content: '<p>The host is where the person and model meet.</p><ul class="lumora-points"><li>Run or connect to the language model and manage the conversation.</li><li>Choose which servers and tools are enabled.</li><li>Ask the user to approve risky or write actions.</li><li>Keep secrets out of prompts and show tool activity clearly.</li></ul>'
          },
          {
            title: 'Client responsibilities',
            content: '<p>The client is the protocol specialist for one server.</p><ul class="lumora-points"><li>Attach protocol version and client capabilities to every request.</li><li>Send requests with unique ids and match responses.</li><li>Handle the transport, timeouts and clean disconnect.</li><li>Surface protocol errors to the host without exposing secrets.</li></ul>'
          },
          {
            title: 'Server responsibilities',
            content: '<p>The server is the capability provider and data guardian.</p><ul class="lumora-points"><li>Expose narrow tools, resources and prompts with clear descriptions.</li><li>Validate arguments and return structured errors.</li><li>Enforce authorization and limit access to the data each caller needs.</li><li>Keep secrets server-side and log safely.</li></ul>'
          },
          {
            title: 'Trust boundaries',
            content: '<p>Crossing a boundary means another program’s output is untrusted input.</p><ul class="lumora-points"><li>Tool results can contain text that tries to influence the model.</li><li>Model arguments can be wrong or malicious; the server validates them.</li><li>Remote requests can come from anyone; authenticate before answering.</li><li>User approval belongs at the host where the student can see what will happen.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-architecture',
        badge: 'Interactive Lab',
        title: 'Sort the Responsibilities',
        heading: 'Architecture Checkpoint: Project Atlas',
        intro: 'Lumora is connected to two servers for the same student’s conversation: Project Atlas and a calendar server. Assign every component to its correct role. You must pass this checkpoint before continuing.',
        briefLabel: 'Scenario',
        brief: 'A student opens Lumora on a laptop. Lumora connects to the local Project Atlas server and to a remote calendar server. One action needs approval; one server needs a token.',
        flow: ['Lumora host', 'Client: Atlas', 'Atlas server', 'Client: Calendar', 'Calendar server'],
        idle: 'Assign all six parts, then check your architecture.',
        checkLabel: 'Check architecture',
        gate: true,
        gateMessage: 'Complete the Architecture Checkpoint before moving on.',
        success: 'Architecture check passed. You kept user consent and model control in the host, one connection per server in a client, and capability and data safety in each server.',
        mismatch: 'Not quite. Check each part again: the host owns the conversation and approvals, each client handles one connection, and each server exposes capabilities and guards its data.',
        components: [
          { id: 'consent', text: 'Lumora shows “Create task: Print launch posters?” and waits for the student to approve or cancel.', answer: 'host', note: 'User consent is shown by the host application.' },
          { id: 'model', text: 'Lumora sends the model the list of available tools and the student’s question.', answer: 'host', note: 'The host manages the model and which capabilities it can see.' },
          { id: 'atlas-link', text: 'The connection object Lumora opens specifically to exchange JSON-RPC messages with the Project Atlas server.', answer: 'client', note: 'One client is created for each server connection.' },
          { id: 'atlas-server', text: 'The Python program that validates arguments and runs search_notes or create_task against Project Atlas data.', answer: 'server', note: 'The server exposes capabilities, validates inputs and accesses its own data.' },
          { id: 'calendar-link', text: 'A second connection inside Lumora that talks only to the calendar server.', answer: 'client', note: 'Each server gets its own client, capabilities and lifecycle.' },
          { id: 'calendar-server', text: 'The remote calendar service that checks an access token before returning a room booking resource.', answer: 'server', note: 'A remote server authenticates requests and enforces access rules.' }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Hosts run the model and chat, choose enabled servers and ask the user for approval.',
          'Each MCP client handles one server connection, sends self-contained requests and matches IDs and transport replies.',
          'Servers expose capabilities, validate arguments, enforce access rules and protect their data.',
          'Treat output across every boundary as untrusted input until it has been checked.'
        ],
        skills: ['Separating host, client and server duties', 'Locating trust boundaries', 'Designing approval and access rules'],
        nextLesson: 'lesson-05'
      }
    ]
  }
});
