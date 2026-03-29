(function () {
  function apply(data) {
    if (data.pageTitle) document.title = data.pageTitle;
    var el = document.getElementById("pf-nav-logo");
    if (el && data.navLogo) el.textContent = data.navLogo;
    el = document.getElementById("pf-hero-eyebrow");
    if (el && data.hero && data.hero.eyebrow) el.textContent = data.hero.eyebrow;
    el = document.getElementById("pf-hero-name");
    if (el && data.hero && data.hero.nameHtml) el.innerHTML = data.hero.nameHtml;
    el = document.getElementById("pf-hero-title");
    if (el && data.hero && data.hero.title) el.textContent = data.hero.title;
    el = document.getElementById("pf-hero-tagline");
    if (el && data.hero && data.hero.tagline) el.textContent = data.hero.tagline;
    el = document.getElementById("pf-hero-badges");
    if (el && data.hero && Array.isArray(data.hero.badges)) {
      el.innerHTML = "";
      data.hero.badges.forEach(function (b) {
        var s = document.createElement("span");
        s.className = "badge";
        s.textContent = b;
        el.appendChild(s);
      });
    }
    var liUrl = data.hero && data.hero.linkedinUrl;
    if (data.contact && data.contact.linkedinUrl) liUrl = data.contact.linkedinUrl;
    if (liUrl) {
      document.querySelectorAll('a[href*="linkedin.com"]').forEach(function (a) {
        a.href = liUrl;
      });
    }
    if (data.contact) {
      el = document.getElementById("pf-contact-intro");
      if (el && data.contact.intro) el.textContent = data.contact.intro;
      var em = data.contact.email;
      if (em) {
        document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
          a.href = "mailto:" + em;
        });
        var mailLabel = document.getElementById("pf-contact-email-label");
        if (mailLabel) mailLabel.textContent = em;
      }
    }
    el = document.getElementById("pf-footer");
    if (el && data.footerHtml) el.innerHTML = data.footerHtml;
  }

  fetch("profile.json")
    .then(function (r) {
      if (!r.ok) throw new Error("profile.json not found");
      return r.json();
    })
    .then(apply)
    .catch(function () {});
})();
