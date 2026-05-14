const STORAGE_KEY = "legalhub_pro_state_v1";
const AUTH_VERSION = 2;
const DOCUMENT_DB_NAME = "legalhub_document_files_v1";
const DOCUMENT_DB_STORE = "files";
const DOCUMENT_MAX_BYTES = 50 * 1024 * 1024;
const DOCUMENT_ACCEPT = ".doc,.docx,.pdf,.xls,.xlsx,.jpg,.jpeg,.png";
const DOCUMENT_EXTENSIONS = {
  doc: "DOC",
  docx: "DOCX",
  pdf: "PDF",
  xls: "XLS",
  xlsx: "XLSX",
  jpg: "JPG",
  jpeg: "JPG",
  png: "PNG",
};

const labels = {
  caseStatus: {
    active: "نشطة",
    pending: "معلقة",
    urgent: "عاجلة",
    closed: "مغلقة",
  },
  priority: {
    high: "عالية",
    medium: "متوسطة",
    low: "منخفضة",
  },
  contractStatus: {
    active: "ساري",
    review: "قيد المراجعة",
    expired: "منتهي",
  },
  taskStatus: {
    pending: "قيد الانتظار",
    "in-progress": "قيد التنفيذ",
    completed: "مكتملة",
  },
  paymentType: {
    income: "إيراد",
    expense: "مصروف",
  },
  paymentStatus: {
    completed: "مكتمل",
    pending: "معلق",
  },
  agendaStatus: {
    scheduled: "محددة",
    postponed: "مؤجلة",
    done: "تمت",
    cancelled: "ملغاة",
  },
  userStatus: {
    active: "نشط",
    pending: "غير نشط",
  },
};

const pageTitles = {
  dashboard: ["لوحة التحكم", "نظرة عامة على أداء المكتب"],
  cases: ["إدارة القضايا", "تسجيل ومتابعة القضايا والجلسات"],
  clients: ["إدارة العملاء", "ملفات العملاء وبيانات التواصل"],
  contracts: ["إدارة العقود", "إنشاء ومتابعة العقود القانونية"],
  calendar: ["المواعيد والجلسات", "تقويم الجلسات والاجتماعات"],
  agenda: ["الأجندة القضائية", "جدول جلسات القضايا وقراراتها"],
  tasks: ["إدارة المهام", "لوحة متابعة أعمال الفريق"],
  documents: ["إدارة المستندات", "أرشفة الملفات والمرفقات"],
  finance: ["الإدارة المالية", "الإيرادات والمصروفات"],
  reports: ["التقارير", "تقارير تشغيلية ومالية"],
  assistant: ["المساعد الذكي", "مسودة مساعد قانوني داخلي"],
  settings: ["الإعدادات", "ضبط بيانات المكتب والتفضيلات"],
};

const PERMISSIONS = [
  { key: "cases.view", label: "عرض القضايا", group: "الأقسام" },
  { key: "cases.create", label: "إضافة وتعديل القضايا", group: "الإجراءات" },
  { key: "clients.view", label: "عرض العملاء", group: "الأقسام" },
  { key: "clients.create", label: "إضافة وتعديل العملاء", group: "الإجراءات" },
  { key: "contracts.view", label: "عرض العقود", group: "الأقسام" },
  { key: "contracts.create", label: "إضافة وتعديل العقود", group: "الإجراءات" },
  { key: "appointments.view", label: "عرض المواعيد", group: "الأقسام" },
  { key: "appointments.create", label: "إضافة وتعديل المواعيد", group: "الإجراءات" },
  { key: "appointments.assignOthers", label: "إضافة موعد لشخص آخر", group: "الإجراءات" },
  { key: "agenda.view", label: "عرض الأجندة القضائية", group: "الأقسام" },
  { key: "agenda.create", label: "إضافة وتعديل جلسات الأجندة القضائية", group: "الإجراءات" },
  { key: "tasks.view", label: "عرض المهام", group: "الأقسام" },
  { key: "tasks.create", label: "إضافة وتعديل المهام", group: "الإجراءات" },
  { key: "documents.view", label: "عرض المستندات", group: "الأقسام" },
  { key: "documents.create", label: "إضافة وتعديل المستندات", group: "الإجراءات" },
  { key: "finance.view", label: "عرض الجزء المالي", group: "الأقسام" },
  { key: "finance.create", label: "إضافة وتعديل العمليات المالية", group: "الإجراءات" },
  { key: "reports.view", label: "عرض التقارير", group: "الأقسام" },
  { key: "assistant.view", label: "استخدام المساعد الذكي", group: "الأقسام" },
  { key: "users.manage", label: "إدارة المستخدمين والصلاحيات", group: "النظام" },
  { key: "data.manage", label: "تصدير واستيراد البيانات", group: "النظام" },
];

const PAGE_PERMISSIONS = {
  cases: "cases.view",
  clients: "clients.view",
  contracts: "contracts.view",
  calendar: "appointments.view",
  agenda: "agenda.view",
  tasks: "tasks.view",
  documents: "documents.view",
  finance: "finance.view",
  reports: "reports.view",
  assistant: "assistant.view",
};

const ACTION_PERMISSIONS = {
  case: "cases.create",
  client: "clients.create",
  contract: "contracts.create",
  appointment: "appointments.create",
  agenda: "agenda.create",
  task: "tasks.create",
  document: "documents.create",
  payment: "finance.create",
  user: "users.manage",
};

const monthNames = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

const dayNames = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];

let state = loadState();
let currentPage = "dashboard";
let calendarCursor = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let modalContext = { type: null, id: null };
let pendingOfficeLogo = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

document.addEventListener("DOMContentLoaded", init);

function init() {
  if (!state) {
    state = normalizeState(createSeedState());
    saveState();
  }

  bindEvents();
  seedChat();
  fillOfficeSettings();
  applySessionState();
  navigate("dashboard");
  renderAll();
}

function bindEvents() {
  document.addEventListener("click", handleDocumentClick);

  $("#menuButton").addEventListener("click", toggleSidebar);
  $("#sidebarScrim").addEventListener("click", closeSidebar);
  $("#printButton").addEventListener("click", () => window.print());
  $("#notificationsButton").addEventListener("click", toggleNotifications);
  $("#closeNotifications").addEventListener("click", toggleNotifications);
  $("#closeModal").addEventListener("click", closeEntityModal);
  $("#cancelModal").addEventListener("click", closeEntityModal);
  $("#closeDetails").addEventListener("click", () => $("#detailsModal").close());
  $("#logoutButton").addEventListener("click", logout);
  $("#loginForm").addEventListener("submit", login);

  $("#entityForm").addEventListener("submit", saveEntityFromModal);
  $("#officeForm").addEventListener("submit", saveOfficeSettings);
  $("#officeLogo").addEventListener("change", handleOfficeLogoChange);
  $("#clearOfficeLogo").addEventListener("click", clearOfficeLogo);
  $("#agendaSessionTypeForm").addEventListener("submit", (event) => addAgendaOption(event, "agendaSessionTypes", "#agendaSessionTypeInput", "نوع الجلسة"));
  $("#agendaCourtForm").addEventListener("submit", (event) => addAgendaOption(event, "agendaCourts", "#agendaCourtInput", "المحكمة"));
  $("#agendaChamberForm").addEventListener("submit", (event) => addAgendaOption(event, "agendaChambers", "#agendaChamberInput", "الدائرة"));
  $("#chatForm").addEventListener("submit", sendChatMessage);

  $("#globalSearch").addEventListener("input", handleGlobalSearch);
  $("#caseSearch").addEventListener("input", renderCases);
  $("#caseStatusFilter").addEventListener("change", renderCases);
  $("#clientSearch").addEventListener("input", renderClients);
  $("#contractSearch").addEventListener("input", renderContracts);
  $("#documentSearch").addEventListener("input", renderDocuments);
  $("#agendaSearch").addEventListener("input", renderJudicialAgenda);
  $("#agendaStatusFilter").addEventListener("change", renderJudicialAgenda);
  $("#prevMonth").addEventListener("click", () => changeMonth(-1));
  $("#nextMonth").addEventListener("click", () => changeMonth(1));
  $("#exportReportButton").addEventListener("click", exportReportSummary);
  $("#exportDataButton").addEventListener("click", exportData);
  $("#importDataButton").addEventListener("click", () => $("#importFile").click());
  $("#importFile").addEventListener("change", importData);
  $("#resetDataButton").addEventListener("click", resetDemoData);

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      $("#globalSearch").focus();
    }
    if (event.key === "Escape") {
      closeSidebar();
      closeSearchPanel();
      $("#notificationDrawer").classList.remove("open");
    }
  });
}

function handleDocumentClick(event) {
  const navButton = event.target.closest("[data-page]");
  if (navButton) {
    navigate(navButton.dataset.page);
    return;
  }

  const shortcut = event.target.closest("[data-page-shortcut]");
  if (shortcut) {
    navigate(shortcut.dataset.pageShortcut);
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    openEntityModal(actionButton.dataset.action.replace("new-", ""));
    return;
  }

  const aiButton = event.target.closest("[data-ai-prompt]");
  if (aiButton) {
    startAssistantPrompt(aiButton.dataset.aiPrompt);
    return;
  }

  const searchResult = event.target.closest("[data-search-page]");
  if (searchResult) {
    navigate(searchResult.dataset.searchPage);
    closeSearchPanel();
    $("#globalSearch").value = "";
    return;
  }

  const settingsTab = event.target.closest("[data-settings-tab]");
  if (settingsTab) {
    switchSettingsTab(settingsTab.dataset.settingsTab);
    return;
  }

  const opButton = event.target.closest("[data-op]");
  if (opButton) {
    handleOperation(opButton.dataset);
    return;
  }

  if (!event.target.closest(".global-search") && !event.target.closest("#searchPanel")) {
    closeSearchPanel();
  }
}

function navigate(page) {
  if (!canViewPage(page)) {
    toast("لا تملك صلاحية فتح هذا الجزء", "danger");
    page = "dashboard";
  }
  currentPage = page;
  $$(".page").forEach((section) => section.classList.toggle("active", section.id === `page-${page}`));
  $$(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.page === page));

  const [title, subtitle] = pageTitles[page] || pageTitles.dashboard;
  $("#pageTitle").textContent = title;
  $("#pageSubtitle").textContent = subtitle;

  closeSidebar();
  renderAll();
}

function toggleSidebar() {
  $("#sidebar").classList.toggle("open");
  $("#sidebarScrim").classList.toggle("open");
}

function closeSidebar() {
  $("#sidebar").classList.remove("open");
  $("#sidebarScrim").classList.remove("open");
}

function toggleNotifications() {
  $("#notificationDrawer").classList.toggle("open");
}

