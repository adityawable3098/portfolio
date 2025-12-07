// main.js
export function initMain() {
  const anchorHandlers = [];
  const intervals = [];
  let skillObserver = null;

  /** Smooth scroll & mobile navbar collapse */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    const handler = (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href.startsWith('javascript')) return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show') && window.bootstrap) {
          new bootstrap.Collapse(navbarCollapse).toggle();
        }
      }
    };
    anchor.addEventListener('click', handler);
    anchorHandlers.push({ anchor, handler });
  });

  /** Skill circular progress */
  function animateSkills() {
    const skills = [
      { selector: ".html-css", valueSelector: ".html-progress", end: 90, color: "#fca61f" },
      { selector: ".javascript", valueSelector: ".javascript-progress", end: 75, color: "#7d2ae8" },
      { selector: ".sql", valueSelector: ".sql-progress", end: 80, color: "#20c997" },
      { selector: ".reactjs", valueSelector: ".reactjs-progress", end: 70, color: "#3f396d" },
      { selector: ".springboot", valueSelector: ".springboot-progress", end: 70, color: "#dfa468ff" }
    ];

    skills.forEach(skill => {
      const progress = document.querySelector(skill.selector);
      const value = document.querySelector(skill.valueSelector);
      if (!progress || !value) return;

      let start = 0;
      const interval = setInterval(() => {
        start++;
        value.textContent = `${start}%`;
        progress.style.background = `conic-gradient(${skill.color} ${start * 3.6}deg, #ededed 0deg)`;
        if (start >= skill.end) clearInterval(interval);
      }, 20);
      intervals.push(interval);
    });
  }

  const skillSection = document.querySelector(".skill");
  let skillsAnimated = false;
  if (skillSection) {
    skillObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
          animateSkills();
          skillsAnimated = true;
        }
      });
    }, { threshold: 0.45 });
    skillObserver.observe(skillSection);
  }

  /** Portfolio filtering (no jQuery) */
  document.querySelectorAll('.filter-item').forEach(btn => {
    const handler = () => {
      const value = btn.getAttribute('data-filter');
      const posts = document.querySelectorAll('.post');

      posts.forEach(post => {
        if (value === 'all') post.style.display = 'block';
        else post.style.display = post.classList.contains(value) ? 'block' : 'none';
      });

      document.querySelectorAll('.filter-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (typeof AOS !== 'undefined') AOS.refresh();
    };
    btn.addEventListener('click', handler);
    anchorHandlers.push({ anchor: btn, handler });
  });

  /** Sticky navbar */
  const navbar = document.getElementById('navbar-top');
  const handleSticky = () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
      if (!navbar.classList.contains('fixed-top')) {
        navbar.classList.add('fixed-top');
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
        document.body.style.paddingTop = navbarHeight + 'px';
      }
    } else {
      if (navbar.classList.contains('fixed-top')) {
        navbar.classList.remove('fixed-top');
        document.body.style.paddingTop = '0';
      }
    }
  };
  window.addEventListener('scroll', handleSticky);

  /** Contact form */
  const form = document.getElementById('contactForm');
  const handleForm = (e) => {
    e.preventDefault();
    const name = form.name.value;
    const email = form.email.value;
    const mobile = form.mobile.value;
    const message = form.message.value;

    const gmailLink =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=amrutapawar518@gmail.com" +
      "&su=" + encodeURIComponent("New Message from Portfolio Contact Form") +
      "&body=" + encodeURIComponent(`Name: ${name}\nEmail: ${email}\nMobile: ${mobile}\n\nMessage:\n${message}`);

    window.open(gmailLink, "_blank");
    alert(`✅ Thank you ${name}! Your Gmail compose window has been opened.`);
    form.reset();
  };
  if (form) form.addEventListener('submit', handleForm);

  /** Back to top button */
  const topBtn = document.getElementById('btn-back-to-top');
  const handleScrollBtn = () => {
    if (!topBtn) return;
    topBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
  };
  window.addEventListener('scroll', handleScrollBtn);
  if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /** Return cleanup function */
  return () => {
    // remove anchor handlers
    anchorHandlers.forEach(item => item.anchor.removeEventListener('click', item.handler));
    // remove skill observer
    if (skillObserver) skillObserver.disconnect();
    // remove intervals
    intervals.forEach(i => clearInterval(i));
    // remove sticky scroll
    window.removeEventListener('scroll', handleSticky);
    window.removeEventListener('scroll', handleScrollBtn);
    // remove form submit
    if (form) form.removeEventListener('submit', handleForm);
    // remove back to top click
    if (topBtn) topBtn.removeEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  };
}
