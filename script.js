/**
 * CET138 ePortfolio — script.js
 * Author  : Amira Bache Magar
 * College : ISMT College, Chitwan
 *
 * Features implemented:
 *  1.  AOS (Animate on Scroll) initialisation
 *  2.  Navbar scroll behaviour
 *  4.  Typing animation (hero section)
 *  5.  Skill progress bar animation (IntersectionObserver)
 *  6.  Copy-to-clipboard buttons
 *  7.  HTML Form demo (preview output)
 *  8.  CSS Playground (range sliders, colour swatches, animations)
 *  9.  Grade Calculator (DOM manipulation + conditional logic)
 * 10.  To-Do List (array-based state, DOM events)
 * 11.  JavaScript Quiz (object arrays, event handling)
 * 12.  Dynamic portfolio (greeting, clock, nav, progress, counters)
 */

'use strict';

/* Portfolio sections — single source of truth for dynamic navigation */
const PORTFOLIO_SECTIONS = [
  { id: 'fullstack',  label: 'Full Stack',  file: 'fullstack.html',  desc: 'Front-end, back-end, and databases explained.', icon: 'bi-layers-fill' },
  { id: 'html',       label: 'HTML',        file: 'html.html',       desc: 'Semantic markup and live form demo.', icon: 'bi-filetype-html' },
  { id: 'css',        label: 'CSS',         file: 'css.html',        desc: 'Styling, layout, and interactive playground.', icon: 'bi-filetype-css' },
  { id: 'bootstrap',  label: 'Bootstrap',   file: 'bootstrap.html',  desc: 'Grid, cards, modal, and alerts.', icon: 'bi-bootstrap-fill' },
  { id: 'javascript', label: 'JavaScript',  file: 'javascript.html', desc: 'Calculator, to-do list, and quiz demos.', icon: 'bi-filetype-js' }
];

/* ================================================================
   1. AOS (Animate on Scroll) Initialisation
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Initialise AOS library
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && typeof AOS !== 'undefined') {
    AOS.init({
      duration: 500,
      once:     true,
      offset:   60,
      easing:   'ease-out-cubic',
      disable:  'mobile'
    });
  }

  const page = document.body.dataset.page || 'home';

  initNavbar();
  initScrollProgress();
  initFooterDynamic();
  initCopyButtons();
  initCardReveal();
  markCurrentNavLink();
  initPagesVisitedTracker();
  updateHomeExploreProgress();

  if (page === 'home') {
    initTypingAnimation();
    initDynamicGreeting();
    initHeroStats();
    initLiveClock();
    initHeroParallax();
    initTopicCards();
    initPagesVisitedTracker();
  } else {
    initActiveSectionNav();
    if (page === 'fullstack') {
      initStackLayers();
      initSkillBars();
    }
    if (page === 'html') initHtmlFormDemo();
    if (page === 'css') initCssPlayground();
    if (page === 'javascript') {
      initGradeCalculator();
      initTodoList();
      initQuiz();
    }
  }
});


/* ================================================================
   ACTIVE SECTION HIGHLIGHT IN NAVBAR
   ================================================================ */
function markCurrentNavLink() {
  const page = document.body.dataset.page;
  if (!page) return;

  const file = page === 'home' ? 'index.html' : `${page}.html`;

  document.querySelectorAll('#siteNav .nav-link, .navbar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === file || (page === 'home' && href === 'index.html'));
  });
}

function initActiveSectionNav() {
  /* Reserved for single-page layouts; multi-page uses markCurrentNavLink */
}


/* ================================================================
   STACK DIAGRAM — gentle highlight on scroll
   ================================================================ */
function initStackLayers() {
  const layers = document.querySelectorAll('.stack-layer-animate');
  if (!layers.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  layers.forEach((layer, i) => {
    layer.style.transitionDelay = `${i * 0.12}s`;
    observer.observe(layer);
  });
}


/* ================================================================
   3. NAVBAR SCROLL BEHAVIOUR
   Adds a .scrolled class when user has scrolled more than 50px,
   which triggers a subtle background/shadow change via CSS.
   ================================================================ */
function initNavbar() {
  const nav = document.getElementById('mainNav');

  // Throttle scroll events for performance
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  });

  // Smooth scroll for same-page anchor links only
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;

    const target = document.querySelector(hash);
    if (!target) return;

    e.preventDefault();
    const collapse = document.getElementById('navbarNav');
    if (collapse?.classList.contains('show')) {
      new bootstrap.Collapse(collapse).hide();
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}


