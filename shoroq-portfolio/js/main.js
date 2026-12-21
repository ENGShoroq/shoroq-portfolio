// ============================================================================
// SHOROQ HAMADA — PORTFOLIO INTERACTIVE ENGINE (STATIC ARCHITECTURE)
// ============================================================================
// Powers all interactive behaviors from PORTFOLIO_DATA:
// - Bilingual (EN <-> AR) switching with automatic RTL/LTR layout adaptation
// - Dedicated Project Details / Case Study Page navigation & history
// - Interactive Screenshot Lightbox (click any screenshot to enlarge)
// - Interactive Certificate Lightbox ("Click to View Certificate")
// - Category filtering (All Projects, UI/UX Design, Flutter Apps)
// - Scroll-triggered reveal animations & responsive mobile drawer
// ============================================================================

(function () {
  const LANG_STORAGE_KEY = "shoroq_portfolio_lang";
  let currentLang = "en";
  let currentFilter = "all";
  let activeProjectId = null;
  let activeCertId = null;
  let savedScrollY = 0;

  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "ar" || saved === "en") {
      currentLang = saved;
    }
  } catch (err) {}

  // Helper: Create phone mockup illustration when coverImage is ""
  function createPhoneIllustration(variant, scaleUp) {
    const wrap = document.createElement("div");
    wrap.className = "proj-zoom";
    if (scaleUp) wrap.style.transform = "scale(1.18)";

    const phones = document.createElement("div");
    phones.className = "phones";

    const p1 = document.createElement("div");
    const p2 = document.createElement("div");
    if (variant === "right-high") {
      p1.className = "phone phone-muted";
      p1.style.marginLeft = "0";
      p1.style.marginRight = "-10px";
      p2.className = "phone phone-dark";
    } else {
      p1.className = "phone phone-dark";
      p2.className = "phone phone-muted";
    }

    [p1, p2].forEach((p) => {
      const b1 = document.createElement("div");
      b1.className = "bar-1";
      const b2 = document.createElement("div");
      b2.className = "bar-2";
      p.appendChild(b1);
      p.appendChild(b2);
      phones.appendChild(p);
    });

    wrap.appendChild(phones);
    return wrap;
  }

  // Helper: Create certificate illustration when certificateImage is ""
  function createCertificateIllustration() {
    const doc = document.createElement("div");
    doc.className = "cert-doc";

    const topLines = document.createElement("div");
    const l1 = document.createElement("div");
    l1.style.cssText = "width:60px;height:6px;background:#2B3624;border-radius:99px;margin-bottom:6px;";
    const l2 = document.createElement("div");
    l2.style.cssText = "width:105px;height:4px;background:rgba(53,66,44,0.22);border-radius:99px;margin-bottom:5px;";
    const l3 = document.createElement("div");
    l3.style.cssText = "width:80px;height:4px;background:rgba(53,66,44,0.16);border-radius:99px;";
    topLines.appendChild(l1);
    topLines.appendChild(l2);
    topLines.appendChild(l3);

    const bottomRow = document.createElement("div");
    bottomRow.style.cssText = "display:flex;justify-content:space-between;align-items:flex-end;";
    const badge = document.createElement("span");
    badge.style.cssText = "font-size:8px;font-weight:700;letter-spacing:0.1em;color:#5D6B4F;";
    badge.textContent = "VERIFIED CREDENTIAL";
    const seal = document.createElement("div");
    seal.style.cssText = "width:18px;height:18px;background:#5D6B4F;border-radius:99px;";
    bottomRow.appendChild(badge);
    bottomRow.appendChild(seal);

    doc.appendChild(topLines);
    doc.appendChild(bottomRow);
    return doc;
  }

  // Observe elements for scroll-reveal animation
  function observeScrollReveals() {
    const items = document.querySelectorAll(".reveal-on-scroll");
    if (typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  // Render Hero & About Sections
  function renderProfileAndAbout() {
    const prof = PORTFOLIO_DATA.profile[currentLang];
    const ui = PORTFOLIO_DATA.ui[currentLang];
    const rawProf = PORTFOLIO_DATA.profile;

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const setHtml = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = val;
    };

    // Navbar labels
    setTxt("nav-home", ui.navHome);
    setTxt("nav-about", ui.navAbout);
    setTxt("nav-crafts", ui.navCrafts);
    setTxt("nav-projects", ui.navProjects);
    setTxt("nav-skills", ui.navSkills);
    setTxt("nav-experience", ui.navExperience);
    setTxt("nav-certificates", ui.navCertificates);
    setTxt("nav-cta-btn", ui.navCta);
    setTxt("lang-toggle-label", ui.langToggle);

    // Mobile Drawer labels
    setTxt("m-nav-home", ui.navHome);
    setTxt("m-nav-about", ui.navAbout);
    setTxt("m-nav-crafts", ui.navCrafts);
    setTxt("m-nav-projects", ui.navProjects);
    setTxt("m-nav-skills", ui.navSkills);
    setTxt("m-nav-experience", ui.navExperience);
    setTxt("m-nav-certificates", ui.navCertificates);
    setTxt("m-nav-cta", ui.navCta);

    // Hero
    setTxt("hero-greeting", prof.greeting);
    setTxt("hero-first", prof.firstName);
    setTxt("hero-last", prof.lastName);
    setTxt("hero-role", prof.roleLine);
    setTxt("hero-bio", prof.heroBio);
    setTxt("hero-btn-primary", ui.heroBtnPrimary);
    setTxt("hero-btn-secondary", ui.heroBtnSecondary);
    setTxt("hero-arch-caption", prof.archCaption);

    const heroImg = document.getElementById("hero-photo-img");
    const heroPh = document.getElementById("hero-photo-placeholder");
    if (heroImg && heroPh) {
      const htmlSrc = heroImg.getAttribute("src") || "";
      const chosenSrc = rawProf.profileImage || htmlSrc;
      if (chosenSrc) {
        heroImg.src = chosenSrc;
        heroImg.alt = prof.firstName + " " + prof.lastName;
        heroImg.style.display = "block";
        heroPh.style.display = "none";
        heroImg.onerror = () => {
          heroImg.style.display = "none";
          heroPh.style.display = "block";
        };
      } else {
        heroImg.style.display = "none";
        heroPh.style.display = "block";
      }
    }

    // About
    setTxt("about-eyebrow", prof.aboutEyebrow);
    setTxt("about-heading", prof.aboutHeading);
    const aboutBody = document.getElementById("about-paragraphs");
    if (aboutBody) {
      aboutBody.replaceChildren();
      prof.aboutParagraphs.forEach((para) => {
        const p = document.createElement("p");
        p.style.cssText = "font-size:15.5px;line-height:1.78;margin-bottom:16px;";
        p.textContent = para;
        aboutBody.appendChild(p);
      });
    }

    const metaGrid = document.getElementById("about-highlights-grid");
    if (metaGrid) {
      metaGrid.replaceChildren();
      prof.highlights.forEach((h) => {
        const d = document.createElement("div");
        const sp = document.createElement("span");
        sp.className = "eyebrow";
        sp.style.marginBottom = "4px";
        sp.textContent = h.label;
        const st = document.createElement("strong");
        st.style.cssText = "font-size:13.5px;color:#2B3624;";
        st.textContent = h.value;
        d.appendChild(sp);
        d.appendChild(st);
        metaGrid.appendChild(d);
      });
    }

    // Contact & Footer
    setTxt("contact-eyebrow", ui.contactEyebrow);
    setHtml("contact-heading", ui.contactHeading);
    setTxt("contact-sub", ui.contactSub);
    setTxt("footer-copy", ui.footerCopy);

    const emailBtn = document.getElementById("contact-email-btn");
    const emailLbl = document.getElementById("contact-email-label");
    if (emailBtn && emailLbl && rawProf.email) {
      emailBtn.href = "mailto:" + rawProf.email;
      emailLbl.textContent = rawProf.email;
    }

    // Social links
    const socials = rawProf.socialLinks || {};
    const mapSocial = [
      { id: "social-linkedin", url: socials.linkedin },
      { id: "social-github", url: socials.github },
      { id: "social-behance", url: socials.behance },
      { id: "social-khamsat", url: socials.khamsat || (socials.gmail ? "mailto:" + socials.gmail : "") }
    ];
    mapSocial.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) {
        if (s.url && (s.url.startsWith("https://") || s.url.startsWith("mailto:"))) {
          if (s.id === "social-khamsat" && socials.gmail && !socials.khamsat) { el.textContent = "Gmail"; el.removeAttribute("target"); }
          el.href = s.url;
          el.style.display = "inline-block";
        } else {
          el.style.display = "none";
        }
      }
    });
  }

  // Render Two Crafts Section
  function renderCrafts() {
    const ui = PORTFOLIO_DATA.ui[currentLang];
    const eyebrow = document.getElementById("crafts-eyebrow");
    const heading = document.getElementById("crafts-heading");
    if (eyebrow) eyebrow.textContent = ui.craftsEyebrow;
    if (heading) heading.textContent = ui.craftsHeading;

    const grid = document.getElementById("crafts-grid");
    if (!grid) return;
    grid.replaceChildren();

    PORTFOLIO_DATA.crafts.forEach((craft) => {
      const c = craft[currentLang];
      const article = document.createElement("article");
      article.className = "craft-card reveal-on-scroll " + (craft.theme === "pink" ? "pink-bg" : "lav-bg");

      const top = document.createElement("div");
      const num = document.createElement("span");
      num.className = "eyebrow";
      num.textContent = c.number;
      const h3 = document.createElement("h3");
      h3.className = "sh-serif";
      h3.style.cssText = "font-size:32px;color:#2B3624;line-height:1.12;margin-bottom:12px;";
      h3.textContent = c.title;
      const p = document.createElement("p");
      p.style.cssText = "font-size:14.5px;color:rgba(53,66,44,0.88);";
      p.textContent = c.description;
      top.appendChild(num);
      top.appendChild(h3);
      top.appendChild(p);

      const linkSpan = document.createElement("span");
      linkSpan.style.cssText = "font-weight:700;font-size:13px;margin-top:24px;color:#2B3624;display:inline-block;";
      linkSpan.textContent = c.linkText;

      article.appendChild(top);
      article.appendChild(linkSpan);

      article.addEventListener("click", () => {
        currentFilter = craft.filterKey;
        renderProjectsSection();
        const projSec = document.getElementById("projects");
        if (projSec) projSec.scrollIntoView({ behavior: "smooth" });
      });

      grid.appendChild(article);
    });
  }

  // Render Featured Projects Section with Filter Tabs
  function renderProjectsSection() {
    const ui = PORTFOLIO_DATA.ui[currentLang];
    const eyebrow = document.getElementById("projects-eyebrow");
    const heading = document.getElementById("projects-heading");
    if (eyebrow) eyebrow.textContent = ui.projectsEyebrow;
    if (heading) heading.textContent = ui.projectsHeading;

    const fAll = document.getElementById("filter-btn-all");
    const fUi = document.getElementById("filter-btn-uiux");
    const fFl = document.getElementById("filter-btn-flutter");
    if (fAll) {
      fAll.textContent = ui.filterAll;
      fAll.classList.toggle("active", currentFilter === "all");
    }
    if (fUi) {
      fUi.textContent = ui.filterUiUx;
      fUi.classList.toggle("active", String(currentFilter || "").toLowerCase().replace("/", "") === "uiux");
    }
    if (fFl) {
      fFl.textContent = ui.filterFlutter;
      fFl.classList.toggle("active", String(currentFilter || "").toLowerCase() === "flutter");
    }

    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.replaceChildren();

    const filtered = PORTFOLIO_DATA.projects.filter((proj) => {
      const normFilter = String(currentFilter || "").toLowerCase().replace("/", "");
      if (normFilter === "uiux") return proj.hasUiUx;
      if (normFilter === "flutter") return proj.hasFlutter;
      return true;
    });

    filtered.forEach((proj) => {
      const p = proj[currentLang];
      const article = document.createElement("article");
      article.className = "proj-card reveal-on-scroll";
      article.id = "proj-card-" + proj.id;
      article.setAttribute("role", "button");
      article.setAttribute("tabindex", "0");

      const topDiv = document.createElement("div");
      topDiv.className = "proj-top";
      topDiv.style.background = proj.theme === "pink" ? "#DDE3D2" : "#E8DFCE";

      if (proj.coverImage) {
        const img = document.createElement("img");
        img.src = proj.coverImage;
        img.alt = p.title;
        img.className = "proj-zoom";
        img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
        img.onerror = () => {
          topDiv.replaceChildren(createPhoneIllustration(proj.mockupVariant, false));
        };
        topDiv.appendChild(img);
      } else {
        topDiv.appendChild(createPhoneIllustration(proj.mockupVariant, false));
      }

      const bodyDiv = document.createElement("div");
      bodyDiv.className = "proj-body";

      const infoWrap = document.createElement("div");
      const catSpan = document.createElement("span");
      catSpan.className = "eyebrow";
      catSpan.style.marginBottom = "4px";
      catSpan.textContent = p.category;

      const h3 = document.createElement("h3");
      h3.className = "sh-serif";
      h3.style.cssText = "font-size:27px;color:#2B3624;margin-bottom:6px;";
      h3.textContent = p.title;

      const descP = document.createElement("p");
      descP.style.cssText = "font-size:13.8px;color:rgba(53,66,44,0.85);margin-bottom:16px;";
      descP.textContent = p.shortDescription;

      infoWrap.appendChild(catSpan);
      infoWrap.appendChild(h3);
      infoWrap.appendChild(descP);

      const footerRow = document.createElement("div");
      footerRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px solid rgba(53,66,44,0.08);";

      const toolsMini = document.createElement("span");
      toolsMini.style.cssText = "font-size:11.5px;font-weight:600;color:#5D6B4F;";
      toolsMini.textContent = (proj.tools || []).slice(0, 3).join(" • ");

      const ctaSpan = document.createElement("span");
      ctaSpan.style.cssText = "font-size:12.5px;font-weight:700;color:#2B3624;";
      ctaSpan.textContent = ui.projectCardCta;

      footerRow.appendChild(toolsMini);
      footerRow.appendChild(ctaSpan);

      bodyDiv.appendChild(infoWrap);
      bodyDiv.appendChild(footerRow);

      article.appendChild(topDiv);
      article.appendChild(bodyDiv);

      const openHandler = () => openProjectCaseStudyPage(proj.id);
      article.addEventListener("click", openHandler);
      article.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      grid.appendChild(article);
    });

    observeScrollReveals();
  }

  // Open Dedicated Project Case Study Page View
  function openProjectCaseStudyPage(projectId) {
    const proj = PORTFOLIO_DATA.projects.find((item) => item.id === projectId);
    if (!proj) return;
    if (!activeProjectId) {
      savedScrollY = window.scrollY;
    }
    activeProjectId = projectId;

    const p = proj[currentLang];
    const ui = PORTFOLIO_DATA.ui[currentLang];

    document.body.classList.add("showing-case-study");
    const pageEl = document.getElementById("project-detail-page");
    if (pageEl) pageEl.classList.add("active");

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt("cs-back-btn", ui.backToProjects);
    setTxt("cs-category", p.category);
    setTxt("cs-title", p.title);
    setTxt("cs-short-desc", p.shortDescription);
    setTxt("cs-lbl-role", ui.caseStudyRole);
    setTxt("cs-val-role", p.role);
    setTxt("cs-lbl-duration", ui.caseStudyDuration);
    setTxt("cs-val-duration", p.duration);
    setTxt("cs-lbl-tools", ui.caseStudyTools);
    setTxt("cs-val-tools", (proj.tools || []).join(" • "));
    setTxt("cs-overview-heading", ui.caseStudyOverview);
    setTxt("cs-overview-text", p.overview);
    setTxt("cs-process-heading", ui.caseStudyProcess);
    setTxt("cs-screenshots-heading", ui.caseStudyScreenshots);

    // Cover Banner inside Case Study Page
    const banner = document.getElementById("cs-hero-banner");
    if (banner) {
      banner.style.background = proj.theme === "pink" ? "#DDE3D2" : "#E8DFCE";
      banner.replaceChildren();
      if (proj.coverImage) {
        const img = document.createElement("img");
        img.src = proj.coverImage;
        img.alt = p.title;
        img.style.cssText = "max-width:100%;max-height:380px;width:auto;height:auto;border-radius:16px;object-fit:contain;";
        banner.appendChild(img);
        banner.onclick = () => openImageLightbox(proj.coverImage, p.title);
      } else {
        banner.appendChild(createPhoneIllustration(proj.mockupVariant, true));
        banner.onclick = () => openImageLightbox("", p.title + " — " + p.category, proj.theme);
      }
    }

    // Action Links (Behance, GitHub, Live)
    const btnBehance = document.getElementById("cs-btn-behance");
    const btnGithub = document.getElementById("cs-btn-github");
    const btnLive = document.getElementById("cs-btn-live");
    if (btnBehance) {
      btnBehance.textContent = ui.btnBehance;
      if (proj.behanceUrl) {
        btnBehance.href = proj.behanceUrl;
        btnBehance.style.display = "inline-flex";
      } else {
        btnBehance.style.display = "none";
      }
    }
    if (btnGithub) {
      btnGithub.textContent = ui.btnGithub;
      if (proj.githubUrl) {
        btnGithub.href = proj.githubUrl;
        btnGithub.style.display = "inline-flex";
      } else {
        btnGithub.style.display = "none";
      }
    }
    if (btnLive) {
      btnLive.textContent = ui.btnLive;
      if (proj.liveUrl) {
        btnLive.href = proj.liveUrl;
        btnLive.style.display = "inline-flex";
      } else {
        btnLive.style.display = "none";
      }
    }

    // Process Steps Grid
    const procGrid = document.getElementById("cs-process-grid");
    if (procGrid) {
      procGrid.replaceChildren();
      (p.process || []).forEach((st) => {
        const card = document.createElement("div");
        card.className = "process-step-card";
        const h4 = document.createElement("h4");
        h4.className = "sh-serif";
        h4.style.cssText = "font-size:21px;color:#2B3624;margin-bottom:8px;";
        h4.textContent = st.step;
        const dp = document.createElement("p");
        dp.style.cssText = "font-size:13.8px;color:rgba(53,66,44,0.85);";
        dp.textContent = st.detail;
        card.appendChild(h4);
        card.appendChild(dp);
        procGrid.appendChild(card);
      });
    }

    // Screenshots Gallery Grid (Click any card to open Lightbox!)
    const scGrid = document.getElementById("cs-screenshots-grid");
    if (scGrid) {
      scGrid.replaceChildren();
      (proj.screenshots || []).forEach((shot, idx) => {
        const caption = currentLang === "ar" ? shot.captionAr : shot.captionEn;
        const card = document.createElement("div");
        card.className = "screenshot-card";

        const previewBox = document.createElement("div");
        previewBox.style.cssText = "height:190px;display:flex;align-items:center;justify-content:center;padding:20px;background:" + (idx % 2 === 0 ? "#DDE3D2" : "#E8DFCE") + ";";

        if (shot.image) {
          const img = document.createElement("img");
          img.src = shot.image;
          img.alt = caption;
          img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:10px;";
          previewBox.appendChild(img);
        } else {
          previewBox.appendChild(createPhoneIllustration(idx % 2 === 0 ? "left-high" : "right-high", false));
        }

        const capDiv = document.createElement("div");
        capDiv.style.cssText = "padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:8px;";
        const capSpan = document.createElement("span");
        capSpan.style.cssText = "font-size:13px;font-weight:600;color:#2B3624;";
        capSpan.textContent = caption;
        const zoomIcon = document.createElement("span");
        zoomIcon.style.cssText = "font-size:12px;color:#5D6B4F;font-weight:700;";
        zoomIcon.textContent = "🔍";
        capDiv.appendChild(capSpan);
        capDiv.appendChild(zoomIcon);

        card.appendChild(previewBox);
        card.appendChild(capDiv);
        card.addEventListener("click", () => {
          openImageLightbox(shot.image, caption, idx % 2 === 0 ? "pink" : "lavender");
        });
        scGrid.appendChild(card);
      });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeProjectCaseStudyPage() {
    activeProjectId = null;
    document.body.classList.remove("showing-case-study");
    const pageEl = document.getElementById("project-detail-page");
    if (pageEl) pageEl.classList.remove("active");
    window.scrollTo({ top: savedScrollY, behavior: "smooth" });
  }

  // Render Skills & Technologies Section
  function renderSkills() {
    const sk = PORTFOLIO_DATA.skills[currentLang];
    const eyebrow = document.getElementById("skills-eyebrow");
    const heading = document.getElementById("skills-heading");
    if (eyebrow) eyebrow.textContent = sk.eyebrow;
    if (heading) heading.textContent = sk.heading;

    const container = document.getElementById("skills-groups-container");
    if (!container) return;
    container.replaceChildren();

    sk.groups.forEach((grp) => {
      const wrap = document.createElement("div");
      wrap.style.marginBottom = "24px";

      const lbl = document.createElement("span");
      lbl.className = "eyebrow";
      lbl.textContent = grp.label;

      const row = document.createElement("div");
      row.className = "tag-row";

      grp.items.forEach((item) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.style.background = grp.theme === "pink" ? "#E4E9DA" : "#EDE5D6";
        tag.textContent = item;
        row.appendChild(tag);
      });

      wrap.appendChild(lbl);
      wrap.appendChild(row);
      container.appendChild(wrap);
    });
  }

  // Render Experience & Academic Section
  function renderExperience() {
    const exp = PORTFOLIO_DATA.experience[currentLang];
    const eyebrow = document.getElementById("exp-eyebrow");
    const heading = document.getElementById("exp-heading");
    if (eyebrow) eyebrow.textContent = exp.eyebrow;
    if (heading) heading.textContent = exp.heading;

    const grid = document.getElementById("exp-grid");
    if (!grid) return;
    grid.replaceChildren();

    exp.items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "exp-card reveal-on-scroll";

      const per = document.createElement("span");
      per.className = "eyebrow";
      per.style.marginBottom = "6px";
      per.textContent = item.period;

      const h3 = document.createElement("h3");
      h3.className = "sh-serif";
      h3.style.cssText = "font-size:24px;color:#2B3624;margin-bottom:4px;";
      h3.textContent = item.role;

      const org = document.createElement("div");
      org.style.cssText = "font-size:13px;font-weight:700;color:#5D6B4F;margin-bottom:10px;";
      org.textContent = item.organization;

      const desc = document.createElement("p");
      desc.style.cssText = "font-size:13.8px;color:rgba(53,66,44,0.85);";
      desc.textContent = item.description;

      card.appendChild(per);
      card.appendChild(h3);
      card.appendChild(org);
      card.appendChild(desc);
      grid.appendChild(card);
    });
  }

  // Render Certificates Section & Interactive Certificate Lightbox
  function renderCertificates() {
    const ui = PORTFOLIO_DATA.ui[currentLang];
    const eyebrow = document.getElementById("certs-eyebrow");
    const heading = document.getElementById("certs-heading");
    if (eyebrow) eyebrow.textContent = ui.certsEyebrow;
    if (heading) heading.textContent = ui.certsHeading;

    const grid = document.getElementById("certs-grid");
    if (!grid) return;
    grid.replaceChildren();

    PORTFOLIO_DATA.certificates.forEach((cert) => {
      const c = cert[currentLang];
      const article = document.createElement("article");
      article.className = "proj-card reveal-on-scroll";
      article.id = "cert-card-" + cert.id;
      article.setAttribute("role", "button");
      article.setAttribute("tabindex", "0");

      const topDiv = document.createElement("div");
      topDiv.className = "cert-top";
      topDiv.style.background = cert.theme === "pink" ? "#DDE3D2" : "#E8DFCE";

      if (cert.certificateImage) {
        const img = document.createElement("img");
        img.src = cert.certificateImage;
        img.alt = c.title;
        img.className = "proj-zoom";
        img.style.cssText = "max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:10px;box-shadow:0 6px 18px rgba(43,54,36,0.12);display:block;";
        img.onerror = () => {
          topDiv.replaceChildren(createCertificateIllustration());
        };
        topDiv.appendChild(img);
      } else {
        topDiv.appendChild(createCertificateIllustration());
      }

      const bodyDiv = document.createElement("div");
      bodyDiv.className = "proj-body";

      const topText = document.createElement("div");
      const org = document.createElement("span");
      org.className = "eyebrow";
      org.style.marginBottom = "4px";
      org.textContent = c.organization;

      const h3 = document.createElement("h3");
      h3.className = "sh-serif";
      h3.style.cssText = "font-size:23px;color:#2B3624;line-height:1.2;margin-bottom:6px;";
      h3.textContent = c.title;

      const dateP = document.createElement("p");
      dateP.style.cssText = "font-size:12px;font-weight:600;color:#5D6B4F;margin-bottom:8px;";
      dateP.textContent = c.date;

      const descP = document.createElement("p");
      descP.style.cssText = "font-size:13.2px;color:rgba(53,66,44,0.82);margin-bottom:18px;";
      descP.textContent = c.description;

      topText.appendChild(org);
      topText.appendChild(h3);
      topText.appendChild(dateP);
      topText.appendChild(descP);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-outline cert-view-btn";
      btn.style.cssText = "padding:7px 16px;font-size:12px;align-self:flex-start;";
      btn.textContent = c.buttonLabel;

      bodyDiv.appendChild(topText);
      bodyDiv.appendChild(btn);

      article.appendChild(topDiv);
      article.appendChild(bodyDiv);

      const openCert = () => openCertificateLightbox(cert.id);
      article.addEventListener("click", openCert);
      article.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCert();
        }
      });

      grid.appendChild(article);
    });
  }

  // Open Certificate Lightbox Modal
  function openCertificateLightbox(certId) {
    const cert = PORTFOLIO_DATA.certificates.find((item) => item.id === certId);
    if (!cert) return;
    activeCertId = certId;
    const c = cert[currentLang];
    const ui = PORTFOLIO_DATA.ui[currentLang];

    const modal = document.getElementById("certificate-lightbox-modal");
    if (!modal) return;

    document.getElementById("cert-modal-org").textContent = c.organization;
    document.getElementById("cert-modal-title").textContent = c.title;
    document.getElementById("cert-modal-date").textContent = c.date;
    document.getElementById("cert-modal-desc").textContent = c.description;
    document.getElementById("cert-modal-close-btn").textContent = ui.certModalClose;

    const verifyLink = document.getElementById("cert-modal-verify-link");
    if (verifyLink) {
      verifyLink.textContent = ui.certModalVerify;
      if (cert.credentialUrl && cert.credentialUrl.startsWith("https://")) {
        verifyLink.href = cert.credentialUrl;
        verifyLink.style.display = "inline-flex";
      } else {
        verifyLink.style.display = "none";
      }
    }

    const previewBox = document.getElementById("cert-modal-visual-box");
    if (previewBox) {
      previewBox.style.background = cert.theme === "pink" ? "#EEF2E7" : "#F2ECE0";
      previewBox.replaceChildren();
      if (cert.certificateImage) {
        const img = document.createElement("img");
        img.src = cert.certificateImage;
        img.alt = c.title;
        img.style.cssText = "max-width:100%;max-height:360px;border-radius:12px;object-fit:contain;margin:0 auto;display:block;";
        previewBox.appendChild(img);
      } else {
        // Full-scale certificate preview card
        const frame = document.createElement("div");
        frame.style.cssText = "background:#FFFEFB;border:2px solid rgba(53,66,44,0.16);border-radius:16px;padding:32px 24px;max-width:480px;margin:0 auto;box-shadow:0 12px 30px rgba(43,54,36,0.08);";
        const badge = document.createElement("div");
        badge.className = "eyebrow";
        badge.textContent = ui.certModalBadge + " • " + c.organization;
        const titleEl = document.createElement("div");
        titleEl.className = "sh-serif";
        titleEl.style.cssText = "font-size:28px;font-weight:700;color:#2B3624;margin:10px 0;";
        titleEl.textContent = c.title;
        const issuedTo = document.createElement("div");
        issuedTo.style.cssText = "font-size:13.5px;font-weight:600;color:#5D6B4F;margin-bottom:8px;";
        issuedTo.textContent = PORTFOLIO_DATA.profile[currentLang].firstName + " " + PORTFOLIO_DATA.profile[currentLang].lastName;
        const dt = document.createElement("div");
        dt.style.cssText = "font-size:12px;color:rgba(53,66,44,0.75);";
        dt.textContent = c.date;
        frame.appendChild(badge);
        frame.appendChild(titleEl);
        frame.appendChild(issuedTo);
        frame.appendChild(dt);
        previewBox.appendChild(frame);
      }
    }

    modal.classList.add("open");
  }

  // Open Image Enlargement Lightbox Modal
  function openImageLightbox(imageSrc, captionText, theme) {
    const modal = document.getElementById("image-zoom-lightbox");
    if (!modal) return;
    const box = document.getElementById("lightbox-visual-container");
    const cap = document.getElementById("lightbox-caption-text");
    if (cap) cap.textContent = captionText || "";
    if (box) {
      box.style.background = theme === "pink" ? "#DDE3D2" : "#E8DFCE";
      box.replaceChildren();
      if (imageSrc) {
        const img = document.createElement("img");
        img.src = imageSrc;
        img.alt = captionText || "Project Screenshot";
        img.style.cssText = "max-width:100%;max-height:70vh;border-radius:14px;object-fit:contain;";
        box.appendChild(img);
      } else {
        box.appendChild(createPhoneIllustration("left-high", true));
      }
    }
    modal.classList.add("open");
  }

  // Apply Language & Re-Render Active Context Without Losing State
  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (err) {}

    renderProfileAndAbout();
    renderCrafts();
    renderProjectsSection();
    renderSkills();
    renderExperience();
    renderCertificates();

    // If visitor is currently viewing a Project Case Study Page or Certificate Modal, update it in place!
    if (activeProjectId) {
      openProjectCaseStudyPage(activeProjectId);
    }
    if (activeCertId) {
      const certModal = document.getElementById("certificate-lightbox-modal");
      if (certModal && certModal.classList.contains("open")) {
        openCertificateLightbox(activeCertId);
      }
    }
    observeScrollReveals();
  }

  // Initialize Event Listeners
  function initPortfolio() {
    // Language Switcher
    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "ar" : "en");
      });
    }

    // Mobile Menu Drawer
    const mobBtn = document.getElementById("mobile-toggle-btn");
    const mobDrawer = document.getElementById("mobile-drawer");
    if (mobBtn && mobDrawer) {
      mobBtn.addEventListener("click", () => {
        mobDrawer.classList.toggle("open");
      });
    }

    // Smooth Navigation Links (Also exits Case Study View if open)
    document.querySelectorAll("[data-scroll-to]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("data-scroll-to");
        if (mobDrawer) mobDrawer.classList.remove("open");
        if (activeProjectId) {
          activeProjectId = null;
          document.body.classList.remove("showing-case-study");
          const pageEl = document.getElementById("project-detail-page");
          if (pageEl) pageEl.classList.remove("active");
        }
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Project Category Filter Buttons
    const filterMap = [
      { id: "filter-btn-all", key: "all" },
      { id: "filter-btn-uiux", key: "uiux" },
      { id: "filter-btn-flutter", key: "flutter" }
    ];
    filterMap.forEach((f) => {
      const btn = document.getElementById(f.id);
      if (btn) {
        btn.addEventListener("click", () => {
          currentFilter = f.key;
          renderProjectsSection();
        });
      }
    });

    // Back to Projects Button inside Dedicated Case Study Page
    const backBtn = document.getElementById("cs-back-btn");
    if (backBtn) {
      backBtn.addEventListener("click", closeProjectCaseStudyPage);
    }

    // Close Certificate Lightbox Modal
    const certModal = document.getElementById("certificate-lightbox-modal");
    const certCloseTop = document.getElementById("cert-modal-close-top");
    const certCloseBtn = document.getElementById("cert-modal-close-btn");
    const closeCert = () => {
      activeCertId = null;
      if (certModal) certModal.classList.remove("open");
    };
    if (certCloseTop) certCloseTop.addEventListener("click", closeCert);
    if (certCloseBtn) certCloseBtn.addEventListener("click", closeCert);
    if (certModal) {
      certModal.addEventListener("click", (e) => {
        if (e.target === certModal) closeCert();
      });
    }

    // Close Image Zoom Lightbox Modal
    const imgModal = document.getElementById("image-zoom-lightbox");
    const imgCloseBtn = document.getElementById("lightbox-close-btn");
    const closeImg = () => {
      if (imgModal) imgModal.classList.remove("open");
    };
    if (imgCloseBtn) imgCloseBtn.addEventListener("click", closeImg);
    if (imgModal) {
      imgModal.addEventListener("click", (e) => {
        if (e.target === imgModal) closeImg();
      });
    }

    // Escape key closes modals or returns from Case Study page
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (imgModal && imgModal.classList.contains("open")) {
          closeImg();
        } else if (certModal && certModal.classList.contains("open")) {
          closeCert();
        } else if (activeProjectId) {
          closeProjectCaseStudyPage();
        }
      }
    });

    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolio);
  } else {
    initPortfolio();
  }
})();
