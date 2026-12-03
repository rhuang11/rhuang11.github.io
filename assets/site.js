// Abstract / Download toggles. Without JavaScript every panel simply stays open.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-panel]').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('data-panel'));
    if (!panel) return;
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
    });
  });
});
