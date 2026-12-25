(() => {
  let d = window.SITE;
  const pv = location.search.includes("preview");
  if (pv)
    try {
      d = upgrade(JSON.parse(localStorage.getItem("amir-draft3")), d);
    } catch (e) {}
  window.DATA = d;
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text, parent) => {
    const x = document.createElement(tag);
    if (cls) x.className = cls;
    if (text) x.textContent = text;
    if (parent) parent.append(x);
    return x;
  };
  const set = (x, v, type) => {
    if (type == "l") {
      x.style.setProperty("--level", (parseInt(v) || 0) + "%");
      return;
    }
    x.hidden = !v;
    if (type == "r") {
      x.textContent = "";
      String(v)
        .split("\n")
        .forEach((line, i) => {
          if (i) el("br", "", "", x);
          line
            .split("*")
            .forEach((p, j) => p && (j % 2 ? el("em", "", p, x) : x.append(p)));
        });
      return;
    }
    const n =
      x.children.length &&
      [...x.childNodes].find((c) => c.nodeType == 3 && c.textContent.trim());
    if (n) n.textContent = v + " ";
    else x.textContent = v;
  };
  const safe = (u) => (/^(https?:\/\/|media\/)/i.test(u || "") ? u : "");
  window.mediaEl = (src, alt) => {
    src = safe(src);
    if (!src) return null;
    const yt = src.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
    const x = el(
      yt ? "iframe" : /\.(mp4|webm|mov|ogg)($|\?)/i.test(src) ? "video" : "img",
      "media",
    );
    if (yt) {
      x.src = "https://www.youtube-nocookie.com/embed/" + yt[1];
      x.allowFullscreen = true;
      x.title = alt;
    } else {
      x.src = src;
      x.alt = alt;
      if (x.tagName == "VIDEO") {
        x.controls = true;
        x.playsInline = true;
        x.preload = "metadata";
      }
    }
    if (src.startsWith("media/")) x.dataset.m = src;
    return x;
  };
  for (const [id, , root, fields, lists] of SCHEMA) {
    const r = root ? $(root) : document,
      s = d.sections[id];
    if (!r) continue;
    fields.forEach(([, sel, type], i) =>
      $$(sel, r).forEach((x) => set(x, s.f[i], type)),
    );
    lists.forEach(([, cont, item, sub], li) => {
      const c = $(cont, r),
        old = $$(":scope>" + item, c);
      if (!old.length) return;
      const mark = document.createComment("");
      old[0].before(mark);
      old.forEach((x) => x.remove());
      s.l[li].forEach((row) => {
        const x = old[0].cloneNode(true);
        sub.forEach(([, sel, type], i) =>
          set(sel ? $(sel, x) : x, row[i], type),
        );
        mark.before(x);
      });
    });
  }
  const list = $(".service-list");
  list.textContent = "";
  d.services.forEach((s) => {
    const a = el("article", "svc reveal", "", list);
    const m = mediaEl(s.media, s.title);
    if (m) a.append(m);
    el("i", "", s.icon || "◆", a);
    el("h3", "", s.title, a);
    el("p", "", s.text, a);
    const ul = el("ul", "", "", a);
    (s.points || "")
      .split("\n")
      .filter(Boolean)
      .forEach((p) => el("li", "", p, ul));
    if (s.price) el("b", "price", s.price, a);
    el("a", "btn", s.button || "Enquire", a).href = "#contact";
    a.lastChild.onclick = () => ($("select[name=service]").value = s.title);
  });
  const sel = $("select[name=service]");
  sel.length = 1;
  [...d.services.map((s) => s.title), "Something else"].forEach((t) =>
    sel.add(new Option(t)),
  );
  const track = $("#carouselTrack"),
    tpl = $$(".work-card", track);
  track.textContent = "";
  d.works.forEach((w) => {
    const c = el("article", "work-card", "", track),
      art = el("div", "work-art art-software", "", c),
      m = mediaEl(w.media, w.title);
    if (m) {
      m.style.setProperty("--zoom", (w.size || 100) / 100);
      art.append(m);
    } else if (w.sample !== "" && tpl[w.sample])
      art.replaceWith(tpl[w.sample].querySelector(".work-art").cloneNode(true));
    else el("h3", "", w.title, art);
    if (!(w.title || w.category || w.text || w.link)) return;
    const cap = el("div", "work-caption", "", c),
      t = el("div", "", "", cap);
    el("small", "", w.category, t);
    el("h3", "", w.title, t);
    el("p", "", w.text, t);
    if (safe(w.link)) {
      const a = el("a", "", "↗", cap);
      a.href = w.link;
      a.target = "_blank";
      a.rel = "noopener";
    }
  });
  const q = $("#quoteGrid");
  d.testimonials.forEach((t) => {
    const f = el("figure", "reveal", "", q),
      stars = Math.max(0, Math.min(5, +t.rating || 0));
    if (stars) {
      const r = el(
        "div",
        "stars",
        "★".repeat(stars) + "☆".repeat(5 - stars),
        f,
      );
      r.setAttribute("aria-label", stars + " out of 5");
    }
    el("blockquote", "", t.quote, f);
    if (t.project) el("span", "deal", "🤝 " + t.project, f);
    const c = el("figcaption", "", "", f),
      m = mediaEl(t.media, t.name);
    if (m) c.append(m);
    else el("i", "avatar", (t.name || "?")[0].toUpperCase(), c);
    const who = el("div", "", "", c);
    el("b", "", t.name, who);
    el("small", "", [t.role, t.date].filter(Boolean).join(" · "), who);
  });
  const tabs = $(".skill-tabs"),
    host = $("#creative").parentNode,
    first = $("#creative"),
    mark = el("span");
  first.before(mark);
  $$(".skill-panel").forEach((p) => p.remove());
  tabs.textContent = "";
  d.tabs.forEach((t, i) => {
    const b = el(
      "button",
      "skill-tab" + (i ? "" : " active"),
      t.name + " ",
      tabs,
    );
    b.dataset.panel = "tab" + i;
    el("span", "", String(i + 1).padStart(2, "0"), b);
    const p = el("div", "skill-panel" + (i ? "" : " active"));
    p.id = "tab" + i;
    mark.before(p);
    el("small", "", t.kicker, p);
    el("h3", "", t.title, p);
    (t.skills || []).forEach((k) => {
      const r = el("div", "skill", "", p),
        h = el("div", "", "", r);
      el("b", "", k.name, h);
      el("span", "", k.text, h);
      if (k.level !== "")
        el("i", "", "", r).style.setProperty(
          "--level",
          Math.min(100, parseInt(k.level) || 0) + "%",
        );
    });
  });
  const base = { instagram: 1, facebook: 1, threads: 1, x: 1 };
  $$(".socials").forEach((box) => {
    box.textContent = "";
    for (const k in ICONS) {
      let u =
        d.socials[k] ||
        (k == "whatsapp" && d.whatsapp
          ? "https://wa.me/" + d.whatsapp.replace(/\D/g, "")
          : "");
      if (u && !/^https?:\/\//i.test(u)) u = "https://" + u;
      if (!u && !base[k]) continue;
      const a = el("a", "so-" + k, "", box);
      a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg>`;
      a.title = k;
      a.setAttribute("aria-label", k);
      if (u) {
        a.href = u;
        a.target = "_blank";
        a.rel = "noopener";
      }
    }
  });
  d.services.forEach(
    (s) =>
      (el("a", "", s.title, el("li", "", "", $("#footServices"))).href =
        "#services"),
  );
  const photo = (src, box, replace) => {
    const m = mediaEl(src, "Amir");
    if (!m) return;
    if (replace) box.replaceWith(m);
    else box.prepend(m);
    return m;
  };
  photo(d.aboutMedia, $(".about-heading"))?.classList.add("portrait");
  photo(d.heroMedia, $(".monogram"), 1)?.classList.add("hero-photo");
  d.custom.forEach((c) => {
    const s = el("section", "section custom", "", null);
    s.id = c.key;
    const w = el("div", "wrap", "", s);
    el("h2", "", c.title, w);
    el("p", "", c.text, w);
    const m = mediaEl(c.media, c.title);
    if (m) w.append(m);
    $("main").append(s);
  });
  d.order.forEach((id) => {
    const s =
      id.startsWith("c") && id != "contact"
        ? document.getElementById(id)
        : $(SCHEMA.find((x) => x[0] == id)[2]);
    if (s) {
      $("main").append(s);
      s.hidden =
        d.hidden.includes(id) ||
        (id == "work" && !d.works.length) ||
        (id == "services" && !d.services.length);
    }
  });
  $$("a.nav-link").forEach((a) => {
    const t = $(a.getAttribute("href"));
    if (t?.hidden) a.parentNode.hidden = true;
  });
  $$("a.nav-link").forEach((a) => {
    const h = a.getAttribute("href");
    if (!a.parentNode.hidden && !a.hidden && h != "#home")
      el("a", "", a.textContent, el("li", "", "", $("#footNav"))).href = h;
  });
  const box = el("dialog", "lightbox", "", document.body),
    big = el("img", "", "", box),
    cap = el("p", "", "", box);
  el("button", "", "Close ✕", box);
  box.onclick = (e) => {
    if (e.target != big) box.close();
  };
  track.onclick = (e) => {
    const i = e.target.closest("img.media");
    if (!i) return;
    big.src = i.src;
    big.alt = i.alt;
    cap.textContent =
      i.closest(".work-card").querySelector(".work-caption p")?.textContent ||
      "";
    box.showModal();
  };
  document.documentElement.style.setProperty("--blue", d.accent);
  for (const k in d.sizes)
    document.documentElement.style.setProperty(
      "--s-" + k,
      d.sizes[k] + (k == "about" ? "%" : "px"),
    );
  if (safe(d.logo))
    $$(".logo").forEach((i) => {
      i.src = d.logo;
      if (d.logo.startsWith("media/")) i.dataset.m = d.logo;
    });
  $(".empty").hidden = !!d.testimonials.length;
  $$(".skill-tab").forEach((t) => {
    if (t.hidden) document.getElementById(t.dataset.panel).hidden = true;
  });
  if (pv) {
    const r = indexedDB.open("amir-media", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("m");
    r.onsuccess = () =>
      $$("[data-m]").forEach((x) => {
        const g = r.result.transaction("m").objectStore("m").get(x.dataset.m);
        g.onsuccess = () => {
          if (g.result) x.src = URL.createObjectURL(g.result);
        };
      });
  }
})();
