const viewer = document.querySelector('#bus-viewer');
const loading = document.querySelector('#viewer-loading');
const errorMessage = document.querySelector('#viewer-error');
const environment = document.querySelector('#studio-environment');
const tone = document.querySelector('#studio-tone');
const shadow = document.querySelector('#studio-shadow');
const shadowValue = document.querySelector('#studio-shadow-value');
const rotation = document.querySelector('#studio-rotate');
const motionHelp = document.querySelector('#studio-motion-help');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateShadow() {
  viewer.setAttribute('shadow-intensity', String(shadow.valueAsNumber / 100));
  shadowValue.value = `${shadow.value}%`;
  shadow.setAttribute('aria-valuetext', shadowValue.value);
}

function updateRotation() {
  viewer.toggleAttribute('auto-rotate', rotation.checked && !reducedMotion.matches);
}

function updateMotion() {
  rotation.disabled = reducedMotion.matches;
  motionHelp.hidden = !reducedMotion.matches;
  if (reducedMotion.matches) {
    rotation.checked = false;
    viewer.setAttribute('interpolation-decay', '0');
  } else {
    viewer.removeAttribute('interpolation-decay');
  }
  updateRotation();
}

function showError() {
  loading.hidden = true;
  errorMessage.hidden = false;
}

function updateEnvironment() {
  viewer.setAttribute('environment-image', environment.value);
}

function updateTone() {
  viewer.setAttribute('tone-mapping', tone.value);
}

environment.addEventListener('change', updateEnvironment);
tone.addEventListener('change', updateTone);
shadow.addEventListener('input', updateShadow);
rotation.addEventListener('change', updateRotation);
updateEnvironment();
updateTone();
updateShadow();
updateMotion();
reducedMotion.addEventListener('change', updateMotion);
viewer.addEventListener('error', showError);
viewer.addEventListener('load', () => { loading.hidden = true; });

const viewerModule = document.querySelector('script[src$="model-viewer.min.js"]');
viewerModule.addEventListener('error', showError);
