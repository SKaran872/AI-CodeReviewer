# O(1)ptimize: AI C++ Complexity Analyzer

## What it does
O(1)ptimize is a lightweight web tool that allows developers to paste C++ code snippets and instantly receive a performance review. It analyzes the code to calculate precise Big-O time and space complexity metrics, identifies specific algorithmic inefficiencies, and provides a strictly optimized code rewrite. It solves the problem of "functional but slow" code by giving developers immediate, expert-level feedback without the need for heavy IDE plugins or manual AST parsing.

## Why I built this
Developers often write code that works perfectly but scales poorly, especially in languages like C++ where standard library operations can have hidden costs (e.g., passing large vectors by value instead of reference, or using nested loops instead of hash maps). While linters catch syntax errors and simple anti-patterns, they fundamentally lack an understanding of algorithmic complexity. I picked this problem because I wanted a tool that acts as an instant "Senior Engineer" looking over your shoulder—specifically hunting for quadratic bottlenecks, redundant allocations, and sub-optimal data structure usage, giving you raw performance feedback in seconds.

## How to run it

### Prerequisites
- Node.js installed
- A Gemini API Key from Google AI Studio.

### 1. Set up the Backend
1. Open a terminal and navigate to the `backend` directory:
   \`\`\`bash
   cd backend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Create a `.env` file in the `backend` directory and add your Gemini API Key:
   \`\`\`env
   GEMINI_API_KEY=your_api_key_here
   PORT=3001
   \`\`\`
4. Start the backend server:
   \`\`\`bash
   npm run start
   \`\`\`

### 2. Set up the Frontend
1. Open a new terminal and navigate to the `frontend` directory:
   \`\`\`bash
   cd frontend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Start the Vite development server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Open your browser to the URL provided (usually \`http://localhost:5173\`) and start analyzing!

## Architecture decisions

### 1. Zero-Database Approach
**Decision:** I chose to make the application entirely stateless, relying on the frontend state and direct LLM API calls without a database (like PostgreSQL or MongoDB).
**Why:** To ensure the tool remains as lightweight and fast as possible. Since the core value proposition is instantaneous code analysis, storing historical snippets or user accounts would introduce unnecessary complexity and latency for the MVP. It allows developers to clone and run the tool locally with zero setup friction.

### 2. Prompt Engineering over AST Parsers
**Decision:** I used a strict system prompt instructing an LLM (Gemini) to return a rigid JSON structure instead of building a C++ Abstract Syntax Tree (AST) parser.
**Why:** True Big-O complexity analysis is notoriously difficult to calculate statically because it often depends on dynamic inputs and deep logic flow. An LLM excels at pattern recognition and semantic understanding, allowing it to "understand" the algorithm's intent and calculate complexity much more accurately and flexibly than a hardcoded static analysis tool could in a short development timeframe.

### 3. Separation of Frontend and Backend
**Decision:** I decoupled the React frontend from the Express backend, rather than doing a monolithic Next.js app or a purely client-side app.
**Why:** A pure client-side application would require exposing the secret Gemini API key directly to the browser, which is a massive security risk. Using a dedicated Express backend acts as a secure proxy to interact with the LLM API, ensuring credentials remain hidden while keeping the frontend strictly focused on the UI experience.

## What I would change with 4 more weeks
If I were to ship this to real users and had 4 more weeks of development time, I would implement:
1. **Multi-Language Support**: Extend the prompt and Monaco editor to support Python, Java, JavaScript, and Go, automatically detecting the language to provide tailored optimizations.
2. **User Authentication & History**: Integrate a database (e.g., Supabase or Firebase) to allow users to save their snippets, track their most common inefficiencies over time, and share analysis results with team members via unique links.
3. **IDE Integration**: Package the core logic into a VS Code extension so developers wouldn't even need to open a web browser to get complexity insights.
4. **Execution Sandbox**: Integrate a secure code execution environment (like Judge0) to actually run the user's code against the optimized code with mock data, proving the performance gains with real-world execution time benchmarks (e.g., "The optimized code ran 45x faster").
