/* ============================================================
   ePortfolio — script.js
   Full Stack Development | University Assignment
   ============================================================ */

/* ---------- Navbar scroll effect ---------- */
(function () {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
})();

/* ---------- Mobile nav toggle ---------- */
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    // Animate hamburger -> X
    const spans = toggle.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(6px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
      toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
})();

/* ---------- Scroll-reveal (fade-in) ---------- */
(function () {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
})();

/* ---------- Active nav link ---------- */
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ============================================================
   HOME PAGE — type animation
   ============================================================ */
(function () {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const roles = ['Full Stack Developer', 'Web Architect', 'UI/UX Enthusiast', 'Problem Solver'];
  let ri = 0, ci = 0, deleting = false;
  const delay = () => deleting ? 50 : 110;

  function tick() {
    const word = roles[ri];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ++ci);

    if (!deleting && ci === word.length) {
      setTimeout(() => { deleting = true; tick(); }, 1800);
      return;
    }
    if (deleting && ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
    setTimeout(tick, delay());
  }
  tick();
})();

/* ============================================================
   JAVASCRIPT PAGE — Calculator
   ============================================================ */
(function () {
  const display    = document.getElementById('calc-display');
  const expression = document.getElementById('calc-expression');
  if (!display) return;

  let current = '0', expr = '', justEvaled = false;

  function updateDisplay() {
    display.textContent    = current;
    expression.textContent = expr;
  }

  function calcInput(val) {
    if (justEvaled && /[0-9.]/.test(val)) { current = ''; expr = ''; }
    justEvaled = false;

    if (val === 'C') {
      current = '0'; expr = ''; updateDisplay(); return;
    }
    if (val === '±') {
      current = String(-parseFloat(current) || 0); updateDisplay(); return;
    }
    if (val === '%') {
      current = String(parseFloat(current) / 100); updateDisplay(); return;
    }
    if (val === '=') {
      try {
        // Safe eval using Function
        const result = Function('"use strict"; return (' + expr + current + ')')();
        expr = expr + current + ' =';
        current = String(parseFloat(result.toFixed(10)));
        justEvaled = true;
      } catch {
        current = 'Error';
      }
      updateDisplay(); return;
    }
    if (['+', '-', '×', '÷'].includes(val)) {
      const opMap = { '×': '*', '÷': '/' };
      expr += current + (opMap[val] || val);
      current = '';
      updateDisplay(); return;
    }
    if (val === '.' && current.includes('.')) return;
    if (current === '0' && val !== '.') current = val;
    else current += val;
    updateDisplay();
  }

  // Bind buttons
  document.querySelectorAll('.calc-btn').forEach(btn => {
    btn.addEventListener('click', () => calcInput(btn.dataset.val));
  });

  // Keyboard support
  document.addEventListener('keydown', e => {
    const map = {
      '0':'0','1':'1','2':'2','3':'3','4':'4',
      '5':'5','6':'6','7':'7','8':'8','9':'9',
      '.':'.','Enter':'=','Backspace':'C',
      '+':'+','-':'-','*':'×','/':'÷','%':'%'
    };
    if (map[e.key] && display) { e.preventDefault(); calcInput(map[e.key]); }
  });
})();

/* ============================================================
   JAVASCRIPT PAGE — Theme Switcher
   ============================================================ */
(function () {
  const btns = document.querySelectorAll('.theme-btn');
  const box  = document.getElementById('theme-demo-box');
  if (!btns.length || !box) return;

  const themes = {
    dark:  { bg: '#1E293B', color: '#F1F5F9', border: '#2D3F55', name: 'Dark Mode' },
    light: { bg: '#F8FAFC', color: '#0F172A', border: '#E2E8F0', name: 'Light Mode' },
    ocean: { bg: '#0C2340', color: '#E0F0FF', border: '#1B3A5E', name: 'Ocean Mode' },
  };

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const t = themes[btn.dataset.theme];
      if (!t) return;
      box.style.background   = t.bg;
      box.style.color        = t.color;
      box.style.border       = `1px solid ${t.border}`;
      box.querySelector('#theme-label').textContent = t.name + ' Applied!';
    });
  });
})();

/* ============================================================
   JAVASCRIPT PAGE — To-Do List
   ============================================================ */
