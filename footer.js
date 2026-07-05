document.getElementById('section-footer').innerHTML = `
  <footer class="wrap">
    &copy; <span id="year"></span> T. Vamshi. Built with HTML, CSS &amp; JavaScript.
  </footer>
`;
document.getElementById('year').textContent = new Date().getFullYear();
