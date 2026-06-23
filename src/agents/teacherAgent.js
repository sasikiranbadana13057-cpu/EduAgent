/**
 * EduAgent AI - Teacher Assistant Agent
 */

export class TeacherAgent {
  constructor() {
    this.name = 'Teacher Assistant Agent';
  }

  async generate(topic, ragContexts = [], userContext = {}) {
    const textContext = ragContexts[0] ? ragContexts[0].content : 'General curriculum directives.';
    const gradeLevel = userContext.level || 'Middle School';

    const lessonPlan = `
# LESSON PLAN: ${topic.toUpperCase()}
**Target Grade Level:** ${gradeLevel}
**Duration:** 60 Minutes
**Objectives:** Students will understand the core definitions, processes, and applications of ${topic}.

---

## 1. Direct Instruction (20 Minutes)
- **Introduction:** Briefly define the topic. Hook the students with an interactive question.
- **Core Lecture Points:** 
  - Explanations based on curriculum notes: "${textContext}"
  - Visual demonstrations of diagrams or equations.
- **Concept Check:** Ask student volunteers to re-state the main points in their own words.

## 2. Guided Practice (20 Minutes)
- Break the class into small working groups (3-4 students).
- Distribute the Practice Assignment sheets.
- Teacher circulates the room assisting groups with calculations or vocabulary terms.

## 3. Independent Assessment (20 Minutes)
- Students complete the short quiz individually.
- Collect sheets for grading based on the Answer Key & Rubric below.
    `.trim();

    const assignment = `
# ASSIGNMENT: ${topic} STRENGTH TESTING
**Student Name:** ________________________  **Date:** ______________

### Part A: Short Definitions (5 Marks each)
1. Write a 2-sentence summary explaining the significance of **${topic}**.
2. Identify at least two core components or factors involved in this topic.

### Part B: Critical Reflection (10 Marks)
- How does understanding **${topic}** help explain everyday phenomena or solve modern technical problems? Write a paragraph explaining your thoughts.
    `.trim();

    const answerKey = `
# ANSWER KEY & GRADING RUBRIC: ${topic}
**Maximum Score: 20 Marks**

### Part A: Definitions (10 Marks Total)
- **Question 1 (5 Marks):** Full marks awarded for stating correct definitions matching textbook definitions. (e.g. "${textContext.slice(0, 80)}...")
- **Question 2 (5 Marks):** Award 2.5 marks for each valid component listed.

### Part B: Reflection (10 Marks Total)
- **9-10 Marks:** Excellent depth. Correctly applies principles to real-world scenarios. Proper spelling and grammar.
- **6-8 Marks:** Good understanding. Basic application to real-world scenarios with minor structural issues.
- **0-5 Marks:** Incomplete answer, or fails to connect topic to practical uses.
    `.trim();

    return {
      topic,
      gradeLevel,
      lessonPlan,
      assignment,
      answerKey
    };
  }
}

export const teacherAgent = new TeacherAgent();
export default teacherAgent;
