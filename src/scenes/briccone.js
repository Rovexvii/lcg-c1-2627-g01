import { nuovo_livello, controlla_mappa } from "../partita.js";

let bottone_esci;


let img_briccone;

function preload(s) {
  img_briccone = PP.assets.image.load(s, "assets/images/briccone.png");
}

function create(s) {
    let sfondo_briccone = PP.assets.image.add(s, img_briccone, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);

    sfondo_briccone.geometry.scale_x = 6;
    sfondo_briccone.geometry.scale_y = 6;

    crea_bottoneesci(s);
}

function crea_bottoneesci(s) {
    bottone_esci = PP.shapes.rectangle_add(s, LARGHEZZA - 65, ALTEZZA - 55, 50, 50, "0x0024B4", 1);

    PP.interactive.mouse.add(bottone_esci, "pointerdown", esci);
    PP.interactive.mouse.add(bottone_esci, "pointerover", evidenzia);
    PP.interactive.mouse.add(bottone_esci, "pointerout", normale);

    normale(s);
}

function esci(s) {
    PP.scenes.start_overlay("mappa");
}

function evidenzia(s) {
    bottone_esci.visibility.alpha = 2;
}

function normale(s) {
    bottone_esci.visibility.alpha = 0.6;
}

function update(s) {}

function destroy(s) {}

PP.scenes.add("briccone", preload, create, update, destroy);