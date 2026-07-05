document.getElementById('section-projects').innerHTML = `
  <section id="projects" class="wrap">
    <div class="section-head">
      <span class="tag">03 · Projects</span>
      <h2>Featured Work</h2>
      <p>What I've shipped so far — more is on the way as I keep building.</p>
    </div>

    <div class="project-card">
      <div class="project-preview">
        <div class="browser-mock">
          <div class="browser-bar">
            <span class="bd"></span><span class="bd"></span><span class="bd"></span>
            <span class="browser-url">vamshi-portfolio.vercel.app</span>
          </div>
          <div class="browser-content">
            <div class="fake-line w60"></div>
            <div class="fake-line w80"></div>
            <div class="fake-line w40"></div>
            <div class="fake-btn"></div>
          </div>
        </div>
      </div>
      <div class="project-info">
        <span class="ptag">Web Design</span>
        <h3>Personal Portfolio Website</h3>
        <p>Designed and deployed a responsive personal portfolio showcasing my projects, a contact form, and links to my profiles.</p>
        <ul>
          <li>Fully responsive across mobile, tablet and desktop</li>
          <li>Built and hand-coded from scratch, no templates</li>
          <li>Deployed live on Vercel</li>
        </ul>
        <div class="stack-tags">
          <span>HTML</span><span>CSS</span><span>JavaScript</span>
        </div>
        <div class="project-actions">
          <a href="#" class="btn btn-primary">View Live ↗</a>
          <a href="#" class="btn btn-ghost">Source Code</a>
        </div>
      </div>
    </div>

    <div class="next-project">More projects in progress — check back soon, or see my GitHub for work in flight.</div>
  </section>
`;
