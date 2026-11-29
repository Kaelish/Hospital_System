/* ==========================================================================
   SRC/JS/FACTORY.JS — DESIGN PATTERN: FACTORY FUNCTION (WITH SWITCH)
   Manufactures standardized, department-specific patient admission records.
   ========================================================================== */

/**
 * Factory Function: patientFactory
 * Uses a switch statement to construct a tailored inpatient record
 * depending on the target clinical department.
 *
 * @param {string} name - Patient full name
 * @param {string} department - Department key ("Emergency", "Pediatrics", "Cardiology", "Surgery", "ICU")
 * @param {object} [details={}] - Optional age, gender, notes, id
 * @returns {object} Manufactured patient admission record
 */
function patientFactory(name, department, details = {}) {
  const id = details.id || ("PAT-" + nextPatientSequence++);
  const age = details.age ? Number(details.age) : "N/A";
  const gender = details.gender || "Unspecified";
  const notes = details.notes && details.notes.trim() !== ""
    ? details.notes.trim()
    : "Routine clinical intake assessment completed.";
  const admittedAt = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  let template;

  switch (department) {
    case "Emergency":
      template = {
        department: "Emergency",
        departmentLabel: "Emergency & Critical Care",
        priority: "Urgent",
        ward: "ER Trauma Bay",
        room: "ER-" + String(Math.floor(10 + Math.random() * 19)),
        status: "Admitted",
        attendingDoctor: "Dr. Rafael Mendoza"
      };
      break;

    case "Cardiology":
      template = {
        department: "Cardiology",
        departmentLabel: "Cardiology & Vascular Unit",
        priority: "Urgent",
        ward: "Cardiac Care Wing 2",
        room: "CCU-" + String(200 + Math.floor(Math.random() * 20)),
        status: "Admitted",
        attendingDoctor: "Dr. Lorenzo Navarro"
      };
      break;

    case "Surgery":
      template = {
        department: "Surgery",
        departmentLabel: "General Surgery & Operating Suite",
        priority: "Standard",
        ward: "Surgical Recovery Ward",
        room: "SUR-" + String(100 + Math.floor(Math.random() * 25)),
        status: "Observation",
        attendingDoctor: "Dr. Clarissa Lim"
      };
      break;

    case "ICU":
      template = {
        department: "ICU",
        departmentLabel: "Intensive Care Unit (ICU)",
        priority: "Critical",
        ward: "ICU Isolation Wing",
        room: "ICU-0" + String(1 + Math.floor(Math.random() * 8)),
        status: "Critical Care",
        attendingDoctor: "Dr. Gabriel Tan"
      };
      break;

    case "Pediatrics":
    default:
      template = {
        department: "Pediatrics",
        departmentLabel: "Pediatrics & Child Health",
        priority: "Standard",
        ward: "Pediatric Ward 3",
        room: "PED-" + String(300 + Math.floor(Math.random() * 25)),
        status: "Admitted",
        attendingDoctor: doctor.name
      };
      break;
  }

  return {
    id,
    name,
    age,
    gender,
    notes,
    admittedAt,
    ...template
  };
}

/**
 * Preview helper for UI form: shows which ward, doctor, and priority
 * the Factory Function will assign before submitting.
 */
function previewFactoryRouting(department) {
  switch (department) {
    case "Emergency":
      return { ward: "ER Trauma Bay", priority: "Urgent", doctor: "Dr. Rafael Mendoza" };
    case "Cardiology":
      return { ward: "Cardiac Care Wing 2", priority: "Urgent", doctor: "Dr. Lorenzo Navarro" };
    case "Surgery":
      return { ward: "Surgical Recovery Ward", priority: "Standard", doctor: "Dr. Clarissa Lim" };
    case "ICU":
      return { ward: "ICU Isolation Wing", priority: "Critical", doctor: "Dr. Gabriel Tan" };
    case "Pediatrics":
    default:
      return { ward: "Pediatric Ward 3", priority: "Standard", doctor: doctor.name };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { patientFactory, previewFactoryRouting };
}
