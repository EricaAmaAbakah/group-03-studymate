// StudyMate – front-end demo
// Data is saved in the browser (localStorage) until the back end is ready.

const STORE = "studymate-data-v1";

const sampleGroups = [
  { id: 1, course: "DCIT 303", title: "Networks Exam Prep", date: "2026-12-22", time: "16:00", venue: "Balme Library, Room 2", max: 8, host: "Kofi M.", about: "We will go through subnetting, the OSI model and past questions before the exam. Bring your NetAcad notes.", members: ["Kofi M.", "Ama K.", "Yaw D.", "Efua A.", "Kwame O."] },
  { id: 2, course: "DCIT 313", title: "AI Agents Study Session", date: "2026-12-23", time: "14:00", venue: "CS Lab 2", max: 6, host: "Adwoa B.", about: "Going over search algorithms and table-driven agents.", members: ["Adwoa B.", "Kojo T.", "Esi N."] },
  { id: 3, course: "DCIT 323", title: "Web Design Revision", date: "2026-12-24", time: "18:00", venue: "Online (Zoom)", max: 10, host: "Akua S.", about: "HTML, CSS and JavaScript revision with practice questions.", members: ["Akua S.", "Yaa P.", "Fiifi G.", "Nana A.", "Kofi B.", "Abena O.", "Selorm K."] },
  { id: 4, course: "DCIT 301", title: "Operating Systems Past Questions", date: "2026-12-26", time: "10:00", venue: "N Block, Room 5", max: 8, host: "Kwesi A.", about: "Process scheduling, memory management and deadlocks.", members: ["Kwesi A.", "Mansa D."] },
];

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if (saved) return saved;
  } catch (e) { /* ignore */ }
  return { user: null, groups: sampleGroups, joined: [] };
}
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

let state = load();
let filter = "all";
const app = document.getElementById("app");
const nav = document.getElementById("nav");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function niceDate(d, t) {
  const date = new Date(d + "T" + (t || "00:00"));
  const day = date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return day + " · " + time;
}

function card(g) {
  const full = g.members.length >= g.max;
  return `<a class="card" href="#/group/${g.id}">
    <span class="tag">${esc(g.course)}</span>
    <h3>${esc(g.title)}</h3>
    <div class="meta">${niceDate(g.date, g.time)} · ${esc(g.venue)}</div>
    <div class="members ${full ? "full" : ""}">${g.members.length} of ${g.max} members${full ? " (full)" : ""}</div>
  </a>`;
}

function inFilter(g) {
  if (filter === "all") return true;
  const days = (new Date(g.date) - new Date(new Date().toDateString())) / 86400000;
  if (filter === "today") return days === 0;
  if (filter === "week") return days >= 0 && days < 7;
  return true;
}

