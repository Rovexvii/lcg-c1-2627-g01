import { nuovo_livello } from "../partita.js";
import { img_indizio } from "../livello.js";

const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";
const NERO = "0x000000";

const L_BOTTONE = 230;
const A_BOTTONE = 65;

const L_INDIZIO = 600;
const A_INDIZIO = 300;

let bottone_mappa;
let bottone_briccone;
let sfondo_bottonemappa;
let sfondo_bottonebriccone;
let bottone_chiudi;

let img_bottonechiudi;



function preload(s) {
    img_bottonechiudi = PP.assets.image.load(s, "assets/images/bottone_x.png");
}

function create(s) {
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, LARGHEZZA, ALTEZZA, NERO, 0.5);
    PP.shapes.text_styled_add(s, LARGHEZZA / 2, ALTEZZA / 6, "Complimenti hai trovato l'indizio", 48, FONT, "normal", BIANCO, null, 0.5, 0.5);
    let immagine_indizio = PP.assets.image.add(s, img_indizio, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);

    immagine_indizio.geometry.scale_x = 1.5;
    immagine_indizio.geometry.scale_y = 1.5;

    crea_bottonemappa(s);
    crea_bottonebriccone(s);
    crea_bottonechiudi(s);
}

function crea_bottonechiudi(s) {
    bottone_chiudi = PP.assets.image.add(s, img_bottonechiudi, LARGHEZZA - 60, ALTEZZA - 60, 0.5, 0.5);

    PP.interactive.mouse.add(bottone_chiudi, "pointerdown", chiudi_inventario);
    PP.interactive.mouse.add(bottone_chiudi, "pointerout", normale);

    normale(s);
}

function chiudi_inventario(s) {
    PP.scenes.stop_overlay();
}

function normale(s) {
    bottone_chiudi.visibility.alpha = 1;
}

function crea_bottonemappa(s) {
    sfondo_bottonemappa = PP.shapes.rectangle_add(s, LARGHEZZA / 2 - 130, ALTEZZA - 150, L_BOTTONE, A_BOTTONE, BLU, 1);

    bottone_mappa = PP.shapes.text_styled_add(s, LARGHEZZA / 2 - 130, ALTEZZA - 150, " MAPPA ", 32, FONT, "normal", BIANCO, null, 0.5, 0.5);

  PP.interactive.mouse.add(sfondo_bottonemappa, "pointerdown", mappa);
  PP.interactive.mouse.add(sfondo_bottonemappa, "pointerover", evidenzia_mappa);
  PP.interactive.mouse.add(sfondo_bottonemappa, "pointerout", normale_mappa);

  normale_mappa(s);
}

function crea_bottonebriccone(s) {
    sfondo_bottonebriccone = PP.shapes.rectangle_add(s, LARGHEZZA / 2 + 130, ALTEZZA - 150, L_BOTTONE, A_BOTTONE, BLU, 1);

    bottone_briccone = PP.shapes.text_styled_add(s, LARGHEZZA / 2 + 130, ALTEZZA - 150, " BRICCONE ", 32, FONT, "normal", BIANCO, null, 0.5, 0.5);

  PP.interactive.mouse.add(sfondo_bottonebriccone, "pointerdown", briccone);
  PP.interactive.mouse.add(sfondo_bottonebriccone, "pointerover", evidenzia_briccone);
  PP.interactive.mouse.add(sfondo_bottonebriccone, "pointerout", normale_briccone);

  normale_briccone(s);
}


function mappa(s) {
    PP.scenes.start_overlay("mappa");
}

function briccone(s) {
    nuovo_livello("briccone");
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

function update(s) {}

function destroy(s) {}

PP.scenes.add("indizio", preload, create, update, destroy);