function renderAll() {
  renderDashboard();
  renderCases();
  renderClients();
  renderContracts();
  renderCalendar();
  renderJudicialAgenda();
  renderTasks();
  renderDocuments();
  renderFinance();
  renderReports();
  renderUsers();
  renderAgendaSettings();
  renderNotifications();
  updateBadges();
  updatePermissionVisibility();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normalizeState(JSON.parse(raw));
  } catch {
    return null;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function normalizeState(data) {
  const seed = createSeedState();
  const session = data.session && typeof data.session === "object" ? data.session : seed.session;
  if (session.authVersion !== AUTH_VERSION) {
    session.loggedIn = false;
    session.authVersion = AUTH_VERSION;
  }
  const normalized = {
    clients: Array.isArray(data.clients) ? data.clients : seed.clients,
    cases: Array.isArray(data.cases) ? data.cases : seed.cases,
    contracts: Array.isArray(data.contracts) ? data.contracts : seed.contracts,
    appointments: Array.isArray(data.appointments) ? data.appointments : seed.appointments,
    judicialAgenda: Array.isArray(data.judicialAgenda) ? data.judicialAgenda : seed.judicialAgenda,
    tasks: Array.isArray(data.tasks) ? data.tasks : seed.tasks,
    documents: Array.isArray(data.documents) ? data.documents : seed.documents,
    payments: Array.isArray(data.payments) ? data.payments : seed.payments,
    users: Array.isArray(data.users) ? data.users : seed.users,
    activities: Array.isArray(data.activities) ? data.activities : seed.activities,
    settings: data.settings && typeof data.settings === "object" ? { ...seed.settings, ...data.settings } : seed.settings,
    session,
  };
  normalized.settings.agendaSessionTypes = normalizeOptionList(normalized.settings.agendaSessionTypes, seed.settings.agendaSessionTypes);
  normalized.settings.agendaCourts = normalizeOptionList(normalized.settings.agendaCourts, seed.settings.agendaCourts);
  normalized.settings.agendaChambers = normalizeOptionList(normalized.settings.agendaChambers, seed.settings.agendaChambers);
  normalized.cases = normalized.cases.map(normalizeCase);
  normalized.documents = normalized.documents.map((documentItem) => normalizeDocument(documentItem, normalized));
  normalized.payments = normalized.payments.map((payment) => normalizePayment(payment, normalized));
  normalized.users = normalized.users.map(normalizeUser);
  normalized.appointments = normalized.appointments.map((appointment) => normalizeAppointment(appointment, normalized));
  normalized.judicialAgenda = normalized.judicialAgenda.map((agendaItem) => normalizeAgendaItem(agendaItem, normalized));
  return normalized;
}

function normalizePayment(payment, currentState) {
  const linkedCase = currentState.cases.find((caseItem) => {
    return Number(caseItem.id) === Number(payment.caseId) || (payment.caseNo && caseItem.caseNo === payment.caseNo);
  });
  const linkedClient = currentState.clients.find((client) => {
    return Number(client.id) === Number(payment.clientId) || (!payment.clientId && payment.client && client.name === payment.client);
  }) || (linkedCase ? currentState.clients.find((client) => Number(client.id) === Number(linkedCase.clientId)) : null);

  return {
    ...payment,
    clientId: linkedClient?.id || payment.clientId || "",
    caseId: linkedCase?.id || payment.caseId || "",
    client: linkedClient?.name || payment.client || payment.counterparty || "",
    caseNo: linkedCase?.caseNo || payment.caseNo || "",
    caseName: linkedCase?.name || payment.caseName || "",
    counterparty: payment.counterparty || (!linkedClient ? payment.client || "" : ""),
  };
}

function normalizeCase(caseItem) {
  return {
    ...caseItem,
    chamber: caseItem.chamber || "",
  };
}

function normalizeDocument(documentItem, currentState) {
  const linkedCase = currentState?.cases?.find((caseItem) => {
    const related = String(documentItem.related || "");
    return Number(caseItem.id) === Number(documentItem.caseId)
      || (documentItem.caseNo && caseItem.caseNo === documentItem.caseNo)
      || (related && related.includes(caseItem.caseNo))
      || (related && related.includes(caseItem.caseNo.split("-").at(-1)));
  });
  return {
    ...documentItem,
    type: documentItem.type || "ملف",
    size: documentItem.size || (documentItem.bytes ? formatFileSize(documentItem.bytes) : "-"),
    bytes: Number(documentItem.bytes || 0),
    mimeType: documentItem.mimeType || "",
    fileStored: Boolean(documentItem.fileStored),
    caseId: linkedCase?.id || documentItem.caseId || "",
    caseNo: linkedCase?.caseNo || documentItem.caseNo || "",
    caseName: linkedCase?.name || documentItem.caseName || "",
    related: linkedCase ? documentCaseLabel(linkedCase) : documentItem.related || "",
  };
}

function normalizeUser(user) {
  const permissions = Array.isArray(user.permissions)
    ? user.permissions.filter((permission) => PERMISSIONS.some((item) => item.key === permission))
    : defaultPermissionsForRole(user.role);
  return {
    ...user,
    password: user.password || "123456",
    permissions,
    passwordResetRequired: Boolean(user.passwordResetRequired),
    lastPasswordReset: user.lastPasswordReset || "",
    tempPassword: user.tempPassword || "",
  };
}

function normalizeAppointment(appointment, currentState) {
  const assignedUser = currentState.users.find((user) => Number(user.id) === Number(appointment.assignedUserId));
  return {
    ...appointment,
    assignedUserId: assignedUser?.id || appointment.assignedUserId || currentState.users[0]?.id || "",
    assignedUserName: assignedUser?.name || appointment.assignedUserName || currentState.users[0]?.name || "",
  };
}

function normalizeAgendaItem(agendaItem, currentState) {
  const linkedCase = currentState.cases.find((caseItem) => Number(caseItem.id) === Number(agendaItem.caseId));
  const linkedClient = linkedCase
    ? currentState.clients.find((client) => Number(client.id) === Number(linkedCase.clientId))
    : currentState.clients.find((client) => Number(client.id) === Number(agendaItem.clientId));
  const assignedUser = currentState.users.find((user) => Number(user.id) === Number(agendaItem.assignedUserId));
  return {
    ...agendaItem,
    caseId: linkedCase?.id || agendaItem.caseId || "",
    caseNo: linkedCase?.caseNo || agendaItem.caseNo || "",
    caseName: linkedCase?.name || agendaItem.caseName || "",
    clientId: linkedClient?.id || agendaItem.clientId || "",
    clientName: linkedClient?.name || agendaItem.clientName || "",
    court: agendaItem.court || linkedCase?.court || "",
    assignedUserId: assignedUser?.id || agendaItem.assignedUserId || currentState.users[0]?.id || "",
    assignedUserName: assignedUser?.name || agendaItem.assignedUserName || currentState.users[0]?.name || "",
    status: agendaItem.status || "scheduled",
  };
}

function normalizeOptionList(value, fallback = []) {
  const source = Array.isArray(value) ? value : fallback;
  return [...new Set(source.map((item) => String(item || "").trim()).filter(Boolean))];
}

function defaultPermissionsForRole(role) {
  if (isAdminRole(role)) {
    return PERMISSIONS.map((permission) => permission.key);
  }
  return PERMISSIONS
    .map((permission) => permission.key)
    .filter((permission) => !["finance.view", "finance.create", "users.manage", "data.manage", "appointments.assignOthers"].includes(permission));
}

function createSeedState() {
  const today = new Date();
  const date = (offset) => toISODate(addDays(today, offset));
  const currentYear = today.getFullYear();

  return {
    clients: [
      { id: 1, name: "أحمد محمود", phone: "01012345678", email: "ahmed@example.com", nationalId: "29001012345678", address: "القاهرة - مدينة نصر", status: "active", notes: "عميل دائم" },
      { id: 2, name: "سارة عبدالله", phone: "01098765432", email: "sara@example.com", nationalId: "29102012345678", address: "الجيزة - الدقي", status: "active", notes: "" },
      { id: 3, name: "شركة الفجر للتجارة", phone: "0223456789", email: "legal@alfajr.example", nationalId: "", address: "القاهرة - المعادي", status: "active", notes: "شركة لها أكثر من ملف" },
      { id: 4, name: "محمد حسن", phone: "01123456789", email: "mohamed@example.com", nationalId: "28511012345678", address: "الإسكندرية", status: "pending", notes: "" },
    ],
    cases: [
      { id: 1, caseNo: `${currentYear}-089`, name: "نزاع تجاري مع مورد", clientId: 3, clientName: "شركة الفجر للتجارة", type: "تجاري", court: "محكمة جنوب القاهرة", chamber: "الدائرة التجارية", status: "active", priority: "high", lawyer: "محمد أحمد", nextSession: date(7), details: "نزاع حول توريد بضائع وتأخر مستحقات." },
      { id: 2, caseNo: `${currentYear}-102`, name: "فصل تعسفي", clientId: 2, clientName: "سارة عبدالله", type: "عمالي", court: "محكمة جنوب الجيزة", chamber: "الدائرة العمالية", status: "pending", priority: "medium", lawyer: "سارة عبدالله", nextSession: date(12), details: "مطالبة بتعويض عن فصل تعسفي." },
      { id: 3, caseNo: `${currentYear}-078`, name: "نزاع ملكية عقار", clientId: 4, clientName: "محمد حسن", type: "عقاري", court: "محكمة شمال القاهرة", chamber: "الدائرة العقارية", status: "urgent", priority: "high", lawyer: "خالد إبراهيم", nextSession: date(3), details: "طلب إثبات ملكية ووقف تعرض." },
      { id: 4, caseNo: `${currentYear}-045`, name: "مطالبة مدنية", clientId: 1, clientName: "أحمد محمود", type: "مدني", court: "محكمة القاهرة الجديدة", chamber: "الدائرة المدنية", status: "closed", priority: "low", lawyer: "محمد أحمد", nextSession: "", details: "تم حفظ الملف بعد التسوية." },
    ],
    contracts: [
      { id: 1, contractNo: "CTR-001", name: "عقد شراكة تجارية", party1: "شركة الفجر للتجارة", party2: "شركة النور", type: "شراكة", startDate: date(-45), endDate: date(320), status: "active", value: 500000, terms: "بنود شراكة وإدارة أرباح." },
      { id: 2, contractNo: "CTR-002", name: "عقد إيجار مكتب", party1: "أحمد محمود", party2: "شركة العقار المصري", type: "إيجار", startDate: date(-20), endDate: date(345), status: "review", value: 120000, terms: "إيجار سنوي قابل للتجديد." },
    ],
    appointments: [
      { id: 1, title: "جلسة قضية تجارية", date: date(0), time: "10:00", type: "جلسة محكمة", location: "محكمة جنوب القاهرة", notes: "ملف رقم 089" },
      { id: 2, title: "اجتماع مراجعة عقد", date: date(0), time: "14:00", type: "اجتماع", location: "المكتب", notes: "" },
      { id: 3, title: "توقيع عقد شراكة", date: date(4), time: "12:30", type: "توقيع", location: "مقر العميل", notes: "" },
      { id: 4, title: "جلسة نزاع عقاري", date: date(7), time: "09:30", type: "جلسة محكمة", location: "محكمة شمال القاهرة", notes: "" },
    ],
    judicialAgenda: [
      { id: 1, caseId: 1, caseNo: `${currentYear}-089`, caseName: "نزاع تجاري مع مورد", clientId: 3, clientName: "شركة الفجر للتجارة", date: date(7), time: "10:00", court: "محكمة جنوب القاهرة", chamber: "الدائرة التجارية", sessionType: "مرافعة", status: "scheduled", assignedUserId: 1, assignedUserName: "محمد أحمد", decision: "", notes: "تجهيز حافظة مستندات المورد." },
      { id: 2, caseId: 3, caseNo: `${currentYear}-078`, caseName: "نزاع ملكية عقار", clientId: 4, clientName: "محمد حسن", date: date(3), time: "09:30", court: "محكمة شمال القاهرة", chamber: "الدائرة العقارية", sessionType: "نظر طلب", status: "scheduled", assignedUserId: 3, assignedUserName: "خالد إبراهيم", decision: "", notes: "" },
      { id: 3, caseId: 2, caseNo: `${currentYear}-102`, caseName: "فصل تعسفي", clientId: 2, clientName: "سارة عبدالله", date: date(-5), time: "11:00", court: "محكمة جنوب الجيزة", chamber: "الدائرة العمالية", sessionType: "تقديم مستندات", status: "postponed", assignedUserId: 2, assignedUserName: "سارة عبدالله", decision: "تأجيل لتقديم أصل العقد.", notes: "" },
    ],
    tasks: [
      { id: 1, title: "مراجعة بنود عقد الشراكة", desc: "مراجعة بند التحكيم والتعويضات", priority: "high", due: date(2), status: "pending", assignee: "محمد أحمد" },
      { id: 2, title: "إعداد مذكرة دفاع", desc: "قضية النزاع التجاري", priority: "medium", due: date(5), status: "in-progress", assignee: "سارة عبدالله" },
      { id: 3, title: "أرشفة مستندات العميل", desc: "رفع المستندات الجديدة لملف الشركة", priority: "low", due: date(9), status: "pending", assignee: "خالد إبراهيم" },
      { id: 4, title: "تسليم إنذار رسمي", desc: "تم التسليم وحفظ إيصال الاستلام", priority: "medium", due: date(-1), status: "completed", assignee: "محمد أحمد" },
    ],
    documents: [
      { id: 1, name: "مذكرة دفاع - قضية 089.pdf", type: "PDF", size: "2.4 MB", bytes: 2516582, date: date(-2), related: "قضية 089", mimeType: "application/pdf", fileStored: false },
      { id: 2, name: "عقد شراكة - مسودة.docx", type: "DOCX", size: "1.1 MB", bytes: 1153434, date: date(-4), related: "CTR-001", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", fileStored: false },
      { id: 3, name: "إيصال سداد أتعاب.pdf", type: "PDF", size: "640 KB", bytes: 655360, date: date(-8), related: "PAY-001", mimeType: "application/pdf", fileStored: false },
    ],
    payments: [
      { id: 1, paymentNo: "PAY-001", clientId: 1, caseId: 4, client: "أحمد محمود", caseNo: `${currentYear}-045`, caseName: "مطالبة مدنية", desc: "أتعاب محاماة", amount: 15000, type: "income", date: date(-7), status: "completed", method: "نقدي", counterparty: "" },
      { id: 2, paymentNo: "PAY-002", clientId: "", caseId: "", client: "المكتب", caseNo: "", caseName: "", desc: "إيجار المكتب", amount: 10000, type: "expense", date: date(-11), status: "completed", method: "تحويل بنكي", counterparty: "المكتب" },
      { id: 3, paymentNo: "PAY-003", clientId: 3, caseId: 1, client: "شركة الفجر للتجارة", caseNo: `${currentYear}-089`, caseName: "نزاع تجاري مع مورد", desc: "دفعة تحت الحساب", amount: 25000, type: "income", date: date(-1), status: "pending", method: "تحويل بنكي", counterparty: "" },
    ],
    users: [
      { id: 1, name: "محمد أحمد", email: "mohamed@legalhub.local", role: "مدير النظام", status: "active", password: "123456", permissions: defaultPermissionsForRole("مدير النظام"), passwordResetRequired: false, lastPasswordReset: "" },
      { id: 2, name: "سارة عبدالله", email: "sara@legalhub.local", role: "محامي أول", status: "active", password: "123456", permissions: defaultPermissionsForRole("محامي أول"), passwordResetRequired: false, lastPasswordReset: "" },
      { id: 3, name: "خالد إبراهيم", email: "khaled@legalhub.local", role: "محامي", status: "pending", password: "123456", permissions: defaultPermissionsForRole("محامي"), passwordResetRequired: true, lastPasswordReset: date(-3) },
    ],
    activities: [
      { id: 1, tone: "success", icon: "✓", title: "تم تحديث ملف قضية", desc: "نزاع تجاري مع مورد", time: "منذ ساعة" },
      { id: 2, tone: "info", icon: "□", title: "تم رفع مستند جديد", desc: "مذكرة دفاع - قضية 089", time: "منذ 3 ساعات" },
      { id: 3, tone: "warning", icon: "◫", title: "موعد قريب", desc: "جلسة قضية تجارية اليوم", time: "اليوم" },
    ],
    settings: {
      officeName: "مكتب المحاماة - LegalHub",
      officeEmail: "info@legalhub.local",
      officePhone: "01012345678",
      officeAddress: "القاهرة - مصر الجديدة",
      officeLogo: "",
      agendaSessionTypes: ["مرافعة", "تقديم مستندات", "حجز للحكم", "تحقيق", "خبراء", "استئناف", "نظر طلب"],
      agendaCourts: ["محكمة جنوب القاهرة", "محكمة جنوب الجيزة", "محكمة شمال القاهرة", "محكمة القاهرة الجديدة"],
      agendaChambers: ["الدائرة التجارية", "الدائرة العقارية", "الدائرة العمالية", "الدائرة المدنية", "الدائرة الجنائية"],
    },
    session: {
      loggedIn: false,
      userId: 1,
      loggedOutAt: "",
      authVersion: AUTH_VERSION,
    },
  };
}

function renderDashboard() {
  const activeCases = state.cases.filter((item) => item.status === "active" || item.status === "urgent").length;
  const activeContracts = state.contracts.filter((item) => item.status === "active").length;
  const totalRevenue = sum(state.payments.filter((item) => item.type === "income" && item.status === "completed"), "amount");
  const today = toISODate(new Date());
  const todayAppointments = state.appointments.filter((item) => item.date === today).length;
  const todayAgenda = state.judicialAgenda.filter((item) => item.date === today && item.status !== "cancelled").length;

  const dashboardStats = [
    statCard("إجمالي القضايا", state.cases.length, `${activeCases} ملف نشط`),
    statCard("العقود السارية", activeContracts, "عقود قيد المتابعة"),
    statCard("العملاء", state.clients.length, "ملفات مسجلة"),
    statCard("مواعيد وجلسات اليوم", todayAppointments + todayAgenda, "أجندة ومواعيد"),
  ];
  if (hasPermission("finance.view")) {
    dashboardStats.push(statCard("الإيرادات المحصلة", formatCurrency(totalRevenue), "جنيه مصري"));
  }
  $("#dashboardStats").innerHTML = dashboardStats.join("");

  renderCasesChart();
  renderActivityList();
  renderUpcomingAppointments();
  renderCaseBreakdown();
}

function statCard(label, value, sub) {
  return `<article class="stat-card"><small>${esc(label)}</small><strong>${esc(String(value))}</strong><em>${esc(sub)}</em></article>`;
}

function renderCasesChart() {
  const data = getLastMonths(6).map((month, index) => {
    const base = state.cases.length + index + 2;
    return {
      label: monthNames[month.getMonth()],
      opened: base + ((index * 3) % 5),
      closed: Math.max(1, base - ((index + 2) % 4)),
    };
  });
  const max = Math.max(...data.flatMap((item) => [item.opened, item.closed]), 1);
  $("#casesChart").innerHTML = data.map((item) => `
    <div class="bar-group">
      <div class="bar-pair" title="جديدة ${item.opened} / مغلقة ${item.closed}">
        <span class="bar" style="height:${(item.opened / max) * 100}%"></span>
        <span class="bar closed" style="height:${(item.closed / max) * 100}%"></span>
      </div>
      <span class="bar-label">${esc(item.label)}</span>
    </div>
  `).join("");
}

function renderActivityList() {
  $("#activityList").innerHTML = state.activities.slice(0, 6).map((item) => `
    <div class="activity-item">
      <span class="activity-icon ${escAttr(item.tone)}">${esc(item.icon)}</span>
      <div class="activity-main">
        <strong>${esc(item.title)}</strong>
        <small>${esc(item.desc || "")}</small>
      </div>
      <span class="activity-time">${esc(item.time)}</span>
    </div>
  `).join("") || empty("لا توجد نشاطات");
}

function renderUpcomingAppointments() {
  const today = toISODate(new Date());
  const appointments = state.appointments
    .filter((item) => item.date >= today)
    .map((item) => ({
      title: item.title,
      date: item.date,
      time: item.time,
      location: item.location,
      assignee: item.assignedUserName,
    }));
  const agenda = hasPermission("agenda.view")
    ? state.judicialAgenda
      .filter((item) => item.date >= today && item.status !== "done" && item.status !== "cancelled")
      .map((item) => ({
        title: `جلسة #${item.caseNo} - ${item.caseName}`,
        date: item.date,
        time: item.time,
        location: item.court,
        assignee: item.assignedUserName,
      }))
    : [];
  const upcoming = [...appointments, ...agenda]
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .slice(0, 5);

  $("#upcomingAppointments").innerHTML = upcoming.map((item) => `
    <div class="timeline-item">
      <strong>${esc(item.title)}</strong>
      <small>${formatDate(item.date)} - ${esc(item.time)} - ${esc(item.location || "")} ${item.assignee ? `- ${esc(item.assignee)}` : ""}</small>
    </div>
  `).join("") || empty("لا توجد مواعيد قادمة");
}

function renderCaseBreakdown() {
  const total = Math.max(state.cases.length, 1);
  const rows = [
    ["active", "نشطة", "info"],
    ["closed", "مغلقة", "success"],
    ["pending", "معلقة", "warning"],
    ["urgent", "عاجلة", "danger"],
  ];

  $("#caseBreakdown").innerHTML = rows.map(([key, label, tone]) => {
    const count = state.cases.filter((item) => item.status === key).length;
    return `
      <div class="status-row">
        <header><span>${label}</span><span>${count}</span></header>
        <div class="progress"><span class="${tone}" style="width:${(count / total) * 100}%"></span></div>
      </div>
    `;
  }).join("");
}

function renderCases() {
  const query = $("#caseSearch").value.trim().toLowerCase();
  const status = $("#caseStatusFilter").value;
  const rows = state.cases
    .filter((item) => {
      const haystack = `${item.caseNo} ${item.name} ${item.clientName} ${item.type} ${item.court} ${item.chamber || ""}`.toLowerCase();
      return haystack.includes(query) && (!status || item.status === status);
    })
    .sort((a, b) => (b.nextSession || "").localeCompare(a.nextSession || ""));

  $("#casesTable").innerHTML = rows.map((item) => `
    <tr>
      <td><strong>#${esc(item.caseNo)}</strong></td>
      <td><span class="entity-title"><strong>${esc(item.name)}</strong><small>${esc(item.lawyer || "")}</small></span></td>
      <td>${esc(item.clientName)}</td>
      <td><span class="badge">${esc(item.type)}</span></td>
      <td>${esc(item.court)}</td>
      <td>${esc(item.chamber || "-")}</td>
      <td><span class="badge ${escAttr(item.status)}">${esc(labels.caseStatus[item.status])}</span></td>
      <td><span class="badge ${escAttr(item.priority)}">${esc(labels.priority[item.priority])}</span></td>
      <td>${item.nextSession ? formatDate(item.nextSession) : "-"}</td>
      <td>${rowActions("case", item.id, true)}</td>
    </tr>
  `).join("") || tableEmpty(10, "لا توجد قضايا مطابقة");
}

function renderClients() {
  const query = $("#clientSearch").value.trim().toLowerCase();
  const rows = state.clients.filter((item) => {
    const haystack = `${item.name} ${item.phone} ${item.email || ""}`.toLowerCase();
    return haystack.includes(query);
  });

  const active = state.clients.filter((item) => item.status === "active").length;
  const clientStats = [
    statCard("إجمالي العملاء", state.clients.length, "ملفات العملاء"),
    statCard("عملاء نشطون", active, "ملفات فعالة"),
    statCard("إجمالي القضايا", state.cases.length, "مرتبطة بالعملاء"),
  ];
  if (hasPermission("finance.view")) {
    const totalPayments = sum(state.payments.filter((item) => item.type === "income"), "amount");
    clientStats.push(statCard("مدفوعات العملاء", formatCurrency(totalPayments), "جنيه مصري"));
  }
  $("#clientStats").innerHTML = clientStats.join("");

  $("#clientsTable").innerHTML = rows.map((item, index) => {
    const casesCount = state.cases.filter((caseItem) => Number(caseItem.clientId) === Number(item.id)).length;
    const payments = hasPermission("finance.view")
      ? sum(state.payments.filter((payment) => paymentBelongsToClient(payment, item) && payment.type === "income"), "amount")
      : 0;
    return `
      <tr>
        <td>
          <div class="avatar-line">
            <span class="avatar" style="background:${avatarColor(index)}">${esc(initials(item.name))}</span>
            <span class="entity-title"><strong>${esc(item.name)}</strong><small>${esc(item.address || "")}</small></span>
          </div>
        </td>
        <td>${esc(item.phone)}</td>
        <td>${esc(item.email || "-")}</td>
        <td>${casesCount}</td>
        <td>${hasPermission("finance.view") && payments ? formatCurrency(payments) : "-"}</td>
        <td><span class="badge ${escAttr(item.status)}">${esc(item.status === "active" ? "نشط" : "معلق")}</span></td>
        <td>${rowActions("client", item.id, true)}</td>
      </tr>
    `;
  }).join("") || tableEmpty(7, "لا يوجد عملاء مطابقون");
}

function renderContracts() {
  const query = $("#contractSearch").value.trim().toLowerCase();
  const rows = state.contracts.filter((item) => {
    const haystack = `${item.contractNo} ${item.name} ${item.party1} ${item.party2} ${item.type}`.toLowerCase();
    return haystack.includes(query);
  });

  $("#contractsTable").innerHTML = rows.map((item) => `
    <tr>
      <td><strong>#${esc(item.contractNo)}</strong></td>
      <td>${esc(item.name)}</td>
      <td>${esc(item.party1)}</td>
      <td>${esc(item.party2)}</td>
      <td><span class="badge">${esc(item.type)}</span></td>
      <td>${formatDate(item.startDate)}</td>
      <td>${item.endDate ? formatDate(item.endDate) : "-"}</td>
      <td><span class="badge ${escAttr(item.status)}">${esc(labels.contractStatus[item.status])}</span></td>
      <td>${item.value ? formatCurrency(item.value) : "-"}</td>
      <td>${rowActions("contract", item.id, true)}</td>
    </tr>
  `).join("") || tableEmpty(10, "لا توجد عقود مطابقة");
}

function renderCalendar() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  $("#calendarLabel").textContent = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const previousMonthDays = new Date(year, month, 0).getDate();
  const todayISO = toISODate(new Date());

  let cells = dayNames.map((day) => `<div class="calendar-head">${day}</div>`);

  for (let i = firstDay - 1; i >= 0; i -= 1) {
    cells.push(`<div class="calendar-day outside">${previousMonthDays - i}</div>`);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = toISODate(new Date(year, month, day));
    const hasEvent = state.appointments.some((item) => item.date === date);
    const classes = ["calendar-day", date === todayISO ? "today" : "", hasEvent ? "has-event" : ""].filter(Boolean).join(" ");
    cells.push(`<button class="${classes}" type="button" data-op="calendar-day" data-date="${date}">${day}</button>`);
  }

  while (cells.length % 7 !== 0) {
    const day = cells.length - (dayNames.length + firstDay + daysInMonth) + 1;
    cells.push(`<div class="calendar-day outside">${day}</div>`);
  }

  $("#calendarGrid").innerHTML = cells.join("");
  renderTodayAppointments();
}

function renderTodayAppointments() {
  const today = toISODate(new Date());
  const rows = state.appointments
    .filter((item) => item.date === today)
    .sort((a, b) => a.time.localeCompare(b.time));

  $("#todayAppointments").innerHTML = rows.map((item) => `
    <div class="activity-item">
      <span class="activity-icon warning">◫</span>
      <div class="activity-main">
        <strong>${esc(item.title)}</strong>
        <small>${esc(item.time)} - ${esc(item.location || "")} ${item.assignedUserName ? `- ${esc(item.assignedUserName)}` : ""}</small>
      </div>
      <span class="actions">${rowActions("appointment", item.id, false)}</span>
    </div>
  `).join("") || empty("لا توجد مواعيد اليوم");
}

function renderJudicialAgenda() {
  if (!hasPermission("agenda.view")) {
    $("#agendaStats").innerHTML = "";
    $("#agendaTable").innerHTML = tableEmpty(10, "لا تملك صلاحية عرض الأجندة القضائية");
    return;
  }

  const query = $("#agendaSearch").value.trim().toLowerCase();
  const status = $("#agendaStatusFilter").value;
  const today = toISODate(new Date());
  const rows = state.judicialAgenda
    .filter((item) => {
      const haystack = `${item.caseNo} ${item.caseName} ${item.clientName} ${item.court} ${item.chamber} ${item.sessionType} ${item.assignedUserName}`.toLowerCase();
      return haystack.includes(query) && (!status || item.status === status);
    })
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const upcoming = state.judicialAgenda.filter((item) => item.date >= today && item.status !== "done" && item.status !== "cancelled").length;
  const todayCount = state.judicialAgenda.filter((item) => item.date === today).length;
  const done = state.judicialAgenda.filter((item) => item.status === "done").length;
  $("#agendaStats").innerHTML = [
    statCard("إجمالي جلسات الأجندة", state.judicialAgenda.length, "جلسات مسجلة"),
    statCard("جلسات قادمة", upcoming, "بانتظار المتابعة"),
    statCard("جلسات اليوم", todayCount, "على جدول اليوم"),
    statCard("جلسات تمت", done, "قرارات محفوظة"),
  ].join("");

  $("#agendaTable").innerHTML = rows.map((item) => `
    <tr>
      <td>${formatDate(item.date)}</td>
      <td>${esc(item.time || "-")}</td>
      <td><span class="entity-title"><strong>#${esc(item.caseNo || "")}</strong><small>${esc(item.caseName || "-")}</small></span></td>
      <td>${esc(item.clientName || "-")}</td>
      <td>${esc(item.court || "-")}</td>
      <td>${esc(item.chamber || "-")}</td>
      <td><span class="badge">${esc(item.sessionType || "-")}</span></td>
      <td><span class="badge ${escAttr(item.status)}">${esc(labels.agendaStatus[item.status] || item.status)}</span></td>
      <td>${esc(item.assignedUserName || "-")}</td>
      <td>${rowActions("agenda", item.id, false)}</td>
    </tr>
  `).join("") || tableEmpty(10, "لا توجد جلسات مطابقة في الأجندة");
}

function renderTasks() {
  const groups = [
    ["pending", "قيد الانتظار"],
    ["in-progress", "قيد التنفيذ"],
    ["completed", "مكتملة"],
  ];

  $("#taskBoard").innerHTML = groups.map(([status, title]) => {
    const tasks = state.tasks.filter((item) => item.status === status);
    return `
      <section class="task-column">
        <header><span>${title}</span><span class="badge">${tasks.length}</span></header>
        ${tasks.map(renderTaskCard).join("") || empty("لا توجد مهام")}
      </section>
    `;
  }).join("");
}

function renderTaskCard(item) {
  const isOverdue = item.due && item.due < toISODate(new Date()) && item.status !== "completed";
  const statusAction = item.status === "pending"
    ? `<button class="secondary-button" type="button" data-op="task-status" data-id="${item.id}" data-status="in-progress">بدء</button>`
    : item.status === "in-progress"
      ? `<button class="primary-button" type="button" data-op="task-status" data-id="${item.id}" data-status="completed">إكمال</button>`
      : "";

  return `
    <article class="task-card">
      <h4>${esc(item.title)}</h4>
      <p>${esc(item.desc || "")}</p>
      <div class="task-meta">
        <span>${item.due ? formatDate(item.due) : "بدون موعد"}</span>
        <span class="badge ${isOverdue ? "overdue" : escAttr(item.priority)}">${isOverdue ? "متأخرة" : esc(labels.priority[item.priority])}</span>
      </div>
      <div class="task-meta">
        <span>${esc(item.assignee || "")}</span>
        <span class="badge ${escAttr(item.status)}">${esc(labels.taskStatus[item.status])}</span>
      </div>
      <div class="task-actions">
        ${statusAction}
        <button class="secondary-button" type="button" data-op="edit" data-entity="task" data-id="${item.id}">تعديل</button>
        <button class="danger-button" type="button" data-op="delete" data-entity="task" data-id="${item.id}">حذف</button>
      </div>
    </article>
  `;
}

function renderDocuments() {
  const query = $("#documentSearch").value.trim().toLowerCase();
  const rows = state.documents.filter((item) => `${item.name} ${item.type} ${documentRelatedLabel(item)}`.toLowerCase().includes(query));
  const totalMb = state.documents.reduce((total, item) => total + documentSizeMb(item), 0);

  $("#documentStats").innerHTML = [
    statCard("عدد المستندات", state.documents.length, "ملفات محفوظة"),
    statCard("المساحة التقريبية", `${totalMb.toFixed(1)} MB`, "حسب بيانات الإدخال"),
    statCard("ملفات PDF", state.documents.filter((item) => item.type === "PDF").length, "مستندات رسمية"),
    statCard("حد الرفع", "50 MB", "لكل ملف"),
    statCard("آخر تحديث", state.documents.length ? formatDate(maxDate(state.documents.map((item) => item.date))) : "-", "تاريخ الأرشفة"),
  ].join("");

  $("#documentsTable").innerHTML = rows.map((item) => `
    <tr>
      <td><strong>${esc(item.name)}</strong></td>
      <td><span class="badge">${esc(item.type)}</span></td>
      <td>${esc(item.size || "-")}</td>
      <td>${formatDate(item.date)}</td>
      <td>${esc(documentRelatedLabel(item))}</td>
      <td>${documentActions(item)}</td>
    </tr>
  `).join("") || tableEmpty(6, "لا توجد مستندات مطابقة");
}

function renderFinance() {
  if (!hasPermission("finance.view")) {
    $("#financeStats").innerHTML = "";
    $("#paymentsTable").innerHTML = tableEmpty(9, "لا تملك صلاحية عرض الجزء المالي");
    return;
  }
  const income = sum(state.payments.filter((item) => item.type === "income" && item.status === "completed"), "amount");
  const expenses = sum(state.payments.filter((item) => item.type === "expense" && item.status === "completed"), "amount");
  const pending = sum(state.payments.filter((item) => item.status === "pending"), "amount");
  const linkedPayments = state.payments.filter((item) => item.clientId || item.caseId).length;

  $("#financeStats").innerHTML = [
    statCard("الإيرادات", formatCurrency(income), "محصلة"),
    statCard("المصروفات", formatCurrency(expenses), "مدفوعة"),
    statCard("صافي الربح", formatCurrency(income - expenses), "بعد المصروفات"),
    statCard("عمليات مرتبطة", linkedPayments, "عميل أو قضية"),
    statCard("مبالغ معلقة", formatCurrency(pending), "بانتظار التحصيل"),
  ].join("");

  $("#paymentsTable").innerHTML = state.payments.map((item) => `
    <tr>
      <td><strong>#${esc(item.paymentNo)}</strong></td>
      <td>${esc(paymentClientName(item))}</td>
      <td>${esc(paymentCaseLabel(item))}</td>
      <td>${esc(item.desc)}</td>
      <td><strong class="${item.type === "income" ? "income" : "expense"}">${item.type === "income" ? "+" : "-"}${formatCurrency(item.amount)}</strong></td>
      <td><span class="badge ${escAttr(item.type)}">${esc(labels.paymentType[item.type])}</span></td>
      <td>${formatDate(item.date)}</td>
      <td><span class="badge ${escAttr(item.status)}">${esc(labels.paymentStatus[item.status])}</span></td>
      <td>${rowActions("payment", item.id, false)}</td>
    </tr>
  `).join("") || tableEmpty(9, "لا توجد عمليات مالية");
}

function renderReports() {
  const income = sum(state.payments.filter((item) => item.type === "income"), "amount");
  const openTasks = state.tasks.filter((item) => item.status !== "completed").length;
  const urgentCases = state.cases.filter((item) => item.status === "urgent").length;
  const reports = [
    ["تقرير القضايا", `${state.cases.length} قضية مسجلة`, "cases"],
    ["التقرير المالي", `${formatCurrency(income)} إجمالي إيرادات`, "finance"],
    ["تقرير العملاء", `${state.clients.length} عميل`, "clients"],
    ["تقرير المهام", `${openTasks} مهمة مفتوحة`, "tasks"],
    ["تقرير العقود", `${state.contracts.length} عقد`, "contracts"],
    ["تنبيهات عاجلة", `${urgentCases} قضية عاجلة`, "cases"],
  ];

  $("#reportsGrid").innerHTML = reports.map(([title, sub, page]) => `
    <button class="report-card" type="button" data-page="${page}">
      <strong>${esc(title)}</strong>
      <small>${esc(sub)}</small>
    </button>
  `).join("");

  renderRevenueChart();
}

function renderRevenueChart() {
  if (!hasPermission("finance.view")) {
    $("#revenueChart").innerHTML = empty("لا تملك صلاحية عرض البيانات المالية");
    return;
  }
  const months = getLastMonths(6);
  const values = months.map((month) => {
    const key = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`;
    return sum(state.payments.filter((item) => item.type === "income" && item.date.startsWith(key)), "amount");
  });
  const max = Math.max(...values, 1);

  $("#revenueChart").innerHTML = months.map((month, index) => `
    <div class="bar-group">
      <div class="bar-pair" title="${formatCurrency(values[index])}">
        <span class="bar revenue" style="height:${Math.max(4, (values[index] / max) * 100)}%"></span>
      </div>
      <span class="bar-label">${esc(monthNames[month.getMonth()])}</span>
    </div>
  `).join("");
}

function renderUsers() {
  if (!hasPermission("users.manage")) {
    $("#usersTable").innerHTML = "";
    return;
  }
  $("#usersTable").innerHTML = state.users.map((item, index) => `
    <tr>
      <td>
        <div class="avatar-line">
          <span class="avatar" style="background:${avatarColor(index)}">${esc(initials(item.name))}</span>
          <span class="entity-title"><strong>${esc(item.name)}</strong><small>${esc(item.role)}</small></span>
        </div>
      </td>
      <td>${esc(item.email)}</td>
      <td>
        <span class="badge">${esc(item.role)}</span>
        <small class="permission-summary">${esc(permissionSummary(item))}</small>
      </td>
      <td>
        <span class="badge ${escAttr(item.status)}">${esc(labels.userStatus[item.status])}</span>
        ${item.passwordResetRequired ? '<span class="badge pending">تغيير كلمة المرور</span>' : ""}
      </td>
      <td>
        <span class="actions">
          <button class="table-action" type="button" data-op="edit" data-entity="user" data-id="${item.id}" aria-label="تعديل">✎</button>
          <button class="table-action wide-action" type="button" data-op="reset-password" data-id="${item.id}" aria-label="إعادة كلمة المرور">كلمة مرور</button>
          <button class="table-action danger" type="button" data-op="delete" data-entity="user" data-id="${item.id}" aria-label="حذف">×</button>
        </span>
      </td>
    </tr>
  `).join("") || tableEmpty(5, "لا يوجد مستخدمون");
}

function renderAgendaSettings() {
  const canManageAgenda = hasPermission("agenda.create");
  if (!canManageAgenda) return;
  renderAgendaOptionList("agendaSessionTypes", "#agendaSessionTypesList", "نوع الجلسة");
  renderAgendaOptionList("agendaCourts", "#agendaCourtsList", "المحكمة");
  renderAgendaOptionList("agendaChambers", "#agendaChambersList", "الدائرة");
}

function renderAgendaOptionList(settingKey, selector, label) {
  const values = normalizeOptionList(state.settings[settingKey]);
  $(selector).innerHTML = values.map((value) => `
    <span class="option-pill">
      <strong>${esc(value)}</strong>
      <button class="table-action danger" type="button" data-op="delete-agenda-option" data-setting="${escAttr(settingKey)}" data-value="${escAttr(value)}" aria-label="حذف ${escAttr(label)}">×</button>
    </span>
  `).join("") || empty(`لا توجد اختيارات ${label}`);
}

function renderNotifications() {
  const today = toISODate(new Date());
  const urgentCases = state.cases.filter((item) => item.status === "urgent");
  const todayAppointments = state.appointments.filter((item) => item.date === today);
  const todayAgenda = state.judicialAgenda.filter((item) => item.date === today && item.status !== "cancelled");
  const overdueTasks = state.tasks.filter((item) => item.due && item.due < today && item.status !== "completed");
  const notifications = [
    ...urgentCases.map((item) => ({ title: "قضية عاجلة", sub: item.name })),
    ...todayAppointments.map((item) => ({ title: "موعد اليوم", sub: `${item.time} - ${item.title}` })),
    ...todayAgenda.map((item) => ({ title: "جلسة قضائية اليوم", sub: `${item.time} - #${item.caseNo} ${item.caseName}` })),
    ...overdueTasks.map((item) => ({ title: "مهمة متأخرة", sub: item.title })),
  ];

  $("#notificationList").innerHTML = notifications.map((item) => `
    <div class="notification-item">
      <strong>${esc(item.title)}</strong>
      <small>${esc(item.sub)}</small>
    </div>
  `).join("") || empty("لا توجد إشعارات");
}

function updateBadges() {
  const today = toISODate(new Date());
  $("#casesBadge").textContent = state.cases.filter((item) => item.status === "active" || item.status === "urgent").length;
  $("#appointmentsBadge").textContent = state.appointments.filter((item) => item.date === today).length;
}

function openEntityModal(type, id = null) {
  if (!canUseAction(type)) {
    toast("لا تملك صلاحية تنفيذ هذا الإجراء", "danger");
    return;
  }
  modalContext = { type, id: id ? Number(id) : null };
  const config = getModalConfig(type, id);
  if (!config) return;

  $("#modalTitle").textContent = config.title;
  $("#modalBody").innerHTML = `<div class="modal-form-grid">${config.body}</div>`;
  afterModalOpen(type);
  showDialog($("#entityModal"));
}

function closeEntityModal() {
  $("#entityModal").close();
  modalContext = { type: null, id: null };
}

function afterModalOpen(type) {
  if (type === "payment") {
    const clientSelect = $("#entityForm [data-payment-client]");
    if (!clientSelect) return;
    clientSelect.addEventListener("change", syncPaymentCaseOptions);
    syncPaymentCaseOptions();
    return;
  }

  if (type === "agenda") {
    const caseSelect = $("#entityForm [data-agenda-case]");
    if (!caseSelect) return;
    caseSelect.addEventListener("change", syncAgendaCaseDetails);
  }
}

function syncPaymentCaseOptions() {
  const clientSelect = $("#entityForm [data-payment-client]");
  const caseSelect = $("#entityForm [data-payment-case]");
  if (!clientSelect || !caseSelect) return;
  const previousValue = caseSelect.value;
  caseSelect.innerHTML = `<option value="">بدون قضية</option>${caseSelectOptions(previousValue, clientSelect.value)}`;
  if ([...caseSelect.options].some((option) => option.value === previousValue)) {
    caseSelect.value = previousValue;
  }
}

function syncAgendaCaseDetails() {
  const caseSelect = $("#entityForm [data-agenda-case]");
  const courtSelect = $("#entityForm [name='court']");
  if (!caseSelect || !courtSelect) return;
  const selectedCase = state.cases.find((caseItem) => Number(caseItem.id) === Number(caseSelect.value));
  if (selectedCase?.court) {
    ensureSelectOption(courtSelect, selectedCase.court);
    courtSelect.value = selectedCase.court;
  }
}

function getModalConfig(type, id) {
  const item = id ? findEntity(type, Number(id)) : null;
  const clientOptions = selectOptions(state.clients.map((client) => [client.id, client.name]), item?.clientId || "");
  const selectedPaymentClientId = item?.clientId || findClientIdByName(item?.client) || "";
  const selectedPaymentCaseId = item?.caseId || findCaseIdByPayment(item) || "";
  const selectedAppointmentUserId = item?.assignedUserId || state.session?.userId || "";
  const selectedAgendaCaseId = item?.caseId || "";
  const selectedAgendaUserId = item?.assignedUserId || state.session?.userId || "";
  const selectedAgendaCase = state.cases.find((caseItem) => Number(caseItem.id) === Number(selectedAgendaCaseId));
  const selectedAgendaCourt = item?.court || selectedAgendaCase?.court || state.settings.agendaCourts?.[0] || "";
  const selectedAgendaChamber = item?.chamber || state.settings.agendaChambers?.[0] || "";
  const selectedAgendaSessionType = item?.sessionType || state.settings.agendaSessionTypes?.[0] || "";
  const selectedDocumentCaseId = item?.caseId || findCaseIdByDocument(item) || "";
  const selectedCaseCourt = item?.court || state.settings.agendaCourts?.[0] || "";
  const selectedCaseChamber = item?.chamber || state.settings.agendaChambers?.[0] || "";
  const lawyerOptions = selectOptions(["محمد أحمد", "سارة عبدالله", "خالد إبراهيم", "مريم يوسف"], item?.lawyer || "محمد أحمد");
  const assigneeOptions = selectOptions(state.users.map((user) => user.name), item?.assignee || state.users[0]?.name || "");

  const configs = {
    case: {
      title: id ? "تعديل قضية" : "إضافة قضية",
      body: `
        ${field("اسم القضية", "name", item?.name, "text", true)}
        <div class="linked-field wide">
          <label>العميل <select name="clientId" required><option value="">اختر العميل</option>${clientOptions}</select></label>
          <button class="secondary-button" type="button" data-op="show-quick-client">إضافة عميل</button>
        </div>
        <div class="quick-client-box wide" id="quickClientBox" hidden>
          <strong>إضافة عميل سريع</strong>
          <div class="quick-client-grid">
            <input id="quickClientName" type="text" placeholder="اسم العميل">
            <input id="quickClientPhone" type="tel" placeholder="الهاتف">
            <input id="quickClientEmail" type="email" placeholder="البريد الإلكتروني">
            <button class="primary-button" type="button" data-op="save-quick-client">حفظ العميل</button>
          </div>
        </div>
        <label>نوع القضية <select name="type" required>${selectOptions(["مدني", "جنائي", "تجاري", "عمالي", "أحوال شخصية", "عقاري"], item?.type || "تجاري")}</select></label>
        <label>المحكمة <select name="court" required>${optionSelectWithCurrent(state.settings.agendaCourts, selectedCaseCourt)}</select></label>
        <label>الدائرة <select name="chamber" required>${optionSelectWithCurrent(state.settings.agendaChambers, selectedCaseChamber)}</select></label>
        <label>الحالة <select name="status">${selectOptions([["active", "نشطة"], ["pending", "معلقة"], ["urgent", "عاجلة"], ["closed", "مغلقة"]], item?.status || "active")}</select></label>
        <label>الأولوية <select name="priority">${selectOptions([["high", "عالية"], ["medium", "متوسطة"], ["low", "منخفضة"]], item?.priority || "medium")}</select></label>
        <label>المحامي المسؤول <select name="lawyer">${lawyerOptions}</select></label>
        ${field("الجلسة القادمة", "nextSession", item?.nextSession, "date")}
        ${textarea("تفاصيل القضية", "details", item?.details, true)}
      `,
    },
    client: {
      title: id ? "تعديل عميل" : "إضافة عميل",
      body: `
        ${field("الاسم الكامل", "name", item?.name, "text", true)}
        ${field("الهاتف", "phone", item?.phone, "tel", true)}
        ${field("البريد الإلكتروني", "email", item?.email, "email")}
        ${field("الرقم القومي", "nationalId", item?.nationalId, "text")}
        ${field("العنوان", "address", item?.address, "text")}
        <label>الحالة <select name="status">${selectOptions([["active", "نشط"], ["pending", "معلق"]], item?.status || "active")}</select></label>
        ${textarea("ملاحظات", "notes", item?.notes, true)}
      `,
    },
    contract: {
      title: id ? "تعديل عقد" : "إنشاء عقد",
      body: `
        ${field("اسم العقد", "name", item?.name, "text", true)}
        <label>نوع العقد <select name="type" required>${selectOptions(["شراكة", "عمل", "إيجار", "شراء", "خدمات", "توريد"], item?.type || "شراكة")}</select></label>
        ${field("الطرف الأول", "party1", item?.party1, "text", true)}
        ${field("الطرف الثاني", "party2", item?.party2, "text", true)}
        ${field("تاريخ البداية", "startDate", item?.startDate, "date", true)}
        ${field("تاريخ النهاية", "endDate", item?.endDate, "date")}
        <label>الحالة <select name="status">${selectOptions([["active", "ساري"], ["review", "قيد المراجعة"], ["expired", "منتهي"]], item?.status || "active")}</select></label>
        ${field("القيمة", "value", item?.value, "number")}
        ${textarea("بنود العقد", "terms", item?.terms, true)}
      `,
    },
    appointment: {
      title: id ? "تعديل موعد" : "إضافة موعد",
      body: `
        ${field("عنوان الموعد", "title", item?.title, "text", true)}
        ${field("التاريخ", "date", item?.date || toISODate(new Date()), "date", true)}
        ${field("الوقت", "time", item?.time || "10:00", "time", true)}
        <label>النوع <select name="type">${selectOptions(["جلسة محكمة", "اجتماع", "توقيع", "تحكيم", "تسليم مستندات", "أخرى"], item?.type || "اجتماع")}</select></label>
        ${appointmentAssigneeField(selectedAppointmentUserId)}
        ${field("المكان", "location", item?.location, "text")}
        ${textarea("ملاحظات", "notes", item?.notes, true)}
      `,
    },
    agenda: {
      title: id ? "تعديل جلسة في الأجندة القضائية" : "إضافة جلسة للأجندة القضائية",
      body: `
        <label class="wide">القضية <select name="caseId" required data-agenda-case><option value="">اختر القضية</option>${agendaCaseOptions(selectedAgendaCaseId)}</select></label>
        ${field("التاريخ", "date", item?.date || toISODate(new Date()), "date", true)}
        ${field("الوقت", "time", item?.time || "10:00", "time", true)}
        <label>المحكمة <select name="court" required>${optionSelectWithCurrent(state.settings.agendaCourts, selectedAgendaCourt)}</select></label>
        <label>الدائرة <select name="chamber" required>${optionSelectWithCurrent(state.settings.agendaChambers, selectedAgendaChamber)}</select></label>
        <label>نوع الجلسة <select name="sessionType" required>${optionSelectWithCurrent(state.settings.agendaSessionTypes, selectedAgendaSessionType)}</select></label>
        <label>الحالة <select name="status">${selectOptions([["scheduled", "محددة"], ["postponed", "مؤجلة"], ["done", "تمت"], ["cancelled", "ملغاة"]], item?.status || "scheduled")}</select></label>
        ${appointmentAssigneeField(selectedAgendaUserId, "الجلسة باسم")}
        ${textarea("قرار الجلسة", "decision", item?.decision, true)}
        ${textarea("ملاحظات", "notes", item?.notes, true)}
      `,
    },
    task: {
      title: id ? "تعديل مهمة" : "إضافة مهمة",
      body: `
        ${field("عنوان المهمة", "title", item?.title, "text", true)}
        <label>الأولوية <select name="priority">${selectOptions([["high", "عالية"], ["medium", "متوسطة"], ["low", "منخفضة"]], item?.priority || "medium")}</select></label>
        ${field("الموعد النهائي", "due", item?.due, "date")}
        <label>الحالة <select name="status">${selectOptions([["pending", "قيد الانتظار"], ["in-progress", "قيد التنفيذ"], ["completed", "مكتملة"]], item?.status || "pending")}</select></label>
        <label>المسؤول <select name="assignee">${assigneeOptions}</select></label>
        ${textarea("الوصف", "desc", item?.desc, true)}
      `,
    },
    document: {
      title: id ? "تعديل مستند" : "إضافة مستند",
      body: `
        ${field("اسم المستند", "name", item?.name, "text")}
        <label class="wide">رفع الملف <input name="file" type="file" accept="${DOCUMENT_ACCEPT}" ${id ? "" : "required"}></label>
        <div class="file-note wide">الصيغ المسموحة: Word و PDF و Excel و JPG و PNG. الحد الأقصى للملف 50 ميجا.</div>
        ${id && item?.fileStored ? `<div class="file-note wide">يوجد ملف محفوظ حاليًا. ارفع ملفًا جديدًا فقط إذا أردت استبداله.</div>` : ""}
        <label class="wide">مرتبط بقضية <select name="caseId"><option value="">بدون قضية</option>${caseSelectOptions(selectedDocumentCaseId)}</select></label>
      `,
    },
    payment: {
      title: id ? "تعديل عملية مالية" : "إضافة عملية مالية",
      body: `
        <label>النوع <select name="type">${selectOptions([["income", "إيراد"], ["expense", "مصروف"]], item?.type || "income")}</select></label>
        ${field("المبلغ", "amount", item?.amount, "number", true)}
        <label>العميل <select name="clientId" data-payment-client><option value="">بدون عميل / مصروف عام</option>${selectOptions(state.clients.map((client) => [client.id, client.name]), selectedPaymentClientId)}</select></label>
        <label>القضية <select name="caseId" data-payment-case><option value="">بدون قضية</option>${caseSelectOptions(selectedPaymentCaseId, selectedPaymentClientId)}</select></label>
        ${field("الجهة / المورد", "counterparty", item?.counterparty || (!selectedPaymentClientId ? item?.client : ""), "text")}
        ${field("الوصف", "desc", item?.desc, "text", true)}
        ${field("التاريخ", "date", item?.date || toISODate(new Date()), "date")}
        <label>الحالة <select name="status">${selectOptions([["completed", "مكتمل"], ["pending", "معلق"]], item?.status || "completed")}</select></label>
        <label>طريقة الدفع <select name="method">${selectOptions(["نقدي", "تحويل بنكي", "شيك", "بطاقة"], item?.method || "نقدي")}</select></label>
      `,
    },
    user: {
      title: id ? "تعديل مستخدم" : "إضافة مستخدم",
      body: `
        ${field("الاسم الكامل", "name", item?.name, "text", true)}
        ${field("البريد الإلكتروني", "email", item?.email, "email", true)}
        <label>الدور <select name="role">${selectOptions(["مدير النظام", "محامي أول", "محامي", "مساعد قانوني", "سكرتير", "محاسب"], item?.role || "محامي")}</select></label>
        <label>الحالة <select name="status">${selectOptions([["active", "نشط"], ["pending", "غير نشط"]], item?.status || "active")}</select></label>
        ${field(id ? "كلمة مرور جديدة" : "كلمة المرور", "password", "", "password", !id)}
        ${field(id ? "تأكيد كلمة المرور الجديدة" : "تأكيد كلمة المرور", "passwordConfirm", "", "password", !id)}
        ${permissionsField(item?.permissions || defaultPermissionsForRole(item?.role || "محامي"))}
      `,
    },
  };

  return configs[type];
}

function field(label, name, value = "", type = "text", required = false) {
  return `<label>${esc(label)} <input name="${escAttr(name)}" type="${escAttr(type)}" value="${escAttr(value ?? "")}" ${required ? "required" : ""}></label>`;
}

function textarea(label, name, value = "", wide = false) {
  return `<label class="${wide ? "wide" : ""}">${esc(label)} <textarea name="${escAttr(name)}" rows="4">${esc(value ?? "")}</textarea></label>`;
}

function permissionsField(selectedPermissions = []) {
  const selected = new Set(selectedPermissions);
  const groups = [...new Set(PERMISSIONS.map((permission) => permission.group))];
  return `
    <fieldset class="permission-box wide">
      <legend>صلاحيات المستخدم</legend>
      ${groups.map((group) => `
        <div class="permission-group">
          <strong>${esc(group)}</strong>
          <div class="permission-grid">
            ${PERMISSIONS.filter((permission) => permission.group === group).map((permission) => `
              <label class="permission-item">
                <input type="checkbox" name="permissions" value="${escAttr(permission.key)}" ${selected.has(permission.key) ? "checked" : ""}>
                <span>${esc(permission.label)}</span>
              </label>
            `).join("")}
          </div>
        </div>
      `).join("")}
    </fieldset>
  `;
}

function appointmentAssigneeField(selectedUserId, label = "الموعد باسم") {
  if (hasPermission("appointments.assignOthers")) {
    return `<label>${esc(label)} <select name="assignedUserId">${selectOptions(state.users.filter((user) => user.status === "active").map((user) => [user.id, user.name]), selectedUserId)}</select></label>`;
  }
  const currentUser = getCurrentUser();
  return `
    <label>${esc(label)}
      <input type="text" value="${escAttr(currentUser?.name || "")}" disabled>
      <input type="hidden" name="assignedUserId" value="${escAttr(currentUser?.id || "")}">
    </label>
  `;
}

function selectOptions(options, selected) {
  return options.map((option) => {
    const value = Array.isArray(option) ? option[0] : option;
    const label = Array.isArray(option) ? option[1] : option;
    return `<option value="${escAttr(value)}" ${String(value) === String(selected) ? "selected" : ""}>${esc(label)}</option>`;
  }).join("");
}

function optionSelectWithCurrent(options = [], selected = "") {
  const normalized = normalizeOptionList(options);
  const selectedValue = String(selected || "").trim();
  if (selectedValue && !normalized.includes(selectedValue)) {
    normalized.unshift(selectedValue);
  }
  return selectOptions(normalized, selectedValue);
}

function ensureSelectOption(select, value) {
  if (!value || [...select.options].some((option) => option.value === value)) return;
  select.insertAdjacentHTML("beforeend", `<option value="${escAttr(value)}">${esc(value)}</option>`);
}

async function saveEntityFromModal(event) {
  event.preventDefault();
  const { type, id } = modalContext;
  const form = event.currentTarget;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  data.permissions = formData.getAll("permissions");

  const processors = {
    case: saveCase,
    client: saveClient,
    contract: saveContract,
    appointment: saveAppointment,
    agenda: saveAgenda,
    task: saveTask,
    document: saveDocument,
    payment: savePayment,
    user: saveUser,
  };

  if (!processors[type]) return;
  let result;
  try {
    result = await processors[type](data, id);
  } catch {
    toast("تعذر حفظ البيانات. تأكد من المساحة المتاحة في المتصفح", "danger");
    return;
  }
  if (result === false) return;
  saveState();
  closeEntityModal();
  renderAll();
}

function saveCase(data, id) {
  const client = state.clients.find((item) => Number(item.id) === Number(data.clientId));
  const payload = {
    name: data.name.trim(),
    clientId: Number(data.clientId),
    clientName: client?.name || "",
    type: data.type,
    court: String(data.court || "").trim(),
    chamber: String(data.chamber || "").trim(),
    status: data.status,
    priority: data.priority,
    lawyer: data.lawyer,
    nextSession: data.nextSession,
    details: data.details.trim(),
  };

  if (id) {
    updateById(state.cases, id, payload);
    state.judicialAgenda.forEach((agendaItem) => {
      if (Number(agendaItem.caseId) === Number(id)) {
        agendaItem.caseNo = state.cases.find((caseItem) => Number(caseItem.id) === Number(id))?.caseNo || agendaItem.caseNo;
        agendaItem.caseName = payload.name;
        agendaItem.clientId = payload.clientId;
        agendaItem.clientName = payload.clientName;
        agendaItem.court = agendaItem.court || payload.court;
        agendaItem.chamber = agendaItem.chamber || payload.chamber;
      }
    });
    addActivity("success", "✓", "تم تحديث قضية", payload.name);
    toast("تم تحديث القضية", "success");
  } else {
    const newId = nextId(state.cases);
    state.cases.push({ id: newId, caseNo: `${new Date().getFullYear()}-${String(newId).padStart(3, "0")}`, ...payload });
    addActivity("info", "§", "تمت إضافة قضية", payload.name);
    toast("تمت إضافة القضية", "success");
  }
}

function saveClient(data, id) {
  const payload = {
    name: data.name.trim(),
    phone: data.phone.trim(),
    email: data.email.trim(),
    nationalId: data.nationalId.trim(),
    address: data.address.trim(),
    status: data.status,
    notes: data.notes.trim(),
  };

  if (id) {
    const oldClient = state.clients.find((item) => item.id === id);
    updateById(state.clients, id, payload);
    if (oldClient && oldClient.name !== payload.name) {
      state.cases.forEach((caseItem) => {
        if (Number(caseItem.clientId) === Number(id)) caseItem.clientName = payload.name;
      });
      state.payments.forEach((payment) => {
        if (Number(payment.clientId) === Number(id) || payment.client === oldClient.name) {
          payment.clientId = id;
          payment.client = payload.name;
        }
      });
      state.judicialAgenda.forEach((agendaItem) => {
        if (Number(agendaItem.clientId) === Number(id) || agendaItem.clientName === oldClient.name) {
          agendaItem.clientId = id;
          agendaItem.clientName = payload.name;
        }
      });
    }
    toast("تم تحديث العميل", "success");
  } else {
    state.clients.push({ id: nextId(state.clients), ...payload });
    addActivity("success", "◉", "تمت إضافة عميل", payload.name);
    toast("تمت إضافة العميل", "success");
  }
}

function saveContract(data, id) {
  const payload = {
    name: data.name.trim(),
    type: data.type,
    party1: data.party1.trim(),
    party2: data.party2.trim(),
    startDate: data.startDate,
    endDate: data.endDate,
    status: data.status,
    value: Number(data.value || 0),
    terms: data.terms.trim(),
  };

  if (id) {
    updateById(state.contracts, id, payload);
    toast("تم تحديث العقد", "success");
  } else {
    const newId = nextId(state.contracts);
    state.contracts.push({ id: newId, contractNo: `CTR-${String(newId).padStart(3, "0")}`, ...payload });
    addActivity("warning", "□", "تم إنشاء عقد", payload.name);
    toast("تم إنشاء العقد", "success");
  }
}

function saveAppointment(data, id) {
  const assignedUser = resolveAppointmentAssignee(data.assignedUserId);
  const payload = {
    title: data.title.trim(),
    date: data.date,
    time: data.time,
    type: data.type,
    location: data.location.trim(),
    notes: data.notes.trim(),
    assignedUserId: assignedUser?.id || "",
    assignedUserName: assignedUser?.name || "",
  };

  if (id) {
    updateById(state.appointments, id, payload);
    toast("تم تحديث الموعد", "success");
  } else {
    state.appointments.push({ id: nextId(state.appointments), ...payload });
    addActivity("warning", "◫", "تمت إضافة موعد", `${payload.title} - ${formatDate(payload.date)}`);
    toast("تمت إضافة الموعد", "success");
  }
}

function resolveAppointmentAssignee(requestedUserId) {
  const currentUser = getCurrentUser();
  const allowedUserId = hasPermission("appointments.assignOthers") ? requestedUserId : currentUser?.id;
  return state.users.find((user) => Number(user.id) === Number(allowedUserId)) || currentUser;
}

function saveAgenda(data, id) {
  const linkedCase = state.cases.find((caseItem) => Number(caseItem.id) === Number(data.caseId));
  if (!linkedCase) {
    toast("اختر قضية صحيحة للأجندة القضائية", "danger");
    return false;
  }
  const linkedClient = state.clients.find((client) => Number(client.id) === Number(linkedCase.clientId));
  const assignedUser = resolveAppointmentAssignee(data.assignedUserId);
  const payload = {
    caseId: linkedCase.id,
    caseNo: linkedCase.caseNo,
    caseName: linkedCase.name,
    clientId: linkedClient?.id || "",
    clientName: linkedClient?.name || linkedCase.clientName || "",
    date: data.date,
    time: data.time,
    court: String(data.court || "").trim() || linkedCase.court,
    chamber: String(data.chamber || "").trim(),
    sessionType: data.sessionType,
    status: data.status,
    assignedUserId: assignedUser?.id || "",
    assignedUserName: assignedUser?.name || "",
    decision: data.decision.trim(),
    notes: data.notes.trim(),
  };

  linkedCase.nextSession = payload.status === "cancelled" || payload.status === "done" ? linkedCase.nextSession : payload.date;

  if (id) {
    updateById(state.judicialAgenda, id, payload);
    toast("تم تحديث جلسة الأجندة القضائية", "success");
  } else {
    state.judicialAgenda.push({ id: nextId(state.judicialAgenda), ...payload });
    addActivity("warning", "§", "تمت إضافة جلسة قضائية", `#${payload.caseNo} - ${formatDate(payload.date)}`);
    toast("تمت إضافة الجلسة إلى الأجندة القضائية", "success");
  }
}

function saveTask(data, id) {
  const payload = {
    title: data.title.trim(),
    desc: data.desc.trim(),
    priority: data.priority,
    due: data.due,
    status: data.status,
    assignee: data.assignee,
  };

  if (id) {
    updateById(state.tasks, id, payload);
    toast("تم تحديث المهمة", "success");
  } else {
    state.tasks.push({ id: nextId(state.tasks), ...payload });
    toast("تمت إضافة المهمة", "success");
  }
}

async function saveDocument(data, id) {
  const file = getSubmittedFile(data.file);
  if (!id && !file) {
    toast("اختر ملفًا لرفعه", "danger");
    return false;
  }
  if (file) {
    const validation = validateDocumentFile(file);
    if (!validation.ok) {
      toast(validation.message, "danger");
      return false;
    }
  }

  const targetId = id || nextId(state.documents);
  let storedFile = null;
  if (file) {
    await putDocumentFile(targetId, file);
    storedFile = {
      name: data.name.trim() || file.name,
      type: documentTypeFromFile(file),
      size: formatFileSize(file.size),
      bytes: file.size,
      mimeType: file.type || "",
      fileStored: true,
    };
  }

  const current = id ? state.documents.find((item) => Number(item.id) === Number(id)) : null;
  const linkedCase = state.cases.find((caseItem) => Number(caseItem.id) === Number(data.caseId));
  const payload = {
    name: storedFile?.name || data.name.trim() || current?.name || "",
    type: storedFile?.type || current?.type || "ملف",
    size: storedFile?.size || current?.size || "-",
    bytes: storedFile?.bytes ?? current?.bytes ?? 0,
    mimeType: storedFile?.mimeType || current?.mimeType || "",
    fileStored: storedFile?.fileStored ?? current?.fileStored ?? false,
    caseId: linkedCase?.id || "",
    caseNo: linkedCase?.caseNo || "",
    caseName: linkedCase?.name || "",
    related: linkedCase ? documentCaseLabel(linkedCase) : "",
  };

  if (id) {
    updateById(state.documents, id, payload);
    toast("تم تحديث المستند", "success");
  } else {
    state.documents.push({
      id: targetId,
      date: toISODate(new Date()),
      ...payload,
    });
    addActivity("info", "▤", "تمت إضافة مستند", payload.name);
    toast("تم رفع المستند بنجاح", "success");
  }
}

function savePayment(data, id) {
  const linkedCase = state.cases.find((caseItem) => Number(caseItem.id) === Number(data.caseId));
  const linkedClient = state.clients.find((client) => Number(client.id) === Number(data.clientId))
    || (linkedCase ? state.clients.find((client) => Number(client.id) === Number(linkedCase.clientId)) : null);
  const counterparty = data.counterparty.trim();
  const payload = {
    clientId: linkedClient?.id || "",
    caseId: linkedCase?.id || "",
    client: linkedClient?.name || counterparty,
    caseNo: linkedCase?.caseNo || "",
    caseName: linkedCase?.name || "",
    counterparty,
    desc: data.desc.trim(),
    amount: Number(data.amount || 0),
    type: data.type,
    date: data.date || toISODate(new Date()),
    status: data.status,
    method: data.method,
  };

  if (id) {
    updateById(state.payments, id, payload);
    toast("تم تحديث العملية", "success");
  } else {
    const newId = nextId(state.payments);
    state.payments.push({
      id: newId,
      paymentNo: `PAY-${String(newId).padStart(3, "0")}`,
      ...payload,
    });
    addActivity(data.type === "income" ? "success" : "danger", "ج", "عملية مالية", data.desc);
    toast("تمت إضافة العملية", "success");
  }
}

function saveUser(data, id) {
  if (!canManageUsers()) {
    toast("هذه الصلاحية متاحة لمدير النظام فقط", "danger");
    return false;
  }
  const password = data.password || "";
  const passwordConfirm = data.passwordConfirm || "";
  if ((!id || password || passwordConfirm) && password !== passwordConfirm) {
    toast("كلمتا المرور غير متطابقتين", "danger");
    return false;
  }
  if (!id && password.length < 4) {
    toast("كلمة المرور يجب ألا تقل عن 4 أحرف", "danger");
    return false;
  }

  const payload = {
    name: data.name.trim(),
    email: data.email.trim(),
    role: data.role,
    status: data.status,
    permissions: normalizeSubmittedPermissions(data.permissions, data.role, id),
  };

  if (id) {
    if (password) {
      payload.password = password;
      payload.passwordResetRequired = false;
      payload.tempPassword = "";
      payload.lastPasswordReset = toISODate(new Date());
    }
    updateById(state.users, id, payload);
    toast("تم تحديث المستخدم", "success");
  } else {
    state.users.push({
      id: nextId(state.users),
      ...payload,
      password,
      passwordResetRequired: false,
      tempPassword: "",
      lastPasswordReset: "",
    });
    toast("تمت إضافة المستخدم", "success");
  }
  return true;
}

function normalizeSubmittedPermissions(permissions, role, id) {
  if (isAdminRole(role)) {
    return PERMISSIONS.map((permission) => permission.key);
  }
  const valid = new Set(PERMISSIONS.map((permission) => permission.key));
  const selected = (Array.isArray(permissions) ? permissions : [])
    .filter((permission) => valid.has(permission));
  if (Number(id) === Number(state.session?.userId) && !selected.includes("users.manage")) {
    selected.push("users.manage");
  }
  return selected;
}

function addQuickClientFromCaseModal() {
  const nameInput = $("#quickClientName");
  const phoneInput = $("#quickClientPhone");
  const emailInput = $("#quickClientEmail");
  const name = nameInput?.value.trim() || "";
  const phone = phoneInput?.value.trim() || "";

  if (!name || !phone) {
    toast("أدخل اسم العميل والهاتف أولاً", "warning");
    return;
  }

  const newClient = {
    id: nextId(state.clients),
    name,
    phone,
    email: emailInput?.value.trim() || "",
    nationalId: "",
    address: "",
    status: "active",
    notes: "تمت إضافته من شاشة القضية",
  };

  state.clients.push(newClient);
  addActivity("success", "◉", "تمت إضافة عميل", newClient.name);
  saveState();
  const clientSelect = $("#entityForm [name='clientId']");
  if (clientSelect) {
    clientSelect.innerHTML = `<option value="">اختر العميل</option>${selectOptions(state.clients.map((client) => [client.id, client.name]), newClient.id)}`;
    clientSelect.value = String(newClient.id);
  }
  $("#quickClientBox")?.setAttribute("hidden", "");
  renderClients();
  toast("تمت إضافة العميل واختياره للقضية", "success");
}

function addAgendaOption(event, settingKey, inputSelector, label) {
  event.preventDefault();
  if (!hasPermission("agenda.create")) {
    toast("لا تملك صلاحية تعديل إعدادات الأجندة", "danger");
    return;
  }
  const input = $(inputSelector);
  const value = input.value.trim();
  if (!value) {
    toast(`أدخل ${label} أولا`, "warning");
    return;
  }
  const current = normalizeOptionList(state.settings[settingKey]);
  if (current.includes(value)) {
    toast(`${label} موجود بالفعل`, "warning");
    return;
  }
  state.settings[settingKey] = [...current, value];
  input.value = "";
  saveState();
  renderAgendaSettings();
  renderJudicialAgenda();
  toast(`تمت إضافة ${label}`, "success");
}

function deleteAgendaOption(settingKey, value) {
  if (!hasPermission("agenda.create")) {
    toast("لا تملك صلاحية تعديل إعدادات الأجندة", "danger");
    return;
  }
  if (!["agendaSessionTypes", "agendaCourts", "agendaChambers"].includes(settingKey)) return;
  const label = {
    agendaSessionTypes: "نوع الجلسة",
    agendaCourts: "المحكمة",
    agendaChambers: "الدائرة",
  }[settingKey];
  if (!confirm(`هل تريد حذف ${label}: ${value}؟`)) return;
  const current = normalizeOptionList(state.settings[settingKey]);
  if (current.length <= 1) {
    toast(`يجب ترك اختيار واحد على الأقل في ${label}`, "warning");
    return;
  }
  state.settings[settingKey] = current.filter((item) => item !== value);
  saveState();
  renderAgendaSettings();
  toast(`تم حذف ${label}`, "warning");
}

function resetUserPassword(id) {
  const user = state.users.find((item) => Number(item.id) === Number(id));
  if (!user) return;
  if (!confirm(`هل تريد إعادة تعيين كلمة مرور المستخدم ${user.name}؟`)) return;

  const tempPassword = generateTempPassword();
  user.password = tempPassword;
  user.tempPassword = tempPassword;
  user.passwordResetRequired = true;
  user.lastPasswordReset = toISODate(new Date());
  saveState();
  renderUsers();

  $("#detailsTitle").textContent = "إعادة تعيين كلمة المرور";
  $("#detailsBody").innerHTML = `
    <div class="details-grid">
      <div><small>المستخدم</small><strong>${esc(user.name)}</strong></div>
      <div><small>كلمة المرور المؤقتة</small><strong>${esc(tempPassword)}</strong></div>
      <div><small>الحالة</small><strong>يجب تغيير كلمة المرور عند أول دخول</strong></div>
      <div><small>التاريخ</small><strong>${formatDate(user.lastPasswordReset)}</strong></div>
    </div>
  `;
  showDialog($("#detailsModal"));
  toast("تم إنشاء كلمة مرور مؤقتة", "success");
}

function logout() {
  if (!confirm("هل تريد تسجيل الخروج من النظام؟")) return;
  state.session = {
    ...(state.session || {}),
    loggedIn: false,
    loggedOutAt: new Date().toISOString(),
    authVersion: AUTH_VERSION,
  };
  saveState();
  applySessionState();
  toast("تم تسجيل الخروج", "info");
}

function applySessionState() {
  const loggedIn = state?.session?.loggedIn === true && Boolean(getCurrentUser());
  document.body.classList.toggle("logged-out", !loggedIn);
  $("#loginScreen").hidden = loggedIn;
  updateCurrentUserCard();
  updatePermissionVisibility();
  if (!loggedIn) {
    $("#notificationDrawer")?.classList.remove("open");
    closeSearchPanel();
    closeSidebar();
    $("#loginEmail").focus();
  }
}

function getCurrentUser() {
  return state.users.find((user) => Number(user.id) === Number(state.session?.userId));
}

function updateCurrentUserCard() {
  const user = getCurrentUser() || state.users[0];
  if (!user) return;
  $("#currentUserAvatar").textContent = initials(user.name) || "م";
  $("#currentUserName").textContent = user.name;
  $("#currentUserRole").textContent = user.role;
}

function canManageUsers() {
  return hasPermission("users.manage");
}

function isAdminRole(role) {
  return role === "مدير النظام";
}

function hasPermission(permission) {
  const user = getCurrentUser();
  if (!user) return false;
  if (isAdminRole(user.role)) return true;
  return Array.isArray(user.permissions) && user.permissions.includes(permission);
}

function canViewPage(page) {
  const permission = PAGE_PERMISSIONS[page];
  return !permission || hasPermission(permission);
}

function canUseAction(type) {
  const permission = ACTION_PERMISSIONS[type];
  return !permission || hasPermission(permission);
}

function permissionLabel(permissionKey) {
  return PERMISSIONS.find((permission) => permission.key === permissionKey)?.label || permissionKey;
}

function permissionSummary(user) {
  if (isAdminRole(user.role)) return "كل الصلاحيات";
  const count = Array.isArray(user.permissions) ? user.permissions.length : 0;
  return count ? `${count} صلاحية مفعلة` : "بدون صلاحيات إضافية";
}

function updatePermissionVisibility() {
  const canManage = hasPermission("users.manage");
  $$("[data-admin-only]").forEach((node) => {
    node.hidden = !canManage;
  });
  $$("[data-permission]").forEach((node) => {
    node.hidden = !hasPermission(node.dataset.permission);
  });
  $$("[data-page]").forEach((node) => {
    node.hidden = !canViewPage(node.dataset.page);
  });
  $$("[data-page-shortcut]").forEach((node) => {
    node.hidden = !canViewPage(node.dataset.pageShortcut);
  });
  $$("[data-action]").forEach((node) => {
    const type = node.dataset.action.replace("new-", "");
    node.hidden = !canUseAction(type);
  });
  if (!hasPermission("users.manage") && $("#settings-users").classList.contains("active")) {
    switchSettingsTab("office");
  }
  if (!hasPermission("agenda.create") && $("#settings-agenda-options").classList.contains("active")) {
    switchSettingsTab("office");
  }
  if (!hasPermission("data.manage") && $("#settings-data").classList.contains("active")) {
    switchSettingsTab("office");
  }
  if (!canViewPage(currentPage)) {
    navigate("dashboard");
  }
}

function handleOperation(dataset) {
  const id = Number(dataset.id);
  const entity = dataset.entity;

  if (dataset.op === "show-quick-client") {
    $("#quickClientBox")?.removeAttribute("hidden");
    $("#quickClientName")?.focus();
    return;
  }

  if (dataset.op === "save-quick-client") {
    addQuickClientFromCaseModal();
    return;
  }

  if (dataset.op === "reset-password") {
    if (!canManageUsers()) {
      toast("هذه الصلاحية متاحة لمدير النظام فقط", "danger");
      return;
    }
    resetUserPassword(id);
    return;
  }

  if (dataset.op === "delete-agenda-option") {
    deleteAgendaOption(dataset.setting, dataset.value);
    return;
  }

  if (dataset.op === "download-document") {
    downloadDocumentFile(id);
    return;
  }

  if (dataset.op === "view") {
    showDetails(entity, id);
    return;
  }

  if (dataset.op === "edit") {
    if (!canUseAction(entity)) {
      toast("لا تملك صلاحية تعديل هذا السجل", "danger");
      return;
    }
    openEntityModal(entity, id);
    return;
  }

  if (dataset.op === "delete") {
    deleteEntity(entity, id);
    return;
  }

  if (dataset.op === "task-status") {
    const task = state.tasks.find((item) => item.id === id);
    if (task) {
      task.status = dataset.status;
      saveState();
      renderAll();
      toast("تم تحديث حالة المهمة", "success");
    }
    return;
  }

  if (dataset.op === "calendar-day") {
    showAppointmentsForDate(dataset.date);
  }
}

function deleteEntity(entity, id) {
  if (!canUseAction(entity)) {
    toast("لا تملك صلاحية حذف هذا السجل", "danger");
    return;
  }
  const map = {
    case: "cases",
    client: "clients",
    contract: "contracts",
    appointment: "appointments",
    agenda: "judicialAgenda",
    task: "tasks",
    document: "documents",
    payment: "payments",
    user: "users",
  };

  const collectionName = map[entity];
  if (!collectionName) return;
  if (!confirm("هل تريد حذف هذا السجل؟")) return;

  state[collectionName] = state[collectionName].filter((item) => item.id !== id);
  if (entity === "document") {
    deleteDocumentFile(id);
  }
  saveState();
  renderAll();
  toast("تم حذف السجل", "warning");
}

function findEntity(entity, id) {
  const map = {
    case: state.cases,
    client: state.clients,
    contract: state.contracts,
    appointment: state.appointments,
    agenda: state.judicialAgenda,
    task: state.tasks,
    document: state.documents,
    payment: state.payments,
    user: state.users,
  };
  return map[entity]?.find((item) => Number(item.id) === Number(id));
}

function showDetails(entity, id) {
  const item = findEntity(entity, id);
  if (!item) return;

  const titleMap = {
    case: "تفاصيل القضية",
    client: "تفاصيل العميل",
    contract: "تفاصيل العقد",
  };

  const keys = {
    case: [
      ["رقم القضية", item.caseNo],
      ["اسم القضية", item.name],
      ["العميل", item.clientName],
      ["النوع", item.type],
      ["المحكمة", item.court],
      ["الدائرة", item.chamber || "-"],
      ["الحالة", labels.caseStatus[item.status]],
      ["الأولوية", labels.priority[item.priority]],
      ["المحامي", item.lawyer],
      ["الجلسة القادمة", item.nextSession ? formatDate(item.nextSession) : "-"],
      ["إيرادات القضية", hasPermission("finance.view") ? formatCurrency(casePaymentTotal(item.id, "income")) : "-"],
      ["مصروفات القضية", hasPermission("finance.view") ? formatCurrency(casePaymentTotal(item.id, "expense")) : "-"],
      ["التفاصيل", item.details || "-"],
    ],
    client: [
      ["الاسم", item.name],
      ["الهاتف", item.phone],
      ["البريد", item.email || "-"],
      ["الرقم القومي", item.nationalId || "-"],
      ["العنوان", item.address || "-"],
      ["الحالة", item.status === "active" ? "نشط" : "معلق"],
      ["إيرادات العميل", hasPermission("finance.view") ? formatCurrency(clientPaymentTotal(item.id, "income")) : "-"],
      ["مصروفات العميل", hasPermission("finance.view") ? formatCurrency(clientPaymentTotal(item.id, "expense")) : "-"],
      ["ملاحظات", item.notes || "-"],
    ],
    contract: [
      ["رقم العقد", item.contractNo],
      ["اسم العقد", item.name],
      ["النوع", item.type],
      ["الطرف الأول", item.party1],
      ["الطرف الثاني", item.party2],
      ["البداية", formatDate(item.startDate)],
      ["النهاية", item.endDate ? formatDate(item.endDate) : "-"],
      ["القيمة", item.value ? formatCurrency(item.value) : "-"],
      ["الحالة", labels.contractStatus[item.status]],
      ["البنود", item.terms || "-"],
    ],
  }[entity];

  $("#detailsTitle").textContent = titleMap[entity] || "التفاصيل";
  $("#detailsBody").innerHTML = `<div class="details-grid">${keys.map(([label, value]) => `
    <div><small>${esc(label)}</small><strong>${esc(value)}</strong></div>
  `).join("")}</div>`;
  showDialog($("#detailsModal"));
}

function showAppointmentsForDate(date) {
  const appointments = state.appointments
    .filter((item) => item.date === date)
    .sort((a, b) => a.time.localeCompare(b.time));

  if (!appointments.length) {
    toast("لا توجد مواعيد في هذا اليوم", "info");
    return;
  }

  $("#detailsTitle").textContent = `مواعيد ${formatDate(date)}`;
  $("#detailsBody").innerHTML = appointments.map((item) => `
    <div class="activity-item">
      <span class="activity-icon warning">◫</span>
      <div class="activity-main">
        <strong>${esc(item.title)}</strong>
        <small>${esc(item.time)} - ${esc(item.location || "")} ${item.assignedUserName ? `- ${esc(item.assignedUserName)}` : ""}</small>
      </div>
      <span class="badge">${esc(item.type)}</span>
    </div>
  `).join("");
  showDialog($("#detailsModal"));
}

function documentActions(item) {
  const canModify = canUseAction("document");
  return `
    <span class="actions">
      <button class="table-action wide-action" type="button" data-op="download-document" data-id="${item.id}" aria-label="تنزيل المستند" ${item.fileStored ? "" : "disabled"}>تنزيل</button>
      ${canModify ? `<button class="table-action" type="button" data-op="edit" data-entity="document" data-id="${item.id}" aria-label="تعديل">✎</button>` : ""}
      ${canModify ? `<button class="table-action danger" type="button" data-op="delete" data-entity="document" data-id="${item.id}" aria-label="حذف">×</button>` : ""}
    </span>
  `;
}

function rowActions(entity, id, canView) {
  const canModify = canUseAction(entity);
  return `
    <span class="actions">
      ${canView ? `<button class="table-action" type="button" data-op="view" data-entity="${entity}" data-id="${id}" aria-label="عرض">◦</button>` : ""}
      ${canModify ? `<button class="table-action" type="button" data-op="edit" data-entity="${entity}" data-id="${id}" aria-label="تعديل">✎</button>` : ""}
      ${canModify ? `<button class="table-action danger" type="button" data-op="delete" data-entity="${entity}" data-id="${id}" aria-label="حذف">×</button>` : ""}
    </span>
  `;
}

function caseSelectOptions(selectedCaseId = "", clientId = "") {
  return state.cases
    .filter((caseItem) => !clientId || Number(caseItem.clientId) === Number(clientId))
    .map((caseItem) => {
      const label = `#${caseItem.caseNo} - ${caseItem.name}`;
      return `<option value="${escAttr(caseItem.id)}" ${Number(caseItem.id) === Number(selectedCaseId) ? "selected" : ""}>${esc(label)}</option>`;
    })
    .join("");
}

function agendaCaseOptions(selectedCaseId = "") {
  return state.cases
    .filter((caseItem) => caseItem.status !== "closed")
    .map((caseItem) => {
      const label = `#${caseItem.caseNo} - ${caseItem.name} - ${caseItem.clientName}`;
      return `<option value="${escAttr(caseItem.id)}" ${Number(caseItem.id) === Number(selectedCaseId) ? "selected" : ""}>${esc(label)}</option>`;
    })
    .join("");
}

function findClientIdByName(name) {
  if (!name) return "";
  return state.clients.find((client) => client.name === name)?.id || "";
}

function findCaseIdByPayment(payment) {
  if (!payment) return "";
  return state.cases.find((caseItem) => {
    return Number(caseItem.id) === Number(payment.caseId) || (payment.caseNo && caseItem.caseNo === payment.caseNo);
  })?.id || "";
}

function paymentBelongsToClient(payment, client) {
  return Number(payment.clientId) === Number(client.id) || (!payment.clientId && payment.client === client.name);
}

function paymentBelongsToCase(payment, caseItem) {
  return Number(payment.caseId) === Number(caseItem.id) || (!payment.caseId && payment.caseNo && payment.caseNo === caseItem.caseNo);
}

function paymentClientName(payment) {
  const client = state.clients.find((item) => Number(item.id) === Number(payment.clientId));
  return client?.name || payment.client || payment.counterparty || "-";
}

function paymentCaseLabel(payment) {
  const caseItem = state.cases.find((item) => Number(item.id) === Number(payment.caseId));
  if (caseItem) return `#${caseItem.caseNo} - ${caseItem.name}`;
  if (payment.caseNo || payment.caseName) return `#${payment.caseNo || ""} ${payment.caseName || ""}`.trim();
  return "-";
}

function documentCaseLabel(caseItem) {
  return `#${caseItem.caseNo} - ${caseItem.name}`;
}

function documentRelatedLabel(documentItem) {
  const caseItem = state.cases.find((item) => Number(item.id) === Number(documentItem.caseId));
  if (caseItem) return documentCaseLabel(caseItem);
  if (documentItem.caseNo || documentItem.caseName) return `#${documentItem.caseNo || ""} ${documentItem.caseName || ""}`.trim();
  return documentItem.related || "-";
}

function findCaseIdByDocument(documentItem) {
  if (!documentItem) return "";
  return state.cases.find((caseItem) => {
    const related = String(documentItem.related || "");
    return Number(caseItem.id) === Number(documentItem.caseId)
      || (documentItem.caseNo && caseItem.caseNo === documentItem.caseNo)
      || (related && related.includes(caseItem.caseNo))
      || (related && related.includes(caseItem.caseNo.split("-").at(-1)));
  })?.id || "";
}

function clientPaymentTotal(clientId, type) {
  const client = state.clients.find((item) => Number(item.id) === Number(clientId));
  return sum(state.payments.filter((payment) => client && paymentBelongsToClient(payment, client) && payment.type === type), "amount");
}

function casePaymentTotal(caseId, type) {
  const caseItem = state.cases.find((item) => Number(item.id) === Number(caseId));
  return sum(state.payments.filter((payment) => caseItem && paymentBelongsToCase(payment, caseItem) && payment.type === type), "amount");
}

function getSubmittedFile(file) {
  return file && file.name && typeof file.size === "number" ? file : null;
}

function validateDocumentFile(file) {
  const extension = fileExtension(file.name);
  if (!DOCUMENT_EXTENSIONS[extension]) {
    return { ok: false, message: "صيغة الملف غير مسموحة. المسموح Word و PDF و Excel و JPG و PNG" };
  }
  if (file.size > DOCUMENT_MAX_BYTES) {
    return { ok: false, message: "حجم الملف أكبر من 50 ميجا" };
  }
  return { ok: true };
}

function fileExtension(filename) {
  return String(filename || "").split(".").pop().toLowerCase();
}

function documentTypeFromFile(file) {
  return DOCUMENT_EXTENSIONS[fileExtension(file.name)] || "ملف";
}

function documentSizeMb(documentItem) {
  return Number(documentItem.bytes || 0) ? Number(documentItem.bytes) / (1024 * 1024) : parseSize(documentItem.size);
}

function formatFileSize(bytes) {
  const value = Number(bytes || 0);
  if (value >= 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(value >= 10 * 1024 * 1024 ? 0 : 1)} MB`;
  if (value >= 1024) return `${Math.round(value / 1024)} KB`;
  return `${value} B`;
}

function openDocumentDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB is not available"));
      return;
    }
    const request = indexedDB.open(DOCUMENT_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DOCUMENT_DB_STORE)) {
        db.createObjectStore(DOCUMENT_DB_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function putDocumentFile(id, file) {
  const db = await openDocumentDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(DOCUMENT_DB_STORE, "readwrite");
    transaction.objectStore(DOCUMENT_DB_STORE).put({
      id: Number(id),
      blob: file,
      name: file.name,
      mimeType: file.type || "",
      bytes: file.size,
      updatedAt: new Date().toISOString(),
    });
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getDocumentFile(id) {
  const db = await openDocumentDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(DOCUMENT_DB_STORE, "readonly");
    const request = transaction.objectStore(DOCUMENT_DB_STORE).get(Number(id));
    request.onsuccess = () => {
      db.close();
      resolve(request.result || null);
    };
    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
}

async function deleteDocumentFile(id) {
  try {
    const db = await openDocumentDb();
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(DOCUMENT_DB_STORE, "readwrite");
      transaction.objectStore(DOCUMENT_DB_STORE).delete(Number(id));
      transaction.oncomplete = () => {
        db.close();
        resolve();
      };
      transaction.onerror = () => {
        db.close();
        reject(transaction.error);
      };
    });
  } catch {
    // The metadata deletion should still succeed even if the binary store is unavailable.
  }
}

async function downloadDocumentFile(id) {
  const documentItem = state.documents.find((item) => Number(item.id) === Number(id));
  if (!documentItem?.fileStored) {
    toast("لا يوجد ملف محفوظ لهذا المستند", "warning");
    return;
  }
  try {
    const stored = await getDocumentFile(id);
    if (!stored?.blob) {
      toast("لم يتم العثور على الملف داخل تخزين المتصفح", "danger");
      return;
    }
    downloadBlob(stored.blob, stored.name || documentItem.name);
    toast("تم تجهيز الملف للتنزيل", "success");
  } catch {
    toast("تعذر تنزيل الملف", "danger");
  }
}

function handleGlobalSearch(event) {
  const query = event.target.value.trim().toLowerCase();
  if (query.length < 2) {
    closeSearchPanel();
    return;
  }

  const results = [
    ...state.cases
      .filter((item) => `${item.caseNo} ${item.name} ${item.clientName} ${item.court} ${item.chamber || ""}`.toLowerCase().includes(query))
      .map((item) => ({ page: "cases", icon: "§", title: `قضية #${item.caseNo}`, sub: item.name })),
    ...state.clients
      .filter((item) => `${item.name} ${item.phone} ${item.email || ""}`.toLowerCase().includes(query))
      .map((item) => ({ page: "clients", icon: "◉", title: "عميل", sub: item.name })),
    ...state.contracts
      .filter((item) => `${item.contractNo} ${item.name} ${item.party1}`.toLowerCase().includes(query))
      .map((item) => ({ page: "contracts", icon: "□", title: `عقد #${item.contractNo}`, sub: item.name })),
    ...state.judicialAgenda
      .filter((item) => `${item.caseNo} ${item.caseName} ${item.clientName} ${item.court}`.toLowerCase().includes(query))
      .map((item) => ({ page: "agenda", icon: "§", title: `جلسة #${item.caseNo}`, sub: `${item.caseName} - ${formatDate(item.date)}` })),
  ].slice(0, 8);

  $("#searchPanel").innerHTML = results.map((item) => `
    <button class="search-result" type="button" data-search-page="${escAttr(item.page)}">
      <span>${esc(item.icon)}</span>
      <strong>${esc(item.title)}</strong>
      <small>${esc(item.sub)}</small>
    </button>
  `).join("") || `<div class="empty">لا توجد نتائج</div>`;
  $("#searchPanel").classList.add("open");
}

function closeSearchPanel() {
  $("#searchPanel").classList.remove("open");
}

function changeMonth(delta) {
  calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + delta, 1);
  renderCalendar();
}

