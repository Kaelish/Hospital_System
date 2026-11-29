/* ==========================================================================
   SRC/JS/OBJECTS.JS — ARCHITECTURE LAYER 2: OBJECTS
   Defines core entity objects and retrieves the Singleton configuration object.
   ========================================================================== */

// Object 1: Attending Chief Doctor Entity (with properties & method)
const doctor = {
  name: "Dr. Maria Santos",
  specialty: "Pediatrics & Acute Triage",
  roomNumber: 302,
  licenseId: "PRC-0084912",
  onDuty: true,
  getProfile: function () {
    return `${this.name} • ${this.specialty} (Room ${this.roomNumber})`;
  }
};

// Object 2: Institutional Facility Configuration (Retrieved from Singleton)
const hospitalInfo = HospitalConfig.getInstance();

// Object 3: Live Facility Readiness Telemetry Object
const facilityTelemetry = {
  powerGrid: "100% Dual-Backup Active",
  oxygenReserve: "98% Optimal",
  icuReadiness: "Standby & Monitored",
  ambulanceUnits: 4,
  getReadinessBadge: function () {
    return `${this.ambulanceUnits} Mobile Units Ready • O₂ ${this.oxygenReserve}`;
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { doctor, hospitalInfo, facilityTelemetry };
}
