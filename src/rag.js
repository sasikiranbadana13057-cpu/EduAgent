/**
 * EduAgent AI - Client-Side Retrieval-Augmented Generation (RAG) Engine
 */

import { memory } from './memory';

class LocalRAGEngine {
  constructor() {
    // Pre-loaded Educational Knowledge Base
    this.knowledgeBase = [
      {
        subject: 'Science',
        topic: 'Photosynthesis',
        content: 'Photosynthesis is the process used by plants, algae, and certain bacteria to harness energy from sunlight and turn it into chemical energy. Carbon dioxide and water are converted into glucose (sugar) and oxygen, using light energy absorbed by chlorophyll, which is located in plant organelles called chloroplasts. Formula: 6CO2 + 6H2O + Light Energy -> C6H12O6 + 6O2.'
      },
      {
        subject: 'Science',
        topic: 'Newton\'s Laws of Motion',
        content: 'Sir Isaac Newton formulated three laws of motion. 1. Law of Inertia: An object at rest remains at rest, and an object in motion remains in motion unless acted upon by an external force. 2. Law of Force: Acceleration of an object depends on the mass and the force applied (Force = mass x acceleration, or F=ma). 3. Law of Action & Reaction: For every action, there is an equal and opposite reaction.'
      },
      {
        subject: 'History',
        topic: 'The Roman Empire',
        content: 'The Roman Empire was the post-Republican period of ancient Rome. It began in 27 BC when Octavian became Augustus Caesar, establishing the Pax Romana (Roman Peace), a 200-year golden age. Rome became a dominant empire across Europe, North Africa, and the Middle East, known for engineering aqueducts, arches, legal systems, and military architecture, until the Western Empire fell in 476 AD.'
      },
      {
        subject: 'Mathematics',
        topic: 'Linear Equations',
        content: 'A linear equation is an equation of a straight line, which can be written in the form y = mx + b, where m is the slope of the line, and b is the y-intercept (the point where the line crosses the y-axis). Solving a linear equation involves isolating the variable (usually x) using inverse operations (addition, subtraction, multiplication, and division) to maintain equation equality.'
      },
      {
        subject: 'Computer Science',
        topic: 'Python Loops & Lists',
        content: 'In Python, a list is an ordered, mutable sequence of elements declared using square brackets: my_list = [1, 2, 3]. To iterate over list items, developers use a "for" loop: for item in my_list: print(item). A "while" loop continues executing as long as a specified condition remains True. Loops are essential for processing datasets and repeating instructions efficiently.'
      }
    ];
  }

  // Tokenize and clean text (simple TF-IDF / keyword matcher)
  tokenize(text) {
    return text.toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
      .split(/\s+/)
      .filter(word => word.length > 2); // filter out short words/stop-words
  }

  // Calculate matching score
  calculateScore(queryWords, documentText) {
    const docWords = this.tokenize(documentText);
    let matchCount = 0;
    
    queryWords.forEach(word => {
      if (docWords.includes(word)) {
        matchCount++;
      }
    });
    
    return matchCount / (queryWords.length || 1);
  }

  // Retrieve top matches
  async retrieve(query, maxResults = 2) {
    const queryWords = this.tokenize(query);
    const results = [];

    // Search core knowledge base
    this.knowledgeBase.forEach(doc => {
      const score = this.calculateScore(queryWords, `${doc.topic} ${doc.content}`);
      if (score > 0) {
        results.push({ ...doc, score, source: 'Core Textbook' });
      }
    });

    // Search user-uploaded custom sandbox documents
    const uploaded = memory.getUploadedDocs();
    uploaded.forEach(doc => {
      const score = this.calculateScore(queryWords, `${doc.title} ${doc.content}`);
      if (score > 0) {
        results.push({
          subject: 'Custom Document',
          topic: doc.title,
          content: doc.content,
          score: score * 1.2, // Boost local custom uploads slightly
          source: 'User Upload'
        });
      }
    });

    // Sort by relevance score descending
    results.sort((a, b) => b.score - a.score);

    // If nothing matches, return a default topic context as fallback
    if (results.length === 0) {
      return [{
        subject: 'General Knowledge',
        topic: 'Global Educational Repository',
        content: 'This repository contains broad science, math, and humanities resources. EduAgent AI uses a multi-agent orchestration architecture to simplify user prompts using simple language translations, interactive voice playbacks, and structured learning summaries.',
        score: 0.1,
        source: 'Fallback System Knowledge'
      }];
    }

    return results.slice(0, maxResults);
  }
}

// Register as a RAG agent
class RAGAgent {
  constructor() {
    this.engine = new LocalRAGEngine();
  }
  async retrieve(query) {
    return await this.engine.retrieve(query);
  }
}

export const ragAgent = new RAGAgent();
export const localRAG = ragAgent.engine;
