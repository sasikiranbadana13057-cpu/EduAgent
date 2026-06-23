/**
 * EduAgent AI - Multi-Agent Orchestrator Visualizer View
 */

import { orchestrator } from '../orchestrator';

export class VisualizerView {
  constructor() {
    this.containerId = 'view-viewport';
    this.nodes = {
      'Orchestrator': { cx: 200, cy: 200, color: 'var(--primary)', label: 'Orchestrator', desc: 'Coordinates Agent System Bus' },
      'Tutor': { cx: 330, cy: 200, color: '#ff007f', label: 'Tutor Agent', desc: 'Generates Adaptive Curriculum' },
      'Voice': { cx: 305, cy: 276, color: '#00f0ff', label: 'Voice Agent', desc: 'Audio TTS / STT Speech' },
      'Quiz': { cx: 240, cy: 323, color: '#ffaa00', label: 'Quiz Agent', desc: 'Auto MCQ Test Generator' },
      'Planner': { cx: 160, cy: 323, color: '#00ffaa', label: 'Planner Agent', desc: 'Calendar Schedules Tracker' },
      'Teacher': { cx: 95, cy: 276, color: '#e040fb', label: 'Teacher Asst', desc: 'Generates Lesson Material' },
      'Parent': { cx: 70, cy: 200, color: '#ffeb3b', label: 'Parent Insight', desc: 'Tracks Progress Metrics' },
      'Career': { cx: 95, cy: 124, color: '#ff5722', label: 'Career Agent', desc: 'Maps Skills and Resources' },
      'Gamify': { cx: 160, cy: 77, color: '#4caf50', label: 'Gamify Agent', desc: 'Awards XP and Badges' },
      'Memory': { cx: 240, cy: 77, color: '#2196f3', label: 'Memory Agent', desc: 'Stores Long-Term Context' },
      'RAG': { cx: 305, cy: 124, color: '#9c27b0', label: 'RAG Retriever', desc: 'Factual Semantic Search' }
    };
  }

  async render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="visualizer-container">
        <!-- SVG Node Link Network -->
        <div class="canvas-card card-glass">
          <div style="position:absolute; top:15px; left:20px;">
            <h2 style="font-size:16px; margin:0;"><i class="fa-solid fa-diagram-project text-cyan"></i> Orchestration Graph</h2>
            <span style="font-size:11px; color:var(--text-secondary);">Watch agents negotiate and share messages in real-time.</span>
          </div>

          <svg viewBox="0 0 400 400" class="visualizer-svg" id="visualizer-svg-canvas">
            <!-- Node Connecting Lines -->
            <g id="svg-links-group"></g>
            
            <!-- Nodes -->
            <g id="svg-nodes-group"></g>
          </svg>

          <!-- Floating Node Info Tooltip -->
          <div id="visualizer-tooltip" style="position:absolute; bottom:15px; background:rgba(0,0,0,0.85); border:1px solid var(--border-glass); border-radius:6px; padding:8px 12px; font-size:11px; color:var(--text-primary); pointer-events:none; display:none; max-width:240px; box-shadow:var(--shadow-card);"></div>
        </div>

        <!-- Real-Time Log Terminal -->
        <div class="log-card card-glass">
          <h2><i class="fa-solid fa-terminal text-success"></i> Orchestration Console Logs</h2>
          <p style="font-size:11px; color:var(--text-secondary); margin-bottom:12px;">Trace logs dispatched to the system event bus.</p>
          
