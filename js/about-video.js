// The promo video on About: starts once, muted, when it scrolls into view. Nothing plays (or downloads, preload="none") for people who
// ask for reduced motion or data saving, or when the browser refuses autoplay: the poster and the native controls remain.
(function () {
  const video = document.getElementById('aboutVideo');
  if (!video) return;
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saving = navigator.connection && navigator.connection.saveData;
  if (still || saving || !('IntersectionObserver' in window)) return;
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    seen.disconnect();
    video.muted = true;
    const started = video.play();
    if (started) started.catch(() => {});
  }, { threshold: 0.5 });
  seen.observe(video);
})();