/* ================================================================
   4. TYPING ANIMATION
   Cycles through an array of role strings, typing and deleting
   each character with a delay to simulate a typewriter effect.
   ================================================================ */
function initTypingAnimation() {
  const el     = document.getElementById('typingText');
  if (!el) return;

  // Array of strings to cycle through
  const roles  = [
    'Junior Full Stack Developer',
    'HTML5 & Semantic Markup',
    'CSS Layout & Animation',
    'Bootstrap 5 Components',
    'JavaScript ES6+'
  ];

  let roleIndex  = 0;   // which string we're on
  let charIndex  = 0;   // which character we're on
  let isDeleting = false;

  const TYPE_SPEED   = 95;
  const DELETE_SPEED = 55;
  const PAUSE_END    = 2200;
  const PAUSE_START  = 500;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = roles[0];
    return;
  }

  function tick() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      // Typing forward — add one character
      charIndex++;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        // Reached end of string — pause then start deleting
        isDeleting = true;
        setTimeout(tick, PAUSE_END);
        return;
      }
    } else {
      // Deleting — remove one character
      charIndex--;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        // Finished deleting — move to next role
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
        setTimeout(tick, PAUSE_START);
        return;
      }
    }

    setTimeout(tick, isDeleting ? DELETE_SPEED : TYPE_SPEED);
  }

  tick(); // Start the animation
}


/* ================================================================
   5. SKILL PROGRESS BARS
   Uses IntersectionObserver to trigger the CSS width transition
   only when the skills section scrolls into view — this prevents
   bars animating before the user can see them.
   ================================================================ */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  // Create an observer that watches the skills section
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        fills.forEach(fill => {
          // Get target width from the CSS variable set on the element
          const targetWidth = fill.style.getPropertyValue('--w');
          fill.style.width  = targetWidth;
        });
        observer.disconnect(); // Only animate once
      }
    });
  }, { threshold: 0.3 });

  // Observe the parent container (first fill's closest section)
  const section = fills[0].closest('.solid-card');
  if (section) observer.observe(section);
}


/* ================================================================
   6. COPY TO CLIPBOARD BUTTONS
   Reads the textContent of a target <code> element and writes
   it to the clipboard using the modern Clipboard API.
   ================================================================ */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-target');
      const codeEl   = document.getElementById(targetId);
      if (!codeEl) return;

      const text = codeEl.textContent;

      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = '✓ Copied!';
        btn.style.background = 'var(--accent-green)';
        btn.style.color = 'white';

        // Reset after 2 seconds
        setTimeout(() => {
          btn.textContent = original;
          btn.style.background = '';
          btn.style.color = '';
        }, 2000);

      } catch (err) {
        console.error('Copy failed:', err);
        btn.textContent = 'Failed';
      }
    });
  });
}


/* ================================================================
   7. HTML FORM DEMO
   Shows a live preview of the form data the user has entered,
   demonstrating how HTML forms collect and expose data to JS.
   ================================================================ */
