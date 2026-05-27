const state = {
  page: "landing",
  dark: localStorage.getItem("studystreak-theme") === "dark",
  authMode: "login",
  selectedDate: "2026-05-26",
  visibleMonth: "2026-05",
  subjectFilter: "All subjects",
  calendarMode: "Monthly",
  profile: {
    name: "Nidhila",
    grade: "Grade 10",
    color: "Indigo",
    goal: "Finish homework before 8 PM"
  },
  settings: {
    push: true,
    email: true,
    sync: false,
    offline: true,
    focusMinutes: 25
  },
  studySessions: [
    { id: 101, date: "2026-05-24", subject: "Math", minutes: 45 },
    { id: 102, date: "2026-05-25", subject: "Science", minutes: 30 },
    { id: 103, date: "2026-05-26", subject: "Math", minutes: 50 },
    { id: 104, date: "2026-05-27", subject: "English", minutes: 35 }
  ],
  tasks: [
    {
      id: 1,
      title: "Algebra worksheet: quadratic graphs",
      subject: "Math",
      icon: "Calculator",
      color: "#6366F1",
      priority: "High",
      dueDate: "2026-05-26",
      dueTime: "18:30",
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
      dueDate: "2026-05-27",
      dueTime: "09:00",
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
      dueDate: "2026-05-29",
      dueTime: "16:00",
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
      dueDate: "2026-05-30",
      dueTime: "23:59",
      status: "later",
      notes: "Draft thesis and three evidence points.",
      reminder: "Recurring weekly",
      done: false
    }
  ]
};

const persisted = readSavedState();
if (persisted) {
  Object.assign(state, persisted, {
    page: state.page,
    authMode: state.authMode,
    dark: localStorage.getItem("studystreak-theme") === "dark"
  });
}
state.tasks = state.tasks.map(normalizeTask);
state.visibleMonth = state.visibleMonth || state.selectedDate.slice(0, 7);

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

function readSavedState() {
  try {
    return JSON.parse(localStorage.getItem("studystreak-data") || "null");
  } catch {
    return null;
  }
}

function saveState() {
  localStorage.setItem("studystreak-data", JSON.stringify({
    selectedDate: state.selectedDate,
    visibleMonth: state.visibleMonth,
    subjectFilter: state.subjectFilter,
    calendarMode: state.calendarMode,
    profile: state.profile,
    settings: state.settings,
    studySessions: state.studySessions,
    tasks: state.tasks
  }));
}

function normalizeTask(task) {
  const dateDigits = String(task.dueDate || "").match(/\d{1,2}$/);
  const dueDate = /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || "")
    ? task.dueDate
    : `2026-05-${String(Number(dateDigits?.[0]) || 31).padStart(2, "0")}`;
  const timeMatch = String(task.dueTime || "").match(/^(\d{1,2}):(\d{2})(?:\s?(AM|PM))?$/i);
  let dueTime = "17:00";
  if (timeMatch) {
    let hour = Number(timeMatch[1]);
    const minute = timeMatch[2];
    const suffix = timeMatch[3]?.toUpperCase();
    if (suffix === "PM" && hour < 12) hour += 12;
    if (suffix === "AM" && hour === 12) hour = 0;
    dueTime = `${String(hour).padStart(2, "0")}:${minute}`;
  }
  return { ...task, dueDate, dueTime, status: task.status || statusForDate(dueDate) };
}

function displayDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function displayTime(time) {
  const [hour, minute] = time.split(":").map(Number);
  return new Date(2026, 0, 1, hour, minute).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

function parseIsoDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function dateForDay(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function visibleMonthParts() {
  const [year, month] = state.visibleMonth.split("-").map(Number);
  return { year, monthIndex: month - 1 };
}

function monthLabel(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function monthCells(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingBlanks = (firstDay.getDay() + 6) % 7;
  const cells = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1)
  ];
  const trailingBlanks = (7 - (cells.length % 7)) % 7;
  return [...cells, ...Array.from({ length: trailingBlanks }, () => null)];
}

function dayFromDate(isoDate) {
  return Number(isoDate.split("-")[2]);
}

function statusForDate(isoDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = parseIsoDate(isoDate);
  due.setHours(0, 0, 0, 0);
  const diffDays = Math.round((due - today) / 86400000);
  if (diffDays <= 0) return "today";
  if (diffDays <= 7) return "upcoming";
  return "later";
}

function filteredTasks() {
  return state.tasks.filter(task => state.subjectFilter === "All subjects" || task.subject === state.subjectFilter);
}

function subjectColor(subject) {
  return { Math: "#6366F1", Science: "#22C55E", English: "#8B5CF6", History: "#F59E0B" }[subject] || "#6366F1";
}

function weekDates(anchorIso = state.selectedDate) {
  const anchor = parseIsoDate(anchorIso);
  const mondayOffset = (anchor.getDay() + 6) % 7;
  const monday = new Date(anchor);
  monday.setDate(anchor.getDate() - mondayOffset);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  });
}

