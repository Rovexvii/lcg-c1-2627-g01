import { carica_morte, crea_morte, morte } from "../morte.js";
import { Y_TERRENO, crea_layer } from "../livello.js";
import { nuovo_livello } from "../partita.js";

const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";
const NERO = "0x000000";

const L_BOTTONE = 230;
const A_BOTTONE = 65;

let bottone;
let bottone_storia;
let sfondo_bottone;
let sfondo_bottonestoria;

function preload(s) {}

function create(s) {
  mostra_titolo(s);
  crea_bottone(s);
  crea_bottonestoria(s);
}

function mostra_titolo(s) {
    PP.shapes.text_styled_add(s, LARGHEZZA - 1020, ALTEZZA / 5, "DEADtective", 64, FONT, 
    "normal", BIANCO, null, 0.5, 0.5);
}

function crea_bottone(s) {
    sfondo_bottone = PP.shapes.rectangle_add(s,
    LARGHEZZA - 1070, ALTEZZA / 2,
    L_BOTTONE, A_BOTTONE, BLU, 1);

    bottone = PP.shapes.text_styled_add(s,
        LARGHEZZA - 1070, ALTEZZA / 2, " GIOCA ",
        32, FONT, "normal", BIANCO, null, 0.5, 0.5);

  PP.interactive.mouse.add(sfondo_bottone, "pointerdown", gioca);
  PP.interactive.mouse.add(sfondo_bottone, "pointerover", evidenzia);
  PP.interactive.mouse.add(sfondo_bottone, "pointerout", normale);

  normale(s);
}

function crea_bottonestoria(s) {
    sfondo_bottonestoria = PP.shapes.rectangle_add(s,
    LARGHEZZA - 1070, ALTEZZA / 1.6,
    L_BOTTONE, A_BOTTONE, BLU, 1);

    bottone_storia = PP.shapes.text_styled_add(s,
        LARGHEZZA - 1070, ALTEZZA / 1.6, " STORIA ",
        32, FONT, "normal", BIANCO, null, 0.5, 0.5);

  PP.interactive.mouse.add(sfondo_bottonestoria, "pointerdown", storia);
  PP.interactive.mouse.add(sfondo_bottonestoria, "pointerover", evidenzia_storia);
  PP.interactive.mouse.add(sfondo_bottonestoria, "pointerout", normale_storia);

  normale_storia(s);
}

function gioca(s) {
  nuovo_livello("mappa");
}

function storia(s) {
  nuovo_livello("storia");
}

function evidenzia(s) {
    sfondo_bottone.visibility.alpha = 1;
}

function normale(s) {
    sfondo_bottone.visibility.alpha = 0.01;
}

function evidenzia_storia(s) {
    sfondo_bottonestoria.visibility.alpha = 1;
}

function normale_storia(s) {
    sfondo_bottonestoria.visibility.alpha = 0.01;
}

function update(s) {}

function destroy(s) {}

PP.scenes.add("menu", preload, create, update, destroy);