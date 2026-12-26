import { nuovo_livello } from "../partita.js";

const BLU = "0x0024B4";

let bottone_esci;

let img_crediti
let img_home

function preload(s) {
    img_crediti = PP.assets.image.load(s, "assets/images/crediti.png");
    img_home = PP.assets.image.load(s, "assets/images/home.png");
}

function create(s) {
    let sfondo_crediti = PP.assets.image.add(s, img_crediti, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);
    crea_iconahome(s);
}

export function crea_iconahome(s) {

    bottone_esci = PP.assets.image.add(s, img_home, LARGHEZZA - 65, ALTEZZA - 55, 0.5, 0.5);

    PP.interactive.mouse.add(bottone_esci, "pointerdown", esci);
    PP.interactive.mouse.add(bottone_esci, "pointerout", normale);

    normale(s);
}


function esci(s) {
    nuovo_livello("menu");
}

function normale(s) {
    bottone_esci.visibility.alpha = 1;
}


function update(s) {}

function destroy(s) {}

PP.scenes.add("crediti", preload, create, update, destroy);