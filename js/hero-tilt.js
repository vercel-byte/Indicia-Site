(function () {
    'use strict';

    var root = document.documentElement;
    var mockup = document.querySelector('.hero-app-window');
    if (!mockup) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    var bgVideo = document.querySelector('video.hero-bg-image');

    if (bgVideo) {
        if (reduceMotion && reduceMotion.matches) {
            bgVideo.pause();
            bgVideo.removeAttribute('autoplay');
        } else {
            var playPromise = bgVideo.play();
            if (playPromise && playPromise.catch) {
                playPromise.catch(function () {});
            }
        }
    }

    var nav = document.querySelector('.nav');

    function syncNav() {
        if (!nav) return;
        nav.classList.toggle('scrolled', window.pageYOffset > 8);
    }

    syncNav();
    window.addEventListener('scroll', syncNav, { passive: true });

    if (reduceMotion && reduceMotion.matches) {
        root.style.setProperty('--hero-tilt', '0deg');
        return;
    }

    var MAX_TILT = window.innerWidth <= 680 ? 10 : 14;
    var frame = 0;

    function updateTilt() {
        frame = 0;

        var viewport = window.innerHeight || 800;
        var range = Math.max(260, viewport * 0.45);
        var progress = Math.min(1, Math.max(0, window.pageYOffset / range));
        var tilt = (MAX_TILT * (1 - progress)).toFixed(2);

        root.style.setProperty('--hero-tilt', tilt + 'deg');
    }

    function onScroll() {
        if (frame) return;
        frame = window.requestAnimationFrame(updateTilt);
    }

    function onResize() {
        MAX_TILT = window.innerWidth <= 680 ? 10 : 14;
        onScroll();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    updateTilt();
})();