function initHtmlFormDemo() {
  const btn     = document.getElementById('previewFormBtn');
  const preview = document.getElementById('formPreview');
  if (!btn || !preview) return;

  btn.addEventListener('click', () => {
    // Collect form values
    const name  = document.getElementById('demoName').value.trim();
    const email = document.getElementById('demoEmail').value.trim();
    const role  = document.getElementById('demoRole').value;

    // Collect checked checkboxes into an array
    const skillBoxes = document.querySelectorAll('input[name="skills"]:checked');
    const skills = Array.from(skillBoxes).map(cb => cb.value);

    // Simple client-side validation
    if (!name || !email) {
      preview.style.display = 'block';
      preview.innerHTML = '<p style="color:var(--accent-red)"><i class="bi bi-exclamation-circle me-1"></i>Please fill in required fields (Name and Email).</p>';
      return;
    }

    // Build HTML output using template literals (ES6)
    const roleLabel = role || 'Not specified';
    const skillList = skills.length ? skills.join(', ') : 'None selected';

    preview.style.display = 'block';
    preview.innerHTML = `
      <p><strong>✅ Form Data Preview</strong></p>
      <p><i class="bi bi-person-fill me-1" style="color:var(--accent-bright)"></i>
         <strong>Name:</strong> ${escapeHTML(name)}</p>
      <p><i class="bi bi-envelope-fill me-1" style="color:var(--accent-cyan)"></i>
         <strong>Email:</strong> ${escapeHTML(email)}</p>
      <p><i class="bi bi-briefcase-fill me-1" style="color:var(--accent-amber)"></i>
         <strong>Role:</strong> ${escapeHTML(roleLabel)}</p>
      <p><i class="bi bi-code-slash me-1" style="color:var(--accent-green)"></i>
         <strong>Skills:</strong> ${escapeHTML(skillList)}</p>
      <p style="font-size:0.78rem;color:var(--text-muted);margin-top:0.5rem">
        In a real application, this data would be sent to a PHP back-end
        via <code>fetch()</code> or a form <code>POST</code> request.
      </p>
    `;
  });

  // Simple HTML escaping to prevent XSS in the demo output
  function escapeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}


/* ================================================================
   8. CSS PLAYGROUND
   Demonstrates CSS properties changing in real-time by
   manipulating inline styles on the playground box.
   ================================================================ */
function initCssPlayground() {
  const box          = document.getElementById('playgroundBox');
  const radiusSlider = document.getElementById('radiusSlider');
  const fontSlider   = document.getElementById('fontSlider');
  const radiusVal    = document.getElementById('radiusVal');
  const fontVal      = document.getElementById('fontVal');
  const liveCode     = document.getElementById('cssLiveCode');

  if (!box) return;

  let bgColor = '#2563eb';
  box.style.background = bgColor;

  function updateLiveCss() {
    const radius = box.style.borderRadius || radiusSlider.value + 'px';
    const size   = box.style.fontSize || fontSlider.value + 'px';
    const bg     = box.style.background || bgColor;
    const anim   = box.classList.contains('anim-pulse') ? 'animation: pulse 1.2s ease-in-out infinite;' :
                   box.classList.contains('anim-bounce') ? 'animation: bounce 1s ease-in-out infinite;' : '';

    if (liveCode) {
      liveCode.textContent =
        `border-radius: ${radius}; font-size: ${size}; background: ${bg};${anim ? ' ' + anim : ''}`;
    }
  }

  radiusSlider.addEventListener('input', () => {
    const v = radiusSlider.value;
    box.style.borderRadius = v + 'px';
    radiusVal.textContent  = v;
    updateLiveCss();
  });

  fontSlider.addEventListener('input', () => {
    const v = fontSlider.value;
    box.style.fontSize = v + 'px';
    fontVal.textContent = v;
    updateLiveCss();
  });

  document.querySelectorAll('.swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      bgColor = swatch.getAttribute('data-color');
      box.style.background = bgColor;
      document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
      updateLiveCss();
    });
  });

  const animPulse  = document.getElementById('animPulse');
  const animBounce = document.getElementById('animBounce');
  const animReset  = document.getElementById('animReset');

  if (animPulse) {
    animPulse.addEventListener('click', () => {
      box.className = 'playground-box anim-pulse';
      updateLiveCss();
    });
  }
  if (animBounce) {
    animBounce.addEventListener('click', () => {
      box.className = 'playground-box anim-bounce';
      updateLiveCss();
    });
  }
  if (animReset) {
    animReset.addEventListener('click', () => {
      box.className = 'playground-box';
      box.style.borderRadius = radiusSlider.value + 'px';
      box.style.fontSize = fontSlider.value + 'px';
      box.style.background = bgColor;
      updateLiveCss();
    });
  }

  updateLiveCss();
}


