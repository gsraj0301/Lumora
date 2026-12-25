/* ==========================================================================
   LUMORA — Model Context Protocol (MCP) · Module 3: Building MCP Servers
   Lessons 09–12. Python examples use the official MCP Python SDK v2 (MCPServer).
   Check the current SDK docs for API changes before running locally.
   ========================================================================== */

Object.assign(window.LUMORA_MODULE_LESSONS = window.LUMORA_MODULE_LESSONS || {}, {

  'lesson-09': {
    id: 'lesson-09',
    title: 'Setting Up an MCP Development Environment',
    difficulty: 'Intermediate–Advanced',
    estimatedTime: '30–35 minutes',
    description: 'Prepare Python, a virtual environment and local MCP tools for Project Atlas.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Set Up Once, Test Locally',
        problem: 'You are ready to write atlas_server.py for Project Atlas. Before writing tools, you need a predictable Python environment, the official MCP SDK and a way to run and inspect the server locally. A clean setup prevents most “it works on my machine” bugs later.',
        objective: 'Set up a local Python MCP development workspace and run a server over stdio.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Ad-hoc setup</h4>
              <p class="lumora-prompt-text">Install packages globally, use whatever Python is first on the path, and guess why the client cannot start the script.</p>
              <p class="lumora-compare-result">Version conflicts and path problems are hard to reproduce.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Project setup</h4>
              <p class="lumora-prompt-text">Create a virtual environment, install the official SDK, keep atlas_server.py in a known folder and use absolute paths in client config.</p>
              <p class="lumora-compare-result">The server is isolated, repeatable and easy to inspect.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'A Clean Local Workspace',
        paragraphs: [
          'Use Python 3.11 or newer, the minimum for the current official MCP Python SDK v2. Create a <strong>virtual environment</strong> so this project’s packages do not collide with other work on the computer.',
          'Install the official MCP Python SDK from PyPI in that environment. The package is named <code>mcp</code>. Installing the <code>mcp[cli]</code> extra also brings the SDK’s developer tools, which can make local inspection easier. Always confirm command names against the SDK version you install.',
          'Keep your server script and any helper modules in one project folder. Your MCP client configuration should point to the exact Python interpreter and the absolute path of the server script. Relative paths can resolve from the wrong working directory when a host launches the process.',
          'For local development, stdio is usually the fastest path: the host runs your script as a child process and exchanges JSON-RPC over input and output. Because stdout carries protocol messages, send debug logs to stderr. If the script seems to “hang” with no visible output, that can be normal for a stdio server waiting for its first JSON-RPC request.'
        ],
        diagrams: [
          {
            caption: 'A small local MCP workspace',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">.venv/ · isolated packages</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">atlas_server.py</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Host config (stdio)</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Inspector or test client</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Do I need to install a separate MCP client?',
            content: 'You need some host or inspector to send discovery or tool calls. Many SDKs include a developer CLI for local testing, and an MCP Inspector gives you a visual request/response view. You can also write a small test client using the SDK. The host you use during lessons is your practice client.'
          },
          {
            title: 'How do I check the server is running?',
            content: 'If you start a stdio server directly in a terminal, it may wait silently for messages on standard input. That is not necessarily a crash. Run it through an MCP-aware host or inspector and watch its stderr logs for startup and request messages.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Environment Setup Steps',
        tabs: [
          {
            title: 'Create and activate',
            content: `
              <p>From the project folder, create a virtual environment and activate it.</p>
              <pre class="mcpw-code"><code>mkdir project-atlas
cd project-atlas

python3 -m venv .venv
source .venv/bin/activate          # macOS / Linux
# .venv\\Scripts\\activate          # Windows PowerShell</code></pre>
              <p>Your prompt should show the environment name. Run every project command from this activated environment.</p>
            `
          },
          {
            title: 'Install the SDK',
            content: `
              <p>Install the official MCP Python SDK and verify that Python can import it.</p>
              <pre class="mcpw-code"><code>python -m pip install --upgrade pip
python -m pip install "mcp[cli]"
python -c "import mcp; print('MCP SDK installed')"</code></pre>
              <p class="mcpw-note">Command extras can change between SDK releases. If an install command differs, follow the current official SDK README.</p>
            `
          },
          {
            title: 'Project layout',
            content: `
              <p>Start small. You can add tests and data files as the server grows.</p>
              <pre class="mcpw-code"><code>project-atlas/
├─ .venv/
├─ atlas_server.py
├─ atlas_data.py
└─ tests/
   └─ test_rules.py</code></pre>
              <p>Keeping seed data in Python or JSON makes the server easy to run offline and easy to test.</p>
            `
          },
          {
            title: 'Connect a host',
            content: `
              <p>Point a local MCP host at the interpreter and the absolute path of your script.</p>
              <pre class="mcpw-code"><code>{
  "mcpServers": {
    "project-atlas": {
      "command": "/absolute/path/to/project-atlas/.venv/bin/python",
      "args": ["/absolute/path/to/project-atlas/atlas_server.py"]
    }
  }
}</code></pre>
              <p>Later lessons add code to <code>atlas_server.py</code> and show how the host discovers and calls it.</p>
            `
          }
        ]
      },
      {
        type: 'mcp-server-builder',
        badge: 'Interactive Lab',
        title: 'Assemble a Local Dev Setup',
        heading: 'Setup Decisions',
        intro: 'Choose the safest option for each setup question, then check your workspace plan.',
        briefLabel: 'Goal',
        brief: 'Prepare to build and test a Project Atlas MCP server locally with Python and stdio.',
        idle: 'Make a choice for each setup decision, then check the plan.',
        checkLabel: 'Check setup',
        resultTitle: 'Repeatable local setup',
        resultHeading: 'Your Project Atlas workspace',
        success: 'Setup plan checked. You isolated Python, installed the official SDK, used local stdio and kept protocol output clean.',
        decisions: [
          {
            id: 'python',
            topic: 'Python environment',
            question: 'How should you install and run the MCP SDK?',
            options: [
              { id: 'venv', label: 'Create a project virtual environment with a supported Python 3 version and install the official mcp package inside it', correct: true },
              { id: 'global', label: 'Install globally into any Python you find on the computer without checking the version', correct: false },
              { id: 'copy', label: 'Copy a random MCP package from a forum into the project folder', correct: false }
            ]
          },
          {
            id: 'sdk',
            topic: 'SDK install',
            question: 'Which install command fits the official Python SDK?',
            options: [
              { id: 'pip', label: 'Activate the environment, then run python -m pip install "mcp[cli]" and verify with a quick import', correct: true },
              { id: 'none', label: 'Skip installing anything; the host will generate the server code for you', correct: false },
              { id: 'system', label: 'Install Flask and call it an MCP SDK', correct: false }
            ]
          },
          {
            id: 'transport',
            topic: 'Local transport',
            question: 'How should the host start the server during local development?',
            options: [
              { id: 'stdio', label: 'Run atlas_server.py as a local child process over stdio with absolute paths', correct: true },
              { id: 'public', label: 'Expose the unfinished server publicly on the internet without authentication', correct: false },
              { id: 'paste', label: 'Paste the whole server source into the prompt instead of running it', correct: false }
            ]
          },
          {
            id: 'logs',
            topic: 'Debug output',
            question: 'Where should a stdio server write debug logs?',
            options: [
              { id: 'stderr', label: 'To stderr, keeping stdout clean for JSON-RPC messages', correct: true },
              { id: 'stdout', label: 'To stdout among the protocol messages', correct: false },
              { id: 'nowhere', label: 'Nowhere — never log anything during development', correct: false }
            ]
          }
        ],
        code: `# macOS / Linux
python3 -m venv .venv
source .venv/bin/activate
python -m pip install "mcp[cli]"
python -c "import mcp; print('MCP SDK installed')"
# Windows: .venv\\Scripts\\activate`
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Use a project virtual environment with a supported Python 3 version and the official MCP SDK.',
          'Keep server code and seed data in a small project folder you can run offline.',
          'Point the host at an absolute script path and interpreter path.',
          'With stdio, stdout carries JSON-RPC and debug logs go to stderr.'
        ],
        skills: ['Setting up a Python venv', 'Installing the MCP SDK', 'Configuring a local stdio host'],
        nextLesson: 'lesson-10'
      }
    ]
  },

  'lesson-10': {
    id: 'lesson-10',
    title: 'Building Your First Python MCP Server',
    difficulty: 'Intermediate–Advanced',
    estimatedTime: '35–40 minutes',
    description: 'Create a minimal Project Atlas MCP server with one searchable notes tool.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'From Blank File to One Working Tool',
        problem: 'Project Atlas starts with one simple need: an assistant should be able to find a project note by keyword. In this lesson you write a small Python server with an MCPServer object, one typed search_notes function and a stdio entry point. Then a host can discover the tool and call it.',
        objective: 'Write, run and register your first Python MCP tool over stdio.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>A plain Python function</h4>
              <p class="lumora-prompt-text">def search_notes(query): ...</p>
              <p class="lumora-compare-result">Useful inside your own program, but no MCP host knows it exists or how to call it.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>An MCP tool</h4>
              <p class="lumora-prompt-text">@mcp.tool() on a typed function with a clear docstring</p>
              <p class="lumora-compare-result">The SDK advertises the name, description and schema, then runs the function when the client calls it.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The Smallest Useful Server',
        paragraphs: [
          'The official Python SDK v2 provides a high-level <strong>MCPServer</strong> class. You create a server with a name, then decorate functions with <code>@mcp.tool()</code>. The function name becomes the tool name, the docstring becomes its description and the type hints become its input schema.',
          'The function body only runs when a client requests the tool. It should validate its inputs, perform its lookup or action and return a concise result. The SDK handles the JSON-RPC messages, JSON Schema generation and transport plumbing for you.',
          'At the bottom of the file, the standard <code>if __name__ == "__main__":</code> block starts the server. Calling <code>mcp.run(transport="stdio")</code> keeps the process attached to standard input/output. Without a run call, the script defines a server and then exits immediately, so the host sees a connection that closes.',
          'The host reads the tool list after initialization. It does not read your source code; it relies on the name, description and schema the SDK produces. Writing accurate docstrings and type hints is therefore part of designing the tool.'
        ],
        diagrams: [
          {
            caption: 'A tool registration becomes a discoverable MCP capability',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">@mcp.tool()</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Name + schema</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">tools/list</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">tools/call → Python result</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'Does every tool need type hints?',
            content: 'Yes, in practice. Type hints tell the SDK how to build the input schema and validate arguments. Without them, the model gets a vague tool and clients cannot reliably send structured values.'
          },
          {
            title: 'Should a tool return a huge data dump?',
            content: 'No. Return the matching note or a short summary. A focused result fits the context budget and helps the model answer directly. If more data is needed, add paging or a more specific query.'
          }
        ]
      },
      {
        type: 'case-study',
        badge: 'Case Study',
        title: 'It Ran in the Terminal, Then Closed',
        eyebrow: 'First server run',
        scenarioTitle: 'The host connected and immediately lost the server',
        situation: 'A student writes a correct MCPServer object and a decorated search_notes function, runs the file in the terminal, sees it finish and assumes it works. When the host starts the same file, the connection closes before tools/list. The function never ran.',
        context: [
          { label: 'Written', value: 'MCPServer object, one @mcp.tool() function and seed notes' },
          { label: 'Missing', value: 'No mcp.run(...) entry point at the bottom of the file' },
          { label: 'Symptom', value: 'The server process exits right after it starts' }
        ],
        question: 'Why does a working function still fail as an MCP server?',
        reveal: {
          whatHappened: 'Defining a server and registering a tool only prepares the server in memory. The process must stay alive and speak the transport. Without mcp.run(transport="stdio"), the script ends and the host has nothing to connect to.',
          insight: 'An MCP server is a running process with a lifecycle, not just a Python module. The entry point keeps the server listening for JSON-RPC messages through the chosen transport.',
          practice: 'Check the bottom of your atlas_server.py for the __main__ guard and mcp.run call, then inspect tools/list through a host or inspector.'
        }
      },
      {
        type: 'learn',
        title: 'Write and Run atlas_server.py',
        tabs: [
          {
            title: 'Minimal server code',
            content: `
              <p>This complete script defines one tool over stdio using the official SDK v2 MCPServer API.</p>
              <pre class="mcpw-code"><code>from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

mcp = MCPServer("project-atlas")

NOTES = {
    "launch-date": "Project Atlas launches Thursday 18 June at 14:00 in Room B2.",
    "poster-deadline": "Print launch posters by Friday 12 June.",
}

@mcp.tool()
def search_notes(query: str) -> str:
    """Search Project Atlas notes for a word or phrase."""
    term = query.strip().lower()
    if len(term) < 2:
        raise ToolError("query must be at least 2 characters")
    matches = [
        text for key, text in NOTES.items()
        if term in key.lower() or term in text.lower()
    ]
    return " ".join(matches) if matches else f"No notes matched {query!r}."

if __name__ == "__main__":
    mcp.run(transport="stdio")</code></pre>
              <p class="mcpw-note">MCPServer and the <code>mcp.server</code> import are the current SDK v2 surface. Raise <code>ToolError</code> for mistakes the model can correct; other unexpected exceptions are treated as crashes.</p>
            `
          },
          {
            title: 'What the host sees',
            content: `
              <p>The SDK turns the function into a tool definition similar to this in tools/list.</p>
              <pre class="mcpw-code"><code>{
  "name": "search_notes",
  "description": "Search Project Atlas notes for a word or phrase.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "query": { "type": "string", "title": "Query" }
    },
    "required": ["query"]
  }
}</code></pre>
              <p>The description comes from the docstring; the argument comes from the type hint.</p>
            `
          },
          {
            title: 'Run and connect',
            content: `
              <p>You can run the script directly to check for syntax errors, but it will wait for messages rather than print an answer.</p>
              <pre class="mcpw-code"><code>python -m py_compile atlas_server.py
python atlas_server.py</code></pre>
              <p>Then launch it through an MCP host or inspector. Once connected, ask it to call <code>search_notes</code> with <code>{"query": "launch"}</code> and confirm you get the launch note.</p>
            `
          },
          {
            title: 'First-run mistakes',
            content: '<ul class="lumora-points"><li>Forgot the <code>if __name__ == "__main__": mcp.run(...)</code> entry point, so the process exits.</li><li>Forgot <code>@mcp.tool()</code>, so the function is never registered.</li><li>Printed debug text to stdout, corrupting the stdio JSON-RPC stream.</li><li>Used a relative script path the host cannot resolve.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-server-builder',
        badge: 'Interactive Lab',
        title: 'Assemble Your First Server',
        heading: 'Server Builder Checkpoint: One Tool',
        intro: 'Build the smallest working Project Atlas server from these decisions. You must pass this checkpoint before continuing.',
        briefLabel: 'Goal',
        brief: 'Create atlas_server.py with one search_notes tool over stdio, using the official Python SDK and seeded Project Atlas notes.',
        idle: 'Choose one option for each part of the server, then check your build.',
        gate: true,
        gateMessage: 'Complete the First Server Checkpoint before moving on.',
        checkLabel: 'Check server build',
        resultTitle: 'Working server build',
        resultHeading: 'Your first Project Atlas server',
        success: 'Server build checked. The app object, tool registration, typed handler and stdio entry point are all in place.',
        decisions: [
          {
            id: 'instance',
            topic: 'Server object',
            question: 'How do you create the MCP server?',
            options: [
              { id: 'mcpserver', label: 'Import MCPServer from the official SDK and create mcp = MCPServer("project-atlas")', correct: true },
              { id: 'dict', label: 'Create a plain Python dictionary called server', correct: false },
              { id: 'html', label: 'Write an HTML page with a script tag', correct: false }
            ]
          },
          {
            id: 'register',
            topic: 'Registering search_notes',
            question: 'How does the host discover the search_notes function?',
            options: [
              { id: 'decorator', label: 'Decorate a typed search_notes function with @mcp.tool() and give it a clear docstring', correct: true },
              { id: 'comment', label: 'Add a comment above a function saying it is a tool', correct: false },
              { id: 'later', label: 'Do nothing; the client reads the Python file and finds every function', correct: false }
            ]
          },
          {
            id: 'handler',
            topic: 'Tool logic',
            question: 'What should search_notes do when called?',
            options: [
              { id: 'search', label: 'Validate the query, search the seeded notes and return matching note text or a clear “no match” message', correct: true },
              { id: 'none', label: 'Return None without checking the notes', correct: false },
              { id: 'all', label: 'Always return every note in the workspace regardless of the query', correct: false }
            ]
          },
          {
            id: 'entry',
            topic: 'Entry point',
            question: 'How should the server start for a local host?',
            options: [
              { id: 'stdio', label: 'Call mcp.run(transport="stdio") inside the __main__ guard', correct: true },
              { id: 'exit', label: 'Let the script finish after defining the function', correct: false },
              { id: 'open', label: 'Start an unauthenticated public web server', correct: false }
            ]
          },
          {
            id: 'config',
            topic: 'Host config',
            question: 'How should the host launch the server?',
            options: [
              { id: 'absolute', label: 'Use command and args with the absolute interpreter path and absolute atlas_server.py path', correct: true },
              { id: 'inline', label: 'Paste the whole Python source directly into the client configuration', correct: false },
              { id: 'cwd', label: 'Use only the filename atlas_server.py and hope the working directory is right', correct: false }
            ]
          }
        ],
        code: `from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

mcp = MCPServer("project-atlas")

NOTES = {
    "launch-date": "Project Atlas launches Thursday 18 June at 14:00 in Room B2.",
    "poster-deadline": "Print launch posters by Friday 12 June.",
}

@mcp.tool()
def search_notes(query: str) -> str:
    """Search Project Atlas notes for a word or phrase."""
    term = query.strip().lower()
    if len(term) < 2:
        raise ToolError("query must be at least 2 characters")
    matches = [
        text for key, text in NOTES.items()
        if term in key.lower() or term in text.lower()
    ]
    return " ".join(matches) if matches else f"No notes matched {query!r}."

if __name__ == "__main__":
    mcp.run(transport="stdio")`
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'An MCPServer object holds tools, resources and prompts, and the SDK handles JSON-RPC for them.',
          'The @mcp.tool() decorator turns a typed function and docstring into a discoverable tool.',
          'Tool code runs only when a client calls it; keep results focused and validate inputs.',
          'The __main__ block must start the chosen transport or the server process exits.'
        ],
        skills: ['Writing a minimal MCP server', 'Registering a typed tool', 'Connecting a host over stdio'],
        nextLesson: 'lesson-11'
      }
    ]
  },

  'lesson-11': {
    id: 'lesson-11',
    title: 'Tool Parameters and Input Validation',
    difficulty: 'Intermediate–Advanced',
    estimatedTime: '35–40 minutes',
    description: 'Design typed tool parameters, enums and validation so bad arguments fail safely.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'A Good Schema Prevents Bad Calls',
        problem: 'A student asks the assistant to “create a task for posters, urgent, before Friday.” The model might send an empty title, use priority “urgent” when only low/medium/high exist, or write the date as “Friday”. A clear schema guides valid calls, and server validation catches the rest before anything is written.',
        objective: 'Design typed tool parameters and validate input safely with clear errors.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Vague input</h4>
              <p class="lumora-prompt-text">create_task(title="", priority="urgent", due_date="Friday")</p>
              <p class="lumora-compare-result">The server has to guess what was meant or saves a bad task.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>Typed, validated input</h4>
              <p class="lumora-prompt-text">create_task(title="Print launch posters", priority="high", due_date="2026-06-12")</p>
              <p class="lumora-compare-result">The schema describes the fields, validation checks them and the server saves a clear task.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The Schema Is the Contract',
        paragraphs: [
          'In Python MCP tools, type hints are more than documentation. The SDK turns annotations such as <code>str</code>, <code>int</code>, <code>bool</code> and <code>Literal[...]</code> into a JSON Schema for the tool. The model reads that schema, and the SDK validates incoming arguments against it before your function runs.',
          'Use specific types where possible. A priority field should accept only known values, an optional field should default to <code>None</code>, and short text limits should be stated in the description or checked in the function. A typed schema lowers the chance of malformed calls and makes errors easier to correct.',
          'Some rules cannot be expressed by a simple type: a date must be a real calendar date, a title should not be blank spaces, or a value must not already exist. Add business validation inside the function. When a rule fails, raise a clear <code>ToolError</code> such as <code>ToolError("due_date must use YYYY-MM-DD")</code> so the model can correct the call.',
          'For write tools, validation is not a substitute for permissions and approval. The host still asks the student, the server still checks authorization and the function still works only on the data it is allowed to change. Validation protects correctness; permissions protect safety.'
        ],
        diagrams: [
          {
            caption: 'Two layers of checks before a task changes',
            html: `
              <div class="lumora-flow-diagram">
                <div class="lumora-flow-step">Model arguments</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Schema validation</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Business rules</div>
                <div class="lumora-flow-arrow">→</div>
                <div class="lumora-flow-step">Approved write</div>
              </div>
            `
          }
        ],
        expandable: [
          {
            title: 'What is a Literal type?',
            content: 'Literal lets you list exact allowed values. Literal["low", "medium", "high"] tells the SDK and model that priority must be one of those three strings. That produces a clear enum in the schema.'
          },
          {
            title: 'Should errors reveal internal details?',
            content: 'No. Say what input is invalid and what is expected. Do not include file paths, tokens, database queries or stack traces in a message that returns to the model. Log technical details separately on the server.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Writing a Validated Tool',
        tabs: [
          {
            title: 'Typed signature',
            content: `
              <p>Start with explicit types and a docstring that explains each argument.</p>
              <pre class="mcpw-code"><code>from typing import Literal
from mcp.server import MCPServer

mcp = MCPServer("project-atlas")

@mcp.tool()
def create_task(
    title: str,
    priority: Literal["low", "medium", "high"] = "medium",
    due_date: str | None = None,
) -> str:
    """Create a Project Atlas task after the student approves it."""
    ...</code></pre>
              <p>The SDK turns this into a schema with a string title, an enum priority and an optional date string.</p>
            `
          },
          {
            title: 'Business validation',
            content: `
              <p>Check rules that types alone cannot express.</p>
              <pre class="mcpw-code"><code>import re
from datetime import date
from mcp.server.mcpserver.exceptions import ToolError

clean_title = title.strip()
if len(clean_title) < 3:
    raise ToolError("title must be at least 3 characters")

if due_date is not None:
    if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", due_date):
        raise ToolError("due_date must use YYYY-MM-DD")
    try:
        date.fromisoformat(due_date)
    except ValueError as exc:
        raise ToolError("due_date is not a real calendar date") from exc</code></pre>
            `
          },
          {
            title: 'Clear errors',
            content: '<ul class="lumora-points"><li>Name the field: “priority must be one of: low, medium, high.”</li><li>Say how to fix it: “due_date must use YYYY-MM-DD.”</li><li>Keep the server running; return a validation error instead of crashing.</li><li>Do not leak tokens, file paths or internal SQL.</li></ul>'
          },
          {
            title: 'Test the boundaries',
            content: '<ul class="lumora-points"><li>Missing required title → error.</li><li>Title of spaces → error.</li><li>Priority “urgent” → rejected by the enum.</li><li>Date “2026-02-30” → rejected as not a real date.</li><li>Valid call with approval → task created.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-tool-call',
        badge: 'Interactive Lab',
        title: 'Validate a create_task Call',
        heading: 'Validation Checkpoint: Create a Task',
        intro: 'The student has approved creating a task. Use the create_task tool with the right arguments. Try an invalid value if you want to see validation feedback. You must complete a valid, correct call to pass.',
        requestLabel: 'Student request',
        task: '“Create a high-priority task called “Print launch posters”, due 12 June 2026. The student has already approved adding this task.”',
        idle: 'Choose create_task, fill in the fields and tick approval, then run the call.',
        gate: true,
        gateMessage: 'Complete the Validation Checkpoint before moving on.',
        checkLabel: 'Run tool',
        expected: {
          tool: 'create_task',
          args: { title: ['print', 'posters'], priority: 'high', due_date: '2026-06-12' }
        },
        success: 'Validation passed and the call matches the request. The schema described the fields, the server checked the date and title, and approval was required before writing.',
        mismatch: 'Choose the tool that creates a task and fill in the student’s request.',
        wrongArgs: 'The call is valid, but the arguments do not match the request. Check the title, high priority and the 2026-06-12 due date.',
        tools: [
          {
            id: 'create_task',
            name: 'create_task',
            description: 'Create a Project Atlas task. Changes project data and needs student approval.',
            approval: true,
            result: 'Task saved: “{title}” · priority: {priority} · due: {due_date}',
            params: [
              { id: 'title', label: 'title', type: 'text', required: true, minLength: 3, maxLength: 80, placeholder: 'e.g. Print launch posters', help: 'Short task name (3–80 characters).' },
              { id: 'priority', label: 'priority', type: 'select', required: true, options: ['low', 'medium', 'high'], help: 'Only low, medium or high are accepted.' },
              { id: 'due_date', label: 'due_date', type: 'text', required: false, pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$', patternMessage: 'due_date must use YYYY-MM-DD.', placeholder: '2026-06-12', help: 'Optional. Use YYYY-MM-DD.' }
            ]
          },
          {
            id: 'search_notes',
            name: 'search_notes',
            description: 'Search Project Atlas notes for a word or phrase. Read-only.',
            approval: false,
            result: '1 note found: “Print launch posters by Friday 12 June.”',
            params: [
              { id: 'query', label: 'query', type: 'text', required: true, minLength: 2, placeholder: 'e.g. launch' }
            ]
          }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'Type hints become the tool’s input schema and are validated by the SDK.',
          'Use specific types, enums and optional defaults to describe allowed inputs clearly.',
          'Add business validation for rules such as real dates and minimum title length.',
          'Return clear, safe errors and still require approval and permissions for writes.'
        ],
        skills: ['Designing typed tool parameters', 'Adding business validation', 'Writing safe validation errors'],
        nextLesson: 'lesson-12'
      }
    ]
  },

  'lesson-12': {
    id: 'lesson-12',
    title: 'Connecting an MCP Server to an AI Client',
    difficulty: 'Intermediate–Advanced',
    estimatedTime: '30–35 minutes',
    description: 'Configure a host, trace discovery and call a tool end to end.',
    available: true,
    stages: [
      {
        type: 'discover',
        title: 'Connect and Watch the Exchange',
        problem: 'Your Project Atlas server has a search_notes tool. Now a host must launch it, send protocol metadata, discover the tool and send a call. When something fails, the JSON-RPC exchange tells you which step broke — process start, protocol metadata, discovery or the call itself.',
        objective: 'Connect a local server to a host and trace the server/discover, tools/list and tools/call flow.',
        exampleHtml: `
          <div class="lumora-compare-box">
            <div class="lumora-compare-side lumora-compare-side--weak">
              <h4>Before connecting</h4>
              <p class="lumora-prompt-text">atlas_server.py has search_notes, but the host has no server entry configured.</p>
              <p class="lumora-compare-result">The model cannot see the tool and the student sees no Project Atlas capabilities.</p>
            </div>
            <div class="lumora-compare-arrow">→</div>
            <div class="lumora-compare-side lumora-compare-side--strong">
              <h4>After connecting</h4>
              <p class="lumora-prompt-text">The host launches the server, sends a server/discover probe or tools/list, discovers search_notes and runs it when needed.</p>
              <p class="lumora-compare-result">The model receives the tool result and answers the project question from live data.</p>
            </div>
          </div>
        `
      },
      {
        type: 'understand',
        title: 'The End-to-End Exchange',
        paragraphs: [
          'A local host configuration names the command, arguments and any environment variables needed to start the server. When the host starts the process, each MCP request is self-contained. The client includes the protocol version (<code>2026-07-28</code>), client capabilities and optional identity in <code>_meta</code>. It may call <strong>server/discover</strong> first to see supported versions and capabilities, or go straight to tools/list.',
          'The host asks for available tools with <strong>tools/list</strong>. The server returns names, descriptions and input schemas. The host passes the relevant tool definitions to the model, alongside the conversation. The model can now request a tool call with a name and arguments.',
          'When the model requests <strong>tools/call</strong>, the host checks permissions and approval, the client sends the JSON-RPC request and the server runs the handler. The result returns to the client, then the host adds it to the model’s context for the next answer. This full round trip is what you inspect when debugging.',
          'Connection problems usually sit in one layer. The process may not start, the protocol version or metadata may be rejected, the tool list may be empty because a function was not registered, or the call may fail validation. The request inspector helps separate those causes.'
        ],
        diagrams: [
          {
            caption: 'The first requests in a modern MCP connection',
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
            title: 'Where do client name and version go?',
            content: 'They go in <code>params._meta</code> on every request as <code>io.modelcontextprotocol/clientInfo</code>, alongside the required protocol version and client capabilities. The server can log which client sent each request and apply compatible behaviour.'
          },
          {
            title: 'What if the host uses an env variable for data?',
            content: 'You can pass environment variables such as ATLAS_DATA_PATH in the server config. Keep secrets out of visible prompts and source control; the server reads them at startup from its environment.'
          }
        ]
      },
      {
        type: 'learn',
        title: 'Inspect the Connection',
        tabs: [
          {
            title: 'Host configuration',
            content: `
              <p>A local stdio entry for Project Atlas names the interpreter, script and environment.</p>
              <pre class="mcpw-code"><code>{
  "mcpServers": {
    "project-atlas": {
      "command": "/absolute/path/.venv/bin/python",
      "args": ["/absolute/path/atlas_server.py"],
      "env": { "ATLAS_MODE": "demo" }
    }
  }
}</code></pre>
              <p>Use absolute paths and avoid real secrets in shared config files. The host starts the process; the MCP client adds the protocol metadata to each request.</p>
            `
          },
          {
            title: 'Tool discovery result',
            content: `
              <p>After any optional server/discover probe, the client learns the available tools from tools/list.</p>
              <pre class="mcpw-code"><code>{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "resultType": "complete",
    "tools": [
      {
        "name": "search_notes",
        "description": "Search Project Atlas notes for a word or phrase.",
        "inputSchema": {
          "type": "object",
          "properties": { "query": { "type": "string" } },
          "required": ["query"]
        }
      }
    ]
  }
}</code></pre>
              <p class="mcpw-note">The request’s params carry <code>_meta</code> with the protocol version and client capabilities, like every MCP request.</p>
            `
          },
          {
            title: 'Tool call round trip',
            content: `
              <p>After the model chooses search_notes, the request and result share the same id.</p>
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
              <p>The result carries the text note in a content block. The host adds it to the conversation before asking the model for the final answer.</p>
            `
          },
          {
            title: 'When it does not connect',
            content: '<ul class="lumora-points"><li><strong>Process fails:</strong> wrong command, path or missing package.</li><li><strong>Protocol metadata fails:</strong> unsupported protocol version or missing required client capability.</li><li><strong>No tools:</strong> function not decorated or server did not start a tool-capable server.</li><li><strong>Call fails:</strong> wrong tool name, invalid arguments or a handler error.</li></ul>'
          }
        ]
      },
      {
        type: 'mcp-request-inspector',
        badge: 'Interactive Lab',
        title: 'Inspect the Connection Exchange',
        heading: 'Client Connection Checkpoint',
        intro: 'Trace a modern Project Atlas connection from startup to a search call. Choose the correct exchange for each step. You must pass this checkpoint before continuing.',
        briefLabel: 'Inspector task',
        brief: 'The host starts atlas_server.py over stdio and prepares protocol 2026-07-28 requests as “lumora-desktop”. Follow the JSON-RPC frames in order.',
        idle: 'Choose a frame for every step, then check the exchange.',
        gate: true,
        gateMessage: 'Complete the Connection Checkpoint before moving on.',
        checkLabel: 'Check exchange',
        success: 'Connected. You traced server/discover → tools/list → tools/call and matched each JSON-RPC request with its response.',
        questions: [
          {
            id: 'connect-discover',
            situation: 'The desktop host starts the Python server over stdio. It wants to learn the supported protocol versions, capabilities and server identity in one request.',
            question: 'Which modern request gives the host that information?',
            options: [
              {
                id: 'server-discover',
                label: 'server/discover',
                subtitle: 'Learn supported versions, capabilities and identity',
                correct: true,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 1,\n  "method": "server/discover",\n  "params": {\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientInfo": { "name": "lumora-desktop", "version": "1.0.0" },\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 1,\n  "result": {\n    "resultType": "complete",\n    "supportedVersions": ["2026-07-28"],\n    "capabilities": {\n      "tools": { "listChanged": true },\n      "resources": {},\n      "prompts": {}\n    },\n    "_meta": {\n      "io.modelcontextprotocol/serverInfo": { "name": "project-atlas", "version": "0.1.0" }\n    },\n    "instructions": "Use search_notes for Project Atlas facts. Ask before creating tasks."\n  }\n}',
                note: 'server/discover is optional for modern clients, but returns version, capability and identity information in one result. Modern requests carry their metadata directly, replacing the legacy initialize handshake.'
              },
              {
                id: 'tools-list-first',
                label: 'tools/list',
                subtitle: 'Ask for tool definitions immediately',
                correct: false,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 1,\n  "method": "tools/list",\n  "params": {\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 1,\n  "result": {\n    "resultType": "complete",\n    "tools": [\n      {\n        "name": "search_notes",\n        "description": "Search Project Atlas notes for a word or phrase.",\n        "inputSchema": {\n          "type": "object",\n          "properties": { "query": { "type": "string" } },\n          "required": ["query"]\n        }\n      }\n    ]\n  }\n}',
                note: 'tools/list works directly, but it only lists tools. It does not return the supported protocol versions or server instructions.'
              },
              {
                id: 'resources-list-first',
                label: 'resources/list',
                subtitle: 'Ask for read-only resources immediately',
                correct: false,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 1,\n  "method": "resources/list",\n  "params": {\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 1,\n  "result": {\n    "resultType": "complete",\n    "resources": [\n      { "uri": "atlas://docs/getting-started", "name": "Getting Started" }\n    ]\n  }\n}',
                note: 'resources/list discovers resources only. Use server/discover when the host needs versions, capabilities and server identity.'
              }
            ]
          },
          {
            id: 'connect-list',
            situation: 'The host has the server identity and capabilities. It wants to show the student which Project Atlas tools are available.',
            question: 'Which request asks the server for its tool definitions?',
            options: [
              {
                id: 'tools-list',
                label: 'tools/list',
                subtitle: 'Discover tool names and input schemas',
                correct: true,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 2,\n  "method": "tools/list",\n  "params": {\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 2,\n  "result": {\n    "resultType": "complete",\n    "tools": [\n      {\n        "name": "search_notes",\n        "description": "Search Project Atlas notes for a word or phrase.",\n        "inputSchema": {\n          "type": "object",\n          "properties": { "query": { "type": "string" } },\n          "required": ["query"]\n        }\n      }\n    ]\n  }\n}',
                note: 'The host uses this list to decide which tool definitions to show the model. No session or handshake state is needed.'
              },
              {
                id: 'resources-list',
                label: 'resources/list',
                subtitle: 'List read-only resources',
                correct: false,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 2,\n  "method": "resources/list",\n  "params": {\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 2,\n  "result": {\n    "resultType": "complete",\n    "resources": [\n      { "uri": "atlas://docs/getting-started", "name": "Getting Started" }\n    ]\n  }\n}',
                note: 'This discovers resources, not tool definitions.'
              },
              {
                id: 'prompts-list',
                label: 'prompts/list',
                subtitle: 'List reusable templates',
                correct: false,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 2,\n  "method": "prompts/list",\n  "params": {\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 2,\n  "result": {\n    "resultType": "complete",\n    "prompts": [\n      { "name": "weekly_plan", "description": "Plan a project week." }\n    ]\n  }\n}',
                note: 'This discovers prompt templates, not tools.'
              }
            ]
          },
          {
            id: 'connect-call',
            situation: 'The student asks about the launch date. The model selects search_notes with the query “launch date”.',
            question: 'Which message is the actual tool invocation?',
            options: [
              {
                id: 'tools-call',
                label: 'tools/call',
                subtitle: 'Invoke search_notes with query arguments',
                correct: true,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 3,\n  "method": "tools/call",\n  "params": {\n    "name": "search_notes",\n    "arguments": { "query": "launch date" },\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 3,\n  "result": {\n    "resultType": "complete",\n    "content": [\n      {\n        "type": "text",\n        "text": "Project Atlas launches Thursday 18 June at 14:00 in Room B2."\n      }\n    ]\n  }\n}',
                note: 'The result is returned to the host, added to the context for the model and then used to answer the student. The request contains all metadata needed for this call.'
              },
              {
                id: 'resources-read',
                label: 'resources/read',
                subtitle: 'Open a document by URI',
                correct: false,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 3,\n  "method": "resources/read",\n  "params": {\n    "uri": "atlas://decisions/launch-date",\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 3,\n  "result": {\n    "resultType": "complete",\n    "contents": [\n      { "uri": "atlas://decisions/launch-date", "text": "Decision D-04: launch 18 June in Room B2." }\n    ]\n  }\n}',
                note: 'This reads a resource. The model chose the search_notes tool, so the host should send tools/call.'
              },
              {
                id: 'prompts-get',
                label: 'prompts/get',
                subtitle: 'Fetch a reusable template',
                correct: false,
                request: '{\n  "jsonrpc": "2.0",\n  "id": 3,\n  "method": "prompts/get",\n  "params": {\n    "name": "weekly_plan",\n    "arguments": { "owner": "Sam" },\n    "_meta": {\n      "io.modelcontextprotocol/protocolVersion": "2026-07-28",\n      "io.modelcontextprotocol/clientCapabilities": {}\n    }\n  }\n}',
                response: '{\n  "jsonrpc": "2.0",\n  "id": 3,\n  "result": {\n    "resultType": "complete",\n    "messages": [\n      { "role": "user", "content": { "type": "text", "text": "Plan Sam’s project week." } }\n    ]\n  }\n}',
                note: 'prompts/get is for user-selected templates, not for calling a tool the model chose.'
              }
            ]
          }
        ]
      },
      {
        type: 'complete',
        title: 'Lesson Complete',
        takeaways: [
          'A host configuration points to the local command and script; absolute paths avoid startup errors.',
          'Modern requests are self-contained: server/discover is optional, tools/list discovers tools and tools/call runs a selected tool.',
          'Every request carries protocol metadata such as version and client capabilities; there is no captured session state.',
          'Tool results return through the client to the host and become context for the next answer.',
          'Debug by checking each layer in order: process, protocol metadata, discovery and call.'
        ],
        skills: ['Configuring a host for stdio', 'Tracing a stateless MCP exchange', 'Diagnosing connection failures'],
        nextLesson: 'lesson-13'
      }
    ]
  }
});
