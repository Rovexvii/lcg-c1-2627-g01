const NERO = "0x000000";
const GRIGIO = "0x777777";

const LARGHEZZA = 1280;
const ALTEZZA = 720;

const L_INVENTARIO = 620;
const A_INVENTARIO = 500;

const L_TESTO = 500;
const A_TESTO = 100;

const TASTO_INVENTARIO = PP.key_codes.I;


function preload(s) {
}


function create(s) {
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, LARGHEZZA, ALTEZZA, NERO, 0.7);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, L_INVENTARIO, A_INVENTARIO, NERO,1);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 3, L_TESTO, A_TESTO, GRIGIO, 1);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, L_TESTO, A_TESTO, GRIGIO, 1);
    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA * 2 / 3, L_TESTO, A_TESTO, GRIGIO, 1);
}


function update(s) {
    if (PP.interactive.kb.is_key_just_down(s, TASTO_INVENTARIO)) {
        PP.scenes.stop_overlay();
    }
}


function destroy(s) {
}


PP.scenes.add("inventario", preload, create, update, destroy);