import { nuovo_livello } from "../partita.js";

const NERO = "0x000000";
const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";

const L_MAPPA = 600;
const A_MAPPA = 600;

const L_BOTTONE = 80;

const TASTO_PAUSA = PP.key_codes.M;

let bottone_cantiere;
let bottone_fogne;
let bottone_banca;
let bottone_briccone;

let img_mappa;
let img_iconabanca;
let img_iconafogne;
let img_iconacantiere;
let img_iconabriccone;

function preload(s) {
  img_mappa = PP.assets.image.load(s, "assets/images/mappa_aperta2.png");
  img_iconabanca = PP.assets.image.load(s, "assets/images/icona_banca.png");
  img_iconafogne = PP.assets.image.load(s, "assets/images/icona_fogne.png");
  img_iconacantiere = PP.assets.image.load(s, "assets/images/icona_cantiere.png");
  img_iconabriccone = PP.assets.image.load(s, "assets/images/icona_briccone.png");
}

function create(s) {
  let sfondo_mappa = PP.assets.image.add(s, img_mappa, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);
  /* PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 1.8, L_MAPPA, A_MAPPA, NERO, 1); */
  /* PP.shapes.text_styled_add(s, LARGHEZZA / 2, ALTEZZA / 14, "MAPPA", 48, FONT, "normal", BIANCO, null, 0.5, 0.5); */

  crea_bottonecantiere(s);
  crea_bottonefogne(s);
  crea_bottonebanca(s);
  crea_bottonebriccone(s);
}


function crea_bottonecantiere(s) {
  bottone_cantiere = PP.assets.image.add(s, img_iconacantiere, LARGHEZZA / 2, ALTEZZA / 1.5, 0.5, 0.5);

  PP.interactive.mouse.add(bottone_cantiere, "pointerdown", cantiere);
  PP.interactive.mouse.add(bottone_cantiere, "pointerover", evidenzia_cantiere);
  PP.interactive.mouse.add(bottone_cantiere, "pointerout", normale_cantiere);

  normale_cantiere(s);
}

function crea_bottonebanca(s) {
  bottone_banca = PP.assets.image.add(s, img_iconabanca, LARGHEZZA / 1.5, ALTEZZA / 2.8, 0.5, 0.5);

  PP.interactive.mouse.add(bottone_banca, "pointerdown", banca);
  PP.interactive.mouse.add(bottone_banca, "pointerover", evidenzia_banca);
  PP.interactive.mouse.add(bottone_banca, "pointerout", normale_banca);

  normale_banca(s);
}

function crea_bottonefogne(s) {
  bottone_fogne = PP.assets.image.add(s, img_iconafogne, LARGHEZZA / 2.6, ALTEZZA / 2.5, 0.5, 0.5);

  PP.interactive.mouse.add(bottone_fogne, "pointerdown", fogne);
  PP.interactive.mouse.add(bottone_fogne, "pointerover", evidenzia_fogne);
  PP.interactive.mouse.add(bottone_fogne, "pointerout", normale_fogne);

  normale_fogne(s);
}

function crea_bottonebriccone(s) {
  bottone_briccone = PP.assets.image.add(s, img_iconabriccone, 150, 450, 0.5, 0.5);

  PP.interactive.mouse.add(bottone_briccone, "pointerdown", briccone);
  PP.interactive.mouse.add(bottone_briccone, "pointerover", evidenzia_briccone);
  PP.interactive.mouse.add(bottone_briccone, "pointerout", normale_briccone);

  normale_briccone(s);
}

function briccone(s) {
  nuovo_livello("briccone");
  PP.scenes.stop_overlay();
}

function evidenzia_briccone(s) {
  bottone_briccone.visibility.alpha = 1;
}

function normale_briccone(s) {
  bottone_briccone.visibility.alpha = 0.8;
}

function banca(s) {
  nuovo_livello("banca");
  PP.scenes.stop_overlay();
}

function evidenzia_banca(s) {
  bottone_banca.visibility.alpha = 1;
}

function normale_banca(s) {
  bottone_banca.visibility.alpha = 0.8;
}

function fogne(s) {
  nuovo_livello("fogne");
  PP.scenes.stop_overlay();
}

function evidenzia_fogne(s) {
  bottone_fogne.visibility.alpha = 1;
}

function normale_fogne(s) {
  bottone_fogne.visibility.alpha = 0.8;
}

function cantiere(s) {
  nuovo_livello("cantiere");
  PP.scenes.stop_overlay();
}

function evidenzia_cantiere(s) {
  bottone_cantiere.visibility.alpha = 1;
}

function normale_cantiere(s) {
  bottone_cantiere.visibility.alpha = 0.8;
}

function update(s) {
  if (PP.interactive.kb.is_key_just_down(s, TASTO_PAUSA)) {
    PP.scenes.stop_overlay();
  }
}

function destroy(s) {}

PP.scenes.add("mappa", preload, create, update, destroy);