const bell = document.querySelector("#bell");
const listen = document.querySelector("#listen");
const label = listen.querySelector("span");

function playbackChanged() {
  const playing = !bell.paused && !bell.ended;
  document.querySelector(".stage").classList.toggle("playing", playing);
  label.textContent = playing ? "Stop sound" : "Hear the bell";
}

bell.addEventListener("play", playbackChanged);
bell.addEventListener("pause", playbackChanged);
bell.addEventListener("ended", playbackChanged);
listen.addEventListener("click", async () => {
  if (!bell.paused) {
    bell.pause();
    bell.currentTime = 0;
    return;
  }
  try {
    await bell.play();
  } catch {
    listen.hidden = true;
    bell.controls = true;
  }
});
bell.controls = false;
listen.hidden = false;

const another = document.querySelector("#another");
const promptText = document.querySelector("#prompt");
const questions = [
  promptText.textContent,
  "Can any sensation be held still?",
  "Does the next thought ask permission before arriving?",
  "Let this moment be as it is. What resists?",
  "What is here before the label?",
  "When wanting appears, what does it promise?",
  "Where does this thought go when it ends?"
];
let index = 0;
another.addEventListener("click", () => {
  index = (index + 1) % questions.length;
  promptText.textContent = questions[index];
});
another.hidden = false;
