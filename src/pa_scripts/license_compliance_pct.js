/**
 * PA Script: license_compliance_pct
 * Facts table: u_sw_compliance_position
 * Fields:      u_status
 *
 * Used by the scripted indicator "License compliance %" with aggregate Average.
 * Returns 100 for a compliant or over-licensed product and 0 for an
 * under-licensed product, so the average is the share of compliant products.
 */
(function score() {
    return current.u_status == 'under' ? 0 : 100;
})();
