/* ==========================================================================
   Controlador de Intro Cinemático (5 segundos con ICO.jpeg)
   ========================================================================== */

(function () {
    const INTRO_DURATION_MS = 4800; // 4.8s + 0.65s transición de salida ≈ 5.45s
    let progressTimer = null;
    let finishTimer = null;

    function clearTimers() {
        if (progressTimer) {
            cancelAnimationFrame(progressTimer);
            progressTimer = null;
        }
        if (finishTimer) {
            clearTimeout(finishTimer);
            finishTimer = null;
        }
    }

    function hideIntro() {
        const overlay = document.getElementById('splash-intro');
        if (!overlay) return;
        clearTimers();
        overlay.classList.add('is-hidden');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
    }

    function startIntro() {
        const overlay = document.getElementById('splash-intro');
        const bar = document.getElementById('splash-progress-bar');
        const statusText = document.getElementById('splash-status-text');
        if (!overlay || !bar) return;

        clearTimers();
        overlay.classList.remove('is-hidden');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('overflow-hidden');
        bar.style.width = '0%';

        const startTime = performance.now();

        function tick(now) {
            const elapsed = now - startTime;
            const ratio = Math.min(elapsed / INTRO_DURATION_MS, 1);
            bar.style.width = `${Math.round(ratio * 100)}%`;

            if (statusText) {
                if (ratio < 0.35) {
                    statusText.textContent = 'Descodificando la lógica del sonido...';
                } else if (ratio < 0.72) {
                    statusText.textContent = 'Cargando 34 herramientas de Smart Music Lab...';
                } else {
                    statusText.textContent = 'Preparando tu experiencia académica...';
                }
            }

            if (ratio < 1) {
                progressTimer = requestAnimationFrame(tick);
            }
        }

        progressTimer = requestAnimationFrame(tick);
        finishTimer = setTimeout(hideIntro, INTRO_DURATION_MS);
    }

    document.addEventListener('DOMContentLoaded', startIntro);

    window.replayIntro = startIntro;
})();
