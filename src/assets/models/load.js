/* Starts each 3D model box ([data-model="loop"], [data-model="plates"]) when it scrolls near the screen,
   so Three.js is downloaded only if a student reaches a model. With no WebGL the box keeps its text. */
(function () {
  var boxes = document.querySelectorAll('[data-model]');
  if (!boxes.length || !('IntersectionObserver' in window)) return;

  function start(box) {
    Promise.all([import('/assets/models/stage.mjs'), import('/assets/models/' + box.dataset.model + '-model.mjs')])
      .then(function (modules) {
        var stage = modules[0].createStage(box);
        if (!stage) { box.querySelector('.model-status').textContent = '3D is not available on this device.'; return; }
        box.classList.add('is-live');
        modules[1].mount(box, stage);
      });
  }

  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      watcher.unobserve(entry.target);
      start(entry.target);
    });
  }, { rootMargin: '300px' });
  boxes.forEach(function (box) { watcher.observe(box); });
})();
