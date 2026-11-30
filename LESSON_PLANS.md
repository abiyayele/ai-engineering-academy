# AI Engineering Academy — 36 Instructor Lesson Plans

**Course:** Building production-ready AI automation and multi-agent platforms  
**Duration:** 12 weeks; three 120-minute lessons per week, plus independent work  
**Method:** Project-based learning with a weekly deliverable, peer code review and practical evidence.

## Reusable classroom routine

Every lesson follows: **10 min** challenge, **20 min** concepts, **20 min** live demo, **50 min** practical lab, **15 min** peer review and tests, **5 min** reflection. Additional homework is estimated at 2–3 hours per lesson. Assessment is based on functionality, failure handling, reproducibility and explanation. Use only synthetic or approved public data; never commit secrets. The detailed schedules and editable lesson records are also available in the instructor dashboard.

## Week 1: Developer foundations

**Weekly portfolio project:** API data processor. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 1.1: Terminal & Python setup

**Core concept:** Learn shell navigation, paths, Python installation and virtual environments.

**Learning outcomes**

- Explain the purpose and boundaries of terminal & python setup in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Create an academy folder, install Python and VS Code, initialize a virtual environment and run a hello-world script.

**Evidence to submit:** Include a README listing your operating system, Python version and reproducible setup commands.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 1.2: Python, JSON and HTTP

**Core concept:** Python dictionaries represent structured JSON and HTTP APIs move data between services.

**Learning outcomes**

- Explain the purpose and boundaries of python, json and http in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Write fetch_data.py that requests a public sample API, validates required fields, handles HTTP failures and writes results to a JSON file.

**Evidence to submit:** Include your source, an example output and a test for invalid API data.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 1.3: Git and GitHub

**Core concept:** Git tracks revisions while GitHub hosts your code and supports collaborative review.

**Learning outcomes**

- Explain the purpose and boundaries of git and github in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Initialize a repository, make three meaningful commits, create a branch, merge it and write installation instructions.

**Evidence to submit:** Share repository URL and evidence that another learner can run the code.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 2: Docker and infrastructure

**Weekly portfolio project:** Development service stack. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 2.1: Containers and images

**Core concept:** Images package software; containers run it. Volumes keep important files after restart.

**Learning outcomes**

- Explain the purpose and boundaries of containers and images in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Install Docker, run a test image, inspect logs and verify port mapping.

**Evidence to submit:** Describe images vs containers in README and show a successful run.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 2.2: PostgreSQL and Redis

**Core concept:** Databases store persistent data while Redis provides short-lived state, queues and caching.

**Learning outcomes**

- Explain the purpose and boundaries of postgresql and redis in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Create a Docker Compose file for PostgreSQL and Redis with health checks and volumes.

**Evidence to submit:** Demonstrate database access and persistence across restart.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 2.3: Configuration and recovery

**Core concept:** Secrets should not be embedded in source control and dependencies should be reproducible.

**Learning outcomes**

- Explain the purpose and boundaries of configuration and recovery in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Use .env.example, exclude real credentials, test compose down/up and simulate service restart.

**Evidence to submit:** Provide recovery steps, logs and sanitized environment examples.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 3: LLM fundamentals

**Weekly portfolio project:** Model-powered chatbot. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 3.1: Language-model basics

**Core concept:** Tokens, context windows, model choice and prompts affect performance; outputs can be wrong.

**Learning outcomes**

- Explain the purpose and boundaries of language-model basics in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Evaluate five fixed questions using two prompts and record errors.

**Evidence to submit:** Submit a table comparing accuracy and hallucinations.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 3.2: Ollama and hosted APIs

**Core concept:** Local models support privacy; cloud APIs offer managed compute. Both need timeout/error handling.

**Learning outcomes**

- Explain the purpose and boundaries of ollama and hosted apis in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Connect a Python chat script to Ollama or a hosted LLM API; put credentials in environment variables.

**Evidence to submit:** Record latency and test at least three conversations.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 3.3: Build the chat interface

**Core concept:** A usable chat needs message history, clear feedback and constrained context.

**Learning outcomes**

- Explain the purpose and boundaries of build the chat interface in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Build a basic chat UI or command-line loop supporting follow-up questions and reset.

**Evidence to submit:** Provide screenshots and explain history limits.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 4: Workflow automation

**Weekly portfolio project:** Business automation assistant. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 4.1: n8n workflows

**Core concept:** Nodes, triggers and webhooks automate sequences of tasks.

**Learning outcomes**

- Explain the purpose and boundaries of n8n workflows in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Create an n8n workflow triggered by a test webhook.

**Evidence to submit:** Show the complete workflow and a successful webhook test.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 4.2: Validation and branching

**Core concept:** Good workflows validate input and handle missing or malformed data.

**Learning outcomes**

- Explain the purpose and boundaries of validation and branching in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Add branching, schema validation and a dead-letter or failed-execution path.

**Evidence to submit:** Submit evidence of success and deliberate failure handling.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 4.3: Notifications and delivery

**Core concept:** External integrations need retries, rate limits and secrets management.

**Learning outcomes**