function switchSettingsTab(tab) {
  $$(".tab-button").forEach((button) => button.classList.toggle("active", button.dataset.settingsTab === tab));
  $$(".settings-tab").forEach((section) => section.classList.toggle("active", section.id === `settings-${tab}`));
}

function fillOfficeSettings() {
  $("#officeName").value = state.settings.officeName || "";
  $("#officeEmail").value = state.settings.officeEmail || "";
  $("#officePhone").value = state.settings.officePhone || "";
  $("#officeAddress").value = state.settings.officeAddress || "";
  $("#officeLogo").value = "";
  pendingOfficeLogo = null;
  updateLogoPreview(state.settings.officeLogo || "");
  updateBranding();
  renderAgendaSettings();
}

function saveOfficeSettings(event) {
  event.preventDefault();
  state.settings = {
    ...state.settings,
    officeName: $("#officeName").value.trim(),
    officeEmail: $("#officeEmail").value.trim(),
    officePhone: $("#officePhone").value.trim(),
    officeAddress: $("#officeAddress").value.trim(),
    officeLogo: pendingOfficeLogo === null ? state.settings.officeLogo || "" : pendingOfficeLogo,
  };
  pendingOfficeLogo = null;
  $("#officeLogo").value = "";
  saveState();
  updateBranding();
  updateLogoPreview(state.settings.officeLogo || "");
  toast("تم حفظ إعدادات المكتب", "success");
}

