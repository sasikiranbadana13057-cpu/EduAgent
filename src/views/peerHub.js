/**
 * EduAgent AI - Peer Collaboration Hub View
 */

import { memory } from '../memory';
import { orchestrator } from '../orchestrator';

export class PeerHubView {
  constructor() {
    this.containerId = 'view-viewport';
  }

  async render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const profile = memory.getProfile();

    container.innerHTML = `
      <div class="peer-grid">
        <!-- School Leaderboard -->
        <div class="dashboard-col-card card-glass" style="min-height:450px;">
          <h2><i class="fa-solid fa-trophy text-amber"></i> Regional School Leaderboard</h2>
          <p style="font-size:12px; color:var(--text-secondary); margin-bottom:1rem;">Competitors in your school district (Visakhapatnam District). Keep learning to climb the ranks!</p>
          
          <table class="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Student</th>
                <th>Level</th>
                <th>School Location</th>
                <th>Weekly XP</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="rank-badge first">1</span></td>
                <td><strong>Priya Sharma</strong></td>
                <td>Grade 8</td>
                <td>GHS Gnanapuram (Urban)</td>
                <td>2,450 XP</td>
              </tr>
              <tr>
                <td><span class="rank-badge second">2</span></td>
                <td><strong>Sai Kumar</strong></td>
                <td>Grade 7</td>
                <td>ZPHS Pendurthi (Rural)</td>
                <td>1,820 XP</td>
              </tr>
              <tr style="background: rgba(0, 240, 255, 0.08); border: 1px solid var(--border-glass-focus);">
                <td><span class="rank-badge third" style="background:var(--secondary); color:var(--bg-deep);">3</span></td>
                <td><strong>You (${profile.name || 'Student Learner'})</strong></td>
                <td>Grade 8</td>
                <td>ZPHS Sabbavaram (Rural)</td>
                <td id="peer-user-xp"><strong>${profile.xp} XP</strong></td>
              </tr>
              <tr>
                <td><span class="rank-badge">4</span></td>
                <td><strong>Ravi Teja</strong></td>
                <td>Grade 8</td>
                <td>ZPHS Anakapalle (Rural)</td>
                <td>1,120 XP</td>
              </tr>
              <tr>
                <td><span class="rank-badge">5</span></td>
                <td><strong>Anjali Devi</strong></td>
                <td>Grade 7</td>
                <td>ZPHS Sabbavaram (Rural)</td>
                <td>950 XP</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Cooperative Challenges (Rural Impact) -->
        <div class="dashboard-col-card card-glass" style="min-height:450px;">
          <h2><i class="fa-solid fa-people-group text-cyan"></i> Cooperative Rural Study Goals</h2>
          <p style="font-size:12px; color:var(--text-secondary); margin-bottom:1.5rem;">Join force with students across Andhra rural areas. When collective benchmarks are reached, high-speed cached study packs are dispatched to village kiosks!</p>

          <div style="display:flex; flex-direction:column; gap:16px;">
            <!-- Goal 1 -->
            <div style="background:rgba(255,255,255,0.02); border:1px solid var(--border-glass); border-radius:10px; padding:1rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <strong style="font-size:13px; color:var(--text-primary);">Science Spree Challenge</strong>
                <span style="font-size:12px; color:var(--color-success); font-weight:700;">85% Completed</span>
              </div>
              <div class="xp-progress-bar-container" style="width:100%; height:8px; margin-bottom:8px;">
                <div class="xp-progress-bar" style="width: 85%;"></div>
              </div>
              <p style="font-size:11px; color:var(--text-secondary); line-height:1.4;">Target: Grade 8 students complete 1,000 science quizzes this week. Reward: 10 rural schools receive custom science kits.</p>
            </div>

            <!-- Goal 2 -->
            <div style="background:rgba(255,255,255,0.02); border:1px solid var(--border-glass); border-radius:10px; padding:1rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <strong style="font-size:13px; color:var(--text-primary);">Offline Sync Drive</strong>
                <span style="font-size:12px; color:var(--color-warning); font-weight:700;">42% Completed</span>
              </div>
              <div class="xp-progress-bar-container" style="width:100%; height:8px; margin-bottom:8px;">
                <div class="xp-progress-bar" style="width: 42%; background: linear-gradient(to right, #ffaa00, #ff5e00);"></div>
              </div>
              <p style="font-size:11px; color:var(--text-secondary); line-height:1.4;">Target: Synchronize study profiles in offline mode 200 times. Helps students in low-connectivity areas track state.</p>
            </div>

            <button class="btn-primary" id="btn-participate-challenge" style="margin-top:10px;">
              <i class="fa-solid fa-signature"></i> Enroll in Active Challenge
            </button>
          </div>
        </div>
      </div>
    `;

    this.attachListeners(container);
  }

  attachListeners(container) {
    const enrollBtn = container.querySelector('#btn-participate-challenge');
    enrollBtn.addEventListener('click', async () => {
      enrollBtn.disabled = true;
      enrollBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Enrolling...`;

      // Simulating network delay
      await new Promise(r => setTimeout(r, 1000));

      const gamify = orchestrator.agents['Gamify'];
      let msg = 'Successfully enrolled in regional challenge!';
      if (gamify) {
        const reward = await gamify.awardXP(50, 'Challenge enrollment');
        msg = reward.notification;
        
        // Sync rank points
        const userXP = container.querySelector('#peer-user-xp strong');
        const profile = memory.getProfile();
        if (userXP) userXP.innerText = `${profile.xp} XP`;
        
        // Sync header
        this.syncHeaderUI();
      }

      enrollBtn.innerHTML = `<i class="fa-solid fa-check"></i> Enrolled!`;
      enrollBtn.style.background = 'var(--color-success)';
      enrollBtn.style.color = 'var(--bg-deep)';

      const alertContainer = document.createElement('div');
      alertContainer.style.cssText = 'position:fixed; bottom: 20px; right: 20px; z-index:1000; padding:12px 24px; background:var(--primary); color:white; border-radius:8px; box-shadow:var(--shadow-neon); animation:fadeIn 0.3s ease;';
      alertContainer.innerHTML = msg;
      document.body.appendChild(alertContainer);
      setTimeout(() => alertContainer.remove(), 4000);
    });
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

export const peerHubView = new PeerHubView();
export default peerHubView;
