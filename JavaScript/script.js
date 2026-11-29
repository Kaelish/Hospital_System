/* ==========================================================================
   CEBU GENERAL HOSPITAL — 2-2-2-2 JAVASCRIPT SYSTEM LOGIC
   ==========================================================================
   Summary of Fundamentals & Design Patterns:
   - 2 VARIABLES : hospitalName (String), availableBeds (Number)
   - 2 OBJECTS   : doctor (Attending Physician), hospitalInfo (Configuration Singleton)
   - 2 ARRAYS    : patientList (Inpatients), departmentList (Departments)
   - 2 FUNCTIONS : showHospitalInfo() (Info Summary), addPatient() (Admission)
   --------------------------------------------------------------------------
   - PATTERN 1   : Factory Function with switch (patientFactory)
   - PATTERN 2   : Configuration Singleton (HospitalConfig)
   ========================================================================== */


/* ==========================================================================
   SECTION 1: VARIABLES (EXACTLY 2 VARIABLES)
   ========================================================================== */

// Variable 1: Hospital Name (String Variable)
let hospitalName = "Cebu General Hospital";

// Variable 2: Available Inpatient Beds (Number Variable)
let availableBeds = 25;


/* ==========================================================================
   SECTION 2: OBJECTS (EXACTLY 2 OBJECTS)
   Includes: DESIGN PATTERN — Configuration Singleton
   ========================================================================== */

// Object 1: Attending Chief Doctor Entity
const doctor = {
  name: "Dr. Maria Santos",
  specialty: "Pediatrics",
  roomNumber: 302
};

// ==========================================================================
// DESIGN PATTERN: Configuration Singleton
// Maintains one centralized application configuration instance across the hospital
// ==========================================================================
const HospitalConfig = (function() {
  // Private single shared configuration object
  const instance = {
    accreditation: "Level 3 General Hospital",
    operatingHours: "24/7 Emergency Care",
    emergencyHotline: "(032) 412-9000",
    systemVersion: "v2.5 Enterprise"
  };

  return {
    getInstance: function() {
      return instance; // Always returns the exact same shared object
    }
  };
})();

// Object 2: Institutional Facility Configuration (Retrieved from Singleton)
const hospitalInfo = HospitalConfig.getInstance();


/* ==========================================================================
   SECTION 3: ARRAYS (EXACTLY 2 ARRAYS)
   ========================================================================== */

// Array 1: Registered Inpatients List (Strings)
let patientList = ["Juan Dela Cruz", "Maria Clara", "Pedro Penduko"];

// Array 2: Hospital Departments List (Strings)
let departmentList = [
  "Emergency & Critical Care Wing",
  "Pediatrics & Child Health Center"
];


/* ==========================================================================
   DESIGN PATTERN: Factory Function with switch
   Manufactures specialized patient admission records based on the department
   ========================================================================== */
function patientFactory(name, department) {
  let record;

  switch (department) {
    case "Emergency":
      record = {
        name: name,
        department: "Emergency & Critical Care",
        priority: "Urgent",
        ward: "ER Trauma Bay",
        status: "Admitted"
      };
      break;

    case "Pediatrics":
    default:
      record = {
        name: name,
        department: "Pediatrics & Child Health",
        priority: "Standard",
        ward: "Pediatric Ward 3",
        status: "Admitted"
      };
      break;
  }

  return record;
}


/* ==========================================================================
   SECTION 4: FUNCTIONS (EXACTLY 2 FUNCTIONS LINKED TO ONCLICK)
   ========================================================================== */

/**
 * FUNCTION 1: showHospitalInfo()
 * Displays an alert combining the 2 Variables and the 2 Objects (using the Singleton).
 * Linked to Button 1: onclick="showHospitalInfo()"
 */