function handleOfficeLogoChange(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    toast("اختر ملف صورة صالح للوجو", "danger");
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    pendingOfficeLogo = String(reader.result || "");
    updateLogoPreview(pendingOfficeLogo);
  });
  reader.readAsDataURL(file);
}

function clearOfficeLogo() {
  pendingOfficeLogo = "";
  $("#officeLogo").value = "";
  updateLogoPreview("");
}

function updateLogoPreview(logo) {
  const preview = $("#officeLogoPreview");
  if (!preview) return;
  preview.innerHTML = logo
    ? `<img src="${escAttr(logo)}" alt="لوجو المؤسسة">`
    : "<span>⚖</span>";
}

function updateBranding() {
  const officeName = state.settings.officeName || "LegalHub";
  const logo = state.settings.officeLogo || "";
  $("#loginBrandName").textContent = officeName;
  $("#sidebarBrandName").textContent = officeName;
  $("#sidebarBrandSubtitle").textContent = state.settings.officeEmail || "إدارة المكاتب القانونية";
  [$("#loginBrandMark"), $("#sidebarBrandMark")].forEach((mark) => {
    if (!mark) return;
    mark.innerHTML = logo ? `<img src="${escAttr(logo)}" alt="">` : "⚖";
  });
  document.title = `${officeName} | نظام إدارة المكاتب القانونية`;
}

