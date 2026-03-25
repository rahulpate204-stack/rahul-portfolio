function showPage(event, id) {
  if (event) event.preventDefault();

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show selected page
  const target = document.getElementById(id);
  if (target) target.classList.add('active');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update active nav link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('nav-active');
  });

  // Find and mark the clicked nav link active
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('onclick') && link.getAttribute('onclick').includes("'" + id + "'")) {
      link.classList.add('nav-active');
    }
  });
}

// Mark Home as active on load
document.addEventListener('DOMContentLoaded', function () {
  const homeLink = document.querySelector('.nav-links a');
  if (homeLink) homeLink.classList.add('nav-active');
});
