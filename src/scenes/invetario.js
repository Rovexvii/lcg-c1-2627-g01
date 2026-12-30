import { item_raccolti } from "../partita.js";

const NERO = "0x000000";
const GRIGIO = "0x777777";
const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";

const LARGHEZZA = 1280;
const ALTEZZA = 720;

const L_INVENTARIO = 620;
const A_INVENTARIO = 500;

const L_TESTO = 500;
const A_TESTO = 100;

const L_BOTTONE = 80;

const TASTO_INVENTARIO = PP.key_codes.I;

let bottone_chiudi;
let testo_chiudi;

let img_bottonechiudi;

let img_indizi = [];
const Y_INDIZI = [ALTEZZA / 3, ALTEZZA / 2, ALTEZZA * 2 / 3];
const ID_INDIZI = ["1070_-1350", "4850_525", "3410_560"];


function preload(s) {
    img_bottonechiudi = PP.assets.image.load(s, "assets/images/bottone_x.png");
    img_indizi = [];
    for (let i = 0; i < 3; i++) {
        img_indizi.push(PP.assets.image.load(s, "assets/images/indizio_" + (i + 1) + ".png"));
    }
}


function create(s) {
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, LARGHEZZA, ALTEZZA, NERO, 0.7);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, L_INVENTARIO, A_INVENTARIO, NERO,1);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 3, L_TESTO, A_TESTO, GRIGIO, 1);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, L_TESTO, A_TESTO, GRIGIO, 1);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA * 2 / 3, L_TESTO, A_TESTO, GRIGIO, 1);
    for (let i = 0; i < ID_INDIZI.length; i++) {
        if (item_raccolti.indexOf(ID_INDIZI[i]) !== -1) {
            PP.assets.image.add(s, img_indizi[i], LARGHEZZA / 2, Y_INDIZI[i], 0.5, 0.5);
        }
    }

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


function update(s) {
    if (PP.interactive.kb.is_key_just_down(s, TASTO_INVENTARIO)) {
        PP.scenes.stop_overlay();
    }
}


function destroy(s) {
}


PP.scenes.add("inventario", preload, create, update, destroy);