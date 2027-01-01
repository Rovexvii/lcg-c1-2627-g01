import { nuovo_livello, piume_raccolte, azzera_partita } from "../partita.js";

const BLU = "0x0024B4";
const BIANCO = "0xFFFFFF";

const L_BOTTONE = 230;
const A_BOTTONE = 65;

let bottone_continua;

let img_finaleincompleto;

function preload(s) {
    img_finaleincompleto = PP.assets.image.load(s, "assets/images/finale_incompleto.png");
}

function create(s) {
    crea_sfondofinaleincompleto(s);
    crea_bottonecontinua(s);
}

function crea_sfondofinaleincompleto(s) {
    let sfondo_finaleincompleto = PP.assets.image.add(s, img_finaleincompleto, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);
}

function crea_bottonecontinua(s) {

    bottone_continua = PP.shapes.rectangle_add(s, LARGHEZZA - 160, ALTEZZA - 55, L_BOTTONE, A_BOTTONE, BLU, 1);

    PP.interactive.mouse.add(bottone_continua, "pointerdown", continua);
    PP.interactive.mouse.add(bottone_continua, "pointerover", evidenzia);
    PP.interactive.mouse.add(bottone_continua, "pointerout", normale);

    normale(s);
}

function continua(s) {

    if (piume_raccolte.length === 15) {
        nuovo_livello("finale_piume");
    } else {
        azzera_partita();
        nuovo_livello("menu");
    }

}

function evidenzia(s) {
    bottone_continua.visibility.alpha = 1;
}

function normale(s) {
    bottone_continua.visibility.alpha = 0.6;
}

function update(s) {}

function destroy(s) {}

PP.scenes.add("finale_incompleto", preload, create, update, destroy);