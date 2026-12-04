import { nuovo_livello } from "../partita.js";

const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";
const NERO = "0x000000";

const L_BOTTONE = 230;
const A_BOTTONE = 65;

const L_INDIZIO = 600;
const A_INDIZIO = 300;

let bottone_mappa;
let bottone_briccone;
let bottone_tornalivello;
let sfondo_bottonemappa;
let sfondo_bottonebriccone;
let sfondo_tornalivello;



function preload(s) {}

function create(s) {
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, LARGHEZZA, ALTEZZA, NERO, 0.5);
    PP.shapes.text_styled_add(s, LARGHEZZA / 2, ALTEZZA / 6, "Complimenti hai trovato l'indizio", 48, FONT, "normal", BIANCO, null, 0.5, 0.5);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, L_INDIZIO, A_INDIZIO, NERO, 1);
    crea_bottonemappa(s);
    crea_bottonebriccone(s);
    crea_tornalivello(s);
}

function crea_bottonemappa(s) {
    sfondo_bottonemappa = PP.shapes.rectangle_add(s, LARGHEZZA / 3.4, ALTEZZA / 1.1, L_BOTTONE, A_BOTTONE, BLU, 1);

    bottone_mappa = PP.shapes.text_styled_add(s, LARGHEZZA / 3.4, ALTEZZA / 1.1, " MAPPA ", 32, FONT, "normal", BIANCO, null, 0.5, 0.5);

  PP.interactive.mouse.add(sfondo_bottonemappa, "pointerdown", mappa);
  PP.interactive.mouse.add(sfondo_bottonemappa, "pointerover", evidenzia_mappa);
  PP.interactive.mouse.add(sfondo_bottonemappa, "pointerout", normale_mappa);

  normale_mappa(s);
}

function crea_bottonebriccone(s) {
    sfondo_bottonebriccone = PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 1.1, L_BOTTONE, A_BOTTONE, BLU, 1);

    bottone_briccone = PP.shapes.text_styled_add(s, LARGHEZZA / 2, ALTEZZA / 1.1, " BRICCONE ", 32, FONT, "normal", BIANCO, null, 0.5, 0.5);

  PP.interactive.mouse.add(sfondo_bottonebriccone, "pointerdown", briccone);
  PP.interactive.mouse.add(sfondo_bottonebriccone, "pointerover", evidenzia_briccone);
  PP.interactive.mouse.add(sfondo_bottonebriccone, "pointerout", normale_briccone);

  normale_briccone(s);
}

function crea_tornalivello(s) {
    sfondo_tornalivello = PP.shapes.rectangle_add(s, LARGHEZZA / 1.4, ALTEZZA / 1.1, L_BOTTONE, A_BOTTONE, BLU, 1);

    bottone_tornalivello = PP.shapes.text_styled_add(s, LARGHEZZA / 1.4, ALTEZZA / 1.1, " RIGIOCA ", 32, FONT, "normal", BIANCO, null, 0.5, 0.5);

    PP.interactive.mouse.add(sfondo_tornalivello, "pointerdown", torna_livello);
    PP.interactive.mouse.add(sfondo_tornalivello, "pointerover", evidenzia_tornalivello);
    PP.interactive.mouse.add(sfondo_tornalivello, "pointerout", normale_tornalivello);

    normale_tornalivello(s);
}

function mappa(s) {
    PP.scenes.start_overlay("mappa");
}

function briccone(s) {
    nuovo_livello("briccone");
}

function torna_livello(s) {
    nuovo_livello("cantiere");
}

function evidenzia_tornalivello(s) {
    sfondo_tornalivello.visibility.alpha = 1;
}

function normale_tornalivello(s) {
    sfondo_tornalivello.visibility.alpha = 0.01;
}

function evidenzia_briccone(s) {
    sfondo_bottonebriccone.visibility.alpha = 1;
}

function normale_briccone(s) {
    sfondo_bottonebriccone.visibility.alpha = 0.01;
}

function evidenzia_mappa(s) {
    sfondo_bottonemappa.visibility.alpha = 1;
}

function normale_mappa(s) {
    sfondo_bottonemappa.visibility.alpha = 0.01;
}

function update(s) {

}

function destroy(s) {}

PP.scenes.add("indizio", preload, create, update, destroy);