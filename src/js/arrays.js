/* ==========================================================================
   SRC/JS/ARRAYS.JS — ARCHITECTURE LAYER 3: ARRAYS
   Stores collections of clinical departments, admitted patients, and events.
   ========================================================================== */

// Array 1: Hospital Clinical Departments
let departmentList = [
  {
    key: "Emergency",
    name: "Emergency & Critical Care Wing",
    icon: "🚑",
    ward: "ER Trauma Bay",
    headDoctor: "Dr. Rafael Mendoza",
    status: "24/7 Fully Operational",
    capacity: 8,
    description: "Rapid acute triage, trauma stabilization, and resuscitation services available around the clock."
  },
  {
    key: "Pediatrics",
    name: "Pediatrics & Child Health Center",
    icon: "🧸",
    ward: "Pediatric Ward 3",
    headDoctor: "Dr. Maria Santos",
    status: "Clinical Staff On-Duty",
    capacity: 7,
    description: "Comprehensive neonatal, infant, and adolescent diagnostics led by board-certified pediatricians."
  },
  {
    key: "Cardiology",
    name: "Cardiology & Vascular Unit",
    icon: "❤️",
    ward: "Cardiac Care Wing 2",
    headDoctor: "Dr. Lorenzo Navarro",
    status: "Telemetry Active",
    capacity: 5,
    description: "Continuous ECG telemetry, heart failure management, and interventional cardiovascular diagnostics."
  },
  {
    key: "Surgery",
    name: "General Surgery & Operating Suite",
    icon: "🩺",
    ward: "Surgical Recovery Ward",
    headDoctor: "Dr. Clarissa Lim",
    status: "OR Suites Ready",
    capacity: 5,
    description: "Minimally invasive procedures, post-operative inpatient recovery, and sterile surgical care."
  },
  {
    key: "ICU",
    name: "Intensive Care Unit (ICU)",
    icon: "🏥",
    ward: "ICU Isolation Wing",
    headDoctor: "Dr. Gabriel Tan",
    status: "High-Acuity Monitored",
    capacity: 5,
    description: "1:1 critical nursing ratio, ventilator life support, and continuous hemodynamic monitoring."
  }
];

// Array 2: Registered Inpatients Directory (5 active patients -> 25 of 30 beds available)
let patientList = [
  {
    id: "PAT-1001",
    name: "Juan Dela Cruz",
    age: 42,
    gender: "Male",
    department: "Emergency",
    departmentLabel: "Emergency & Critical Care",
    ward: "ER Trauma Bay",
    room: "ER-04",
    priority: "Urgent",
    status: "Admitted",
    attendingDoctor: "Dr. Rafael Mendoza",
    notes: "Acute chest discomfort; ECG monitoring stable.",
    admittedAt: "08:15 AM"
  },
  {
    id: "PAT-1002",
    name: "Maria Clara",
    age: 9,
    gender: "Female",
    department: "Pediatrics",
    departmentLabel: "Pediatrics & Child Health",
    ward: "Pediatric Ward 3",
    room: "PED-302",
    priority: "Standard",
    status: "Observation",
    attendingDoctor: "Dr. Maria Santos",
    notes: "Persistent fever recovery and IV hydration.",
    admittedAt: "09:30 AM"
  },
  {
    id: "PAT-1003",
    name: "Pedro Penduko",
    age: 57,
    gender: "Male",
    department: "Cardiology",
    departmentLabel: "Cardiology & Vascular Unit",
    ward: "Cardiac Care Wing 2",
    room: "CCU-201",
    priority: "Urgent",
    status: "Admitted",
    attendingDoctor: "Dr. Lorenzo Navarro",
    notes: "Hypertensive crisis stabilization & telemetry.",
    admittedAt: "10:10 AM"
  },
  {
    id: "PAT-1004",
    name: "Elena Reyes",
    age: 34,
    gender: "Female",
    department: "Surgery",
    departmentLabel: "General Surgery & Operating Suite",
    ward: "Surgical Recovery Ward",
    room: "SUR-108",
    priority: "Standard",
    status: "Observation",
    attendingDoctor: "Dr. Clarissa Lim",
    notes: "Post-laparoscopic appendectomy recovery.",
    admittedAt: "11:05 AM"
  },
  {
    id: "PAT-1005",
    name: "Mateo Villanueva",
    age: 68,
    gender: "Male",
    department: "ICU",
    departmentLabel: "Intensive Care Unit (ICU)",
    ward: "ICU Isolation Wing",
    room: "ICU-02",
    priority: "Critical",
    status: "Critical Care",
    attendingDoctor: "Dr. Gabriel Tan",
    notes: "Post-respiratory support under close observation.",
    admittedAt: "11:45 AM"
  }
];

// Array 3: Real-time Clinical Activity Log
let activityLog = [
  {
    type: "singleton",
    message: "HospitalConfig Singleton initialized institutional profile.",
    timestamp: "System Boot"
  },
  {
    type: "admit",
    message: "PAT-1005 Mateo Villanueva admitted to ICU Isolation Wing.",
    timestamp: "11:45 AM"
  },
  {
    type: "admit",
    message: "PAT-1004 Elena Reyes admitted to Surgical Recovery Ward.",
    timestamp: "11:05 AM"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { departmentList, patientList, activityLog };
}
