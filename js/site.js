// Header menu: below 56rem the section and page links sit in the #site-menu popover.
// The popover opens and closes without a script; this only closes it once a link in it is chosen,
// so an in-page jump does not land under the still-open menu.
(function () {
  const menu = document.getElementById('site-menu');
  if (!menu) {
    return;
  }
  menu.addEventListener('click', event => {
    if (event.target.closest('a') && menu.matches(':popover-open')) {
      menu.hidePopover();
    }
  });
})();
