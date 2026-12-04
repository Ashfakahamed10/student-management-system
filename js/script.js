"use strict";

const STORAGE = {
  students: "sf_students_v2",
  courses: "sf_courses_v2",
  attendance: "sf_attendance_v2",
  payments: "sf_payments_v2",
  notifications: "sf_notifications_v2",
  settings: "sf_settings_v2",
};

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const defaultSettings = {
  name: "Ashfak Ahamed",
  role: "Academic Administrator",
  email: "ashfak.ahamed@studentflow.edu",
  institution: "StudentFlow Institute of Technology",
  academicYear: "2026–2027",
};

const defaultCourses = [
  { id: "CRS001", name: "Information Technology", code: "IT-204", instructor: "Prof. Marcus Vance", description: "Enterprise networks, cloud infrastructure, and systems architecture.", progress: 78, capacity: 60 },
  { id: "CRS002", name: "Business Management", code: "BM-108", instructor: "Dr. Elena Rostova", description: "Strategic operations, organizational leadership, and finance.", progress: 66, capacity: 50 },
  { id: "CRS003", name: "Software Development", code: "SE-312", instructor: "Prof. Liam O’Connor", description: "Full-stack engineering, distributed systems, and automated testing.", progress: 86, capacity: 45 },
  { id: "CRS004", name: "Data Science", code: "DS-220", instructor: "Dr. Priya Nair", description: "Statistical modeling, machine learning pipelines, and visualization.", progress: 62, capacity: 40 },
  { id: "CRS005", name: "Cybersecurity", code: "CS-305", instructor: "Prof. Victor Chen", description: "Network defense, cryptography, and ethical penetration testing.", progress: 71, capacity: 35 },
];

const defaultStudents = [
  { id: "STU001", name: "John Silva", email: "john.silva@studentflow.edu", course: "Information Technology", year: "Year 2", status: "Active", date: todayISO() },
  { id: "STU002", name: "Sarah Perera", email: "sarah.perera@studentflow.edu", course: "Business Management", year: "Year 1", status: "Active", date: todayISO() },
  { id: "STU003", name: "David Fernando", email: "david.fernando@studentflow.edu", course: "Software Development", year: "Year 3", status: "Pending", date: todayISO() },
  { id: "STU004", name: "Emma Johnson", email: "emma.johnson@studentflow.edu", course: "Data Science", year: "Year 2", status: "Active", date: todayISO() },
  { id: "STU005", name: "Kavindu Jayawardena", email: "kavindu.j@studentflow.edu", course: "Cybersecurity", year: "Year 4", status: "Active", date: todayISO() },
  { id: "STU006", name: "Amaya Wickramasinghe", email: "amaya.w@studentflow.edu", course: "Software Development", year: "Year 2", status: "Active", date: todayISO() },
  { id: "STU007", name: "Noah Patel", email: "noah.patel@studentflow.edu", course: "Information Technology", year: "Year 1", status: "Pending", date: todayISO() },
  { id: "STU008", name: "Maya Lin", email: "maya.lin@studentflow.edu", course: "Data Science", year: "Year 3", status: "Inactive", date: todayISO() },
];

const defaultAttendance = defaultStudents.map((s, i) => ({
  id: `ATT${String(i + 1).padStart(3, "0")}`,
  studentId: s.id,
  date: todayISO(),
  status: s.id === "STU007" ? "Absent" : s.id === "STU003" ? "Late" : "Present",
}));

const defaultPayments = [
  { id: "PAY001", studentId: "STU001", amount: 145000, date: todayISO(), method: "Online Portal", term: "Semester 2 Tuition" },
  { id: "PAY002", studentId: "STU002", amount: 135000, date: todayISO(), method: "Bank Transfer", term: "Semester 2 Tuition" },
  { id: "PAY003", studentId: "STU004", amount: 165000, date: todayISO(), method: "Card", term: "Semester 2 Tuition" },
  { id: "PAY004", studentId: "STU005", amount: 155000, date: todayISO(), method: "Online Portal", term: "Semester 2 Tuition" },
  { id: "PAY005", studentId: "STU006", amount: 165000, date: todayISO(), method: "Bank Transfer", term: "Semester 2 Tuition" },
];