function analyticsData() {
  const tasks = state.tasks;
  const sessions = state.studySessions || [];
  const completed = tasks.filter(task => task.done).length;
  const completionRate = Math.round((completed / Math.max(tasks.length, 1)) * 100);
  const totalMinutes = sessions.reduce((sum, session) => sum + Number(session.minutes || 0), 0);
  const totalHours = totalMinutes / 60;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const atRisk = tasks.filter(task => {
    if (task.done) return false;
    const due = parseIsoDate(task.dueDate);
    due.setHours(0, 0, 0, 0);
    const diffDays = Math.round((due - today) / 86400000);
    return diffDays <= 2 || task.priority === "High";
  }).length;
  const subjects = [...new Set([...tasks.map(task => task.subject), ...sessions.map(session => session.subject)])];
  const subjectStats = subjects.map(subject => {
    const subjectTasks = tasks.filter(task => task.subject === subject);
    const subjectCompleted = subjectTasks.filter(task => task.done).length;
    const minutes = sessions.filter(session => session.subject === subject).reduce((sum, session) => sum + Number(session.minutes || 0), 0);
    const productivity = Math.round(((subjectCompleted / Math.max(subjectTasks.length, 1)) * 60) + Math.min(40, minutes / 6));
    return {
      subject,
      color: subjectColor(subject),
      tasks: subjectTasks.length,
      completed: subjectCompleted,
      minutes,
      productivity: Math.min(100, productivity)
    };
  }).sort((a, b) => b.productivity - a.productivity);
  const week = weekDates();
  const studyByDay = week.map(date => sessions.filter(session => session.date === date).reduce((sum, session) => sum + Number(session.minutes || 0), 0) / 60);
  const completionByDay = week.map(date => tasks.some(task => task.dueDate === date && task.done) || sessions.some(session => session.date === date) ? 1 : 0);
  const topSubject = subjectStats[0]?.subject || "None";
  return { completionRate, totalHours, totalSessions: sessions.length, atRisk, subjectStats, studyByDay, completionByDay, topSubject };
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
  const completed = state.tasks.filter(t => t.done).length;
  const progress = Math.round((completed / Math.max(state.tasks.length, 1)) * 100);
  const selectedDayTasks = state.tasks.filter(task => task.dueDate === state.selectedDate);
  return appShell(`
    <section class="page active">
      <div class="page-head">
        <div><p class="subtle">Good evening, ${state.profile.name}</p><h2>Your study plan is ${progress}% complete today</h2></div>
        <div class="section-actions">
          <button class="btn success" onclick="toast('Focus mode started for ${state.settings.focusMinutes} minutes')">${icon("Timer")} Start Pomodoro</button>
          <button class="btn" onclick="openTaskModal()">${icon("Plus")} Assignment</button>
        </div>
      </div>
      <div class="grid cols-4">
        ${stat("5.5h", "Study hours this week", "#6366F1", "+1.2h vs last week")}
        ${stat(completed, "Tasks completed", "#22C55E", `${selectedDayTasks.length} due on selected day`)}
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
            <div class="progress-ring" style="--value:${progress}"><span>${progress}%</span></div>
            <strong>${incomplete[0]?.title || "All assignments are complete."}</strong>
            <p class="subtle">AI suggestion: use a ${state.settings.focusMinutes}-minute focus session, then review notes for 10 minutes.</p>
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
  const subjects = ["All subjects", "Math", "Science", "English", "History"];
  return appShell(`
    <section class="page active">
      <div class="page-head">
        <div><p class="subtle">Homework planner</p><h2>Organize assignments by focus window</h2></div>
        <div class="section-actions">
          <select aria-label="Filter subject" onchange="setSubjectFilter(this.value)">
            ${subjects.map(subject => `<option ${state.subjectFilter === subject ? "selected" : ""}>${subject}</option>`).join("")}
          </select>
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
  const { year, monthIndex } = visibleMonthParts();
  const days = monthCells(year, monthIndex);
  const selectedTasks = state.tasks
    .filter(task => task.dueDate === state.selectedDate)
    .sort((a, b) => a.dueTime.localeCompare(b.dueTime));
  return appShell(`
    <section class="page active">
      <div class="page-head">
        <div><p class="subtle">Calendar view</p><h2>${monthLabel(state.visibleMonth)} deadlines and focus blocks</h2></div>
        <div class="section-actions">
          <button class="btn" onclick="changeMonth(-1)">Previous</button>
          <input class="month-picker" type="month" value="${state.visibleMonth}" onchange="setVisibleMonth(this.value)" aria-label="Choose month and year" />
          <button class="btn" onclick="changeMonth(1)">Next</button>
          ${["Monthly", "Weekly", "Timeline"].map(mode => `<button class="btn ${state.calendarMode === mode ? "primary" : ""}" onclick="setCalendarMode('${mode}')">${mode}</button>`).join("")}
          <button class="btn success" onclick="openTaskModal(null, state.selectedDate)">${icon("Plus")} Add to ${displayDate(state.selectedDate)}</button>
        </div>
      </div>
      <div class="grid cols-2">
        <div class="panel">
          <div class="calendar-grid">
            ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => `<strong class="subtle">${d}</strong>`).join("")}
            ${days.map(day => dayCell(day, year, monthIndex)).join("")}
          </div>
        </div>
        <div class="panel">
          <div class="panel-title"><h3>${state.calendarMode} schedule</h3><span class="tag">${displayDate(state.selectedDate)}</span></div>
          ${selectedTasks.length ? `<div class="timeline">${selectedTasks.map(task => timeline(displayTime(task.dueTime), task.title, task.color, task)).join("")}</div>` : emptyDay()}
        </div>
      </div>
    </section>
  `);
}

function analyticsPage() {
  const data = analyticsData();
  return appShell(`
    <section class="page active">
      <div class="page-head">
        <div><p class="subtle">Analytics</p><h2>Insights based on your tasks and study sessions</h2></div>
        <button class="btn">${icon("Chart")} Export report</button>
      </div>
      <div class="grid cols-4">
        ${stat(`${data.completionRate}%`, "Completion rate", "#22C55E", `${state.tasks.filter(task => task.done).length}/${state.tasks.length} assignments done`)}
        ${stat(`${data.totalHours.toFixed(1)}h`, "Total study time", "#6366F1", `Across ${data.totalSessions} sessions`)}
        ${stat(data.topSubject, "Top subject", "#8B5CF6", "Best combined progress")}
        ${stat(data.atRisk, "At-risk deadlines", "#F59E0B", "Incomplete or high priority")}
      </div>
      <div class="grid cols-2" style="margin-top:1rem">
        <div class="panel"><div class="panel-title"><h3>Study hours tracking</h3><span class="tag">Selected week</span></div>${barChart(data.studyByDay, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])}</div>
        <div class="panel"><div class="panel-title"><h3>Subject-wise productivity</h3><span class="tag">From tasks + hours</span></div>${subjectBars(data.subjectStats)}</div>
        <div class="panel"><div class="panel-title"><h3>Consistency graph</h3><span class="tag">${data.completionByDay.filter(Boolean).length}/7 active days</span></div>${barChart(data.completionByDay, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])}</div>
        <div class="panel"><div class="panel-title"><h3>Log study session</h3><span class="tag">Updates analytics</span></div>${studySessionForm()}</div>
        <div class="panel"><div class="panel-title"><h3>AI-powered study suggestions</h3><span class="tag">Smart</span></div><p class="subtle">${studySuggestion(data)}</p><br><button class="btn primary" onclick="toast('Suggested plan added to your focus queue')">Apply suggested plan</button></div>
        <div class="panel"><div class="panel-title"><h3>Recent study sessions</h3><span class="tag">${data.totalSessions}</span></div>${recentSessions()}</div>
      </div>
    </section>
  `);
}

function settingsPage() {
  return appShell(`
    <section class="page active">
      <div class="page-head"><div><p class="subtle">Settings and profile</p><h2>Customize your StudyStreak workspace</h2></div></div>
      <div class="grid cols-2">
        <form class="panel" onsubmit="saveProfile(event)">
          <div class="panel-title"><h3>Profile customization</h3>${icon("User")}</div>
          <div class="field"><label>Display name</label><input name="name" value="${state.profile.name}" /></div>
          <div class="field"><label>Grade or year</label><input name="grade" value="${state.profile.grade}" /></div>
          <div class="field"><label>Daily study goal</label><input name="goal" value="${state.profile.goal}" /></div>
          <div class="field"><label>Favorite focus color</label><select name="color">${["Indigo", "Violet", "Green", "Amber"].map(color => `<option ${state.profile.color === color ? "selected" : ""}>${color}</option>`).join("")}</select></div>
          <button class="btn primary">Save profile</button>
        </form>
        <form class="panel" onsubmit="saveSettings(event)">
          <div class="panel-title"><h3>Reminder system</h3>${icon("Bell")}</div>
          <label class="toggle-row"><input name="push" type="checkbox" ${state.settings.push ? "checked" : ""} /> Browser push notifications</label>
          <label class="toggle-row"><input name="email" type="checkbox" ${state.settings.email ? "checked" : ""} /> Email reminder integration</label>
          <label class="toggle-row"><input name="sync" type="checkbox" ${state.settings.sync ? "checked" : ""} /> Sync across devices</label>
          <label class="toggle-row"><input name="offline" type="checkbox" ${state.settings.offline ? "checked" : ""} /> Offline support</label>
          <div class="field"><label>Pomodoro length</label><input name="focusMinutes" type="number" min="5" max="90" value="${state.settings.focusMinutes}" /></div>
          <div class="section-actions"><button class="btn primary">Save settings</button><button type="button" class="btn" onclick="requestNotify()">Test notification</button></div>
        </form>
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

function barChart(values, labels = ["M", "T", "W", "T", "F", "S", "S", "M"]) {
  const max = Math.max(...values, 1);
  return `<div class="chart">${values.map((value, index) => `<div class="bar-wrap"><div class="bar" style="height:${Math.max(12, (value / max) * 180)}px"></div><span>${labels[index]}</span></div>`).join("")}</div>`;
}

function subjectBars(data) {
  if (!data.length) return `<p class="subtle">Add tasks or study sessions to see subject productivity.</p>`;
  return data.map(item => `<div style="margin:.85rem 0"><div class="panel-title"><strong>${item.subject}</strong><span class="tag">${item.productivity}% - ${(item.minutes / 60).toFixed(1)}h</span></div><div style="height:.75rem;background:rgba(148,163,184,.18);border-radius:999px;overflow:hidden"><div style="height:100%;width:${item.productivity}%;background:${item.color};border-radius:999px"></div></div><p class="subtle">${item.completed}/${item.tasks || 0} assignments complete</p></div>`).join("");
}

function studySessionForm() {
  return `
    <form onsubmit="addStudySession(event)">
      <div class="form-row">
        <div class="field" style="flex:1"><label>Date</label><input name="date" type="date" value="${state.selectedDate}" /></div>
        <div class="field" style="flex:1"><label>Minutes</label><input name="minutes" type="number" min="5" max="360" value="${state.settings.focusMinutes}" /></div>
      </div>
      <div class="field"><label>Subject</label><select name="subject">${["Math", "Science", "English", "History"].map(subject => `<option>${subject}</option>`).join("")}</select></div>
      <button class="btn primary" style="width:100%">Save study session</button>
    </form>
  `;
}

function recentSessions() {
  const sessions = [...(state.studySessions || [])].sort((a, b) => `${b.date}`.localeCompare(a.date)).slice(0, 5);
  if (!sessions.length) return `<p class="subtle">No study sessions logged yet.</p>`;
  return `<div class="timeline">${sessions.map(session => timeline(displayTime("12:00"), `${session.subject} - ${session.minutes} minutes`, subjectColor(session.subject), { subject: displayDate(session.date), priority: "Study", reminder: "Logged session" })).join("")}</div>`;
}

function studySuggestion(data) {
  const weakest = [...data.subjectStats].sort((a, b) => a.productivity - b.productivity)[0];
  const urgent = state.tasks.filter(task => !task.done).sort((a, b) => parseIsoDate(a.dueDate) - parseIsoDate(b.dueDate))[0];
  if (urgent && weakest) return `Focus on ${urgent.subject} next: "${urgent.title}" is still open, and ${weakest.subject} currently has the lowest productivity score.`;
  if (urgent) return `Start with "${urgent.title}" because it is your next incomplete assignment.`;
  if (weakest) return `Add one short ${weakest.subject} review session to keep your subject balance healthy.`;
  return "Add assignments and study sessions to generate personalized recommendations.";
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
          <span class="tag">${displayDate(task.dueDate)} - ${displayTime(task.dueTime)}</span>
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
  const tasks = filteredTasks().filter(task => task.status === status);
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

function dayCell(day, year, monthIndex) {
  if (!day) return `<div class="day blank" aria-hidden="true"></div>`;
  const date = dateForDay(year, monthIndex, day);
  const events = state.tasks.filter(task => task.dueDate === date).sort((a, b) => a.dueTime.localeCompare(b.dueTime));
  return `<button class="day ${state.selectedDate === date ? "selected" : ""}" onclick="selectCalendarDate('${date}')"><strong>${day}</strong>${events.map(task => `<span class="calendar-pill" style="background:${task.color}">${displayTime(task.dueTime)} ${task.subject}</span>`).join("")}</button>`;
}

function timeline(time, title, color, task = null) {
  return `<div class="timeline-item"><div class="timeline-time">${time}</div><div class="timeline-body" style="border-color:${color}"><strong>${title}</strong><p class="subtle">${task ? `${task.subject} - ${task.priority} priority - ${task.reminder}` : "Reminder, notes, and completion tracking are linked."}</p>${task ? `<button class="mini-btn" onclick="editTask(${task.id})">Edit</button>` : ""}</div></div>`;
}

function emptyDay() {
  return `<div class="empty-state"><strong>No assignments on this date yet.</strong><p class="subtle">Add one directly to this day and it will appear on the calendar immediately.</p><button class="btn primary" onclick="openTaskModal(null, state.selectedDate)">${icon("Plus")} Add assignment here</button></div>`;
}

function openTaskModal(task = null, date = null) {
  const modal = document.getElementById("taskModal");
  if (!modal) return;
  const dueDate = task?.dueDate || date || state.selectedDate || "2026-05-31";
  const dueTime = task?.dueTime || "17:00";
  modal.innerHTML = `
    <form class="modal-panel" onsubmit="saveTask(event, ${task ? task.id : "null"})">
      <div class="panel-title"><h3>${task ? "Edit assignment" : "Add assignment"}</h3><button type="button" class="mini-btn" onclick="closeTaskModal()">Close</button></div>
      <div class="field"><label>Title</label><input name="title" required value="${task ? task.title : ""}" placeholder="Chapter 6 review questions" /></div>
      <div class="form-row">
        <div class="field" style="flex:1"><label>Subject</label><select name="subject">${["Math", "Science", "English", "History"].map(subject => `<option ${task?.subject === subject ? "selected" : ""}>${subject}</option>`).join("")}</select></div>
        <div class="field" style="flex:1"><label>Priority</label><select name="priority">${["High", "Medium", "Low"].map(priority => `<option ${task?.priority === priority ? "selected" : ""}>${priority}</option>`).join("")}</select></div>
      </div>
      <div class="form-row">
        <div class="field" style="flex:1"><label>Due date</label><input name="dueDate" type="date" value="${dueDate}" /></div>
        <div class="field" style="flex:1"><label>Due time</label><input name="dueTime" type="time" value="${dueTime}" /></div>
      </div>
      <div class="field"><label>Reminder</label><select name="reminder">${["1 hour before", "1 day before", "Custom reminder", "Recurring weekly"].map(reminder => `<option ${task?.reminder === reminder ? "selected" : ""}>${reminder}</option>`).join("")}</select></div>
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
    status: statusForDate(data.get("dueDate")),
    done: false
  };
  if (id) state.tasks = state.tasks.map(task => task.id === id ? { ...task, ...payload, id, done: task.done } : task);
  else state.tasks.unshift(payload);
  state.selectedDate = payload.dueDate;
  state.visibleMonth = payload.dueDate.slice(0, 7);
  saveState();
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
  saveState();
  render();
  toast("Assignment deleted");
}

function toggleDone(id) {
  state.tasks = state.tasks.map(task => task.id === id ? { ...task, done: !task.done } : task);
  saveState();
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
  saveState();
  render();
  toast("Assignment moved");
}

function setSubjectFilter(subject) {
  state.subjectFilter = subject;
  saveState();
  render();
}

function selectCalendarDate(date) {
  state.selectedDate = date;
  state.visibleMonth = date.slice(0, 7);
  saveState();
  render();
}

function setCalendarMode(mode) {
  state.calendarMode = mode;
  saveState();
  render();
}

function setVisibleMonth(monthKey) {
  if (!monthKey) return;
  state.visibleMonth = monthKey;
  const [year, month] = monthKey.split("-").map(Number);
  const daysInMonth = new Date(year, month, 0).getDate();
  const selectedDay = Math.min(dayFromDate(state.selectedDate), daysInMonth);
  state.selectedDate = `${monthKey}-${String(selectedDay).padStart(2, "0")}`;
  saveState();
  render();
}

function addStudySession(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const session = {
    id: Date.now(),
    date: data.get("date") || state.selectedDate,
    subject: data.get("subject") || "Math",
    minutes: Math.max(5, Math.min(360, Number(data.get("minutes")) || state.settings.focusMinutes))
  };
  state.studySessions = [session, ...(state.studySessions || [])];
  state.selectedDate = session.date;
  state.visibleMonth = session.date.slice(0, 7);
  saveState();
  render();
  toast("Study session saved");
}

function changeMonth(offset) {
  const { year, monthIndex } = visibleMonthParts();
  const next = new Date(year, monthIndex + offset, 1);
  setVisibleMonth(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`);
}

function saveProfile(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  state.profile = {
    name: data.get("name") || "Student",
    grade: data.get("grade") || "Student",
    goal: data.get("goal") || "Study consistently",
    color: data.get("color") || "Indigo"
  };
  saveState();
  render();
  toast("Profile saved");
}

function saveSettings(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  state.settings = {
    push: data.has("push"),
    email: data.has("email"),
    sync: data.has("sync"),
    offline: data.has("offline"),
    focusMinutes: Math.max(5, Math.min(90, Number(data.get("focusMinutes")) || 25))
  };
  saveState();
  render();
  toast("Settings saved");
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
