/* DRAGO DANIELE · comportamento del sito */
(function () {
  "use strict";
  var D = window.DRAGO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ridotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Prodotti ---------- */
  var lista = $("#listaProdotti");
  D.prodotti.forEach(function (p) {
    var li = document.createElement("li");
    li.className = "prodotto comparsa";
    var img = p.foto
      ? '<div class="immagine"><img src="' + p.foto + '" alt="' + p.alt + '" loading="lazy" width="640" height="800"></div>'
      : '<div class="immagine vuota" aria-hidden="true"><span>' + p.nome + "</span></div>";
    li.innerHTML = img + "<h3>" + p.nome + "</h3><p>" + p.testo + "</p>";
    lista.appendChild(li);
  });

  /* ---------- Testata e menu ---------- */
  var testata = $("#testata");
  var aggiornaTestata = function () { testata.classList.toggle("piena", window.scrollY > 40); };
  window.addEventListener("scroll", aggiornaTestata, { passive: true });
  aggiornaTestata();

  var menu = $("#menu"), apri = $("#menuApri");
  var chiudiMenu = function () { menu.classList.remove("aperto"); apri.setAttribute("aria-expanded", "false"); };
  apri.addEventListener("click", function () {
    var aperto = menu.classList.toggle("aperto");
    apri.setAttribute("aria-expanded", aperto ? "true" : "false");
  });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", chiudiMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") chiudiMenu(); });

  /* ---------- Video di presentazione ---------- */
  var spot = $("#spot"), spotPlay = $("#spotPlay");
  spotPlay.addEventListener("click", function () {
    spot.controls = true;
    spot.closest(".cornice-video").classList.add("in-play");
    spot.play();
  });

  /* ---------- Modulo → WhatsApp ---------- */
  var modulo = $("#modulo"), errore = $("#fErrore");
  modulo.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = $("#fNome"), tipo = $("#fTipo"), tel = $("#fTel"), msg = $("#fMsg");
    var mancano = [];
    [[nome, "il nome"], [tipo, "il tipo di struttura"], [tel, "il telefono"]].forEach(function (c) {
      var vuoto = !c[0].value.trim();
      c[0].setAttribute("aria-invalid", vuoto ? "true" : "false");
      if (vuoto) mancano.push(c[1]);
    });
    if (mancano.length) {
      errore.textContent = mancano.length > 1 ? "Mancano " + mancano.slice(0, -1).join(", ") + " e " + mancano[mancano.length - 1] + ". Compila i campi e riprova." : "Manca " + mancano[0] + ". Compila il campo e riprova.";
      errore.hidden = false;
      modulo.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    errore.hidden = true;
    var testo = "Buongiorno, vorrei un preventivo gratuito per il noleggio biancheria.\n" +
      "Nome: " + nome.value.trim() + "\n" +
      "Struttura: " + tipo.value + "\n" +
      "Telefono: " + tel.value.trim() +
      (msg.value.trim() ? "\nMessaggio: " + msg.value.trim() : "");
    window.open("https://wa.me/" + D.telefonoWa + "?text=" + encodeURIComponent(testo), "_blank", "noopener");
  });

  /* ---------- Avviso privacy ---------- */
  var avviso = $("#avviso");
  try { if (!localStorage.getItem("dd-avviso")) avviso.hidden = false; } catch (e) { avviso.hidden = false; }
  $("#avvisoOk").addEventListener("click", function () {
    avviso.hidden = true;
    try { localStorage.setItem("dd-avviso", "1"); } catch (e) {}
  });

  /* ---------- Versione ferma (movimento ridotto o librerie mancanti) ---------- */
  var A = D.animazione;
  var SEQ = window.DRAGO_SEQ;
  function versioneFerma() {
    document.documentElement.classList.add("statico");
    var foto = ["letto-perfetto", "macro-lenzuolo", "letto-disfatto", "lavatrice", "corridoio"];
    $$(".capitolo").forEach(function (c, i) {
      var box = document.createElement("div");
      box.className = "capitolo-fermo tema-" + c.dataset.tema;
      box.innerHTML = '<img src="assets/img/' + (foto[i] || foto[0]) + '.webp" alt="" loading="' + (i ? "lazy" : "eager") + '">';
      c.parentNode.insertBefore(box, c);
      box.appendChild(c);
    });
    $$(".comparsa").forEach(function (el) { el.classList.remove("comparsa"); });
  }

  if (ridotto || !SEQ || !window.gsap || !window.ScrollTrigger) { window.DD_FERMO = true; versioneFerma(); return; }

  gsap.registerPlugin(ScrollTrigger);

  /* =========================================================
     ANIMAZIONE: i fotogrammi dei video (assets/seq) disegnati
     su canvas seguendo lo scroll.
     ========================================================= */
  var palco = $("#palco");
  var capitoli = $$(".capitolo");
  var tela = $("#tela");
  var ctx = tela.getContext("2d");
  /* copia minuscola del fotogramma: ingrandita diventa lo sfondo sfocato sul telefono */
  var sfoca = document.createElement("canvas"); sfoca.width = 32; sfoca.height = 18;
  var sfocaCtx = sfoca.getContext("2d");
  if (A.posizioneTelefono == null) A.posizioneTelefono = 0.64;
  var N = SEQ.totale;
  var cartella = window.matchMedia("(max-width: 860px)").matches ? "tel" : "pc";
  var img = new Array(N), pronto = new Array(N);
  var corrente = 0, disegnato = -1;
  var nome = function (i) { return "assets/seq/" + cartella + "/" + String(i + 1).padStart(4, "0") + ".webp"; };

  function carica(i) {
    if (img[i]) return;
    var im = new Image();
    im.decoding = "async";
    im.onload = function () { pronto[i] = true; if (Math.abs(i - corrente) < 3) disegna(); };
    im.src = nome(i);
    img[i] = im;
  }
  /* prima i fotogrammi chiave sparsi, poi tutti in ordine a gruppi */
  for (var k = 0; k < N; k += 12) carica(k);
  var prossimo = 0;
  (function aGruppi() {
    var fine = Math.min(N, prossimo + 24);
    for (; prossimo < fine; prossimo++) carica(prossimo);
    if (prossimo < N) setTimeout(aGruppi, 120);
  })();

  function vicino(i) {
    if (pronto[i]) return i;
    for (var d = 1; d < N; d++) {
      if (pronto[i - d]) return i - d;
      if (pronto[i + d]) return i + d;
    }
    return -1;
  }
  function misura() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    tela.width = Math.round(tela.clientWidth * dpr);
    tela.height = Math.round(tela.clientHeight * dpr);
    disegnato = -1; disegna();
  }
  function disegna() {
    var i = vicino(corrente);
    if (i < 0 || i === disegnato) return;
    var im = img[i], W = tela.width, H = tela.height;
    var iw = im.naturalWidth, ih = im.naturalHeight;
    if (W / H < 0.9) {
      /* telefono in verticale: scena intera a tutta larghezza (come sul computer),
         sopra e sotto la stessa scena sfocata, cosi non restano bande vuote */
      sfocaCtx.drawImage(im, 0, 0, sfoca.width, sfoca.height);
      var sb = Math.max(W / iw, H / ih);
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(sfoca, (W - iw * sb) / 2, (H - ih * sb) / 2, iw * sb, ih * sb);
      ctx.fillStyle = "rgba(15,29,54,.35)";
      ctx.fillRect(0, 0, W, H);
      var w = W, h = ih * W / iw;
      var y = Math.min(H - h, Math.max(0, H * A.posizioneTelefono - h / 2));
      ctx.drawImage(im, 0, y, w, h);
    } else {
      var s = Math.max(W / iw, H / ih);
      ctx.drawImage(im, (W - iw * s) / 2, (H - ih * s) / 2, iw * s, ih * s);
    }
    disegnato = i;
  }
  window.addEventListener("resize", misura);
  misura();

  var avanzamento = { p: 0 };
  var tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: palco, start: "top top", end: function () { return "+=" + palco.clientHeight * A.lunghezza; },
      pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: function (st) { gsap.to("#indizio", { autoAlpha: st.progress > 0.02 ? 0 : 1, duration: 0.4, overwrite: true }); }
    }
  });
  tl.to(avanzamento, { p: 1, duration: 1, onUpdate: function () {
    corrente = Math.min(N - 1, Math.round(avanzamento.p * (N - 1)));
    disegna();
    /* momenti "senza riquadro": quando il video diventa bianco la pagina
       prende lo stesso colore, il velo sparisce e i testi diventano blu notte */
    var p = avanzamento.p, luce = 0;
    (A.momentiChiari || []).forEach(function (m) {
      var a = Math.min(1, Math.max(0, (p - m[0]) / (m[1] - m[0])));
      var b = Math.min(1, Math.max(0, (m[3] - p) / (m[3] - m[2])));
      luce = Math.max(luce, Math.min(a, b));
    });
    luce = luce * luce * (3 - 2 * luce);
    palco.style.setProperty("--luce", luce.toFixed(3));
    /* leggera spinta in avanti dell'immagine: sembra uscire dallo schermo */
    tela.style.transform = "scale(" + (1 + 0.06 * luce) + ")";
  } }, 0);
  /* i testi: ognuno entra sfumando e se ne va verso l'alto */
  capitoli.forEach(function (c, i) {
    var t0 = A.capitoli[i], t1 = A.capitoli[i + 1] !== undefined ? A.capitoli[i + 1] : 1.01;
    if (i > 0) tl.fromTo(c, { autoAlpha: 0, y: 40, filter: "blur(10px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.04, ease: "power2.out" }, t0);
    if (t1 <= 1) tl.to(c, { autoAlpha: 0, y: -40, filter: "blur(8px)", duration: 0.035, ease: "power2.in" }, t1 - 0.04);
  });

  /* entrata iniziale del primo testo */
  gsap.from(".capitolo:first-child > *", { opacity: 0, y: 30, filter: "blur(10px)", duration: 1.4, ease: "expo.out", stagger: 0.14, delay: 0.2, clearProps: "filter" });


  /* ---------- Comparse morbide delle sezioni ---------- */
  ScrollTrigger.batch(".comparsa", {
    start: "top 88%",
    once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.08 }); }
  });
  $$(".punti li, .passi li, .perche-testo .titolo-l, .contatti-testo > *, .video-sez .titolo-l").forEach(function (el) { el.classList.add("comparsa"); });
  ScrollTrigger.batch(".punti li, .passi li, .perche-testo .titolo-l, .contatti-testo > *, .video-sez .titolo-l", {
    start: "top 90%", once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.1 }); }
  });
  gsap.to(".foto-alta img", { scale: 1, ease: "none", scrollTrigger: { trigger: ".perche", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.fromTo(".passi", { "--linea": 0 }, { "--linea": 1, ease: "none", scrollTrigger: { trigger: ".passi", start: "top 80%", end: "top 40%", scrub: true } });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
