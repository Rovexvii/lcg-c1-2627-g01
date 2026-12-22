import { nuovo_livello } from "../partita.js";

const BLU = "0x0024B4";

let img_crediti
let bottone_esci;

function preload(s) {
    img_crediti = PP.assets.image.load(s, "assets/images/crediti.png");
}

function create(s) {
    let sfondo_crediti = PP.assets.image.add(s, img_crediti, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);
    crea_bottonecrediti(s);
}

function crea_bottonecrediti(s) {

    bottone_esci = PP.shapes.rectangle_add( 
        s, LARGHEZZA - 65, ALTEZZA - 55, 50, 50, BLU, 1
    );

    PP.interactive.mouse.add(bottone_esci, "pointerdown", esci);
    PP.interactive.mouse.add(bottone_esci, "pointerover", evidenzia);
    PP.interactive.mouse.add(bottone_esci, "pointerout", normale);

    normale(s);
}


function esci(s) {
    nuovo_livello("menu");
}


function evidenzia(s) {
    bottone_esci.visibility.alpha = 1;
}


function normale(s) {
    bottone_esci.visibility.alpha = 0.6;
}


function update(s) {}

function destroy(s) {}

PP.scenes.add("crediti", preload, create, update, destroy);