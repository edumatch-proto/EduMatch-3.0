/* =========================================================
   EDUMATCH — Extra features
   Theme, login, terms, filters, auto-update, mock exams, reviewers.
   NOTE: accounts and scores are stored in this browser only
   (localStorage). This is a prototype, not secure authentication.
   ========================================================= */
(function () {
    const $ = (id) => document.getElementById(id);
    const store = {
        get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
        set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    };

    /* ---------- THEME ---------- */
    const root = document.documentElement;
    function setTheme(t) { root.setAttribute("data-theme", t); store.set("em_theme", t); }
    setTheme(store.get("em_theme", window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
    $("themeToggle").addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

    /* ---------- COLOR MODE (ROYGBIV accent) ---------- */
    const ACCENTS = ["", "red", "orange", "yellow", "green", "blue", "indigo", "violet"];
    function setAccent(a, animate) {
        if (ACCENTS.indexOf(a) < 0) a = "";
        if (animate) { root.classList.add("accent-fade"); setTimeout(() => root.classList.remove("accent-fade"), 450); }
        if (a) root.setAttribute("data-accent", a); else root.removeAttribute("data-accent");
        store.set("em_accent", a);
        document.querySelectorAll(".cp-swatch").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.accent || "") === a)));
        if (window.emSyncBar) window.emSyncBar();
    }
    setAccent(store.get("em_accent", ""), false);
    document.querySelectorAll(".cp-swatch").forEach((b) => b.addEventListener("click", () => setAccent(b.dataset.accent || "", true)));

    /* ---------- LOGIN / SIGN UP (required before using the site) ---------- */
    let user = store.get("em_session", null);
    let mode = "login";

    async function hashPw(u, p) {
        const s = u.toLowerCase() + ":" + p;
        if (window.crypto && crypto.subtle) {
            const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
            return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
        }
        return btoa(unescape(encodeURIComponent(s)));
    }
    const EASE = "cubic-bezier(.22,.8,.24,1)";
    const calmMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    // small soft fade + rise, used when text changes
    function softSwap(el) {
        if (!el || !el.animate || calmMotion()) return;
        el.animate([{ opacity: 0, transform: "translateY(7px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: EASE });
    }
    function setMode(m) {
        const changed = m !== mode;
        mode = m;
        $("tabLogin").classList.toggle("active", m === "login");
        $("tabSignup").classList.toggle("active", m === "signup");
        $("tabLogin").setAttribute("aria-selected", m === "login" ? "true" : "false");
        $("tabSignup").setAttribute("aria-selected", m === "signup" ? "true" : "false");
        const tabs = document.querySelector(".auth-tabs"); if (tabs) tabs.dataset.mode = m;
        $("authTitle").textContent = m === "login" ? "Welcome back" : "Create your account";
        $("authSubmit").textContent = m === "login" ? "Log in" : "Sign up";
        $("authSubmit").classList.remove("is-loading", "is-success");
        $("authTermsRow").classList.toggle("hidden", m === "login");
        $("authPass").autocomplete = m === "login" ? "current-password" : "new-password";
        $("authError").textContent = "";
        $("authError").classList.remove("show");
        if (changed) { softSwap($("authTitle")); softSwap($("authSubmit")); }
    }
    // error message eases in and the form gives a tiny shake
    function showAuthError(m) {
        const box = $("authError");
        $("authSubmit").classList.remove("is-loading", "is-success");
        box.textContent = m;
        box.classList.add("show");
        if (!calmMotion() && box.animate) {
            box.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: EASE });
            $("authForm").animate(
                [{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(6px)" }, { transform: "translateX(-4px)" }, { transform: "translateX(2px)" }, { transform: "translateX(0)" }],
                { duration: 420, easing: "ease-out" }
            );
        }
    }
    $("tabLogin").addEventListener("click", () => setMode("login"));
    $("tabSignup").addEventListener("click", () => setMode("signup"));
    $("authButton").addEventListener("click", () => { user = null; store.set("em_session", null); refreshAuth(); });
    const authScreen = $("authModal");
    const authCard = $("authCard");
    const lampTap = $("lampTap");
    // Phone browser bar colour follows the room: dark before the lamp, warm light after.
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const setBarColor = (c) => { if (themeMeta) themeMeta.setAttribute("content", c); };
    function syncBar() { setBarColor(getComputedStyle(root).getPropertyValue("--bg").trim() || "#f6e4da"); }
    window.emSyncBar = () => { if (user) syncBar(); };
    function resetLampGate() {
        setBarColor("#24150f");
        authScreen.classList.remove("lamp-awake", "lamp-lighting", "lamp-form-ready", "auth-leaving");
        authCard.classList.add("hidden");
        lampTap.setAttribute("aria-expanded", "false");
        $("lampCaption").innerHTML = '<span>✦</span> Tap the lamp to light up your study space <span>✦</span>';
    }
    lampTap.addEventListener("click", () => {
        if (authScreen.classList.contains("lamp-awake")) return;
        // Start the lamp, sparkle trail and room illumination first.
        // Reveal the form only after the warm light has had time to spread.
        // Remember where the duck is, switch layout, then glide it to its new spot
        // (otherwise it would jump from the big centred position to the side/top).
        const sceneEl = authScreen.querySelector(".auth-scene");
        const duckEl = authScreen.querySelector(".duck-led");
        const from = duckEl.getBoundingClientRect();
        authScreen.classList.add("lamp-awake", "lamp-lighting");
        try {
            const to = duckEl.getBoundingClientRect();
            const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (!calm && sceneEl.animate && to.width && to.height) {
                const sc = Math.min(Math.max(from.height / to.height, 0.3), 3);
                const dx = (from.left + from.width / 2) - (to.left + to.width / 2);
                const dy = (from.top + from.height / 2) - (to.top + to.height / 2);
                const sr = sceneEl.getBoundingClientRect();
                sceneEl.style.transformOrigin = ((to.left + to.width / 2) - sr.left) + "px " + ((to.top + to.height / 2) - sr.top) + "px";
                sceneEl.animate(
                    [{ transform: "translate(" + dx + "px," + dy + "px) scale(" + sc + ")" }, { transform: "none" }],
                    { duration: 1100, easing: "cubic-bezier(.22,.72,.28,1)" }
                ).onfinish = () => { sceneEl.style.transformOrigin = ""; };
            }
        } catch (e) { /* animation is a nicety; the layout still works without it */ }
        window.setTimeout(() => setBarColor("#ffe8d6"), 900);
        lampTap.setAttribute("aria-expanded", "true");
        $("lampCaption").innerHTML = '<span>✦</span> A little light for your next chapter <span>✦</span>';
        window.setTimeout(() => {
            authCard.classList.remove("hidden");
            authScreen.classList.add("lamp-form-ready");
            // Avoid forcing the mobile keyboard open immediately after the reveal.
            // Desktop users still get the convenient focus on the username field.
            const isTouchLayout = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
            if (!isTouchLayout) window.setTimeout(() => $("authUser").focus({ preventScroll: true }), 950);
        }, 1750);
    });

    $("authForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const u = $("authUser").value.trim(), p = $("authPass").value;
        const err = showAuthError;
        $("authError").classList.remove("show"); $("authError").textContent = "";
        $("authSubmit").classList.add("is-loading");
        if (!/^[A-Za-z0-9_.-]{3,20}$/.test(u)) return err("Username: 3–20 letters, numbers, . _ or -");
        if (p.length < 6) return err("Password must be at least 6 characters.");
        const users = store.get("em_users", {});
        const key = u.toLowerCase(), h = await hashPw(u, p);
        if (mode === "signup") {
            if (!$("authTerms").checked) return err("You must agree to the Terms and Conditions to sign up.");
            if (users[key]) return err("That username is already taken.");
            users[key] = { name: u, h, agreedAt: new Date().toISOString() };
            store.set("em_users", users);
        } else if (!users[key] || users[key].h !== h) {
            return err("Incorrect username or password.");
        }
        user = users[key].name;
        store.set("em_session", user);
        // smooth goodbye: button confirms, card lifts away, screen fades, then the site appears
        $("authSubmit").classList.remove("is-loading");
        $("authSubmit").classList.add("is-success");
        $("authSubmit").textContent = "Welcome! ✓";
        $("authForm").reset();
        authScreen.classList.add("auth-leaving");
        window.setTimeout(refreshAuth, calmMotion() ? 0 : 650);
    });

    /* ---------- TERMS ---------- */
    const openTerms = () => $("termsModal").classList.remove("hidden");
    const closeTerms = () => $("termsModal").classList.add("hidden");
    document.querySelectorAll("[data-open-terms]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openTerms(); }));
    $("closeTermsModal").addEventListener("click", closeTerms);
    $("termsOverlay").addEventListener("click", closeTerms);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeTerms(); });

    /* ---------- DASHBOARD (greeting, ring, stats, calendar) ---------- */
    const RING = 2 * Math.PI * 52;
    function updateRing() {
        const ids = ["studentName", "strand", "gwa", "course", "interest", "province"];
        const pct = Math.round(ids.filter((id) => $(id).value.trim() !== "").length / ids.length * 100);
        $("ringFill").style.strokeDasharray = RING;
        $("ringFill").style.strokeDashoffset = RING * (1 - pct / 100);
        $("ringPct").textContent = pct + "%";
        $("navProfileDot").hidden = pct === 100;
    }
    ["studentName", "strand", "gwa", "course", "interest", "province"].forEach((id) => {
        $(id).addEventListener("input", updateRing); $(id).addEventListener("change", updateRing);
    });

    function renderDash() {
        const d = new Date(), h = d.getHours();
        $("sideName").textContent = user || "Guest";
        $("sideAvatar").textContent = (user || "?").charAt(0).toUpperCase();
        if ($("fmAvatar")) $("fmAvatar").textContent = (user || "?").charAt(0).toUpperCase();
        $("greeting").textContent = "Good " + (h < 12 ? "morning" : h < 18 ? "afternoon" : "evening") + (user ? ", " + user : "");
        $("statSchools").textContent = schools.length;
        $("statScholarships").textContent = scholarships.length;
        $("statProvinces").textContent = new Set(schools.map((s) => s.province)).size;
        $("statCourses").textContent = Object.keys(COURSE_STRANDS).length;
        $("statQuestions").textContent = EXAM_BANK.length;
        $("statTopics").textContent = REVIEWERS.reduce((n, s) => n + s.cards.length, 0);
        const best = user ? store.get("em_best_full_" + user, null) : null;
        $("statBest").textContent = !best ? "–" : Math.round(best.s / best.t * 100) + "%";
        $("todayNum").textContent = String(d.getDate()).padStart(2, "0");
        $("todayDay").textContent = d.toLocaleDateString("en-US", { weekday: "long" });
        $("todayMonth").textContent = d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
        const mon = new Date(d); mon.setDate(d.getDate() - ((d.getDay() + 6) % 7));
        $("weekStrip").innerHTML = [0, 1, 2, 3, 4, 5, 6].map((i) => {
            const day = new Date(mon); day.setDate(mon.getDate() + i);
            return `<span class="${day.toDateString() === d.toDateString() ? "today" : ""}"><small>${"MTWTFSS"[i]}</small>${day.getDate()}</span>`;
        }).join("");
        updateRing();
    }

    function refreshAuth() {
        document.body.classList.toggle("locked", !user);
        $("authModal").classList.toggle("hidden", !!user);
        if (user) {
            syncBar();
            if (!$("studentName").value) $("studentName").value = user;
            renderMock(); renderReviewers();
        } else { setMode("login"); resetLampGate(); }
        renderDash();
    }

    /* highlight the sidebar link of the section being viewed */
    const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) navAnchors.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-35% 0px -55% 0px" });
    navAnchors.forEach((l) => { const s = document.querySelector(l.getAttribute("href")); if (s) io.observe(s); });

    /* floating tab bar (phones): highlight the section in view */
    const tabLinks = [...document.querySelectorAll("#fmTabbar a")];
    const tabIo = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) tabLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-35% 0px -55% 0px" });
    tabLinks.forEach((l) => { const s = document.querySelector(l.getAttribute("href")); if (s) tabIo.observe(s); });

    /* ---------- FILTERS + AUTO-UPDATE ---------- */
    let shown = false;
    const fProv = $("filterProvince"), fType = $("filterType");
    [...new Set(schools.map((s) => s.province))].sort().forEach((p) => {
        const o = document.createElement("option"); o.value = p; o.textContent = p; fProv.appendChild(o);
    });

    function currentStudent() {
        return {
            name: $("studentName").value.trim(), grade: $("gradeLevel").value, strand: $("strand").value,
            gwa: Number($("gwa").value), course: $("course").value, otherCourse: $("otherCourseText").value.trim(),
            interest: $("interest").value, province: $("province").value, institutionType: $("institutionType").value
        };
    }
    function autoUpdate() {
        if (shown && $("recommendationForm").checkValidity()) generateRecommendations(currentStudent());
    }
    $("recommendationForm").addEventListener("submit", () => { shown = true; });
    ["studentName", "strand", "gwa", "course", "otherCourseText", "interest", "province", "institutionType"]
        .forEach((id) => $(id).addEventListener("change", autoUpdate));
    fProv.addEventListener("change", () => { activeFilters.province = fProv.value; autoUpdate(); });
    fType.addEventListener("change", () => { activeFilters.type = fType.value; autoUpdate(); });
    $("printButton").addEventListener("click", () => window.print());

    /* ---------- MOCK EXAM (questions come from the SASE / SHSEE learning materials) ---------- */
    const SUBJECTS = ["English", "Mathematics", "Science", "Aptitude"];
    const MODES = {
        full: { label: "Full Mock Exam", desc: "15 English · 15 Math · 15 Science · 10 Aptitude", min: 60, plan: { English: 15, Mathematics: 15, Science: 15, Aptitude: 10 } },
        English: { label: "English", desc: "Vocabulary, usage, errors, sequencing, reading", min: 20, plan: { English: 20 } },
        Mathematics: { label: "Mathematics", desc: "Arithmetic, algebra, geometry, rates", min: 30, plan: { Mathematics: 20 } },
        Science: { label: "Science", desc: "Chemistry, physics, earth science, biology", min: 25, plan: { Science: 20 } },
        Aptitude: { label: "Aptitude", desc: "Number series, letter series, analogies", min: 25, plan: { Aptitude: 20 } }
    };
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    function sample(subject, n) {
        const groups = {};
        EXAM_BANK.filter((q) => q.s === subject).forEach((q) => { (groups[q.t] = groups[q.t] || []).push(q); });
        const lists = Object.values(groups).map((g) => shuffle(g.slice()));
        const out = [];
        while (out.length < n && lists.some((l) => l.length)) lists.forEach((l) => { if (l.length && out.length < n) out.push(l.pop()); });
        return out;
    }
    const fmt = (t) => esc(t).replace(/\n/g, "<br>");

    function renderMock() {
        $("mockApp").innerHTML = `<div class="mode-grid">${Object.keys(MODES).map((k) => {
            const m = MODES[k], best = store.get("em_best_" + k + "_" + user, null);
            return `<div class="exam-card mode-card${k === "full" ? " featured" : ""}">
                <h3>${m.label}</h3><p>${m.desc}</p><p class="form-note">${m.min} minutes${best ? " · Best: " + best.s + "/" + best.t : ""}</p>
                <button class="primary-button" type="button" data-mode="${k}">Start</button></div>`;
        }).join("")}</div>
        <p class="form-note" style="text-align:center;margin-top:16px">Questions and answers come from the SASE and SHSEE Learning Materials Compilation. Each attempt picks a different set. The time limits are practice settings.</p>`;
        $("mockApp").querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => startExam(b.dataset.mode)));
    }

    function startExam(mode) {
        const cfg = MODES[mode];
        const qs = [].concat(...Object.keys(cfg.plan).map((s) => sample(s, cfg.plan[s])));
        let left = cfg.min * 60, done = false;
        $("mockApp").innerHTML = `
            <div class="exam-card">
                <div class="exam-bar"><strong>${cfg.label} · ${qs.length} questions · Time left: <span id="examTimer"></span></strong></div>
                <form id="examForm">
                    ${qs.map((q, i) => `
                    <fieldset class="q"><legend>${i + 1}. ${fmt(q.q)} <small>(${esc(q.s)} · ${esc(q.t)})</small></legend>
                        ${q.o.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}
                    </fieldset>`).join("")}
                    <button class="primary-button" type="submit">Submit Answers</button>
                </form>
            </div>`;
        const tick = () => { $("examTimer").textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0"); };
        tick();
        const timer = setInterval(() => { left--; if (!$("examTimer")) return clearInterval(timer); tick(); if (left <= 0) finish(); }, 1000);

        function finish() {
            if (done) return; done = true; clearInterval(timer);
            let score = 0; const by = {}; const missed = [];
            qs.forEach((q, i) => {
                const p = document.querySelector(`input[name="q${i}"]:checked`);
                const key = q.s; by[key] = by[key] || [0, 0]; by[key][1]++;
                if (p && Number(p.value) === q.a) { score++; by[key][0]++; }
                else missed.push({ n: i + 1, q, mine: p ? q.o[Number(p.value)] : "No answer" });
            });
            const best = store.get("em_best_" + mode + "_" + user, null);
            if (!best || score / qs.length > best.s / best.t) store.set("em_best_" + mode + "_" + user, { s: score, t: qs.length });
            renderDash();
            $("mockApp").innerHTML = `
                <div class="exam-card">
                    <h3>Your score: ${score} / ${qs.length} (${Math.round(score / qs.length * 100)}%)</h3>
                    <ul class="area-list">${Object.keys(by).map((a) => `<li>${esc(a)}: ${by[a][0]}/${by[a][1]}</li>`).join("")}</ul>
                    ${missed.length ? `<h4>Review your misses</h4><ul class="missed">${missed.map((m) => `<li><strong>${m.n}.</strong> ${fmt(m.q.q)}<br>Your answer: ${esc(m.mine)}<br><span class="ans">Correct answer: ${esc(m.q.o[m.q.a])}</span></li>`).join("")}</ul>` : "<p>Perfect score!</p>"}
                    <button class="primary-button" id="backExam" type="button">Back to Exam Home</button>
                </div>`;
            $("backExam").addEventListener("click", renderMock);
            window.scrollTo({ top: $("mock-exams").offsetTop - 20, behavior: "smooth" });
        }
        $("examForm").addEventListener("submit", (e) => { e.preventDefault(); finish(); });
    }

    /* ---------- REVIEWERS (notes taken from the same learning materials) ---------- */
    function renderReviewers() {
        $("revApp").innerHTML = REVIEWERS.map((sec) =>
            `<h3 class="rev-subject">${esc(sec.subject)}</h3>` +
            sec.cards.map((c) => `<details class="rev-card"><summary>${esc(c.t)}</summary><ul>${c.pts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></details>`).join("")
        ).join("") + `<p class="form-note">Summarized from the SASE and SHSEE Learning Materials Compilation. Confirm exam details with the school.</p>`;
    }

    /* ---------- SIDEBAR: collapse, search, theme switch state ---------- */
    const setCollapsed = (on) => {
        document.body.classList.toggle("side-collapsed", on);
        $("collapseBtn").textContent = on ? "›" : "‹";
        $("collapseBtn").setAttribute("aria-expanded", on ? "false" : "true");
        $("collapseBtn").setAttribute("aria-label", on ? "Expand sidebar" : "Collapse sidebar");
        store.set("em_side_collapsed", on);
    };
    setCollapsed(store.get("em_side_collapsed", false) === true);
    $("collapseBtn").addEventListener("click", () => setCollapsed(!document.body.classList.contains("side-collapsed")));
    $("navSearch").addEventListener("input", () => {
        const q = $("navSearch").value.trim().toLowerCase();
        document.querySelectorAll(".nav-links a").forEach((a) => a.classList.toggle("hide-by-search", q !== "" && !a.textContent.toLowerCase().includes(q)));
    });
    $("navSearch").addEventListener("keydown", (e) => {
        if (e.key === "Enter") { const a = document.querySelector(".nav-links a:not(.hide-by-search)"); if (a) { a.click(); location.hash = a.getAttribute("href"); $("navSearch").value = ""; $("navSearch").dispatchEvent(new Event("input")); } }
    });
    $("themeToggle").addEventListener("click", () => { $("themeToggle").setAttribute("aria-pressed", root.getAttribute("data-theme") === "dark" ? "true" : "false"); if (window.emSyncBar) window.emSyncBar(); });

    refreshAuth();
})();

