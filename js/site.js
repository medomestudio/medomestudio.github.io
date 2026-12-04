/* MeDoMe Studio — page behaviour. You shouldn't need to edit this file. */
(function () {
  "use strict";

  var work = window.WORK || [];
  var grid = document.getElementById("grid");
  var modal = document.getElementById("modal");
  var lastFocus = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function tagList(tags, extra) {
    var ul = el("ul", "tags" + (extra ? " " + extra : ""));
    (tags || []).forEach(function (t) { ul.appendChild(el("li", null, t)); });
    return ul;
  }

  // Turn a Google Drive, YouTube or Instagram link into a player link,
  // its shape (wide or tall) and a cover picture.
  function videoInfo(url) {
    var m;
    if (!url) return null;
    if ((m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]+)/))) {
      return { src: "https://drive.google.com/file/d/" + m[1] + "/preview", tall: false,
               thumb: "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w1600" };
    }
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/))) {
      return { src: "https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0&modestbranding=1&playsinline=1",
               tall: /shorts\//.test(url),
               thumb: "https://i.ytimg.com/vi/" + m[1] + "/maxresdefault.jpg",
               thumb2: "https://i.ytimg.com/vi/" + m[1] + "/hqdefault.jpg" };
    }
    if ((m = url.match(/instagram\.com\/(reel|p|tv)\/([\w-]+)/))) {
      return { src: "https://www.instagram.com/" + m[1] + "/" + m[2] + "/embed/", tall: true, ig: true, thumb: "" };
    }
    return { src: url, tall: false, thumb: "" };
  }

  // ── Work grid ────────────────────────────────────────────────
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cards = [];
  function ratioOf(r) {
    var wh = String(r).split(/[:/x]/).map(Number);
    return (wh[0] / wh[1]) || 16 / 9;
  }
  var clips = [];
  work.forEach(function (item, i) {
    var li = el("li", "card");
    var btn = el("button", "card__btn");
    btn.type = "button";
    btn.setAttribute("aria-label", (item.image ? "View " : "Play ") + item.client + ", " + item.title);

    var media = el("div", "card__media");
    media.setAttribute("data-focus", "");
    var first = videoInfo(((item.videos || [])[0] || {}).url);
    // the card keeps the work's own shape: wide, square or portrait
    // (very tall videos are shown as 4:5 on the card so one card doesn't take over the page)
    var cr = ratioOf(item.coverRatio || (item.image && item.ratio) || ((item.videos || [])[0] || {}).ratio || (first && first.tall ? "9:16" : "16:9"));
    cr = Math.max(0.8, Math.min(cr, 16 / 9));
    media.style.setProperty("--cr", cr);
    li.dataset.ratio = cr;
    var cover = item.still || item.image || (first && first.thumb);
    if (cover) {
      var img = el("img");
      img.src = cover;
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      if (!item.still && first && first.thumb2) {
        // some YouTube videos have no large cover; fall back to the smaller one
        img.addEventListener("load", function () { if (img.naturalWidth < 200) img.src = first.thumb2; });
        img.addEventListener("error", function () { img.src = first.thumb2; }, { once: true });
      }
      media.appendChild(img);
    } else {
      var ph = el("div", "ph");
      ph.appendChild(el("span", "ph__client", item.client));
      ph.appendChild(el("span", "ph__title", item.title));
      media.appendChild(ph);
    }
    // Optional short silent clip that plays over the cover (see work.js: preview)
    if (item.preview && !calm) {
      var clip = document.createElement("video");
      clip.className = "card__clip";
      clip.src = item.preview;
      clip.muted = true; clip.loop = true; clip.playsInline = true;
      clip.setAttribute("muted", ""); clip.setAttribute("playsinline", "");
      clip.preload = "none";
      clip.setAttribute("aria-hidden", "true");
      media.appendChild(clip);
      clips.push({ card: btn, clip: clip, media: media });
    }
    if (!item.image) media.appendChild(el("span", "play"));
    media.appendChild(tagList(item.tags));

    var cap = el("div", "card__caption");
    cap.appendChild(el("span", "card__client", item.client));
    cap.appendChild(el("span", "card__title", item.title));

    btn.appendChild(media);
    btn.appendChild(cap);
    btn.addEventListener("click", function () { openModal(i); });
    li.appendChild(btn);
    cards.push(li);
  });

  // Lay the cards out in columns, each card going to the shortest column,
  // so cards of different shapes stack neatly (two columns on laptop, one on phone).
  var twoCols = window.matchMedia("(min-width: 761px)");
  function layout() {
    var n = twoCols.matches ? 2 : 1, cols = [], heights = [];
    grid.innerHTML = "";
    for (var c = 0; c < n; c++) {
      cols.push(grid.appendChild(el("ul", "grid__col")));
      heights.push(0);
    }
    cards.forEach(function (li) {
      var k = heights.indexOf(Math.min.apply(null, heights));
      cols[k].appendChild(li);
      heights[k] += 1 / Number(li.dataset.ratio) + 0.12;
    });
  }
  layout();
  if (twoCols.addEventListener) twoCols.addEventListener("change", layout);
  else if (twoCols.addListener) twoCols.addListener(layout);

  // ── Preview clips: play on hover (laptop) or while centred on screen (phone) ──
  function playClip(c) {
    c.media.classList.add("is-playing");
    var p = c.clip.play();
    if (p && p.catch) p.catch(function () { c.media.classList.remove("is-playing"); });
  }
  function stopClip(c) { c.clip.pause(); c.media.classList.remove("is-playing"); }
  if (clips.length) {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      clips.forEach(function (c) {
        c.card.addEventListener("mouseenter", function () { playClip(c); });
        c.card.addEventListener("mouseleave", function () { stopClip(c); });
        c.card.addEventListener("focus", function () { playClip(c); });
        c.card.addEventListener("blur", function () { stopClip(c); });
      });
    } else if ("IntersectionObserver" in window) {
      var clipIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var c = clips.filter(function (x) { return x.media === en.target; })[0];
          if (en.isIntersecting) playClip(c); else stopClip(c);
        });
      }, { rootMargin: "-35% 0px -35% 0px" });
      clips.forEach(function (c) { clipIO.observe(c.media); });
    }
  }

  // ── Modal ────────────────────────────────────────────────────
  var box = modal.querySelector(".modal__box");

  function showVideo(item, n) {
    var media = document.getElementById("modal-media");
    media.innerHTML = "";
    if (item.image) {
      // an illustration: show the picture itself, in its own shape
      var ir = ratioOf(item.ratio || "1:1");
      box.style.setProperty("--r", ir);
      box.classList.toggle("is-tall", ir < 1);
      box.classList.remove("is-ig");
      var pic = el("img", "modal__img");
      pic.src = item.image;
      pic.alt = item.title;
      media.appendChild(pic);
      return;
    }
    var v = (item.videos || [])[n];
    var info = v && videoInfo(v.url);
    var r = ratioOf((v && v.ratio) || (info && info.tall ? "9:16" : "16:9"));
    box.style.setProperty("--r", r);
    box.classList.toggle("is-tall", r < 1);
    box.classList.toggle("is-ig", !!(info && info.ig));
    if (info) {
      var f = document.createElement("iframe");
      f.src = info.src;
      f.title = item.client + ", " + item.title + (v.label ? ", " + v.label : "");
      f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
      f.setAttribute("allowfullscreen", "");
      media.appendChild(f);
    } else {
      media.appendChild(el("div", "modal__soon", "The video will be added here."));
    }
    var parts = document.getElementById("modal-parts");
    parts.querySelectorAll("button").forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === n)); });
  }

  function openModal(i) {
    var item = work[i];
    lastFocus = document.activeElement;
    var parts = document.getElementById("modal-parts");
    parts.innerHTML = "";
    var vids = item.videos || [];
    parts.hidden = vids.length < 2;
    if (vids.length > 1) {
      vids.forEach(function (v, k) {
        var b = el("button", null, v.label || "Video " + (k + 1));
        b.type = "button";
        b.addEventListener("click", function () { showVideo(item, k); });
        parts.appendChild(b);
      });
    }
    showVideo(item, 0);
    document.getElementById("modal-client").textContent = item.client;
    document.getElementById("modal-title").textContent = item.title;
    var role = document.getElementById("modal-role");
    role.textContent = item.role || "";
    role.hidden = !item.role;
    var tags = document.getElementById("modal-tags");
    tags.replaceWith(tagList(item.tags, "tags--plain"));
    document.querySelector(".modal__meta ul").id = "modal-tags";

    modal.hidden = false;
    document.body.classList.add("no-scroll");
    modal.querySelector(".modal__close").focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.getElementById("modal-media").innerHTML = ""; // stops the video
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }

  modal.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  // ── Header gets a soft background once you scroll ────────────
  var top = document.querySelector(".top");
  function onScroll() { top.classList.toggle("is-scrolled", window.scrollY > 12); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ── Playhead along the top: fills as you scroll ─────────────
  var scrub = document.querySelector(".scrub");
  function onProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    scrub.style.setProperty("--p", p.toFixed(4));
    scrub.style.setProperty("--show", p > 0.005 ? 1 : 0);
  }
  window.addEventListener("scroll", onProgress, { passive: true });
  window.addEventListener("resize", onProgress);
  onProgress();

  // ── Things come into focus as you reach them ─────────────────
  var reveal = document.querySelectorAll(".hero, .card, .service");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        // add when it comes on screen, remove when it leaves, so it refocuses every time
        en.target.classList.toggle("in", en.isIntersecting);
      });
    }, { rootMargin: "-6% 0px -10% 0px", threshold: 0.15 });
    reveal.forEach(function (n) { io.observe(n); });
  } else {
    reveal.forEach(function (n) { n.classList.add("in"); });
  }

  // ── Autofocus frame: glides to what you hover (or what's centred
  //    on screen while scrolling), like a camera finding focus ──────
  var af = document.querySelector(".af");
  var targets = Array.prototype.slice.call(document.querySelectorAll("[data-focus]"));
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var current = null, hovered = null, settleTimer = null, lockTimer = null;

  function place(target) {
    if (!target) { af.classList.remove("on"); current = null; return; }
    var r = target.getBoundingClientRect();
    var pad = target.classList.contains("frame") ? 0 : 10;
    af.style.setProperty("--x", (r.left + window.scrollX - pad) + "px");
    af.style.setProperty("--y", (r.top + window.scrollY - pad) + "px");
    af.style.setProperty("--w", (r.width + pad * 2) + "px");
    af.style.setProperty("--h", (r.height + pad * 2) + "px");
    af.classList.add("on");
    // on the intro the drawn hands do the framing, so the corner marks step aside
    af.classList.toggle("is-hero", target.classList.contains("frame"));
    if (target !== current) {
      current = target;
      af.classList.remove("lock");
      clearTimeout(lockTimer);
      lockTimer = setTimeout(function () { af.classList.add("lock"); }, 480);
    }
  }

  function centred() {
    var mid = window.innerHeight / 2, best = null, bestD = Infinity;
    targets.forEach(function (t) {
      var r = t.getBoundingClientRect();
      if (r.bottom < 60 || r.top > window.innerHeight) return;
      var d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bestD) { bestD = d; best = t; }
    });
    return best;
  }

  if (canHover) {
    targets.forEach(function (t) {
      t.addEventListener("mouseenter", function () { hovered = t; place(t); });
      t.addEventListener("mouseleave", function () {
        if (hovered === t) hovered = null;
        clearTimeout(settleTimer);
        settleTimer = setTimeout(function () { if (!hovered) place(centred()); }, 900);
      });
    });
  }
  window.addEventListener("scroll", function () {
    if (hovered) return;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(function () { place(centred()); }, 140);
  }, { passive: true });
  window.addEventListener("resize", function () { place(hovered || current || centred()); });
  window.addEventListener("load", function () { place(hovered || current || centred()); });
  setTimeout(function () { place(centred()); }, 350);

  // ── Year in footer ───────────────────────────────────────────
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
