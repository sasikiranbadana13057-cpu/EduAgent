/**
 * EduAgent AI - Agent Console View Module
 */

import { orchestrator } from '../orchestrator';
import { memory } from '../memory';

export class AgentConsoleView {
  constructor() {
    this.containerId = 'view-viewport';
    this.activeQuiz = null;
    this.quizAnswers = {};
    this.currentTopic = 'Photosynthesis'; // Default tracking
  }

  async render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const profile = memory.getProfile();

    container.innerHTML = `
      <div class="console-container">
        <!-- Interactive Chat Section -->
        <div class="chat-section card-glass">
          <div class="chat-messages" id="console-messages">
            <div class="message agent">
              <span class="message-header">AI Tutor Agent</span>
              <p>Hello! I am your AI Tutor Agent. Select your age bracket, language, and subject on the right to start learning. You can also type or use your voice to ask me any question!</p>
            </div>
          </div>

          <!-- Input Controls -->
          <div class="chat-input-bar">
            <button class="voice-toggle-btn" id="btn-voice-stt" title="Speech-to-Text Input">
              <i class="fa-solid fa-microphone"></i>
            </button>
            <input type="text" id="chat-input-box" class="chat-input" placeholder="Type your learning question here...">
            <button class="btn-send" id="btn-chat-send">
              <span>Ask Agent</span>
              <i class="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>

        <!-- Control Console Panel -->
        <div class="control-panel card-glass">
          <div class="panel-title">Tutor Configuration</div>

          <!-- Difficulty/Age Bracket -->
          <div class="option-group">
            <label class="option-label">Knowledge Level</label>
            <select id="tutor-level-select" class="option-select">
              <option value="Elementary" ${profile.level === 'Elementary' ? 'selected' : ''}>Elementary School (Ages 6-10)</option>
              <option value="Middle School" ${profile.level === 'Middle School' ? 'selected' : ''}>Middle School (Ages 11-14)</option>
              <option value="High School" ${profile.level === 'High School' ? 'selected' : ''}>High School (Ages 15-18)</option>
              <option value="College" ${profile.level === 'College' ? 'selected' : ''}>College Level (Higher Ed)</option>
            </select>
          </div>

          <!-- Preferred Language -->
          <div class="option-group">
            <label class="option-label">Language Mode</label>
            <select id="tutor-lang-select" class="option-select">
              <option value="English" ${profile.language === 'English' ? 'selected' : ''}>English</option>
              <option value="Telugu" ${profile.language === 'Telugu' ? 'selected' : ''}>తెలుగు (Telugu)</option>
              <option value="Hindi" ${profile.language === 'Hindi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
            </select>
          </div>

          <!-- Voice Reading -->
          <div style="display:flex; justify-content:space-between; align-items:center; border-top: 1px solid var(--border-glass); padding-top:10px;">
            <span class="option-label">Listen Mode (Audio Speak)</span>
            <input type="checkbox" id="chk-tutor-voice" checked style="width:18px; height:18px; cursor:pointer;">
          </div>

          <div class="panel-title" style="margin-top: 10px;">Topic Shortcuts</div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button class="btn-primary shortcut-btn" data-topic="Photosynthesis" style="font-size:12px; padding:10px;">🌳 Photosynthesis (Science)</button>
            <button class="btn-primary shortcut-btn" data-topic="Newton's Laws of Motion" style="font-size:12px; padding:10px;">🏎️ Newton's Laws (Physics)</button>
            <button class="btn-primary shortcut-btn" data-topic="The Roman Empire" style="font-size:12px; padding:10px;">🏛️ The Roman Empire (History)</button>
            <button class="btn-primary shortcut-btn" data-topic="Linear Equations" style="font-size:12px; padding:10px;">📈 Linear Equations (Math)</button>
          </div>

          <div class="panel-title" style="margin-top: 10px;">Agent Quick Triggers</div>
          <button id="btn-tutor-quiz" class="btn-primary" style="background:linear-gradient(to right, #ffaa00, #ff5e00); font-size:12px;">
            <i class="fa-solid fa-circle-question"></i> Generate Practice Quiz
          </button>
          <button id="btn-tutor-career" class="btn-primary" style="background:linear-gradient(to right, #8a2be2, #ff007f); font-size:12px; margin-top:8px;">
            <i class="fa-solid fa-route"></i> Career Guidance Advice
          </button>
        </div>
      </div>
    `;

