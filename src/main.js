/**
 * EduAgent AI - App Controller & Entry Bootstrap
 */

import { orchestrator } from './orchestrator';
import { memory } from './memory';

// Import Agent instances
import { tutorAgent } from './agents/tutorAgent';
import { voiceAgent } from './agents/voiceAgent';
import { quizAgent } from './agents/quizAgent';
import { plannerAgent } from './agents/plannerAgent';
import { teacherAgent } from './agents/teacherAgent';
import { parentAgent } from './agents/parentAgent';
import { careerAgent } from './agents/careerAgent';
import { gamifyAgent } from './agents/gamifyAgent';
import { accessAgent } from './agents/accessAgent';

// Import Views
import { dashboardView } from './views/dashboard';
import { agentConsoleView } from './views/agentConsole';
import { docSandboxView } from './views/docSandbox';
import { peerHubView } from './views/peerHub';
import { visualizerView } from './views/visualizer';
import { ragAgent } from './rag';

// Global Active View state
let currentView = 'dashboard';

// --- SERVICE WORKER BOOTSTRAP (Offline Capability) ---
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/src/sw.js')
        .then(reg => {
          console.log('Offline learning service worker registered successfully!', reg.scope);
        })
        .catch(err => {
          console.warn('Offline service worker registration failed.', err);
        });
    });
  }
}

// --- BOOTSTRAP FUNCTION ---
function init() {
  console.log('Booting EduAgent AI platform...');

  // 1. Register Agents with Central Orchestrator
  orchestrator.registerAgent('RAG', ragAgent);
  orchestrator.registerAgent('Tutor', tutorAgent);
  orchestrator.registerAgent('Voice', voiceAgent);
  orchestrator.registerAgent('Quiz', quizAgent);
  orchestrator.registerAgent('Planner', plannerAgent);
  orchestrator.registerAgent('Teacher', teacherAgent);
  orchestrator.registerAgent('Parent', parentAgent);
  orchestrator.registerAgent('Career', careerAgent);
  orchestrator.registerAgent('Gamify', gamifyAgent);
  orchestrator.registerAgent('Access', accessAgent);

  // 2. Setup Event Listeners & Sidebar Routing
  setupNavigation();
  setupRoleSelector();
  setupAccessibility();
  setupNetworkMonitoring();

  // 3. Register Offline Support SW
  registerServiceWorker();

  // 4. Initial Render Dashboard View
  renderActiveView();
}

// --- VIEW NAVIGATION ROUTER ---
function setupNavigation() {
  const routes = {
    'btn-dashboard': { view: 'dashboard', title: 'Dashboard Summary' },
    'btn-tutor': { view: 'tutor', title: 'Interactive AI Tutor Console' },
    'btn-sandbox': { view: 'sandbox', title: 'RAG Knowledge Index Sandbox' },
    'btn-peer': { view: 'peer', title: 'Regional Peer Hub & Leaderboard' },
    'btn-visualizer': { view: 'visualizer', title: 'Agent Communication Graph' }
  };

  for (const btnId in routes) {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener('click', () => {
        // Toggle active menu states
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        btn.classList.add('active');

        // Set state
        currentView = routes[btnId].view;
        document.getElementById('current-view-title').innerText = routes[btnId].title;
        
        // Stop any active speech synthesizers when switching sections
        voiceAgent.cancelSpeaking();

        // Render
        renderActiveView();
      });
    }
  }
}

async function renderActiveView() {
  const role = memory.getProfile().role || 'student';
  
  if (currentView === 'tutor') {
    await agentConsoleView.render();
  } else if (currentView === 'sandbox') {
    await docSandboxView.render();
  } else if (currentView === 'peer') {
    await peerHubView.render();
  } else if (currentView === 'visualizer') {
    await visualizerView.render();
  } else {
    await dashboardView.render(role);
  }
}

// --- ROLE TOGGLE CONTROLLER ---
function setupRoleSelector() {
  const roleSelect = document.getElementById('role-selector');
  if (!roleSelect) return;

  // Initial Sync
  const savedRole = memory.getProfile().role || 'student';
  roleSelect.value = savedRole;

  roleSelect.addEventListener('change', (e) => {
    const nextRole = e.target.value;
    
    // Save to memory
    memory.updateProfile({ role: nextRole });
    orchestrator.log('System', `Switched active dashboard layout to: [${nextRole.toUpperCase()}]`);

    // Reload active dashboard view if that is current
    if (currentView === 'dashboard') {
      renderActiveView();
    }
  });
}

// --- ACCESSIBILITY HANDLER ---
function setupAccessibility() {
  const dyslexiaBtn = document.getElementById('toggle-dyslexia');
  const contrastBtn = document.getElementById('toggle-contrast');
  const speedSelect = document.getElementById('speech-speed');

  if (dyslexiaBtn) {
    dyslexiaBtn.addEventListener('click', () => {
      const active = accessAgent.toggleDyslexicFont();
      dyslexiaBtn.classList.toggle('active', active);
      orchestrator.log('Access Agent', `Dyslexic-friendly font theme: [${active ? 'ON' : 'OFF'}]`);
    });
  }

  if (contrastBtn) {
    contrastBtn.addEventListener('click', () => {
      const active = accessAgent.toggleHighContrast();
      contrastBtn.classList.toggle('active', active);
      orchestrator.log('Access Agent', `High Contrast theme override: [${active ? 'ON' : 'OFF'}]`);
    });
  }

  if (speedSelect) {
    // Initial sync
    const speed = speedSelect.value;
    
    speedSelect.addEventListener('change', (e) => {
      orchestrator.log('Access Agent', `Set Voice speech speed multiplier to ${e.target.value}x`);
    });
  }
}

// --- OFFLINE/ONLINE NETWORK STATUS ---
function setupNetworkMonitoring() {
  const statusBadge = document.getElementById('network-status');
  const statusText = document.getElementById('network-text');

  const updateStatus = () => {
    const online = navigator.onLine;
    if (statusBadge && statusText) {
      if (online) {
        statusBadge.className = 'network-badge online';
        statusText.innerText = 'Online';
        orchestrator.log('System', 'Internet link restored. Vector DB sync online.');
      } else {
        statusBadge.className = 'network-badge offline';
        statusText.innerText = 'Offline Mode';
        orchestrator.log('System', '⚠️ Internet disconnected! Offline cache & local RAG activated.');
      }
    }
  };

  window.addEventListener('online', updateStatus);
  window.addEventListener('offline', updateStatus);
  
  // Initial check
  updateStatus();
}

// Start application
document.addEventListener('DOMContentLoaded', init);
