
// =====================================
// STUDYMATE - JAVASCRIPT
// =====================================

// SAMPLE STUDY GROUPS
let groups = JSON.parse(localStorage.getItem("studyGroups")) || [
    {
        id: 1,
        course: "DCIT 303",
        name: "Networks Exam Prep",
        date: "2026-12-22",
        time: "16:00",
        venue: "Balme Library, Room 2",
        members: 5,
        maxMembers: 8,
        host: "Kofi M.",
        description: "We will go through subnetting, the OSI model and past questions before the exam. Bring your NetAcad notes.",
        joined: false
    },
    {
        id: 2,
        course: "DCIT 313",
        name: "AI Agents Study Session",
        date: "2026-12-23",
        time: "14:00",
        venue: "CS Lab 2",
        members: 3,
        maxMembers: 6,
        host: "Ama K.",
        description: "A study session covering intelligent agents and artificial intelligence.",
        joined: false
    },
    {
        id: 3,
        course: "DCIT 323",
        name: "Web Design Revision",
        date: "2026-12-25",
        time: "18:00",
        venue: "Online (Zoom)",
        members: 7,
        maxMembers: 10,
        host: "Yaw D.",
        description: "We will revise HTML, CSS, JavaScript and practical web development.",
        joined: false
    },
    {
        id: 4,
        course: "DCIT 321",
        name: "Capstone Planning",
        date: "2026-12-01",
        time: "15:00",
        venue: "CS Lab 1",
        members: 6,
        maxMembers: 6,
        host: "Efua A.",
        description: "Discussing project ideas and planning.",
        joined: false
    }
];

let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let selectedGroup = null;
let activeFilter = "all";

// SAVE GROUPS
function saveGroups() {
    localStorage.setItem("studyGroups", JSON.stringify(groups));
}

// FORMAT DATE
function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short"
    });
}

// FORMAT TIME
function formatTime(time) {
    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit"
    });
}

// CHECK DATE RANGE
function isToday(date) {
    return date === new Date().toLocaleDateString("en-CA");
}

function isThisWeek(date) {
    const today = new Date();
    const selected = new Date(date + "T00:00:00");

    const start = new Date(today);
    start.setHours(0, 0, 0, 0);
    start.setDate(today.getDate() - today.getDay());

    const end = new Date(start);
    end.setDate(start.getDate() + 7);

    return selected >= start && selected < end;
}

// =====================================
// LOGIN AND REGISTRATION
// =====================================

const loginPage = document.getElementById("login-page");
const mainApp = document.getElementById("main-app");

const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

document.getElementById("show-signup").onclick = function(e) {
    e.preventDefault();
    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
    document.querySelector(".brand").classList.add("hidden");
};

document.getElementById("show-login").onclick = function(e) {
    e.preventDefault();
    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    document.querySelector(".brand").classList.remove("hidden");
};

function openApp() {
    loginPage.classList.add("hidden");
    mainApp.classList.remove("hidden");

    document.getElementById("welcome-message").textContent =
        "Hi " + currentUser.name.split(" ")[0] + ",";

    document.getElementById("profile-name").textContent =
        currentUser.name;

    document.getElementById("profile-email").textContent =
        currentUser.email;

    renderGroups();
    renderMyGroups();
}

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u =>
        u.email === email && u.password === password
    );

    if (!user) {
        alert("Invalid email or password. Please register first.");
        return;
    }

    currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    openApp();
});

signupForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;

    if (!email.endsWith("@st.ug.edu.gh")) {
        alert("Please use your University of Ghana email.");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.email === email)) {
        alert("An account with this email already exists.");
        return;
    }

    const user = { name, email, password };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify(user));

    openApp();
});

// AUTO LOGIN
if (currentUser) {
    openApp();
}

// =====================================
// PAGE NAVIGATION
// =====================================

function showPage(pageId) {
    document.querySelectorAll(".app-page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.page === pageId
        );
    });

    if (pageId === "home-page") renderGroups();
    if (pageId === "my-groups-page") renderMyGroups();
}

document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        showPage(btn.dataset.page);
    });
});

document.getElementById("create-shortcut").onclick = () => {
    showPage("create-page");
};

document.getElementById("back-home").onclick = () => {
    showPage("home-page");
};

// =====================================
// DISPLAY STUDY GROUPS
// =====================================

function renderGroups() {
    const container = document.getElementById("groups-list");
    const search = document.getElementById("search-input").value.toLowerCase();

    container.innerHTML = "";

    const filteredGroups = groups.filter(group => {
           const matchesSearch =
    group.course.toLowerCase().includes(search) ||
    group.name.toLowerCase().includes(search) ||
    group.venue.toLowerCase().includes(search);

        let matchesFilter = true;

        if (activeFilter === "today") {
            matchesFilter = isToday(group.date);
        }

        if (activeFilter === "week") {
            matchesFilter = isThisWeek(group.date);
        }

        return matchesSearch && matchesFilter;
    });

    if (filteredGroups.length === 0) {
        container.innerHTML =
            '<p class="empty-message">No study groups found.</p>';
        return;
    }

    filteredGroups.forEach(group => {
        const card = document.createElement("div");
        card.className = "group-card";

        card.innerHTML = `
            <span class="course-tag">${group.course}</span>
            <h3>${group.name}</h3>
            <p>${formatDate(group.date)} · ${formatTime(group.time)} · ${group.venue}</p>
            <p class="members">${group.members} of ${group.maxMembers} members</p>
        `;

        card.onclick = () => openGroupDetails(group.id);

        container.appendChild(card);
    });
}