function showHospitalInfo() {
  alert(
    "🏥 HOSPITAL INFORMATION OVERVIEW (Configuration Singleton)\n" +
    "--------------------------------------------------\n" +
    "Hospital Name (Var 1): " + hospitalName + "\n" +
    "Available Beds (Var 2): " + availableBeds + "\n" +
    "Accreditation (Singleton): " + hospitalInfo.accreditation + "\n" +
    "Operating Hours (Singleton): " + hospitalInfo.operatingHours + "\n" +
    "Emergency Hotline: " + hospitalInfo.emergencyHotline + "\n" +
    "Attending Doctor (Obj 1): " + doctor.name + " (" + doctor.specialty + ", Room " + doctor.roomNumber + ")"
  );
}

/**
 * FUNCTION 2: addPatient()
 * Prompts user for a patient name & department, manufactures the admission
 * record using the Factory Function with switch, updates array & bed count, and updates UI.
 * Linked to Button 2: onclick="addPatient()"
 */
function addPatient() {
  // Check if beds are available
  if (availableBeds <= 0) {
    alert("⚠️ Sorry, there are no available beds left in " + hospitalName + "!");
    return;
  }

  // Prompt user for new patient name
  let newName = prompt("Enter the new patient's full name:");

  if (newName && newName.trim() !== "") {
    newName = newName.trim();

    // Ask for department or default to Emergency
    let deptChoice = prompt("Select Department:\nType '1' for Emergency Wing\nType '2' for Pediatrics Wing", "1");
    let chosenDept = (deptChoice === "2" || (deptChoice && deptChoice.toLowerCase().includes("ped"))) ? "Pediatrics" : "Emergency";

    // Use Factory Function with switch to manufacture the patient admission record
    const newRecord = patientFactory(newName, chosenDept);

    // 1. Add (push) name to patientList array
    patientList.push(newRecord.name);

    // 2. Subtract 1 from availableBeds variable
    availableBeds = availableBeds - 1;

    // 3. Show alert confirmation with factory-generated attributes
    alert(
      "✅ PATIENT ADMISSION SUCCESSFUL (via Factory with switch)!\n" +
      "--------------------------------------------------\n" +
      "Patient Name: " + newRecord.name + "\n" +
      "Department: " + newRecord.department + "\n" +
      "Ward Assigned: " + newRecord.ward + "\n" +
      "Priority Level: " + newRecord.priority + "\n" +
      "Updated Available Beds: " + availableBeds
    );

    // 4. Update the on-screen beds counter and patient table
    updateScreenData(newRecord);
  } else {
    alert("❌ Patient registration cancelled.");
  }
}


/* ==========================================================================
   HELPER FUNCTION: updateScreenData()
   Synchronizes the UI by updating the available beds counter and appending
   the new patient row to the static HTML table.
   ========================================================================== */
function updateScreenData(newRecord) {
  if (typeof document === 'undefined') return;

  // Update Available Beds on screen
  const bedsElement = document.getElementById("display-beds");
  if (bedsElement) {
    bedsElement.textContent = availableBeds;
  }

  // Append new patient row to the Patient Directory table
  if (newRecord) {
    const tableBody = document.getElementById("patient-table-body");
    if (tableBody) {
      const tr = document.createElement("tr");
      const patId = "PAT-100" + patientList.length;
      const patientName = (typeof newRecord === "object") ? newRecord.name : newRecord;
      const patientWard = (typeof newRecord === "object" && newRecord.ward) ? `Admitted &bull; ${newRecord.ward}` : "Admitted";
      tr.innerHTML = `
        <td><code>${patId}</code></td>
        <td><strong>${patientName}</strong></td>
        <td><span class="badge badge-active">${patientWard}</span></td>
      `;
      tableBody.appendChild(tr);
    }
  }
}

// Friendly notification if run in Node.js / VS Code terminal
if (typeof window === 'undefined') {
  console.log("==================================================");
  console.log("🏥 Cebu General Hospital System (2-2-2-2 Logic)");
  console.log("✅ Hospital Name: " + hospitalName);
  console.log("✅ Available Beds: " + availableBeds);
  console.log("✅ Attending Doctor: " + doctor.name);
  console.log("✅ Singleton Config Loaded: " + hospitalInfo.accreditation);
  console.log("✅ Registered Patients: " + patientList.join(", "));
  console.log("👉 To view the interactive web UI, open index.html in your browser!");
  console.log("==================================================");
}
