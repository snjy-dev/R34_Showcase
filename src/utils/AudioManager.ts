// src/utils/AudioManager.ts

const AUDIO_MAP: Record<string, string> = {
  'bgm': '/audio/bgm.mp3',
  'engine-rev': '/audio/engine-rev.wav',
};

class AudioManager {
  private instances: Map<string, HTMLAudioElement> = new Map();
  public isEnabled: boolean = false;

  private getAudio(id: string): HTMLAudioElement | null {
    if (!this.isEnabled) return null;
    const src = AUDIO_MAP[id];
    if (!src) return null;

    if (!this.instances.has(id)) {
      const audio = new Audio(src);
      this.instances.set(id, audio);
    }
    return this.instances.get(id)!;
  }

  public play(id: string, loop: boolean = false, volume: number = 1.0) {
    const audio = this.getAudio(id);
    if (!audio) return;

    audio.loop = loop;
    audio.volume = Math.max(0, Math.min(1, volume));
    
    if (!loop && audio.currentTime > 0) {
      audio.currentTime = 0;
    }

    // Attempt playback. If file is missing or browser blocks it, gracefully swallow error.
    audio.play().catch(() => {
      // Intentionally silent catch to maintain the visual experience even if audio assets are missing (404)
      console.debug(`[AudioManager] Skipping audio ${id} (Asset missing or playback blocked)`);
    });
  }

  public stop(id: string) {
    const audio = this.instances.get(id);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }

  public setVolume(id: string, volume: number) {
    const audio = this.instances.get(id);
    if (audio) {
      audio.volume = Math.max(0, Math.min(1, volume));
    }
  }

  public fade(id: string, targetVol: number, durationMs: number = 2000) {
    const audio = this.instances.get(id);
    if (!audio) return;

    const startVol = audio.volume;
    const diff = targetVol - startVol;
    const steps = 30; // 30 frames for smooth fade
    const stepTime = durationMs / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const newVol = startVol + (diff * (currentStep / steps));
      
      // Clamp to prevent DOM exceptions
      audio.volume = Math.max(0, Math.min(1, newVol));

      if (currentStep >= steps) {
        clearInterval(interval);
        if (targetVol === 0) {
          audio.pause();
        }
      }
    }, stepTime);
  }

  public dispose() {
    this.instances.forEach(audio => {
      audio.pause();
      audio.src = '';
    });
    this.instances.clear();
  }
}

export const audioManager = new AudioManager();
