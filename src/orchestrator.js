/**
 * EduAgent AI - Agent Orchestrator & System Bus
 */

class AgentOrchestrator {
  constructor() {
    this.agents = {};
    this.listeners = [];
    this.logs = [];
  }

  // Register a specialized agent
  registerAgent(name, agentInstance) {
    this.agents[name] = agentInstance;
    this.log('System', `Registered Agent: [${name}]`);
  }

  // Subscribe to system bus events (used by Visualizer UI)
  subscribe(callback) {
    this.listeners.push(callback);
  }

  // Broadcast an event to all subscribers
  broadcast(event) {
    this.listeners.forEach(cb => cb(event));
  }

  // Log system messages
  log(source, message) {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = { timestamp, source, message };
    this.logs.push(logEntry);
    this.broadcast({ type: 'log', data: logEntry });
    console.log(`[${timestamp}] [${source}] ${message}`);
  }

  // Trigger agent-to-agent communication workflow
  async executeWorkflow(prompt, context = {}) {
    this.log('Orchestrator', `Initiating multi-agent collaboration for: "${prompt}"`);
    this.broadcast({ type: 'workflow-start', details: { prompt, context } });

    // Step 1: Query Knowledge RAG Agent
    this.log('Orchestrator', 'Routing query to [RAG Agent] to retrieve relevant learning passages...');
    this.broadcast({ type: 'agent-active', active: 'RAG', target: 'Orchestrator' });
    await this.sleep(800);
    
    const ragResults = await this.agents['RAG'].retrieve(prompt);
    this.log('RAG Agent', `Retrieved ${ragResults.length} passages. Injecting context into Tutor prompt.`);
    this.broadcast({ type: 'agent-link', source: 'RAG', target: 'Tutor' });

    // Step 2: Route to AI Tutor Agent
    this.log('Orchestrator', 'Activating [AI Tutor Agent] for explanation generation...');
    this.broadcast({ type: 'agent-active', active: 'Tutor', target: 'RAG' });
    await this.sleep(1000);
    
    const tutorResponse = await this.agents['Tutor'].explain(prompt, ragResults, context);
    this.log('AI Tutor Agent', `Explanation generated in [${context.language || 'English'}] for level [${context.level || 'Grade 8'}].`);

    // Step 3: Trigger Memory Agent to store conversation context
    this.log('Orchestrator', 'Updating Student [Memory Agent] with recent learning profile update...');
    this.broadcast({ type: 'agent-active', active: 'Memory', target: 'Tutor' });
    this.broadcast({ type: 'agent-link', source: 'Tutor', target: 'Memory' });
    await this.sleep(600);
    await this.agents['Memory'].saveInteraction(prompt, tutorResponse.summary);
    this.log('Memory Agent', 'Committed topic to Long-Term Memory (IndexedDB).');

    // Step 4: Dispatch Voice Agent if Voice Learning Mode is selected
    if (context.voiceEnabled) {
      this.log('Orchestrator', 'Triggering [Voice Learning Agent] for Text-to-Speech synthesis...');
      this.broadcast({ type: 'agent-active', active: 'Voice', target: 'Tutor' });
      this.broadcast({ type: 'agent-link', source: 'Tutor', target: 'Voice' });
      await this.agents['Voice'].speak(tutorResponse.text);
      this.log('Voice Agent', 'Vocalization playback completed.');
    }

    // Step 5: Reward student via Gamify Agent
    this.log('Orchestrator', 'Requesting [Gamify Agent] to review session progress and award XP...');
    this.broadcast({ type: 'agent-active', active: 'Gamify', target: 'Orchestrator' });
    this.broadcast({ type: 'agent-link', source: 'Orchestrator', target: 'Gamify' });
    await this.sleep(500);
    const reward = await this.agents['Gamify'].awardXP(25, 'Topic exploration');
    this.log('Gamify Agent', `Awarded ${reward.xp} XP. Current total: ${reward.totalXP} XP. Streak: ${reward.streak} days.`);

    this.broadcast({ type: 'workflow-end', details: { response: tutorResponse, reward } });
    return { tutorResponse, reward };
  }

  // Trigger Teacher workflow
  async generateLessonPlan(topic, context = {}) {
    this.log('Orchestrator', `Initiating Teacher Assistant workflow for topic: "${topic}"`);
    this.broadcast({ type: 'workflow-start', details: { topic, context } });

    // Step 1: Query RAG for factual content
    this.broadcast({ type: 'agent-active', active: 'RAG', target: 'Orchestrator' });
    await this.sleep(600);
    const ragResults = await this.agents['RAG'].retrieve(topic);

    // Step 2: Activate Teacher Agent
    this.broadcast({ type: 'agent-active', active: 'Teacher', target: 'RAG' });
    this.broadcast({ type: 'agent-link', source: 'RAG', target: 'Teacher' });
    await this.sleep(1200);
    const lessonData = await this.agents['Teacher'].generate(topic, ragResults, context);
    this.log('Teacher Agent', 'Generated lesson plan, study assignment, and grading rubric.');

    // Step 3: Sync to Study Planner Agent
    this.broadcast({ type: 'agent-active', active: 'Planner', target: 'Teacher' });
    this.broadcast({ type: 'agent-link', source: 'Teacher', target: 'Planner' });
    await this.sleep(600);
    await this.agents['Planner'].scheduleLesson(topic, context.date || new Date().toISOString().split('T')[0]);
    this.log('Planner Agent', 'Synced lesson plan targets to active calendar schedules.');

    this.broadcast({ type: 'workflow-end', details: { lessonData } });
    return lessonData;
  }

  // Trigger Quiz workflow
  async generateQuiz(subject, level) {
    this.log('Orchestrator', `Requesting [Quiz Agent] to generate a custom practice test for ${subject} (${level})...`);
    this.broadcast({ type: 'agent-active', active: 'Quiz', target: 'Orchestrator' });
    await this.sleep(1000);
    
    // Retrieve facts from RAG
    const ragResults = await this.agents['RAG'].retrieve(subject);
    const quiz = await this.agents['Quiz'].create(subject, level, ragResults);
    this.log('Quiz Agent', `Custom test loaded: ${quiz.questions.length} MCQs generated.`);
    
    this.broadcast({ type: 'workflow-end', details: { quiz } });
    return quiz;
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const orchestrator = new AgentOrchestrator();