- Explain the purpose and boundaries of notifications and delivery in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Save validated data and send a notification through a safe test integration.

**Evidence to submit:** Show idempotent retry behavior and a sanitized workflow export.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 5: Document intelligence

**Weekly portfolio project:** Document processing pipeline. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 5.1: PDF extraction and OCR

**Core concept:** Digital PDFs contain text; scans require OCR, quality checks and often human correction.

**Learning outcomes**

- Explain the purpose and boundaries of pdf extraction and ocr in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Extract text from synthetic invoices using a Python package and OCR fallback.

**Evidence to submit:** Compare extraction results with the original documents.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 5.2: Classification and structured data

**Core concept:** Schema validation keeps document fields consistent.

**Learning outcomes**

- Explain the purpose and boundaries of classification and structured data in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Classify documents and extract date, sender, amount and invoice reference as JSON.

**Evidence to submit:** Provide your JSON schema and at least five synthetic test cases.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 5.3: Human review and renaming

**Core concept:** Low-confidence extraction needs a review route before automating irreversible file changes.

**Learning outcomes**

- Explain the purpose and boundaries of human review and renaming in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Rename synthetic files following a naming convention, quarantine uncertain documents and log decisions.

**Evidence to submit:** Demonstrate correct naming, uncertainty detection and rollback.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 6: RAG and knowledge bases

**Weekly portfolio project:** Company document assistant. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 6.1: Chunking and embeddings

**Core concept:** Embeddings represent semantic meaning; chunks preserve retrievable context.

**Learning outcomes**

- Explain the purpose and boundaries of chunking and embeddings in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Split documents into labeled chunks, compute embeddings and save metadata.

**Evidence to submit:** Explain chunk size choice and show sample embedded metadata.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 6.2: Qdrant retrieval

**Core concept:** Vector search retrieves relevant chunks; metadata filters narrow scope.

**Learning outcomes**

- Explain the purpose and boundaries of qdrant retrieval in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Populate Qdrant and build a retrieval endpoint that returns source IDs.

**Evidence to submit:** Show three queries with retrieved passages.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 6.3: Grounded answers

**Core concept:** RAG should cite evidence and indicate when support is missing.

**Learning outcomes**

- Explain the purpose and boundaries of grounded answers in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Connect retrieval to an LLM; require source references and test out-of-scope questions.

**Evidence to submit:** Submit evaluation scores and screenshots of citations.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 7: Tool-using agents

**Weekly portfolio project:** Specialist AI agent. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 7.1: FastAPI basics

**Core concept:** APIs expose controlled capabilities to clients and orchestrators.

**Learning outcomes**

- Explain the purpose and boundaries of fastapi basics in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Build FastAPI endpoints with typed request validation and meaningful status codes.

**Evidence to submit:** Supply an OpenAPI screenshot and automated endpoint tests.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 7.2: Tool calling

**Core concept:** Agents choose actions but tool execution requires allowlists, validation and permission boundaries.

**Learning outcomes**

- Explain the purpose and boundaries of tool calling in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Give the agent a read-only database query tool and a safe calculation tool.

**Evidence to submit:** Show tool use and explain why unrestricted shell access is dangerous.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 7.3: Error and abuse handling

**Core concept:** Prompt injection and malformed outputs must not turn into privileged actions.

**Learning outcomes**

- Explain the purpose and boundaries of error and abuse handling in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Test malicious instructions, timeouts and invalid tool arguments; log outcomes.

**Evidence to submit:** Submit safety tests and a failure report.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 8: Multi-agent orchestration

**Weekly portfolio project:** Three-agent coordinator. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 8.1: Orchestrator design

**Core concept:** One coordinator routes user goals to specialized agents based on task and capability.

**Learning outcomes**

- Explain the purpose and boundaries of orchestrator design in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Define an orchestrator and three specialist agent responsibilities.

**Evidence to submit:** Submit an architecture diagram and routing rules.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 8.2: Task delegation

**Core concept:** Explicit state enables retries, scheduling, approvals and tracing.

**Learning outcomes**

- Explain the purpose and boundaries of task delegation in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Implement a task registry and delegate jobs to document, research and automation agents.

**Evidence to submit:** Demonstrate a multi-step task with event logs.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 8.3: Human approval

**Core concept:** Sensitive actions should require authorization and confirmation.

**Learning outcomes**

- Explain the purpose and boundaries of human approval in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Add an approval checkpoint before any email, deletion or external write.

**Evidence to submit:** Show approved, rejected and expired requests.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 9: Memory and user context

**Weekly portfolio project:** Context-aware assistant. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 9.1: Conversation history

**Core concept:** Short-term history provides context but should be bounded and separated by user.

**Learning outcomes**

- Explain the purpose and boundaries of conversation history in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Store conversation turns in PostgreSQL and test separate accounts.

**Evidence to submit:** Show session isolation tests.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 9.2: Long-term memory

**Core concept:** Memory should be explicit, minimal, correctable and subject to retention rules.

**Learning outcomes**

- Explain the purpose and boundaries of long-term memory in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Store user-approved preferences, including creation time and update/delete controls.

