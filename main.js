(function () {
  var cfg = window.ZYRA_CONFIG || {};

  var downloadButtons = document.querySelectorAll("[data-download-link], #download-btn");
  var downloadLabel = document.getElementById("download-btn-label");
  var downloadMeta = document.getElementById("download-meta");
  var downloadVersion = document.getElementById("download-version");
  var downloadHashRow = document.getElementById("download-hash-row");
  var downloadHash = document.getElementById("download-hash");

  function setDownloadUrl(url) {
    downloadButtons.forEach(function (el) {
      el.setAttribute("href", url);
      el.removeAttribute("data-pending");
    });
  }

  function setDownloadDisabled() {
    var primary = document.getElementById("download-btn");
    if (!primary) return;
    primary.classList.add("is-disabled");
    primary.setAttribute("href", "#descargar");
    if (downloadLabel) downloadLabel.textContent = "Muy pronto";
    if (downloadMeta) downloadMeta.textContent = "Windows 10/11 · 64-bit · Próximamente";
    document.querySelectorAll(".hero [data-download-link]").forEach(function (el) {
      el.classList.add("is-disabled");
      el.setAttribute("href", "#descargar");
      el.textContent = "Próximamente";
    });
  }

  if (downloadVersion && cfg.version) downloadVersion.textContent = cfg.version;

  // Download resolution: GitHub latest release > direct URL > coming soon
  if (cfg.githubRepo) {
    fetch("https://api.github.com/repos/" + cfg.githubRepo + "/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(function (res) {
        if (!res.ok) throw new Error("release fetch failed");
        return res.json();
      })
      .then(function (release) {
        var assets = release.assets || [];
        var exe =
          assets.find(function (a) {
            return /setup.*\.exe$/i.test(a.name) || /\.exe$/i.test(a.name);
          }) || null;
        if (!exe) throw new Error("no exe asset");
        setDownloadUrl(exe.browser_download_url);
        if (downloadVersion && release.tag_name) {
          downloadVersion.textContent = String(release.tag_name).replace(/^v/, "");
        }
        if (downloadHashRow && downloadHash && exe.digest) {
          downloadHash.textContent = String(exe.digest)
            .replace(/^sha256:/i, "")
            .toLowerCase();
          downloadHashRow.classList.remove("hidden");
        }
        if (downloadMeta) {
          var mb = exe.size ? (exe.size / (1024 * 1024)).toFixed(1) + " MB · " : "";
          downloadMeta.textContent = mb + "Windows 10/11 · 64-bit";
        }
      })
      .catch(function () {
        if (cfg.downloadUrl) {
          setDownloadUrl(cfg.downloadUrl);
        } else {
          setDownloadDisabled();
        }
      });
  } else if (cfg.downloadUrl) {
    setDownloadUrl(cfg.downloadUrl);
  } else {
    setDownloadDisabled();
  }

  // Donations
  var donations = Array.isArray(cfg.donations) ? cfg.donations : [];
  var donateSection = document.getElementById("donar");
  var donateButtons = document.getElementById("donate-buttons");
  if (donations.length > 0 && donateSection && donateButtons) {
    donateSection.classList.remove("hidden");
    ["nav-donate", "footer-donate"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove("hidden");
    });
    donations.forEach(function (item) {
      if (!item || !item.url) return;
      var a = document.createElement("a");
      a.className = "btn btn-primary";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.label || "Donar";
      donateButtons.appendChild(a);
    });
  }

  // Mobile nav
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
      });
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
