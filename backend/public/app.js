const API_BASE = '/api';
let token = localStorage.getItem('token');
let user = safeParseUser(localStorage.getItem('user'));
window.currentLang = getStoredLanguage(user);
let currentView = { page: 'home', param: null };

const contentDiv = document.getElementById('app-content');

function safeParseUser(raw) {
    try {
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function extractErrorMessage(data, fallback) {
    if (!data) return fallback;
    if (Array.isArray(data.errors) && data.errors.length > 0) {
        return data.errors.join(' • ');
    }
    return data.error || data.message || fallback;
}

async function apiFetch(endpoint, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (options.body && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
    }
    if (token && !headers['Authorization']) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
    });

    let data = null;
    const text = await res.text();
    try {
        data = text ? JSON.parse(text) : null;
    } catch {
        data = { message: text };
    }

    if (res.status === 401 && !options.skipAuthRedirect) {
        clearSession();
    }

    return { res, data };
}

function setSession(newToken, newUser) {
    token = newToken;
    user = newUser;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    if (newUser?.preferredLanguage === 'hi' || newUser?.preferredLanguage === 'en') {
        if (!localStorage.getItem('lang')) {
            window.currentLang = newUser.preferredLanguage;
            localStorage.setItem('lang', window.currentLang);
        }
    }
    updateNav();
    applyChromeTranslations();
}

function clearSession() {
    token = null;
    user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    updateNav();
}

function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
        const isDark = theme === 'dark';
        btn.textContent = isDark ? '☀️' : '🌙';
        const label = t(isDark ? 'switchToLight' : 'switchToDark');
        btn.title = label;
        btn.setAttribute('aria-label', label);
    }
}

function toggleTheme() {
    const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    applyTheme(nextTheme);
}

function applyChromeTranslations() {
    document.documentElement.lang = window.currentLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });
    const enBtn = document.getElementById('langBtnEn');
    const hiBtn = document.getElementById('langBtnHi');
    if (enBtn && hiBtn) {
        enBtn.classList.toggle('active', window.currentLang === 'en');
        hiBtn.classList.toggle('active', window.currentLang === 'hi');
        enBtn.setAttribute('aria-pressed', String(window.currentLang === 'en'));
        hiBtn.setAttribute('aria-pressed', String(window.currentLang === 'hi'));
    }
    applyTheme(getCurrentTheme());
}

function setLanguage(lang) {
    window.currentLang = lang === 'hi' ? 'hi' : 'en';
    localStorage.setItem('lang', window.currentLang);
    applyChromeTranslations();
    showPage(currentView.page, currentView.param);
}

// Initialize App
function init() {
    updateNav();
    applyChromeTranslations();
    if (token) {
        showPage('dashboard');
    } else {
        showPage('home');
    }
}

// Navigation visibility
function updateNav() {
    const authHides = document.querySelectorAll('.auth-hide');
    const authShows = document.querySelectorAll('.auth-show');

    if (token) {
        authHides.forEach((el) => (el.style.display = 'none'));
        authShows.forEach((el) => (el.style.display = 'inline-block'));
    } else {
        authHides.forEach((el) => (el.style.display = 'inline-block'));
        authShows.forEach((el) => (el.style.display = 'none'));
    }
}

// View Router
function showPage(page, param = null) {
    currentView = { page, param };
    contentDiv.innerHTML = '';

    switch (page) {
        case 'home':
            renderHome();
            break;
        case 'login':
            renderLogin();
            break;
        case 'register':
            renderRegister();
            break;
        case 'dashboard':
            renderDashboard();
            break;
        case 'modules':
            renderModules();
            break;
        case 'module-detail':
            renderModuleDetail(param);
            break;
        case 'quiz':
            renderQuiz(param);
            break;
        case 'knowledge':
            renderKnowledge(param || 'ALL');
            break;
        case 'knowledge-detail':
            renderKnowledgeDetail(param);
            break;
        case 'leaderboard':
            renderLeaderboard();
            break;
        default:
            renderHome();
    }
}

