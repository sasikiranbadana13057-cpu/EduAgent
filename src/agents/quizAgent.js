/**
 * EduAgent AI - Quiz Generator Agent
 */

export class QuizAgent {
  constructor() {
    this.name = 'Quiz Generator Agent';
  }

  async create(subject, level = 'Medium', ragContexts = []) {
    // Custom database of pre-loaded quiz topics
    const quizPool = {
      'Photosynthesis': [
        {
          question: 'What is the main pigment that captures sunlight during photosynthesis?',
          options: ['Carotenoid', 'Chlorophyll', 'Hemoglobin', 'Anthocyanin'],
          correct: 1,
          explanation: 'Chlorophyll is the green pigment in chloroplasts that absorbs light energy.'
        },
        {
          question: 'Which organelle is the site of photosynthesis in plant cells?',
          options: ['Mitochondria', 'Ribosome', 'Chloroplast', 'Golgi Apparatus'],
          correct: 2,
          explanation: 'Photosynthesis takes place within the chloroplasts of the plant cell.'
        },
        {
          question: 'What gas is released as a byproduct during photosynthesis?',
          options: ['Carbon Dioxide', 'Nitrogen', 'Helium', 'Oxygen'],
          correct: 3,
          explanation: 'Water molecules split to produce oxygen, which is released into the atmosphere.'
        },
        {
          question: 'What is the primary chemical product of photosynthesis?',
          options: ['Glucose', 'Starch', 'Cellulose', 'Sucrose'],
          correct: 0,
          explanation: 'Glucose (C6H12O6) is the simple sugar created to store chemical energy.'
        },
        {
          question: 'Which cycle fixes carbon dioxide into sugar molecules?',
          options: ['Krebs Cycle', 'Calvin Cycle', 'Nitrogen Cycle', 'Water Cycle'],
          correct: 1,
          explanation: 'The Calvin Cycle (Dark Reaction) fixes carbon dioxide into glucose molecules.'
        }
      ],
      'Newton\'s Laws of Motion': [
        {
          question: 'What is the formula representing Newton\'s Second Law of Motion?',
          options: ['E = mc²', 'F = ma', 'a² + b² = c²', 'v = d / t'],
          correct: 1,
          explanation: 'Force is equal to mass times acceleration (F = ma).'
        },
        {
          question: 'Which law is also known as the Law of Inertia?',
          options: ['First Law', 'Second Law', 'Third Law', 'Law of Gravitation'],
          correct: 0,
          explanation: 'The First Law states objects resist changes in motion, which defines inertia.'
        },
        {
          question: 'Bouncing a basketball on the floor demonstrating action and reaction is an example of which law?',
          options: ['First Law', 'Second Law', 'Third Law', 'Hooke\'s Law'],
          correct: 2,
          explanation: 'Bouncing illustrates the Third Law: for every action there is an equal and opposite reaction.'
        },
        {
          question: 'If you push a massive boulder and a small pebble with the same force, which accelerates faster?',
          options: ['The boulder', 'The pebble', 'They accelerate equally', 'Neither accelerates'],
          correct: 1,
          explanation: 'By F=ma, acceleration is inversely proportional to mass. The pebble accelerates faster.'
        },
        {
          question: 'What physical quantity measures an object\'s resistance to acceleration?',
          options: ['Velocity', 'Mass', 'Friction', 'Speed'],
          correct: 1,
          explanation: 'Mass is the quantitative measure of inertia, resisting acceleration changes.'
        }
      ]
    };

    // Find the closest pool or generate a dynamic one
    const matchingKey = Object.keys(quizPool).find(k => 
      subject.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(subject.toLowerCase())
    );

    let questions = [];
    if (matchingKey) {
      questions = quizPool[matchingKey];
    } else {
      questions = this.generateDynamicQuestions(subject, level);
    }

    // Filter or adjust difficulty
    return {
      subject,
      level,
      questions: questions.slice(0, 5) // Return exactly 5 questions
    };
  }

  generateDynamicQuestions(subject, level) {
    // Fallback generator for custom sandboxed files
    return [
      {
        question: `Which of the following describes the core theme of ${subject}?`,
        options: [
          'It is a fundamental concept containing multiple structured principles.',
          'It is an outdated concept with no current utility.',
          'It only operates in simulated laboratory test cases.',
          'It is a language processing model instruction set.'
        ],
        correct: 0,
        explanation: `${subject} represents a core area of study containing validated rules and modules.`
      },
      {
        question: `Why is studying ${subject} important in modern curricula?`,
        options: [
          'It forms the foundation of progressive advanced research.',
          'It is only useful for history examinations.',
          'It requires no mathematical or scientific thinking.',
          'It is mandatory but has no practical application.'
        ],
        correct: 0,
        explanation: `Developing skills in ${subject} bridges basic principles to high-level analysis.`
      },
      {
        question: `Which agent in EduAgent AI is primary in retrieving textual documents for ${subject}?`,
        options: ['Gamify Agent', 'RAG Retrieval Agent', 'Voice playback module', 'Calendar Scheduler'],
        correct: 1,
        explanation: 'The RAG Agent searches database documents using text tokenization.'
      },
      {
        question: `How does the Tutor Agent simplify ${subject} explanations?`,
        options: [
          'It changes explanation lengths and language styles matching student ages.',
          'It deletes half of the textbook parameters.',
          'It forces text outputs to become images.',
          'It translates everything to binary machine language.'
        ],
        correct: 0,
        explanation: 'Tutor Agent adapts explanations matching elementary, middle, high, and college levels.'
      },
      {
        question: `Where does the EduAgent AI platform store long term progress updates on ${subject}?`,
        options: ['In standard system memory cards', 'In student Local Storage / IndexedDB memory', 'On cloud storage servers', 'In printed logs'],
        correct: 1,
        explanation: 'Local Storage / IndexedDB maintains progress datasets securely offline.'
      }
    ];
  }
}

export const quizAgent = new QuizAgent();
export default quizAgent;
