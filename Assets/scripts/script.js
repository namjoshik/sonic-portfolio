document.addEventListener('DOMContentLoaded', () => {
  const navCollapse = document.getElementById('navbarSupportedContent');
  if (!navCollapse || typeof bootstrap === 'undefined') {
    return;
  }

  navCollapse.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-item').forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });
});