**Evidence to submit:** Demonstrate correction and deletion.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 9.3: Privacy and consent

**Core concept:** Personal information requires thoughtful access, minimization and security choices.

**Learning outcomes**

- Explain the purpose and boundaries of privacy and consent in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Write a data retention plan and test account data separation.

**Evidence to submit:** Submit a brief privacy model and test evidence.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 10: Product interfaces

**Weekly portfolio project:** AI operations dashboard. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 10.1: Web UI and state

**Core concept:** Frontend state shows task progress, errors and action confirmations.

**Learning outcomes**

- Explain the purpose and boundaries of web ui and state in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Create a dashboard with task submission, current status and history.

**Evidence to submit:** Provide screenshots of success and failure states.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 10.2: Authentication and RBAC

**Core concept:** Authentication identifies users; authorization governs which data and actions each may access.

**Learning outcomes**

- Explain the purpose and boundaries of authentication and rbac in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Add sign-in and restrict sensitive controls to suitable roles.

**Evidence to submit:** Show an unauthorized action being denied.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 10.3: Monitoring and observability

**Core concept:** Logs, metrics and tracing help diagnose slow or broken workflows.

**Learning outcomes**

- Explain the purpose and boundaries of monitoring and observability in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Display task duration, error count and recent execution history.

**Evidence to submit:** Submit a monitoring screenshot and incident notes.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 11: Security and deployment

**Weekly portfolio project:** Deployment-ready AI stack. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 11.1: Secrets and HTTPS

**Core concept:** TLS secures traffic; secrets belong in controlled configuration, never the browser.

**Learning outcomes**

- Explain the purpose and boundaries of secrets and https in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Deploy your test environment with HTTPS, sanitized logs and narrow API permissions.

**Evidence to submit:** Show a successful HTTPS check and a secrets scan.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 11.2: Testing and backups

**Core concept:** Automated tests reduce regressions and backups only matter if they can be restored.

**Learning outcomes**

- Explain the purpose and boundaries of testing and backups in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Add integration tests, back up PostgreSQL and verify a recovery in an isolated environment.

**Evidence to submit:** Provide a recovery log and test results.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 11.3: Release readiness

**Core concept:** A production checklist covers reliability, capacity, monitoring and incident response.

**Learning outcomes**

- Explain the purpose and boundaries of release readiness in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Prepare a deployment README, rollback procedure and operations runbook.

**Evidence to submit:** Explain your readiness decisions in a peer review.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Week 12: Capstone project

**Weekly portfolio project:** Complete AI engineering platform. Students combine the three labs, show a working demo, and provide a GitHub repository with README, tests and sanitized evidence.

### Lesson 12.1: Integrate the platform

**Core concept:** Bring together chat, routing, document search, tools, persistence and workflow automation.

**Learning outcomes**

- Explain the purpose and boundaries of integrate the platform in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Demonstrate an end-to-end business request with at least two agents.

**Evidence to submit:** Provide architecture diagram, repository and reproducible setup steps.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 12.2: Security and evaluation

**Core concept:** A convincing demo tests failure behavior, permissions, source quality and safe recovery.

**Learning outcomes**

- Explain the purpose and boundaries of security and evaluation in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Run 10 test scenarios, including one malicious request and one failed integration.

**Evidence to submit:** Submit an evaluation table and a fix log.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

### Lesson 12.3: Portfolio and presentation

**Core concept:** Explain design decisions, limits and future improvements to nontechnical stakeholders.

**Learning outcomes**

- Explain the purpose and boundaries of portfolio and presentation in the overall architecture.
- Build the specified lab independently and troubleshoot at least one failure.
- Explain what has been tested and document the result for a peer.

**Preparation:** Instructor prepares a minimal working example and a failing example. Students confirm tools and repositories are ready before the lesson.

**Teaching sequence:** Introduce a broken example for 10 minutes, explain the core idea for 20 minutes, live-code and debug for 20 minutes, facilitate a 50-minute practical implementation, conduct 15 minutes of peer review, and close with a 5-minute exit ticket.

**Guided lab:** Record a demo and present the problem, architecture, tradeoffs and outcome.

**Evidence to submit:** Submit your final repo, demo link and retrospective.

**Assessment checklist:** Code runs as described; README enables a peer to reproduce the result; tests include a normal path and an error/security case; student can explain their design. Passing threshold: 70%.

**Homework:** Commit code and evidence to GitHub. Refine any issues found during review and integrate the lab into the weekly portfolio project.

## Final capstone evaluation

Complete all 36 lessons and obtain instructor approval on all 12 weekly projects. Final review covers architecture, reproducible deployment, verified security boundaries, failure recovery, meaningful source attribution for RAG, audit logs, user permissions, and a live walkthrough. Instructor issues a completion certificate only after the eligibility checks pass.

## Instructor operations

Use the **Course Admin** tab to edit lesson text, objectives, 120-minute session agendas, homework and resources; upload MP4/WebM files (up to 50 MB each); and manage enrollment. Use the **Instructor** tab to review weekly submissions. Self-check questions can be revised per lesson. The student certificate is available to print after instructor issuance.
