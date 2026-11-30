(function () {
  let lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
  const tr = v => (v && typeof v === "object" && "en" in v) ? v[lang] : v;
  const $ = s => document.querySelector(s);

  // Videos can play inside the page only where the host allows YouTube frames.
  const host = location.hostname;
  const EMBED = /(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(host) || location.protocol === "file:";
  const ytUrl = id => "https://www.youtube.com/watch?v=" + id;
  const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11L13 8z"/></svg>';

  const restTxt = r => {
    const u = r.u === "m" ? tr(UI.min) : tr(UI.sec);
    return (r.lo === r.hi ? r.lo : r.lo + "–" + r.hi) + " " + u;
  };

  function media(anim, vid) {
    const id = VIDS[vid];
    let v;
    if (!id) v = "";
    else if (EMBED) v = `<div class="vid"><span class="tag-sm">${tr(UI.video)}</span><button type="button" data-yt="${id}" style="background-image:url(https://i.ytimg.com/vi/${id}/mqdefault.jpg)" aria-label="${tr(UI.tapPlay)}"><span class="play">${PLAY}</span><span class="cap">${tr(UI.tapPlay)}</span></button></div>`;
    else v = `<div class="vid"><span class="tag-sm">${tr(UI.video)}</span><div class="msg"><span>${tr(UI.noEmbed)}</span><a href="${ytUrl(id)}" target="_blank" rel="noopener">${tr(UI.openYt)} ↗</a></div></div>`;
    return `<div class="media"><div class="demo" data-anim="${anim}"><span class="tag-sm">${tr(UI.demo)}</span><div class="figbox"></div></div>${v}</div>`;
  }

  function exItem(e) {
    const second = lang === "ar" ? `<small>${e.name.en}</small>` : "";
    return `<li class="ex">
      <div class="ex-body">
        <div class="ex-top"><div class="ex-name">${tr(e.name)}${second}</div><div class="rx">${tr(e.rx)}</div></div>
        <div class="ex-meta"><span>${tr(UI.start)} <b>${tr(e.start)}</b></span><span>${tr(UI.rest)} <b>${restTxt(e.rest)}</b></span></div>
        <p class="cue">${tr(e.cue)}</p>
        <div class="ex-meta"><span>${tr(UI.progress)}: ${tr(e.prog)}</span></div>
      </div>
      ${media(e.anim, e.vid)}
    </li>`;
  }

  const VIEWS = {
    program() {
      const P = PROGRAM;
      return `<div class="intro"><h2>${tr(P.h)}</h2><p>${tr(P.p)}</p></div>
      <div class="week">${P.week.map(([d, n, c]) => `<div class="${c ? "" : "rest"}"><small>${tr(d)}</small><strong>${tr(n)}</strong>${c ? `<i style="--plate:var(--plate-${c})"></i>` : ""}</div>`).join("")}</div>
      <div class="rules">${P.rules.map(([h, p]) => `<div class="rule"><h4>${tr(h)}</h4><p>${tr(p)}</p></div>`).join("")}</div>
      ${DAYS.map(d => `<article class="day">
        <div class="day-head"><span class="plate" style="--plate:var(--plate-${d.plate})" aria-hidden="true"></span><div><h3>${tr(d.key)}</h3><p>${tr(d.sub)}</p></div></div>
        <ul class="ex-list">${d.ex.map(exItem).join("")}</ul>
        ${d.note ? `<p class="note">${tr(d.note)}</p>` : ""}</article>`).join("")}
      <div class="callout"><strong>${tr(P.exam[0])}</strong><p>${tr(P.exam[1])}</p></div>`;
    },
    lifts() {
      const L = LIFTS, c = L.cols;
      return `<div class="intro"><h2>${tr(L.h)}</h2><p>${tr(L.p)}</p></div>
      <div class="lift-list">${L.rows.map(([anim, vid, n, b, now, s, m6, m12]) => `<article class="lift">
        <div><div class="ex-name">${tr(n)}</div><p class="cue">${tr(b)}</p>
          <dl><div><dt>${tr(c[2])}</dt><dd>${tr(now)}</dd></div><div><dt>${tr(c[3])}</dt><dd>${tr(s)}</dd></div><div><dt>${tr(c[4])}</dt><dd>${tr(m6)}</dd></div><div><dt>${tr(c[5])}</dt><dd class="goal">${tr(m12)}</dd></div></dl></div>
        ${media(anim, vid)}</article>`).join("")}</div>
      <div class="callout"><strong>${tr(L.why[0])}</strong><p>${tr(L.why[1])}</p></div>`;
    },
    skills() {
      const S = SKILLS;
      return `<div class="intro"><h2>${tr(S.h)}</h2><p>${tr(S.p)}</p></div>
      <div class="ladders">${S.list.map(l => `<article class="ladder">
        <div><div class="meta"><h3>${tr(l.name)}</h3><span class="tag">${tr(l.when)}</span></div>
        <ol>${l.steps.map(([a, b]) => `<li><div>${tr(a)}<span>${tr(b)}</span></div></li>`).join("")}</ol></div>
        ${media(l.anim, l.vid)}</article>`).join("")}</div>`;
    },
    posture() {
      const P = POSTURE;
      return `<div class="intro"><h2>${tr(P.h)}</h2><p>${tr(P.p)}</p></div>
      <div class="callout"><strong>${tr(P.warn[0])}</strong><p>${tr(P.warn[1])}</p></div>
      <article class="day"><div class="day-head"><span class="plate" style="--plate:var(--accent)" aria-hidden="true"></span><div><h3>${tr(P.day[0])}</h3><p>${tr(P.day[1])}</p></div></div>
      <ul class="ex-list">${P.list.map(([anim, vid, n, rx, fix, cue]) => `<li class="ex"><div class="ex-body">
        <div class="ex-top"><div class="ex-name">${tr(n)}${lang === "ar" ? `<small>${n.en}</small>` : ""}</div><div class="rx">${tr(rx)}</div></div>
        <div class="ex-meta"><span>${tr(UI.fixes)} <b>${tr(fix)}</b></span></div><p class="cue">${tr(cue)}</p></div>
        ${media(anim, vid)}</li>`).join("")}</ul></article>
      <div class="rules">${P.tips.map(([h, p]) => `<div class="rule"><h4>${tr(h)}</h4><p>${tr(p)}</p></div>`).join("")}</div>`;
    },
    nutrition() {
      const N = NUTRITION;
      const macro = `<div class="macro">${N.macro.map(([a, b, c]) => `<div><small>${tr(a)}</small><strong>${tr(b)}</strong><span>${tr(c)}</span></div>`).join("")}</div>`;
      return `<div class="intro"><h2>${tr(N.h)}</h2><p>${tr(N.p)}</p></div>
      <div class="modules">${N.modules.map((m, i) => `<article class="module"><div class="mhead"><span class="mno">${tr(N.mod)} ${String(i + 1).padStart(2, "0")}</span><h3>${tr(m.t)}</h3></div>${m[lang].replace("MACRO", macro)}</article>`).join("")}</div>`;
    }
  };
  const ORDER = ["program", "lifts", "skills", "posture", "nutrition"];

  function current() { const v = location.hash.slice(1); return ORDER.includes(v) ? v : "program"; }

  function renderChrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-t]").forEach(el => { el.innerHTML = tr(UI[el.dataset.t]); });
    $("#lang").textContent = tr(UI.langBtn);
    $("#lang").setAttribute("lang", lang === "ar" ? "en" : "ar");
    $("#stats").innerHTML = UI.stats.map(([k, v]) => `<span>${tr(k)} <b>${tr(v)}</b></span>`).join("");
    const v = current();
    $("#tabs").innerHTML = ORDER.map(k => `<a href="#${k}"${k === v ? ' aria-current="page"' : ""}>${tr(UI.tabs[k])}</a>`).join("");
    const off = $("#offline"); off.textContent = tr(UI.offlineReady);
    const ins = $("#install"); ins.textContent = tr(UI.install);
  }

  function renderView() {
    const v = current();
    $("#main").innerHTML = `<section class="view">${VIEWS[v]()}</section>`;
    document.querySelectorAll("#tabs a").forEach(a => a.getAttribute("href") === "#" + v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    document.querySelectorAll(".demo").forEach(d => Anim.mount(d.querySelector(".figbox"), d.dataset.anim));
  }

  function render() { renderChrome(); renderView(); }

  document.addEventListener("click", e => {
    const b = e.target.closest("button[data-yt]");
    if (b) {
      const box = b.parentElement, m = box.parentElement, id = b.dataset.yt;
      if (!navigator.onLine) { box.innerHTML = `<div class="msg"><span>${tr(UI.offlineVid)}</span></div>`; return; }
      document.querySelectorAll(".media.playing").forEach(x => { if (x !== m) { x.classList.remove("playing"); const f = x.querySelector("iframe"); if (f) f.remove(); } });
      m.classList.add("playing");
      box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="Exercise video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      return;
    }
    if (e.target.closest("#lang")) {
      lang = lang === "en" ? "ar" : "en";
      try { localStorage.setItem("lang", lang); } catch (err) {}
      render();
    }
  });
  window.addEventListener("hashchange", () => { renderChrome(); renderView(); window.scrollTo(0, 0); });

  render();

  // Offline support and iPhone install hint
  const standalone = window.navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  if (iOS && !standalone && EMBED) $("#install").hidden = false;
  if ("serviceWorker" in navigator && EMBED && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(() => { $("#offline").hidden = false; }).catch(() => {});
  }
})();
