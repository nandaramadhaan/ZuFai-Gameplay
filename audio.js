let audioContext,
  beat = 0,
  nextBeat = 0;
function note(midi, start, duration, volume, type) {
  const osc = audioContext.createOscillator(),
    envelope = audioContext.createGain();
  osc.type = type;
  osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(volume, start + 0.012);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(envelope).connect(audioContext.destination);
  osc.start(start);
  osc.stop(start + duration);
}
const bassLine = [
  38, 45, 41, 44, 43, 50, 46, 45, 38, 41, 45, 48, 46, 41, 45, 39,
];
const melody = [
  null,
  69,
  72,
  null,
  74,
  77,
  76,
  72,
  null,
  70,
  74,
  77,
  81,
  null,
  79,
  76,
  74,
  null,
  69,
  65,
  68,
  69,
  null,
  72,
  70,
  65,
  69,
  null,
  73,
  76,
  70,
  null,
];
function swing() {
  if (!audioContext || mode !== "run" || muted) return;
  nextBeat = Math.max(nextBeat, audioContext.currentTime);
  while (nextBeat < audioContext.currentTime + 0.1) {
    const i = beat % 32;
    if (i % 2 === 0) note(bassLine[i / 2], nextBeat, 0.49, 0.13, "triangle");
    else note(94, nextBeat, 0.052, 0.014, "square");
    if (melody[i])
      note(melody[i], nextBeat, i % 2 ? 0.23 : 0.44, 0.052, "triangle");
    nextBeat += i % 2 ? 0.18 : 0.36;
    beat++;
  }
}
setInterval(swing, 50);
let muted = false;
const sound = document.querySelector("#sound");
sound.onclick = () => {
  muted = !muted;
  if (muted) voice.pause();
  sound.textContent = muted ? "Suara mati" : "Suara aktif";
  if (audioContext) muted ? audioContext.suspend() : audioContext.resume();
};

const voice = new Audio("hoek-shorts.wav");
voice.preload = "auto";
function hoek() {
  if (muted) return;
  voice.currentTime = 0;
  voice.play().catch(() => {});
}
