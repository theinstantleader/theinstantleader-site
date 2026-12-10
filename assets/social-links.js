/* Social profile URLs for the site footer.
   Add a platform only when its URL has been verified.
   YouTube, Facebook, TikTok and LinkedIn are not listed yet. */
window.TIL_SOCIAL = [];

(function () {
  var style = document.createElement("style");
  style.textContent = ".social-row{display:flex;gap:12px;align-items:center}.social-row:empty{display:none}.social-row a{display:inline-flex;width:36px;height:36px;border-radius:50%;border:1.5px solid #FBB016;align-items:center;justify-content:center}.social-row svg{width:18px;height:18px;fill:#fff}";
  document.head.appendChild(style);
  var row = document.querySelector("[data-social-row]");
  var links = window.TIL_SOCIAL || [];
  if (!row || !links.length) return;
  links.forEach(function (item) {
    var a = document.createElement("a");
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", item.label);
    a.innerHTML = item.icon;
    row.appendChild(a);
  });
})();
