const state = {
  page: "landing",
  dark: localStorage.getItem("studystreak-theme") === "dark",
  authMode: "login",
  selectedDate: 12,
  tasks: [
    {
      id: 1,
      title: "Algebra worksheet: quadratic graphs",
      subject: "Math",
      icon: "Calculator",
      color: "#6366F1",
      priority: "High",
      dueDate: "May 26",
      dueTime: "6:30 PM",
      status: "today",
      notes: "Review vertex form and upload notebook scan.",
      reminder: "1 hour before",
      done: false
    },
    {
      id: 2,
      title: "Biology lab reflection",
      subject: "Science",
      icon: "Atom",
      color: "#22C55E",
      priority: "Medium",
      dueDate: "May 27",
      dueTime: "9:00 AM",
      status: "upcoming",
      notes: "Include photosynthesis data table.",
      reminder: "1 day before",
      done: false
    },
    {
      id: 3,
      title: "History primary source notes",
      subject: "History",
      icon: "Book",
      color: "#F59E0B",
      priority: "Low",
      dueDate: "May 29",
      dueTime: "4:00 PM",
      status: "upcoming",
      notes: "Add two questions for class discussion.",
      reminder: "Custom: 7:30 PM",
      done: true
    },
    {
      id: 4,
      title: "English essay outline",
      subject: "English",
      icon: "Pen",
      color: "#8B5CF6",
      priority: "High",
      dueDate: "May 30",
      dueTime: "11:59 PM",
      status: "later",
      notes: "Draft thesis and three evidence points.",
      reminder: "Recurring weekly",
      done: false
    }
  ]
};

const icons = {
  Home: '<svg viewBox="0 0 24 24"><path d="M3 10.8 12 3l9 7.8v9.7a.5.5 0 0 1-.5.5H15v-6H9v6H3.5a.5.5 0 0 1-.5-.5z"/></svg>',
  Layout: '<svg viewBox="0 0 24 24"><path d="M4 5h7v6H4zm9 0h7v14h-7zM4 13h7v6H4z"/></svg>',
  Check: '<svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg>',
  Calendar: '<svg viewBox="0 0 24 24"><path d="M7 3v4m10-4v4M4 9h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg>',
  Chart: '<svg viewBox="0 0 24 24"><path d="M4 19V5m0 14h16M8 16v-4m4 4V8m4 8v-6"/></svg>',
  Settings: '<svg viewBox="0 0 24 24"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1-2 3.4-.2-.1a1.7 1.7 0 0 0-1.8.1l-.6.3a1.7 1.7 0 0 0-1 1.5V22h-4v-.1a1.7 1.7 0 0 0-1-1.5l-.6-.3a1.7 1.7 0 0 0-1.8-.1l-.2.1-2-3.4.1-.1A1.7 1.7 0 0 0 4.6 15l-.1-.7A1.7 1.7 0 0 0 3 13H3V9h.1a1.7 1.7 0 0 0 1.5-1.2l.1-.6a1.7 1.7 0 0 0-.3-1.8l-.1-.1 2-3.4.2.1a1.7 1.7 0 0 0 1.8-.1l.6-.3A1.7 1.7 0 0 0 10 0h4v.1a1.7 1.7 0 0 0 1 1.5l.6.3a1.7 1.7 0 0 0 1.8.1l.2-.1 2 3.4-.1.1a1.7 1.7 0 0 0-.3 1.8l.1.6A1.7 1.7 0 0 0 21 9h.1v4H21a1.7 1.7 0 0 0-1.5 1.2z"/></svg>',
  Plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  Moon: '<svg viewBox="0 0 24 24"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5z"/></svg>',
  Sun: '<svg viewBox="0 0 24 24"><path d="M12 4V2m0 20v-2m8-8h2M2 12h2m14.4-6.4 1.4-1.4M4.2 19.8l1.4-1.4m12.8 0 1.4 1.4M4.2 4.2l1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/></svg>',
  Bell: '<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  Trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16m-2 0-.8 13H6.8L6 7m3 0V4h6v3"/></svg>',
  Edit: '<svg viewBox="0 0 24 24"><path d="m4 20 4.5-1 10-10-3.5-3.5-10 10zM14.5 6l3.5 3.5"/></svg>',
  Drag: '<svg viewBox="0 0 24 24"><path d="M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01"/></svg>',
  Timer: '<svg viewBox="0 0 24 24"><path d="M10 2h4m-2 8v4l3 2m4-6a8 8 0 1 1-2.3-5.7L19 2"/></svg>',
  User: '<svg viewBox="0 0 24 24"><path d="M20 21a8 8 0 0 0-16 0m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/></svg>'
};