/* ================================================================
   9. GRADE CALCULATOR
   Demonstrates: variables, conditional logic, DOM manipulation,
   event listeners, and template literals.
   ================================================================ */
function initGradeCalculator() {
  const btn    = document.getElementById('calcGradeBtn');
  const result = document.getElementById('gradeResult');
  if (!btn || !result) return;

  // Grade function — pure function (no side effects)
  function calculateGrade(score) {
    if (score >= 70) return { label: 'Distinction', cls: 'grade-distinction', emoji: '🏆', msg: 'Outstanding work!' };
    if (score >= 55) return { label: 'Merit',       cls: 'grade-merit',       emoji: '⭐', msg: 'Great performance!' };
    if (score >= 40) return { label: 'Pass',        cls: 'grade-pass',        emoji: '✅', msg: 'Well done — you passed!' };
    return            { label: 'Fail',         cls: 'grade-fail',        emoji: '❌', msg: 'Keep studying and try again.' };
  }

  btn.addEventListener('click', () => {
    const scoreStr = document.getElementById('gradeInput').value;
    const nameStr  = document.getElementById('studentNameInput').value.trim() || 'Student';

    // Convert string to number with unary + operator
    const score = +scoreStr;

    // Input validation
    if (scoreStr === '' || isNaN(score) || score < 0 || score > 100) {
      result.style.display = 'block';
      result.innerHTML = '<p style="color:var(--accent-red)"><i class="bi bi-exclamation-triangle me-1"></i>Please enter a valid score between 0 and 100.</p>';
      return;
    }

    const { label, cls, emoji, msg } = calculateGrade(score);

    // Build percentage bar
    const barColor = cls.includes('distinction') ? 'var(--accent-green)'
                   : cls.includes('merit')        ? 'var(--accent-cyan)'
                   : cls.includes('pass')         ? 'var(--accent-amber)'
                   : 'var(--accent-red)';

    result.style.display = 'block';
    result.innerHTML = `
      <p style="color:var(--text-secondary);margin-bottom:0.5rem">
        <strong>${nameStr}</strong> scored:
      </p>
      <div style="font-size:2.5rem;font-weight:800;color:var(--text-primary);margin:0.25rem 0">
        ${score}<span style="font-size:1.2rem;color:var(--text-muted)">%</span>
      </div>
      <div class="grade-badge ${cls}">${emoji} ${label}</div>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0.5rem">${msg}</p>
      <div style="background:var(--border-color);border-radius:99px;height:8px;margin-top:0.75rem;overflow:hidden">
        <div style="height:100%;width:${score}%;background:${barColor};border-radius:99px;transition:width 1s ease"></div>
      </div>
    `;
  });

  // Allow pressing Enter in inputs to trigger calculation
  ['gradeInput', 'studentNameInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keypress', e => {
      if (e.key === 'Enter') btn.click();
    });
  });
}


/* ================================================================
   10. TO-DO LIST
   Demonstrates: array state management, DOM creation,
   event delegation, filter, and forEach.
   ================================================================ */
