/* Prints one part of a page on its own. Without JavaScript the button stays hidden and the whole page prints. */
(function () {
  document.querySelectorAll('.print-button').forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      document.body.classList.add('print-plan');
      window.print();
      document.body.classList.remove('print-plan');
    });
  });
})();