/* =========================================================
   GLASS DROPDOWNS (v5)
   Replaces the plain browser dropdown list with glass option
   cards (same look as the mock-exam cards). The real <select>
   stays in the page, hidden, so values, validation and the rest
   of the code keep working. Desktop: popover. Phone: bottom sheet.
   ========================================================= */
(function () {
    "use strict";
    // let programmatic `select.value = ...` refresh the glass button too
    try {
        const d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
        Object.defineProperty(HTMLSelectElement.prototype, "value", {
            configurable: true,
            get() { return d.get.call(this); },
            set(v) { d.set.call(this, v); this.dispatchEvent(new Event("glass:sync")); }
        });
        const s = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "selectedIndex");
        Object.defineProperty(HTMLSelectElement.prototype, "selectedIndex", {
            configurable: true,
            get() { return s.get.call(this); },
            set(v) { s.set.call(this, v); this.dispatchEvent(new Event("glass:sync")); }
        });
    } catch (e) {}

    let openInst = null;
    let uid = 0;

    const backdrop = document.createElement("div");
    backdrop.className = "gs-backdrop";
    document.body.appendChild(backdrop);

    function enhance(select) {
        if (select.dataset.glass) return;
        select.dataset.glass = "1";
        const id = "gs" + (++uid);
        const labelEl = select.id ? document.querySelector('label[for="' + select.id + '"]') : select.closest("label");
        const labelText = labelEl ? (labelEl.childNodes[0] && labelEl.childNodes[0].nodeType === 3 ? labelEl.childNodes[0].textContent.trim() : labelEl.textContent.trim().split("\n")[0].trim()) : "Choose an option";

        const wrap = document.createElement("div");
        wrap.className = "gs";
        select.parentNode.insertBefore(wrap, select);
        wrap.appendChild(select);
        select.classList.add("gs-native");
        select.tabIndex = -1;
        select.setAttribute("aria-hidden", "true");

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gs-btn";
        btn.setAttribute("aria-haspopup", "listbox");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<span class="gs-value"></span><svg class="gs-caret" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        wrap.appendChild(btn);
        if (select.id && labelEl && labelEl.tagName === "LABEL" && labelEl.htmlFor === select.id) {
            btn.setAttribute("aria-labelledby", labelEl.id || (labelEl.id = id + "-l"));
        }

        const panel = document.createElement("div");
        panel.className = "gs-panel";
        panel.setAttribute("role", "listbox");
        panel.id = id;
        panel.innerHTML = '<div class="gs-grab"></div><div class="gs-title"></div><div class="gs-list"></div>';
        panel.querySelector(".gs-title").textContent = labelText;
        document.body.appendChild(panel);
        const list = panel.querySelector(".gs-list");

        function opts() {
            return [...select.options].filter((o) => !(select.required && o.value === ""));
        }
        function render() {
            list.innerHTML = "";
            opts().forEach((o) => {
                const it = document.createElement("button");
                it.type = "button";
                it.className = "gs-opt";
                it.setAttribute("role", "option");
                it.dataset.value = o.value;
                it.disabled = o.disabled;
                it.innerHTML = '<span class="gs-opt-text"></span><span class="gs-tick" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
                it.querySelector(".gs-opt-text").textContent = o.textContent;
                list.appendChild(it);
            });
            sync();
        }
        function sync() {
            const cur = select.options[select.selectedIndex];
            const isPlaceholder = !cur || (cur.value === "" && select.required);
            const v = btn.querySelector(".gs-value");
            v.textContent = cur ? cur.textContent : "";
            btn.classList.toggle("is-placeholder", isPlaceholder);
            btn.classList.remove("is-invalid");
            list.querySelectorAll(".gs-opt").forEach((it) => {
                const on = !isPlaceholder && it.dataset.value === select.value;
                it.classList.toggle("is-selected", on);
                it.setAttribute("aria-selected", on ? "true" : "false");
            });
        }

        function position() {
            if (window.matchMedia("(max-width: 850px)").matches) { panel.style.cssText = ""; return; }
            const r = btn.getBoundingClientRect();
            const below = window.innerHeight - r.bottom - 14;
            const above = r.top - 14;
            const up = below < 220 && above > below;
            const maxH = Math.max(180, Math.min(420, up ? above : below));
            const w = Math.max(r.width, 260);
            panel.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + "px";
            panel.style.width = w + "px";
            panel.style.maxHeight = maxH + "px";
            panel.style.top = up ? "auto" : r.bottom + 8 + "px";
            panel.style.bottom = up ? window.innerHeight - r.top + 8 + "px" : "auto";
        }
        function open() {
            if (openInst && openInst !== inst) openInst.close();
            position();
            panel.classList.add("open");
            backdrop.classList.add("open");
            document.documentElement.classList.add("gs-lock");
            btn.setAttribute("aria-expanded", "true");
            openInst = inst;
            const target = list.querySelector(".is-selected") || list.querySelector(".gs-opt:not(:disabled)");
            if (target) { target.scrollIntoView({ block: "nearest" }); setTimeout(() => target.focus({ preventScroll: true }), 30); }
        }
        function close(refocus) {
            panel.classList.remove("open");
            backdrop.classList.remove("open");
            document.documentElement.classList.remove("gs-lock");
            btn.setAttribute("aria-expanded", "false");
            if (openInst === inst) openInst = null;
            if (refocus) btn.focus({ preventScroll: true });
        }
        function choose(value) {
            select.value = value;
            select.dispatchEvent(new Event("input", { bubbles: true }));
            select.dispatchEvent(new Event("change", { bubbles: true }));
            sync();
            close(true);
        }

        const inst = { close, position, panel };
        btn.addEventListener("click", () => (panel.classList.contains("open") ? close(true) : open()));
        btn.addEventListener("keydown", (e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
        });
        list.addEventListener("click", (e) => {
            const it = e.target.closest(".gs-opt");
            if (it && !it.disabled) choose(it.dataset.value);
        });
        panel.addEventListener("keydown", (e) => {
            const items = [...list.querySelectorAll(".gs-opt:not(:disabled)")];
            const i = items.indexOf(document.activeElement);
            if (e.key === "Escape") { e.preventDefault(); close(true); }
            else if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
            else if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
            else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
            else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
            else if (e.key === "Tab") { close(false); }
            else if (e.key.length === 1) {
                const m = items.find((x) => x.textContent.trim().toLowerCase().startsWith(e.key.toLowerCase()));
                if (m) m.focus();
            }
        });
        select.addEventListener("glass:sync", sync);
        select.addEventListener("change", sync);
        select.addEventListener("invalid", () => { btn.classList.add("is-invalid"); });
        if (select.form) select.form.addEventListener("reset", () => setTimeout(sync, 0));
        new MutationObserver(render).observe(select, { childList: true });
        render();
    }

    function enhanceAll() {
        document.querySelectorAll(".form-group select, .filter-bar select").forEach(enhance);
    }
    backdrop.addEventListener("click", () => openInst && openInst.close(true));
    window.addEventListener("resize", () => openInst && openInst.position());
    window.addEventListener("scroll", (e) => {
        if (!openInst) return;
        if (e.target && e.target.nodeType === 1 && openInst.panel.contains(e.target)) return;
        if (!window.matchMedia("(max-width: 850px)").matches) openInst.close(false);
    }, true);

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhanceAll);
    else enhanceAll();
    // filter selects are filled after load, so enhance again shortly after
    setTimeout(enhanceAll, 300);
})();
