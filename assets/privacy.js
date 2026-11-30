/* ==== Edit these, then re-upload privacy.js ==== */
const POLICY = {
  appName: "Kibanda Mobile",
  developer: "herohlabs",
  email: "herohlabs@gmail.com",
  effectiveDate: "November 30, 2026",
  downloadFolder: "Downloads/Charmline"
};
/* =============================================== */

document.querySelectorAll("[data-field]").forEach(function (el) {
  var value = POLICY[el.getAttribute("data-field")];
  if (value == null) return;
  el.textContent = value;
  if (el.hasAttribute("data-mailto")) el.setAttribute("href", "mailto:" + value);
});
document.title = POLICY.appName + " Privacy Policy";
