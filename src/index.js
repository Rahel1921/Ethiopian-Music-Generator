function songGenerator(event) {
  event.preventDefault();

  new Typewriter("#ethiopian-music", {
    strings: "rege",
    autoStart: true,
    delay: 2,
    cursor: "",
  });
}
let song = document.querySelector("#music-generator-form");
song.addEventListener("submit", songGenerator);
