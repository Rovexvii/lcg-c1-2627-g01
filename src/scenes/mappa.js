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

function preload(s) {}

function create(s) {
  PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, LARGHEZZA, ALTEZZA, NERO, 0.5);
  PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 1.8, L_MAPPA, A_MAPPA, NERO, 1);
  PP.shapes.text_styled_add(s, LARGHEZZA / 2, ALTEZZA / 14, "MAPPA", 48, FONT, "normal", BIANCO, null, 0.5, 0.5);

  crea_bottonecantiere(s);
  crea_bottonefogne(s);
  crea_bottonebanca(s);
}

function crea_bottonecantiere(s) {
  bottone_cantiere = PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 1.5, L_BOTTONE, L_BOTTONE, BIANCO, 1);

  PP.interactive.mouse.add(bottone_cantiere, "pointerdown", cantiere);
  PP.interactive.mouse.add(bottone_cantiere, "pointerover", evidenzia_cantiere);
  PP.interactive.mouse.add(bottone_cantiere, "pointerout", normale_cantiere);
}

function crea_bottonebanca(s) {
  bottone_banca = PP.shapes.rectangle_add(s, LARGHEZZA / 1.5, ALTEZZA / 2.8, L_BOTTONE, L_BOTTONE, BIANCO, 1);

  PP.interactive.mouse.add(bottone_banca, "pointerdown", banca);
  PP.interactive.mouse.add(bottone_banca, "pointerover", evidenzia_banca);
  PP.interactive.mouse.add(bottone_banca, "pointerout", normale_banca);
}

function banca(s) {
  nuovo_livello("banca");
}

function evidenzia_banca(s) {
  PP.shapes.rectangle_change_color(bottone_banca, BLU);
}

function normale_banca(s) {
  PP.shapes.rectangle_change_color(bottone_banca, BIANCO);
}

function crea_bottonefogne(s) {
  bottone_fogne = PP.shapes.rectangle_add(s, LARGHEZZA / 2.6, ALTEZZA / 2.5, L_BOTTONE, L_BOTTONE, BIANCO, 1);

  PP.interactive.mouse.add(bottone_fogne, "pointerdown", fogne);
  PP.interactive.mouse.add(bottone_fogne, "pointerover", evidenzia_fogne);
  PP.interactive.mouse.add(bottone_fogne, "pointerout", normale_fogne);
}

function fogne(s) {
  nuovo_livello("fogne");
}

function evidenzia_fogne(s) {
  PP.shapes.rectangle_change_color(bottone_fogne, BLU);
}

function normale_fogne(s) {
  PP.shapes.rectangle_change_color(bottone_fogne, BIANCO);
}

function cantiere(s) {
  nuovo_livello("cantiere");
}

function evidenzia_cantiere(s) {
  PP.shapes.rectangle_change_color(bottone_cantiere, BLU);
}

function normale_cantiere(s) {
  PP.shapes.rectangle_change_color(bottone_cantiere, BIANCO);
}

function update(s) {
  if (PP.interactive.kb.is_key_just_down(s, TASTO_PAUSA)) {
    PP.scenes.stop_overlay();
  }
}

function destroy(s) {}

PP.scenes.add("mappa", preload, create, update, destroy);