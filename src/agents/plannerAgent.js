/**
 * EduAgent AI - Study Planner Agent
 */

import { memory } from '../memory';

export class PlannerAgent {
  constructor() {
    this.name = 'Study Planner Agent';
  }

  async getSchedule() {
    return memory.getPlanner();
  }

  async scheduleLesson(topic, dateString) {
    const times = ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'];
    const randomTime = times[Math.floor(Math.random() * times.length)];
    
    const newItem = {
      topic: `${topic} Review & Study`,
      date: dateString,
      time: randomTime,
      status: 'pending'
    };
    
    memory.addPlannerItem(newItem);
    return newItem;
  }

  async toggleComplete(id) {
    memory.togglePlannerStatus(id);
    return memory.getPlanner();
  }

  async generateWeeklyPlan(level) {
    const topics = {
      'Elementary': ['Simple Addition', 'Solar System', 'Plant Leaves', 'Reading Fun', 'World Map Intro'],
      'Middle School': ['Linear Equations', 'Photosynthesis', 'Newton\'s 1st Law', 'Roman Civil War', 'Python Syntax'],
      'High School': ['Quadratic Formula', 'Cellular Respiration', 'Newton\'s Vector Math', 'World War I Allies', 'Object Oriented Python'],
      'College': ['Linear Algebra Spaces', 'Chloroplast Photolysis', 'Lagrangian Mechanics', 'Fall of Rome Historiography', 'Data Structures Analysis']
    };

    const currentTopics = topics[level] || topics['Middle School'];
    const today = new Date();

    const plannedItems = [];
    for (let i = 0; i < currentTopics.length; i++) {
      const targetDate = new Date(today);
      targetDate.setDate(today.getDate() + i);
      const dateString = targetDate.toISOString().split('T')[0];
      
      const item = {
        topic: currentTopics[i],
        date: dateString,
        time: i % 2 === 0 ? '10:00 AM' : '03:00 PM',
        status: 'pending'
      };
      
      memory.addPlannerItem(item);
      plannedItems.push(item);
    }

    return plannedItems;
  }
}

export const plannerAgent = new PlannerAgent();
export default plannerAgent;
