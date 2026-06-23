/**
 * EduAgent AI - Voice Learning Agent (TTS & STT Wrapper)
 */

export class VoiceAgent {
  constructor() {
    this.name = 'Voice Learning Agent';
    this.synth = window.speechSynthesis;
    this.recognition = null;
    
    this.setupSpeechRecognition();
  }

  setupSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
    }
  }

  // Text-To-Speech
  async speak(text, speed = 1.0, language = 'English') {
    if (!this.synth) {
      console.warn('Speech synthesis not supported in this browser.');
      return;
    }

    // Cancel current speaking
    this.synth.cancel();

    // Clean text of HTML tags
    const cleanText = text.replace(/<[^>]*>/g, '');

    // Split text into readable chunks (TTS has size limit issues in some browsers)
    const chunks = cleanText.match(/[^.!?]+[.!?]+/g) || [cleanText];

    for (const chunk of chunks) {
      const utterance = new SpeechSynthesisUtterance(chunk.trim());
      utterance.rate = parseFloat(speed);
      
      // Match voice language
      if (language === 'Telugu') {
        utterance.lang = 'te-IN'; // Telugu (India)
      } else if (language === 'Hindi') {
        utterance.lang = 'hi-IN'; // Hindi (India)
      } else {
        utterance.lang = 'en-US'; // English
      }

      // Speak chunk and wait for it to complete
      await new Promise((resolve) => {
        utterance.onend = resolve;
        utterance.onerror = resolve;
        this.synth.speak(utterance);
      });
    }
  }

  // Speech-To-Text
  startListening(onResult, onError, onStart, onEnd) {
    if (!this.recognition) {
      console.warn('Speech recognition not supported in this browser.');
      onError('Speech recognition not supported in this browser.');
      return;
    }

    this.recognition.onstart = () => {
      if (onStart) onStart();
    };

    this.recognition.onend = () => {
      if (onEnd) onEnd();
    };

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (onError) onError(event.error);
    };

    this.recognition.onresult = (event) => {
      const resultText = event.results[0][0].transcript;
      if (onResult) onResult(resultText);
    };

    try {
      this.recognition.start();
    } catch (e) {
      console.error('Failed to start speech recognition:', e);
      if (onError) onError(e.message);
    }
  }

  stopListening() {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  cancelSpeaking() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const voiceAgent = new VoiceAgent();
export default voiceAgent;