function initTodoList() {
  const input    = document.getElementById('todoInput');
  const addBtn   = document.getElementById('addTodoBtn');
  const list     = document.getElementById('todoList');
  const counter  = document.getElementById('todoCount');
  const clearBtn = document.getElementById('clearDoneBtn');

  if (!input || !addBtn || !list) return;

  // Application state — array of todo objects
  let todos = [];
  let nextId = 1;

  // Add a new todo
  function addTodo() {
    const text = input.value.trim();
    if (!text) { input.focus(); return; }

    todos.push({ id: nextId++, text, done: false });
    input.value = '';
    input.focus();
    render();
  }

  // Toggle done status
  function toggleTodo(id) {
    todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
    render();
  }

  // Delete a specific todo
  function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);  // filter creates a NEW array
    render();
  }

  // Remove completed todos
  function clearDone() {
    todos = todos.filter(t => !t.done);
    render();
  }

  // Re-render the list from state (single source of truth)
  function render() {
    // Clear current list
    list.innerHTML = '';

    if (todos.length === 0) {
      list.innerHTML = '<li style="color:var(--text-muted);font-size:0.85rem;padding:0.5rem">No tasks yet — add one above!</li>';
    }

    // Build each item using DOM API
    todos.forEach(todo => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (todo.done ? ' done' : '');

      const checkbox = document.createElement('input');
      checkbox.type    = 'checkbox';
      checkbox.checked = todo.done;
      checkbox.addEventListener('change', () => toggleTodo(todo.id));

      const span = document.createElement('span');
      span.textContent = todo.text;

      const delBtn = document.createElement('button');
      delBtn.className   = 'del-btn';
      delBtn.innerHTML   = '<i class="bi bi-x-lg"></i>';
      delBtn.title       = 'Remove task';
      delBtn.addEventListener('click', () => deleteTodo(todo.id));

      li.append(checkbox, span, delBtn);
      list.appendChild(li);
    });

    // Update counter
    const doneCount  = todos.filter(t => t.done).length;
    counter.textContent = `${todos.length} task${todos.length !== 1 ? 's' : ''} (${doneCount} done)`;
  }

  // Event bindings
  addBtn.addEventListener('click', addTodo);
  clearBtn.addEventListener('click', clearDone);
  input.addEventListener('keypress', e => { if (e.key === 'Enter') addTodo(); });

  render(); // Initial render
}


/* ================================================================
   11. JAVASCRIPT QUIZ
   Demonstrates: arrays of objects, dynamic DOM generation,
   disabled states, conditional rendering, and score tracking.
   ================================================================ */
