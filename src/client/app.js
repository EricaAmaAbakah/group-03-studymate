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
  ],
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
          <a class="bell" href="#/mine" aria-label="Reminders">${icon("bell")}<span class="dot"></span></a>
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
        <div class="info-row"><span class="ico-wrap">${icon("calendar")}</span><div><small>When</small><b>${esc(g.day)}, ${esc(g.timeRange)}</b></div></div>
        <div class="info-row"><span class="ico-wrap">${icon("pin")}</span><div><small>Where</small><b>${esc(g.venue)}</b></div></div>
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
        id, course: v("course").toUpperCase(), title: v("title"), day, time, timeRange: time, venue: v("venue"),
        max: Number(v("max")), host: demoUser.short, upcoming: true,
        about: "New study group created by Erica.", members: [demoUser.short], joined: true,
      });
      location.hash = "#/group/" + id;
      toast("Group created!");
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
      ${past.length ? `<h2>Past</h2><div class="past grid">` + past.map(card).join("") + `</div>` : ""}</div>`;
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
        <div><b>${esc(g.title)}</b><small>${count(g)} members · ${esc(g.day)}, ${esc(g.time)}</small></div>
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

  // Profile (bottom menu)
  profile() {
    const joined = state.groups.filter((g) => g.joined);
    const courses = new Set(joined.map((g) => g.course)).size;
    app.innerHTML = `<div class="page narrow"><div class="pad-top"><h1>Profile</h1></div>
      <div class="profile-card">
        ${avatar(demoUser.name, 0)}
        <h3>${demoUser.name}</h3>
        <p class="muted" style="margin:0">${demoUser.email}</p>
        <div class="stats">
          <div><b>${joined.length}</b><span>Groups</span></div>
          <div><b>${courses}</b><span>Courses</span></div>
          <div><b>${joined.filter((g) => g.upcoming).length}</b><span>Upcoming</span></div>
        </div>
      </div>
      <button id="out" class="btn secondary">Log out</button>
      <p class="muted center" style="margin-top:24px">StudyMate demo · UG Project Management Group 03</p></div>`;
    document.getElementById("out").onclick = () => { state.loggedIn = false; location.hash = "#/login"; };
  },
};

function scrollChat() { requestAnimationFrame(() => { app.scrollTop = app.scrollHeight; }); }

// ---------- Router ----------
function render(animate = true) {
  const [, page, id] = (location.hash || "#/home").split("/");
  let show = screens[page] ? page : "home";
  if (!state.loggedIn && show !== "login") show = "login";
  nav.classList.toggle("hidden", show === "login" || show === "group" || show === "chat");
  live.refresh = null;
  document.getElementById("topbar").classList.toggle("hidden", show === "login");
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.tab === show || (show === "create" && a.dataset.tab === "home")));
  document.querySelectorAll(".top-links a").forEach((a) => a.classList.toggle("active", a.dataset.tab === show || ((show === "group" || show === "create" || show === "chat") && a.dataset.tab === "home")));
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
