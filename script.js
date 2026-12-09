/* script.js: makes the numbers live. You do not need to edit this file. */
(function () {
  "use strict";

  const C = window.SITE_CONFIG;
  if (!C) { return; }   // config.js did not load, so do nothing

  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Fill the page from config.js ---------- */
  $("youtube").href = C.youtube.url;
  $("youtube-handle").textContent = C.youtube.handle;
  $("instagram").href = C.instagram.url;
  $("instagram-handle").textContent = C.instagram.handle;
  $("contact").href = "mailto:" + C.email;

  const since = new Date(C.startDate + "T00:00:00Z");
  $("since-date").setAttribute("datetime", C.startDate);
  $("since-date").textContent = since.toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  });

  /* ---------- 2. Count-up animation ---------- */
  function format(n) {
    return Math.round(n).toLocaleString(C.numberLocale || "en-IN");
  }

  // Smoothly counts a number from what it shows now to the new value.
  function showNumber(el, target) {
    if (typeof target !== "number" || isNaN(target)) { return; }
    const from = Number(el.dataset.value || 0);
    el.dataset.value = target;
    cancelAnimationFrame(el._frame);

    if (reduceMotion || from === target) {
      el.textContent = format(target);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);          // starts fast, ends slow
      el.textContent = format(from + (target - from) * eased);
      if (t < 1) { el._frame = requestAnimationFrame(step); }
    }
    el._frame = requestAnimationFrame(step);
  }

  /* ---------- 3. YouTube (live) ---------- */
  const CACHE_KEY = "govind-site-youtube";
  const readCache = () => { try { return JSON.parse(localStorage.getItem(CACHE_KEY)); } catch (e) { return null; } };
  const writeCache = (v) => { try { localStorage.setItem(CACHE_KEY, JSON.stringify(v)); } catch (e) { /* ignore */ } };

  // "Last known value": the last good numbers saved in this browser, else the fallback from config.js
  let ytLast = readCache() || C.youtube.fallback;

  function showYouTube(d) {
    showNumber($("yt-subs"), d.subscribers);
    showNumber($("yt-views"), d.views);
    showNumber($("yt-videos"), d.videos);
  }

  async function refreshYouTube() {
    const key = C.youtube.apiKey;
    if (!key || key.indexOf("PASTE") === 0) { return; }   // no key yet, keep showing the last numbers
    try {
      const url = "https://www.googleapis.com/youtube/v3/channels?part=statistics" +
                  "&forHandle=" + encodeURIComponent(C.youtube.handle) +
                  "&key=" + encodeURIComponent(key);
      const res = await fetch(url);
      if (!res.ok) { throw new Error("HTTP " + res.status); }
      const data = await res.json();
      const s = data.items && data.items[0] && data.items[0].statistics;
      if (!s) { throw new Error("Channel not found"); }

      ytLast = {
        subscribers: s.hiddenSubscriberCount ? ytLast.subscribers : Number(s.subscriberCount),
        views: Number(s.viewCount),
        videos: Number(s.videoCount)
      };
      writeCache(ytLast);
      showYouTube(ytLast);
    } catch (err) {
      console.warn("YouTube update failed, keeping the last numbers.", err);
    }
  }

  /* ---------- 4. Instagram (typed in config.js, or live later) ---------- */
  function showInstagram(d) {
    showNumber($("ig-followers"), d.followers);
    showNumber($("ig-posts"), d.posts);
  }

  async function refreshInstagram() {
    const g = C.instagram.graphApi;
    if (!g || !g.enabled) { return; }                     // optional feature is off
    try {
      const url = "https://graph.facebook.com/" + g.version + "/" + g.userId +
                  "?fields=followers_count,media_count&access_token=" + encodeURIComponent(g.accessToken);
      const res = await fetch(url);
      if (!res.ok) { throw new Error("HTTP " + res.status); }
      const data = await res.json();
      showInstagram({ followers: data.followers_count, posts: data.media_count });
    } catch (err) {
      console.warn("Instagram update failed, keeping the last numbers.", err);
    }
  }

  /* ---------- 5. Start everything ---------- */
  showYouTube(ytLast);
  showInstagram(C.instagram);
  refreshYouTube();
  refreshInstagram();

  // Refresh every minute, but only while the page is open on screen (saves your free API quota)
  setInterval(function () {
    if (document.hidden) { return; }
    refreshYouTube();
    refreshInstagram();
  }, (C.refreshSeconds || 60) * 1000);
})();