function initQuiz() {
  const questionEl  = document.getElementById('quizQuestion');
  const optionsEl   = document.getElementById('quizOptions');
  const feedbackEl  = document.getElementById('quizFeedback');
  const progressEl  = document.getElementById('quizProgress');
  const nextBtn     = document.getElementById('quizNextBtn');
  const container   = document.getElementById('quizContainer');
  const resultEl    = document.getElementById('quizResult');

  if (!questionEl) return;

  // Quiz data — array of question objects
  const questions = [
    {
      q: 'Which HTML element is the MOST semantically correct choice for the main navigation menu of a website?',
      options: ['<div id="nav">', '<nav>', '<menu>', '<ul class="navbar">'],
      answer:  1,
      explain: 'The <nav> element is the correct semantic choice — it explicitly tells browsers and screen readers that this block contains site navigation.'
    },
    {
      q: 'In CSS, what does the "C" in "Cascading" Style Sheets refer to?',
      options: ['CSS runs in order from top to bottom', 'Styles flow from parent elements to children and can be overridden by more specific rules', 'CSS code is compiled before running', 'Colour codes always start with the letter C'],
      answer:  1,
      explain: 'Cascading means styles inherit from parent to child and are resolved by specificity + order. A more specific selector or later rule overrides an earlier, less specific one.'
    },
    {
      q: 'What Bootstrap 5 class creates a responsive grid container that limits maximum width and centres horizontally?',
      options: ['.wrapper', '.grid', '.container', '.row'],
      answer:  2,
      explain: '.container constrains content to Bootstrap\'s responsive breakpoints and uses auto margins to centre on the page. .row is used inside a container to start a grid row.'
    },
    {
      q: 'Which JavaScript method is the CORRECT modern approach to selecting a single element by its CSS class?',
      options: ['document.getElementByClass("name")', 'document.querySelector(".name")', 'document.findElement(".name")', 'document.selectCSS(".name")'],
      answer:  1,
      explain: 'querySelector(".name") uses a full CSS selector string and returns the FIRST matching element. querySelectorAll() returns all matches as a NodeList.'
    },
    {
      q: 'In a PHP/MySQL web application, which approach BEST prevents SQL Injection attacks?',
      options: ['Checking input length before using it in a query', 'Using prepared statements with bound parameters (PDO/MySQLi)', 'Storing passwords as MD5 hashes', 'Using GET requests instead of POST'],
      answer:  1,
      explain: 'Prepared statements separate SQL code from user data — the database engine never interprets user input as SQL commands, making injection impossible regardless of what the user types.'
    }
  ];

  let currentIndex = 0;
  let score        = 0;
  let answered     = false;

  function renderQuestion() {
    const q = questions[currentIndex];
    answered = false;

    questionEl.textContent = `Q${currentIndex + 1}. ${q.q}`;
    progressEl.textContent = `Question ${currentIndex + 1} / ${questions.length}`;
    feedbackEl.style.display = 'none';
    nextBtn.style.display    = 'none';

    // Build option buttons
    optionsEl.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className   = 'quiz-option';
      btn.textContent = opt;

      btn.addEventListener('click', () => {
        if (answered) return;  // Prevent double-answering
        answered = true;

        const correct = i === q.answer;
        if (correct) score++;

        // Highlight correct and incorrect options
        optionsEl.querySelectorAll('.quiz-option').forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add('correct');
          if (idx === i && !correct) b.classList.add('incorrect');
        });

        // Show feedback
        feedbackEl.style.display = 'block';
        feedbackEl.className     = 'quiz-feedback ' + (correct ? 'correct-fb' : 'wrong-fb');
        feedbackEl.innerHTML     = (correct ? '✅ <strong>Correct!</strong> ' : '❌ <strong>Incorrect.</strong> ') + q.explain;

        // Show Next / Finish button
        nextBtn.style.display   = 'inline-flex';
        nextBtn.textContent     = currentIndex < questions.length - 1 ? 'Next' : 'See Results';
        nextBtn.innerHTML       = currentIndex < questions.length - 1
          ? 'Next <i class="bi bi-arrow-right ms-1"></i>'
          : 'See Results <i class="bi bi-bar-chart-fill ms-1"></i>';
      });

      optionsEl.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  });

  function showResult() {
    container.style.display = 'none';
    resultEl.style.display  = 'block';

    const pct     = Math.round((score / questions.length) * 100);
    const msg     = pct === 100 ? '🏆 Perfect score! Outstanding!'
                  : pct >= 80  ? '⭐ Excellent work!'
                  : pct >= 60  ? '✅ Good effort — keep studying!'
                  : '📚 Review the notes and try again.';

    resultEl.innerHTML = `
      <div class="quiz-score">${score} / ${questions.length}</div>
      <p style="font-size:1.1rem;color:var(--text-secondary);margin:0.5rem 0">${pct}% Correct</p>
      <p style="font-size:1.1rem;margin:1rem 0">${msg}</p>
      <div style="background:var(--border-color);border-radius:99px;height:10px;width:100%;margin:1rem 0;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:var(--gradient-hero);border-radius:99px;transition:width 1.2s ease"></div>
      </div>
      <button class="btn btn-primary-custom mt-2" id="retakeBtn">
        <i class="bi bi-arrow-clockwise me-1"></i> Retake Quiz
      </button>
    `;

    // Retake button resets everything
    document.getElementById('retakeBtn').addEventListener('click', () => {
      currentIndex = 0;
      score        = 0;
      answered     = false;
      resultEl.style.display  = 'none';
      container.style.display = 'block';
      renderQuestion();
    });
  }

  // Kick off the quiz
  renderQuestion();
}


/* ================================================================
   12. DYNAMIC PORTFOLIO FEATURES
   Demonstrates a dynamic web app: DOM updates, timers, scroll state,
   localStorage, and data-driven UI from JavaScript objects.
   ================================================================ */
/* initDynamicPortfolio — split into page-specific inits above */

function initDynamicGreeting() {
  const el = document.getElementById('dynamicGreeting');
  if (!el) return;

  const hour = new Date().getHours();
  let greeting = 'Welcome to my portfolio';

  if (hour < 12)      greeting = 'Good morning — glad you are here';
  else if (hour < 17) greeting = 'Good afternoon — thanks for visiting';
  else                greeting = 'Good evening — explore the topics below';

  el.textContent = greeting;
}

