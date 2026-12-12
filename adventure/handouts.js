
const screenView = document.querySelector('.scene-view');
const projector = screenView.querySelector('.scene-projector');
let origin;
document.querySelectorAll('[data-scene]').forEach(button => button.addEventListener('click', () => {
  origin = button;
  const image = screenView.querySelector('img');
  image.src = button.dataset.scene;
  image.alt = button.firstElementChild.alt;
  if (!screenView.showModal) { window.open(image.src, '_blank', 'noopener'); return; }
  screenView.showModal();
  if (projector.requestFullscreen) projector.requestFullscreen().catch(() => {});
}));
function closeScene() {
  if (document.fullscreenElement === projector) document.exitFullscreen().catch(() => {});
  if (screenView.open) screenView.close();
}
screenView.querySelector('button').addEventListener('click', closeScene);
screenView.addEventListener('click', e => { if (e.target.tagName === 'IMG') closeScene(); });
screenView.addEventListener('close', () => { if (origin) origin.focus(); });
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && screenView.open) closeScene(); });
