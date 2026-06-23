/**
 * EduAgent AI - Dashboard View Module
 */

import { memory } from '../memory';
import { parentAgent } from '../agents/parentAgent';
import { orchestrator } from '../orchestrator';

export class DashboardView {
  constructor() {
    this.containerId = 'view-viewport';
  }

  async render(role = 'student') {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    if (role === 'teacher') {
      await this.renderTeacherDashboard(container);
    } else if (role === 'parent') {
      await this.renderParentDashboard(container);
    } else {
      await this.renderStudentDashboard(container);
    }
  }

  // --- STUDENT DASHBOARD VIEW ---
  async renderStudentDashboard(container) {
    const profile = memory.getProfile();
    const planner = memory.getPlanner();
    
    const completedCount = planner.filter(p => p.status === 'complete').length;
    const pendingCount = planner.filter(p => p.status === 'pending').length;

    container.innerHTML = `
      <!-- Metric Cards Grid -->
      <div class="dashboard-grid">
        <div class="metric-card card-glass">
          <div class="metric-icon blue"><i class="fa-solid fa-graduation-cap"></i></div>
          <div class="metric-details">
            <h3>Completed Topics</h3>
            <div class="metric-value">${completedCount}</div>
          </div>
        </div>
        <div class="metric-card card-glass">
          <div class="metric-icon purple"><i class="fa-solid fa-hourglass-half"></i></div>
          <div class="metric-details">
            <h3>Pending Tasks</h3>
            <div class="metric-value">${pendingCount}</div>
          </div>
        </div>
        <div class="metric-card card-glass">
          <div class="metric-icon green"><i class="fa-solid fa-award"></i></div>
          <div class="metric-details">
            <h3>Total XP</h3>
            <div class="metric-value">${profile.xp} <span class="xp-label">pts</span></div>
          </div>
        </div>
        <div class="metric-card card-glass">
          <div class="metric-icon amber"><i class="fa-solid fa-fire"></i></div>
          <div class="metric-details">
            <h3>Study Streak</h3>
            <div class="metric-value">${profile.streak} Days</div>
          </div>
        </div>
      </div>

      <!-- Main Columns -->
      <div class="dashboard-columns">
        <!-- Study Plan Agenda -->
        <div class="dashboard-col-card card-glass">
          <h2><i class="fa-solid fa-calendar-days text-cyan"></i> Study Agenda & Tracker</h2>
          <div class="interactive-list" id="dashboard-agenda">
            ${planner.map(item => `
              <div class="list-item" data-id="${item.id}">
                <div class="item-info">
                  <input type="checkbox" class="agenda-checkbox" data-id="${item.id}" ${item.status === 'complete' ? 'checked' : ''}>
                  <div>
                    <strong style="${item.status === 'complete' ? 'text-decoration: line-through; color: var(--text-muted);' : ''}">${item.topic}</strong>
                    <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                      <i class="fa-regular fa-clock"></i> ${item.time} | <i class="fa-regular fa-calendar"></i> ${item.date}
                    </div>
                  </div>
                </div>
                <span class="item-status ${item.status}">${item.status === 'complete' ? 'Complete' : 'Pending'}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Earned Badges -->
        <div class="dashboard-col-card card-glass">
          <h2><i class="fa-solid fa-trophy text-amber"></i> Unlocked Badges</h2>
          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${profile.badges.map(badge => `
              <div style="display: flex; align-items: center; gap: 14px; padding: 10px; background: rgba(255,255,255,0.02); border-radius: 8px; border: 1px solid var(--border-glass)">
                <div style="font-size: 20px; color: var(--color-warning); width: 40px; height: 40px; border-radius: 50%; background: rgba(255, 170, 0, 0.1); display: grid; place-items: center;">
                  <i class="fa-solid ${badge.icon}"></i>
                </div>
                <div>
                  <h4 style="font-size: 13px; font-weight: 700;">${badge.name}</h4>
                  <p style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">${badge.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Attach Event Listeners to Agenda checkboxes
    const checkboxes = container.querySelectorAll('.agenda-checkbox');
    checkboxes.forEach(chk => {
      chk.addEventListener('change', async (e) => {
        const id = parseInt(e.target.dataset.id);
        memory.togglePlannerStatus(id);
        
        // Log event to Orchestrator
        orchestrator.log('Student Profile', `Toggled agenda item ID ${id} to ${e.target.checked ? 'Complete' : 'Pending'}`);
        
        // Award XP on complete
        if (e.target.checked) {
          const gamify = orchestrator.agents['Gamify'];
          if (gamify) {
            const reward = await gamify.awardXP(15, 'Planner task completion');
            const alertContainer = document.createElement('div');
            alertContainer.style.cssText = 'position:fixed; bottom: 20px; right: 20px; z-index:1000; padding:12px 24px; background:var(--primary); color:white; border-radius:8px; box-shadow:var(--shadow-neon); animation:fadeIn 0.3s ease;';
            alertContainer.innerHTML = reward.notification;
            document.body.appendChild(alertContainer);
            setTimeout(() => alertContainer.remove(), 4000);
            
            // Sync header XP UI
            this.syncHeaderUI();
          }
        }
        
        // Re-render
        this.renderStudentDashboard(container);
      });
    });
  }

  // --- TEACHER DASHBOARD VIEW ---
  async renderTeacherDashboard(container) {
    container.innerHTML = `
      <div class="dashboard-grid">
        <div class="metric-card card-glass">
          <div class="metric-icon purple"><i class="fa-solid fa-chalkboard-user"></i></div>
          <div class="metric-details">
            <h3>Registered Classrooms</h3>
            <div class="metric-value">4 Classes</div>
          </div>
        </div>
        <div class="metric-card card-glass">
          <div class="metric-icon blue"><i class="fa-solid fa-file-pen"></i></div>
          <div class="metric-details">
            <h3>Lesson Plans Generated</h3>
            <div class="metric-value">12 Plans</div>
          </div>
        </div>
        <div class="metric-card card-glass">
          <div class="metric-icon green"><i class="fa-solid fa-square-poll-vertical"></i></div>
          <div class="metric-details">
            <h3>Average Quiz Score</h3>
            <div class="metric-value">76% Accuracy</div>
          </div>
        </div>
      </div>

      <div class="dashboard-columns" style="grid-template-columns: 1fr;">
        <div class="dashboard-col-card card-glass">
          <h2><i class="fa-solid fa-wand-magic-sparkles text-cyan"></i> Quick Assistant Lesson Launcher</h2>
          <div style="display: flex; gap: 12px; margin-bottom: 1.5rem; flex-wrap: wrap;">
            <input type="text" id="teacher-topic-input" class="chat-input" placeholder="e.g. Newton's Laws of Motion, Photosynthesis..." style="max-width: 400px;">
            <select id="teacher-grade-select" class="option-select">
              <option value="Elementary">Elementary School</option>
              <option value="Middle School" selected>Middle School</option>
              <option value="High School">High School</option>
              <option value="College">College Level</option>
            </select>
            <button id="btn-teacher-generate" class="btn-primary" style="padding: 0 24px; height: 48px;">
              <i class="fa-solid fa-cog fa-spin" id="teacher-spinner" style="display:none; margin-right:6px;"></i> Generate Resources
            </button>
          </div>
          
          <div id="teacher-plan-output" style="display:none; border-top: 1px solid var(--border-glass); padding-top: 1.5rem;">
            <div style="display:flex; justify-content: space-between; align-items:center; margin-bottom:1rem;">
              <h3 id="generated-header" style="font-family: var(--font-heading); color: var(--secondary);">Lesson Plan Draft</h3>
              <button id="btn-download-lesson" class="btn-primary" style="padding:8px 16px; font-size:12px;">
                <i class="fa-solid fa-download"></i> Download Markdown
              </button>
            </div>
            
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.5rem;">
              <div style="background: rgba(0,0,0,0.2); padding:1rem; border-radius:8px; border:1px solid var(--border-glass); max-height:400px; overflow-y:auto;">
                <h4 style="color:var(--text-primary); margin-bottom:8px; font-size:14px; border-bottom:1px solid var(--border-glass); padding-bottom:6px;">Lesson Structure & Rubric</h4>
                <pre id="pre-lesson-plan" style="white-space: pre-wrap; font-family: var(--font-body); font-size: 12px; color:var(--text-secondary);"></pre>
              </div>
              <div style="background: rgba(0,0,0,0.2); padding:1rem; border-radius:8px; border:1px solid var(--border-glass); max-height:400px; overflow-y:auto;">
                <h4 style="color:var(--text-primary); margin-bottom:8px; font-size:14px; border-bottom:1px solid var(--border-glass); padding-bottom:6px;">Student Assignment & Exercises</h4>
                <pre id="pre-assignment" style="white-space: pre-wrap; font-family: var(--font-body); font-size: 12px; color:var(--text-secondary);"></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Teacher listeners
    const btnGenerate = container.querySelector('#btn-teacher-generate');
    const topicInput = container.querySelector('#teacher-topic-input');
    const gradeSelect = container.querySelector('#teacher-grade-select');
    const planOutput = container.querySelector('#teacher-plan-output');
    const spinner = container.querySelector('#teacher-spinner');
    
    const preLesson = container.querySelector('#pre-lesson-plan');
    const preAssignment = container.querySelector('#pre-assignment');
    const downloadBtn = container.querySelector('#btn-download-lesson');

    let generatedPlanData = null;

    btnGenerate.addEventListener('click', async () => {
      const topic = topicInput.value.trim();
      if (!topic) return;

      spinner.style.display = 'inline-block';
      btnGenerate.disabled = true;

      try {
        const result = await orchestrator.generateLessonPlan(topic, {
          level: gradeSelect.value
        });
        
        generatedPlanData = result;
        preLesson.innerText = result.lessonPlan + "\n\n" + result.answerKey;
        preAssignment.innerText = result.assignment;
        
        planOutput.style.display = 'block';
      } catch (err) {
        console.error(err);
      } finally {
        spinner.style.display = 'none';
        btnGenerate.disabled = false;
      }
    });

    downloadBtn.addEventListener('click', () => {
      if (!generatedPlanData) return;
      const content = `
# TEACHER RESOURCES FOR: ${generatedPlanData.topic.toUpperCase()}
Level: ${generatedPlanData.gradeLevel}

${generatedPlanData.lessonPlan}

${generatedPlanData.assignment}

${generatedPlanData.answerKey}
      `.trim();
      
      const blob = new Blob([content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `eduagent-lesson-${generatedPlanData.topic.toLowerCase().replace(/\s+/g, '-')}.md`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // --- PARENT DASHBOARD VIEW ---
  async renderParentDashboard(container) {
    const parentInsight = orchestrator.agents['Parent'];
    if (!parentInsight) return;

    const insights = await parentInsight.getInsights();

    container.innerHTML = `
      <div class="dashboard-grid">
        <div class="metric-card card-glass">
          <div class="metric-icon green"><i class="fa-solid fa-clock"></i></div>
          <div class="metric-details">
            <h3>Active Study Hours</h3>
            <div class="metric-value">${insights.studyHours} Hours</div>
          </div>
        </div>
        <div class="metric-card card-glass">
          <div class="metric-icon blue"><i class="fa-solid fa-percent"></i></div>
          <div class="metric-details">
            <h3>Lesson Completion</h3>
            <div class="metric-value">${insights.completionRate}%</div>
          </div>
        </div>
        <div class="metric-card card-glass">
          <div class="metric-icon purple"><i class="fa-solid fa-award"></i></div>
          <div class="metric-details">
            <h3>Badges Unlocked</h3>
            <div class="metric-value">${insights.badgesEarned} Badges</div>
          </div>
        </div>
      </div>

      <div class="dashboard-columns">
        <!-- SVG Radar chart and Weekly update -->
        <div class="dashboard-col-card card-glass">
          <h2><i class="fa-solid fa-radar text-cyan"></i> Learning Domain Mapping</h2>
          <div class="chart-container">
            ${this.renderSVGRadarChart(insights.radarData)}
          </div>
          <div style="background:rgba(255,255,255,0.02); padding: 12px; border-radius:8px; border:1px solid var(--border-glass); margin-top:1.5rem;">
            <strong style="font-size:12px; color:var(--secondary); text-transform:uppercase;">Weekly Insight Summary</strong>
            <p style="font-size:13px; color:var(--text-secondary); margin-top:6px; line-height:1.4;">${insights.weeklySummary}</p>
          </div>
        </div>

        <!-- Strengths / Weaknesses list -->
        <div class="dashboard-col-card card-glass">
          <h2><i class="fa-solid fa-sliders text-amber"></i> Subject Diagnostics</h2>
          
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div>
              <h3 style="font-size:13px; color:var(--color-success); text-transform:uppercase; margin-bottom:8px; font-weight:700;"><i class="fa-solid fa-circle-check"></i> Core Strengths</h3>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${insights.strengths.map(s => `
                  <div style="font-size:13px; padding:8px 12px; background:rgba(0,255,170,0.05); border:1px solid rgba(0,255,170,0.1); border-radius:6px; color:var(--color-success);"><i class="fa-solid fa-check"></i> ${s}</div>
                `).join('')}
              </div>
            </div>
            
            <div>
              <h3 style="font-size:13px; color:var(--color-warning); text-transform:uppercase; margin-bottom:8px; font-weight:700;"><i class="fa-solid fa-triangle-exclamation"></i> Growth Opportunities</h3>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${insights.weaknesses.map(w => `
                  <div style="font-size:13px; padding:8px 12px; background:rgba(255,170,0,0.05); border:1px solid rgba(255,170,0,0.1); border-radius:6px; color:var(--color-warning);"><i class="fa-solid fa-arrow-trend-up"></i> ${w}</div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderSVGRadarChart(radarData) {
    // Generate static SVG radar geometry for performance
    const pointsCount = radarData.labels.length;
    const size = 200;
    const center = size / 2;
    const maxVal = 100;
    const radius = 80;

    // Calculate radar polygon points
    const bgPolys = [0.25, 0.5, 0.75, 1].map(scale => {
      const pArr = [];
      for (let i = 0; i < pointsCount; i++) {
        const angle = (i * 2 * Math.PI) / pointsCount - Math.PI / 2;
        const x = center + radius * scale * Math.cos(angle);
        const y = center + radius * scale * Math.sin(angle);
        pArr.push(`${x},${y}`);
      }
      return pArr.join(' ');
    });

    const valPoints = [];
    for (let i = 0; i < pointsCount; i++) {
      const scale = radarData.scores[i] / maxVal;
      const angle = (i * 2 * Math.PI) / pointsCount - Math.PI / 2;
      const x = center + radius * scale * Math.cos(angle);
      const y = center + radius * scale * Math.sin(angle);
      valPoints.push(`${x},${y}`);
    }
    const valPolyStr = valPoints.join(' ');

    // Calculate labels positions
    const labelSVG = radarData.labels.map((lbl, i) => {
      const angle = (i * 2 * Math.PI) / pointsCount - Math.PI / 2;
      const textRadius = radius + 15;
      const x = center + textRadius * Math.cos(angle);
      const y = center + textRadius * Math.sin(angle) + 4; // slight offset
      let textAnchor = 'middle';
      if (Math.cos(angle) > 0.1) textAnchor = 'start';
      if (Math.cos(angle) < -0.1) textAnchor = 'end';
      return `<text x="${x}" y="${y}" fill="var(--text-secondary)" font-size="8" font-weight="600" text-anchor="${textAnchor}">${lbl} (${radarData.scores[i]}%)</text>`;
    }).join('');

    return `
      <svg viewBox="0 0 ${size} ${size}" class="radar-chart">
        <!-- Background Grid Polygons -->
        ${bgPolys.map(poly => `<polygon points="${poly}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="0.75"/>`).join('')}
        
        <!-- Axis Lines -->
        ${Array.from({ length: pointsCount }).map((_, i) => {
          const angle = (i * 2 * Math.PI) / pointsCount - Math.PI / 2;
          const x2 = center + radius * Math.cos(angle);
          const y2 = center + radius * Math.sin(angle);
          return `<line x1="${center}" y1="${center}" x2="${x2}" y2="${y2}" stroke="rgba(255,255,255,0.06)" stroke-width="0.75"/>`;
        }).join('')}

        <!-- Value Area Polygon -->
        <polygon points="${valPolyStr}" fill="rgba(0, 240, 255, 0.2)" stroke="var(--secondary)" stroke-width="1.5" filter="drop-shadow(0 0 4px var(--secondary-glow))"/>
        
        <!-- Value Points -->
        ${valPoints.map(pt => {
          const [x, y] = pt.split(',');
          return `<circle cx="${x}" cy="${y}" r="3" fill="var(--secondary)"/>`;
        }).join('')}

        <!-- Labels -->
        ${labelSVG}
      </svg>
    `;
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

export const dashboardView = new DashboardView();
export default dashboardView;