function initTopicCards() {
  const grid = document.getElementById('topicCardsGrid');
  if (!grid) return;

  const visited = getVisitedPages();

  grid.innerHTML = PORTFOLIO_SECTIONS.map(sec => `
    <div class="col-md-6 col-lg-4" data-aos="fade-up">
      <a href="${sec.file}" class="topic-page-card${visited.includes(sec.file) ? ' visited' : ''}">
        <i class="bi ${sec.icon} topic-page-icon"></i>
        <h3>${sec.label}</h3>
        <p>${sec.desc}</p>
        <span class="topic-page-cta">Open page <i class="bi bi-arrow-right"></i></span>
      </a>
    </div>
  `).join('');
}

function getVisitedPages() {
  try {
    return JSON.parse(localStorage.getItem('pagesVisited') || '[]');
  } catch {
    return [];
  }
}

function initPagesVisitedTracker() {
  const page = document.body.dataset.page;
  if (!page || page === 'home') return;

  const file = `${page}.html`;
  const visited = getVisitedPages();
  if (!visited.includes(file)) {
    visited.push(file);
    localStorage.setItem('pagesVisited', JSON.stringify(visited));
  }
}

function updateHomeExploreProgress() {
  const exploreEl = document.getElementById('exploreProgress');
  if (!exploreEl) return;
  const visited = getVisitedPages().length;
  const pct = Math.round((visited / PORTFOLIO_SECTIONS.length) * 100);
  exploreEl.textContent = `${pct}% of topic pages visited`;
}

function initHeroStats() {
  const container = document.getElementById('heroStats');
  if (!container) return;

  const stats = [
    { target: PORTFOLIO_SECTIONS.length, label: 'Separate pages', suffix: '' },
    { target: 3,  label: 'Live JS demos', suffix: '' },
    { target: 5,  label: 'Portfolio topics', suffix: '' }
  ];

  container.innerHTML = stats.map((s, i) => `
    <div class="stat-chip" data-target="${s.target}" data-suffix="${s.suffix}" data-index="${i}">
      <strong>0${s.suffix}</strong>
      <span>${s.label}</span>
    </div>
  `).join('');

  const chips = container.querySelectorAll('.stat-chip');

  const animateCounters = () => {
    chips.forEach(chip => {
      const target = parseInt(chip.getAttribute('data-target'), 10);
      const suffix = chip.getAttribute('data-suffix') || '';
      const strong = chip.querySelector('strong');
      let current = 0;
      const step  = Math.max(1, Math.ceil(target / 24));

      const tick = () => {
        current = Math.min(current + step, target);
        strong.textContent = current + suffix;
        if (current < target) requestAnimationFrame(tick);
      };
      tick();
    });
  };

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(container);
}

function initLiveClock() {
  const el = document.getElementById('liveClock');
  if (!el) return;

  const format = () => {
    const now = new Date();
    el.textContent = now.toLocaleString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  format();
  setInterval(format, 1000);
}

function initScrollProgress() {
  const bar = document.getElementById('scrollProgressBar');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${pct}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initFooterDynamic() {
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const visitEl = document.getElementById('footerVisitInfo');
  if (!visitEl) return;

  const key = 'portfolioVisits';
  let visits = parseInt(localStorage.getItem(key) || '0', 10) + 1;
  localStorage.setItem(key, String(visits));

  const last = localStorage.getItem('portfolioLastVisit');
  localStorage.setItem('portfolioLastVisit', new Date().toISOString());

  visitEl.textContent = last
    ? `Visit #${visits} · Last opened ${formatRelativeTime(last)}`
    : `Welcome — this is your first visit to this portfolio`;
}

function formatRelativeTime(isoString) {
  const diff = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1)  return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs} hour${hrs > 1 ? 's' : ''} ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

function initCardReveal() {
  const cards = document.querySelectorAll('.solid-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  cards.forEach(card => observer.observe(card));
}

function initHeroParallax() {
  const stack = document.getElementById('heroCardStack');
  if (!stack || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cards = stack.querySelectorAll('.floating-card');

  stack.addEventListener('mousemove', e => {
    const rect = stack.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    cards.forEach((card, i) => {
      const depth = (i + 1) * 4;
      card.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  stack.addEventListener('mouseleave', () => {
    cards.forEach(card => { card.style.transform = ''; });
  });
}

