/* ==========================================================================
   SRC/JS/FUNCTIONS.JS — ARCHITECTURE LAYER 4: FUNCTIONS
   Core clinical operations, DOM rendering, filtering, modal & toast handlers.
   ========================================================================== */

/**
 * Escapes HTML special characters to safely render user-entered text.
 */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Logs an operational event into the activityLog array (newest first).
 */
function logClinicalEvent(type, message) {
  const timestamp = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  activityLog.unshift({ type, message, timestamp });
  if (activityLog.length > 20) {
    activityLog.pop();
  }
}

/**
 * Displays a non-blocking toast notification.
 */
function showToast(message, variant = "info") {
  if (typeof document === "undefined") return;
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${variant}`;
  toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 3600);
}

/**
 * Opens and closes modal dialogs cleanly.
 */
function openModal(modalId) {
  if (typeof document === "undefined") return;
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }
}

function closeModal(modalId) {
  if (typeof document === "undefined") return;
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
}

/**
 * FUNCTION 1: showHospitalInfo()
 * Displays institutional overview modal combining Variables, Objects, and Singleton.
 */
function showHospitalInfo() {
  const config = HospitalConfig.getInstance();
  const singletonValid = HospitalConfig.verifyIntegrity();
  const activeCount = patientList.filter((p) => p.status !== "Discharged").length;

  const body = document.getElementById("hospital-info-body");
  if (body) {
    body.innerHTML = `
      <div class="info-kv-grid">
        <div class="info-kv-item">
          <span>Hospital Name (Variable)</span>
          <strong>${escapeHtml(hospitalName)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Bed Capacity (Variable)</span>
          <strong>${availableBeds} / ${totalBeds} Available</strong>
        </div>
        <div class="info-kv-item">
          <span>Accreditation (Singleton)</span>
          <strong>${escapeHtml(config.accreditation)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Operating Hours (Singleton)</span>
          <strong>${escapeHtml(config.operatingHours)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Emergency Hotline</span>
          <strong>${escapeHtml(config.emergencyHotline)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Active Inpatients (Array)</span>
          <strong>${activeCount} Patients Admitted</strong>
        </div>
        <div class="info-kv-item">
          <span>Attending Chief (Object)</span>
          <strong>${escapeHtml(doctor.name)} (Rm ${doctor.roomNumber})</strong>
        </div>
        <div class="info-kv-item">
          <span>Singleton Identity Check</span>
          <strong>${singletonValid ? "✅ Verified Single Instance" : "⚠️ Mismatch"}</strong>
        </div>
      </div>
      <div class="factory-preview-box" style="margin-top: 14px;">
        <strong>📍 Address:</strong> ${escapeHtml(config.location)}<br>
        <strong>🩺 Triage Standard:</strong> ${escapeHtml(config.triageProtocol)} &bull; ${escapeHtml(facilityTelemetry.getReadinessBadge())}
      </div>
    `;
  }

  logClinicalEvent("singleton", "Inspected HospitalConfig Singleton & facility overview.");
  renderActivityFeed();
  openModal("hospital-info-modal");
}

/**
 * FUNCTION 2: addPatient()
 * Opens the Inpatient Admission modal; optionally preselects a department.
 */
function addPatient(preselectedDept) {
  if (availableBeds <= 0) {
    showToast(`No available beds left in ${hospitalName}! Discharge a patient first.`, "danger");
    return;
  }

  const form = document.getElementById("admission-form");
  if (form) form.reset();

  const deptSelect = document.getElementById("patient-department");
  if (deptSelect && preselectedDept) {
    deptSelect.value = preselectedDept;
  }

  updateFactoryPreview();
  openModal("admission-modal");

  const nameInput = document.getElementById("patient-name");
  if (nameInput) {
    setTimeout(() => nameInput.focus(), 80);
  }
}

/**
 * Updates the live Factory Function routing preview inside the Admission modal.
 */
function updateFactoryPreview() {
  const deptSelect = document.getElementById("patient-department");
  const previewBox = document.getElementById("factory-routing-preview");
  if (!deptSelect || !previewBox) return;

  const route = previewFactoryRouting(deptSelect.value);
  previewBox.innerHTML = `
    <strong>⚙️ Factory Function Routing Preview (<code>switch("${escapeHtml(deptSelect.value)}")</code>):</strong><br>
    Ward: <strong>${escapeHtml(route.ward)}</strong> &bull;
    Priority: <strong>${escapeHtml(route.priority)}</strong> &bull;
    Physician: <strong>${escapeHtml(route.doctor)}</strong>
  `;
}

/**
 * Handles Admission Form submission using the Factory Function.
 */
function submitPatientAdmission(event) {
  if (event) event.preventDefault();

  if (availableBeds <= 0) {
    showToast("Admission blocked: 0 beds remaining.", "danger");
    return;
  }

  const nameEl = document.getElementById("patient-name");
  const ageEl = document.getElementById("patient-age");
  const genderEl = document.getElementById("patient-gender");
  const deptEl = document.getElementById("patient-department");
  const notesEl = document.getElementById("patient-notes");

  const rawName = nameEl ? nameEl.value.trim() : "";
  if (!rawName) {
    showToast("Please enter the patient's full name.", "warning");
    return;
  }

  const newRecord = patientFactory(rawName, deptEl ? deptEl.value : "Emergency", {
    age: ageEl ? ageEl.value : "",
    gender: genderEl ? genderEl.value : "Unspecified",
    notes: notesEl ? notesEl.value : ""
  });

  patientList.unshift(newRecord);
  availableBeds = Math.max(0, availableBeds - 1);

  logClinicalEvent(
    "admit",
    `${newRecord.id} ${newRecord.name} admitted to ${newRecord.ward} (${newRecord.priority}).`
  );

  closeModal("admission-modal");
  updateScreenData();
  showToast(`Admitted ${newRecord.name} (${newRecord.id}) to ${newRecord.ward}.`, "success");
}

/**
 * Discharges an active patient and frees an inpatient bed.
 */
function dischargePatient(patientId) {
  const patient = patientList.find((p) => p.id === patientId);
  if (!patient || patient.status === "Discharged") return;

  patient.status = "Discharged";
  availableBeds = Math.min(totalBeds, availableBeds + 1);

  logClinicalEvent(
    "discharge",
    `${patient.id} ${patient.name} discharged from ${patient.ward}. Bed freed.`
  );

  updateScreenData();
  showToast(`Discharged ${patient.name}. Available beds: ${availableBeds}.`, "warning");
}

/**
 * Opens a detailed Patient Chart modal for any patient record.
 */
function viewPatientChart(patientId) {
  const patient = patientList.find((p) => p.id === patientId);
  if (!patient) return;

  const body = document.getElementById("patient-chart-body");
  if (body) {
    body.innerHTML = `
      <div class="info-kv-grid">
        <div class="info-kv-item">
          <span>Patient ID</span>
          <strong>${escapeHtml(patient.id)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Full Name</span>
          <strong>${escapeHtml(patient.name)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Age &bull; Gender</span>
          <strong>${escapeHtml(patient.age)} yrs &bull; ${escapeHtml(patient.gender)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Admitted Time</span>
          <strong>${escapeHtml(patient.admittedAt)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Department</span>
          <strong>${escapeHtml(patient.departmentLabel)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Assigned Ward &amp; Room</span>
          <strong>${escapeHtml(patient.ward)} (${escapeHtml(patient.room)})</strong>
        </div>
        <div class="info-kv-item">
          <span>Attending Physician</span>
          <strong>${escapeHtml(patient.attendingDoctor)}</strong>
        </div>
        <div class="info-kv-item">
          <span>Priority &bull; Status</span>
          <strong>${escapeHtml(patient.priority)} &bull; ${escapeHtml(patient.status)}</strong>
        </div>
      </div>
      <div class="factory-preview-box" style="margin-top: 14px;">
        <strong>📝 Clinical Notes:</strong><br>
        ${escapeHtml(patient.notes)}
      </div>
    `;
  }

  openModal("patient-chart-modal");
}

/**
 * Sets active department filter and re-renders the patient table.
 */
function setDepartmentFilter(deptKey) {
  activeDepartmentFilter = deptKey;
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.filter === deptKey);
  });
  renderPatientTable();
}

/**
 * Updates live search query and re-renders the patient table.
 */
function handlePatientSearch(query) {
  patientSearchQuery = query.trim().toLowerCase();
  renderPatientTable();
}

/**
 * Synchronizes top metrics, occupancy progress bar, and hero stats.
 */
function renderMetrics() {
  const occupiedBeds = totalBeds - availableBeds;
  const occupancyPct = Math.round((occupiedBeds / totalBeds) * 100);
  const activePatients = patientList.filter((p) => p.status !== "Discharged").length;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("display-hospital-name", hospitalName);
  setText("display-beds", availableBeds);
  setText("display-doctor-name", doctor.name);
  setText("display-doctor-sub", `${doctor.specialty} • Rm ${doctor.roomNumber}`);
  setText("display-accreditation", hospitalInfo.facilityCode + " • Level 3");
  setText("display-hours", hospitalInfo.operatingHours);
  setText("hero-stat-beds", `${availableBeds}/${totalBeds}`);
  setText("hero-stat-patients", activePatients);
  setText("hero-stat-depts", departmentList.length);
  setText("capacity-summary", `${occupiedBeds} Occupied • ${availableBeds} Available (${occupancyPct}% Utilization)`);

  const fill = document.getElementById("capacity-progress-fill");
  if (fill) {
    fill.style.width = occupancyPct + "%";
  }
}

/**
 * Renders the filtered Patient Directory table from patientList array.
 */
function renderPatientTable() {
  const tbody = document.getElementById("patient-table-body");
  if (!tbody) return;

  const filtered = patientList.filter((p) => {
    const matchesDept =
      activeDepartmentFilter === "All" ||
      (activeDepartmentFilter === "Discharged"
        ? p.status === "Discharged"
        : p.department === activeDepartmentFilter && p.status !== "Discharged");

    const matchesSearch =
      !patientSearchQuery ||
      p.name.toLowerCase().includes(patientSearchQuery) ||
      p.id.toLowerCase().includes(patientSearchQuery) ||
      p.ward.toLowerCase().includes(patientSearchQuery);

    return matchesDept && matchesSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">
          No patient records match your current filter.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map((p) => {
      const priorityClass =
        p.priority === "Critical"
          ? "badge-critical"
          : p.priority === "Urgent"
          ? "badge-urgent"
          : "badge-observation";

      const statusClass =
        p.status === "Discharged"
          ? "badge-discharged"
          : p.status === "Critical Care"
          ? "badge-critical"
          : p.status === "Observation"
          ? "badge-observation"
          : "badge-active";

      const dischargeBtn =
        p.status !== "Discharged"
          ? `<button class="btn btn-sm btn-danger-outline" onclick="dischargePatient('${escapeHtml(p.id)}')">Discharge</button>`
          : "";

      return `
        <tr>
          <td><code>${escapeHtml(p.id)}</code></td>
          <td>
            <strong>${escapeHtml(p.name)}</strong>
            <span class="patient-submeta">${escapeHtml(p.age)} yrs &bull; ${escapeHtml(p.gender)} &bull; ${escapeHtml(p.attendingDoctor)}</span>
          </td>
          <td>
            <strong>${escapeHtml(p.ward)}</strong>
            <span class="patient-submeta">${escapeHtml(p.departmentLabel)} &bull; Rm ${escapeHtml(p.room)}</span>
          </td>
          <td>
            <span class="badge ${priorityClass}">${escapeHtml(p.priority)}</span>
            <span class="badge ${statusClass}">${escapeHtml(p.status)}</span>
          </td>
          <td>
            <div class="table-actions">
              <button class="btn btn-sm btn-outline" onclick="viewPatientChart('${escapeHtml(p.id)}')">Chart</button>
              ${dischargeBtn}
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

/**
 * Renders the Clinical Departments grid dynamically from departmentList array.
 */
function renderDepartments() {
  const grid = document.getElementById("departments-grid");
  if (!grid) return;

  grid.innerHTML = departmentList
    .map((dept) => {
      const currentLoad = patientList.filter(
        (p) => p.department === dept.key && p.status !== "Discharged"
      ).length;

      return `
        <article class="dept-card">
          <div>
            <div class="dept-top">
              <div class="dept-icon">${dept.icon}</div>
              <span class="badge badge-active">${escapeHtml(dept.status)}</span>
            </div>
            <h3 style="margin-top: 14px;">${escapeHtml(dept.name)}</h3>
            <p>${escapeHtml(dept.description)}</p>
          </div>
          <div>
            <div class="dept-meta">
              <span>👨‍⚕️ ${escapeHtml(dept.headDoctor)}</span>
              <span>🛏️ ${currentLoad}/${dept.capacity} Active</span>
            </div>
            <button class="btn btn-outline btn-sm btn-block" style="margin-top: 12px;" onclick="addPatient('${escapeHtml(dept.key)}')">
              ➕ Admit to ${escapeHtml(dept.key)}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

/**
 * Renders the live clinical activity feed.
 */
function renderActivityFeed() {
  const list = document.getElementById("activity-feed-list");
  if (!list) return;

  list.innerHTML = activityLog
    .map(
      (entry) => `
      <li class="activity-item type-${escapeHtml(entry.type)}">
        <div>${escapeHtml(entry.message)}</div>
        <span class="activity-time">${escapeHtml(entry.timestamp)}</span>
      </li>
    `
    )
    .join("");
}

/**
 * Renders live state inside the Architecture Inspector section.
 */
function renderArchitectureInspector() {
  const setOut = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  const activePatients = patientList.filter((p) => p.status !== "Discharged");

  setOut(
    "arch-out-variables",
    `hospitalName = "${hospitalName}"\navailableBeds = ${availableBeds} / ${totalBeds}\ncurrentShift = "${currentShift}"`
  );

  setOut(
    "arch-out-objects",
    `doctor = { name: "${doctor.name}", room: ${doctor.roomNumber} }\nfacilityTelemetry.ambulanceUnits = ${facilityTelemetry.ambulanceUnits}`
  );

  setOut(
    "arch-out-arrays",
    `patientList.length = ${patientList.length} (${activePatients.length} active)\ndepartmentList.length = ${departmentList.length} divisions`
  );

  setOut(
    "arch-out-functions",
    `Active UI Handlers:\n• showHospitalInfo()\n• addPatient() / dischargePatient()\n• updateScreenData()`
  );

  const sampleFactory = previewFactoryRouting("Emergency");
  setOut(
    "arch-out-factory",
    `patientFactory(name, dept)\nswitch("Emergency") ->\n  ward: "${sampleFactory.ward}"\n  priority: "${sampleFactory.priority}"`
  );

  setOut(
    "arch-out-singleton",
    `HospitalConfig.getInstance() === hospitalInfo\nResult: ${HospitalConfig.verifyIntegrity()}\nCode: "${hospitalInfo.facilityCode}"`
  );
}

/**
 * Master UI synchronization function.
 */
function updateScreenData() {
  if (typeof document === "undefined") return;
  renderMetrics();
  renderPatientTable();
  renderDepartments();
  renderActivityFeed();
  renderArchitectureInspector();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    showHospitalInfo,
    addPatient,
    submitPatientAdmission,
    dischargePatient,
    viewPatientChart,
    setDepartmentFilter,
    handlePatientSearch,
    updateScreenData
  };
}
