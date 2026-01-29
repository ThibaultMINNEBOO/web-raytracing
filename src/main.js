import Renderer from "./utils/Renderer";

const renderer = new Renderer(1080, 720);

document.addEventListener("DOMContentLoaded", () => {
  renderer.render();
});