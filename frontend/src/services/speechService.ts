// Web Speech API Voice Service

export class SpeechService {
  private static synth: SpeechSynthesis | null = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  private static recognition: any = null;

  // Spoken text-to-speech output for turn instructions
  public static speak(text: string, onEnd?: () => void) {
    if (!this.synth) return;
    this.synth.cancel(); // Stop any ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    if (onEnd) utterance.onend = onEnd;

    this.synth.speak(utterance);
  }

  public static stopSpeaking() {
    if (this.synth) this.synth.cancel();
  }

  // Voice speech-to-text recognition
  public static startListening(onResult: (transcript: string) => void, onError?: (err: any) => void) {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      if (onError) onError('Speech Recognition is not supported on this browser.');
      return null;
    }

    if (this.recognition) {
      this.recognition.stop();
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    rec.onerror = (event: any) => {
      if (onError) onError(event.error);
    };

    rec.start();
    this.recognition = rec;
    return rec;
  }

  public static stopListening() {
    if (this.recognition) {
      this.recognition.stop();
    }
  }
}