async function renderHome() {
    const primaryAction = token
        ? `<button onclick="showPage('dashboard')">${t('goToDashboard')}</button>
           <button class="btn-secondary" onclick="showPage('modules')">${t('browseModules')}</button>`
        : `<button onclick="showPage('register')">${t('getStarted')}</button>
           <button class="btn-secondary" onclick="showPage('login')">${t('login')}</button>`;

    contentDiv.innerHTML = `
        <section class="hero">
            <div class="hero-copy">
                <div class="meta-row">
                    <span class="pill pill-primary">${t('heroBadge')}</span>
                </div>
                <h1>${t('heroTitle')}</h1>
                <p>${t('heroSubtitle')}</p>
                <div class="hero-actions">
                    ${primaryAction}
                    <button class="btn-outline" onclick="showPage('knowledge')">${t('knowledgeHub')}</button>
                </div>
                <div class="hero-metrics" id="homeMetrics">
                    <div class="hero-metric"><strong>...</strong><span>${t('learningModules')}</span></div>
                    <div class="hero-metric"><strong>...</strong><span>${t('policiesDocs')}</span></div>
                    <div class="hero-metric"><strong>...</strong><span>${t('unlockableBadges')}</span></div>
                </div>
            </div>
            <div class="steps-card">
                <h3 style="margin-bottom: 0.75rem;">${t('howItWorks')}</h3>
                <div class="step-item">
                    <span class="step-num">1</span>
                    <div>
                        <strong>${t('step1Title')}</strong>
                        <p style="margin: 0; font-size: 0.88rem;">${t('step1Desc')}</p>
                    </div>
                </div>
                <div class="step-item">
                    <span class="step-num">2</span>
                    <div>
                        <strong>${t('step2Title')}</strong>
                        <p style="margin: 0; font-size: 0.88rem;">${t('step2Desc')}</p>
                    </div>
                </div>
                <div class="step-item">
                    <span class="step-num">3</span>
                    <div>
                        <strong>${t('step3Title')}</strong>
                        <p style="margin: 0; font-size: 0.88rem;">${t('step3Desc')}</p>
                    </div>
                </div>
            </div>
        </section>

        <div id="homeDynamicSections">
            <p>${t('loadingHome')}</p>
        </div>
    `;

    try {
        const [modRes, knowRes, badgeRes, lbRes] = await Promise.all([
            apiFetch('/modules'),
            apiFetch('/knowledge'),
            apiFetch('/badges'),
            apiFetch('/leaderboard?limit=3'),
        ]);

        const modules = modRes.res.ok && Array.isArray(modRes.data) ? modRes.data : [];
        const knowledge = knowRes.res.ok && Array.isArray(knowRes.data) ? knowRes.data : [];
        const badges = badgeRes.res.ok && Array.isArray(badgeRes.data) ? badgeRes.data : [];
        const topLearners = lbRes.res.ok && Array.isArray(lbRes.data) ? lbRes.data : [];

        const metricsEl = document.getElementById('homeMetrics');
        if (metricsEl) {
            metricsEl.innerHTML = `
                <div class="hero-metric"><strong>${modules.length}</strong><span>${t('learningModules')}</span></div>
                <div class="hero-metric"><strong>${knowledge.length}</strong><span>${t('policiesDocs')}</span></div>
                <div class="hero-metric"><strong>${badges.length}</strong><span>${t('unlockableBadges')}</span></div>
            `;
        }

        const dynamicEl = document.getElementById('homeDynamicSections');
        if (!dynamicEl) return;

        const modulesHtml = modules.length === 0
            ? `<div class="panel"><p style="margin: 0;">${t('noModulesYet')}</p></div>`
            : `<div class="card-grid">
                ${modules
                    .slice(0, 3)
                    .map(
                        (mod) => `
                    <div class="card">
                        <div class="meta-row">
                            <span class="pill pill-primary">${escapeHtml(loc(mod, 'topic') || 'Rights')}</span>
                            <span class="pill">${window.currentLang === 'hi' ? 'हिन्दी / EN' : 'EN / हिं'}</span>
                        </div>
                        <h3>${escapeHtml(loc(mod, 'title'))}</h3>
                        <p class="card-desc">${escapeHtml(loc(mod, 'description') || '')}</p>
                        <button onclick="showPage('module-detail', '${escapeHtml(mod._id)}')">${t('exploreModule')}</button>
                    </div>
                `
                    )
                    .join('')}
               </div>`;

        const docsHtml = knowledge.length === 0
            ? `<div class="panel"><p style="margin: 0;">${t('noDocsYet')}</p></div>`
            : `<div class="card-grid">
                ${knowledge
                    .slice(0, 6)
                    .map(
                        (item) => `
                    <div class="card">
                        <div class="meta-row">
                            <span class="pill pill-primary">${escapeHtml(locType(item.type))}</span>
                            ${loc(item, 'sourceName') ? `<span class="pill pill-success">${escapeHtml(loc(item, 'sourceName'))}</span>` : ''}
                        </div>
                        <h3>${escapeHtml(loc(item, 'title'))}</h3>
                        <p class="card-desc">${escapeHtml(loc(item, 'summary') || (loc(item, 'content') || '').slice(0, 120))}</p>
                        <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; margin-top: 1rem;">
                            <button style="margin-top: 0;" onclick="showPage('knowledge-detail', '${escapeHtml(item._id)}')">${t('readSummary')}</button>
                            ${item.sourceUrl ? `<a class="source-link" href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${t('officialSource')} &nearr;</a>` : ''}
                        </div>
                    </div>
                `
                    )
                    .join('')}
               </div>`;

        const badgesHtml = badges.length > 0
            ? `<section class="home-section">
                <div class="section-header">
                    <div>
                        <h3>${t('badgesUnlockTitle')}</h3>
                        <p>${t('badgesUnlockSub')}</p>
                    </div>
                </div>
                <div class="badge-strip">
                    ${badges
                        .map(
                            (b) => `
                        <div class="badge-tile">
                            <div class="badge-tile-icon">${escapeHtml(b.icon || '🏆')}</div>
                            <div>
                                <strong style="display: block; color: var(--text-primary);">${escapeHtml(loc(b, 'name'))}</strong>
                                <span style="font-size: 0.84rem; color: var(--text-secondary);">${escapeHtml(loc(b, 'description') || '')}</span>
                            </div>
                        </div>
                    `
                        )
                        .join('')}
                </div>
               </section>`
            : '';

        const leaderboardHtml = topLearners.length > 0
            ? `<section class="home-section">
                <div class="section-header">
                    <div>
                        <h3>${t('topLearnersTitle')}</h3>
                        <p>${t('topLearnersSub')}</p>
                    </div>
                    <button class="btn-secondary" onclick="showPage('${token ? 'leaderboard' : 'login'}')">${token ? t('fullLeaderboard') : t('loginToCompete')}</button>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>${t('colRank')}</th>
                                <th>${t('colLearner')}</th>
                                <th>${t('colModulesCompleted')}</th>
                                <th style="text-align: right;">${t('colOverallScore')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${topLearners
                                .map((entry, idx) => {
                                    const rank = entry.rank || idx + 1;
                                    const rankIcon = rank === 1 ? '🥇 1' : rank === 2 ? '🥈 2' : rank === 3 ? '🥉 3' : `${rank}`;
                                    return `
                                    <tr>
                                        <td><strong>${rankIcon}</strong></td>
                                        <td style="font-weight: 500;">${escapeHtml(entry.name || 'Learner')}</td>
                                        <td>${entry.modulesCompleted ?? 0}</td>
                                        <td style="text-align: right; font-weight: 700; color: var(--primary-color);">${entry.overallScore ?? entry.totalPoints ?? 0}</td>
                                    </tr>`;
                                })
                                .join('')}
                        </tbody>
                    </table>
                </div>
               </section>`
            : '';

        dynamicEl.innerHTML = `
            <section class="home-section">
                <div class="section-header">
                    <div>
                        <h2>${t('featuredModulesTitle')}</h2>
                        <p>${t('featuredModulesSub')}</p>
                    </div>
                    <button class="btn-secondary" onclick="showPage('modules')">${t('viewAllModules')}</button>
                </div>
                ${modulesHtml}
            </section>

            <section class="home-section">
                <div class="section-header">
                    <div>
                        <h2>${t('officialDocsTitle')}</h2>
                        <p>${t('officialDocsSub')}</p>
                    </div>
                    <button class="btn-secondary" onclick="showPage('knowledge')">${t('openKnowledgeHub')}</button>
                </div>
                ${docsHtml}
            </section>

            ${badgesHtml}
            ${leaderboardHtml}
        `;
    } catch (err) {
        const dynamicEl = document.getElementById('homeDynamicSections');
        if (dynamicEl) {
            dynamicEl.innerHTML = `<p class="error-msg">${escapeHtml(t('homeLoadError', { msg: err.message }))}</p>`;
        }
    }
}

