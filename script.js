/* ============================================================
   Lucas Andrade Vitorino — Portfolio
   Dois modos (terminal e site) e dois idiomas (pt e en).
   O conteúdo vive no HTML: <section data-cmd="…" data-lang="…">.
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const log = $("#log");
  const screen = $("#screen");
  const form = $("#prompt");
  const input = $("#cmd");
  const chips = $$(".chips button[data-run]");
  const siteMain = $("#siteMain");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  $$(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

  // ---------- Conteúdo ----------
  const sections = { pt: {}, en: {} };
  $$("section[data-cmd]", log).forEach((s) => (sections[s.dataset.lang][s.dataset.cmd] = s));
  log.textContent = "";

  const ORDER = ["sobre", "experiencia", "projetos", "stack", "contato"];

  // ---------- Textos da interface ----------
  const T = {
    pt: {
      title: "Lucas Andrade Vitorino - Desenvolvedor Back-End",
      langAria: "Mudar idioma para inglês",
      themeAria: "Alternar entre tema claro e escuro",
      themeLight: "claro",
      themeDark: "escuro",
      toSite: "modo site",
      toTerminal: ">_ terminal",
      cvShort: "↓ currículo",
      footTerminal: "ver como terminal",
      promptAria: "Digite um comando",
      chipsAria: "Comandos",
      navAria: "Seções",
      "nav.sobre": "sobre", "nav.experiencia": "experiência", "nav.projetos": "projetos",
      "nav.stack": "stack", "nav.contato": "contato",
      cmd: {},
      cvChip: "↓ curriculo.pdf",
      cvChipShort: "↓ cv.pdf",
      help: [
        ["sobre", "quem sou eu"],
        ["experiencia", "onde trabalhei"],
        ["projetos", "o que construí"],
        ["stack", "tecnologias que uso"],
        ["contato", "como falar comigo"],
        ["tudo", "o currículo inteiro na tela"],
        ["site", "abre a versão em página, com rolagem"],
        ["lang en", "switch to English"],
        ["tema", "alterna claro e escuro"],
        ["limpar", "limpa a tela"],
        ["curriculo", "baixa o currículo em PDF"],
      ],
      helpFoot: "// Tab completa o comando. ↑ e ↓ percorrem o histórico.",
      hint: (r) => `// clique em um comando abaixo ou digite. Comece por ${r("sobre")}, veja ${r("tudo")}, abra o ${r("site")} ou baixe o ${r("curriculo")}.`,
      notFound: (c) => `comando não encontrado: ${c}`,
      tryHelp: (r) => `// digite ${r("ajuda")} para ver os comandos`,
      catNotFound: (f) => `cat: ${f}: arquivo não encontrado`,
      tryLs: (r) => `// tente: ${r("ls")}`,
      theme: (d) => `// tema ${d ? "escuro" : "claro"} ativado`,
      copiedMail: "// copiado para a área de transferência",
      historyEmpty: "// histórico vazio",
      sudoOk: (r) => `Permissão concedida. Próximo passo: ${r("contato")}.`,
      sudoNo: "lucas não está no arquivo sudoers. Este incidente será reportado.",
      sudoTry: "// tente: sudo contratar",
      sudoRe: /contrat/,
      cd: "// você já está no melhor diretório",
      exit: (r) => `Não dá pra sair daqui. Mas dá pra mandar um ${r("email")}.`,
      opening: "// abrindo o modo site…",
      downloading: "baixando",
      dlFail: (url, print) => `// o download não começou? <a href="${url}" target="_blank" rel="noopener">abra o PDF</a> ou veja a <a href="${print}" target="_blank" rel="noopener">versão para imprimir</a>`,
      copied: "copiado",
      copyFail: "selecione o e-mail",
      dateLocale: "pt-BR",
      cv: { url: "curriculo/Lucas-Andrade-Vitorino-Curriculo.pdf", name: "Lucas-Andrade-Vitorino-Curriculo.pdf", print: "curriculo/index.html" },
      siteCmd: { whoami: "whoami", sobre: "cat sobre.txt", experiencia: "cat experiencia.log", projetos: "ls projetos/", stack: "cat stack.json", contato: "cat contato.txt" },
      scrollHint: "↓ role para continuar",
    },
    en: {
      title: "Lucas Andrade Vitorino - Back-End Developer",
      langAria: "Mudar idioma para português",
      themeAria: "Switch between light and dark theme",
      themeLight: "light",
      themeDark: "dark",
      toSite: "site view",
      toTerminal: ">_ terminal",
      cvShort: "↓ resume",
      footTerminal: "view as terminal",
      promptAria: "Type a command",
      chipsAria: "Commands",
      navAria: "Sections",
      "nav.sobre": "about", "nav.experiencia": "experience", "nav.projetos": "projects",
      "nav.stack": "stack", "nav.contato": "contact",
      cmd: {
        sobre: "about", experiencia: "experience", projetos: "projects", contato: "contact",
        tudo: "all", ajuda: "help", limpar: "clear", curriculo: "resume", tema: "theme",
        data: "date", historico: "history", sair: "exit",
      },
      cvChip: "↓ resume.pdf",
      cvChipShort: "↓ cv.pdf",
      help: [
        ["sobre", "who I am"],
        ["experiencia", "where I've worked"],
        ["projetos", "what I've built"],
        ["stack", "tools I use"],
        ["contato", "how to reach me"],
        ["tudo", "the whole resume on screen"],
        ["site", "opens the scrolling page version"],
        ["lang pt", "mudar para português"],
        ["tema", "toggles light and dark"],
        ["limpar", "clears the screen"],
        ["curriculo", "downloads the resume as PDF"],
      ],
      helpFoot: "// Tab completes a command. ↑ and ↓ walk through history.",
      hint: (r) => `// click a command below or type one. Start with ${r("sobre")}, see ${r("tudo")}, open the ${r("site")} or grab the ${r("curriculo")}.`,
      notFound: (c) => `command not found: ${c}`,
      tryHelp: (r) => `// type ${r("ajuda")} to list the commands`,
      catNotFound: (f) => `cat: ${f}: no such file`,
      tryLs: (r) => `// try: ${r("ls")}`,
      theme: (d) => `// ${d ? "dark" : "light"} theme on`,
      copiedMail: "// copied to clipboard",
      historyEmpty: "// history is empty",
      sudoOk: (r) => `Permission granted. Next step: ${r("contato")}.`,
      sudoNo: "lucas is not in the sudoers file. This incident will be reported.",
      sudoTry: "// try: sudo hire lucas",
      sudoRe: /hire/,
      cd: "// you're already in the best directory",
      exit: (r) => `There's no leaving. But you can send an ${r("email")}.`,
      opening: "// opening site view…",
      downloading: "downloading",
      dlFail: (url, print) => `// download didn't start? <a href="${url}" target="_blank" rel="noopener">open the PDF</a> or see the <a href="${print}" target="_blank" rel="noopener">print version</a>`,
      copied: "copied",
      copyFail: "select the email",
      dateLocale: "en-US",
      cv: { url: "curriculo/Lucas-Andrade-Vitorino-Resume.pdf", name: "Lucas-Andrade-Vitorino-Resume.pdf", print: "curriculo/en.html" },
      siteCmd: { whoami: "whoami", sobre: "cat about.txt", experiencia: "cat experience.log", projetos: "ls projects/", stack: "cat stack.json", contato: "cat contact.txt" },
      scrollHint: "↓ scroll to keep reading",
    },
  };

  let lang = root.dataset.lang === "en" ? "en" : "pt";
  let mode = root.dataset.mode === "site" ? "site" : "terminal";
  const t = () => T[lang];
  const L = (c) => t().cmd[c] || c; // nome do comando no idioma atual

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  const html = (str) => {
    const d = document.createElement("div");
    d.className = "out";
    d.innerHTML = str;
    return d;
  };
  const section = (name) => sections[lang][name].cloneNode(true);
  // link clicável para um comando (aceita argumentos: "lang en")
  const runLink = (c) => {
    const [head, ...rest] = c.split(" ");
    const label = [L(head), ...rest].join(" ");
    return `<button type="button" class="run" data-run="${escapeHtml(c)}">${escapeHtml(label)}</button>`;
  };

  function applyStaticText() {
    root.lang = lang === "en" ? "en" : "pt-BR";
    root.dataset.lang = lang;
    document.title = t().title;
    $$("[data-i18n]").forEach((el) => (el.textContent = t()[el.dataset.i18n]));
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t()[el.dataset.i18nAria]));
    chips.forEach((b) => {
      if (b.dataset.run === "curriculo") {
        // rótulo curto no celular, para a barra caber em duas linhas
        b.innerHTML = `<span class="lbl-long">${t().cvChip}</span><span class="lbl-short">${t().cvChipShort}</span>`;
      } else {
        b.textContent = L(b.dataset.run);
      }
    });
  }

  function saveState() {
    try {
      localStorage.setItem("idioma", lang);
      localStorage.setItem("modo", mode);
    } catch (e) {}
    const tokens = [mode === "site" ? "site" : "", lang === "en" ? "en" : ""].filter(Boolean);
    const url = location.pathname + location.search + (tokens.length ? "#" + tokens.join("-") : "");
    try { window.history.replaceState(null, "", url); } catch (e) {}
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
  }

  function startDownload() {
    const a = document.createElement("a");
    a.href = t().cv.url;
    a.download = t().cv.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // ============================================================
  // Terminal
  // ============================================================
  const commands = {
    ajuda: () =>
      html(
        `<div class="help">` +
          t().help.map(([c, d]) => `<div><span>${runLink(c)}</span><span class="c-com">${d}</span></div>`).join("") +
          `</div><p class="c-com">${t().helpFoot}</p>`
      ),
    whoami: () => section("whoami"),
    sobre: () => section("sobre"),
    stack: () => section("stack"),
    experiencia: () => section("experiencia"),
    projetos: () => section("projetos"),
    contato: () => section("contato"),
    tudo: () => {
      const f = document.createDocumentFragment();
      ["whoami", ...ORDER].forEach((n) => {
        const sec = section(n);
        sec.classList.add("full"); // no currículo completo, os projetos já vêm abertos
        f.appendChild(sec);
      });
      return f;
    },
    curriculo: () => downloadCv(),
    limpar: () => { log.textContent = ""; return null; },
    tema: () => html(`<p class="c-com">${t().theme(toggleTheme() === "dark")}</p>`),
    lang: (args) => {
      const next = /^en/.test(args) ? "en" : /^pt/.test(args) ? "pt" : lang === "pt" ? "en" : "pt";
      setTimeout(() => setLang(next), 0);
      return null;
    },
    site: () => {
      setTimeout(() => setMode("site"), reduce ? 0 : 450);
      return html(`<p class="c-com">${t().opening}</p>`);
    },
    ls: (args) => {
      const dir = args.replace(/^\.?\//, "").replace(/\/$/, "");
      if (dir === "projetos" || dir === "projects") {
        return html(`<p>${projectList().map((p) => projLink(p.folder)).join("&nbsp;&nbsp; ")}</p>`);
      }
      return html(`<p>${ORDER.map((c) => runLink(c)).join("&nbsp;&nbsp; ")}</p>`);
    },
    email: () => {
      copy("Lucasavitorino1@gmail.com");
      return html(`<p><a href="mailto:Lucasavitorino1@gmail.com">Lucasavitorino1@gmail.com</a> <span class="c-com">${t().copiedMail}</span></p>`);
    },
    github: () => html(`<p><a href="https://github.com/LuScaAndrade" target="_blank" rel="noopener">github.com/LuScaAndrade</a></p>`),
    linkedin: () => html(`<p><a href="https://www.linkedin.com/in/lucas-andrade-vitorino/" target="_blank" rel="noopener">in/lucas-andrade-vitorino</a></p>`),
    data: () =>
      html(`<p>${new Date().toLocaleString(t().dateLocale, { dateStyle: "full", timeStyle: "short" })}</p>`),
    historico: () =>
      html(cmdHistory.length
        ? `<p>${cmdHistory.map((h, i) => `<span class="c-com">${String(i + 1).padStart(3, " ")}</span>  ${escapeHtml(h)}`).join("<br>")}</p>`
        : `<p class="c-com">${t().historyEmpty}</p>`),
    sudo: (args) =>
      html(
        t().sudoRe.test(args) || /contrat|hire/.test(args)
          ? `<p>${t().sudoOk(runLink)}</p>`
          : `<p class="c-err">${t().sudoNo}</p><p class="c-com">${t().sudoTry}</p>`
      ),
    cd: () => html(`<p class="c-com">${t().cd}</p>`),
    sair: () => html(`<p>${t().exit(runLink)}</p>`),
  };

  // nomes alternativos (inglês, abreviações) → comando interno
  const aliases = {
    help: "ajuda", "?": "ajuda", about: "sobre", experience: "experiencia", exp: "experiencia",
    projects: "projetos", contact: "contato", clear: "limpar", cls: "limpar", theme: "tema",
    cv: "curriculo", resume: "curriculo", baixar: "curriculo", download: "curriculo", pdf: "curriculo",
    all: "tudo", date: "data", history: "historico", exit: "sair", quit: "sair", mail: "email",
    skills: "stack", dir: "ls", idioma: "lang", language: "lang", gui: "site", web: "site", pagina: "site", page: "site",
  };

  const catFiles = {
    sobre: "sobre", about: "sobre", stack: "stack", experiencia: "experiencia", experience: "experiencia",
    contato: "contato", contact: "contato", projetos: "projetos", projects: "projetos",
  };

  function normalize(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();
  }

  // ---------- Projetos: lista curta + detalhes sob demanda ----------
  function projectList() {
    return [...sections[lang].projetos.querySelectorAll(".proj")].map((art) => ({
      key: art.dataset.proj,
      folder: art.querySelector(".c-str").textContent.replace(/\/$/, ""),
      art,
    }));
  }
  const projDir = () => (lang === "en" ? "projects" : "projetos");
  const projLink = (folder) =>
    `<button type="button" class="run" data-run="cat ${projDir()}/${escapeHtml(folder)}">${escapeHtml(folder)}/</button>`;

  function projectDetail(name) {
    const n = normalize(name);
    const p = projectList().find((x) => x.folder === n || x.key === n);
    if (!p) return null;
    const out = document.createElement("div");
    out.className = "out full";
    out.innerHTML = `<h2 class="h"><span class="c-com">#</span> ${projDir()}/${escapeHtml(p.folder)}/README.md</h2>`;
    out.appendChild(p.art.cloneNode(true));
    return out;
  }

  function downloadCv() {
    const cv = t().cv;
    const out = html(
      `<p>${t().downloading} <span class="c-str">${cv.name}</span></p>` +
      `<p class="bar c-acc">[                    ]   0%</p>`
    );
    const bar = out.querySelector(".bar");
    const finish = () => {
      bar.textContent = "[████████████████████] 100%";
      startDownload();
      out.insertAdjacentHTML("beforeend", `<p class="c-com">${t().dlFail(cv.url, cv.print)}</p>`);
    };
    if (reduce) { setTimeout(finish, 0); return out; }
    let n = 0;
    const tick = setInterval(() => {
      n += 2;
      bar.textContent = `[${"█".repeat(n)}${" ".repeat(20 - n)}] ${String(n * 5).padStart(3, " ")}%`;
      if (n >= 20) { clearInterval(tick); finish(); }
    }, 45);
    return out;
  }

  const cmdHistory = [];
  let hIndex = 0;
  let busy = false;

  function echo(raw) {
    const line = document.createElement("p");
    line.className = "cmdline";
    line.innerHTML = `<span class="c-user">lucas@portfolio</span>:<span class="c-path">~</span>$<span class="typed"></span>`;
    line.querySelector(".typed").textContent = raw;
    log.appendChild(line);
    return line;
  }

  function scrollToBottom() { screen.scrollTop = screen.scrollHeight; }

  function execute(raw) {
    const text = normalize(raw);
    if (!text) { echo(""); scrollToBottom(); return; }

    cmdHistory.push(raw.trim());
    hIndex = cmdHistory.length;

    const [head, ...rest] = text.split(/\s+/);
    const args = rest.join(" ");
    const name = aliases[head] || head;

    if (name === "limpar") { log.textContent = ""; return; }

    let out;
    if (name === "cat") {
      const parts = args.replace(/^\.?\//, "").split("/").filter(Boolean);
      const file = (parts[0] || "").replace(/\.(txt|json|log)$/, "");
      const target = catFiles[file];
      if ((file === "projetos" || file === "projects") && parts[1]) {
        out = projectDetail(parts[1].replace(/\.md$/, ""));
      } else if (target) {
        out = section(target);
      }
      if (!out) out = html(`<p class="c-err">${escapeHtml(t().catNotFound(args))}</p><p class="c-com">${t().tryLs(runLink)}</p>`);
    } else if (commands[name]) {
      out = commands[name](args);
    } else {
      out = html(`<p class="c-err">${escapeHtml(t().notFound(head))}</p><p class="c-com">${t().tryHelp(runLink)}</p>`);
    }

    if (ORDER.includes(name) || name === "tudo" || name === "ajuda") {
      chips.forEach((b) => b.setAttribute("aria-current", String(b.dataset.run === name)));
      // no celular a barra rola para o lado: traz o comando ativo para a vista
      const active = chips.find((b) => b.dataset.run === name);
      const bar = active && active.parentElement;
      if (bar && bar.scrollWidth > bar.clientWidth) {
        const left = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
        bar.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
      }
    }

    const line = echo(raw.trim());
    if (out) log.appendChild(out);
    screen.scrollTop = Math.max(0, line.offsetTop - 16);
  }

  async function typeAndRun(cmd) {
    if (busy) return;
    busy = true;
    chips.forEach((b) => (b.disabled = true));
    const [head, ...rest] = cmd.split(" ");
    const typed = [L(head), ...rest].join(" ");
    input.value = "";
    if (!reduce) {
      for (const ch of typed) {
        input.value += ch;
        await sleep(32 + Math.random() * 30);
      }
      await sleep(140);
    }
    input.value = "";
    execute(typed);
    busy = false;
    chips.forEach((b) => (b.disabled = false));
    if (finePointer && mode === "terminal") input.focus({ preventScroll: true });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (busy) return;
    const v = input.value;
    input.value = "";
    execute(v);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      if (!cmdHistory.length) return;
      e.preventDefault();
      hIndex = Math.max(0, hIndex - 1);
      input.value = cmdHistory[hIndex] || "";
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIndex = Math.min(cmdHistory.length, hIndex + 1);
      input.value = cmdHistory[hIndex] || "";
    } else if (e.key === "Tab") {
      const v = normalize(input.value);
      if (!v) return;
      e.preventDefault();
      const names = [...new Set([...Object.keys(commands).map(L), "cat"])];
      const hits = names.filter((n) => n.startsWith(v));
      if (hits.length === 1) input.value = hits[0] + (hits[0] === "cat" || hits[0] === "lang" ? " " : "");
      else if (hits.length > 1) {
        echo(input.value);
        log.appendChild(html(`<p>${hits.map((h) => `<button type="button" class="run" data-run="${escapeHtml(aliases[h] || h)}">${escapeHtml(h)}</button>`).join("&nbsp;&nbsp; ")}</p>`));
        scrollToBottom();
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      log.textContent = "";
    }
  });

  screen.addEventListener("click", (e) => {
    if (!finePointer) return;
    if (e.target.closest("a, button, input")) return;
    if (String(window.getSelection())) return;
    input.focus({ preventScroll: true });
  });

  let booted = false;
  async function bootTerminal() {
    booted = true;
    while (busy) await sleep(50);
    log.textContent = "";
    chips.forEach((b) => b.removeAttribute("aria-current"));
    await sleep(reduce ? 0 : 300);
    await typeAndRun("whoami");
    log.appendChild(html(`<p class="c-com">${t().hint(runLink)}</p>`));
  }

  // ============================================================
  // Modo site: página com rolagem, texto digitado ao aparecer
  // ============================================================
  const BLOCKS = "h1, h2, h3, p, li, dt, dd, .tag, .mini, .more-btn, .jl, pre";
  const makeCaret = () => {
    const c = document.createElement("span");
    c.className = "tw-caret";
    c.setAttribute("aria-hidden", "true");
    return c;
  };

  let siteBuiltFor = null;
  let siteJobs = [];
  let typingCount = 0;   // quantas seções estão digitando agora
  let heroDone = false;  // o whoami digita sozinho; as outras esperam ele
  let restingCaret = null; // cursor que fica piscando no fim do último texto
  let siteToken = 0;
  let sectionObserver = null;
  let navObserver = null;

  function buildSite() {
    siteToken++;
    siteJobs = [];
    typingCount = 0;
    heroDone = reduce;
    restingCaret = null;
    if (sectionObserver) sectionObserver.disconnect();
    if (navObserver) navObserver.disconnect();
    siteMain.textContent = "";

    ["whoami", ...ORDER].forEach((name) => {
      const wrap = document.createElement("section");
      wrap.className = "s" + (name === "whoami" ? " s-hero" : "");
      wrap.id = name === "whoami" ? "top" : name;
      const cmd = document.createElement("p");
      cmd.className = "tw-cmd";
      cmd.innerHTML = `<span class="c-user">lucas@portfolio</span>:<span class="c-path">~</span>$ <span class="typed"></span>`;
      cmd.querySelector(".typed").textContent = t().siteCmd[name];
      wrap.appendChild(cmd);
      const body = sections[lang][name].cloneNode(true);
      body.removeAttribute("data-cmd");
      wrap.appendChild(body);
      if (name === "whoami") {
        const hint = document.createElement("p");
        hint.className = "scroll-hint c-com";
        hint.textContent = t().scrollHint;
        wrap.appendChild(hint);
      }
      siteMain.appendChild(wrap);
      siteJobs.push({
        el: wrap,
        hero: name === "whoami",
        items: reduce ? null : prepare(wrap),
        visible: false,
        started: reduce,
        done: reduce,
        caret: makeCaret(),
      });
    });
    siteBuiltFor = lang;

    if (reduce) return;

    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          const job = siteJobs.find((j) => j.el === en.target);
          if (!job) return;
          job.visible = en.isIntersecting;
          // passou da seção sem ela terminar? mostra tudo de uma vez
          if (!en.isIntersecting && en.boundingClientRect.top < 0) finishNow(job);
        });
        pump();
      },
      // começa a digitar um pouco antes de a seção entrar na tela
      { threshold: 0, rootMargin: "0px 0px 8% 0px" }
    );
    siteJobs.forEach((j) => sectionObserver.observe(j.el));

    navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          $$(".site-nav a").forEach((a) => a.classList.toggle("on", a.dataset.goto === en.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    siteJobs.forEach((j) => navObserver.observe(j.el));
  }

  // Troca cada texto por "digitado" + "restante" (invisível, mas ocupando espaço)
  function prepare(el) {
    const items = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const text = node.nodeValue;
      const inPre = !!node.parentElement.closest("pre");
      if (!text.trim() && !inPre) return;
      if (node.parentElement.closest(".more")) return; // detalhes fechados não são digitados
      const done = document.createElement("span");
      done.className = "tw-d";
      const rest = document.createElement("span");
      rest.className = "tw-r";
      rest.textContent = text;
      const frag = document.createDocumentFragment();
      frag.append(done, rest);
      const parent = node.parentNode;
      parent.replaceChild(frag, node);
      const blocks = [];
      let b = rest.parentElement.closest(BLOCKS);
      while (b && el.contains(b)) {
        blocks.push(b);
        b.classList.add("tw-b");
        b = b.parentElement && b.parentElement.closest(BLOCKS);
      }
      items.push({ done, rest, text, blocks, slow: !!rest.closest(".tw-cmd") });
    });
    return items;
  }

  // Inicia toda seção visível que ainda não começou (várias ao mesmo tempo)
  function pump() {
    siteJobs.forEach((job) => {
      if (job.started || !job.visible) return;
      if (!job.hero && !heroDone) return;
      job.started = true;
      typingCount++;
      const token = siteToken;
      typeJob(job, token).then((ok) => {
        if (!ok || token !== siteToken) return;
        job.done = true;
        typingCount--;
        // só o último texto digitado fica com o cursor piscando
        if (typingCount === 0) {
          if (restingCaret && restingCaret !== job.caret) restingCaret.remove();
          restingCaret = job.caret;
          job.caret.classList.remove("typing");
        } else {
          job.caret.remove();
        }
        if (job.hero) { heroDone = true; pump(); }
      });
    });
  }

  // Mostra o resto da seção de uma vez (quando o visitante já passou dela)
  function finishNow(job) {
    if (job.done || !job.items) return;
    job.items.forEach((it) => {
      it.blocks.forEach((b) => b.classList.add("tw-on"));
      it.done.textContent = it.text;
      it.rest.textContent = "";
    });
    job.done = true;
    job.started = true;
    if (job.hero && !heroDone) { heroDone = true; setTimeout(pump, 0); }
  }

  function typeJob(job, token) {
    return new Promise((resolve) => {
      const items = job.items;
      const total = items.reduce((n, it) => n + (it.slow ? 0 : it.text.length), 0);
      const isHero = job.el.classList.contains("s-hero");
      // cada seção leva perto de 1 segundo, curta ou longa
      const fast = isHero ? Math.max(1.4, total / 70) : Math.max(3, total / 45);
      let i = 0, k = 0, acc = 0;
      const caret = job.caret;
      caret.classList.add("typing");

      const startItem = (it) => {
        it.blocks.forEach((b) => b.classList.add("tw-on"));
        it.done.after(caret);
      };
      const show = (it) => {
        it.done.textContent = it.text.slice(0, k);
        it.rest.textContent = it.text.slice(k);
      };
      const end = (ok) => {
        const last = items[items.length - 1];
        if (last) last.done.after(caret);
        resolve(ok);
      };
      if (items[0]) startItem(items[0]);

      function frame() {
        if (token !== siteToken) return resolve(false);
        if (job.done || i >= items.length) return end(true);

        if (items[i].slow) {
          // linha de comando: devagar, letra por letra
          acc += 1.2;
          const n = Math.floor(acc);
          acc -= n;
          if (n) { k = Math.min(items[i].text.length, k + n); show(items[i]); }
          if (k >= items[i].text.length) {
            i++; k = 0; acc = 0;
            if (i < items.length) {
              startItem(items[i]);
              if (!items[i].slow) return setTimeout(() => requestAnimationFrame(frame), 180);
            }
          }
        } else {
          // conteúdo: vários caracteres por quadro, atravessando os trechos curtos
          let budget = acc + fast;
          while (budget >= 1 && i < items.length && !items[i].slow) {
            const it = items[i];
            const n = Math.min(Math.floor(budget), it.text.length - k);
            k += n;
            budget -= n;
            show(it);
            if (k >= it.text.length) {
              i++; k = 0;
              if (i < items.length) startItem(items[i]);
            }
          }
          acc = budget;
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  // esconde o "role para continuar" assim que a pessoa rola
  // e mostra completas as seções que ficaram para trás (pulo pelo menu ou rolagem rápida)
  window.addEventListener(
    "scroll",
    () => {
      root.classList.toggle("scrolled", window.scrollY > 40);
      if (mode !== "site") return;
      siteJobs.forEach((job) => {
        if (!job.done && job.el.getBoundingClientRect().bottom < 0) finishNow(job);
      });
    },
    { passive: true }
  );

  function goTo(id) {
    const el = id === "top" ? $("#top") : document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  // ============================================================
  // Troca de modo e idioma
  // ============================================================
  function setMode(next) {
    mode = next;
    root.dataset.mode = mode;
    saveState();
    syncThemeColor();
    if (mode === "site") {
      if (siteBuiltFor !== lang) buildSite();
      window.scrollTo(0, 0);
    } else {
      if (!booted) bootTerminal();
      if (finePointer) setTimeout(() => input.focus({ preventScroll: true }), 50);
    }
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    applyStaticText();
    saveState();
    if (mode === "site") {
      const y = window.scrollY;
      buildSite();
      window.scrollTo(0, y);
      booted = false; // o terminal reinicia no novo idioma quando for aberto
    } else {
      siteBuiltFor = null;
      bootTerminal();
    }
  }

  // ---------- Cliques ----------
  document.addEventListener("click", async (e) => {
    const action = e.target.closest("[data-action]");
    if (action) {
      const a = action.dataset.action;
      if (a === "lang") setLang(lang === "pt" ? "en" : "pt");
      else if (a === "theme") toggleTheme();
      else if (a === "site") setMode("site");
      else if (a === "terminal") setMode("terminal");
      else if (a === "cv") startDownload();
      return;
    }

    const more = e.target.closest(".more-btn[data-proj]");
    if (more) {
      const art = more.closest(".proj");
      if (mode === "terminal" && more.closest("#log")) {
        const folder = art.querySelector(".c-str").textContent.replace(/\/$/, "").replace(/<[^>]*>/g, "");
        typeAndRun(`cat ${projDir()}/${folder}`);
      } else {
        const open = art.classList.toggle("open");
        more.setAttribute("aria-expanded", String(open));
      }
      return;
    }

    const go = e.target.closest("[data-goto]");
    if (go) { e.preventDefault(); goTo(go.dataset.goto); return; }

    const runBtn = e.target.closest("[data-run]");
    if (runBtn && mode === "terminal") { typeAndRun(runBtn.dataset.run); return; }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      const ok = await copy(copyBtn.dataset.copy);
      const old = copyBtn.innerHTML;
      copyBtn.textContent = ok ? t().copied : t().copyFail;
      setTimeout(() => (copyBtn.innerHTML = old), 2000);
    }
  });

  // cor da barra do navegador no celular acompanha o terminal (ou a página, no modo site)
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  // tema em uso agora (escolhido pela pessoa ou o do sistema), para o botão destacar o ativo
  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("tema", next); } catch (e) {}
    syncThemeColor();
    return next;
  }
  // ícone da aba acompanha o tema: claro com ">_" escuro, escuro com ">_" claro
  const favicon = document.getElementById("favicon");
  const FAVICON = {
    light: { bg: "eceee9", fg: "1c2128" },
    dark: { bg: "1c2028", fg: "e2e5e9" },
  };
  function syncFavicon(theme) {
    if (!favicon) return;
    const c = FAVICON[theme];
    favicon.href =
      "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>" +
      `<rect width='100' height='100' rx='20' fill='%23${c.bg}'/>` +
      `<text x='18' y='66' font-family='monospace' font-weight='700' font-size='46' fill='%23${c.fg}'>&gt;_</text></svg>`;
  }
  function syncThemeColor() {
    root.dataset.appearance = currentTheme();
    syncFavicon(root.dataset.appearance);
    if (!themeMeta) return;
    const v = getComputedStyle(root).getPropertyValue(mode === "site" ? "--page" : "--bar").trim();
    if (v) themeMeta.setAttribute("content", v);
  }
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncThemeColor);

  // ---------- Início ----------
  applyStaticText();
  syncThemeColor();
  if (mode === "site") buildSite();
  else bootTerminal();
})();