// SEARCH
document.getElementById("search-input").addEventListener("input", renderGroups);

// FILTERS
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        document.querySelectorAll(".filter-btn").forEach(b => {
            b.classList.remove("active");
        });

        this.classList.add("active");
        activeFilter = this.dataset.filter;

        renderGroups();
    });
});

// =====================================
// GROUP DETAILS
// =====================================

function openGroupDetails(id) {
    selectedGroup = groups.find(group => group.id === id);

    if (!selectedGroup) return;

    const group = selectedGroup;

    document.getElementById("group-details").innerHTML = `
        <span class="course-tag">${group.course}</span>
        <h2>${group.name}</h2>

        <div class="details-info">
            <div class="detail-row">
                <span>When</span>
                <span>${formatDate(group.date)}, ${formatTime(group.time)}</span>
            </div>

            <div class="detail-row">
                <span>Where</span>
                <span>${group.venue}</span>
            </div>

            <div class="detail-row">
                <span>Members</span>
                <span>${group.members} of ${group.maxMembers} joined</span>
            </div>

            <div class="detail-row">
                <span>Host</span>
                <span>${group.host}</span>
            </div>
        </div>

        <div class="details-about">
            <h3>About</h3>
            <p>${group.description || "No description provided."}</p>
        </div>

        <div class="details-about">
            <h3>Members</h3>
            <p>${group.host} and other study group members</p>
        </div>

        <button class="primary-btn" id="join-btn">
            ${group.joined ? "Leave group" : "Join group"}
        </button>
    `;

    document.getElementById("join-btn").onclick = () => {
        if (group.joined) {
            group.members--;
            group.joined = false;
        } else {
            if (group.members >= group.maxMembers) {
                alert("This group is already full.");
                return;
            }

            group.members++;
            group.joined = true;
        }

        saveGroups();
        renderMyGroups();
        openGroupDetails(id);
    };

   showPage("details-page");
window.scrollTo({ top: 0, behavior: "smooth" });
}

// =====================================
// CREATE A GROUP
// =====================================

document.getElementById("create-group-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const newGroup = {
        id: Date.now(),
        course: document.getElementById("course-code").value.toUpperCase().trim(),
        name: document.getElementById("group-name").value.trim(),
        date: document.getElementById("group-date").value,
        time: document.getElementById("group-time").value,
        venue: document.getElementById("venue").value.trim(),
        members: 1,
        maxMembers: Number(document.getElementById("max-members").value),
        host: currentUser.name,
        description: document.getElementById("description").value.trim(),
        joined: true
    };

    if (newGroup.maxMembers < 2 || newGroup.maxMembers > 50) {
        alert("Maximum members must be between 2 and 50.");
        return;
    }

    if (newGroup.date < new Date().toLocaleDateString("en-CA")) {
        alert("Please select today or a future date.");
        return;
    }

    groups.unshift(newGroup);
    saveGroups();

    this.reset();

    alert("Your study group has been created successfully!");

    showPage("my-groups-page");
});

// =====================================
// MY GROUPS
// =====================================

function renderMyGroups() {
    const upcoming = document.getElementById("upcoming-groups");
    const past = document.getElementById("past-groups");

    upcoming.innerHTML = "";
    past.innerHTML = "";

    const today = new Date().toLocaleDateString("en-CA");

    const myGroups = groups.filter(group =>
        group.joined || group.host === currentUser.name
    );

    const upcomingGroups = myGroups.filter(g => g.date >= today);
    const pastGroups = myGroups.filter(g => g.date < today);

    function createMyGroupCard(group) {
        const card = document.createElement("div");
        card.className = "group-card";

        card.innerHTML = `
            <span class="course-tag">${group.course}</span>
            <h3>${group.name}</h3>
            <p>${formatDate(group.date)} · ${formatTime(group.time)} · ${group.venue}</p>
            <p class="members">${group.members} of ${group.maxMembers} members</p>
        `;

        card.onclick = () => openGroupDetails(group.id);

        return card;
    }

    if (upcomingGroups.length === 0) {
        upcoming.innerHTML =
            '<p class="empty-message">No upcoming study groups.</p>';
    } else {
        upcomingGroups.forEach(group => {
            upcoming.appendChild(createMyGroupCard(group));

            const reminder = document.createElement("p");
            reminder.className = "reminder";
            reminder.textContent = "Reminder set for 1 hour before";

            upcoming.appendChild(reminder);
        });
    }

    if (pastGroups.length === 0) {
        past.innerHTML =
            '<p class="empty-message">No past study groups.</p>';
    } else {
        pastGroups.forEach(group => {
            past.appendChild(createMyGroupCard(group));
        });
    }
}

// =====================================
// LOGOUT
// =====================================

document.getElementById("logout-btn").onclick = () => {
    localStorage.removeItem("currentUser");
    currentUser = null;

    mainApp.classList.add("hidden");
    loginPage.classList.remove("hidden");

    loginForm.reset();
    signupForm.reset();

    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    document.querySelector(".brand").classList.remove("hidden");
};