function login(event) {
  event.preventDefault();
  const email = $("#loginEmail").value.trim().toLowerCase();
  const password = $("#loginPassword").value;
  const user = state.users.find((item) => item.email.toLowerCase() === email && item.status === "active");

  if (!user || user.password !== password) {
    toast("بيانات الدخول غير صحيحة أو المستخدم غير نشط", "danger");
    return;
  }

  state.session = {
    loggedIn: true,
    userId: user.id,
    loggedOutAt: "",
    authVersion: AUTH_VERSION,
  };
  saveState();
  $("#loginPassword").value = "";
  applySessionState();
  renderAll();
  toast(user.passwordResetRequired ? "تم الدخول. يرجى تغيير كلمة المرور من الإعدادات" : "تم تسجيل الدخول", user.passwordResetRequired ? "warning" : "success");
}

function exportData() {
  if (!hasPermission("data.manage")) {
    toast("لا تملك صلاحية تصدير البيانات", "danger");
    return;
  }
  const file = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  downloadBlob(file, `legalhub-data-${toISODate(new Date())}.json`);
  toast("تم تجهيز ملف البيانات", "success");
}

function importData(event) {
  if (!hasPermission("data.manage")) {
    toast("لا تملك صلاحية استيراد البيانات", "danger");
    event.target.value = "";
    return;
  }
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = normalizeState(JSON.parse(String(reader.result)));
      saveState();
      fillOfficeSettings();
      renderAll();
      toast("تم استيراد البيانات", "success");
    } catch {
      toast("ملف البيانات غير صالح", "danger");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function resetDemoData() {
  if (!hasPermission("data.manage")) {
    toast("لا تملك صلاحية استعادة البيانات", "danger");
    return;
  }
  if (!confirm("سيتم استبدال البيانات الحالية ببيانات تجريبية. هل تريد المتابعة؟")) return;
  state = createSeedState();
  saveState();
  fillOfficeSettings();
  renderAll();
  toast("تمت استعادة البيانات التجريبية", "warning");
}

function exportReportSummary() {
  const income = sum(state.payments.filter((item) => item.type === "income"), "amount");
  const expenses = sum(state.payments.filter((item) => item.type === "expense"), "amount");
  const lines = [
    "ملخص LegalHub Pro",
    `تاريخ التقرير: ${formatDate(toISODate(new Date()))}`,
    `إجمالي القضايا: ${state.cases.length}`,
    `إجمالي العملاء: ${state.clients.length}`,
    `إجمالي العقود: ${state.contracts.length}`,
  ];
  if (hasPermission("finance.view")) {
    lines.push(
      `الإيرادات: ${formatCurrency(income)}`,
      `المصروفات: ${formatCurrency(expenses)}`,
      `صافي الربح: ${formatCurrency(income - expenses)}`,
    );
  }
  downloadBlob(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }), `legalhub-report-${toISODate(new Date())}.txt`);
  toast("تم تصدير الملخص", "success");
}

