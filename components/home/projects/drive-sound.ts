export function bindDriveSound(root: HTMLElement, signal: AbortSignal): {
  click: () => void;
} {
  const button = root.querySelector<HTMLButtonElement>("[data-drive-sound]");
  let audio: AudioContext | undefined;

  function handleToggle() {
    if (!button) return;
    if (audio) {
      void audio.close();
      audio = undefined;
    } else {
      audio = new AudioContext();
    }
    button.setAttribute("aria-pressed", String(Boolean(audio)));
  }

  if (button && typeof AudioContext === "undefined") button.hidden = true;
  button?.addEventListener("click", handleToggle, { signal });
  signal.addEventListener("abort", () => {
    if (audio) void audio.close();
  });

  return {
    click() {
      if (!audio) return;
      // Two short impacts for the latch and its quieter rebound.
      const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * 0.06), audio.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) {
        const time = i / audio.sampleRate;
        const age = time < 0.022 ? time : time - 0.022;
        const gain = time < 0.022 ? 0.09 : 0.04;
        const knock = Math.sin(2 * Math.PI * 510 * age);
        samples[i] = gain * Math.exp(-age * 180) * (knock + Math.random() - 0.5);
      }
      const source = audio.createBufferSource();
      source.buffer = buffer;
      source.connect(audio.destination);
      source.start();
    },
  };
}
