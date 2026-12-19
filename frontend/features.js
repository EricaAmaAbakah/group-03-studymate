// ==========================================
// STUDYMATE - EXTRA FEATURES
// ==========================================

// SAVED GROUPS
let savedGroups = JSON.parse(localStorage.getItem("savedGroups")) || [];

// NOTIFICATIONS
let notifications = JSON.parse(localStorage.getItem("studyNotifications")) || [];

// CALENDAR
let calendarDate = new Date();
let selectedCalendarDate = getLocalDateString(new Date());

function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function saveFeatures() {
    localStorage.setItem("savedGroups", JSON.stringify(savedGroups));
    localStorage.setItem("studyNotifications", JSON.stringify(notifications));
}

function addNotification(title, message, icon = "🔔") {
    notifications.unshift({
        id: Date.now(),
        title,
        message,
        icon,
        date: new Date().toLocaleString()
    });

    notifications = notifications.slice(0, 50);
    saveFeatures();
    renderNotifications();
}

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function renderDashboardStats() {
    if (!currentUser) return;

    const today = getLocalDateString(new Date());

    const myGroups = groups.filter(group =>
        group.joined || group.host === currentUser.name
    );

    document.getElementById("total-groups").textContent = groups.length;
    document.getElementById("joined-groups").textContent = myGroups.length;
    document.getElementById("upcoming-count").textContent =
        myGroups.filter(group => group.date >= today).length;
}

// ==========================================
// SAVED GROUPS
// ==========================================

function toggleSavedGroup(groupId) {
    const alreadySaved = savedGroups.includes(groupId);

    if (alreadySaved) {
        savedGroups = savedGroups.filter(id => id !== groupId);
        addNotification("Group removed", "A study group was removed from your saved list.", "♡");
    } else {
        savedGroups.push(groupId);
        addNotification("Group saved", "You saved a study group to check out later.", "♡");
    }

    saveFeatures();
    renderGroups();
    renderSavedGroups();
}

function addBookmarkButtons() {
    document.querySelectorAll("#groups-list .group-card, #upcoming-groups .group-card, #past-groups .group-card").forEach(card => {
        if (card.querySelector(".save-group-btn")) return;

        const groupName = card.querySelector("h3")?.textContent;
        const group = groups.find(item => item.name === groupName);

        if (!group) return;

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const status = document.createElement("span");
        status.className = "group-status";
        status.textContent = group.members >= group.maxMembers
            ? "GROUP FULL"
            : `${group.maxMembers - group.members} SPOTS LEFT`;

        if (group.members >= group.maxMembers) {
            status.classList.add("full");
        }

        const saveButton = document.createElement("button");
        saveButton.className = "save-group-btn";
        saveButton.textContent = savedGroups.includes(group.id)
            ? "♥ Saved"
            : "♡ Save";

        saveButton.addEventListener("click", event => {
            event.stopPropagation();
            toggleSavedGroup(group.id);
        });

        actions.append(status, saveButton);
        card.appendChild(actions);
    });
}

function renderSavedGroups() {
    const container = document.getElementById("saved-groups-list");
    if (!container) return;

    container.innerHTML = "";

    const saved = groups.filter(group => savedGroups.includes(group.id));

    if (saved.length === 0) {
        container.innerHTML = `
            <p class="empty-message">
                You haven't saved any groups yet. Browse study groups and tap Save.
            </p>
        `;
        return;
    }

    saved.forEach(group => {
        const card = createFeatureGroupCard(group);
        container.appendChild(card);
    });
}

// ==========================================
// REUSABLE GROUP CARD
// ==========================================

function createFeatureGroupCard(group) {
    const card = document.createElement("div");
    card.className = "group-card";

    const course = document.createElement("span");
    course.className = "course-tag";
    course.textContent = group.course;

    const title = document.createElement("h3");
    title.textContent = group.name;

    const date = document.createElement("p");
    date.textContent = `${formatDate(group.date)} · ${formatTime(group.time)}`;

    const venue = document.createElement("p");
    venue.textContent = group.venue;

    const members = document.createElement("p");
    members.className = "members";
    members.textContent = `${group.members} of ${group.maxMembers} members`;

    const button = document.createElement("button");
    button.className = "save-group-btn";
    button.textContent = "View group";

    button.addEventListener("click", () => openGroupDetails(group.id));

    card.append(course, title, date, venue, members, button);
    card.addEventListener("click", event => {
        if (event.target !== button) openGroupDetails(group.id);
    });

    return card;
}

