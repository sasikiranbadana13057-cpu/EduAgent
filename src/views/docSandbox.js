/**
 * EduAgent AI - RAG Document Sandbox View
 */

import { memory } from '../memory';
import { localRAG } from '../rag';
import { orchestrator } from '../orchestrator';

export class DocSandboxView {
  constructor() {
    this.containerId = 'view-viewport';
  }

  async render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const docs = memory.getUploadedDocs();

    container.innerHTML = `
      <div class="sandbox-container">
        <!-- Document Upload Card -->
        <div class="sandbox-card card-glass">
          <h2><i class="fa-solid fa-cloud-arrow-up text-cyan"></i> Custom Syllabus RAG Indexer</h2>
          <p style="font-size:12px; color:var(--text-secondary); margin-bottom:1rem;">Paste notes or textbook fragments here to add them to your local offline vector knowledge index.</p>
          
          <input type="text" id="doc-title-input" class="chat-input" placeholder="Document Title (e.g., Chemistry Chapter 2)" style="margin-bottom:12px;">
          <textarea id="doc-content-textarea" placeholder="Paste your study materials or document text here..."></textarea>
          
          <button id="btn-save-doc" class="btn-primary">
            <i class="fa-solid fa-plus"></i> Index Document Into RAG
          </button>
        </div>

        <!-- RAG Index & Query Sandbox Tester -->
        <div class="sandbox-card card-glass">
          <h2><i class="fa-solid fa-magnifying-glass-chart text-amber"></i> Semantic Search Query Tester</h2>
          <p style="font-size:12px; color:var(--text-secondary); margin-bottom:1rem;">Test the local RAG engine by querying words and reviewing TF-IDF ranking scores.</p>
          
          <div style="display:flex; gap:10px; margin-bottom:1rem;">
            <input type="text" id="rag-query-input" class="chat-input" placeholder="Type key words (e.g., chlorophyll, Newton)...">
            <button id="btn-test-rag" class="btn-primary" style="padding:0 20px;">Search RAG</button>
          </div>

          <div style="border-top:1px solid var(--border-glass); padding-top:10px; flex-grow:1; display:flex; flex-direction:column; overflow:hidden;">
            <strong style="font-size:12px; color:var(--text-muted); text-transform:uppercase;">Indexed Files & search matches:</strong>
            
            <!-- Result nodes -->
            <div class="search-results" id="rag-search-results">
              ${docs.length === 0 ? `
                <p style="font-size:13px; color:var(--text-secondary); text-align:center; margin-top:2rem;">No custom documents indexed yet. Try adding one on the left!</p>
              ` : `
                <div style="font-size:11px; color:var(--text-muted); margin-bottom:6px;">Indexed Custom Documents (${docs.length}):</div>
                ${docs.map(doc => `
                  <div style="padding:10px; background:rgba(255,255,255,0.02); border:1px solid var(--border-glass); border-radius:6px; font-size:12px;">
                    <div style="display:flex; justify-content:space-between;">
                      <strong style="color:var(--text-primary);">${doc.title}</strong>
                      <span style="color:var(--text-muted);">${doc.timestamp}</span>
                    </div>
                    <p style="color:var(--text-secondary); margin-top:4px; font-size:11px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${doc.content}</p>
                  </div>
                `).join('')}
              `}
            </div>
          </div>
        </div>
      </div>
    `;

    this.attachListeners(container);
  }

  attachListeners(container) {
    const titleInput = container.querySelector('#doc-title-input');
    const contentText = container.querySelector('#doc-content-textarea');
    const saveBtn = container.querySelector('#btn-save-doc');
    
    const queryInput = container.querySelector('#rag-query-input');
    const testBtn = container.querySelector('#btn-test-rag');
    const resultsContainer = container.querySelector('#rag-search-results');

    // Index Document
    saveBtn.addEventListener('click', () => {
      const title = titleInput.value.trim();
      const content = contentText.value.trim();

      if (!title || !content) return;

      memory.addUploadedDoc(title, content);
      orchestrator.log('RAG Agent', `Indexed custom document: "${title}" into vector store.`);

      // Award XP
      const gamify = orchestrator.agents['Gamify'];
      if (gamify) {
        gamify.awardXP(30, 'Document RAG Indexing');
      }

      // Reset
      titleInput.value = '';
      contentText.value = '';
      
      // Re-render
      this.render();
    });

    // Test RAG Engine
    const runSearch = async () => {
      const query = queryInput.value.trim();
      if (!query) return;

      resultsContainer.innerHTML = `<div class="spinner" style="width:20px; height:20px; border-width:2px; margin:2rem auto 0;"></div>`;

      try {
        const matches = await localRAG.retrieve(query, 4);

        if (matches.length === 0) {
          resultsContainer.innerHTML = `<p style="font-size:13px; color:var(--text-secondary); text-align:center; margin-top:2rem;">No semantic matches found.</p>`;
          return;
        }

        resultsContainer.innerHTML = matches.map(match => {
          const scorePercent = Math.round(match.score * 100);
          return `
            <div class="result-node">
              <div class="result-header">
                <span>📂 Source: ${match.source} (${match.subject})</span>
                <span class="text-cyan">Match: ${scorePercent}%</span>
              </div>
              <strong style="color:var(--text-primary); font-size:13px;">Topic: ${match.topic}</strong>
              <p style="color:var(--text-secondary); font-size:12px; margin-top:6px; line-height:1.4;">${match.content}</p>
            </div>
          `;
        }).join('');
      } catch (err) {
        resultsContainer.innerHTML = `<p style="font-size:13px; color:var(--color-danger); text-align:center;">RAG search crashed.</p>`;
        console.error(err);
      }
    };

    testBtn.addEventListener('click', runSearch);
    queryInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runSearch();
    });
  }
}

export const docSandboxView = new DocSandboxView();
export default docSandboxView;
