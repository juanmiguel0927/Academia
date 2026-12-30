/* ==========================================================================
   Controlador Principal: Secciones, Quiz, FAQ, Testimonios, WhatsApp, Lab, PWA
   ========================================================================== */

(function () {
    const state = {
        activePage: 'inicio',
        activeCategory: 'Todas',
        activeLevelFilter: 'Todos',
        searchQuery: '',
        selectedCountry: { name: 'Colombia', code: '+57', flag: '🇨🇴' },
        quizStep: 0,
        quizScores: [],
        quizModality: 'Virtual Global',
        favorites: JSON.parse(localStorage.getItem('academia-lab-favorites') || '[]'),
        deferredInstallPrompt: null
    };

    const BADGE_CLASSES = {
        emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-500/30',
        indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 border-indigo-200/70 dark:border-indigo-500/30',
        amber: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300 border-amber-200/70 dark:border-amber-500/30',
        rose: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300 border-rose-200/70 dark:border-rose-500/30',
        sky: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300 border-sky-200/70 dark:border-sky-500/30',
        violet: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300 border-violet-200/70 dark:border-violet-500/30'
    };

    const LEVEL_BADGE_MAP = {
        Iniciación: BADGE_CLASSES.emerald,
        Básico: BADGE_CLASSES.indigo,
        Intermedio: BADGE_CLASSES.amber,
        Avanzado: BADGE_CLASSES.rose,
        Todos: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700'
    };

    /* ----------------------------------------------------------------------
       1. Utilidades: WhatsApp & PWA Service Worker
       ---------------------------------------------------------------------- */
    function openWhatsApp(customMessage, tag) {
        const number = (window.ACADEMIA_DATA?.config?.whatsappNumber || '573000000000').replace(/\D/g, '');
        const prefix = tag ? `🎼 [ACADEMIA JMR • ${tag}] ` : '🎼 [ACADEMIA JMR] ';
        const body =
            customMessage ||
            'Hola Juan Miguel, me gustaría recibir información sobre tus programas de formación musical y Smart Music Lab.';
        const text = encodeURIComponent(`${prefix}${body}`);
        window.open(`https://wa.me/${number}?text=${text}`, '_blank', 'noopener,noreferrer');
    }

    function registerPWA() {
        if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        }

        const installBtn = document.getElementById('pwa-install-btn');
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            state.deferredInstallPrompt = e;
            if (installBtn) installBtn.classList.remove('hidden');
        });

        window.addEventListener('appinstalled', () => {
            state.deferredInstallPrompt = null;
            if (installBtn) installBtn.classList.add('hidden');
        });

        if (installBtn) {
            installBtn.addEventListener('click', async () => {
                if (!state.deferredInstallPrompt) return;
                state.deferredInstallPrompt.prompt();
                await state.deferredInstallPrompt.userChoice;
                state.deferredInstallPrompt = null;
                installBtn.classList.add('hidden');
            });
        }
    }

    function toggleFavorite(appTitle) {
        const idx = state.favorites.indexOf(appTitle);
        if (idx >= 0) {
            state.favorites.splice(idx, 1);
        } else {
            state.favorites.push(appTitle);
        }
        localStorage.setItem('academia-lab-favorites', JSON.stringify(state.favorites));
        renderCategoryTabs();
        renderResourceGroups();
    }

    function renderShowcase() {
        const container = document.getElementById('showcase-grid');
        const items = window.ACADEMIA_DATA?.showcase;
        if (!container || !items) return;

        container.innerHTML = items
            .map((item) => {
                const badgeCls = BADGE_CLASSES[item.badgeColor] || BADGE_CLASSES.indigo;
                const mediaBlock = item.youtubeId
                    ? `<div class="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 shadow-inner mb-5">
                            <iframe class="w-full h-full" src="https://www.youtube.com/embed/${item.youtubeId}" title="${item.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
                       </div>`
                    : `<div class="relative aspect-video w-full rounded-2xl overflow-hidden bg-gradient-to-br ${item.gradient} p-6 flex flex-col items-center justify-center text-center text-white mb-5 shadow-inner">
                            <div class="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl mb-3 shadow-lg">
                                ${item.icon}
                            </div>
                            <p class="text-xs font-extrabold uppercase tracking-widest text-white/90">Muestra Audiovisual</p>
                            <p class="text-[11px] text-white/75 mt-1 max-w-xs">Próximamente video destacado • Configura <code>youtubeId</code> en js/data.js</p>
                       </div>`;

                return `
                    <article class="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col h-full">
                        ${mediaBlock}
                        <div class="flex items-center justify-between gap-2 mb-2.5">
                            <h3 class="font-display text-xl sm:text-2xl font-black text-slate-900 dark:text-white">${item.title}</h3>
                            <span class="shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${badgeCls}">${item.badge}</span>
                        </div>
                        <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 mb-5">${item.desc}</p>
                        <button type="button" data-go-page="${item.fallbackAction}"
                            class="mt-auto self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-900 dark:hover:bg-amber-400 text-slate-800 dark:text-slate-200 hover:text-white dark:hover:text-slate-950 font-extrabold text-xs transition-all active:scale-95">
                            ${item.fallbackLabel}
                        </button>
                    </article>
                `;
            })
            .join('');
    }

    function renderStudyPlans() {
        const container = document.getElementById('study-plans-grid');
        const plans = window.ACADEMIA_DATA?.studyPlans;
        if (!container || !plans) return;

        container.innerHTML = plans
            .map((plan) => {
                const badgeCls = BADGE_CLASSES[plan.badgeColor] || BADGE_CLASSES.indigo;
                return `
                    <article class="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col h-full">
                        <div class="flex items-center justify-between gap-3 mb-4">
                            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center text-2xl shadow-md shrink-0">
                                ${plan.icon}
                            </div>
                            <span class="px-3 py-1 rounded-full text-[10px] font-extrabold border ${badgeCls}">${plan.badge}</span>
                        </div>
                        <h4 class="font-display text-xl sm:text-2xl font-black text-slate-900 dark:text-white">${plan.title}</h4>
                        <p class="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-amber-400 mt-1 mb-3">${plan.freq}</p>
                        <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">${plan.desc}</p>
                        <ul class="space-y-2 mb-6 flex-1">
                            ${plan.highlights
                                .map(
                                    (h) => `
                                <li class="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                                    <span class="w-4 h-4 rounded-full bg-gradient-to-br ${plan.gradient} text-white flex items-center justify-center text-[10px] shrink-0">✓</span>
                                    <span>${h}</span>
                                </li>
                            `
                                )
                                .join('')}
                        </ul>
                        <button type="button" data-plan-wa="${plan.title}"
                            class="mt-auto w-full py-3 px-4 rounded-xl bg-slate-900 dark:bg-amber-400 hover:bg-emerald-500 dark:hover:bg-amber-300 text-white dark:text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all active:scale-95">
                            Consultar ${plan.title} →
                        </button>
                    </article>
                `;
            })
            .join('');

        container.querySelectorAll('[data-plan-wa]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const planTitle = btn.getAttribute('data-plan-wa');
                openWhatsApp(
                    `Hola Juan Miguel, me interesa conocer detalles y disponibilidad para la modalidad "${planTitle}".`,
                    planTitle
                );
            });
        });
    }

    /* ----------------------------------------------------------------------
       2. Tema Claro / Oscuro
       ---------------------------------------------------------------------- */
    function applyTheme(isDark) {
        document.documentElement.classList.toggle('dark', isDark);

        const themeMeta = document.querySelector('meta[name="theme-color"]');
        if (themeMeta) {
            themeMeta.setAttribute('content', isDark ? '#060b16' : '#f8fafc');
        }

        document.querySelectorAll('[data-theme-icon-sun]').forEach((el) => {
            el.classList.toggle('hidden', !isDark);
        });
        document.querySelectorAll('[data-theme-icon-moon]').forEach((el) => {
            el.classList.toggle('hidden', isDark);
        });
    }

    function initTheme() {
        const saved = localStorage.getItem('academia-theme');
        applyTheme(saved === 'dark');
    }

    function toggleTheme() {
        const isNowDark = !document.documentElement.classList.contains('dark');
        localStorage.setItem('academia-theme', isNowDark ? 'dark' : 'light');
        applyTheme(isNowDark);
    }

    /* ----------------------------------------------------------------------
       3. Navegación por Secciones Separadas
       ---------------------------------------------------------------------- */
    function showPage(pageId) {
        state.activePage = pageId;

        document.querySelectorAll('.page-section').forEach((sec) => {
            const isTarget = sec.getAttribute('data-page') === pageId;
            sec.classList.toggle('is-active-page', isTarget);
        });

        document.querySelectorAll('[data-nav-tab]').forEach((btn) => {
            const isTarget = btn.getAttribute('data-nav-tab') === pageId;
            btn.classList.toggle('is-active', isTarget);
            btn.setAttribute('aria-current', isTarget ? 'page' : 'false');
        });

        document.querySelectorAll('.main-nav-link[data-desktop-nav]').forEach((btn) => {
            const isTarget = btn.getAttribute('data-desktop-nav') === pageId;
            btn.classList.toggle('is-active', isTarget);
            btn.classList.toggle('text-indigo-600', isTarget);
            btn.classList.toggle('dark:text-amber-400', isTarget);
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function inquireLevel(levelTitle, modality) {
        showPage('contacto');
        const msg = document.getElementById('input-message');
        if (msg) {
            const modText = modality ? ` en modalidad ${modality}` : '';
            msg.value = `Hola Juan Miguel, me interesa recibir orientación e inscribirme en el nivel ${levelTitle}${modText}. Quisiera conocer horarios y detalles del programa.`;
            setTimeout(() => msg.focus(), 350);
        }
    }

    /* ----------------------------------------------------------------------
       4. Mini-Quiz de 3 Preguntas ("¿Cuál es mi nivel ideal?")
       ---------------------------------------------------------------------- */
    function renderQuiz() {
        const container = document.getElementById('level-quiz-container');
        const quizData = window.ACADEMIA_DATA?.quiz;
        if (!container || !quizData) return;

        // Pantalla de resultado
        if (state.quizStep >= quizData.length) {
            const avg = state.quizScores.reduce((a, b) => a + b, 0) / Math.max(1, state.quizScores.length);
            const idx = Math.min(3, Math.max(0, Math.round(avg) - 1));
            const recommended = window.ACADEMIA_DATA.levels[idx];

            container.innerHTML = `
                <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-white/10 shadow-xl">
                    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold">
                            ✨ Tu resultado ideal
                        </span>
                        <button type="button" id="quiz-restart-btn" class="text-xs font-bold text-slate-300 hover:text-amber-400 underline underline-offset-4">
                            Repetir diagnóstico
                        </button>
                    </div>

                    <div class="flex flex-col md:flex-row md:items-center gap-6">
                        <div class="w-16 h-16 rounded-2xl bg-gradient-to-br ${recommended.gradient} flex items-center justify-center shrink-0 shadow-lg">
                            ${recommended.iconSvg}
                        </div>
                        <div class="flex-1 min-w-0">
                            <p class="text-xs font-bold uppercase tracking-widest text-amber-400">Nivel recomendado • ${state.quizModality}</p>
                            <h3 class="font-display text-2xl sm:text-3xl font-black text-white mt-0.5">
                                Nivel ${recommended.number}: ${recommended.title}
                            </h3>
                            <p class="text-sm text-slate-300 mt-1.5 leading-relaxed">
                                ${recommended.subtitle}. ${recommended.desc}
                            </p>
                        </div>
                    </div>

                    <div class="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                        <button type="button" id="quiz-cta-form"
                            class="flex-1 py-3.5 px-5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all active:scale-95">
                            Inscribirme a ${recommended.title} →
                        </button>
                        <button type="button" id="quiz-cta-wa"
                            class="flex-1 py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2">
                            <span>💬 Consultar por WhatsApp</span>
                        </button>
                    </div>
                </div>
            `;

            document.getElementById('quiz-restart-btn')?.addEventListener('click', () => {
                state.quizStep = 0;
                state.quizScores = [];
                renderQuiz();
            });
            document.getElementById('quiz-cta-form')?.addEventListener('click', () => {
                inquireLevel(recommended.title, state.quizModality);
            });
            document.getElementById('quiz-cta-wa')?.addEventListener('click', () => {
                openWhatsApp(
                    `Hola Juan Miguel, hice el diagnóstico en tu web y mi nivel recomendado es ${recommended.title} (${state.quizModality}). Quisiera conocer horarios y detalles para iniciar.`,
                    `Quiz • ${recommended.title}`
                );
            });
            return;
        }

        // Pregunta actual
        const current = quizData[state.quizStep];
        const progressPct = Math.round(((state.quizStep + 1) / quizData.length) * 100);

        container.innerHTML = `
            <div class="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-indigo-200/70 dark:border-indigo-500/30 shadow-md">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 text-xs font-extrabold">
                        🎯 Diagnóstico rápido • Pregunta ${current.step} de ${quizData.length}
                    </span>
                    <span class="text-xs font-bold text-slate-400">${progressPct}%</span>
                </div>

                <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-5">
                    <div class="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-400 transition-all duration-300" style="width:${progressPct}%"></div>
                </div>

                <h3 class="font-display text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-5">
                    ${current.question}
                </h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${current.options
                        .map(
                            (opt, idx) => `
                        <button type="button" data-quiz-opt="${idx}"
                            class="flex items-start gap-3.5 p-4 rounded-2xl text-left bg-slate-50 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 border border-slate-200/80 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-amber-400 transition-all active:scale-[0.98] group">
                            <span class="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 shadow-sm flex items-center justify-center text-xl shrink-0">${opt.icon}</span>
                            <div class="min-w-0">
                                <p class="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-amber-400 leading-snug">${opt.label}</p>
                                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${opt.desc}</p>
                            </div>
                        </button>
                    `
                        )
                        .join('')}
                </div>
            </div>
        `;

        container.querySelectorAll('[data-quiz-opt]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const opt = current.options[Number(btn.getAttribute('data-quiz-opt'))];
                if (typeof opt.score === 'number') {
                    state.quizScores.push(opt.score);
                }
                if (opt.modality) {
                    state.quizModality = opt.modality;
                }
                state.quizStep += 1;
                renderQuiz();
            });
        });
    }

    /* ----------------------------------------------------------------------
       5. Ruta de Formación, Especialidades, Testimonios & FAQ
       ---------------------------------------------------------------------- */
    function renderFormation() {
        const levelsContainer = document.getElementById('formation-levels');
        const specialtiesContainer = document.getElementById('specialty-pills');
        const testimonialsContainer = document.getElementById('testimonials-grid');
        const faqContainer = document.getElementById('faq-list');
        const data = window.ACADEMIA_DATA;
        if (!data) return;

        if (levelsContainer) {
            levelsContainer.innerHTML = data.levels
                .map((lvl) => {
                    const badgeCls = BADGE_CLASSES[lvl.badgeColor] || BADGE_CLASSES.indigo;
                    const outcomesHtml = lvl.outcomes
                        .map(
                            (item) => `
                            <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-snug">
                                <span class="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br ${lvl.gradient} text-white flex items-center justify-center shrink-0 shadow-sm">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>
                                    </svg>
                                </span>
                                <span>${item}</span>
                            </li>
                        `
                        )
                        .join('');

                    return `
                        <article class="progression-card flex flex-col h-full p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-2xl">
                            <div class="flex items-start justify-between gap-4 mb-5">
                                <div class="flex items-center gap-4 min-w-0">
                                    <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${lvl.gradient} flex items-center justify-center shrink-0 shadow-lg ring-4 ${lvl.ring}">
                                        ${lvl.iconSvg}
                                    </div>
                                    <div class="min-w-0">
                                        <span class="text-xs font-black uppercase tracking-widest text-slate-400">Nivel ${lvl.number}</span>
                                        <h3 class="font-display text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                                            ${lvl.title}
                                        </h3>
                                    </div>
                                </div>
                                <span class="shrink-0 inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold border ${badgeCls}">
                                    ${lvl.badge}
                                </span>
                            </div>

                            <p class="font-bold text-sm sm:text-base ${lvl.accentText} mb-2.5">${lvl.subtitle}</p>
                            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">${lvl.desc}</p>

                            <div class="p-3.5 rounded-2xl ${lvl.accentBg} border border-slate-200/60 dark:border-slate-700/60 mb-5">
                                <p class="text-[11px] font-extrabold uppercase tracking-wider ${lvl.accentText} mb-1">¿Para quién es?</p>
                                <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">${lvl.idealFor}</p>
                            </div>

                            <div class="mb-6 flex-1">
                                <p class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-3">Lo que lograrás en este nivel</p>
                                <ul class="space-y-2.5">${outcomesHtml}</ul>
                            </div>

                            <div class="mt-auto pt-5 border-t border-slate-100 dark:border-slate-800 space-y-3">
                                <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                    <span class="inline-flex items-center gap-1.5">
                                        <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                                        Clases 1-a-1 • Virtual o Presencial
                                    </span>
                                    <span class="text-amber-600 dark:text-amber-400 font-extrabold">+ Smart Music Lab</span>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                                    <button type="button" data-inquire-level="${lvl.title}"
                                        class="sm:col-span-3 py-3.5 px-4 rounded-2xl bg-gradient-to-r ${lvl.gradient} text-white font-extrabold text-xs uppercase tracking-wider shadow-lg hover:brightness-110 transition-all active:scale-[0.98] flex items-center justify-center gap-1.5">
                                        <span>${lvl.cta}</span>
                                        <span>→</span>
                                    </button>
                                    <button type="button" data-wa-level="${lvl.title}"
                                        class="sm:col-span-2 py-3.5 px-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-700 dark:text-emerald-300 hover:text-white border border-emerald-500/30 font-extrabold text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1.5">
                                        <span>💬 WhatsApp</span>
                                    </button>
                                </div>
                            </div>
                        </article>
                    `;
                })
                .join('');

            levelsContainer.querySelectorAll('[data-inquire-level]').forEach((btn) => {
                btn.addEventListener('click', () => inquireLevel(btn.getAttribute('data-inquire-level')));
            });
            levelsContainer.querySelectorAll('[data-wa-level]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const lvl = btn.getAttribute('data-wa-level');
                    openWhatsApp(
                        `Hola Juan Miguel, me interesa el programa de nivel ${lvl}. ¿Podrías compartir horarios y detalles?`,
                        `Nivel ${lvl}`
                    );
                });
            });
        }

        if (specialtiesContainer) {
            specialtiesContainer.innerHTML = data.specialties
                .map((item) => {
                    if (item.featured) {
                        return `<span class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-md shadow-amber-500/20">
                            <span>${item.icon}</span><span>${item.label}</span>
                        </span>`;
                    }
                    return `<span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <span>${item.icon}</span><span>${item.label}</span>
                    </span>`;
                })
                .join('');
        }

        if (testimonialsContainer && data.testimonials) {
            testimonialsContainer.innerHTML = data.testimonials
                .map((t) => {
                    const badgeCls = BADGE_CLASSES[t.badgeColor] || BADGE_CLASSES.indigo;
                    return `
                        <article class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col h-full">
                            <div class="flex items-center justify-between gap-2 mb-4">
                                <div class="text-amber-400 text-sm tracking-widest">★★★★★</div>
                                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${badgeCls}">${t.level}</span>
                            </div>
                            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic flex-1 mb-5">"${t.quote}"</p>
                            <div class="pt-4 border-t border-slate-100 dark:border-slate-800">
                                <p class="font-extrabold text-sm text-slate-900 dark:text-white">${t.name}</p>
                                <p class="text-xs text-slate-500 dark:text-slate-400">${t.role}</p>
                            </div>
                        </article>
                    `;
                })
                .join('');
        }

        if (faqContainer && data.faqs) {
            faqContainer.innerHTML = data.faqs
                .map(
                    (f, idx) => `
                    <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
                        <button type="button" data-faq-toggle="${idx}" aria-expanded="false"
                            class="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors">
                            <span class="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">${f.q}</span>
                            <span data-faq-icon="${idx}" class="w-7 h-7 rounded-full bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-amber-400 flex items-center justify-center shrink-0 font-black transition-transform">+</span>
                        </button>
                        <div data-faq-body="${idx}" class="hidden px-5 sm:px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3.5">
                            ${f.a}
                        </div>
                    </div>
                `
                )
                .join('');

            faqContainer.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const idx = btn.getAttribute('data-faq-toggle');
                    const body = faqContainer.querySelector(`[data-faq-body="${idx}"]`);
                    const icon = faqContainer.querySelector(`[data-faq-icon="${idx}"]`);
                    const isOpen = !body.classList.contains('hidden');
                    body.classList.toggle('hidden', isOpen);
                    btn.setAttribute('aria-expanded', String(!isOpen));
                    if (icon) icon.textContent = isOpen ? '+' : '−';
                });
            });
        }
    }

    /* ----------------------------------------------------------------------
       6. Smart Music Lab Organizado por Categorías + Etiquetas de Nivel
       ---------------------------------------------------------------------- */
    function getTotalAppsCount() {
        const res = window.ACADEMIA_DATA.resources;
        return Object.keys(res).reduce((acc, cat) => acc + res[cat].apps.length, 0);
    }

    function renderLevelFilterPills() {
        const container = document.getElementById('lab-level-filters');
        if (!container) return;
        const levels = ['Todos', 'Iniciación', 'Básico', 'Intermedio', 'Avanzado'];

        container.innerHTML = levels
            .map((lvl) => {
                const isActive = state.activeLevelFilter === lvl;
                const activeCls = isActive
                    ? 'bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 border-transparent shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400';
                return `
                    <button type="button" data-level-filter="${lvl}"
                        class="px-3.5 py-1.5 rounded-full text-[11px] font-extrabold border transition-all active:scale-95 ${activeCls}">
                        ${lvl === 'Todos' ? 'Todos los niveles' : lvl}
                    </button>
                `;
            })
            .join('');

        container.querySelectorAll('[data-level-filter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.activeLevelFilter = btn.getAttribute('data-level-filter');
                renderLevelFilterPills();
                renderResourceGroups();
            });
        });
    }

    function renderCategoryTabs() {
        const tabsContainer = document.getElementById('resource-tabs');
        const res = window.ACADEMIA_DATA.resources;
        if (!tabsContainer || !res) return;

        const categories = [
            { key: 'Todas', icon: '✨', count: getTotalAppsCount(), activeGrad: 'from-amber-400 to-orange-500 text-slate-950' },
            { key: 'Favoritas', icon: '⭐', count: state.favorites.length, activeGrad: 'from-yellow-400 to-amber-500 text-slate-950' }
        ];
        Object.keys(res).forEach((cat) => {
            categories.push({
                key: cat,
                icon: res[cat].icon,
                count: res[cat].apps.length,
                activeGrad: `${res[cat].tabActive} text-white`
            });
        });

        tabsContainer.innerHTML = categories
            .map((cat) => {
                const isActive = state.activeCategory === cat.key;
                const cls = isActive
                    ? `bg-gradient-to-r ${cat.activeGrad} shadow-lg border-transparent`
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-amber-400';
                return `
                    <button type="button" data-cat-btn="${cat.key}"
                        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold tracking-wide border transition-all active:scale-95 ${cls}">
                        <span class="text-base leading-none">${cat.icon}</span>
                        <span>${cat.key}</span>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${isActive ? 'bg-black/15' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}">
                            ${cat.count}
                        </span>
                    </button>
                `;
            })
            .join('');

        tabsContainer.querySelectorAll('[data-cat-btn]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.activeCategory = btn.getAttribute('data-cat-btn');
                renderCategoryTabs();
                renderResourceGroups();
            });
        });
    }

    function buildAppCard(app, categoryName, catMeta) {
        const levelLabel = app.level || 'Todos';
        const levelCls = LEVEL_BADGE_MAP[levelLabel] || LEVEL_BADGE_MAP.Todos;
        const isFav = state.favorites.includes(app.title);
        return `
            <article class="lab-card flex flex-col h-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-400/70 dark:hover:border-amber-400/70 min-w-0">
                <div class="flex items-start justify-between gap-3 mb-4">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${catMeta.iconGradient} flex items-center justify-center text-2xl shrink-0 shadow-md">
                        <span class="drop-shadow-sm">${app.icon}</span>
                    </div>
                    <div class="flex items-center flex-wrap justify-end gap-1.5">
                        ${app.tag ? `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">${app.tag}</span>` : ''}
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${levelCls}">
                            ${levelLabel === 'Todos' ? 'Todos los niveles' : levelLabel}
                        </span>
                        <button type="button" data-fav-app="${app.title}" aria-label="${isFav ? 'Quitar de favoritas' : 'Agregar a favoritas'}"
                            class="w-7 h-7 rounded-full flex items-center justify-center border transition-all active:scale-90 ${isFav ? 'bg-amber-400/20 border-amber-400 text-amber-500' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'}">
                            ${isFav ? '★' : '☆'}
                        </button>
                    </div>
                </div>
                <h4 class="font-extrabold text-sm sm:text-base tracking-tight mb-2 text-slate-900 dark:text-white">${app.title}</h4>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed flex-1">${app.desc}</p>
                <a href="${app.url}" target="_blank" rel="noopener noreferrer"
                   class="mt-auto inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-900 dark:hover:bg-amber-400 text-slate-800 dark:text-slate-200 hover:text-white dark:hover:text-slate-950 font-extrabold text-[11px] uppercase tracking-widest transition-all active:scale-95 group">
                    <span>Ejecutar App</span>
                    <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
                    </svg>
                </a>
            </article>
        `;
    }

    function renderResourceGroups() {
        const container = document.getElementById('resources-container');
        const counter = document.getElementById('lab-results-count');
        const res = window.ACADEMIA_DATA.resources;
        if (!container || !res) return;

        const query = state.searchQuery.trim().toLowerCase();
        const isFavView = state.activeCategory === 'Favoritas';
        const catKeys =
            state.activeCategory === 'Todas' || isFavView ? Object.keys(res) : [state.activeCategory];

        let totalVisible = 0;
        const sectionsHtml = catKeys
            .map((catKey) => {
                const catMeta = res[catKey];
                if (!catMeta) return '';

                const filteredApps = catMeta.apps.filter((app) => {
                    const matchesFav = !isFavView || state.favorites.includes(app.title);
                    const matchesLevel =
                        state.activeLevelFilter === 'Todos' ||
                        app.level === state.activeLevelFilter ||
                        app.level === 'Todos';
                    const matchesQuery =
                        !query ||
                        app.title.toLowerCase().includes(query) ||
                        app.desc.toLowerCase().includes(query) ||
                        (app.level || '').toLowerCase().includes(query) ||
                        catKey.toLowerCase().includes(query);
                    return matchesFav && matchesLevel && matchesQuery;
                });

                if (filteredApps.length === 0) return '';
                totalVisible += filteredApps.length;

                return `
                    <div class="space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                            <div class="flex items-center gap-3.5 min-w-0">
                                <div class="w-11 h-11 rounded-2xl bg-gradient-to-br ${catMeta.iconGradient} flex items-center justify-center text-xl shadow-md shrink-0">
                                    <span>${catMeta.icon}</span>
                                </div>
                                <div class="min-w-0">
                                    <h3 class="font-display text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                                        ${catKey}
                                    </h3>
                                    <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                        ${catMeta.subtitle}
                                    </p>
                                </div>
                            </div>
                            <span class="self-start sm:self-center shrink-0 px-3 py-1 rounded-full text-xs font-extrabold border ${BADGE_CLASSES[catMeta.badgeColor] || BADGE_CLASSES.indigo}">
                                ${filteredApps.length} ${filteredApps.length === 1 ? 'app' : 'apps'}
                            </span>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
                            ${filteredApps.map((app) => buildAppCard(app, catKey, catMeta)).join('')}
                        </div>
                    </div>
                `;
            })
            .filter(Boolean)
            .join('');

        if (counter) {
            counter.textContent = `${totalVisible} ${totalVisible === 1 ? 'herramienta' : 'herramientas'}`;
        }

        if (totalVisible === 0) {
            const emptyMsg = isFavView
                ? 'Aún no tienes herramientas favoritas'
                : 'No se encontraron herramientas con esos filtros';
            const emptySub = isFavView
                ? 'Toca la estrella ☆ en cualquier app para fijarla en tu espacio de estudio.'
                : 'Prueba limpiando la búsqueda o seleccionando "Todas" y "Todos los niveles".';
            container.innerHTML = `
                <div class="p-10 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 text-center">
                    <p class="text-base font-bold text-slate-700 dark:text-slate-200">${emptyMsg}</p>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1.5">${emptySub}</p>
                </div>
            `;
            return;
        }

        container.innerHTML = sectionsHtml;
        container.querySelectorAll('[data-fav-app]').forEach((btn) => {
            btn.addEventListener('click', () => {
                toggleFavorite(btn.getAttribute('data-fav-app'));
            });
        });
    }

    function initLabSearch() {
        const input = document.getElementById('lab-search');
        const clearBtn = document.getElementById('lab-search-clear');
        if (!input) return;

        input.addEventListener('input', () => {
            state.searchQuery = input.value;
            if (clearBtn) clearBtn.classList.toggle('hidden', !input.value.trim());
            renderResourceGroups();
        });

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                input.value = '';
                state.searchQuery = '';
                clearBtn.classList.add('hidden');
                renderResourceGroups();
                input.focus();
            });
        }
    }

    /* ----------------------------------------------------------------------
       7. Selector de País & Formulario de Contacto
       ---------------------------------------------------------------------- */
    function initCountryPicker() {
        const btn = document.getElementById('country-btn');
        const dropdown = document.getElementById('country-dropdown');
        const list = document.getElementById('country-list');
        const flagDisplay = document.getElementById('flag-display');
        const codeDisplay = document.getElementById('code-display');
        if (!btn || !dropdown || !list) return;

        list.innerHTML = window.ACADEMIA_DATA.countries
            .map(
                (c, idx) => `
                <button type="button" data-country-idx="${idx}"
                    class="w-full px-3.5 py-2.5 text-left text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors">
                    <span class="flex items-center gap-2"><span>${c.flag}</span><span>${c.name}</span></span>
                    <span class="text-slate-400">${c.code}</span>
                </button>
            `
            )
            .join('');

        list.querySelectorAll('[data-country-idx]').forEach((item) => {
            item.addEventListener('click', () => {
                const c = window.ACADEMIA_DATA.countries[Number(item.getAttribute('data-country-idx'))];
                state.selectedCountry = c;
                flagDisplay.textContent = c.flag;
                codeDisplay.textContent = c.code;
                dropdown.classList.add('hidden');
            });
        });

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target) && !btn.contains(e.target)) {
                dropdown.classList.add('hidden');
            }
        });
    }

    function initContactForm() {
        const form = document.getElementById('contact-form');
        const submitBtn = document.getElementById('form-btn');
        const resultBox = document.getElementById('form-result');
        if (!form || !submitBtn || !resultBox) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            submitBtn.disabled = true;
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';

            try {
                const formData = new FormData(form);
                const rawPhone = formData.get('phone') || '';
                formData.set('phone', `${state.selectedCountry.code} ${rawPhone}`);

                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: { Accept: 'application/json' }
                });

                if (response.ok) {
                    resultBox.textContent = '¡Solicitud enviada! Te contactaré pronto.';
                    resultBox.className = 'mt-4 p-3.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-center bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30';
                    form.reset();
                } else {
                    throw new Error('HTTP error');
                }
            } catch {
                resultBox.textContent = 'Error al enviar. Intenta de nuevo o escribe directamente al correo o WhatsApp.';
                resultBox.className = 'mt-4 p-3.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-center bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30';
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                resultBox.classList.remove('hidden');
            }
        });
    }

    /* ----------------------------------------------------------------------
       8. Inicialización
       ---------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        registerPWA();
        renderShowcase();
        renderQuiz();
        renderFormation();
        renderStudyPlans();
        renderCategoryTabs();
        renderLevelFilterPills();
        renderResourceGroups();
        initLabSearch();
        initCountryPicker();
        initContactForm();
        showPage('inicio');

        document.querySelectorAll('[data-nav-tab], [data-desktop-nav], [data-go-page]').forEach((el) => {
            el.addEventListener('click', () => {
                const target =
                    el.getAttribute('data-nav-tab') ||
                    el.getAttribute('data-desktop-nav') ||
                    el.getAttribute('data-go-page');
                if (target) showPage(target);
            });
        });

        document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
            btn.addEventListener('click', toggleTheme);
        });

        document.querySelectorAll('[data-replay-intro]').forEach((btn) => {
            btn.addEventListener('click', () => {
                if (typeof window.replayIntro === 'function') {
                    window.replayIntro();
                }
            });
        });

        document.querySelectorAll('[data-open-whatsapp]').forEach((btn) => {
            btn.addEventListener('click', () => {
                openWhatsApp(btn.getAttribute('data-open-whatsapp') || '');
            });
        });
    });

    window.showPage = showPage;
    window.toggleTheme = toggleTheme;
    window.inquireLevel = inquireLevel;
    window.openWhatsApp = openWhatsApp;
})();
