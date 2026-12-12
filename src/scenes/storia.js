import { nuovo_livello } from "../partita.js";

const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";

const FRECCIA_SINISTRA = PP.key_codes.LEFT;
const FRECCIA_DESTRA = PP.key_codes.RIGHT;

const L_BOTTONE = 50;

let img_vignette;
let vignette;
let numero;

let bottone_avanti;
let bottone_indietro;
let sfondo_indietro;
let sfondo_avanti;


function preload(s) {
  img_vignette = [];
  for (let i = 0; i < 3; i++) {
    let img = PP.assets.image.load(s, "assets/images/vignetta_" + i + ".png");
    img_vignette.push(img);
  }
}


function create(s) {
  numero = 0;
  vignette = [];
  crea_vignette(s);
  mostra_vignetta();
  crea_bottoneavanti(s);
  crea_bottoneindietro(s);
}


function crea_vignette(s) {
for (let i = 0; i < img_vignette.length; i++) {
  let v = PP.assets.image.add(s, img_vignette[i],
    LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);
    v.visibility.hidden = true;
    vignette.push(v);
  }
}


function mostra_vignetta() {
    vignette[numero].visibility.hidden = false;
}


function crea_bottoneavanti(s) {
  sfondo_avanti = PP.shapes.rectangle_add(
    s, LARGHEZZA - 65, ALTEZZA - 55,
    L_BOTTONE, L_BOTTONE, BLU, 1
  );
  
  bottone_avanti = PP.shapes.text_styled_add(
    s, LARGHEZZA - 65, ALTEZZA - 55,
    ">", 26, FONT, "normal", BIANCO, null, 0.5, 0.5
  );

PP.interactive.mouse.add(sfondo_avanti, "pointerdown", avanti);
PP.interactive.mouse.add(sfondo_avanti, "pointerover", evidenzia_avanti);
PP.interactive.mouse.add(sfondo_avanti, "pointerout", normale_avanti);

normale_avanti(s);
}


function crea_bottoneindietro(s) {
  sfondo_indietro = PP.shapes.rectangle_add(
    s, LARGHEZZA - 130, ALTEZZA - 55,
    L_BOTTONE, L_BOTTONE, BLU, 1
  );

  bottone_indietro = PP.shapes.text_styled_add(
    s, LARGHEZZA - 130, ALTEZZA - 55,
    "<", 26, FONT, "normal", BIANCO, null, 0.5, 0.5
  );

PP.interactive.mouse.add(sfondo_indietro, "pointerdown", indietro);
PP.interactive.mouse.add(sfondo_indietro, "pointerover", evidenzia_indietro);
PP.interactive.mouse.add(sfondo_indietro, "pointerout", normale_indietro);

normale_indietro(s);
}


function evidenzia_avanti(s) {
  sfondo_avanti.visibility.alpha = 1;
}

function normale_avanti(s) {
  sfondo_avanti.visibility.alpha = 0.5;
}

function evidenzia_indietro(s) {
  sfondo_indietro.visibility.alpha = 1;
}

function normale_indietro(s) {
  sfondo_indietro.visibility.alpha = 0.5;
}


function update(s) {
  if (PP.interactive.kb.is_key_just_down(s, FRECCIA_DESTRA)) {
    avanti(s);
  }

  if (PP.interactive.kb.is_key_just_down(s, FRECCIA_SINISTRA)) {
    indietro(s);
  }
}


function avanti(s) {
  vignette[numero].visibility.hidden = true;
    numero++;

  if (numero < vignette.length) {
    mostra_vignetta();
  } else {
    nuovo_livello("mappa");
  }
}


function indietro(s) {
  vignette[numero].visibility.hidden = true;
    numero--;

  if (numero >= 0) {
    mostra_vignetta();
  } else {
    nuovo_livello("menu");
  }
}


function destroy(s) {}


PP.scenes.add("storia", preload, create, update, destroy);