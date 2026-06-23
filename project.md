# EduAgent AI - Detailed Project Description & Architecture

EduAgent AI is an advanced, offline-first multi-agent learning platform designed to revolutionize personalized education. By using specialized AI agents working together in a unified workspace, the platform tailors the study experience to the specific needs of students, teachers, and parents.

This document details the system design, agent interactions, and communication workflows powering the platform.

---

## 🗺️ Architectural Ecosystem

The application is structured around a central event bus/orchestrator pattern. Rather than operating as standalone tools, specialized agent classes collaborate by responding to orchestration triggers and broadcasting their active states to visual dashboards.

```mermaid
graph TD
    UI[User Interface / Views] <--->|Events & State| Orc[Agent Orchestrator]
    Orc <--->|Register & Dispatch| Agents[Agent Ecosystem]
    Orc -->|Broadcast log/link/activity| Visualizer[Agent Visualizer Graph]
    
    subgraph Agents [Agent Ecosystem]
        RAG[RAG Agent]
        Tutor[Tutor Agent]
        Voice[Voice Agent]
        Quiz[Quiz Agent]
        Planner[Planner Agent]
        Teacher[Teacher Agent]
        Parent[Parent Agent]
        Career[Career Agent]
        Gamify[Gamify Agent]
        Access[Access Agent]
    end
```

---

## 🤖 Specialized AI Agents Directory

Below is the functional breakdown of the 10 core agents integrated into the orchestrator:

| Agent Name | Key System File | Primary Responsibility | Technical Mechanism |
| :--- | :--- | :--- | :--- |
| **Orchestrator** | `orchestrator.js` | Coordinates workflows, registers agents, logs operations, and broadcasts real-time execution states. | Central Pub/Sub event bus pattern |
| **RAG Agent** | `rag.js` | Retrieves relevant textbooks and custom notes matching user inputs. | Local TF-IDF keyword overlap tokenization |
| **AI Tutor Agent** | `tutorAgent.js` | Generates simple explanations, bullet points, and core definitions for the user. | Local rule-based dictionary parsing |
| **Memory Agent** | `memory.js` / `sw.js` | Persists user profile choices, completed interactions, and uploaded notes. | Browser LocalStorage & IndexedDB API |
| **Voice Agent** | `voiceAgent.js` | Converts written tutor explanations into high-quality speech playbacks. | Web Speech Synthesis API |
| **Quiz Agent** | `quizAgent.js` | Evaluates and challenges user understanding by building multiple-choice exams. | Procedural question templates |
| **Planner Agent** | `plannerAgent.js` | Tracks assignments and adds targeted study events into the calendar. | Chronological index and calendar sync |
| **Teacher Agent** | `teacherAgent.js` | Compiles academic curricula, homework rubrics, and educational guides. | Structured template generation |
| **Parent Agent** | `parentAgent.js` | Formulates brief progress summaries highlighting study outcomes and streaks. | Dynamic user stats compiler |
| **Career Agent** | `careerAgent.js` | Highlights academic potential and maps out paths for career direction. | Competency matching algorithms |
| **Gamify Agent** | `gamifyAgent.js` | Increases user engagement by allocating XP and tracking streaks. | Streak metrics calculation engine |
| **Access Agent** | `accessAgent.js` | Controls interface themes, text sizing, and high contrast styling. | DOM class list styling hooks |

---

## 🔄 Sequence Workflows

### 1. Student Explanation Workflow (Detailed Sequence)
When a student triggers a search or study query in the dashboard console:

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Orc as Agent Orchestrator
    participant RAG as RAG Agent
    participant Tutor as AI Tutor Agent
    participant Mem as Memory Agent
    participant Voice as Voice Agent
    participant Gamify as Gamify Agent

    Student->>Orc: Enter Query ("Photosynthesis")
    Note over Orc: Broadcast workflow-start event
    Orc->>RAG: Request Context Passages
    RAG-->>Orc: Return Context Data (Formula: 6CO2...)
    Orc->>Tutor: Request Explanation (Prompt + Context)
    Tutor-->>Orc: Return Generated Text & Summary
    Orc->>Mem: Save Interaction to Logs
    Note over Mem: Commit to IndexedDB
    opt Voice Enabled
        Orc->>Voice: Speak Explanation Text
        Voice-->>Student: Audio Playback
    end
    Orc->>Gamify: Award XP for topic exploration
    Gamify-->>Student: Update Streak & Progress Bar (25 XP)
    Orc-->>Student: Render Response card & log graph
```

---

### 2. Teacher Lesson Plan Workflow
When a teacher creates curricular resources:

```mermaid
sequenceDiagram
    autonumber
    actor Teacher
    participant Orc as Agent Orchestrator
    participant RAG as RAG Agent
    participant Teach as Teacher Agent
    participant Plan as Planner Agent

    Teacher->>Orc: Trigger Generate Lesson Plan ("Newton's Laws")
    Orc->>RAG: Retrieve textbook facts
    RAG-->>Orc: Newton's Laws contexts
    Orc->>Teach: Generate Lesson Outline, Rubric, and Homework
    Teach-->>Orc: Lesson package
    Orc->>Plan: Schedule targets on calendar
    Plan-->>Teacher: Populate calendar views with timelines
```

---

### 3. Visualizer Event Routing (Event Bus)
The Agent Visualizer renders a real-time reactive graph by listening to events broadcast from the orchestrator. For example, during a workflow, the orchestrator triggers:
- `agent-active`: Emphasizes the currently active node with a pulsing glow.
- `agent-link`: Creates a temporary glowing link arrow between two nodes (e.g., `RAG` -> `Tutor`) representing current data flow.

```mermaid
flowchart LR
    A[Orchestrator] -->|agent-active: RAG| V[Visualizer UI]
    A -->|agent-link: RAG -> Tutor| V
    A -->|agent-active: Tutor| V
    A -->|agent-link: Tutor -> Memory| V
    
    subgraph Visualizer Canvas
        V --> Node1((RAG Node))
        V --> Link((Flow Link))
        V --> Node2((Tutor Node))
    end
```

---

## 💾 Storage & Offline Capability
To achieve an offline-first learning platform, the systems interact with local storage layers:
1.  **Service Worker Cache**: Caches all critical bundle files (`index.html`, `main.js`, `style.css`, `views/*.js`) to allow full boot capability during network outages.
2.  **IndexedDB Interface**: Manages rich, queryable learning databases for user files, chat logs, and long-term memory objects.
3.  **LocalStorage Memory**: Maintains quick profile metadata, user interface selections, active contrast configuration overrides, and speed values.