(function () {
  const input  = document.getElementById('todo-input');
  const addBtn = document.getElementById('todo-add');
  const list   = document.getElementById('todo-list');
  if (!input || !addBtn || !list) return;

  let items = [
    { id: 1, text: 'Learn HTML structure', done: true  },
    { id: 2, text: 'Style with CSS Flexbox', done: true },
    { id: 3, text: 'Build a JavaScript app', done: false },
  ];

  function render() {
    list.innerHTML = '';
    items.forEach(item => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (item.done ? ' done' : '');
      li.innerHTML = `
        <input type="checkbox" ${item.done ? 'checked' : ''} aria-label="Toggle done">
        <span>${item.text}</span>
        <button class="todo-del" aria-label="Delete task"><i class="fa-solid fa-xmark"></i></button>
      `;
      li.querySelector('input').addEventListener('change', () => {
        item.done = !item.done; render();
      });
      li.querySelector('.todo-del').addEventListener('click', () => {
        items = items.filter(i => i.id !== item.id); render();
      });
      list.appendChild(li);
    });
  }

  function addItem() {
    const text = input.value.trim();
    if (!text) return;
    items.push({ id: Date.now(), text, done: false });
    input.value = '';
    render();
  }

  addBtn.addEventListener('click', addItem);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') addItem(); });
  render();
})();

/* ============================================================
   HTML PAGE — Live Form Demo
   ============================================================ */
(function () {
  const form = document.getElementById('html-demo-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = form.querySelector('#demo-name').value.trim();
    const skill = form.querySelector('#demo-skill').value;
    const out   = document.getElementById('html-demo-output');
    if (out) {
      out.textContent = `✓ Submitted — Name: "${name}", Skill: "${skill}"`;
    }
  });
})();

/* ============================================================
   CSS PAGE — Interactive controls
   ============================================================ */
(function () {
  // Flexbox direction toggle
  const dirBtns = document.querySelectorAll('.flex-dir-btn');
  const flexBox = document.getElementById('flex-live');
  if (dirBtns.length && flexBox) {
    dirBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        dirBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        flexBox.style.flexDirection = btn.dataset.dir;
      });
    });
  }

  // CSS animation toggle
  const animBtn = document.getElementById('anim-toggle');
  const animEl  = document.getElementById('anim-box');
  if (animBtn && animEl) {
    animBtn.addEventListener('click', () => {
      animEl.classList.toggle('running');
      animBtn.textContent = animEl.classList.contains('running') ? 'Pause Animation' : 'Play Animation';
    });
  }
})();

/* ============================================================
   FULLSTACK PAGE — Simple front-back demo
   ============================================================ */
(function () {
  const btn = document.getElementById('fs-demo-btn');
  const out = document.getElementById('fs-demo-output');
  if (!btn || !out) return;

  const fakeUsers = [
    { id: 1, name: 'Alice Johnson',  role: 'Frontend Developer',  stack: 'React · CSS · HTML' },
    { id: 2, name: 'Bob Martinez',   role: 'Backend Developer',   stack: 'Node.js · SQL · REST' },
    { id: 3, name: 'Carol Wei',      role: 'Full Stack Developer', stack: 'Vue · Django · PostgreSQL' },
    { id: 4, name: 'Dane Okafor',    role: 'DevOps Engineer',      stack: 'Docker · Kubernetes · CI/CD' },
  ];

  let loaded = false;
  btn.addEventListener('click', () => {
    if (loaded) { out.innerHTML = ''; loaded = false; btn.textContent = 'Fetch Team Data'; return; }

    out.innerHTML = '<p style="color:var(--text-muted);font-family:var(--font-mono);font-size:.85rem;">⏳ Sending GET /api/team …</p>';
    btn.disabled = true;

    setTimeout(() => {
      const rows = fakeUsers.map(u => `
        <tr>
          <td>${u.id}</td>
          <td><strong>${u.name}</strong></td>
          <td>${u.role}</td>
          <td><span style="font-family:var(--font-mono);font-size:.78rem;color:var(--sky)">${u.stack}</span></td>
        </tr>`).join('');

      out.innerHTML = `
        <div style="font-family:var(--font-mono);font-size:.78rem;color:var(--emerald);margin-bottom:.75rem">
          ✓ 200 OK — Response received in 142ms
        </div>
        <div style="overflow-x:auto">
          <table class="styled-table" style="font-size:.85rem">
            <thead><tr><th>#</th><th>Name</th><th>Role</th><th>Tech Stack</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
      loaded = true;
      btn.textContent = 'Clear Response';
      btn.disabled = false;
    }, 900);
  });
})();

/* ============================================================
   BOOTSTRAP PAGE — Modal demo (vanilla)
   ============================================================ */
(function () {
  const openBtn  = document.getElementById('modal-open');
  const closeBtn = document.getElementById('modal-close');
  const modal    = document.getElementById('bs-modal-demo');
  if (!openBtn || !modal) return;

  openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('modal-visible'), 10);
  });

  function closeModal() {
    modal.classList.remove('modal-visible');
    setTimeout(() => { modal.style.display = 'none'; }, 260);
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
})();