    this.attachListeners(container);
  }

  attachListeners(container) {
    const chatInput = container.querySelector('#chat-input-box');
    const sendBtn = container.querySelector('#btn-chat-send');
    const voiceBtn = container.querySelector('#btn-voice-stt');
    
    const levelSelect = container.querySelector('#tutor-level-select');
    const langSelect = container.querySelector('#tutor-lang-select');
    const chkVoice = container.querySelector('#chk-tutor-voice');
    
    const quizBtn = container.querySelector('#btn-tutor-quiz');
    const careerBtn = container.querySelector('#btn-tutor-career');
    const shortcuts = container.querySelectorAll('.shortcut-btn');

    const msgContainer = container.querySelector('#console-messages');

    // Trigger workflow
    const runOrchestratorPrompt = async (text) => {
      if (!text) return;
      this.currentTopic = text;

      // Add user message
      this.appendMessage('user', 'You', text);
      chatInput.value = '';

      // Scroll to bottom
      msgContainer.scrollTop = msgContainer.scrollHeight;

      // Active state selectors
      const level = levelSelect.value;
      const lang = langSelect.value;
      const voiceEnabled = chkVoice.checked;

      // Call orchestrator
      const responseNode = this.appendMessage('agent', 'AI Tutor Agent', `<div class="spinner" style="width:20px; height:20px; border-width:2px; margin-bottom:0;"></div> Orchestrating agents...`);
      
      try {
        const { tutorResponse } = await orchestrator.executeWorkflow(text, {
          level,
          language: lang,
          voiceEnabled,
          speed: document.getElementById('speech-speed') ? document.getElementById('speech-speed').value : 1.0
        });

        // Set content
        responseNode.innerHTML = `
          <span class="message-header">${tutorResponse.title}</span>
          <p>${tutorResponse.text.replace(/\n/g, '<br>')}</p>
          <div style="margin-top:12px; padding:10px; background:rgba(255,255,255,0.03); border-radius:6px; border:1px solid var(--border-glass)">
            <strong style="font-size:12px; color:var(--secondary); text-transform:uppercase;">Core Study Takeaways</strong>
            <ul style="margin-left:20px; font-size:13px; margin-top:6px; line-height:1.4;">
              ${tutorResponse.summary}
            </ul>
          </div>
        `;

        // Sync header stats in case of leveling up
        this.syncHeaderUI();
      } catch (err) {
        responseNode.innerHTML = `<span class="message-header" style="color:var(--color-danger)">Orchestration Error</span><p>Failed to compile agent outputs. Try again.</p>`;
        console.error(err);
      } finally {
        msgContainer.scrollTop = msgContainer.scrollHeight;
      }
    };

    // Text Send
    sendBtn.addEventListener('click', () => runOrchestratorPrompt(chatInput.value.trim()));
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runOrchestratorPrompt(chatInput.value.trim());
    });

    // Voice Input Integration
    let isRecording = false;
    voiceBtn.addEventListener('click', () => {
      const voiceAgent = orchestrator.agents['Voice'];
      if (!voiceAgent) return;

      if (!isRecording) {
        voiceAgent.startListening(
          (result) => {
            chatInput.value = result;
          },
          (err) => {
            console.error('STT error', err);
            voiceBtn.classList.remove('recording');
            isRecording = false;
          },
          () => {
            voiceBtn.classList.add('recording');
            isRecording = true;
          },
          () => {
            voiceBtn.classList.remove('recording');
            isRecording = false;
          }
        );
      } else {
        voiceAgent.stopListening();
        voiceBtn.classList.remove('recording');
        isRecording = false;
      }
    });

    // Shortcut Buttons
    shortcuts.forEach(btn => {
      btn.addEventListener('click', () => {
        runOrchestratorPrompt(btn.dataset.topic);
      });
    });

    // Quiz Generation Trigger
    quizBtn.addEventListener('click', async () => {
      this.appendMessage('user', 'You', `Create a practice quiz on "${this.currentTopic}"`);
      const responseNode = this.appendMessage('agent', 'Quiz Generator Agent', `<div class="spinner" style="width:20px; height:20px; border-width:2px; margin-bottom:0;"></div> Assembling questions...`);
      msgContainer.scrollTop = msgContainer.scrollHeight;

      try {
        const quiz = await orchestrator.generateQuiz(this.currentTopic, levelSelect.value);
        this.activeQuiz = quiz;
        this.quizAnswers = {};

        // Render interactive Quiz card
        responseNode.innerHTML = `
          <span class="message-header">Practice Test: ${quiz.subject} (${quiz.level})</span>
          <p style="margin-bottom:12px;">Answer the questions below to test your topic comprehension:</p>
          <div class="quiz-questions-wrapper" style="display:flex; flex-direction:column; gap:16px;">
            ${quiz.questions.map((q, idx) => `
              <div class="quiz-question-block" style="background:rgba(0,0,0,0.15); padding:12px; border-radius:8px; border:1px solid var(--border-glass);">
                <strong style="font-size:13px; color:var(--text-primary);">Q${idx+1}: ${q.question}</strong>
                <div style="display:flex; flex-direction:column; gap:6px; margin-top:8px;">
                  ${q.options.map((opt, optIdx) => `
                    <label style="display:flex; align-items:center; gap:8px; font-size:12px; color:var(--text-secondary); cursor:pointer;">
                      <input type="radio" name="q-${idx}" value="${optIdx}" class="quiz-radio" data-qidx="${idx}">
                      <span>${opt}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `).join('')}
            <button class="btn-primary" id="btn-submit-quiz" style="margin-top:10px;">Submit Practice Test</button>
          </div>
        `;

        // Attach quiz radio listener
        responseNode.querySelectorAll('.quiz-radio').forEach(r => {
          r.addEventListener('change', (e) => {
            this.quizAnswers[e.target.dataset.qidx] = parseInt(e.target.value);
          });
        });

        // Submit Quiz listener
        responseNode.querySelector('#btn-submit-quiz').addEventListener('click', async () => {
          let score = 0;
          const questionsCount = quiz.questions.length;

          // Compute grades
          const gradingHTML = quiz.questions.map((q, idx) => {
            const userAnswer = this.quizAnswers[idx];
            const isCorrect = userAnswer === q.correct;
            if (isCorrect) score++;

            return `
              <div style="margin-top:8px; padding:10px; background:${isCorrect ? 'rgba(0,255,170,0.05)' : 'rgba(255,59,48,0.05)'}; border-radius:6px; border:1px solid ${isCorrect ? 'var(--color-success)' : 'var(--color-danger)'}; font-size:12px;">
                <strong>Question ${idx+1}: ${isCorrect ? '✅ Correct' : '❌ Incorrect'}</strong>
                <p style="color:var(--text-secondary); margin-top:4px;">Your Answer: ${userAnswer !== undefined ? q.options[userAnswer] : 'None'} | Correct: ${q.options[q.correct]}</p>
                <p style="color:var(--text-muted); margin-top:4px; font-style:italic;">Explain: ${q.explanation}</p>
              </div>
            `;
          }).join('');

          const percent = Math.round((score / questionsCount) * 100);
          
          // Claim gamify reward
          const gamify = orchestrator.agents['Gamify'];
          let xpAwardMsg = '';
          if (gamify) {
            const reward = await gamify.recordQuizScore(percent);
            xpAwardMsg = `<p style="color:var(--color-success); font-weight:700; font-size:14px; margin-top:6px;">${reward.notification}</p>`;
            this.syncHeaderUI();
          }

          // Output report
          responseNode.innerHTML = `
            <span class="message-header">Practice Quiz Results</span>
            <div style="font-size:22px; font-weight:800; font-family:var(--font-heading); margin-bottom:8px;">Score: ${score}/${questionsCount} (${percent}%)</div>
            ${xpAwardMsg}
            <div style="margin-top:12px; display:flex; flex-direction:column; gap:10px;">
              ${gradingHTML}
            </div>
          `;
          msgContainer.scrollTop = msgContainer.scrollHeight;
        });

      } catch (err) {
        responseNode.innerHTML = `<span class="message-header" style="color:var(--color-danger)">Quiz Generation Failed</span><p>Quiz agent failed to parse topic structure.</p>`;
        console.error(err);
      }
    });

    // Career Advice Trigger
    careerBtn.addEventListener('click', async () => {
      this.appendMessage('user', 'You', `Recommend a learning career path based on my profile`);
      const responseNode = this.appendMessage('agent', 'Career Guidance Agent', `<div class="spinner" style="width:20px; height:20px; border-width:2px; margin-bottom:0;"></div> Mapping skills path...`);
      msgContainer.scrollTop = msgContainer.scrollHeight;

      try {
        const profile = memory.getProfile();
        const careerAgent = orchestrator.agents['Career'];
        const data = await careerAgent.recommend(profile.strengths, levelSelect.value);

        const recHTML = data.recommendations.map(rec => `
          <div style="background:rgba(255,255,255,0.02); border:1px solid var(--border-glass); border-radius:10px; padding:14px; margin-top:10px;">
            <strong style="color:var(--secondary); font-size:14px;">🎓 ${rec.title}</strong>
            <p style="font-size:12px; color:var(--text-secondary); margin-top:6px; line-height:1.4;">${rec.description}</p>
            <div style="margin-top:8px;">
              <strong style="font-size:10px; color:var(--text-muted); text-transform:uppercase;">Required Skills:</strong>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                ${rec.skills.map(s => `<span style="font-size:10px; background:rgba(138,43,226,0.15); border:1px solid var(--primary); padding:3px 8px; border-radius:20px; color:var(--text-primary);">${s}</span>`).join('')}
              </div>
            </div>
          </div>
        `).join('');

        responseNode.innerHTML = `
          <span class="message-header">Personalized Career Alignment</span>
          <p>Analyzing matching routes for strengths [${profile.strengths.join(', ')}] at ${data.educationLevel} bracket:</p>
          ${recHTML}
        `;
      } catch (err) {
        responseNode.innerHTML = `<span class="message-header" style="color:var(--color-danger)">Career Mapping Failed</span><p>Unable to retrieve path suggestions.</p>`;
        console.error(err);
      } finally {
        msgContainer.scrollTop = msgContainer.scrollHeight;
      }
    });

    // Auto-load welcome topic
    setTimeout(() => runOrchestratorPrompt(this.currentTopic), 500);
  }

  appendMessage(sender, headerText, htmlContent) {
    const msgContainer = document.getElementById('console-messages');
    if (!msgContainer) return;

    const div = document.createElement('div');
    div.className = `message ${sender}`;
    div.innerHTML = `
      <span class="message-header">${headerText}</span>
      <p>${htmlContent}</p>
    `;
    msgContainer.appendChild(div);
    msgContainer.scrollTop = msgContainer.scrollHeight;
    return div;
  }

  syncHeaderUI() {
    const profile = memory.getProfile();
    const headerXP = document.getElementById('header-xp');
    const headerXPBar = document.getElementById('header-xp-bar');
    const headerStreak = document.getElementById('header-streak');
    
    if (headerXP) headerXP.innerText = profile.xp.toLocaleString();
    if (headerStreak) headerStreak.innerText = `${profile.streak} Days`;
    if (headerXPBar) {
      const progress = (profile.xp % 1000) / 10;
      headerXPBar.style.width = `${progress}%`;
    }
  }
}

export const agentConsoleView = new AgentConsoleView();
export default agentConsoleView;
