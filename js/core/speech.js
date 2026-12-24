/* Spoken prompts. iOS blocks speech until a real tap, so prime() must run
   inside the first click handler. */
const supported = "speechSynthesis" in window;

export function makeSpeaker(voiceTag, bcp){
  let voice = null, ready = false;

  function choose(){
    const all = speechSynthesis.getVoices();
    if (!all.length) return;
    const want = new RegExp("^" + voiceTag, "i");
    voice = all.find(v => want.test(v.lang) && v.localService)
         || all.find(v => want.test(v.lang))
         || all[0];
  }
  if (supported){
    choose();
    speechSynthesis.onvoiceschanged = choose;
  }

  return {
    prime(){
      if (ready || !supported) return;
      try {
        const u = new SpeechSynthesisUtterance(" ");
        u.volume = 0;
        speechSynthesis.speak(u);
        ready = true;
      } catch (e) { /* no speech */ }
    },
    say(text, rate = 0.82){
      if (!supported) return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        if (voice) u.voice = voice;
        u.lang = bcp;
        u.rate = rate;
        u.pitch = 1.25;
        speechSynthesis.speak(u);
      } catch (e) { /* no speech */ }
    },
    stop(){ if (supported) speechSynthesis.cancel(); }
  };
}
