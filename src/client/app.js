// StudyMate – presentation demo
// A demo user (Erica) is already logged in. Data lives in memory only,
// so every visit starts with the same demo data (matches the Figma screens).

const demoUser = { name: "Erica Ama Abakah", first: "Erica", email: "aeabakah001@st.ug.edu.gh" };

const freshData = () => ({
  loggedIn: true,
  groups: [
    { id: 1, course: "DCIT 303", title: "Networks Exam Prep", day: "Tue 9 Dec", time: "4:00 PM", timeRange: "4:00 – 6:00 PM", venue: "Balme Library, Room 2", max: 8, host: "Kofi M.", when: ["today", "week"], upcoming: true,
      about: "We will go through subnetting, the OSI model and past questions before the exam. Bring your NetAcad notes.",
      members: ["Kofi M.", "Ama K.", "Yaw D.", "Efua A.", "Kwame O."], joined: false },
    { id: 2, course: "DCIT 313", title: "AI Agents Study Session", day: "Wed 10 Dec", time: "2:00 PM", timeRange: "2:00 – 4:00 PM", venue: "CS Lab 2", max: 6, host: "Adwoa B.", when: ["week"], upcoming: true,
      about: "Going over search algorithms and table-driven agents for Project 1.",
      members: ["Adwoa B.", "Kojo T.", "Erica A."], joined: true },
    { id: 3, course: "DCIT 323", title: "Web Design Revision", day: "Thu 11 Dec", time: "6:00 PM", timeRange: "6:00 – 7:30 PM", venue: "Online (Zoom)", max: 10, host: "Akua S.", when: ["week"], upcoming: true,
      about: "HTML, CSS and JavaScript revision with practice questions.",
      members: ["Akua S.", "Yaa P.", "Fiifi G.", "Nana A.", "Kofi B.", "Abena O.", "Selorm K."], joined: false },
    { id: 4, course: "DCIT 321", title: "Capstone Planning", day: "Mon 1 Dec", time: "3:00 PM", timeRange: "3:00 – 5:00 PM", venue: "CS Lab 1", max: 6, host: "Erica A.", when: [], upcoming: false,
      about: "Planning the HostelHub capstone features and Figma designs.",
      members: ["Erica A.", "John B.", "Alvin A.", "Valerie M.", "Nana N.", "Vinyo N."], joined: true },
  ],
});

let state = freshData();
let filter = "all";
let query = "";
const app = document.getElementById("app");
const nav = document.getElementById("nav");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const count = (g) => g.members.length + (g.joined && !g.members.includes("Erica A.") ? 1 : 0);

function card(g) {
  return `<a class="card" href="#/group/${g.id}">
    <span class="tag">${esc(g.course)}</span>
    <h3>${esc(g.title)}</h3>
    <div class="meta">${esc(g.day)} · ${esc(g.time)} · ${esc(g.venue)}</div>
    <div class="members">${count(g)} of ${g.max} members</div>
  </a>`;
}