// Auth Views
function renderLogin() {
    contentDiv.innerHTML = `
        <form id="loginForm" class="auth-form" onsubmit="handleLogin(event)">
            <h2>${t('login')}</h2>
            <div id="loginError" class="error-msg"></div>
            <div class="form-group">
                <label for="loginEmail">${t('emailLabel')}</label>
                <input type="email" id="loginEmail" required autocomplete="email">
            </div>
            <div class="form-group">
                <label for="loginPassword">${t('passwordLabel')}</label>
                <input type="password" id="loginPassword" required autocomplete="current-password">
            </div>
            <button type="submit">${t('login')}</button>
            <p style="margin-top: 15px; text-align: center;">${t('noAccountPrompt')} <a href="#" onclick="showPage('register'); return false;">${t('register')}</a></p>
        </form>
    `;
}

function renderRegister() {
    const selectedHi = window.currentLang === 'hi' ? 'selected' : '';
    const selectedEn = window.currentLang === 'en' ? 'selected' : '';
    contentDiv.innerHTML = `
        <form id="registerForm" class="auth-form" onsubmit="handleRegister(event)">
            <h2>${t('createAccount')}</h2>
            <div id="registerError" class="error-msg"></div>
            <div class="form-group">
                <label for="registerName">${t('nameLabel')}</label>
                <input type="text" id="registerName" minlength="2" required autocomplete="name">
            </div>
            <div class="form-group">
                <label for="registerEmail">${t('emailLabel')}</label>
                <input type="email" id="registerEmail" required autocomplete="email">
            </div>
            <div class="form-group">
                <label for="registerLanguage">${t('preferredLangLabel')}</label>
                <select id="registerLanguage">
                    <option value="en" ${selectedEn}>${t('langOptionEn')}</option>
                    <option value="hi" ${selectedHi}>${t('langOptionHi')}</option>
                </select>
            </div>
            <div class="form-group">
                <label for="registerPassword">${t('passwordMinLabel')}</label>
                <input type="password" id="registerPassword" minlength="6" required autocomplete="new-password">
            </div>
            <button type="submit">${t('register')}</button>
            <p style="margin-top: 15px; text-align: center;">${t('haveAccountPrompt')} <a href="#" onclick="showPage('login'); return false;">${t('login')}</a></p>
        </form>
    `;
}

// Auth Actions
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    errorDiv.textContent = '';

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('loggingIn');
    }

    try {
        const { res, data } = await apiFetch('/auth/login', {
            method: 'POST',
            skipAuthRedirect: true,
            body: JSON.stringify({ email, password }),
        });

        if (res.ok && data?.token) {
            setSession(data.token, data.user);
            showPage('dashboard');
            return;
        }
        errorDiv.textContent = extractErrorMessage(data, t('loginFailed'));
    } catch (err) {
        errorDiv.textContent = t('networkError', { msg: err.message });
    }

    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = t('login');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const preferredLanguage = document.getElementById('registerLanguage').value;
    const password = document.getElementById('registerPassword').value;
    const errorDiv = document.getElementById('registerError');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    errorDiv.textContent = '';

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('creatingAccount');
    }

    try {
        const { res, data } = await apiFetch('/auth/register', {
            method: 'POST',
            skipAuthRedirect: true,
            body: JSON.stringify({ name, email, password, preferredLanguage }),
        });

        if (res.ok && data?.token) {
            window.currentLang = preferredLanguage === 'hi' ? 'hi' : 'en';
            localStorage.setItem('lang', window.currentLang);
            setSession(data.token, data.user);
            showPage('dashboard');
            return;
        }
        errorDiv.textContent = extractErrorMessage(data, t('registerFailed'));
    } catch (err) {
        errorDiv.textContent = t('networkError', { msg: err.message });
    }

    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = t('register');
    }
}

function logout() {
    clearSession();
    showPage('home');
}