const navItems = [
  ["dashboard", "Dashboard", "Layout"],
  ["tasks", "Homework", "Check"],
  ["calendar", "Calendar", "Calendar"],
  ["analytics", "Analytics", "Chart"],
  ["settings", "Profile", "Settings"]
];

function icon(name) {
  return `<span class="svg-icon" aria-hidden="true">${icons[name] || icons.Check}</span>`;
}

function setPage(page) {
  state.page = page;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toast(message) {
  const el = document.querySelector(".toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

function toggleTheme() {
  state.dark = !state.dark;
  localStorage.setItem("studystreak-theme", state.dark ? "dark" : "light");
  render();
}

function shell(pageHtml) {
  return `
    <header class="topbar">
      <button class="brand mini-clear" onclick="setPage('landing')" aria-label="StudyStreak home">
        <span class="brand-mark">S</span><span>StudyStreak</span>
      </button>
      <nav class="nav-tabs" aria-label="Primary navigation">
        <button class="${state.page === "landing" ? "active" : ""}" onclick="setPage('landing')">Home</button>
        ${navItems.map(([id, label]) => `<button class="${state.page === id ? "active" : ""}" onclick="setPage('${id}')">${label}</button>`).join("")}
      </nav>
      <div class="top-actions">
        <button class="icon-btn" onclick="toggleTheme()" aria-label="Toggle dark mode">${icon(state.dark ? "Sun" : "Moon")}</button>
        <button class="icon-btn" onclick="requestNotify()" aria-label="Enable notifications">${icon("Bell")}</button>
        <button class="btn primary" onclick="setPage('auth')">Sign in</button>
      </div>
    </header>
    ${pageHtml}
    <nav class="mobile-nav" aria-label="Mobile navigation">
      ${navItems.map(([id, label, iconName]) => `<button class="${state.page === id ? "active" : ""}" onclick="setPage('${id}')" aria-label="${label}">${icon(iconName)}</button>`).join("")}
    </nav>
    <button class="fab" onclick="openTaskModal()" aria-label="Quick add assignment">${icon("Plus")}</button>
    <div class="modal" id="taskModal" role="dialog" aria-modal="true" aria-label="Add assignment"></div>
    <div class="toast" role="status" aria-live="polite"></div>
  `;
}

function landing() {
  return shell(`
    <main>
      <section class="hero">
        <div class="hero-content">
          <span class="eyebrow">${icon("Bell")} Smart deadlines, calmer study days</span>
          <h1>StudyStreak</h1>
          <p>A polished homework planner that blends task management, reminders, streak tracking, Pomodoro focus, notes, and productivity analytics for students who want school to feel organized instead of overwhelming.</p>
          <div class="hero-actions">
            <button class="btn primary" onclick="setPage('dashboard')">${icon("Layout")} Open dashboard</button>
            <button class="btn" onclick="setPage('tasks')">${icon("Plus")} Add homework</button>
          </div>
        </div>
      </section>
      <section class="landing-section">
        <div class="section">
          <div class="page-head">
            <div><p class="subtle">Feature showcase</p><h2>Everything students need in one calm workspace</h2></div>
            <button class="btn" onclick="setPage('analytics')">${icon("Chart")} View insights</button>
          </div>
          <div class="grid cols-4">
            ${feature("Check", "Planner", "Add, edit, complete, organize, and drag assignments by priority or deadline.")}
            ${feature("Bell", "Reminders", "Push notification controls, email reminder UI, snooze, recurring reminders, and custom timing.")}
            ${feature("Timer", "Focus tools", "Pomodoro timer, focus mode, study quotes, notes, and daily focus prompts.")}
            ${feature("Chart", "Analytics", "Study hours, completion stats, subject productivity, streak history, and weekly insights.")}
          </div>
        </div>
      </section>
      <section class="landing-section">
        <div class="section grid cols-3">
          ${stat("92%", "Assignments finished on time", "#22C55E")}
          ${stat("14k", "Study sessions planned this month", "#6366F1")}
          ${stat("4.8/5", "Average student rating", "#F59E0B")}
        </div>
      </section>
      <section class="landing-section">
        <div class="section">
          <div class="page-head"><div><p class="subtle">Loved by busy students</p><h2>Built for momentum without distraction</h2></div></div>
          <div class="grid cols-3">
            ${testimonial("Maya, grade 9", "The streaks make studying feel rewarding, and the calendar finally shows what is actually urgent.")}
            ${testimonial("Andre, college freshman", "I use the Pomodoro and notes side by side. It feels cleaner than my old task app.")}
            ${testimonial("Lina, grade 7", "The reminders are simple. I can snooze one thing without losing the whole plan.")}
          </div>
        </div>
      </section>
      <section class="landing-section">
        <div class="section">
          <div class="page-head"><div><p class="subtle">Pricing</p><h2>Start free, upgrade when your workload grows</h2></div></div>
          <div class="grid cols-3">
            ${price("Starter", "$0", "Planner, streaks, calendar, and basic reminders.", false)}
            ${price("Plus", "$4", "AI suggestions, sync, advanced analytics, and email reminders.", true)}
            ${price("School", "$12", "Class templates, shared calendars, and parent progress summaries.", false)}
          </div>
        </div>
      </section>
      <section class="landing-section">
        <div class="section faq">
          <div class="page-head"><div><p class="subtle">FAQ</p><h2>Questions students ask first</h2></div></div>
          ${faq("Does StudyStreak work offline?", "Yes. The offline support UI is included, and production builds would cache the app shell with a service worker.")}
          ${faq("Can reminders repeat?", "Yes. Assignments support one-hour, one-day, custom, and recurring reminders.")}
          ${faq("Is this distracting?", "The gamification is intentionally light: streaks, XP, and badges reward consistency without taking over the planner.")}
        </div>
      </section>
      <footer><strong>StudyStreak</strong><span>Instagram - TikTok - Discord - Help</span></footer>
    </main>
  `);
}

function dashboard() {
  const incomplete = state.tasks.filter(t => !t.done);
  return appShell(`
    <section class="page active">
      <div class="page-head">
        <div><p class="subtle">Good evening, Nidhila</p><h2>Your study plan is 74% complete today</h2></div>
        <div class="section-actions">
          <button class="btn success" onclick="toast('Focus mode started for 25 minutes')">${icon("Timer")} Start Pomodoro</button>
          <button class="btn" onclick="openTaskModal()">${icon("Plus")} Assignment</button>
        </div>
      </div>
      <div class="grid cols-4">
        ${stat("5.5h", "Study hours this week", "#6366F1", "+1.2h vs last week")}
        ${stat("12", "Tasks completed", "#22C55E", "3 due today")}
        ${stat("8", "Day streak", "#F59E0B", "7-day badge unlocked")}
        ${stat("640", "XP points", "#8B5CF6", "Level 6 Scholar")}
      </div>
      <div class="grid dashboard-layout" style="margin-top:1rem">
        <div class="grid">
          <div class="panel">
            <div class="panel-title"><h3>Productivity chart</h3><span class="tag">Weekly</span></div>
            ${barChart([3, 4.5, 2.2, 5, 4, 6, 5.5])}
          </div>
          <div class="panel">
            <div class="panel-title"><h3>Upcoming homework deadlines</h3><button class="mini-btn" onclick="setPage('tasks')">View all</button></div>
            <div class="task-list">${incomplete.slice(0, 3).map(taskCard).join("")}</div>
          </div>
        </div>
        <aside class="grid">
          <div class="panel focus-card">
            <div class="panel-title"><h3>Today's Focus</h3><span class="tag">High priority</span></div>
            <div class="progress-ring" style="--value:74"><span>74%</span></div>
            <strong>Finish algebra worksheet before dinner.</strong>
            <p class="subtle">AI suggestion: do 2 Pomodoro rounds, then review mistakes for 10 minutes.</p>
          </div>
          <div class="panel focus-card">
            <div class="flame">^</div>
            <h3 style="text-align:center;margin:.2rem 0">8 day streak</h3>
            <p class="subtle" style="text-align:center">You are one session away from a new weekly consistency record.</p>
            <div class="grid cols-3">
              <span class="tag">3-day</span><span class="tag">7-day</span><span class="tag">30-day</span>
            </div>
          </div>
          <div class="panel">
            <div class="panel-title"><h3>Study quote</h3><span class="tag">Daily</span></div>
            <p class="subtle">Small sessions stack into calm confidence.</p>
          </div>
        </aside>
      </div>
    </section>
  `);
}

function tasksPage() {
  return appShell(`
    <section class="page active">
      <div class="page-head">
        <div><p class="subtle">Homework planner</p><h2>Organize assignments by focus window</h2></div>
        <div class="section-actions">
          <select aria-label="Filter subject"><option>All subjects</option><option>Math</option><option>Science</option><option>English</option></select>
          <button class="btn primary" onclick="openTaskModal()">${icon("Plus")} Add assignment</button>
        </div>
      </div>
      <div class="grid planner-board">
        ${column("today", "Today", "High-energy tasks")}
        ${column("upcoming", "Upcoming", "Due this week")}
        ${column("later", "Later", "Plan ahead")}
      </div>
      <div class="grid cols-3" style="margin-top:1rem">
        ${reminderPanel()}
        ${pomodoroPanel()}
        ${notesPanel()}
      </div>
    </section>
  `);
}

function calendarPage() {
  const days = Array.from({ length: 35 }, (_, i) => i + 1);
  return appShell(`
    <section class="page active">
      <div class="page-head">
        <div><p class="subtle">Calendar view</p><h2>May 2026 deadlines and focus blocks</h2></div>
        <div class="section-actions"><button class="btn">Monthly</button><button class="btn">Weekly</button><button class="btn primary">Timeline</button></div>
      </div>
      <div class="grid cols-2">
        <div class="panel">
          <div class="calendar-grid">
            ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => `<strong class="subtle">${d}</strong>`).join("")}
            ${days.map(dayCell).join("")}
          </div>
        </div>
        <div class="panel">
          <div class="panel-title"><h3>Timeline schedule</h3><span class="tag">May ${state.selectedDate}</span></div>
          <div class="timeline">
            ${timeline("4:00 PM", "Pomodoro: algebra practice", "#6366F1")}
            ${timeline("5:10 PM", "Biology lab notes review", "#22C55E")}
            ${timeline("7:30 PM", "Custom reminder: English outline", "#8B5CF6")}
            ${timeline("8:00 PM", "Focus mode and notes cleanup", "#F59E0B")}
          </div>
        </div>
      </div>
    </section>
  `);
}

function analyticsPage() {
  return appShell(`
    <section class="page active">
      <div class="page-head">
        <div><p class="subtle">Analytics</p><h2>Weekly performance insights</h2></div>
        <button class="btn">${icon("Chart")} Export report</button>
      </div>
      <div class="grid cols-4">
        ${stat("87%", "Completion rate", "#22C55E", "+9% this week")}
        ${stat("31h", "Total study time", "#6366F1", "Across 18 sessions")}
        ${stat("Math", "Top subject", "#8B5CF6", "11 tasks completed")}
        ${stat("2", "At-risk deadlines", "#F59E0B", "Need reminders")}
      </div>
      <div class="grid cols-2" style="margin-top:1rem">
        <div class="panel"><div class="panel-title"><h3>Study hours tracking</h3><span class="tag">7 days</span></div>${barChart([2, 5, 4, 6, 3, 7, 4])}</div>
        <div class="panel"><div class="panel-title"><h3>Subject-wise productivity</h3><span class="tag">Live</span></div>${subjectBars()}</div>
        <div class="panel"><div class="panel-title"><h3>Streak history graph</h3><span class="tag">Consistency</span></div>${barChart([1, 1, 1, 0.4, 1, 1, 1, 1])}</div>
        <div class="panel"><div class="panel-title"><h3>AI-powered study suggestions</h3><span class="tag">Smart</span></div><p class="subtle">Schedule Science before English tomorrow. Your Science completion dips after 8 PM, while writing tasks perform better later.</p><br><button class="btn primary">Apply suggested plan</button></div>
      </div>
    </section>
  `);
}

function settingsPage() {
  return appShell(`
    <section class="page active">
      <div class="page-head"><div><p class="subtle">Settings and profile</p><h2>Customize your StudyStreak workspace</h2></div></div>
      <div class="grid cols-2">
        <div class="panel">
          <div class="panel-title"><h3>Profile customization</h3>${icon("User")}</div>
          <div class="field"><label>Display name</label><input value="Nidhila" /></div>
          <div class="field"><label>Grade or year</label><input value="Grade 10" /></div>
          <div class="field"><label>Favorite focus color</label><select><option>Indigo</option><option>Violet</option><option>Green</option></select></div>
          <button class="btn primary" onclick="toast('Profile saved')">Save profile</button>
        </div>
        <div class="panel">
          <div class="panel-title"><h3>Reminder system</h3>${icon("Bell")}</div>
          <label class="tag"><input type="checkbox" checked /> Browser push notifications</label><br><br>
          <label class="tag"><input type="checkbox" checked /> Email reminder integration</label><br><br>
          <label class="tag"><input type="checkbox" /> Sync across devices</label><br><br>
          <label class="tag"><input type="checkbox" checked /> Offline support</label><br><br>
          <button class="btn" onclick="requestNotify()">Test notification</button>
        </div>
        <div class="panel">
          <div class="panel-title"><h3>Authentication</h3><span class="tag">Firebase/Auth0-ready UI</span></div>
          <p class="subtle">Sign up, login, Google authentication, forgot password, and account settings flows are represented in the interface.</p><br>
          <button class="btn primary" onclick="setPage('auth')">Open auth flow</button>
        </div>
        <div class="panel">
          <div class="panel-title"><h3>Skeleton loaders</h3><span class="tag">Performance</span></div>
          <div class="skeleton" style="width:88%"></div><br><div class="skeleton" style="width:64%"></div><br><div class="skeleton" style="width:76%"></div>
        </div>
      </div>
    </section>
  `);
}

function authPage() {
  const isLogin = state.authMode === "login";
  return shell(`
    <main class="auth-wrap">
      <section class="auth-card">
        <div class="panel-title"><h2>${isLogin ? "Welcome back" : "Create your account"}</h2><span class="tag">Secure</span></div>
        <button class="btn" style="width:100%;margin-bottom:.85rem" onclick="toast('Google authentication UI ready')">Continue with Google</button>
        <div class="field"><label>Email</label><input type="email" placeholder="student@example.com" /></div>
        <div class="field"><label>Password</label><input type="password" placeholder="Minimum 8 characters" /></div>
        ${isLogin ? "" : `<div class="field"><label>Study goal</label><input placeholder="Finish homework before 8 PM" /></div>`}
        <button class="btn primary" style="width:100%" onclick="setPage('dashboard')">${isLogin ? "Log in" : "Sign up"}</button>
        <p class="subtle" style="text-align:center;margin-top:1rem">
          <button class="mini-btn" onclick="state.authMode='${isLogin ? "register" : "login"}'; render()">${isLogin ? "Create account" : "Already have an account?"}</button>
          <button class="mini-btn" onclick="toast('Password reset link UI opened')">Forgot password?</button>
        </p>
      </section>
    </main>
  `);
}

function appShell(content) {
  return shell(`
    <main class="main">
      <div class="shell">
        <aside class="sidebar">
          ${navItems.map(([id, label, iconName]) => `<button class="side-link ${state.page === id ? "active" : ""}" onclick="setPage('${id}')">${icon(iconName)} ${label}</button>`).join("")}
          <hr style="border:0;border-top:1px solid var(--line);margin:1rem 0">
          <button class="side-link" onclick="toast('Offline sync is healthy')">${icon("Bell")} Sync healthy</button>
          <button class="side-link" onclick="toast('25 minute focus session queued')">${icon("Timer")} Focus mode</button>
        </aside>
        <div class="content">${content}</div>
      </div>
    </main>
  `);
}

function feature(iconName, title, text) {
  return `<article class="panel"><div class="feature-icon">${icon(iconName)}</div><h3>${title}</h3><p class="subtle">${text}</p></article>`;
}

function stat(value, label, color, note = "") {
  return `<article class="stat-card" style="--bar:${color}"><span class="stat-label">${label}</span><span class="stat-value">${value}</span>${note ? `<div class="stat-note">${note}</div>` : ""}</article>`;
}

function testimonial(name, text) {
  return `<article class="testimonial"><p>"${text}"</p><strong>${name}</strong></article>`;
}

function price(name, amount, text, featured) {
  return `<article class="pricing-card ${featured ? "featured" : ""}"><span class="tag">${featured ? "Most popular" : "Plan"}</span><h3>${name}</h3><div class="price">${amount}<small>/mo</small></div><p class="subtle">${text}</p><br><button class="btn ${featured ? "primary" : ""}">Choose ${name}</button></article>`;
}

function faq(question, answer) {
  return `<details><summary>${question}</summary><p class="subtle">${answer}</p></details>`;
}

function barChart(values) {
  const labels = ["M", "T", "W", "T", "F", "S", "S", "M"];
  const max = Math.max(...values);
  return `<div class="chart">${values.map((value, index) => `<div class="bar-wrap"><div class="bar" style="height:${Math.max(12, (value / max) * 180)}px"></div><span>${labels[index]}</span></div>`).join("")}</div>`;
}

function subjectBars() {
  const data = [
    ["Math", 88, "#6366F1"],
    ["Science", 72, "#22C55E"],
    ["English", 66, "#8B5CF6"],
    ["History", 54, "#F59E0B"]
  ];
  return data.map(([name, value, color]) => `<div style="margin:.85rem 0"><div class="panel-title"><strong>${name}</strong><span class="tag">${value}%</span></div><div style="height:.75rem;background:rgba(148,163,184,.18);border-radius:999px;overflow:hidden"><div style="height:100%;width:${value}%;background:${color};border-radius:999px"></div></div></div>`).join("");
}

function taskCard(task) {
  return `
    <article class="task-card ${task.done ? "done" : ""}" draggable="true" ondragstart="dragTask(event, ${task.id})">
      <input class="task-check" type="checkbox" ${task.done ? "checked" : ""} onchange="toggleDone(${task.id})" aria-label="Mark ${task.title} complete" />
      <div>
        <div class="task-title">${task.title}</div>
        <div class="task-meta">
          <span class="tag"><span class="subject-dot" style="--subject:${task.color}"></span>${task.subject}</span>
          <span class="tag priority-${task.priority.toLowerCase()}">${task.priority}</span>
          <span class="tag">${task.dueDate} - ${task.dueTime}</span>
          <span class="tag">${task.reminder}</span>
        </div>
        <p class="subtle" style="margin-top:.45rem">${task.notes}</p>
      </div>
      <div class="task-actions">
        <button class="mini-btn" onclick="editTask(${task.id})" aria-label="Edit ${task.title}">${icon("Edit")}</button>
        <button class="mini-btn" onclick="deleteTask(${task.id})" aria-label="Delete ${task.title}">${icon("Trash")}</button>
        <button class="mini-btn" title="Drag assignment">${icon("Drag")}</button>
      </div>
    </article>
  `;
}

function column(status, title, subtitle) {
  const tasks = state.tasks.filter(task => task.status === status);
  return `<section class="panel column"><div class="column-head"><div><strong>${title}</strong><p class="subtle">${subtitle}</p></div><span class="tag">${tasks.length}</span></div><div class="drop-zone" ondragover="event.preventDefault(); this.classList.add('drag-over')" ondragleave="this.classList.remove('drag-over')" ondrop="dropTask(event, '${status}')">${tasks.map(taskCard).join("")}</div></section>`;
}

function reminderPanel() {
  return `<div class="panel"><div class="panel-title"><h3>Smart reminders</h3>${icon("Bell")}</div><p class="subtle">1 hour before, 1 day before, custom reminders, snooze, recurring homework, browser push, and email integration UI.</p><br><button class="btn" onclick="toast('Reminder snoozed for 15 minutes')">Snooze reminder</button></div>`;
}

function pomodoroPanel() {
  return `<div class="panel"><div class="panel-title"><h3>Pomodoro timer</h3>${icon("Timer")}</div><div class="stat-value">25:00</div><p class="subtle">Focus mode dims distractions and keeps the next assignment ready.</p><br><button class="btn success" onclick="toast('Pomodoro started')">Start focus</button></div>`;
}

function notesPanel() {
  return `<div class="panel"><div class="panel-title"><h3>Notes and resources</h3><span class="tag">Attach</span></div><div class="field"><textarea rows="5">Paste links, rubric notes, or teacher resources here.</textarea></div><button class="btn" onclick="toast('Notes saved')">Save notes</button></div>`;
}

function dayCell(day) {
  const events = state.tasks.filter((_, index) => (day + index) % 9 === 0 || day === 26 + index);
  return `<button class="day ${state.selectedDate === day ? "selected" : ""}" onclick="state.selectedDate=${day}; render()"><strong>${day}</strong>${events.map(task => `<span class="calendar-pill" style="background:${task.color}">${task.subject}</span>`).join("")}</button>`;
}

function timeline(time, title, color) {
  return `<div class="timeline-item"><div class="timeline-time">${time}</div><div class="timeline-body" style="border-color:${color}"><strong>${title}</strong><p class="subtle">Reminder, notes, and completion tracking are linked.</p></div></div>`;
}

function openTaskModal(task = null) {
  const modal = document.getElementById("taskModal");
  if (!modal) return;
  modal.innerHTML = `
    <form class="modal-panel" onsubmit="saveTask(event, ${task ? task.id : "null"})">
      <div class="panel-title"><h3>${task ? "Edit assignment" : "Add assignment"}</h3><button type="button" class="mini-btn" onclick="closeTaskModal()">Close</button></div>
      <div class="field"><label>Title</label><input name="title" required value="${task ? task.title : ""}" placeholder="Chapter 6 review questions" /></div>
      <div class="form-row">
        <div class="field" style="flex:1"><label>Subject</label><select name="subject"><option>Math</option><option>Science</option><option>English</option><option>History</option></select></div>
        <div class="field" style="flex:1"><label>Priority</label><select name="priority"><option>High</option><option>Medium</option><option>Low</option></select></div>
      </div>
      <div class="form-row">
        <div class="field" style="flex:1"><label>Due date</label><input name="dueDate" value="${task ? task.dueDate : "May 31"}" /></div>
        <div class="field" style="flex:1"><label>Due time</label><input name="dueTime" value="${task ? task.dueTime : "5:00 PM"}" /></div>
      </div>
      <div class="field"><label>Reminder</label><select name="reminder"><option>1 hour before</option><option>1 day before</option><option>Custom reminder</option><option>Recurring weekly</option></select></div>
      <div class="field"><label>Notes/resources</label><textarea name="notes" rows="4" placeholder="Add links, teacher notes, or rubric details">${task ? task.notes : ""}</textarea></div>
      <button class="btn primary" style="width:100%">Save assignment</button>
    </form>
  `;
  modal.classList.add("open");
}

function closeTaskModal() {
  document.getElementById("taskModal")?.classList.remove("open");
}

function saveTask(event, id) {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = data.get("subject");
  const palette = { Math: "#6366F1", Science: "#22C55E", English: "#8B5CF6", History: "#F59E0B" };
  const payload = {
    id: id || Date.now(),
    title: data.get("title"),
    subject,
    color: palette[subject] || "#6366F1",
    priority: data.get("priority"),
    dueDate: data.get("dueDate"),
    dueTime: data.get("dueTime"),
    reminder: data.get("reminder"),
    notes: data.get("notes") || "No notes attached yet.",
    status: "today",
    done: false
  };
  if (id) state.tasks = state.tasks.map(task => task.id === id ? { ...task, ...payload, id } : task);
  else state.tasks.unshift(payload);
  closeTaskModal();
  render();
  toast("Assignment saved");
}

function editTask(id) {
  const task = state.tasks.find(item => item.id === id);
  openTaskModal(task);
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(task => task.id !== id);
  render();
  toast("Assignment deleted");
}

function toggleDone(id) {
  state.tasks = state.tasks.map(task => task.id === id ? { ...task, done: !task.done } : task);
  render();
  toast("Progress updated");
}

function dragTask(event, id) {
  event.dataTransfer.setData("text/plain", String(id));
}

function dropTask(event, status) {
  event.preventDefault();
  const id = Number(event.dataTransfer.getData("text/plain"));
  state.tasks = state.tasks.map(task => task.id === id ? { ...task, status } : task);
  render();
  toast("Assignment moved");
}

function requestNotify() {
  if (!("Notification" in window)) {
    toast("Notifications are not supported in this browser");
    return;
  }
  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      new Notification("StudyStreak reminder", { body: "Algebra worksheet is due in 1 hour." });
    }
    toast(permission === "granted" ? "Push notification sent" : "Notification permission not enabled");
  });
}

function render() {
  document.documentElement.classList.toggle("dark", state.dark);
  const routes = {
    landing,
    dashboard,
    tasks: tasksPage,
    calendar: calendarPage,
    analytics: analyticsPage,
    settings: settingsPage,
    auth: authPage
  };
  document.getElementById("app").innerHTML = (routes[state.page] || landing)();
}

render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      console.info("StudyStreak offline support will activate when served from a supported local origin.");
    });
  });
}
