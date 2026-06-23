/**
 * EduAgent AI - Accessibility Agent
 */

export class AccessAgent {
  constructor() {
    this.name = 'Accessibility Agent';
    this.dyslexiaActive = false;
    this.contrastActive = false;
  }

  toggleDyslexicFont() {
    this.dyslexiaActive = !this.dyslexiaActive;
    if (this.dyslexiaActive) {
      document.body.classList.add('dyslexic-theme');
    } else {
      document.body.classList.remove('dyslexic-theme');
    }
    return this.dyslexiaActive;
  }

  toggleHighContrast() {
    this.contrastActive = !this.contrastActive;
    if (this.contrastActive) {
      document.body.classList.add('high-contrast-theme');
    } else {
      document.body.classList.remove('high-contrast-theme');
    }
    return this.contrastActive;
  }
}

export const accessAgent = new AccessAgent();
export default accessAgent;