// Dashboard View
async function renderDashboard() {
    if (!token) return showPage('login');

    contentDiv.innerHTML = `<h2>${t('dashboardTitle')}</h2><p>${t('loadingDashboard')}</p>`;

    try {
        if (!user) {
            const meRes = await apiFetch('/auth/me');
            if (meRes.res.ok && meRes.data) {
                user = meRes.data;
                localStorage.setItem('user', JSON.stringify(user));
            }
        }

        const [progResult, badgeResult, modulesResult] = await Promise.all([
            apiFetch('/progress'),
            apiFetch('/badges/me'),
            apiFetch('/modules'),
        ]);

        if (!progResult.res.ok || !badgeResult.res.ok) {
            if (!token) return showPage('login');
            contentDiv.innerHTML = `<p class="error-msg">${t('dashboardLoadError')}</p>`;
            return;
        }

        const progressList = Array.isArray(progResult.data) ? progResult.data : [];
        const badges = Array.isArray(badgeResult.data) ? badgeResult.data : [];
        const modules = modulesResult.res.ok && Array.isArray(modulesResult.data) ? modulesResult.data : [];

        let totalPoints = 0;
        let completedModules = 0;
        progressList.forEach((p) => {
            totalPoints += p.totalPoints || 0;
            if (p.status === 'COMPLETED') completedModules += 1;
        });

        const displayName = escapeHtml(user?.name || 'Learner');

        contentDiv.innerHTML = `
            <h2>${t('welcomeBack', { name: displayName })}</h2>
            <div class="dashboard-stats">
                <div class="stat-box">
                    <h4>${t('totalPoints')}</h4>
                    <p>${totalPoints}</p>
                </div>
                <div class="stat-box">
                    <h4>${t('modulesCompleted')}</h4>
                    <p>${completedModules} / ${modules.length}</p>
                </div>
                <div class="stat-box">
                    <h4>${t('badgesEarned')}</h4>
                    <p>${badges.length}</p>
                </div>
            </div>

            <h3>${t('yourBadges')}</h3>
            <div id="badgesContainer" class="card-grid" style="margin-bottom: 2.5rem;"></div>

            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                <h3 style="margin-bottom: 0;">${t('yourLearningProgress')}</h3>
                <button onclick="showPage('modules')">${t('browseModules')}</button>
            </div>
            <div id="dashboardProgressContainer" class="card-grid"></div>
        `;

        const badgesContainer = document.getElementById('badgesContainer');
        if (badges.length === 0) {
            badgesContainer.innerHTML = `<div class="panel" style="grid-column: 1 / -1;"><p style="margin: 0;">${t('noBadgesEarned')}</p></div>`;
        } else {
            badges.forEach((entry) => {
                const badge = entry.badge || {};
                const iconVal = badge.icon || '';
                const isUrl = /^https?:\/\/|^\//i.test(iconVal);
                const badgeName = loc(badge, 'name') || 'Badge';
                const badgeDesc = loc(badge, 'description') || '';
                const iconMarkup = isUrl
                    ? `<img src="${escapeHtml(iconVal)}" alt="${escapeHtml(badgeName)}" style="width: 48px; height: 48px; object-fit: contain; margin-bottom: 10px;">`
                    : `<div style="font-size: 2.2rem; margin-bottom: 0.5rem;">${escapeHtml(iconVal || '🏆')}</div>`;

                badgesContainer.innerHTML += `
                    <div class="card" style="align-items: center; text-align: center;">
                        ${iconMarkup}
                        <h4>${escapeHtml(badgeName)}</h4>
                        <p class="card-desc" style="font-size: 0.9rem;">${escapeHtml(badgeDesc)}</p>
                    </div>
                `;
            });
        }

        const progressContainer = document.getElementById('dashboardProgressContainer');
        if (progressList.length === 0) {
            progressContainer.innerHTML = `
                <div class="panel" style="grid-column: 1 / -1;">
                    <p style="margin: 0;">${t('noProgressYet')}</p>
                </div>
            `;
        } else {
            progressList.forEach((p) => {
                const mod = p.moduleId || {};
                const modId = mod._id || p.moduleId;
                const statusClass =
                    p.status === 'COMPLETED'
                        ? 'pill-success'
                        : p.status === 'IN_PROGRESS'
                        ? 'pill-primary'
                        : 'pill-locked';

                const levelPills = Array.isArray(p.levels) && p.levels.length > 0
                    ? `<div class="meta-row" style="margin-top: 0.5rem; margin-bottom: 0;">
                        ${p.levels
                            .map((lvl) => {
                                const icon = lvl.status === 'COMPLETED' ? '✓' : lvl.status === 'LOCKED' ? '🔒' : '•';
                                const cls = lvl.status === 'COMPLETED' ? 'pill-success' : lvl.status === 'LOCKED' ? 'pill-locked' : 'pill-warning';
                                return `<span class="pill ${cls}">L${lvl.levelNumber} ${icon}</span>`;
                            })
                            .join('')}
                       </div>`
                    : '';

                progressContainer.innerHTML += `
                    <div class="card">
                        <div class="meta-row">
                            <span class="pill ${statusClass}">${escapeHtml(locStatus(p.status))}</span>
                            <span class="pill">${t('levelLabel', { num: p.currentLevel || 1 })}</span>
                        </div>
                        <h3>${escapeHtml(loc(mod, 'title') || 'Learning Module')}</h3>
                        <p class="card-desc">${t('scoreLabel')}: <strong>${Math.round(p.moduleScore || 0)}%</strong> &bull; ${t('pointsLabel')}: <strong>${p.totalPoints || 0}</strong></p>
                        ${levelPills}
                        <button onclick="showPage('module-detail', '${escapeHtml(modId)}')">${t('continueBtn')}</button>
                    </div>
                `;
            });
        }
    } catch (err) {
        contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(t('networkError', { msg: err.message }))}</p>`;
    }
}

// Modules View
async function renderModules() {
    contentDiv.innerHTML = `<h2>${t('learningModules')}</h2><p>${t('loadingModules')}</p>`;

    try {
        const requests = [apiFetch('/modules')];
        if (token) {
            requests.push(apiFetch('/progress'));
        }
        const [modResult, progResult] = await Promise.all(requests);

        if (!modResult.res.ok) {
            contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(extractErrorMessage(modResult.data, t('failedModules')))}</p>`;
            return;
        }

        const modules = Array.isArray(modResult.data) ? modResult.data : [];
        const progressList = progResult && progResult.res.ok && Array.isArray(progResult.data) ? progResult.data : [];
        const progressByModule = new Map();
        progressList.forEach((p) => {
            const id = p.moduleId?._id || p.moduleId;
            if (id) progressByModule.set(String(id), p);
        });

        if (modules.length === 0) {
            contentDiv.innerHTML = `
                <h2>${t('learningModules')}</h2>
                <div class="panel">
                    <p style="margin: 0;">${t('noModulesYet')}</p>
                </div>
            `;
            return;
        }

        let html = `<h2>${t('learningModules')}</h2><div class="card-grid">`;
        modules.forEach((mod) => {
            const prog = progressByModule.get(String(mod._id));
            const statusText = prog?.status || 'NOT_STARTED';
            const statusClass =
                statusText === 'COMPLETED'
                    ? 'pill-success'
                    : statusText === 'IN_PROGRESS'
                    ? 'pill-primary'
                    : 'pill-warning';

            html += `
                <div class="card">
                    <div class="meta-row">
                        <span class="pill pill-primary">${escapeHtml(loc(mod, 'topic') || 'Rights')}</span>
                        <span class="pill">${window.currentLang === 'hi' ? 'हिन्दी / EN' : 'EN / हिं'}</span>
                        ${prog ? `<span class="pill ${statusClass}">${escapeHtml(locStatus(statusText))}</span>` : ''}
                    </div>
                    <h3>${escapeHtml(loc(mod, 'title'))}</h3>
                    <p class="card-desc">${escapeHtml(loc(mod, 'description') || '')}</p>
                    ${prog ? `<p style="font-size: 0.88rem; margin-bottom: 0;">${t('scoreLabel')}: <strong>${Math.round(prog.moduleScore || 0)}%</strong> &bull; ${t('levelLabel', { num: prog.currentLevel || 1 })}</p>` : ''}
                    <button onclick="showPage('module-detail', '${escapeHtml(mod._id)}')">${t('openModule')}</button>
                </div>
            `;
        });
        html += `</div>`;
        contentDiv.innerHTML = html;
    } catch (err) {
        contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(t('networkError', { msg: err.message }))}</p>`;
    }
}

// Module Detail + Levels + Feedback View
async function renderModuleDetail(moduleId) {
    contentDiv.innerHTML = `<h2>${t('moduleDetails')}</h2><p>${t('loadingModuleDetail')}</p>`;

    try {
        const requests = [
            apiFetch(`/modules/${moduleId}`),
            apiFetch(`/modules/${moduleId}/levels`),
        ];
        if (token) {
            requests.push(apiFetch(`/progress/${moduleId}`));
            requests.push(apiFetch('/feedback/my'));
        }

        const [modResult, levelsResult, progResult, feedbackResult] = await Promise.all(requests);

        if (!modResult.res.ok) {
            contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(extractErrorMessage(modResult.data, t('failedModuleDetail')))}</p>`;
            return;
        }

        const mod = modResult.data;
        const levels = levelsResult.res.ok && Array.isArray(levelsResult.data) ? levelsResult.data : [];
        const progress = progResult && progResult.res.ok ? progResult.data : null;
        const myFeedbacks = feedbackResult && feedbackResult.res.ok && Array.isArray(feedbackResult.data)
            ? feedbackResult.data.filter((f) => String(f.moduleId?._id || f.moduleId) === String(moduleId))
            : [];

        const levelProgressMap = new Map();
        if (progress && Array.isArray(progress.levels)) {
            progress.levels.forEach((lp) => {
                levelProgressMap.set(String(lp.levelId), lp);
            });
        }

        const intro = loc(mod, 'content', 'introduction') || '';
        const story = loc(mod, 'content', 'story') || '';
        const keyPointsRaw = loc(mod, 'content', 'keyPoints');
        const keyPoints = Array.isArray(keyPointsRaw) ? keyPointsRaw : [];

        let levelsHtml = '';
        if (levels.length === 0) {
            levelsHtml = `<div class="panel"><p style="margin: 0;">${t('noLevelsYet')}</p></div>`;
        } else {
            levelsHtml = `<div class="level-list">`;
            levels.forEach((lvl) => {
                const lp = levelProgressMap.get(String(lvl._id));
                const status = lp?.status || (lvl.levelNumber === 1 ? 'NOT_STARTED' : 'LOCKED');
                const isLocked = status === 'LOCKED';
                const statusClass =
                    status === 'COMPLETED'
                        ? 'pill-success'
                        : status === 'IN_PROGRESS'
                        ? 'pill-primary'
                        : isLocked
                        ? 'pill-locked'
                        : 'pill-warning';

                const btnText = status === 'COMPLETED' ? t('retakeQuiz') : isLocked ? t('locked') : t('startQuiz');
                const bestScoreText = lp && lp.bestQuizScore > 0
                    ? t('bestScore', { score: lp.bestQuizScore })
                    : t('passScore', { score: lvl.unlockRequirement?.minimumScore ?? 50 });

                const lvlTitle = loc(lvl, 'title');
                const lvlDesc = loc(lvl, 'description') || '';

                levelsHtml += `
                    <div class="level-card ${isLocked ? 'locked' : ''}">
                        <div style="flex: 1; min-width: 240px;">
                            <div class="meta-row" style="margin-bottom: 0.45rem;">
                                <span class="pill pill-primary">${t('levelLabel', { num: lvl.levelNumber })}</span>
                                <span class="pill ${statusClass}">${escapeHtml(locStatus(status))}</span>
                                <span class="pill">${escapeHtml(bestScoreText)}</span>
                            </div>
                            <h4 style="margin-bottom: 0.25rem;">${escapeHtml(lvlTitle)}</h4>
                            <p style="margin-bottom: 0; font-size: 0.92rem;">${escapeHtml(lvlDesc)}</p>
                        </div>
                        <div>
                            <button ${isLocked ? 'disabled' : ''} onclick="openLevelQuiz('${escapeHtml(lvl._id)}', '${escapeHtml(moduleId)}')">
                                ${btnText}
                            </button>
                        </div>
                    </div>
                `;
            });
            levelsHtml += `</div>`;
        }

        let pastFeedbackHtml = '';
        if (myFeedbacks.length > 0) {
            pastFeedbackHtml = `
                <div style="margin-top: 1.5rem;">
                    <h4>${t('previousFeedback')}</h4>
                    ${myFeedbacks
                        .map(
                            (fb) => `
                        <div class="panel" style="padding: 1rem 1.25rem; margin-bottom: 0.75rem;">
                            <div class="meta-row" style="margin-bottom: 0.35rem;">
                                ${fb.rating ? `<span class="pill pill-warning">${'★'.repeat(fb.rating)}${'☆'.repeat(5 - fb.rating)} (${fb.rating}/5)</span>` : ''}
                                <span class="pill">${new Date(fb.createdAt).toLocaleDateString()}</span>
                            </div>
                            ${fb.comment ? `<p style="margin: 0;">${escapeHtml(fb.comment)}</p>` : ''}
                        </div>
                    `
                        )
                        .join('')}
                </div>
            `;
        }

        const feedbackSectionHtml = token
            ? `<div style="margin-top: 2.5rem;">
                <h3>${t('shareFeedback')}</h3>
                <form class="panel-form" onsubmit="handleFeedbackSubmit(event, '${escapeHtml(moduleId)}')">
                    <div id="feedbackMsg"></div>
                    <div class="form-group">
                        <label for="feedbackRating">${t('ratingLabel')}</label>
                        <select id="feedbackRating">
                            <option value="5">${t('rating5')}</option>
                            <option value="4">${t('rating4')}</option>
                            <option value="3">${t('rating3')}</option>
                            <option value="2">${t('rating2')}</option>
                            <option value="1">${t('rating1')}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="feedbackComment">${t('commentLabel')}</label>
                        <textarea id="feedbackComment" rows="3" maxlength="1000" placeholder="${escapeHtml(t('commentPlaceholder'))}"></textarea>
                    </div>
                    <button type="submit">${t('submitFeedback')}</button>
                </form>
                ${pastFeedbackHtml}
            </div>`
            : `<div class="panel" style="margin-top: 2rem;">
                <h3 style="margin-bottom: 0.4rem;">${t('readyForQuizTitle')}</h3>
                <p>${t('readyForQuizDesc')}</p>
                <div class="hero-actions">
                    <button onclick="showPage('login')">${t('login')}</button>
                    <button class="btn-secondary" onclick="showPage('register')">${t('createAccount')}</button>
                </div>
               </div>`;

        contentDiv.innerHTML = `
            <button class="btn-secondary" onclick="showPage('modules')" style="margin-bottom: 1.25rem;">&larr; ${t('backToModules')}</button>

            <div class="meta-row">
                <span class="pill pill-primary">${escapeHtml(loc(mod, 'topic') || 'Rights')}</span>
                <span class="pill">${window.currentLang === 'hi' ? 'हिन्दी / EN' : 'EN / हिं'}</span>
                ${progress ? `<span class="pill pill-success">${t('moduleScoreLabel')}: ${Math.round(progress.moduleScore || 0)}%</span>` : ''}
                ${progress ? `<span class="pill">${t('pointsLabel')}: ${progress.totalPoints || 0}</span>` : ''}
            </div>

            <h2>${escapeHtml(loc(mod, 'title'))}</h2>
            <p style="font-size: 1.08rem;">${escapeHtml(loc(mod, 'description') || '')}</p>

            <div class="panel">
                ${intro ? `<h3>${t('introduction')}</h3><p style="color: var(--text-primary);">${escapeHtml(intro)}</p>` : ''}
                ${story ? `<div class="story-box"><h4>${t('story')}</h4><p style="color: var(--text-primary); margin-bottom: 0;">${escapeHtml(story)}</p></div>` : ''}
                ${
                    keyPoints.length > 0
                        ? `<h4>${t('keyPoints')}</h4><ul class="key-points">${keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>`
                        : ''
                }
            </div>

            <h3>${t('moduleLevelsQuizzes')}</h3>
            ${levelsHtml}

            ${feedbackSectionHtml}
        `;
    } catch (err) {
        contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(t('networkError', { msg: err.message }))}</p>`;
    }
}

function openLevelQuiz(levelId, moduleId) {
    if (!token) {
        showPage('login');
        return;
    }
    showPage('quiz', { levelId, moduleId });
}

function getQuizDraftKey(quizId) {
    return `quiz_draft_${user?.id || user?._id || 'anon'}_${quizId}`;
}

function loadQuizDraft(quizId) {
    try {
        const raw = localStorage.getItem(getQuizDraftKey(quizId));
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function saveQuizDraftAnswer(quizId, questionId, selectedAnswer) {
    try {
        const draft = loadQuizDraft(quizId);
        draft[questionId] = selectedAnswer;
        localStorage.setItem(getQuizDraftKey(quizId), JSON.stringify(draft));
    } catch {
        // Ignore storage errors
    }
}

function clearQuizDraft(quizId) {
    try {
        localStorage.removeItem(getQuizDraftKey(quizId));
    } catch {
        // Ignore storage errors
    }
}

// Interactive Quiz View
async function renderQuiz(quizContext) {
    if (!token) return showPage('login');
    if (!quizContext || !quizContext.levelId) return showPage('modules');

    const { levelId, moduleId } = quizContext;
    contentDiv.innerHTML = `<h2>${t('quizTitle')}</h2><p>${t('loadingQuiz')}</p>`;

    try {
        const [{ res, data: quiz }, levelRes] = await Promise.all([
            apiFetch(`/levels/${levelId}/quiz`),
            apiFetch(`/levels/${levelId}`),
        ]);

        if (!res.ok || !quiz) {
            contentDiv.innerHTML = `
                <button class="btn-secondary" onclick="showPage('module-detail', '${escapeHtml(moduleId)}')" style="margin-bottom: 1rem;">&larr; ${t('backToModule')}</button>
                <p class="error-msg">${escapeHtml(extractErrorMessage(quiz, t('noActiveQuiz')))}</p>
            `;
            return;
        }

        const levelTitle = levelRes.res.ok && levelRes.data ? loc(levelRes.data, 'title') : '';
        const attemptsResult = await apiFetch(`/quizzes/${quiz._id}/attempts`);
        const attempts = attemptsResult.res.ok && Array.isArray(attemptsResult.data) ? attemptsResult.data : [];
        const savedDraft = loadQuizDraft(quiz._id);
        const hasRestoredDraft = Object.keys(savedDraft).length > 0;

        const questionsHtml = (quiz.questions || [])
            .map((q, qIdx) => {
                const qText = loc(q, 'question');
                const opts = loc(q, 'options');
                const qOpts = Array.isArray(opts) ? opts : (q.options || []);
                const qExp = loc(q, 'explanation') || '';
                const savedChoice = savedDraft[String(q._id)];
                return `
                    <div class="quiz-question" data-question-id="${escapeHtml(q._id)}" data-explanation="${escapeHtml(qExp)}">
                        <div class="meta-row" style="margin-bottom: 0.5rem;">
                            <span class="pill pill-primary">${t('questionCounter', { idx: qIdx + 1, total: quiz.questions.length })}</span>
                            <span class="pill">${t('ptsSuffix', { pts: q.points || 10 })}</span>
                        </div>
                        <h4>${escapeHtml(qText)}</h4>
                        <div class="quiz-options">
                            ${qOpts
                                .map(
                                    (opt, optIdx) => `
                                <label class="quiz-option">
                                    <input type="radio" name="q_${escapeHtml(q._id)}" value="${optIdx}" ${savedChoice === optIdx ? 'checked' : ''} onchange="saveQuizDraftAnswer('${escapeHtml(quiz._id)}', '${escapeHtml(q._id)}', ${optIdx})">
                                    <span>${escapeHtml(opt)}</span>
                                </label>
                            `
                                )
                                .join('')}
                        </div>
                        <div class="quiz-explanation"></div>
                    </div>
                `;
            })
            .join('');

        contentDiv.innerHTML = `
            <button class="btn-secondary" onclick="showPage('module-detail', '${escapeHtml(moduleId)}')" style="margin-bottom: 1.25rem;">&larr; ${t('backToModule')}</button>
            <div class="meta-row">
                ${levelTitle ? `<span class="pill pill-primary">${escapeHtml(levelTitle)}</span>` : ''}
                <span class="pill">${t('passingScoreLabel', { score: quiz.passingScore || 50 })}</span>
                <span class="pill">${t('pastAttemptsLabel', { count: attempts.length })}</span>
            </div>
            <h2>${escapeHtml(loc(quiz, 'title'))}</h2>
            ${loc(quiz, 'description') ? `<p>${escapeHtml(loc(quiz, 'description'))}</p>` : ''}
            ${hasRestoredDraft ? `<div class="success-msg" style="margin-bottom: 1rem;">${t('draftRestored')}</div>` : ''}

            <div id="quizError" class="error-msg"></div>
            <div id="quizResultBox"></div>

            <form id="quizForm" onsubmit="submitQuizAnswers(event, '${escapeHtml(quiz._id)}', '${escapeHtml(moduleId)}')">
                ${questionsHtml}
                <button type="submit" id="submitQuizBtn">${t('submitQuiz')}</button>
            </form>
        `;
    } catch (err) {
        contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(t('networkError', { msg: err.message }))}</p>`;
    }
}

