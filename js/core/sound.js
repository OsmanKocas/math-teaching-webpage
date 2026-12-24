/* Short tones from the Web Audio API, so there are no audio files. */
let ctx = null;

export function makeBlip(volume, defaultDur){
  return function blip(freq, dur = defaultDur){
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "sine";
      o.frequency.value = freq;
      g.gain.setValueAtTime(.001, t);
      g.gain.exponentialRampToValueAtTime(volume, t + .01);
      g.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(t + dur + .02);
    } catch (e) { /* no audio: play on in silence */ }
  };
}
