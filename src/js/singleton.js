/* ==========================================================================
   SRC/JS/SINGLETON.JS — DESIGN PATTERN: CONFIGURATION SINGLETON
   Guarantees a single shared institutional configuration instance across
   the entire Cebu General Hospital application.
   ========================================================================== */

const HospitalConfig = (function () {
  let instance = null;

  function createInstance() {
    const createdAt = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });

    return Object.freeze({
      facilityCode: "CGH-CEB-003",
      accreditation: "Level 3 General Hospital (DOH Accredited)",
      operatingHours: "24/7 Emergency & Inpatient Care",
      emergencyHotline: "(032) 412-9000",
      location: "Osmeña Blvd, Cebu City, Philippines",
      systemVersion: "v3.0 Modular Clinical Portal",
      triageProtocol: "ESI 5-Level Clinical Triage",
      initializedAt: createdAt
    });
  }

  return {
    /**
     * Returns the sole configuration instance, creating it only once.
     */
    getInstance: function () {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },

    /**
     * Proves referential equality of the Singleton instance.
     */
    verifyIntegrity: function () {
      const refA = this.getInstance();
      const refB = this.getInstance();
      return refA === refB;
    }
  };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = { HospitalConfig };
}