// ==========================================
// NOTIFICATIONS
// ==========================================

function renderNotifications() {
    const container = document.getElementById("notifications-list");
    const count = document.getElementById("notification-count");

    if (!container || !count) return;

    container.innerHTML = "";

    count.textContent = notifications.length;
    count.classList.toggle("hidden", notifications.length === 0);

    if (notifications.length === 0) {
        container.innerHTML = `
            <p class="empty-message">You're all caught up. No notifications yet.</p>
        `;
        return;
    }

    notifications.forEach(notification => {
        const item = document.createElement("div");
        item.className = "notification-item";

        const icon = document.createElement("div");
        icon.className = "notification-icon";
        icon.textContent = notification.icon;

        const content = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = notification.title;

        const message = document.createElement("p");
        message.textContent = notification.message;

        const date = document.createElement("small");
        date.textContent = notification.date;

        content.append(title, message, date);
        item.append(icon, content);
        container.appendChild(item);
    });
}

document.getElementById("clear-notifications").addEventListener("click", () => {
    notifications = [];
    saveFeatures();
    renderNotifications();
});

// ==========================================
// CALENDAR
// ==========================================

function renderCalendar() {
    const grid = document.getElementById("calendar-grid");
    const monthLabel = document.getElementById("calendar-month");

    if (!grid || !monthLabel) return;

    grid.innerHTML = "";

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    monthLabel.textContent = calendarDate.toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric"
    });

    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(day => {
        const heading = document.createElement("div");
        heading.className = "calendar-day weekday";
        heading.textContent = day;
        grid.appendChild(heading);
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        const blank = document.createElement("div");
        grid.appendChild(blank);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dateString = getLocalDateString(date);

        const button = document.createElement("button");
        button.className = "calendar-day";
        button.textContent = day;

        if (dateString === selectedCalendarDate) {
            button.classList.add("selected");
        }

        if (groups.some(group => group.date === dateString)) {
            button.classList.add("has-event");
        }

        button.addEventListener("click", () => {
            selectedCalendarDate = dateString;
            renderCalendar();
            renderCalendarEvents();
        });

        grid.appendChild(button);
    }

    renderCalendarEvents();
}

function renderCalendarEvents() {
    const container = document.getElementById("calendar-events");
    if (!container) return;

    container.innerHTML = "";

    const events = groups.filter(group => group.date === selectedCalendarDate);

    if (events.length === 0) {
        container.innerHTML = `
            <p class="empty-message">No study sessions scheduled for this date.</p>
        `;
        return;
    }

    events.forEach(group => {
        const card = createFeatureGroupCard(group);
        container.appendChild(card);
    });
}

document.getElementById("previous-month").addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
});

document.getElementById("next-month").addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderCalendar();
});

// ==========================================
// DARK MODE
// ==========================================

const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");

    themeToggle.textContent = theme === "dark"
        ? "☀️ Switch to light mode"
        : "🌙 Switch to dark mode";

    localStorage.setItem("studyMateTheme", theme);
}

applyTheme(localStorage.getItem("studyMateTheme") || "light");

themeToggle.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

    applyTheme(newTheme);
});

// ==========================================
// CONNECT FEATURES TO EXISTING WEBSITE
// ==========================================

// Add bookmark buttons after the original group cards are displayed.
const originalRenderGroups = renderGroups;

renderGroups = function() {
    originalRenderGroups();
    addBookmarkButtons();
    renderDashboardStats();
};

// Add bookmark buttons to My Groups as well.
const originalRenderMyGroups = renderMyGroups;

renderMyGroups = function() {
    originalRenderMyGroups();
    addBookmarkButtons();
    renderDashboardStats();
};

// Extend page navigation.
const originalShowPage = showPage;

showPage = function(pageId) {
    originalShowPage(pageId);

    if (pageId === "saved-page") renderSavedGroups();
    if (pageId === "calendar-page") renderCalendar();
    if (pageId === "notifications-page") renderNotifications();

    window.scrollTo({ top: 0, behavior: "smooth" });
};

// Track joining and leaving groups.
const originalOpenGroupDetails = openGroupDetails;

