function displayMusic(response) {
  let musicElement = document.querySelector("#ethiopian-music");
  musicElement.innerHTML = "";

  new Typewriter("#ethiopian-music", {
    strings: response.data.answer,
    autoStart: true,
    delay: 3,
    cursor: "",
  });
}

function songGenerator(event) {
  event.preventDefault();

  let typeInput = document.querySelector("#type-input");
  let apiKey = "c1a4c32d59998793fa9ecbo03dtad84d";
  let context =
    "You are a knowledgeable Ethiopian music expert. Your mission is to recommend a single, well-known song by the requested Ethiopian musician. Respond in basic HTML format using a <h3> for the song title and a <p> for a brief 1–2 sentence description of the song's style or mood. Do not include a markdown title or code fences. Only provide 3 songs.";
  let prompt = `Recommend 3 popular songs by the Ethiopian musician:: Generate an Ethiopia music${typeInput.value}`;

  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${encodeURIComponent(
    prompt,
  )}&context=${encodeURIComponent(context)}&key=${apiKey}`;

  let musicKey = document.querySelector("#ethiopian-music");
  musicKey.classList.remove("hidden");
  musicKey.innerHTML = `<div class="generating">Generating ${typeInput.value}'s music... </div>`;

  axios
    .get(apiUrl)
    .then(displayMusic)
    .catch((error) => {
      console.error(error);
      musicKey.innerHTML = `<p>Could not load songs right now. Please try again.</p>`;
    });
}
document.querySelectorAll(".hint span").forEach((hint) => {
  hint.style.cursor = "pointer";
  hint.addEventListener("click", () => {
    document.querySelector("#type-input").value = hint.textContent;
  });
});

let song = document.querySelector("#music-generator-form");
song.addEventListener("submit", songGenerator);
