/**
 * EduAgent AI - Career Guidance Agent
 */

export class CareerAgent {
  constructor() {
    this.name = 'Career Guidance Agent';
  }

  async recommend(strengths, level) {
    const recommendations = [];

    // Rule-based career suggestions
    const matchesScience = strengths.some(s => s.toLowerCase().includes('science'));
    const matchesLogic = strengths.some(s => s.toLowerCase().includes('logic') || s.toLowerCase().includes('math'));

    if (matchesScience && matchesLogic) {
      recommendations.push({
        title: 'Bioinformatics Scientist',
        description: 'Combines biology, computer science, and mathematics to analyze complex biological datasets, mapping DNA sequences and assisting vaccine development.',
        skills: ['Python / R Programming', 'Molecular Biology', 'Statistics', 'Genomics'],
        resources: [
          { name: 'Introduction to Bio-Python (Coursera)', url: '#' },
          { name: 'NCBI Bioinformatics Training Portal', url: '#' }
        ]
      });
    }

    if (matchesLogic) {
      recommendations.push({
        title: 'AI Engineering & Data Architecture',
        description: 'Designs and builds complex machine learning pipelines, vector indexing structures, and custom agent orchestration platforms.',
        skills: ['Linear Algebra', 'Python Systems', 'Vector Search', 'Machine Learning Models'],
        resources: [
          { name: 'DeepLearning.AI Agent Orchestration course', url: '#' },
          { name: 'Mathematics for Machine Learning (MIT OpenCourseWare)', url: '#' }
        ]
      });
    }

    // Default recommendation if no matches
    if (recommendations.length === 0) {
      recommendations.push({
        title: 'Full-Stack Software Architect',
        description: 'Designs modern web interfaces and reliable cloud server architectures to make educational technology accessible worldwide.',
        skills: ['HTML/CSS/JS', 'SQL/NoSQL Databases', 'Docker & Kubernetes', 'System Design'],
        resources: [
          { name: 'MDN Web Developer Fundamentals', url: '#' },
          { name: 'FreeCodeCamp Full Stack Certificate', url: '#' }
        ]
      });
    }

    return {
      educationLevel: level,
      recommendations
    };
  }
}

export const careerAgent = new CareerAgent();
export default careerAgent;
