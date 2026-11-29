/* ==========================================================================
   SRC/JS/MAIN.JS — APPLICATION BOOTSTRAP & EVENT WIRING
   Initializes the Cebu General Hospital single-page portal on DOMContentLoaded,
   and provides a Node.js terminal diagnostic summary when executed via CLI.
   ========================================================================== */

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    // 1. Render initial state from Variables, Objects, Arrays, Singleton
    updateScreenData();

    // 2. Wire patient search bar
    const searchInput = document.getElementById("patient-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        handlePatientSearch(e.target.value);
      });
    }

    // 3. Wire admission form submission & department preview switch
    const admissionForm = document.getElementById("admission-form");
    if (admissionForm) {
      admissionForm.addEventListener("submit", submitPatientAdmission);
    }

    const deptSelect = document.getElementById("patient-department");
    if (deptSelect) {
      deptSelect.addEventListener("change", updateFactoryPreview);
    }

    // 4. Close modals on backdrop click or Escape key
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
      }
    });
  });
} else {
  // Node.js / Terminal Execution Verification
  const vars = require("./variables.js");
  const { HospitalConfig } = require("./singleton.js");
  global.HospitalConfig = HospitalConfig;
  const objs = require("./objects.js");
  const arrs = require("./arrays.js");
  const fac = require("./factory.js");

  global.nextPatientSequence = vars.nextPatientSequence;
  global.doctor = objs.doctor;

  const sample = fac.patientFactory("Test Patient", "Cardiology", { age: 45, gender: "Male" });

  console.log("==========================================================");
  console.log("🏥 Cebu General Hospital — Modular Architecture Check");
  console.log("==========================================================");
  console.log("1. Variables ->", vars.hospitalName, "| Beds:", vars.availableBeds + "/" + vars.totalBeds);
  console.log("2. Singleton -> Integrity:", HospitalConfig.verifyIntegrity(), "| Code:", objs.hospitalInfo.facilityCode);
  console.log("3. Objects   ->", objs.doctor.getProfile());
  console.log("4. Arrays    ->", arrs.patientList.length, "patients |", arrs.departmentList.length, "departments");
  console.log("5. Factory   ->", sample.id, "|", sample.ward, "|", sample.priority);
  console.log("👉 Open index.html in a browser to launch the landing page.");
}