          <div class="log-stream" id="visualizer-log-stream">
            <!-- Logs injected here -->
          </div>
        </div>
      </div>
    `;

    this.drawGraph();
    this.syncLogs();

    // Subscribe to Orchestrator event bus
    orchestrator.subscribe((event) => {
      this.handleOrchestratorEvent(event);
    });
  }

  drawGraph() {
    const nodesGroup = document.getElementById('svg-nodes-group');
    const linksGroup = document.getElementById('svg-links-group');
    const tooltip = document.getElementById('visualizer-tooltip');
    if (!nodesGroup || !linksGroup) return;

    // Draw static connection links from Orchestrator to all others
    let linkHTML = '';
    const oNode = this.nodes['Orchestrator'];
    for (const key in this.nodes) {
      if (key !== 'Orchestrator') {
        const node = this.nodes[key];
        linkHTML += `<line x1="${oNode.cx}" y1="${oNode.cy}" x2="${node.cx}" y2="${node.cy}" stroke="rgba(255,255,255,0.06)" stroke-width="1" id="link-${key}-Orchestrator" class="agent-link-line"/>`;
      }
    }
    linksGroup.innerHTML = linkHTML;

    // Draw node circles
    let nodesHTML = '';
    for (const name in this.nodes) {
      const node = this.nodes[name];
      const radius = name === 'Orchestrator' ? 18 : 12;
      
      nodesHTML += `
        <g class="agent-node-svg" id="node-group-${name}" data-name="${name}">
          <!-- Glow circle for active states -->
          <circle cx="${node.cx}" cy="${node.cy}" r="${radius + 4}" fill="none" stroke="transparent" stroke-width="3" id="glow-${name}"/>
          <!-- Main Circle -->
          <circle cx="${node.cx}" cy="${node.cy}" r="${radius}" fill="rgba(10,9,21,0.9)" stroke="${node.color}" stroke-width="2.5" id="circle-${name}"/>
          <!-- Center dot -->
          <circle cx="${node.cx}" cy="${node.cy}" r="3" fill="${node.color}"/>
          <!-- Short Label -->
          <text x="${node.cx}" y="${node.cy + (radius + 12)}" fill="var(--text-secondary)" font-size="7" font-weight="700" text-anchor="middle" font-family="var(--font-heading)">${name.toUpperCase()}</text>
        </g>
      `;
    }
    nodesGroup.innerHTML = nodesHTML;

    // Attach hover tooltip listeners
    nodesGroup.querySelectorAll('.agent-node-svg').forEach(group => {
      group.addEventListener('mouseenter', (e) => {
        const name = group.dataset.name;
        const node = this.nodes[name];
        tooltip.innerHTML = `<strong>${node.label}</strong><br><span style="color:var(--text-secondary);">${node.desc}</span>`;
        tooltip.style.display = 'block';
      });

      group.addEventListener('mouseleave', () => {
        tooltip.style.display = 'none';
      });
    });
  }

  syncLogs() {
    const logStream = document.getElementById('visualizer-log-stream');
    if (!logStream) return;

    logStream.innerHTML = '';
    orchestrator.logs.forEach(log => {
      this.appendLogLine(log);
    });
    logStream.scrollTop = logStream.scrollHeight;
  }

  appendLogLine(log) {
    const logStream = document.getElementById('visualizer-log-stream');
    if (!logStream) return;

    const div = document.createElement('div');
    div.className = 'log-line';
    div.innerHTML = `<span class="log-time">[${log.timestamp}]</span> <span class="log-tag">[${log.source}]</span> ${log.message}`;
    logStream.appendChild(div);
    logStream.scrollTop = logStream.scrollHeight;
  }

  handleOrchestratorEvent(event) {
    if (event.type === 'log') {
      this.appendLogLine(event.data);
    } else if (event.type === 'agent-active') {
      this.pulseNode(event.active);
    } else if (event.type === 'agent-link') {
      this.drawActiveLink(event.source, event.target);
    } else if (event.type === 'workflow-start') {
      this.clearActiveStates();
    }
  }

  pulseNode(name) {
    const glow = document.getElementById(`glow-${name}`);
    const circle = document.getElementById(`circle-${name}`);
    const node = this.nodes[name];
    if (!glow || !circle || !node) return;

    // Clear previous pulses
    glow.setAttribute('stroke', 'transparent');
    glow.classList.remove('pulse-glow-animate');

    // Trigger reflow to restart animation
    void glow.offsetWidth;

    // Apply active colors
    glow.setAttribute('stroke', node.color);
    
    // Add pulsing CSS animation class
    glow.style.animation = 'nodePulse 1s infinite alternate';
    circle.style.fill = 'rgba(255,255,255,0.08)';

    // Remove active styles after 1.5s
    setTimeout(() => {
      glow.style.animation = '';
      glow.setAttribute('stroke', 'transparent');
      circle.style.fill = 'rgba(10,9,21,0.9)';
    }, 1500);
  }

  drawActiveLink(source, target) {
    const svg = document.getElementById('visualizer-svg-canvas');
    if (!svg) return;

    const sNode = this.nodes[source];
    const tNode = this.nodes[target];
    if (!sNode || !tNode) return;

    // Generate dynamic flying particle path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${sNode.cx} ${sNode.cy} Q ${(sNode.cx + tNode.cx)/2} ${(sNode.cy + tNode.cy)/2 - 20} ${tNode.cx} ${tNode.cy}`);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', sNode.color);
    path.setAttribute('stroke-width', '2.5');
    path.setAttribute('stroke-dasharray', '8 4');
    path.setAttribute('filter', 'drop-shadow(0 0 5px ' + sNode.color + ')');
    
    // Add dynamic offset animation
    path.style.animation = 'dash 1.5s linear infinite';

    const linksGroup = document.getElementById('svg-links-group');
    if (linksGroup) {
      linksGroup.appendChild(path);
      // Remove after animation cycle finishes
      setTimeout(() => path.remove(), 2500);
    }
  }

  clearActiveStates() {
    for (const name in this.nodes) {
      const glow = document.getElementById(`glow-${name}`);
      const circle = document.getElementById(`circle-${name}`);
      if (glow) {
        glow.style.animation = '';
        glow.setAttribute('stroke', 'transparent');
      }
      if (circle) {
        circle.style.fill = 'rgba(10,9,21,0.9)';
      }
    }
  }
}

// Global CSS Animations injection for visualizer components
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes nodePulse {
      0% { r: 16px; opacity: 1; }
      100% { r: 28px; opacity: 0; }
    }
    @keyframes dash {
      to { stroke-dashoffset: -20; }
    }
  `;
  document.head.appendChild(style);
}

export const visualizerView = new VisualizerView();
export default visualizerView;