// ---------- Screens (same order as Figma) ----------
const screens = {
  // 1 · Login
  login() {
    app.innerHTML = `<div class="login">
      <p class="brand">StudyMate</p>
      <p class="muted">Find people to study with on campus</p>
      <form id="loginForm">
        <label for="email">University email</label>
        <input id="email" type="email" value="${demoUser.email}" placeholder="you@st.ug.edu.gh">
        <label for="pw">Password</label>
        <input id="pw" type="password" value="studymate" placeholder="••••••••">
        <button class="btn" type="submit">Log in</button>
      </form>
      <p class="center"><a class="link" href="#/home" id="signup">New here? Create an account</a></p>
    </div>`;
    const enter = (e) => { e.preventDefault(); state.loggedIn = true; location.hash = "#/home"; };
    document.getElementById("loginForm").onsubmit = enter;
    document.getElementById("signup").onclick = enter;
  },

  // 2 · Home / Search
  home() {
    app.innerHTML = `<p class="muted">Hi ${demoUser.first},</p>
      <h1>Find a study group</h1>
      <label for="search">Search</label>
      <input id="search" placeholder="Course code, e.g. DCIT 303" value="${esc(query)}">
      <div class="chips">
        <button class="chip ${filter === "all" ? "active" : ""}" data-f="all">All</button>
        <button class="chip ${filter === "today" ? "active" : ""}" data-f="today">Today</button>
        <button class="chip ${filter === "week" ? "active" : ""}" data-f="week">This week</button>
      </div>
      <div class="section-head"><h2>Groups this week</h2><a class="link" href="#/create">+ New group</a></div>
      <div id="list"></div>`;
    const list = document.getElementById("list");
    const draw = () => {
      query = document.getElementById("search").value;
      const term = query.trim().toLowerCase().replace(/\s+/g, "");
      const found = state.groups
        .filter((g) => g.upcoming)
        .filter((g) => filter === "all" || g.when.includes(filter))
        .filter((g) => !term || (g.course + g.title).toLowerCase().replace(/\s+/g, "").includes(term));
      list.innerHTML = found.length ? found.map(card).join("") : `<p class="empty">No groups found. <a class="link" href="#/create">Create one</a></p>`;
    };
    document.getElementById("search").oninput = draw;
    document.querySelectorAll(".chip").forEach((c) => (c.onclick = () => { filter = c.dataset.f; screens.home(); }));
    draw();
  },

  // 3 · Group Details
  group(id) {
    const g = state.groups.find((x) => x.id === Number(id));
    if (!g) { location.hash = "#/home"; return; }
    const members = (g.joined && !g.members.includes("Erica A.") ? [...g.members, "Erica A."] : g.members).map((m) => (m === "Erica A." ? "Erica A. (you)" : m));
    const full = !g.joined && count(g) >= g.max;
    app.innerHTML = `<a class="link" href="javascript:history.back()">← Back</a>
      <p style="margin-top:16px"><span class="tag">${esc(g.course)}</span></p>
      <h1>${esc(g.title)}</h1>
      <div class="info">
        <div><span>When</span><span>${esc(g.day)}, ${esc(g.timeRange)}</span></div>
        <div><span>Where</span><span>${esc(g.venue)}</span></div>
        <div><span>Members</span><span>${count(g)} of ${g.max} joined</span></div>
        <div><span>Host</span><span>${esc(g.host)}</span></div>
      </div>
      <h2>About</h2><p class="muted">${esc(g.about)}</p>
      <h2>Members</h2><p class="muted">${members.map(esc).join(" · ")}</p>
      <div class="bottom-action">
        ${!g.upcoming ? `<p class="muted center">This session has ended.</p>`
          : g.joined ? `<p class="muted center">You're in! Reminder set for 1 hour before.</p><button id="act" class="btn secondary">Leave group</button>`
          : `<button id="act" class="btn" ${full ? "disabled" : ""}>${full ? "Group is full" : "Join group"}</button>`}
      </div>`;
    const act = document.getElementById("act");
    if (act) act.onclick = () => { g.joined = !g.joined; screens.group(id); };
  },

  // 4 · Create Group
  create() {
    app.innerHTML = `<h1>Create a group</h1>
      <form id="createForm">
        <label for="course">Course code</label><input id="course" placeholder="e.g. DCIT 303" required>
        <label for="title">Group name</label><input id="title" placeholder="e.g. Networks Exam Prep" required>
        <div class="row">
          <div><label for="date">Date</label><input id="date" type="date" required></div>
          <div><label for="time">Time</label><input id="time" type="time" required></div>
        </div>
        <label for="venue">Venue</label><input id="venue" placeholder="e.g. Balme Library, Room 2" required>
        <label for="max">Maximum members</label><input id="max" type="number" min="2" max="50" value="8" required>
        <button class="btn" type="submit">Create group</button>
      </form>`;
    document.getElementById("createForm").onsubmit = (e) => {
      e.preventDefault();
      const v = (k) => document.getElementById(k).value.trim();
      const d = new Date(v("date") + "T" + v("time"));
      const day = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
      const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      const id = Math.max(...state.groups.map((g) => g.id)) + 1;
      state.groups.unshift({
        id, course: v("course").toUpperCase(), title: v("title"), day, time, timeRange: time, venue: v("venue"),
        max: Number(v("max")), host: "Erica A. (you)", when: ["week"], upcoming: true,
        about: "New study group created by Erica.", members: [], joined: true,
      });
      location.hash = "#/group/" + id;
    };
  },

  // 5 · My Groups
  mine() {
    const upcoming = state.groups.filter((g) => g.joined && g.upcoming);
    const past = state.groups.filter((g) => g.joined && !g.upcoming);
    app.innerHTML = `<h1>My groups</h1>
      <h2>Upcoming</h2>
      ${upcoming.length ? upcoming.map((g) => card(g) + `<p class="note">Reminder set for 1 hour before</p>`).join("")
        : `<p class="empty">No upcoming groups. <a class="link" href="#/home">Find one</a></p>`}
      ${past.length ? `<h2>Past</h2>` + past.map(card).join("") : ""}`;
  },

  // Profile (bottom menu)
  profile() {
    app.innerHTML = `<h1>Profile</h1>
      <div class="info">
        <div><span>Name</span><span>${demoUser.name}</span></div>
        <div><span>Email</span><span>${demoUser.email}</span></div>
        <div><span>Groups</span><span>${state.groups.filter((g) => g.joined).length} joined</span></div>
      </div>
      <button id="out" class="btn secondary">Log out</button>
      <p class="muted center" style="margin-top:24px">StudyMate demo · UG Project Management Group 03</p>`;
    document.getElementById("out").onclick = () => { state.loggedIn = false; location.hash = "#/login"; };
  },
};

// ---------- Router ----------
function route() {
  const [, page, id] = (location.hash || "#/home").split("/");
  let show = screens[page] ? page : "home";
  if (!state.loggedIn && show !== "login") show = "login";
  nav.classList.toggle("hidden", show === "login" || show === "group");
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.tab === show || (show === "create" && a.dataset.tab === "home")));
  window.scrollTo(0, 0);
  screens[show](id);
}

window.addEventListener("hashchange", route);
route();
