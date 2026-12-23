// StudyMate – presentation demo
// A demo user (Erica) is already logged in. Data lives in memory only,
// so every visit starts with the same demo data (matches the Figma screens).

const demoUser = { name: "Erica Ama Abakah", first: "Erica", short: "Erica A.", email: "aeabakah001@st.ug.edu.gh" };

// ---------- Icons (simple line icons) ----------
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.6c2.6.2 4.4 2 4.9 4.9"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6.5 8-6.5s7.2 2.5 8 6.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  chat: '<path d="M4 5.5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
  send: '<path d="M4 12 20 4l-6 16-3-7z"/>',
  pin2: '<path d="M9 4h6l-1 6 3 3H7l3-3z"/><path d="M12 16v4"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
  fire: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.4 3.6-8 .9 1.6 1.3 3 1.3 4.1 1.4-1 2.6-3.4 2.6-6.4 3.3 2.2 5.5 5.9 5.5 10.3 0 3.6-2.6 6.2-6.5 6.2z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="m9 13.5-1.5 7 4.5-2.5 4.5 2.5-1.5-7"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 9.5l5-5 5 5M5 20h14"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
};
const icon = (n) => `<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg></span>`;
document.querySelectorAll("[data-i]").forEach((el) => (el.outerHTML = icon(el.dataset.i)));

// ---------- Colours per course ----------
const COURSE = {
  "DCIT 303": ["#2E75B6", "#E6F0FB"],
  "DCIT 313": ["#7A4CC2", "#F0E9FA"],
  "DCIT 323": ["#D9762B", "#FCEEE3"],
  "DCIT 321": ["#2E9E6A", "#E3F5EC"],
  "DCIT 301": ["#C2445B", "#FBE7EB"],
  "DCIT 307": ["#1F8A99", "#E1F3F5"],
};
const colours = (course) => COURSE[course] || ["#1F8A99", "#E1F3F5"];
const styleFor = (course) => { const [c, bg] = colours(course); return `--c:${c};--cbg:${bg}`; };
const AV = ["#2E75B6", "#7A4CC2", "#D9762B", "#2E9E6A", "#C2445B", "#1F8A99", "#8A6D3B"];
const initials = (n) => n.replace("(you)", "").trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const avatar = (n, i) => `<span class="avatar" style="background:${AV[(n.charCodeAt(0) + i) % AV.length]}">${initials(n)}</span>`;