// ---------- Screens ----------
const screens = {
  login() {
    app.innerHTML = `<a class="link" href="#/home">← Back to groups</a><div class="login">
      <p class="brand">StudyMate</p>
      <p class="muted">Log in to join groups, create your own and get reminders</p>
      <form id="loginForm">
        <label for="email">University email</label>
        <input id="email" type="email" placeholder="you@st.ug.edu.gh" required>
        <label for="name">Your name</label>
        <input id="name" placeholder="e.g. Ama Mensah" required>
        <div id="err" class="error hidden"></div>
        <button class="btn" type="submit">Log in</button>
      </form>
    </div>`;
    document.getElementById("loginForm").onsubmit = (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim().toLowerCase();
      const name = document.getElementById("name").value.trim();
      const err = document.getElementById("err");
      if (!/^[^@\s]+@(st\.)?ug\.edu\.gh$/.test(email)) {
        err.textContent = "Please use your UG email (ending in @st.ug.edu.gh).";
        err.classList.remove("hidden");
        return;
      }
      state.user = { email, name };
      save();
      const next = sessionStorage.getItem("next") || "#/home";
      sessionStorage.removeItem("next");
      location.hash = next;
    };
  },

  home() {
    const q = (sessionStorage.getItem("q") || "");
    app.innerHTML = `<p class="muted">${state.user ? "Hi " + esc(state.user.name.split(" ")[0]) + "," : "Welcome to StudyMate"}</p>
      <h1>Find a study group</h1>
      <label for="search">Search</label>
      <input id="search" placeholder="Course code, e.g. DCIT 303" value="${esc(q)}">
      <div class="chips">
        <button class="chip ${filter === "all" ? "active" : ""}" data-f="all">All</button>
        <button class="chip ${filter === "today" ? "active" : ""}" data-f="today">Today</button>
        <button class="chip ${filter === "week" ? "active" : ""}" data-f="week">This week</button>
      </div>
      <h2>Study groups</h2>
      <div id="list"></div>
      <a class="fab" href="#/create" aria-label="Create a group">+</a>`;
    const list = document.getElementById("list");
    const draw = () => {
      const term = document.getElementById("search").value.trim().toLowerCase().replace(/\s+/g, "");
      sessionStorage.setItem("q", document.getElementById("search").value);
      const found = state.groups
        .filter((g) => !term || (g.course + g.title).toLowerCase().replace(/\s+/g, "").includes(term))
        .filter(inFilter)
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
      list.innerHTML = found.length ? found.map(card).join("") : `<p class="empty">No groups found. Why not create one?</p>`;
    };
    document.getElementById("search").oninput = draw;
    document.querySelectorAll(".chip").forEach((c) => (c.onclick = () => { filter = c.dataset.f; screens.home(); }));
    draw();
  },

  group(id) {
    const g = state.groups.find((x) => x.id === Number(id));
    if (!g) { location.hash = "#/home"; return; }
    const me = state.user ? state.user.name : null;
    const joined = !!me && g.members.includes(me);
    const full = g.members.length >= g.max;
    app.innerHTML = `<a class="link" href="#/home">← Back</a>
      <p style="margin-top:16px"><span class="tag">${esc(g.course)}</span></p>
      <h1>${esc(g.title)}</h1>
      <div class="info">
        <div><span>When</span><span>${niceDate(g.date, g.time)}</span></div>
        <div><span>Where</span><span>${esc(g.venue)}</span></div>
        <div><span>Members</span><span>${g.members.length} of ${g.max} joined</span></div>
        <div><span>Host</span><span>${esc(g.host)}</span></div>
      </div>
      <h2>About</h2><p class="muted">${esc(g.about || "No description yet.")}</p>
      <h2>Members</h2><p class="muted">${g.members.map(esc).join(" · ")}</p>
      ${joined
        ? `<p class="muted">You're in this group. We'll remind you 1 hour before it starts.</p><button id="act" class="btn secondary">Leave group</button>`
        : `<button id="act" class="btn" ${full ? "disabled style='opacity:.5'" : ""}>${full ? "Group is full" : "Join group"}</button>`}`;
    document.getElementById("act").onclick = () => {
      if (!me) { needLogin("#/group/" + id); return; }
      if (joined) {
        g.members = g.members.filter((m) => m !== me);
        state.joined = state.joined.filter((j) => j !== g.id);
      } else if (!full) {
        g.members.push(me);
        state.joined.push(g.id);
      }
      save();
      screens.group(id);
    };
  },

  create() {
    const today = new Date().toISOString().slice(0, 10);
    app.innerHTML = `<h1>Create a group</h1>
      <form id="createForm">
        <label for="course">Course code</label><input id="course" placeholder="e.g. DCIT 303" required>
        <label for="title">Group name</label><input id="title" placeholder="e.g. Networks Exam Prep" required>
        <div class="row">
          <div><label for="date">Date</label><input id="date" type="date" min="${today}" required></div>
          <div><label for="time">Time</label><input id="time" type="time" required></div>
        </div>
        <label for="venue">Venue</label><input id="venue" placeholder="e.g. Balme Library, Room 2" required>
        <label for="max">Maximum members</label><input id="max" type="number" min="2" max="50" value="8" required>
        <label for="about">About (optional)</label><textarea id="about" rows="3" placeholder="What will you study?"></textarea>
        <button class="btn" type="submit">Create group</button>
      </form>`;
    document.getElementById("createForm").onsubmit = (e) => {
      e.preventDefault();
      const v = (k) => document.getElementById(k).value.trim();
      const id = Math.max(0, ...state.groups.map((g) => g.id)) + 1;
      state.groups.push({
        id, course: v("course").toUpperCase(), title: v("title"), date: v("date"), time: v("time"),
        venue: v("venue"), max: Number(v("max")), host: state.user.name, about: v("about"), members: [state.user.name],
      });
      state.joined.push(id);
      save();
      location.hash = "#/group/" + id;
    };
  },

  mine() {
    const mine = state.groups.filter((g) => g.members.includes(state.user.name))
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    app.innerHTML = `<h1>My groups</h1>` + (mine.length
      ? mine.map((g) => card(g) + `<p class="note">Reminder set for 1 hour before</p>`).join("")
      : `<p class="empty">You haven't joined any groups yet.<br><a class="link" href="#/home">Find a group</a></p>`);
  },

  profile() {
    app.innerHTML = `<h1>Profile</h1>
      <div class="info">
        <div><span>Name</span><span>${esc(state.user.name)}</span></div>
        <div><span>Email</span><span>${esc(state.user.email)}</span></div>
        <div><span>Groups</span><span>${state.groups.filter((g) => g.members.includes(state.user.name)).length} joined</span></div>
      </div>
      <button id="out" class="btn secondary">Log out</button>
      <p class="muted" style="margin-top:24px">StudyMate · UG Project Management Group 03</p>`;
    document.getElementById("out").onclick = () => { state.user = null; save(); location.hash = "#/login"; };
  },
};

// ---------- Router ----------
function needLogin(next) {
  sessionStorage.setItem("next", next);
  location.hash = "#/login";
}

function route() {
  const [, page, id] = (location.hash || "#/home").split("/");
  const show = screens[page] ? page : "home";
  if (!state.user && ["create", "mine", "profile"].includes(show)) { needLogin("#/" + show); return; }
  if (state.user && show === "login") { location.hash = "#/home"; return; }
  nav.classList.toggle("hidden", show === "login" || show === "group");
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.tab === show));
  window.scrollTo(0, 0);
  screens[show](id);
}

window.addEventListener("hashchange", route);
route();