function seedChat() {
  $("#chatMessages").innerHTML = `
    <div class="message bot">مرحباً، أستطيع مساعدتك في صياغة مسودة تقرير، مراجعة عقد، أو ترتيب نقاط مذكرة دفاع.</div>
  `;
}

function startAssistantPrompt(type) {
  navigate("assistant");
  const prompts = {
    report: "اكتب تقريراً موجزاً عن القضايا النشطة.",
    contract: "حلل بنود عقد جديد وحدد نقاط المخاطر.",
    memo: "اقترح هيكل مذكرة دفاع لقضية تجارية.",
  };
  $("#chatInput").value = prompts[type] || "";
  $("#chatInput").focus();
}

function sendChatMessage(event) {
  event.preventDefault();
  const input = $("#chatInput");
  const message = input.value.trim();
  if (!message) return;

  appendMessage(message, "user");
  input.value = "";

  const answer = buildAssistantReply(message);
  window.setTimeout(() => appendMessage(answer, "bot"), 250);
}

function appendMessage(text, role) {
  const node = document.createElement("div");
  node.className = `message ${role}`;
  node.textContent = text;
  $("#chatMessages").appendChild(node);
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
}

function buildAssistantReply(message) {
  const activeCases = state.cases.filter((item) => item.status === "active" || item.status === "urgent");
  if (message.includes("تقرير")) {
    return `يوجد ${activeCases.length} ملف نشط. الأولوية الحالية للقضايا العاجلة وعددها ${state.cases.filter((item) => item.status === "urgent").length}. أقترح بدء التقرير بملخص تنفيذي ثم جدول القضايا ثم المخاطر القادمة.`;
  }
  if (message.includes("عقد")) {
    return "نقاط المراجعة الأساسية: تعريف الالتزامات بدقة، آلية السداد، شرط الإنهاء، التعويضات، فض النزاعات، وسرية المعلومات. هذه مسودة إرشادية وتحتاج مراجعة قانونية بشرية قبل الاعتماد.";
  }
  if (message.includes("مذكرة") || message.includes("دفاع")) {
    return "هيكل مقترح: الوقائع، الطلبات، الدفوع الشكلية، الدفوع الموضوعية، المستندات المؤيدة، ثم الطلبات الختامية. اربط كل دفع بمستند أو واقعة محددة.";
  }
  return "تم استلام سؤالك. أستطيع ربط الإجابة ببيانات القضايا والعملاء الموجودة داخل التطبيق، لكن النسخة الحالية تعمل كمساعد محلي تجريبي.";
}