// ---------- Dates are worked out from today, so the demo is always current ----------
function dayFrom(offset) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + offset); return d; }
function dayLabel(offset) { return dayFrom(offset).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", ""); }
const OFFSET = { 1: 0, 2: 1, 3: 2, 5: 3, 6: 4, 4: -15 };
// Exact start time of a session, e.g. startAt(0, "7:00 PM") is today at 7 PM.
function startAt(offset, time) {
  const [, h, m, ap] = time.match(/(\d+):(\d+)\s*(AM|PM)/i);
  const d = dayFrom(offset);
  d.setHours((Number(h) % 12) + (ap.toUpperCase() === "PM" ? 12 : 0), Number(m));
  return d.getTime();
}

// ---------- Demo data (same as the Figma screens) ----------
const freshData = () => ({
  loggedIn: true,
  groups: [
    { id: 1, course: "DCIT 303", title: "Networks Exam Prep", day: dayLabel(0), time: "7:00 PM", timeRange: "7:00 – 9:00 PM", venue: "Balme Library, Room 2", max: 8, host: "Kofi M.", upcoming: true,
      about: "We will go through subnetting, the OSI model and past questions before the exam. Bring your NetAcad notes.",
      members: ["Kofi M.", "Ama K.", "Yaw D.", "Efua A.", "Kwame O."], joined: false },
    { id: 2, course: "DCIT 313", title: "AI Agents Study Session", day: dayLabel(1), time: "2:00 PM", timeRange: "2:00 – 4:00 PM", venue: "CS Lab 3", max: 6, host: "Adwoa B.", upcoming: true,
      about: "Going over search algorithms and table-driven agents for Project 1.",
      members: ["Adwoa B.", "Kojo T.", "Erica A."], joined: true },
    { id: 3, course: "DCIT 323", title: "Web Design Revision", day: dayLabel(2), time: "6:00 PM", timeRange: "6:00 – 7:30 PM", venue: "Online (Zoom)", max: 10, host: "Akua S.", upcoming: true,
      about: "HTML, CSS and JavaScript revision with practice questions.",
      members: ["Akua S.", "Yaa P.", "Fiifi G.", "Nana A.", "Kofi B.", "Abena O.", "Selorm K."], joined: false },
    { id: 5, course: "DCIT 301", title: "Operating Systems Past Questions", day: dayLabel(3), time: "10:00 AM", timeRange: "10:00 AM – 12:00 PM", venue: "N Block, Room 5", max: 8, host: "Kwesi A.", upcoming: true,
      about: "Process scheduling, memory management and deadlocks. We'll solve past questions together.",
      members: ["Kwesi A.", "Mansa D.", "Ato F."], joined: false },
    { id: 6, course: "DCIT 307", title: "Systems Analysis Group Review", day: dayLabel(4), time: "11:00 AM", timeRange: "11:00 AM – 1:00 PM", venue: "Online (Google Meet)", max: 12, host: "Dela K.", upcoming: true,
      about: "Reviewing data flow diagrams and use cases before the mini project submission.",
      members: ["Dela K.", "Afia S.", "Kobby M.", "Edem A.", "Naa O.", "Kwabena T.", "Sena L.", "Ekow B.", "Yayra G."], joined: false },
    { id: 4, course: "DCIT 321", title: "Capstone Planning", day: dayLabel(-15), time: "3:00 PM", timeRange: "3:00 – 5:00 PM", venue: "CS Lab 1", max: 6, host: "Erica A.", upcoming: false,
      about: "Planning the HostelHub capstone features and Figma designs.",
      members: ["Erica A.", "John B.", "Alvin A.", "Valerie M.", "Nana N.", "Vinyo N."], joined: true },
  ].map((g) => ({ ...g, start: startAt(OFFSET[g.id], g.time) })),
});

let state = freshData();
let filter = "all";
let query = "";
const app = document.getElementById("app");
const nav = document.getElementById("nav");
const toastEl = document.getElementById("toast");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const memberList = (g) => (g.joined && !g.members.includes(demoUser.short) ? [...g.members, demoUser.short] : g.members.filter((m) => g.joined || m !== demoUser.short));
const count = (g) => memberList(g).length;

let toastTimer;
function toast(msg) {
  toastEl.innerHTML = icon("check") + esc(msg);
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

function card(g) {
  const list = memberList(g);
  const shown = list.slice(0, 3);
  const pct = Math.round((list.length / g.max) * 100);
  return `<a class="card" style="${styleFor(g.course)}" href="#/group/${g.id}">
    <div class="card-top"><span class="tag">${esc(g.course)}</span>${g.joined && g.upcoming ? `<span class="badge">Joined</span>` : pct >= 75 && g.upcoming ? `<span class="popular">🔥 Popular</span>` : ""}</div>
    <h3>${esc(g.title)}</h3>
    <div class="meta">${icon("calendar")} ${esc(g.day)} · ${esc(g.time)}</div>
    <div class="meta">${icon("pin")} ${esc(g.venue)}</div>
    <div class="card-foot">
      <div class="avatars">${shown.map(avatar).join("")}${list.length > 3 ? `<span class="avatar more">+${list.length - 3}</span>` : ""}</div>
      <div><div class="cap">${list.length} of ${g.max} members</div><div class="bar"><span style="width:${pct}%"></span></div></div>
    </div>
  </a>`;
}


// ---------- Simulated activity: lots of students using StudyMate ----------
const NAMES = ["Kwame O.", "Abena M.", "Kofi A.", "Ama S.", "Yaw B.", "Akosua D.", "Kojo F.", "Efua T.", "Nana K.", "Adwoa P.", "Kwesi N.", "Esi R.", "Fiifi L.", "Akua G.", "Selorm D.", "Edem K.", "Mawuli A.", "Dzifa E.", "Ato Q.", "Naa A."];
const ago = (sec) => (sec < 60 ? "just now" : sec < 3600 ? Math.floor(sec / 60) + " min ago" : Math.floor(sec / 3600) + " h ago");
const live = {
  online: 128, students: 1248, groups: 86, sessions: 214, refresh: null,
  feed: [
    { name: "Abena M.", text: "joined Web Design Revision", t: Date.now() - 2 * 60000 },
    { name: "Kojo F.", text: "created DCIT 305 Database Tutorial", t: Date.now() - 6 * 60000 },
    { name: "Esi R.", text: "joined Networks Exam Prep", t: Date.now() - 11 * 60000 },
    { name: "Fiifi L.", text: "joined Systems Analysis Group Review", t: Date.now() - 18 * 60000 },
    { name: "Akua G.", text: "joined AI Agents Study Session", t: Date.now() - 27 * 60000 },
  ],
};
function drawFeed() {
  const el = document.getElementById("feed");
  if (!el) return;
  el.innerHTML = live.feed.slice(0, 6).map((f, i) => `<div class="feed-item ${f.fresh && i === 0 ? "new" : ""}">${avatar(f.name, i)}<p><b>${esc(f.name)}</b> ${esc(f.text)}</p><small>${ago((Date.now() - f.t) / 1000)}</small></div>`).join("");
  live.feed.forEach((f) => (f.fresh = false));
}
function updateStat(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const val = { online: live.online, "st-students": live.students.toLocaleString(), "st-groups": live.groups, "st-sessions": live.sessions }[id];
  if (String(el.textContent) !== String(val)) { el.textContent = val; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
}
function tick() {
  live.online = Math.max(110, Math.min(160, live.online + Math.floor(Math.random() * 7) - 3));
  const open = state.groups.filter((g) => g.upcoming && memberList(g).length < g.max - (g.joined ? 0 : 1));
  if (open.length && Math.random() < 0.8) {
    const g = open[Math.floor(Math.random() * open.length)];
    const name = NAMES.filter((n) => !g.members.includes(n))[Math.floor(Math.random() * 10)] || "A student";
    g.members.push(name);
    live.feed.unshift({ name, text: "joined " + g.title, t: Date.now(), fresh: true });
    live.sessions += Math.random() < 0.3 ? 1 : 0;
    if (Math.random() < 0.4) live.students += 1;
  }
  live.feed = live.feed.slice(0, 12);
  if (live.refresh && location.hash.replace("#/", "").split("/")[0] in { "": 1, home: 1 }) live.refresh();
}
setInterval(tick, 6000);


// ---------- Group chats (demo messages) ----------
const minsAgo = (m) => Date.now() - m * 60000;
const chats = {
  1: [
    { from: "Kofi M.", text: "Hi everyone 👋 Welcome to Networks Exam Prep. We'll start with subnetting.", t: minsAgo(240) },
    { from: "Kofi M.", text: "📌 Update: we're now meeting at 7:00 PM instead of 4:00 PM, same room.", t: minsAgo(95), pinned: true },
    { from: "Ama K.", text: "Thanks for the update! I'll be there.", t: minsAgo(90) },
    { from: "Yaw D.", text: "Can someone bring the past question booklet? Mine is with a friend 😅", t: minsAgo(40) },
    { from: "Efua A.", text: "I have it, I'll bring it.", t: minsAgo(35) },
    { from: "Kwame O.", text: "Sorry guys, I can't make it today. Please share notes after 🙏", t: minsAgo(12) },
  ],
  2: [
    { from: "Adwoa B.", text: "📌 Venue change: CS Lab 2 is booked, so we're moving to CS Lab 3.", t: minsAgo(300), pinned: true },
    { from: "Kojo T.", text: "Noted 👍", t: minsAgo(290) },
    { from: "Erica A.", text: "Okay, see you all there!", t: minsAgo(280) },
    { from: "Adwoa B.", text: "Please read the chapter on table-driven agents before we meet.", t: minsAgo(60) },
  ],
  3: [
    { from: "Akua S.", text: "Zoom link will be shared 10 minutes before we start.", t: minsAgo(180), pinned: true },
    { from: "Fiifi G.", text: "Will we cover CSS grid too?", t: minsAgo(70) },
    { from: "Akua S.", text: "Yes, grid and flexbox 👍", t: minsAgo(65) },
  ],
  4: [
    { from: "Erica A.", text: "Thanks everyone, great session today! Figma designs are done ✅", t: minsAgo(60 * 24 * 15) },
    { from: "John B.", text: "Nice work 🔥", t: minsAgo(60 * 24 * 15 - 5) },
  ],
  5: [{ from: "Kwesi A.", text: "Bring your laptops, we'll try scheduling questions.", t: minsAgo(50) }],
  6: [{ from: "Dela K.", text: "We'll use Google Meet. Link coming soon.", t: minsAgo(30), pinned: true }],
};
const REPLIES = ["Okay, thanks for letting us know!", "No problem 👍", "Got it, thanks!", "Alright, see you!", "Thanks for the update 🙏"];
const LATE_REPLIES = ["No worries, we'll share the notes after 📚", "Okay, take care! We'll fill you in.", "No problem, catch you next time 👍"];
const clock = (t) => new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const whenLabel = (t) => { const d = (Date.now() - t) / 86400000; return d < 1 ? clock(t) : new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ", " + clock(t); };
function lastMsg(id) { const c = chats[id] || []; return c[c.length - 1]; }

// ---------- Screens (same order as Figma) ----------
const screens = {
  // 1 · Login
  login() {
    app.innerHTML = `<div class="login-wrap"><div class="login">
      <div class="logo"><span class="logo-mark">S</span> StudyMate</div>
      <p class="tagline">Find people to study with on campus</p>
      <form id="loginForm">
        <label for="email">University email</label>
        <div class="field">${icon("mail")}<input id="email" type="email" value="${demoUser.email}"></div>
        <label for="pw">Password</label>
        <div class="field">${icon("lock")}<input id="pw" type="password" value="studymate"></div>
        <button class="btn" type="submit">Log in</button>
      </form>
      <p class="center" style="margin-top:18px"><a class="link" href="#/home" id="signup">New here? Create an account</a></p>
    </div></div>`;
    const enter = (e) => { e.preventDefault(); state.loggedIn = true; location.hash = "#/home"; toast("Welcome back, " + demoUser.first + "!"); };
    document.getElementById("loginForm").onsubmit = enter;
    document.getElementById("signup").onclick = enter;
  },

  // 2 · Home / Search
  home() {
    app.innerHTML = `<div class="page wide"><div class="hero">
        <div class="hero-top">
          <div><p class="hi">Hi ${demoUser.first} 👋</p><h1>Find a study group</h1>
            <span class="online"><i></i><span id="online">${live.online}</span> students online now</span></div>
          <a class="bell" href="#/notifications" aria-label="Notifications">${icon("bell")}<span class="dot"></span></a>
        </div>
        <label class="search">${icon("search")}<input id="search" placeholder="Course code, e.g. DCIT 303" value="${esc(query)}"></label>
      </div>
      <div class="home-cols">
        <div class="home-main">
          <div class="chips">
            <button class="chip ${filter === "all" ? "active" : ""}" data-f="all">All</button>
            <button class="chip ${filter === "today" ? "active" : ""}" data-f="today">Today</button>
            <button class="chip ${filter === "week" ? "active" : ""}" data-f="week">This week</button>
          </div>
          <div class="section-head groups-head"><h2>Groups this week</h2><a class="link" href="#/create">${icon("plus")} New group</a></div>
          <div id="list" class="grid"></div>
        </div>
        <aside class="home-side">
          <div class="stats-strip">
            <div class="stat"><b id="st-students">${live.students.toLocaleString()}</b><span>Students</span></div>
            <div class="stat"><b id="st-groups">${live.groups}</b><span>Active groups</span></div>
            <div class="stat"><b id="st-sessions">${live.sessions}</b><span>Sessions</span></div>
          </div>
          <div class="section-head live-head"><h2><span class="live-dot"></span>Live activity</h2></div>
          <div id="feed" class="feed"></div>
        </aside>
      </div></div>`;
    const list = document.getElementById("list");
    const draw = () => {
      query = document.getElementById("search").value;
      const term = query.trim().toLowerCase().replace(/\s+/g, "");
      const found = state.groups
        .filter((g) => g.upcoming)
        .filter((g) => filter === "all" || (filter === "today" ? (OFFSET[g.id] ?? 1) === 0 : (OFFSET[g.id] ?? 1) < 7))
        .filter((g) => !term || (g.course + g.title).toLowerCase().replace(/\s+/g, "").includes(term));
      list.innerHTML = found.length ? found.map(card).join("") : `<p class="empty">No groups found.<br><a class="link" href="#/create">Create one</a></p>`;
    };
    document.getElementById("search").oninput = draw;
    document.querySelectorAll(".chip").forEach((c) => (c.onclick = () => { filter = c.dataset.f; render(false); }));
    draw();
    drawFeed();
    live.refresh = () => { draw(); drawFeed(); ["online", "st-students", "st-groups", "st-sessions"].forEach(updateStat); };
  },

  // 3 · Group Details
  group(id) {
    const g = state.groups.find((x) => x.id === Number(id));
    if (!g) { location.hash = "#/home"; return; }
    const list = memberList(g);
    const full = !g.joined && list.length >= g.max;
    app.innerHTML = `<div class="page medium" style="${styleFor(g.course)}">
      <div class="detail-hero">
        <a class="back" href="javascript:history.back()">${icon("back")} Back</a><br>
        <span class="tag">${esc(g.course)}</span>
        <h1>${esc(g.title)}</h1>
      </div>
      <div class="detail-grid"><div class="detail-left">
      <div class="info">
        <a class="info-row linkrow" href="#/calendar"><span class="ico-wrap">${icon("calendar")}</span><div><small>When</small><b>${esc(g.day)}, ${esc(g.timeRange)}</b></div><span class="go">Calendar ›</span></a>
        <a class="info-row linkrow" href="#/spots"><span class="ico-wrap">${icon("pin")}</span><div><small>Where</small><b>${esc(g.venue)}</b></div><span class="go">Map ›</span></a>
        <div class="info-row"><span class="ico-wrap">${icon("users")}</span><div><small>Members</small><b>${list.length} of ${g.max} joined</b></div></div>
        <div class="info-row"><span class="ico-wrap">${icon("user")}</span><div><small>Host</small><b>${esc(g.host)}</b></div></div>
      </div>
      ${(() => { const pin = [...(chats[g.id] || [])].reverse().find((m) => m.pinned); return pin && g.joined ? `<a class="pinned" href="#/chat/${g.id}">${icon("pin2")}<div><small>Latest update from ${esc(pin.from)}</small>${esc(pin.text.replace("📌 ", ""))}</div></a>` : ""; })()}
      <h2>About</h2><p class="muted">${esc(g.about)}</p>
      </div><div class="detail-right">
      <div class="detail-side">
      <h2>Members (${list.length})</h2>
      <div class="member-list">${list.map((m, i) => `<div class="member">${avatar(m, i)} ${esc(m === demoUser.short ? "Erica A." : m)} ${m === g.host ? "<em>Host</em>" : ""}${m === demoUser.short ? "<em>You</em>" : ""}</div>`).join("")}</div>
      </div>
      <div class="bottom-action">
        ${!g.upcoming ? `<p class="muted center">This session has ended.</p>${g.joined ? `<a class="btn secondary" href="#/chat/${g.id}">${icon("chat")} View group chat</a>` : ""}`
          : g.joined ? `<p class="joined-note">${icon("check")} You're in! Reminder set for 1 hour before.</p>
              <a class="btn chat-btn" href="#/chat/${g.id}">${icon("chat")} Open group chat <span class="count">${(chats[g.id] || []).length}</span></a>
              <button id="act" class="btn secondary">Leave group</button>`
          : `<button id="act" class="btn" ${full ? "disabled" : ""}>${full ? "Group is full" : "Join group"}</button><p class="muted center" style="margin:10px 0 0">Join to chat with members and get updates.</p>`}
      </div>
    </div></div></div>`;
    const act = document.getElementById("act");
    if (act) act.onclick = () => {
      g.joined = !g.joined;
      render(false);
      toast(g.joined ? "Joined " + g.title + "! Reminder set." : "You left " + g.title + ".");
      if (g.joined) { askNotifyPermission(); setTimeout(checkReminders, 2600); } else reminded.delete(g.id);
    };
  },

  // 4 · Create Group
  create() {
    app.innerHTML = `<div class="page narrow"><div class="pad-top"><h1>Create a group</h1><p class="muted">Set up a study session for your course mates.</p></div>
      <form id="createForm">
        <label for="course">Course code</label><div class="field">${icon("book")}<input id="course" placeholder="e.g. DCIT 303" required></div>
        <label for="title">Group name</label><input id="title" placeholder="e.g. Networks Exam Prep" required>
        <div class="row">
          <div><label for="date">Date</label><input id="date" type="date" min="${dayFrom(0).toISOString().slice(0,10)}" value="${dayFrom(1).toISOString().slice(0,10)}" required></div>
          <div><label for="time">Time</label><input id="time" type="time" required></div>
        </div>
        <label for="venue">Venue</label><div class="field">${icon("pin")}<input id="venue" placeholder="e.g. Balme Library, Room 2" required></div>
        <label for="max">Maximum members</label><div class="field">${icon("users")}<input id="max" type="number" min="2" max="50" value="8" required></div>
        <button class="btn" type="submit">${icon("plus")} Create group</button>
      </form></div>`;
    document.getElementById("createForm").onsubmit = (e) => {
      e.preventDefault();
      const v = (k) => document.getElementById(k).value.trim();
      const d = new Date(v("date") + "T" + v("time"));
      const day = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
      const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      const id = Math.max(...state.groups.map((g) => g.id)) + 1;
      const today = dayFrom(0); OFFSET[id] = Math.round((new Date(v("date") + "T00:00") - today) / 86400000);
      state.groups.unshift({
        id, course: v("course").toUpperCase(), title: v("title"), day, time, timeRange: time, start: d.getTime(), venue: v("venue"),
        max: Number(v("max")), host: demoUser.short, upcoming: true,
        about: "New study group created by Erica.", members: [demoUser.short], joined: true,
      });
      location.hash = "#/group/" + id;
      toast("Group created!");
      askNotifyPermission();
      setTimeout(checkReminders, 2600);
    };
  },

  // 5 · My Groups
  mine() {
    const upcoming = state.groups.filter((g) => g.joined && g.upcoming);
    const past = state.groups.filter((g) => g.joined && !g.upcoming);
    const [next, ...rest] = upcoming;
    app.innerHTML = `<div class="page medium"><div class="pad-top"><h1>My groups</h1><p class="muted">${upcoming.length} upcoming session${upcoming.length === 1 ? "" : "s"}</p></div>
      ${next ? `<h2>Next up</h2>
        <a class="next-up" href="#/group/${next.id}">
          <small>${esc(next.course)}</small>
          <h3>${esc(next.title)}</h3>
          <div class="meta">${icon("calendar")} ${esc(next.day)} · ${esc(next.time)}</div>
          <div class="meta">${icon("pin")} ${esc(next.venue)}</div>
          <div class="reminder">${icon("bell")} Reminder set for 1 hour before</div>
        </a>
        ${lastMsg(next.id) ? `<a class="chat-preview" href="#/chat/${next.id}">${icon("chat")}<div><b>${esc(lastMsg(next.id).from)}:</b> ${esc(lastMsg(next.id).text)}</div><small>${whenLabel(lastMsg(next.id).t)}</small></a>` : ""}` : `<p class="empty">No upcoming groups.<br><a class="link" href="#/home">Find one</a></p>`}
      ${rest.length ? `<h2>Upcoming</h2><div class="grid">` + rest.map((g) => card(g) + `<p class="note">${icon("bell")} Reminder set for 1 hour before</p>`).join("") + `</div>` : ""}
      ${past.length ? `<h2>Past</h2><div class="past grid">` + past.map((g) => card(g) + `<a class="rate-link" href="#/rate/${g.id}">${icon("star")} Rate this session</a>`).join("") + `</div>` : ""}</div>`;
  },

  // Group chat
  chat(id) {
    const g = state.groups.find((x) => x.id === Number(id));
    if (!g) { location.hash = "#/home"; return; }
    const msgs = chats[g.id] = chats[g.id] || [];
    const pin = [...msgs].reverse().find((m) => m.pinned);
    const head = `<div class="chat-head" style="${styleFor(g.course)}">
        <a class="back-dark" href="#/group/${g.id}">${icon("back")}</a>
        <span class="chat-mark">${esc(g.course.split(" ").pop())}</span>
        <div class="grow"><b>${esc(g.title)}</b><small>${count(g)} members · ${esc(g.day)}, ${esc(g.time)}</small></div>
        ${g.joined ? `<a class="notes-btn" href="#/notes/${g.id}">${icon("book")}<span>Notes</span></a>` : ""}
      </div>`;
    if (!g.joined) {
      app.innerHTML = `<div class="page medium chat-page">${head}<div class="empty">Join this group to read and send messages.<br><a class="btn" style="max-width:240px;margin:16px auto 0" href="#/group/${g.id}">Go to group</a></div></div>`;
      return;
    }
    let lastDay = "";
    const bubbles = msgs.map((m, i) => {
      const mine = m.from === demoUser.short;
      const day = (Date.now() - m.t) / 86400000 < 1 ? "Today" : new Date(m.t).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
      const sep = day !== lastDay ? `<div class="day-sep">${day}</div>` : ""; lastDay = day;
      const showName = !mine && (i === 0 || msgs[i - 1].from !== m.from);
      return `${sep}<div class="msg ${mine ? "mine" : ""} ${m.pinned ? "is-pinned" : ""}">
        ${!mine ? (showName ? avatar(m.from, 0) : `<span class="avatar-space"></span>`) : ""}
        <div class="bubble">${showName ? `<b>${esc(m.from)}${m.from === g.host ? " · Host" : ""}</b>` : ""}${esc(m.text)}<small>${clock(m.t)}</small></div>
      </div>`;
    }).join("");
    app.innerHTML = `<div class="page medium chat-page">${head}
      ${pin ? `<div class="pinned">${icon("pin2")}<div><small>Pinned by ${esc(pin.from)}</small>${esc(pin.text.replace("📌 ", ""))}</div></div>` : ""}
      <div class="msgs">${bubbles}<div id="typing" class="typing hidden"><span></span><span></span><span></span></div></div>
      ${g.upcoming ? `<div class="quick">
        <button data-q="I can't make it today, sorry 🙏">Can't make it</button>
        <button data-q="Running about 10 minutes late ⏰">Running late</button>
        <button data-q="On my way 🚶🏾‍♀️">On my way</button>
        <button data-q="📌 Update: " data-pin="1">Post an update</button>
      </div>` : ""}
      <form id="composer" class="composer">
        <input id="msg" placeholder="Message the group…" autocomplete="off">
        <button aria-label="Send">${icon("send")}</button>
      </form>
    </div>`;
    const input = document.getElementById("msg");
    const send = (text) => {
      text = text.trim();
      if (!text || text === "📌 Update:") return;
      msgs.push({ from: demoUser.short, text, t: Date.now(), pinned: text.startsWith("📌") });
      render(false);
      scrollChat();
      const late = /can't make it|cannot|late/i.test(text);
      const others = memberList(g).filter((m) => m !== demoUser.short);
      const who = others[Math.floor(Math.random() * others.length)] || g.host;
      setTimeout(() => { const t = document.getElementById("typing"); if (t && location.hash === "#/chat/" + g.id) { t.classList.remove("hidden"); scrollChat(); } }, 900);
      setTimeout(() => {
        const pool = late ? LATE_REPLIES : REPLIES;
        msgs.push({ from: who, text: pool[Math.floor(Math.random() * pool.length)], t: Date.now() });
        if (location.hash === "#/chat/" + g.id) { render(false); scrollChat(); }
      }, 2600);
    };
    document.getElementById("composer").onsubmit = (e) => { e.preventDefault(); send(input.value); };
    document.querySelectorAll(".quick button").forEach((b) => (b.onclick = () => {
      if (b.dataset.pin) { input.value = b.dataset.q; input.focus(); } else send(b.dataset.q);
    }));
    scrollChat();
  },

  // 8 · Profile (achievements and reviews, as in Figma)
  profile() {
    const badges = [
      ["award", "First Group", "Joined your first group", true, "#2E75B6", "#E6F0FB"],
      ["fire", "On Fire", "7-day study streak", true, "#D9762B", "#FCEEE3"],
      ["trophy", "Top Host", "Hosted 5+ sessions", true, "#C9921A", "#FDF3DC", "#/leaderboard"],
      ["heart", "Helpful Mate", "10 thank-yous", true, "#C2445B", "#FBE7EB"],
      ["moon", "Night Owl", "Studied after 9 PM", true, "#7A4CC2", "#F0E9FA"],
      ["lock", "Note Sharer", "Share 5 notes", false],
      ["lock", "5-Star Mate", "10 five-star reviews", false],
      ["lock", "Course Master", "Study 6 courses", false],
    ];
    const reviews = [
      ["Kofi M.", "DCIT 303 · Networks Exam Prep", 5, "Erica explained subnetting so clearly. Always on time and brings great notes!"],
      ["Adwoa B.", "DCIT 313 · AI Agents", 5, "Very helpful and organised. Shared her table-driven agent code with everyone."],
      ["John B.", "DCIT 321 · Capstone Planning", 4, "Great leader, kept the group focused. Would study with her again."],
    ];
    const bars = [[5, 13], [4, 2], [3, 1], [2, 0], [1, 0]];
    const stars = (n) => `<span class="stars">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= n ? "on" : ""}">${icon("star")}</span>`).join("")}</span>`;
    const days = ["M", "T", "W", "T", "F", "S", "S"];
    app.innerHTML = `<div class="page medium profile-page">
      <div class="profile-hero">
        <button class="edit-btn" id="edit">${icon("edit")} Edit profile</button>
        <span class="big-avatar">EA</span>
        <h1>${demoUser.name}</h1>
        <p>BSc Information Technology · Level 300</p>
        <span class="rating-pill">${icon("star")} 4.8 rating · 16 reviews</span>
      </div>
      <div class="profile-stats">
        <div><b>12</b><span>Groups</span></div><div><b>34</b><span>Sessions</span></div>
        <div><b>58h</b><span>Studied</span></div><div><b>6</b><span>Courses</span></div>
      </div>
      <div class="profile-grid"><div>
        <div class="streak"><span class="streak-ico">${icon("fire")}</span><div><b>7-day study streak</b><p>Join a session tomorrow to keep it going!</p></div></div>
        <div class="streak-days">${days.map((d, i) => `<span class="${i < 6 ? "done" : ""}">${d}${icon(i < 6 ? "fire" : "clock")}</span>`).join("")}</div>
        <div class="section-head"><h2>Achievements</h2><span class="muted small">5 of 8 unlocked</span></div>
        <div class="badges">${badges.map(([ic, t, d, on, c, bg, href]) => `<${href ? `a href="${href}"` : "div"} class="badge-card ${on ? "" : "locked"}" style="--c:${c || "#9AA0A8"};--cbg:${bg || "#ECEEF2"}"><span class="b-ico">${icon(ic)}</span><b>${t}</b><small>${d}</small></${href ? "a" : "div"}>`).join("")}</div>
      </div><div>
        <div class="section-head"><h2>Reviews from study mates</h2><a class="link" href="#/rate/4">Rate a session</a></div>
        <div class="rating-box"><div class="rating-big"><b>4.8</b>${stars(5)}<small>16 reviews</small></div>
          <div class="rating-bars">${bars.map(([n, c]) => `<div><span>${n}</span><i><em style="width:${(c / 16) * 100}%"></em></i><span>${c}</span></div>`).join("")}</div></div>
        ${reviews.map(([n, c, r, t], i) => `<div class="review"><div class="review-top">${avatar(n, i)}<div class="grow"><b>${n}</b><small>${c}</small></div>${stars(r)}</div><p>“${t}”</p></div>`).join("")}
        <h2>Courses</h2>
        <div class="course-chips">${Object.keys(COURSE).map((c) => `<span class="tag" style="${styleFor(c)}">${c}</span>`).join("")}</div>
        <div class="avail">${icon("clock")}<div><small>Usually free</small><b>Weeknights 6–9 PM · Saturday mornings</b></div></div>
        <button id="out" class="btn secondary">Log out</button>
      </div></div>
      <p class="muted center small" style="margin-top:20px">StudyMate demo · UG Project Management Group 03</p></div>`;
    document.getElementById("out").onclick = () => { state.loggedIn = false; location.hash = "#/login"; };
    document.getElementById("edit").onclick = () => toast("Editing your profile is coming soon");
  },

  // ---------- Coming soon (future features from the Figma roadmap) ----------
  notifications() {
    const items = [
      ["bell", "#2E75B6", "#E6F0FB", "Networks Exam Prep starts in 1 hour", "Balme Library, Room 2 · 7:00 PM", "now", "#/group/1", true],
      ["pin", "#C9921A", "#FDF3DC", "Venue changed: AI Agents Study Session", "Moved to CS Lab 3 by Adwoa B.", "25 min", "#/chat/2", true],
      ["chat", "#7A4CC2", "#F0E9FA", "3 new messages in Networks Exam Prep", "Kwame O.: Okay, take care!", "1 h", "#/chat/1"],
      ["users", "#2E9E6A", "#E3F5EC", "Ama K. joined your group", "Capstone Planning · 6 of 6", "3 h", "#/group/4"],
      ["star", "#D9762B", "#FCEEE3", "Kofi M. left you a 5-star review", "“Explained subnetting so clearly”", "Yesterday", "#/profile"],
      ["award", "#1F8A99", "#E1F3F5", "New achievement: Night Owl", "You studied after 9 PM", "2 days", "#/profile"],
    ];
    app.innerHTML = `<div class="page narrow">${soonHead("Notifications", "Reminders and group updates")}
      <div class="notif-list">${items.map(([ic, c, bg, t, d, w, href, unread]) => `<a class="notif ${unread ? "unread" : ""}" href="${href}" style="--c:${c};--cbg:${bg}"><span class="n-ico">${icon(ic)}</span><div class="grow"><b>${t}</b><small>${d}</small></div><span class="when">${w}</span></a>`).join("")}</div></div>`;
  },

  rate(id) {
    const g = state.groups.find((x) => x.id === Number(id)) || state.groups.find((x) => x.id === 4);
    const mates = memberList(g).filter((m) => m !== demoUser.short && m !== "Erica A.").slice(0, 3);
    let score = 4;
    const words = ["", "Poor", "Okay", "Good", "Great!", "Amazing!"];
    const chips = ["Started on time", "Well organised", "Helpful members", "Good venue", "Shared notes", "Too noisy"];
    app.innerHTML = `<div class="page narrow">${soonHead("How was the session?", esc(g.title) + " · " + esc(g.day))}
      <div class="rate-card"><span class="rate-ico">${icon("star")}</span><h3>Rate this study session</h3>
        <div class="rate-stars" id="rs">${[1, 2, 3, 4, 5].map((i) => `<button data-s="${i}" aria-label="${i} stars">${icon("star")}</button>`).join("")}</div>
        <p class="rate-word" id="rw"></p></div>
      <h2>What went well?</h2>
      <div class="pick">${chips.map((c, i) => `<button class="${i < 3 ? "on" : ""}">${c}</button>`).join("")}</div>
      <h2>Rate your study mates</h2>
      ${mates.map((m, i) => `<div class="mate">${avatar(m, i)}<b class="grow">${esc(m)}</b><span class="mini-stars">${[1, 2, 3, 4, 5].map((s) => `<button class="${s <= (i === 1 ? 4 : 5) ? "on" : ""}" data-v="${s}">${icon("star")}</button>`).join("")}</span></div>`).join("")}
      <button class="btn" id="submit" style="margin-top:20px">Submit review</button></div>`;
    const paint = () => { document.querySelectorAll("#rs button").forEach((b) => b.classList.toggle("on", b.dataset.s <= score)); document.getElementById("rw").textContent = words[score]; };
    document.querySelectorAll("#rs button").forEach((b) => (b.onclick = () => { score = Number(b.dataset.s); paint(); }));
    document.querySelectorAll(".pick button").forEach((b) => (b.onclick = () => b.classList.toggle("on")));
    document.querySelectorAll(".mini-stars").forEach((row) => row.querySelectorAll("button").forEach((b) => (b.onclick = () => row.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x.dataset.v <= b.dataset.v)))));
    document.getElementById("submit").onclick = () => { location.hash = "#/mine"; toast("Thanks! Your review was sent."); };
    paint();
  },

  notes(id) {
    const g = state.groups.find((x) => x.id === Number(id)) || state.groups[0];
    const files = [
      ["PDF", "Subnetting cheat sheet.pdf", "Kofi M.", "1.2 MB", 24], ["DOC", "OSI model summary.docx", "Ama K.", "340 KB", 18],
      ["PDF", "2024 past questions.pdf", "Efua A.", "2.8 MB", 31], ["PPT", "Chapter 5 slides.pptx", "Yaw D.", "4.1 MB", 12],
      ["PDF", "IP addressing practice.pdf", "Erica A.", "860 KB", 9],
    ];
    const col = { PDF: ["#C2445B", "#FBE7EB"], DOC: ["#2E75B6", "#E6F0FB"], PPT: ["#D9762B", "#FCEEE3"] };
    app.innerHTML = `<div class="page narrow">${soonHead("Shared notes", esc(g.title) + " · " + files.length + " files")}
      <button class="upload" id="up">${icon("upload")} Upload notes, slides or past questions</button>
      ${files.map(([k, n, by, size, dl]) => `<div class="file"><span class="ftype" style="color:${col[k][0]};background:${col[k][1]}">${k}</span><div class="grow"><b>${n}</b><small>${by} · ${size} · ${dl} downloads</small></div><button class="dl" aria-label="Download">${icon("download")}</button></div>`).join("")}</div>`;
    document.getElementById("up").onclick = () => toast("Uploading notes is coming soon");
    document.querySelectorAll(".dl").forEach((b) => (b.onclick = () => toast("Downloads are coming soon")));
  },

  calendar() {
    let sel = 0;
    const draw = () => {
      const dayGroups = (o) => state.groups.filter((g) => g.joined && g.upcoming && (OFFSET[g.id] ?? 99) === o);
      const week = [...Array(7)].map((_, i) => i);
      const chosen = dayGroups(sel);
      const coming = state.groups.filter((g) => g.upcoming && (OFFSET[g.id] ?? 99) > sel).sort((a, b) => OFFSET[a.id] - OFFSET[b.id]).slice(0, 3);
      app.innerHTML = `<div class="page narrow">${soonHead("Study calendar", dayFrom(0).toLocaleDateString("en-GB", { month: "long", year: "numeric" }))}
        <div class="week">${week.map((o) => { const d = dayFrom(o); const has = state.groups.some((g) => g.upcoming && OFFSET[g.id] === o); return `<button class="${o === sel ? "on" : ""}" data-o="${o}"><small>${d.toLocaleDateString("en-GB", { weekday: "short" })}</small><b>${d.getDate()}</b><i class="${has ? "dot" : ""}"></i></button>`; }).join("")}</div>
        <h2>${dayFrom(sel).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</h2>
        ${chosen.length ? chosen.map((g) => `<a class="slot" href="#/group/${g.id}" style="${styleFor(g.course)}"><span class="slot-time">${esc(g.time)}</span><div class="slot-box"><b>${esc(g.title)}</b><small>${esc(g.venue)}</small></div></a>`).join("") : `<div class="slot"><span class="slot-time">All day</span><div class="slot-box free"><b>Free time</b><small>No sessions you've joined</small></div></div>`}
        <h2>Coming up</h2>
        ${coming.map((g) => `<a class="up-row" href="#/group/${g.id}" style="${styleFor(g.course)}"><span class="up-day">${esc(g.day.split(" ").slice(0, 2).join(" "))}</span><b>${esc(g.title)} · ${esc(g.time)}</b></a>`).join("")}
        <button class="btn secondary" id="sync" style="margin-top:16px">${icon("calendar")} Sync with Google Calendar</button></div>`;
      document.querySelectorAll(".week button").forEach((b) => (b.onclick = () => { sel = Number(b.dataset.o); draw(); }));
      document.getElementById("sync").onclick = () => toast("Google Calendar sync is coming soon");
    };
    draw();
  },

  leaderboard() {
    const top = [["Adwoa B.", "41h", 2], ["Kofi M.", "52h", 1], ["Erica A.", "38h", 3]];
    const rest = [["Yaw D.", "35h"], ["Akua S.", "33h"], ["Kojo T.", "30h"], ["Efua A.", "28h"], ["Nana K.", "26h"]];
    app.innerHTML = `<div class="page narrow">${soonHead("Top study mates", "This month · University of Ghana")}
      <div class="podium">${top.map(([n, h, r], i) => `<div class="pod p${r}">${avatar(n, i)}<b>${n}</b><small>${h} studied</small><div class="block">${r}</div></div>`).join("")}</div>
      <div class="board">${rest.map(([n, h], i) => `<div class="board-row"><span class="pos">${i + 4}</span>${avatar(n, i + 2)}<b class="grow">${n}</b><span class="hrs">${h}</span></div>`).join("")}</div>
      <div class="tip">${icon("trophy")} You're #3! Study 4 more hours to pass Adwoa.</div></div>`;
  },

  spots() {
    const spots = [["Balme Library, 2nd floor", "Quiet zone · Wi-Fi · 3 min walk", "Quiet", "42 seats free"], ["CS Lab 3", "Computers · open till 10 PM", "Busy", "8 seats free"], ["Great Hall reading room", "Group tables · sockets", "Quiet", "20 seats free"]];
    app.innerHTML = `<div class="page narrow">${soonHead("Study spots", "Find a quiet place on campus")}
      <div class="map"><span class="blk b1"></span><span class="blk b2"></span><span class="blk b3"></span><span class="blk b4"></span><span class="blk b5"></span>
        <span class="mk m1">${icon("pin")}<small>Balme</small></span><span class="mk m2">${icon("pin")}<small>CS Lab</small></span><span class="mk m3">${icon("pin")}<small>Great Hall</small></span></div>
      ${spots.map(([n, d, b, f]) => `<div class="spot"><span class="ico-wrap">${icon("pin")}</span><div class="grow"><b>${n}</b><small>${d}</small></div><div class="right"><span class="lvl ${b === "Busy" ? "busy" : ""}">${b}</span><small>${f}</small></div></div>`).join("")}</div>`;
  },
};

function soonHead(title, sub) {
  return `<div class="soon-head"><a class="back-dark" href="javascript:history.back()" aria-label="Back">${icon("back")}</a><div class="grow"><h1>${title}</h1><small>${sub}</small></div><span class="soon">Coming soon</span></div>`;
}
const SOON = { notifications: "home", rate: "mine", notes: "home", calendar: "home", leaderboard: "profile", spots: "home" };

function scrollChat() { requestAnimationFrame(() => { app.scrollTop = app.scrollHeight; }); }

// ---------- Session reminders: 1 hour before each joined session ----------
const REMIND_BEFORE = 60 * 60000;
const reminded = new Set();
const reminderEl = document.getElementById("reminder");
const minsLeft = (g) => Math.max(1, Math.round((g.start - Date.now()) / 60000));

function dueReminders() {
  const now = Date.now();
  return state.groups.filter((g) => g.joined && g.upcoming && !reminded.has(g.id) && g.start > now && g.start - now <= REMIND_BEFORE);
}

function showReminder(g) {
  reminderEl.innerHTML = `<span class="r-ico">${icon("bell")}</span>
    <div class="grow"><b>${esc(g.title)} starts in ${minsLeft(g)} min</b><small>${esc(g.time)} · ${esc(g.venue)}</small>
      <div class="r-actions"><a class="r-open" href="#/chat/${g.id}">Open chat</a><button class="r-close">Dismiss</button></div></div>`;
  reminderEl.classList.add("show");
  if ("Notification" in window && Notification.permission === "granted") {
    // Some phones (e.g. Chrome on Android) don't allow new Notification(); the banner still shows.
    try { new Notification("StudyMate: " + g.title + " starts in " + minsLeft(g) + " min", { body: g.time + " · " + g.venue, tag: "session-" + g.id }); } catch (e) {}
  }
  const hide = () => reminderEl.classList.remove("show");
  reminderEl.querySelector(".r-open").onclick = hide;
  reminderEl.querySelector(".r-close").onclick = hide;
}

// Ask once, when the user joins or creates a group, so reminders also reach them in other tabs.
function askNotifyPermission() {
  try { if ("Notification" in window && Notification.permission === "default") Notification.requestPermission(); } catch (e) {}
}

function checkReminders() {
  if (!state.loggedIn) return;
  dueReminders().forEach((g) => { reminded.add(g.id); showReminder(g); });
}
setInterval(checkReminders, 30000);


function render(animate = true) {
  const [, page, id] = (location.hash || "#/home").split("/");
  let show = screens[page] ? page : "home";
  if (!state.loggedIn && show !== "login") show = "login";
  nav.classList.toggle("hidden", show === "login" || show === "group" || show === "chat" || show in SOON);
  live.refresh = null;
  document.getElementById("topbar").classList.toggle("hidden", show === "login");
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.tab === show || (show === "create" && a.dataset.tab === "home")));
  document.querySelectorAll(".top-links a").forEach((a) => a.classList.toggle("active", a.dataset.tab === show || SOON[show] === a.dataset.tab || ((show === "group" || show === "create" || show === "chat") && a.dataset.tab === "home")));
  const scroll = app.scrollTop;
  screens[show](id);
  if (animate) {
    app.scrollTop = 0;
    if (show === "chat") scrollChat();
    app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter");
  } else {
    app.scrollTop = scroll;
  }
}

window.addEventListener("hashchange", () => render(true));
render(true);
checkReminders();
