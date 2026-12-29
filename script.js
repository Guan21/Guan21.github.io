const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const architectureFrames = [...document.querySelectorAll("iframe.animation-frame")];

window.addEventListener("message", (event) => {
  const frame = architectureFrames.find((item) => item.contentWindow === event.source);
  const height = event.data?.height;
  if (!frame || event.data?.type !== "devcrew-architecture-height") return;
  if (!Number.isFinite(height) || height < 300 || height > 3000) return;
  frame.style.height = `${Math.ceil(height) + 8}px`;
});

architectureFrames.forEach((frame) => {
  frame.addEventListener("load", () => {
    frame.contentWindow.postMessage({ type: "devcrew-architecture-resize" }, "*");
  });
});
