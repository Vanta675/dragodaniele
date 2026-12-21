/* =========================================================
   CONTENUTI MODIFICABILI DEL SITO DRAGO DANIELE
   Testi presi solo dal volantino. Per cambiare una foto basta
   cambiare il percorso qui (foto: null = foto ancora da fare).
   ========================================================= */
window.DRAGO = {
  telefonoWa: "393520117015",

  /* Prodotti (dal volantino, nell'ordine del volantino) */
  prodotti: [
    { nome: "Lenzuola e federe", testo: "Tessuti selezionati, resistenti e confortevoli.", foto: "assets/img/prodotti/lenzuola.webp", alt: "Cuscini con federe bianche su un letto d'hotel rifatto" },
    { nome: "Spugne viso, ospite e bidet", testo: "Spugne viso, ospite e bidet di prima scelta.", foto: "assets/img/prodotti/spugne.webp", alt: "Asciugamani bianchi in spugna piegati" },
    { nome: "Teli doccia e scendibagno", testo: "Teli doccia e scendibagno per il bagno della camera.", foto: "assets/img/prodotti/teli-doccia.webp", alt: "Teli doccia e scendibagno bianchi piegati in bagno" },
    { nome: "Accappatoi", testo: "Accappatoi per il comfort dei tuoi ospiti.", foto: "assets/img/prodotti/accappatoi.webp", alt: "Accappatoio bianco in spugna appeso in camera" },
    { nome: "Teli piscina", testo: "Teli per la piscina della tua struttura.", foto: "assets/img/prodotti/teli-piscina.webp", alt: "Teli piscina bianchi arrotolati a bordo piscina" },
    { nome: "Top sheet", testo: "Top sheet per i letti delle tue camere.", foto: "assets/img/prodotti/top-sheet-volantino.webp", alt: "Top sheet bianchi a righe rasate piegati" },
    { nome: "Tovagliati e tovaglioli", testo: "Tovagliati e tovaglioli per la sala colazioni e il ristorante.", foto: "assets/img/prodotti/tovagliati.webp", alt: "Tavola apparecchiata con tovaglia e tovagliolo in lino" },
    { nome: "Coprimacchie", testo: "Coprimacchie e altri articoli disponibili su richiesta.", foto: "assets/img/prodotti/coprimacchie.webp", alt: "Coprimacchia in lino su una tovaglia bianca" }
  ],

  /* ANIMAZIONE ALLO SCROLL
     I fotogrammi sono in assets/seq (creati con tools/estrai-fotogrammi.sh).
     capitoli: in quale punto dello scorrimento (0 = inizio, 1 = fine) compare ogni testo.
     posizioneTelefono: altezza del centro della scena sul telefono (0 = in alto, 1 = in basso).
     sfondo: colore della pagina dietro ai fotogrammi, all'inizio e alla fine.
     etichette: compaiono nel capitolo del "balletto"; x e y = punto indicato
     sul fotogramma (0-1), tx e ty = dove sta la scritta. */
  animazione: { lunghezza: 8, posizioneTelefono: 0.64, capitoli: [0, 0.12, 0.30, 0.47, 0.80], momentiChiari: [[0.36, 0.41, 0.48, 0.53]] },
  etichette: [
    { testo: "Lenzuola",     x: 0.70, y: 0.30, tx: 0.58, ty: 0.20 },
    { testo: "Federe",       x: 0.82, y: 0.40, tx: 0.93, ty: 0.30 },
    { testo: "Spugne",       x: 0.68, y: 0.62, tx: 0.56, ty: 0.70 },
    { testo: "Accappatoi",   x: 0.84, y: 0.70, tx: 0.94, ty: 0.80 }
  ]
};