const defaultNotifications = [
  { id: "NOT001", title: "New student registration", message: "John Silva (STU001) completed enrollment verification.", time: "Today · 09:40 AM", read: false },
  { id: "NOT002", title: "Attendance threshold alert", message: "Today’s overall attendance rate reached 87.5% across active courses.", time: "Today · 08:15 AM", read: false },
  { id: "NOT003", title: "Fee settlement confirmed", message: "Semester 2 payment received from Sarah Perera (STU002).", time: "Yesterday · 04:30 PM", read: true },
];

const defaultEvents = [
  { day: "10", month: "DEC", title: "Semester Examination", meta: "09:00 AM · Main Examination Hall" },
  { day: "15", month: "DEC", title: "Student Orientation", meta: "10:00 AM · University Auditorium" },
  { day: "20", month: "DEC", title: "Capstone Project Submission", meta: "11:59 PM · Online Portal" },
];

const activities = [
  { title: "New student registered", desc: "John Silva enrolled in Information Technology", time: "10 minutes ago" },
  { title: "Daily attendance recorded", desc: "Morning session roll call verified across 5 programs", time: "1 hour ago" },
  { title: "Fee payment received", desc: "Rs. 145,000 tuition settled via Online Portal", time: "3 hours ago" },
];

const load = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let students = load(STORAGE.students, defaultStudents);
let courses = load(STORAGE.courses, defaultCourses);
let attendance = load(STORAGE.attendance, defaultAttendance);
let payments = load(STORAGE.payments, defaultPayments);
let notifications = load(STORAGE.notifications, defaultNotifications);
let settings = load(STORAGE.settings, defaultSettings);
let editingStudentId = null;
let notifFilter = "all";

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
const nextId = (prefix, list) => prefix + String(Math.max(0, ...list.map((i) => Number(String(i.id).replace(/\D/g, "")) || 0)) + 1).padStart(3, "0");
const formatRs = (n) => "Rs. " + Number(n || 0).toLocaleString("en-US");
const compactRs = (n) => (n >= 1000 ? `Rs. ${Math.round(n / 1000)}K` : formatRs(n));

