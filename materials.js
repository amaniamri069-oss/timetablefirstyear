// Student side: shows notes and downloadable files per module for the selected class.
(function () {
  var box = document.getElementById("materials");
  if (!box || !window.sb) return;

  var seq = 0;

  function currentClassId() {
    var ids = window.CLASS_LIST.map(function (c) { return c.id; });
    var fromHash = (location.hash || "").replace("#", "");
    if (ids.indexOf(fromHash) >= 0) return fromHash;
    var saved = null;
    try { saved = localStorage.getItem("firstYearClass"); } catch (e) {}
    return ids.indexOf(saved) >= 0 ? saved : ids[0];
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function header() {
    var wrap = document.createDocumentFragment();
    wrap.appendChild(el("h2", "section-title", "Notes and materials"));
    wrap.appendChild(el("p", "mat-help", "Open a module to read the notes or download the files posted by your class representative."));
    return wrap;
  }

  function fmtDate(iso) {
    return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  }

  function publicUrl(path) {
    return window.sb.storage.from(window.MATERIALS_BUCKET).getPublicUrl(path).data.publicUrl;
  }

  async function download(m, btn) {
    btn.disabled = true;
    try {
      var res = await fetch(publicUrl(m.file_path));
      if (!res.ok) throw new Error("download failed");
      var blob = await res.blob();
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = m.file_name || "material";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    } catch (e) {
      window.open(publicUrl(m.file_path), "_blank", "noopener");
    } finally {
      btn.disabled = false;
    }
  }

  async function render() {
    var my = ++seq;
    var cid = currentClassId();
    var cls = window.classById(cid);
    box.textContent = "";
    box.appendChild(header());
    box.appendChild(el("p", "mat-status", "Loading…"));

    var res;
    try {
      res = await window.sb.from("materials").select("*").eq("class_id", cid).order("created_at", { ascending: false });
    } catch (e) {
      res = { error: e };
    }
    if (my !== seq) return;

    box.textContent = "";
    box.appendChild(header());
    if (res.error) {
      box.appendChild(el("p", "mat-status", "Notes could not be loaded. Please try again later."));
      return;
    }

    var rows = res.data || [];
    cls.modules.forEach(function (mod) {
      var code = mod[0], name = mod[1];
      var items = rows.filter(function (r) { return r.course_code === code; });
      var det = el("details", "glass mat-module");
      var sum = el("summary", "mat-toggle");
      sum.appendChild(el("span", null, name));
      sum.appendChild(el("span", "mat-count", items.length === 1 ? "1 item" : items.length + " items"));
      det.appendChild(sum);
      if (!items.length) det.appendChild(el("p", "mat-empty", "Nothing posted for this module yet."));
      items.forEach(function (m) {
        var item = el("article", "mat-item");
        item.appendChild(el("h3", null, m.title));
        item.appendChild(el("p", "mat-meta", fmtDate(m.created_at)));
        if (m.body) item.appendChild(el("p", "mat-body", m.body));
        if (m.file_path) {
          var btn = el("button", "mat-download", "Download " + (m.file_name || "file"));
          btn.type = "button";
          btn.addEventListener("click", function () { download(m, btn); });
          item.appendChild(btn);
        }
        det.appendChild(item);
      });
      box.appendChild(det);
    });
  }

  window.addEventListener("hashchange", render);
  render();
})();
