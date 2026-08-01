/** Web Speech API synthesis wrapper — 100% browser native & zero dependencies */

class SpeechEngine {
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private currentText: string | null = null;

  public speak(
    text: string,
    onStateChange?: (speaking: boolean, paused: boolean) => void
  ) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      onStateChange?.(false, false);
      return;
    }

    // Toggle pause/resume if same text is playing
    if (this.currentText === text && window.speechSynthesis.speaking) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        onStateChange?.(true, false);
      } else {
        window.speechSynthesis.pause();
        onStateChange?.(true, true);
      }
      return;
    }

    window.speechSynthesis.cancel();

    // Clean text for speech output (strip tags, formulas, markdown syntax)
    const cleanText = text
      .replace(/\[(GRAPH|DIAGRAM|FORMULA|QUIZ|ACTION):[^\]]*\]/g, "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\\(log|frac|left|right|sqrt|times|cdot)/g, " ")
      .replace(/[\$\{\}]/g, " ")
      .replace(/\|/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanText) {
      onStateChange?.(false, false);
      return;
    }

    const utt = new SpeechSynthesisUtterance(cleanText);
    utt.rate = 1.0;
    utt.pitch = 1.0;

    utt.onend = () => {
      this.activeUtterance = null;
      this.currentText = null;
      onStateChange?.(false, false);
    };

    utt.onerror = () => {
      this.activeUtterance = null;
      this.currentText = null;
      onStateChange?.(false, false);
    };

    this.activeUtterance = utt;
    this.currentText = text;
    window.speechSynthesis.speak(utt);
    onStateChange?.(true, false);
  }

  public stop(onStateChange?: (speaking: boolean, paused: boolean) => void) {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      this.activeUtterance = null;
      this.currentText = null;
      onStateChange?.(false, false);
    }
  }

  public isSpeakingText(text: string): { speaking: boolean; paused: boolean } {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return { speaking: false, paused: false };
    }
    const isThis = this.currentText === text && window.speechSynthesis.speaking;
    return {
      speaking: isThis,
      paused: isThis && window.speechSynthesis.paused,
    };
  }
}

export const tts = new SpeechEngine();
