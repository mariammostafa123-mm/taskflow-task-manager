/* ===== Storage ===== */
const KEY = "taskflow.tasks.v1";
const THEME_KEY = "taskflow.theme";

function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
}
function save() {
    try { localStorage.setItem(KEY, JSON.stringify(tasks)); }
    catch (e) { toast("Could not save – storage is unavailable"); }
}

/* ===== State ===== */
let tasks = load();
let editingId = null;
let deletingId = null;
const PRIO_ORDER = { High: 0, Medium: 1, Low: 2 };

/* ===== Helpers ===== */
const $ = (id) => document.getElementById(id);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const todayStr = () => {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmtDate(s) {
    const d = new Date(s + "T00:00:00");
    return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}
let toastTimer;
function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ===== Filtering ===== */
function visibleTasks() {
    const q = $("search").value.trim().toLowerCase();
    const st = $("fStatus").value;
    const pr = $("fPriority").value;
    const sort = $("sort").value;

    const list = tasks.filter((t) =>
    t.title.toLowerCase().includes(q) &&
    (st === "all" || t.status === st) &&
    (pr === "all" || t.priority === pr)
    );

    list.sort((a, b) => {
    if (sort === "due") return (a.due || "9999").localeCompare(b.due || "9999");
    if (sort === "prio") return PRIO_ORDER[a.priority] - PRIO_ORDER[b.priority];
    return b.createdAt - a.createdAt;

    });
    return list;
}

/* ===== Rendering ===== */
function renderStats() {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === "Completed").length;
    const prog = tasks.filter((t) => t.status === "In Progress").length;
    const pend = tasks.filter((t) => t.status === "Pending").length;
  const pct = total ? Math.round((done / total) * 100) : 0;

    $("sTotal").textContent = total;
    $("sDone").textContent = done;
    $("sProg").textContent = prog;
    $("sPend").textContent = pend;
    $("barFill").style.width = pct + "%";
    document.querySelector(".bar").setAttribute("aria-valuenow", pct);
    $("summary").textContent = total
    ? `${pct}% of your tasks are done.`
    : "No tasks yet. Add your first one to get started.";
}

function cardHTML(t) {
    const late = t.due && t.status !== "Completed" && t.due < todayStr();
    const done = t.status === "Completed";
    return `
    <article class="card ${t.priority} ${done ? "done" : ""}" data-id="${t.id}">
    <div class="card-head">
        <input type="checkbox" data-act="toggle" ${done ? "checked" : ""} aria-label="Mark “${esc(t.title)}” as completed">
        <h3>${esc(t.title)}</h3>
    </div>
    ${t.description ? `<p>${esc(t.description)}</p>` : ""}
    <div class="meta">
        <span class="tag ${t.priority}">${t.priority} priority</span>
        <span class="due ${late ? "late" : ""}">${t.due ? (late ? "Overdue · " : "Due ") + fmtDate(t.due) : "No due date"}</span>
    </div>
    <div class="card-foot">
        <select data-act="status" aria-label="Change status">
        ${["Pending", "In Progress", "Completed"].map((s) => `<option ${s === t.status ? "selected" : ""}>${s}</option>`).join("")}
        </select>
        <button class="btn" data-act="edit">Edit</button>
        <button class="btn" data-act="delete">Delete</button>
    </div>
    </article>`;
}

function render() {
    renderStats();
    const list = visibleTasks();
    $("list").innerHTML = list.map(cardHTML).join("");
    $("count").textContent = tasks.length ? `Showing ${list.length} of ${tasks.length} tasks` : "";

    const empty = $("empty");
    if (list.length) { empty.innerHTML = ""; return; }

    if (!tasks.length) {
    empty.innerHTML = `<div class="empty"><h2>No tasks yet</h2><p>Add your first task and track it from pending to done.</p><button class="btn primary" data-act="add-empty">+ Add task</button></div>`;
    } else {
    empty.innerHTML = `<div class="empty"><h2>No matching tasks</h2><p>Try a different search or clear the filters.</p><button class="btn" data-act="clear">Clear filters</button></div>`;
    }
}

/* ===== Add / Edit ===== */
function openForm(id) {
    editingId = id || null;
    const t = tasks.find((x) => x.id === id);
    $("dlgTitle").textContent = t ? "Edit task" : "Add task";
    $("fTitle").value = t ? t.title : "";
    $("fDesc").value = t ? t.description : "";
    $("fPrio").value = t ? t.priority : "Medium";
    $("fStat").value = t ? t.status : "Pending";
    $("fDue").value = t ? t.due : "";
    $("titleErr").textContent = "";
    $("taskDlg").showModal();
    $("fTitle").focus();
}

$("taskForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("fTitle").value.trim();
    if (!title) {
    $("titleErr").textContent = "Please enter a task title.";
    $("fTitle").focus();
    return;
    }
    const data = {
    title,
    description: $("fDesc").value.trim(),
    priority: $("fPrio").value,
    status: $("fStat").value,
    due: $("fDue").value
    };
    if (editingId) {
    Object.assign(tasks.find((t) => t.id === editingId), data);
    toast("Task updated");
    } else {
    tasks.push({ id: uid(), createdAt: Date.now(), ...data });
    toast("Task added");
    }
    save();
    $("taskDlg").close();
    render();
});
$("cancelBtn").addEventListener("click", () => $("taskDlg").close());

/* ===== Delete with confirmation ===== */
function askDelete(id) {
    deletingId = id;
    $("delName").textContent = tasks.find((t) => t.id === id).title;
    $("delDlg").showModal();
}
$("delCancel").addEventListener("click", () => $("delDlg").close());
$("delOk").addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== deletingId);
    save();
    $("delDlg").close();
    render();
    toast("Task deleted");
});

/* ===== Card actions (event delegation) ===== */
$("list").addEventListener("click", (e) => {
    const act = e.target.dataset.act;
    const card = e.target.closest(".card");
    if (!card) return;
    const id = card.dataset.id;
    if (act === "edit") openForm(id);
    if (act === "delete") askDelete(id);
});
$("list").addEventListener("change", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const t = tasks.find((x) => x.id === card.dataset.id);
    if (e.target.dataset.act === "toggle") t.status = e.target.checked ? "Completed" : "Pending";
    if (e.target.dataset.act === "status") t.status = e.target.value;
    save();
    render();
});

/* ===== Empty-state buttons ===== */
$("empty").addEventListener("click", (e) => {
    if (e.target.dataset.act === "add-empty") openForm();
    if (e.target.dataset.act === "clear") {
    $("search").value = "";
    $("fStatus").value = "all";
    $("fPriority").value = "all";
    render();
    }
});

/* ===== Toolbar ===== */
["search", "fStatus", "fPriority", "sort"].forEach((id) => $(id).addEventListener("input", render));
$("addBtn").addEventListener("click", () => openForm());

/* ===== Theme ===== */
function applyTheme(t) { document.documentElement.setAttribute("data-theme", t); }
(function initTheme() {
    let t = null;
    try { t = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(t);
})();
$("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
});

render();