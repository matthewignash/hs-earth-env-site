/* Tick boxes on /units/unit-3/assessment-one-event-one-boundary/. Ticks are saved on this device only.
   Each tab shows how many of its boxes are ticked. Without JavaScript the boxes still tick, but are not saved. */
(function () {
  var KEY = 'one-event-steps';
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.step-check'));
  if (!boxes.length) return;

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(ticks) { try { localStorage.setItem(KEY, JSON.stringify(ticks)); } catch (e) {} }
  function id(box) { return box.dataset.step + ':' + box.dataset.i; }

  function showCounts() {
    document.querySelectorAll('[role="tab"][aria-controls^="step-"]').forEach(function (tab) {
      var mine = boxes.filter(function (b) { return b.dataset.step === tab.getAttribute('aria-controls'); });
      var done = mine.filter(function (b) { return b.checked; }).length;
      tab.querySelector('.step-count').textContent = done + ' of ' + mine.length;
      tab.classList.toggle('is-done', done === mine.length);
    });
  }

  var ticks = load();
  boxes.forEach(function (box) {
    box.checked = !!ticks[id(box)];
    box.addEventListener('change', function () {
      ticks[id(box)] = box.checked;
      save(ticks);
      showCounts();
    });
  });
  showCounts();
})();
