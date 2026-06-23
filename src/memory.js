/**
 * EduAgent AI - Memory & Local Storage Management
 */

class MemorySystem {
  constructor() {
    this.storageKey = 'eduagent_ai_state';
    this.defaultState = {
      profile: {
        xp: 1240,
        streak: 3,
        level: 'Middle School', // 'Elementary', 'Middle School', 'High School', 'College'
        language: 'English', // 'English', 'Telugu', 'Hindi'
        learningStyle: 'Visual',
        strengths: ['Science Concepts', 'Logical Reasoning'],
        weaknesses: ['Multi-lingual vocabulary', 'Time management'],
        badges: [
          { name: 'First Step', icon: 'fa-shoe-prints', desc: 'Completed first interactive conversation' },
          { name: 'Word Smith', icon: 'fa-language', desc: 'Attempted learning in multiple languages' },
          { name: 'Scholar', icon: 'fa-award', desc: 'Scored 100% on any practice quiz' }
        ]
      },
      planner: [
        { id: 1, topic: 'Photosynthesis Concept Explain', date: '2026-06-22', status: 'complete', time: '10:00 AM' },
        { id: 2, topic: 'Newton\'s Second Law Quiz', date: '2026-06-23', status: 'pending', time: '02:30 PM' },
        { id: 3, topic: 'Vocab in Hindi Lesson', date: '2026-06-24', status: 'pending', time: '11:00 AM' },
        { id: 4, topic: 'Teacher Lesson Mapping', date: '2026-06-25', status: 'pending', time: '04:00 PM' }
      ],
      interactions: [],
      uploadedDocs: []
    };
    
    this.state = this.loadState();
  }

  loadState() {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Error reading localStorage. Initializing default state.', e);
    }
    this.saveState(this.defaultState);
    return this.defaultState;
  }

  saveState(state = this.state) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(state));
      this.state = state;
    } catch (e) {
      console.error('Error writing to localStorage', e);
    }
  }

  getProfile() {
    return this.state.profile;
  }

  updateProfile(updates) {
    this.state.profile = { ...this.state.profile, ...updates };
    this.saveState();
  }

  getPlanner() {
    return this.state.planner;
  }

  addPlannerItem(item) {
    this.state.planner.push({
      id: Date.now(),
      status: 'pending',
      ...item
    });
    this.saveState();
  }

  togglePlannerStatus(id) {
    this.state.planner = this.state.planner.map(item => {
      if (item.id === id) {
        return { ...item, status: item.status === 'complete' ? 'pending' : 'complete' };
      }
      return item;
    });
    this.saveState();
  }

  async saveInteraction(prompt, summary) {
    this.state.interactions.push({
      timestamp: new Date().toISOString(),
      prompt,
      summary
    });
    this.saveState();
  }

  getInteractions() {
    return this.state.interactions;
  }

  getUploadedDocs() {
    return this.state.uploadedDocs;
  }

  addUploadedDoc(title, content) {
    this.state.uploadedDocs.push({
      id: Date.now(),
      title,
      content,
      timestamp: new Date().toLocaleDateString()
    });
    this.saveState();
  }
}

export const memory = new MemorySystem();