function addActivity(tone, icon, title, desc) {
  state.activities.unshift({
    id: nextId(state.activities),
    tone,
    icon,
    title,
    desc,
    time: "الآن",
  });
  state.activities = state.activities.slice(0, 20);
}

function updateById(collection, id, payload) {
  const index = collection.findIndex((item) => Number(item.id) === Number(id));
  if (index >= 0) collection[index] = { ...collection[index], ...payload };
}

function generateTempPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let value = "LH-";
  for (let index = 0; index < 10; index += 1) {
    value += chars[Math.floor(Math.random() * chars.length)];
  }
  return value;
}

function nextId(collection) {
  return collection.length ? Math.max(...collection.map((item) => Number(item.id) || 0)) + 1 : 1;
}

function sum(items, key) {
  return items.reduce((total, item) => total + Number(item[key] || 0), 0);
}

function parseSize(size) {
  const match = String(size || "").match(/([\d.]+)/);
  if (!match) return 0;
  const value = Number(match[1]);
  return String(size).toLowerCase().includes("kb") ? value / 1024 : value;
}

function maxDate(values) {
  return values.filter(Boolean).sort().at(-1) || "";
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function toISODate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDate(date) {
  if (!date) return "-";
  const parsed = new Date(`${date}T00:00:00`);
  return new Intl.DateTimeFormat("ar-EG", { year: "numeric", month: "short", day: "numeric" }).format(parsed);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("ar-EG").format(Number(value || 0));
}

function getLastMonths(count) {
  const today = new Date();
  const months = [];
  for (let index = count - 1; index >= 0; index -= 1) {
    months.push(new Date(today.getFullYear(), today.getMonth() - index, 1));
  }
  return months;
}

function initials(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("");
}

function avatarColor(index) {
  const colors = ["#256fa8", "#20845a", "#ad6b10", "#6f56a8", "#bd9651", "#c73d37"];
  return colors[index % colors.length];
}

function tableEmpty(colspan, message) {
  return `<tr><td colspan="${colspan}"><div class="empty">${esc(message)}</div></td></tr>`;
}

function empty(message) {
  return `<div class="empty">${esc(message)}</div>`;
}

function toast(message, type = "info") {
  const node = document.createElement("div");
  node.className = `toast ${type}`;
  node.textContent = message;
  $("#toastRegion").appendChild(node);
  window.setTimeout(() => node.remove(), 3200);
}

function showDialog(dialog) {
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escAttr(value) {
  return esc(value);
}
