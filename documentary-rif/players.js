"use strict";
(() => {
  const section = document.getElementById("marruecos");
  if (!section) return;
  const videos = Array.from(section.querySelectorAll("video"));
  const pause = () => videos.forEach(video => video.pause());
  document.addEventListener("age:locked", pause);
  document.addEventListener("age:declined", pause);
  document.addEventListener("showcase:render", event => { if (event.detail.section !== "home") pause(); });
  for (const button of section.querySelectorAll(".rif-launch")) {
    button.addEventListener("click", () => {
      if (document.body.dataset.age !== "accepted") return;
      const video = document.getElementById(button.getAttribute("aria-controls"));
      if (!video || video.hasAttribute("src")) return;
      pause();
      video.src = video.dataset.src;
      video.muted = true;
      video.hidden = false;
      button.hidden = true;
      video.focus({preventScroll:true});
      const playback = video.play();
      if (playback && playback.catch) playback.catch(() => {});
    });
  }
  for(const video of videos) video.addEventListener("play", () => {
    if (document.body.dataset.age !== "accepted") return video.pause();
    for(const other of videos) if(other !== video) other.pause();
  });
})();