openGroupDetails = function(id) {
    originalOpenGroupDetails(id);

    const group = groups.find(item => item.id === id);
    const joinButton = document.getElementById("join-btn");

    if (!group || !joinButton) return;

    joinButton.onclick = () => {
        const wasJoined = group.joined;

        if (wasJoined) {
            group.members--;
            group.joined = false;
            addNotification("You left a group", `You left ${group.name}.`, "👋");
        } else {
            if (group.members >= group.maxMembers) {
                alert("This group is already full.");
                return;
            }

            group.members++;
            group.joined = true;
            addNotification("Group joined!", `You joined ${group.name}.`, "🎉");
        }

        saveGroups();
        renderMyGroups();
        renderDashboardStats();
        openGroupDetails(id);
    };
};

// Track new group creation.
document.getElementById("create-group-form").addEventListener("submit", () => {
    setTimeout(() => {
        const latestGroup = groups[0];

        if (latestGroup && latestGroup.host === currentUser.name) {
            addNotification(
                "Study group created",
                `${latestGroup.name} has been added to StudyMate.`,
                "📚"
            );
        }

        renderDashboardStats();
    }, 100);
});

// Refresh new features when the page loads.
renderDashboardStats();
renderSavedGroups();
renderNotifications();
renderCalendar();
// ==========================================
// PROFILE FUNCTIONALITY
// ==========================================

function renderProfile() {
    if (!currentUser) return;

    const name = currentUser.name || "Student";
    const today = getLocalDateString(new Date());

    const myGroups = groups.filter(group =>
        group.joined || group.host === currentUser.name
    );

    document.getElementById("profile-name").textContent = name;
    document.getElementById("profile-email").textContent = currentUser.email;
    document.getElementById("profile-avatar").textContent =
        name.trim().charAt(0).toUpperCase();

    document.getElementById("profile-programme").textContent =
        currentUser.programme || "Not added";

    document.getElementById("profile-level").textContent =
        currentUser.level || "Not added";

    document.getElementById("profile-bio").textContent =
        currentUser.bio || "Tell other students about yourself.";

    document.getElementById("profile-groups-count").textContent =
        myGroups.length;

    document.getElementById("profile-saved-count").textContent =
        savedGroups.length;

    document.getElementById("profile-sessions-count").textContent =
        myGroups.filter(group => group.date >= today).length;
}

const profileModal = document.getElementById("edit-profile-modal");

document.getElementById("edit-profile-btn").addEventListener("click", () => {
    document.getElementById("edit-name").value = currentUser.name || "";
    document.getElementById("edit-programme").value = currentUser.programme || "";
    document.getElementById("edit-level").value = currentUser.level || "";
    document.getElementById("edit-bio").value = currentUser.bio || "";

    profileModal.classList.remove("hidden");
});

document.getElementById("close-profile-modal").addEventListener("click", () => {
    profileModal.classList.add("hidden");
});

profileModal.addEventListener("click", event => {
    if (event.target === profileModal) {
        profileModal.classList.add("hidden");
    }
});

document.getElementById("edit-profile-form").addEventListener("submit", event => {
    event.preventDefault();

    const oldName = currentUser.name;

    currentUser.name = document.getElementById("edit-name").value.trim();
    currentUser.programme = document.getElementById("edit-programme").value.trim();
    currentUser.level = document.getElementById("edit-level").value;
    currentUser.bio = document.getElementById("edit-bio").value.trim();

    // Keep the current browser's demo group ownership in sync.
    groups.forEach(group => {
        if (group.host === oldName) {
            group.host = currentUser.name;
        }
    });

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(user => user.email === currentUser.email);

    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...currentUser };
        localStorage.setItem("users", JSON.stringify(users));
    }

    saveGroups();

    document.getElementById("welcome-message").textContent =
        `Hi ${currentUser.name.split(" ")[0]},`;

    profileModal.classList.add("hidden");
    renderProfile();

    alert("Your profile has been updated!");
});

document.getElementById("profile-notifications-btn").addEventListener("click", () => {
    showPage("notifications-page");
});

// Refresh the profile whenever it is opened.
const previousProfileShowPage = showPage;

showPage = function(pageId) {
    previousProfileShowPage(pageId);

    if (pageId === "profile-page") {
        renderProfile();
    }
};

renderProfile();