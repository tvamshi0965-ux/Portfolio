// Signature terminal typing effect
const codeLines = [
  { html: '<span class="kw">const</span> <span class="prop">vamshi</span> = {' },
  { html: '&nbsp;&nbsp;<span class="prop">role</span>: <span class="str">"CS Student & Frontend Dev"</span>,' },
  { html: '&nbsp;&nbsp;<span class="prop">based</span>: <span class="str">"Hyderabad, India"</span>,' },
  { html: '&nbsp;&nbsp;<span class="prop">stack</span>: [<span class="str">"HTML5"</span>, <span class="str">"CSS3"</span>, <span class="str">"JS"</span>, <span class="str">"React"</span>],' },
  { html: '&nbsp;&nbsp;<span class="prop">learning</span>: [<span class="str">"Python"</span>, <span class="str">"Django"</span>],' },
  { html: '&nbsp;&nbsp;<span class="prop">graduates</span>: <span class="num">2027</span>' },
  { html: '};' }
];

const termBody = document.getElementById('termBody');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderStatic(){
  termBody.innerHTML = codeLines.map((l,i) =>
    `<div><span class="ln">${i+1}</span>${l.html}</div>`
  ).join('') + '<span class="cursor"></span>';
}

if(reduceMotion){
  renderStatic();
} else {
  let lineIndex = 0;
  let charIndex = 0;
  let builtLines = [];

  function typeNext(){
    if(lineIndex >= codeLines.length){
      return;
    }
    const plainTarget = codeLines[lineIndex].html;
    charIndex += 3;
    const totalLen = plainTarget.length;
    const visible = plainTarget.slice(0, Math.min(charIndex, totalLen));

    const rendered = builtLines
      .map((l,i) => `<div><span class="ln">${i+1}</span>${l}</div>`)
      .join('');
    termBody.innerHTML = rendered +
      `<div><span class="ln">${lineIndex+1}</span>${visible}<span class="cursor"></span></div>`;

    if(charIndex >= totalLen){
      builtLines.push(plainTarget);
      lineIndex++;
      charIndex = 0;
      setTimeout(typeNext, 140);
    } else {
      setTimeout(typeNext, 12);
    }
  }
  typeNext();
}

// Subtle scroll-reveal for each section
const revealTargets = document.querySelectorAll('section');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

if(!reduceMotion){
  revealTargets.forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transform = 'translateY(24px)';
    sec.style.transition = 'opacity .6s ease, transform .6s ease';
    io.observe(sec);
  });
}