const ICON_EDIT = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
const ICON_TRASH = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`;

function showToast(msg, type = "success") {
  const t = $("#toast");
  $("#toastMessage").textContent = msg;
  t.className = `toast show ${type}`;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => t.classList.remove("show"), 3000);
}

const PAGE_TITLES = {
  dashboard: "Dashboard Overview",
  students: "Student Management",
  courses: "Course Management",
  attendance: "Attendance Management",
  fees: "Fee Management",
  reports: "Reports & Analytics",
  notifications: "Notifications",
  settings: "Account Settings",
};

function navigateTo(section) {
  if (!PAGE_TITLES[section]) section = "dashboard";
  $$(".page-section").forEach((el) => el.classList.toggle("hidden", el.id !== section));
  $$(".nav-link").forEach((a) => a.classList.toggle("active", a.dataset.section === section));
  $("#pageTitle").textContent = PAGE_TITLES[section];
  $("#breadcrumb").textContent = `Pages / ${section.charAt(0).toUpperCase() + section.slice(1)}`;
  $("#sidebar").classList.remove("active");
}

function studentRowHTML(s, includeDate) {
  const initials = s.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const statusCls = s.status === "Active" ? "positive" : s.status === "Pending" ? "warning" : "negative";
  return `<tr>
    <td><div class="student-cell"><div class="student-avatar">${esc(initials)}</div><div><h4>${esc(s.name)}</h4><p>${esc(s.email)}</p></div></div></td>
    <td class="tabular">${esc(s.id)}</td>
    <td>${esc(s.course)}</td>
    <td>${esc(s.year)}</td>
    ${includeDate ? `<td class="tabular">${esc(s.date)}</td>` : ""}
    <td><span class="${statusCls}" style="font-weight:700">${esc(s.status)}</span></td>
    <td class="text-right">
      <button class="table-action" type="button" data-action="edit" data-id="${esc(s.id)}">${ICON_EDIT}<span>Edit</span></button>
      <button class="table-action delete-action" type="button" data-action="delete" data-id="${esc(s.id)}">${ICON_TRASH}<span>Delete</span></button>
    </td>
  </tr>`;
}

function renderAll() {
  const present = attendance.filter((a) => a.status === "Present" || a.status === "Late").length;
  const attRate = attendance.length ? `${((present / attendance.length) * 100).toFixed(1)}%` : "0%";
  const totalFees = payments.reduce((sum, p) => sum + Number(p.amount), 0);

  $("#navStudentCount").textContent = students.length;
  $("#kpiTotalStudents").textContent = students.length;
  $("#kpiActiveSub").textContent = `${students.filter((s) => s.status === "Active").length} active enrollments`;
  $("#kpiActiveCourses").textContent = courses.length;
  $("#kpiAttendanceRate").textContent = attRate;
  $("#chartRateValue").textContent = attRate;
  $("#kpiAttendanceSub").textContent = `${attendance.length} verified check-ins`;
  $("#kpiCollectedFees").textContent = compactRs(totalFees);
  $("#kpiReceiptsCount").textContent = `${payments.length} receipts`;

  $("#recentStudentsBody").innerHTML = students.slice(0, 5).map((s) => studentRowHTML(s, false)).join("");
  const q = ($("#studentSearch")?.value || $("#globalSearch")?.value || "").toLowerCase().trim();
  const cf = $("#courseFilter")?.value || "";
  const sf = $("#statusFilter")?.value || "";
  const filtered = students.filter((s) =>
    [s.name, s.email, s.id, s.course].join(" ").toLowerCase().includes(q) &&
    (!cf || s.course === cf) && (!sf || s.status === sf)
  );
  $("#studentsTableBody").innerHTML = filtered.length
    ? filtered.map((s) => studentRowHTML(s, true)).join("")
    : `<tr><td colspan="7" style="text-align:center;padding:24px;color:#94a3b8">No students found.</td></tr>`;

  const opts = courses.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join("");
  $("#courseFilter").innerHTML = `<option value="">All Courses</option>${opts}`;
  $("#courseFilter").value = cf;
  $("#studentCourse").innerHTML = opts;

  $("#popularCoursesList").innerHTML = courses.slice(0, 4).map((c) => {
    const cnt = students.filter((s) => s.course === c.name).length;
    return `<div><div class="course-info"><div><h4>${esc(c.name)}</h4><p>${cnt} enrolled · ${esc(c.code)}</p></div><strong>${c.progress}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${c.progress}%"></div></div></div>`;
  }).join("");

  $("#courseStatTotal").textContent = courses.length;
  $("#courseStatEnrolled").textContent = students.length;
  $("#courseStatActive").textContent = courses.filter((c) => students.some((s) => s.course === c.name)).length;
  $("#courseDirectory").innerHTML = courses.map((c) => {
    const cnt = students.filter((s) => s.course === c.name).length;
    return `<article class="directory-course"><div class="course-info"><h3>${esc(c.name)}</h3><span class="tabular">${esc(c.code)}</span></div><p>${esc(c.description)}</p><small>${cnt} / ${c.capacity} Students · ${esc(c.instructor)}</small><div class="text-right"><button class="table-action delete-action" type="button" data-del-course="${esc(c.id)}">${ICON_TRASH}<span>Remove</span></button></div></article>`;
  }).join("");

  $("#eventsList").innerHTML = defaultEvents.map((e) => `<div class="event-item"><div class="event-date"><strong>${e.day}</strong><span>${e.month}</span></div><div><h4>${e.title}</h4><p>${e.meta}</p></div></div>`).join("");
  $("#activityList").innerHTML = activities.map((a) => `<div class="activity-item"><div><h4>${esc(a.title)}</h4><p>${esc(a.desc)}</p><small>${esc(a.time)}</small></div></div>`).join("");

  const attDate = $("#attendanceDate").value || todayISO();
  const dayRecs = attendance.filter((r) => r.date === attDate);
  const pCount = dayRecs.filter((r) => r.status === "Present" || r.status === "Late").length;
  const aCount = dayRecs.filter((r) => r.status === "Absent").length;
  $("#attStatPresent").textContent = pCount;
  $("#attStatAbsent").textContent = aCount;
  $("#attStatRate").textContent = dayRecs.length ? `${Math.round((pCount / dayRecs.length) * 100)}%` : "0%";
  $("#attendanceTableBody").innerHTML = dayRecs.length ? dayRecs.map((r) => {
    const st = students.find((s) => s.id === r.studentId);
    const cls = r.status === "Present" ? "positive" : r.status === "Late" ? "warning" : "negative";
    return `<tr><td class="tabular">${esc(r.studentId)}</td><td>${esc(st?.name || "Unknown")}</td><td>${esc(st?.course || "-")}</td><td class="tabular">${esc(r.date)}</td><td><span class="${cls}" style="font-weight:700">${esc(r.status)}</span></td><td class="text-right"><button class="table-action" data-att-id="${esc(r.id)}" data-att-st="Present">Present</button><button class="table-action" data-att-id="${esc(r.id)}" data-att-st="Late">Late</button><button class="table-action delete-action" data-att-id="${esc(r.id)}" data-att-st="Absent">Absent</button></td></tr>`;
  }).join("") : `<tr><td colspan="6" style="text-align:center;padding:24px;color:#94a3b8">No attendance records for this date.</td></tr>`;

  const paidIds = new Set(payments.map((p) => p.studentId));
  const unpaid = Math.max(students.length - paidIds.size, 0);
  $("#feeStatCollected").textContent = formatRs(totalFees);
  $("#feeStatOutstanding").textContent = formatRs(unpaid * 145000);
  $("#feeStatPaid").textContent = `${paidIds.size} / ${students.length}`;
  $("#feesTableBody").innerHTML = payments.slice().reverse().map((p) => {
    const st = students.find((s) => s.id === p.studentId);
    return `<tr><td class="tabular">${esc(p.id)}</td><td>${esc(st?.name || p.studentId)}</td><td>${esc(p.term)}</td><td>${esc(p.method)}</td><td class="tabular">${esc(p.date)}</td><td class="text-right tabular">${formatRs(p.amount)}</td><td class="text-right positive" style="font-weight:700">Paid</td></tr>`;
  }).join("");

  $("#reportSummaryList").innerHTML = `
    <div><span>Total Registered Students</span><strong>${students.length}</strong></div>
    <div><span>Active Enrollments</span><strong>${students.filter((s) => s.status === "Active").length}</strong></div>
    <div><span>Academic Courses</span><strong>${courses.length}</strong></div>
    <div><span>Attendance Rate</span><strong>${attRate}</strong></div>
    <div><span>Total Tuition Collected</span><strong>${formatRs(totalFees)}</strong></div>`;
  $("#reportDeptList").innerHTML = courses.map((c) => {
    const cnt = students.filter((s) => s.course === c.name).length;
    const pct = students.length ? Math.round((cnt / students.length) * 100) : 0;
    return `<div><div class="course-info"><h4>${esc(c.name)}</h4><strong>${cnt} (${pct}%)</strong></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
  }).join("");

  const unread = notifications.filter((n) => !n.read).length;
  $("#navNotifCount").textContent = unread;
  $("#headerNotifCount").textContent = unread;
  $("#navNotifCount").classList.toggle("hidden", unread === 0);
  $("#headerNotifCount").classList.toggle("hidden", unread === 0);
  const visNotifs = notifications.filter((n) => (notifFilter === "unread" ? !n.read : true));
  $("#notificationsList").innerHTML = visNotifs.length ? visNotifs.map((n) => `
    <div class="activity-item" style="justify-content:space-between;opacity:${n.read ? 0.7 : 1}">
      <div><h4>${esc(n.title)}</h4><p>${esc(n.message)}</p><small>${esc(n.time)}</small></div>
      <button class="table-action" data-toggle-notif="${esc(n.id)}">${n.read ? "Mark unread" : "Mark read"}</button>
    </div>`).join("") : `<p style="text-align:center;padding:24px;color:#94a3b8">No unread notifications.</p>`;
}

function renderChart(period = "week") {
  const series = {
    week: [["Mon", 86], ["Tue", 92], ["Wed", 88], ["Thu", 95], ["Fri", 91], ["Sat", 97], ["Sun", 78]],
    month: [["Wk 1", 88], ["Wk 2", 91], ["Wk 3", 89], ["Wk 4", 94], ["Wk 5", 92], ["Wk 6", 96], ["Wk 7", 90]],
    year: [["Q1", 87], ["Q2", 90], ["Q3", 89], ["Q4", 94], ["Sum", 91], ["Fall", 95], ["Win", 92]],
  }[period];
  $("#attendanceChartBars").innerHTML = series.map(([l, v]) => `<div class="chart-column"><div class="chart-bar" style="height:${v}%" title="${v}%"></div><span>${l}</span></div>`).join("");
}

function applySettingsUI() {
  $$(".admin-display-name").forEach((el) => (el.textContent = settings.name));
  $$(".admin-display-role").forEach((el) => (el.textContent = settings.role));
  $$(".admin-display-year").forEach((el) => (el.textContent = settings.academicYear));
  $("#settingsPreviewName").textContent = settings.name;
  $("#settingsPreviewRole").textContent = settings.role;
  $("#welcomeFirstName").textContent = settings.name.split(" ")[0];
  $("#welcomeSubtitle").textContent = `${settings.institution} · Academic Year ${settings.academicYear}`;
  $("#footerInstitution").textContent = `© 2026 ${settings.institution}. All rights reserved.`;
  $("#adminName").value = settings.name;
  $("#adminRole").value = settings.role;
  $("#adminEmail").value = settings.email;
  $("#institutionName").value = settings.institution;
  $("#academicYear").value = settings.academicYear;
}

function openStudentModal(student = null) {
  editingStudentId = student ? student.id : null;
  $("#studentForm").reset();
  $("#studentModalTitle").textContent = student ? "Edit Student Record" : "Add New Student";
  if (student) {
    $("#studentName").value = student.name;
    $("#studentEmail").value = student.email;
    $("#studentCourse").value = student.course;
    $("#studentYear").value = student.year;
    $("#studentStatus").value = student.status;
  }
  $("#studentModal").classList.remove("hidden");
}

function exportCSV() {
  const cols = ["id", "name", "email", "course", "year", "status", "date"];
  const csv = [cols.join(","), ...students.map((s) => cols.map((c) => `"${String(s[c] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "studentflow-students.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Student directory exported to CSV.");
}

document.addEventListener("DOMContentLoaded", () => {
  $("#currentDate").textContent = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  $("#attendanceDate").value = todayISO();

  $$(".nav-link[data-section]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); location.hash = a.dataset.section; navigateTo(a.dataset.section); }));
  window.addEventListener("hashchange", () => navigateTo(location.hash.replace("#", "") || "dashboard"));
  $("#menuToggle").addEventListener("click", () => $("#sidebar").classList.toggle("active"));
  $("#sidebarProfileBtn").addEventListener("click", () => navigateTo("settings"));
  $("#headerProfileBtn").addEventListener("click", () => navigateTo("settings"));
  $("#notificationBtn").addEventListener("click", () => navigateTo("notifications"));

  $("#globalSearch").addEventListener("input", (e) => { if (e.target.value.trim()) navigateTo("students"); renderAll(); });
  $("#studentSearch").addEventListener("input", renderAll);
  $("#courseFilter").addEventListener("change", renderAll);
  $("#statusFilter").addEventListener("change", renderAll);
  $("#attendanceDate").addEventListener("change", renderAll);
  $("#attendancePeriod").addEventListener("change", (e) => renderChart(e.target.value));

  $("#addStudentBtn").addEventListener("click", () => openStudentModal());
  $("#studentPageAddBtn").addEventListener("click", () => openStudentModal());
  $("#closeStudentModal").addEventListener("click", () => $("#studentModal").classList.add("hidden"));
  $("#cancelStudentBtn").addEventListener("click", () => $("#studentModal").classList.add("hidden"));
  $("#studentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
      name: $("#studentName").value.trim(),
      email: $("#studentEmail").value.trim().toLowerCase(),
      course: $("#studentCourse").value,
      year: $("#studentYear").value,
      status: $("#studentStatus").value,
    };
    if (students.some((s) => s.email === data.email && s.id !== editingStudentId)) {
      return showToast("Email is already registered.", "error");
    }
    if (editingStudentId) {
      students = students.map((s) => (s.id === editingStudentId ? { ...s, ...data } : s));
      showToast(`${data.name} updated successfully.`);
    } else {
      students.unshift({ id: nextId("STU", students), ...data, date: todayISO() });
      showToast(`${data.name} added successfully.`);
    }
    save(STORAGE.students, students);
    $("#studentModal").classList.add("hidden");
    renderAll();
  });

  $("#addCourseBtn").addEventListener("click", () => { $("#courseForm").reset(); $("#courseModal").classList.remove("hidden"); });
  $("#closeCourseModal").addEventListener("click", () => $("#courseModal").classList.add("hidden"));
  $("#cancelCourseBtn").addEventListener("click", () => $("#courseModal").classList.add("hidden"));
  $("#courseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#courseName").value.trim();
    if (courses.some((c) => c.name.toLowerCase() === name.toLowerCase())) return showToast("Course already exists.", "error");
    courses.push({
      id: nextId("CRS", courses),
      name,
      code: $("#courseCode").value.trim().toUpperCase(),
      instructor: $("#courseInstructor").value.trim() || "Department Faculty",
      capacity: Number($("#courseCapacity").value) || 40,
      description: $("#courseDescription").value.trim() || "Academic degree program.",
      progress: 0,
    });
    save(STORAGE.courses, courses);
    $("#courseModal").classList.add("hidden");
    renderAll();
    showToast(`${name} added.`);
  });

  $("#markAttendanceBtn").addEventListener("click", () => {
    $("#attStudentSelect").innerHTML = students.map((s) => `<option value="${esc(s.id)}">${esc(s.id)} — ${esc(s.name)}</option>`).join("");
    $("#attDateInput").value = $("#attendanceDate").value || todayISO();
    $("#attendanceModal").classList.remove("hidden");
  });
  $("#closeAttendanceModal").addEventListener("click", () => $("#attendanceModal").classList.add("hidden"));
  $("#cancelAttendanceBtn").addEventListener("click", () => $("#attendanceModal").classList.add("hidden"));
  $("#attendanceForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const studentId = $("#attStudentSelect").value;
    const date = $("#attDateInput").value;
    const status = $("#attStatusSelect").value;
    const existing = attendance.find((a) => a.studentId === studentId && a.date === date);
    if (existing) existing.status = status;
    else attendance.push({ id: nextId("ATT", attendance), studentId, date, status });
    save(STORAGE.attendance, attendance);
    $("#attendanceModal").classList.add("hidden");
    renderAll();
    showToast("Attendance saved.");
  });

  $("#recordPaymentBtn").addEventListener("click", () => {
    $("#payStudentSelect").innerHTML = students.map((s) => `<option value="${esc(s.id)}">${esc(s.id)} — ${esc(s.name)}</option>`).join("");
    $("#paymentModal").classList.remove("hidden");
  });
  $("#closePaymentModal").addEventListener("click", () => $("#paymentModal").classList.add("hidden"));
  $("#cancelPaymentBtn").addEventListener("click", () => $("#paymentModal").classList.add("hidden"));
  $("#paymentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    payments.push({
      id: nextId("PAY", payments),
      studentId: $("#payStudentSelect").value,
      amount: Number($("#payAmountInput").value),
      method: $("#payMethodSelect").value,
      term: $("#payTermInput").value.trim() || "Tuition Fee",
      date: todayISO(),
    });
    save(STORAGE.payments, payments);
    $("#paymentModal").classList.add("hidden");
    renderAll();
    showToast("Payment recorded.");
  });

  $("#openSupportBtn").addEventListener("click", () => { $("#supportForm").reset(); $("#supportModal").classList.remove("hidden"); });
  $("#closeSupportModal").addEventListener("click", () => $("#supportModal").classList.add("hidden"));
  $("#cancelSupportBtn").addEventListener("click", () => $("#supportModal").classList.add("hidden"));
  $("#supportForm").addEventListener("submit", (e) => { e.preventDefault(); $("#supportModal").classList.add("hidden"); showToast("Support ticket submitted."); });

  document.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-action='edit']");
    if (editBtn) { const s = students.find((i) => i.id === editBtn.dataset.id); if (s) openStudentModal(s); }

    const delBtn = e.target.closest("[data-action='delete']");
    if (delBtn) {
      const id = delBtn.dataset.id;
      students = students.filter((s) => s.id !== id);
      attendance = attendance.filter((a) => a.studentId !== id);
      payments = payments.filter((p) => p.studentId !== id);
      save(STORAGE.students, students); save(STORAGE.attendance, attendance); save(STORAGE.payments, payments);
      renderAll(); showToast("Student removed.");
    }

    const delCourse = e.target.closest("[data-del-course]");
    if (delCourse) {
      const c = courses.find((i) => i.id === delCourse.dataset.delCourse);
      if (!c) return;
      if (students.some((s) => s.course === c.name)) return showToast("Cannot remove a course with enrolled students.", "error");
      courses = courses.filter((i) => i.id !== c.id);
      save(STORAGE.courses, courses); renderAll(); showToast(`${c.name} removed.`);
    }

    const attBtn = e.target.closest("[data-att-id]");
    if (attBtn) {
      const rec = attendance.find((a) => a.id === attBtn.dataset.attId);
      if (rec) { rec.status = attBtn.dataset.attSt; save(STORAGE.attendance, attendance); renderAll(); showToast(`Updated to ${rec.status}.`); }
    }

    const notifBtn = e.target.closest("[data-toggle-notif]");
    if (notifBtn) {
      const n = notifications.find((i) => i.id === notifBtn.dataset.toggleNotif);
      if (n) { n.read = !n.read; save(STORAGE.notifications, notifications); renderAll(); }
    }
  });

  $("#notifFilterAll").addEventListener("click", () => { notifFilter = "all"; $("#notifFilterAll").classList.add("active-tab"); $("#notifFilterUnread").classList.remove("active-tab"); renderAll(); });
  $("#notifFilterUnread").addEventListener("click", () => { notifFilter = "unread"; $("#notifFilterUnread").classList.add("active-tab"); $("#notifFilterAll").classList.remove("active-tab"); renderAll(); });
  $("#markAllReadBtn").addEventListener("click", () => { notifications = notifications.map((n) => ({ ...n, read: true })); save(STORAGE.notifications, notifications); renderAll(); showToast("All notifications marked as read."); });

  $("#exportStudentsBtn").addEventListener("click", exportCSV);
  $("#exportStudentsBtn2").addEventListener("click", exportCSV);
  $("#exportReportsBtn").addEventListener("click", exportCSV);
  $("#printReportBtn").addEventListener("click", () => window.print());
  $("#logoutBtn").addEventListener("click", () => showToast("Session locked — sign-in portal is ready."));

  $("#settingsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    settings = {
      name: $("#adminName").value.trim(),
      role: $("#adminRole").value.trim(),
      email: $("#adminEmail").value.trim(),
      institution: $("#institutionName").value.trim(),
      academicYear: $("#academicYear").value.trim(),
    };
    save(STORAGE.settings, settings);
    applySettingsUI();
    showToast("Settings saved.");
  });

  $("#resetDataBtn").addEventListener("click", () => {
    students = [...defaultStudents]; courses = [...defaultCourses]; attendance = [...defaultAttendance];
    payments = [...defaultPayments]; notifications = [...defaultNotifications]; settings = { ...defaultSettings };
    save(STORAGE.students, students); save(STORAGE.courses, courses); save(STORAGE.attendance, attendance);
    save(STORAGE.payments, payments); save(STORAGE.notifications, notifications); save(STORAGE.settings, settings);
    applySettingsUI(); renderAll(); showToast("Sample data restored.");
  });

  applySettingsUI();
  renderChart("week");
  renderAll();
  navigateTo(location.hash.replace("#", "") || "dashboard");
});