async function submitQuizAnswers(e, quizId, moduleId) {
    e.preventDefault();
    const errorDiv = document.getElementById('quizError');
    const resultBox = document.getElementById('quizResultBox');
    const submitBtn = document.getElementById('submitQuizBtn');
    errorDiv.textContent = '';

    const questionEls = document.querySelectorAll('.quiz-question');
    const answers = [];

    for (const el of questionEls) {
        const questionId = el.getAttribute('data-question-id');
        const checked = el.querySelector('input[type="radio"]:checked');
        if (!checked) {
            errorDiv.textContent = t('answerAllError');
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        answers.push({
            questionId,
            selectedAnswer: parseInt(checked.value, 10),
        });
    }

    submitBtn.disabled = true;
    submitBtn.textContent = t('submittingQuiz');

    try {
        const { res, data } = await apiFetch(`/quizzes/${quizId}/submit`, {
            method: 'POST',
            body: JSON.stringify({ answers }),
        });

        if (!res.ok) {
            errorDiv.textContent = extractErrorMessage(data, t('submitQuizFailed'));
            submitBtn.disabled = false;
            submitBtn.textContent = t('submitQuiz');
            return;
        }

        clearQuizDraft(quizId);
        const passed = Boolean(data.passed);
        const newBadges = Array.isArray(data.newBadges) ? data.newBadges : [];
        const badgeBanner =
            newBadges.length > 0
                ? `<p style="margin-top: 0.5rem; margin-bottom: 0;"><strong>${t('newBadgesEarned')}:</strong> ${newBadges.map((b) => escapeHtml(loc(b, 'name'))).join(', ')}</p>`
                : '';

        let progressionBanner = '';
        if (passed && data.progress) {
            if (data.progress.status === 'COMPLETED') {
                progressionBanner = `<p style="margin-top: 0.4rem; margin-bottom: 0;"><strong>${t('moduleCompletedNotice')}</strong></p>`;
            } else if (Array.isArray(data.progress.levels) && data.progress.levels.some((l) => l.status === 'NOT_STARTED')) {
                progressionBanner = `<p style="margin-top: 0.4rem; margin-bottom: 0;"><strong>${t('nextLevelUnlocked')}</strong></p>`;
            }
        }

        const pointsNote = data.pointsAwarded
            ? t('pointsAddedNote', { pts: data.pointsEarned })
            : t('repeatAttemptNote', { pts: data.pointsEarned });

        resultBox.innerHTML = `
            <div class="${passed ? 'success-msg' : 'error-msg'}" style="margin-bottom: 1.5rem;">
                <h3 style="margin-bottom: 0.4rem;">${passed ? t('quizPassedTitle') : t('quizPracticeTitle')}</h3>
                <p style="margin-bottom: 0.3rem; color: inherit;"><strong>${t('yourScore')}:</strong> ${data.score}% &bull; ${escapeHtml(pointsNote)}</p>
                ${progressionBanner}
                ${badgeBanner}
                <div style="margin-top: 1rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
                    <button type="button" onclick="showPage('module-detail', '${escapeHtml(moduleId)}')">${t('returnToModule')}</button>
                    <button type="button" class="btn-secondary" onclick="showPage('dashboard')">${t('viewDashboard')}</button>
                </div>
            </div>
        `;

        const evalMap = new Map();
        (data.attempt?.answers || []).forEach((a) => {
            evalMap.set(String(a.questionId), a.isCorrect);
        });

        questionEls.forEach((el) => {
            const qId = el.getAttribute('data-question-id');
            const isCorrect = evalMap.get(qId);
            const expText = el.getAttribute('data-explanation');
            const expBox = el.querySelector('.quiz-explanation');

            if (isCorrect === true) {
                el.style.borderColor = 'var(--success)';
            } else if (isCorrect === false) {
                el.style.borderColor = 'var(--error)';
            }
            if (expBox && expText) {
                expBox.innerHTML = `<p style="margin-top: 0.75rem; margin-bottom: 0; font-size: 0.9rem; color: var(--text-secondary);"><strong>${isCorrect ? '✓' : '✕'}</strong> ${escapeHtml(expText)}</p>`;
            }
            el.querySelectorAll('input[type="radio"]').forEach((input) => {
                input.disabled = true;
            });
        });

        submitBtn.style.display = 'none';
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
        errorDiv.textContent = t('networkError', { msg: err.message });
        submitBtn.disabled = false;
        submitBtn.textContent = t('submitQuiz');
    }
}

// Feedback Handler
async function handleFeedbackSubmit(e, moduleId) {
    e.preventDefault();
    const rating = parseInt(document.getElementById('feedbackRating').value, 10);
    const comment = document.getElementById('feedbackComment').value.trim();
    const msgDiv = document.getElementById('feedbackMsg');
    msgDiv.innerHTML = '';

    try {
        const payload = { moduleId, rating };
        if (comment) payload.comment = comment;

        const { res, data } = await apiFetch('/feedback', {
            method: 'POST',
            body: JSON.stringify(payload),
        });

        if (res.ok) {
            msgDiv.innerHTML = `<div class="success-msg">${t('feedbackSaved')}</div>`;
            setTimeout(() => renderModuleDetail(moduleId), 900);
        } else {
            msgDiv.innerHTML = `<div class="error-msg">${escapeHtml(extractErrorMessage(data, t('feedbackFailed')))}</div>`;
        }
    } catch (err) {
        msgDiv.innerHTML = `<div class="error-msg">${escapeHtml(t('networkError', { msg: err.message }))}</div>`;
    }
}

// Knowledge Hub View
async function renderKnowledge(activeType = 'ALL') {
    contentDiv.innerHTML = `<h2>${t('knowledgeHub')}</h2><p>${t('loadingKnowledge')}</p>`;

    const query = activeType && activeType !== 'ALL' ? `?type=${encodeURIComponent(activeType)}` : '';

    try {
        const { res, data } = await apiFetch(`/knowledge${query}`);
        if (!res.ok) {
            contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(extractErrorMessage(data, t('failedKnowledge')))}</p>`;
            return;
        }

        const items = Array.isArray(data) ? data : [];
        const types = ['ALL', 'ARTICLE', 'FAQ', 'CASE'];
        const tabsHtml = types
            .map(
                (typeKey) =>
                    `<button class="tab-btn ${activeType === typeKey ? 'active' : ''}" aria-pressed="${activeType === typeKey}" onclick="showPage('knowledge', '${typeKey}')">${t(`filter${typeKey}`)}</button>`
            )
            .join('');

        let listHtml = '';
        if (items.length === 0) {
            listHtml = `<div class="panel"><p style="margin: 0;">${t('noKnowledgeItems')}</p></div>`;
        } else {
            listHtml = `<div class="card-grid">`;
            items.forEach((item) => {
                listHtml += `
                    <div class="card">
                        <div class="meta-row">
                            <span class="pill pill-primary">${escapeHtml(locType(item.type))}</span>
                            <span class="pill">${window.currentLang === 'hi' ? 'हिन्दी / EN' : 'EN / हिं'}</span>
                            ${loc(item, 'sourceName') ? `<span class="pill pill-success">${escapeHtml(loc(item, 'sourceName'))}</span>` : ''}
                        </div>
                        <h3>${escapeHtml(loc(item, 'title'))}</h3>
                        <p class="card-desc">${escapeHtml(loc(item, 'summary') || (loc(item, 'content') || '').slice(0, 140))}</p>
                        <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; margin-top: 1rem;">
                            <button style="margin-top: 0;" onclick="showPage('knowledge-detail', '${escapeHtml(item._id)}')">${t('readMore')}</button>
                            ${item.sourceUrl ? `<a class="source-link" href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${t('officialSource')} &nearr;</a>` : ''}
                        </div>
                    </div>
                `;
            });
            listHtml += `</div>`;
        }

        contentDiv.innerHTML = `
            <h2>${t('knowledgeHub')}</h2>
            <p>${t('knowledgeSubtitle')}</p>
            <div class="filter-tabs">${tabsHtml}</div>
            ${listHtml}
        `;
    } catch (err) {
        contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(t('networkError', { msg: err.message }))}</p>`;
    }
}

async function renderKnowledgeDetail(id) {
    contentDiv.innerHTML = `<h2>${t('knowledgeHub')}</h2><p>${t('loadingArticle')}</p>`;

    try {
        const { res, data: item } = await apiFetch(`/knowledge/${id}`);
        if (!res.ok || !item) {
            contentDiv.innerHTML = `
                <button class="btn-secondary" onclick="showPage('knowledge')" style="margin-bottom: 1rem;">&larr; ${t('backToKnowledge')}</button>
                <p class="error-msg">${escapeHtml(extractErrorMessage(item, t('knowledgeNotFound')))}</p>
            `;
            return;
        }

        const relTitle = item.relatedModuleId ? loc(item.relatedModuleId, 'title') : '';

        contentDiv.innerHTML = `
            <button class="btn-secondary" onclick="showPage('knowledge')" style="margin-bottom: 1.25rem;">&larr; ${t('backToKnowledge')}</button>
            <div class="meta-row">
                <span class="pill pill-primary">${escapeHtml(locType(item.type))}</span>
                <span class="pill">${window.currentLang === 'hi' ? 'हिन्दी / EN' : 'EN / हिं'}</span>
                ${loc(item, 'sourceName') ? `<span class="pill pill-success">${escapeHtml(loc(item, 'sourceName'))}</span>` : ''}
                ${relTitle ? `<span class="pill">${escapeHtml(t('moduleTag', { title: relTitle }))}</span>` : ''}
            </div>
            <h2>${escapeHtml(loc(item, 'title'))}</h2>
            <div class="panel">
                ${loc(item, 'summary') ? `<p style="font-size: 1.05rem; font-weight: 500; color: var(--secondary-color);">${escapeHtml(loc(item, 'summary'))}</p>` : ''}
                <p style="color: var(--text-primary); white-space: pre-line;">${escapeHtml(loc(item, 'content') || '')}</p>
                ${item.sourceUrl ? `<p style="margin-bottom: 0; margin-top: 1.25rem;"><a class="source-link" href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${t('viewOfficialDoc')} &nearr;</a></p>` : ''}
            </div>
        `;
    } catch (err) {
        contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(t('networkError', { msg: err.message }))}</p>`;
    }
}

// Leaderboard View
async function renderLeaderboard() {
    if (!token) return showPage('login');

    contentDiv.innerHTML = `<h2>${t('leaderboardTitle')}</h2><p>${t('loadingLeaderboard')}</p>`;

    try {
        const { res, data } = await apiFetch('/leaderboard');
        if (!res.ok) {
            contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(extractErrorMessage(data, t('failedLeaderboard')))}</p>`;
            return;
        }

        const list = Array.isArray(data) ? data : [];
        if (list.length === 0) {
            contentDiv.innerHTML = `
                <h2>${t('leaderboardTitle')}</h2>
                <div class="panel"><p style="margin: 0;">${t('noLeaderboardYet')}</p></div>
            `;
            return;
        }

        let rowsHtml = '';
        list.forEach((entry, index) => {
            const rank = entry.rank || index + 1;
            const rankLabel = rank === 1 ? '🥇 1' : rank === 2 ? '🥈 2' : rank === 3 ? '🥉 3' : `${rank}`;
            rowsHtml += `
                <tr>
                    <td><strong>${rankLabel}</strong></td>
                    <td style="font-weight: 500;">${escapeHtml(entry.name || 'Learner')}</td>
                    <td>${entry.modulesCompleted ?? 0}</td>
                    <td>${entry.totalPoints ?? 0}</td>
                    <td style="text-align: right; font-weight: 700; color: var(--primary-color);">${entry.overallScore ?? entry.totalPoints ?? 0}</td>
                </tr>
            `;
        });

        contentDiv.innerHTML = `
            <h2>${t('leaderboardTitle')}</h2>
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>${t('colRank')}</th>
                            <th>${t('colLearner')}</th>
                            <th>${t('colModulesCompleted')}</th>
                            <th>${t('colTotalPoints')}</th>
                            <th style="text-align: right;">${t('colOverallScore')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
        `;
    } catch (err) {
        contentDiv.innerHTML = `<p class="error-msg">${escapeHtml(t('networkError', { msg: err.message }))}</p>`;
    }
}

// Run init on load
init();
