/**
 * EduAgent AI - Gamification & Rewards Agent
 */

import { memory } from '../memory';

export class GamifyAgent {
  constructor() {
    this.name = 'Gamification Agent';
  }

  async awardXP(amount, actionName) {
    const profile = memory.getProfile();
    const oldXP = profile.xp;
    const newXP = oldXP + amount;
    
    // Default award message
    let notification = `Earned +${amount} XP for ${actionName}!`;
    
    // Check for level ups (every 1000 XP)
    const oldLevel = Math.floor(oldXP / 1000) + 1;
    const newLevel = Math.floor(newXP / 1000) + 1;
    let leveledUp = false;
    
    if (newLevel > oldLevel) {
      leveledUp = true;
      notification = `🎉 LEVEL UP! You reached Level ${newLevel}! +${amount} XP for ${actionName}.`;
    }

    // Check for badge triggers
    const currentBadges = profile.badges.map(b => b.name);
    const newBadges = [...profile.badges];
    
    if (actionName.toLowerCase().includes('quiz') && !currentBadges.includes('Quiz Master')) {
      newBadges.push({
        name: 'Quiz Master',
        icon: 'fa-brain',
        desc: 'Completed a practice test quiz successfully.'
      });
      notification += ` 🏆 New Badge unlocked: [Quiz Master]!`;
    }

    if (profile.streak >= 5 && !currentBadges.includes('Unstoppable')) {
      newBadges.push({
        name: 'Unstoppable',
        icon: 'fa-fire',
        desc: 'Maintained a 5-day active study streak.'
      });
      notification += ` 🔥 New Badge unlocked: [Unstoppable]!`;
    }

    // Update memory
    memory.updateProfile({
      xp: newXP,
      badges: newBadges
    });

    return {
      awarded: amount,
      totalXP: newXP,
      level: newLevel,
      streak: profile.streak,
      notification,
      leveledUp
    };
  }

  async recordQuizScore(score) {
    const profile = memory.getProfile();
    if (score === 100) {
      // Award extra 100 XP for perfect score
      return await this.awardXP(100, 'Perfect Quiz Score (100%)');
    } else if (score >= 60) {
      return await this.awardXP(50, 'Passing Quiz Score');
    } else {
      return await this.awardXP(20, 'Quiz Effort');
    }
  }

  async incrementStreak() {
    const profile = memory.getProfile();
    const newStreak = profile.streak + 1;
    memory.updateProfile({ streak: newStreak });
    return newStreak;
  }
}

export const gamifyAgent = new GamifyAgent();
export default gamifyAgent;
