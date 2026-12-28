/* Footer profile links. A slot is shown only when its url is set.
   These addresses were supplied as verified. */
window.TIL_SOCIAL = [
  { label: "Spotify", url: "https://open.spotify.com/show/2gZTAm0nn2XphJ9BcsnVK3", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>' },
  { label: "Apple Podcasts", url: "https://podcasts.apple.com/us/podcast/the-instant-leader/id1854213247", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a3.1 3.1 0 0 1 3.1 3.1v4.2a3.1 3.1 0 1 1-6.2 0V6.3A3.1 3.1 0 0 1 12 3.2zm-6.4 7.3a6.4 6.4 0 0 0 5.5 6.3V20h-2.2v1.6h6.2V20h-2.2v-3.2a6.4 6.4 0 0 0 5.5-6.3h-1.7a4.7 4.7 0 1 1-9.4 0H5.6z"/></svg>' },
  { label: "Substack", url: "https://theinstantleader.substack.com", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/></svg>' },
  { label: "YouTube", url: "https://www.youtube.com/@TheInstantLeader", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.8 15.5v-7l6.2 3.5-6.2 3.5z"/></svg>' },
  { label: "Facebook", url: "https://www.facebook.com/theinstantleader", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1C0 18.1 4.4 23.1 10.1 24v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.3h3.3l-.5 3.5h-2.8V24C19.6 23.1 24 18.1 24 12.1z"/></svg>' },
  { label: "TikTok", url: "https://www.tiktok.com/@instantleader", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 2h2.2a5.6 5.6 0 0 0 4.1 3.9v2.3a7.8 7.8 0 0 1-4.1-1.2v7.4a6.6 6.6 0 1 1-6.6-6.6c.3 0 .6 0 .9.1v2.4a4.2 4.2 0 1 0 2.9 4v-13h.6z"/></svg>' },
  { label: "LinkedIn", url: "https://www.linkedin.com/company/the-instant-leader", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5z"/></svg>' },
  { label: "Instagram", url: "https://www.instagram.com/theinstantleaderig", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.2 0-3.5 0-4.8.1-1 .1-1.6.2-2 .4-.4.2-.7.4-1 .7-.3.3-.5.6-.7 1-.2.4-.3 1-.4 2-.1 1.2-.1 1.6-.1 4.8s0 3.6.1 4.8c.1 1 .2 1.6.4 2 .2.4.4.7.7 1 .3.3.6.5 1 .7.4.2 1 .3 2 .4 1.2.1 1.6.1 4.8.1s3.6 0 4.8-.1c1-.1 1.6-.2 2-.4.4-.2.7-.4 1-.7.3-.3.5-.6.7-1 .2-.4.3-1 .4-2 .1-1.2.1-1.6.1-4.8s0-3.6-.1-4.8c-.1-1-.2-1.6-.4-2-.2-.4-.4-.7-.7-1-.3-.3-.6-.5-1-.7-.4-.2-1-.3-2-.4-1.3-.1-1.6-.1-4.8-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm6.2-2.2a1.1 1.1 0 1 1-2.3 0 1.1 1.1 0 0 1 2.3 0z"/></svg>' },
  { label: "X", url: "https://x.com/instantleader", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 3h3.1l-6.8 7.8L22 21h-6.2l-4.8-6.3L5.7 21H2.6l7.3-8.3L2 3h6.3l4.4 5.8L17.5 3zm-1.1 16.2h1.7L7.7 4.7H5.9l10.5 14.5z"/></svg>' }
];

(function () {
  var style = document.createElement("style");
  style.textContent = ".social-row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.social-row:empty{display:none}.social-row a{display:inline-flex;width:44px;height:44px;border-radius:50%;border:1.5px solid #FBB016;align-items:center;justify-content:center}.social-row svg{width:18px;height:18px;fill:#fff}";
  document.head.appendChild(style);
  var row = document.querySelector("[data-social-row]");
  var links = (window.TIL_SOCIAL || []).filter(function (item) { return item.url; });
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
