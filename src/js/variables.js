/* ==========================================================================
   SRC/JS/VARIABLES.JS — ARCHITECTURE LAYER 1: VARIABLES
   Stores mutable and constant global system state for Cebu General Hospital.
   ========================================================================== */

// Core Institutional Variables
let hospitalName = "Cebu General Hospital";
const totalBeds = 30;
let availableBeds = 25;

// Operational & UI State Variables
let currentShift = "Day Shift (06:00 - 18:00)";
let activeDepartmentFilter = "All";
let patientSearchQuery = "";
let nextPatientSequence = 1006;

// Node.js compatibility export (safe when loaded via <script> in browser)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    hospitalName,
    totalBeds,
    availableBeds,
    currentShift,
    activeDepartmentFilter,
    patientSearchQuery,
    nextPatientSequence
  };
}
