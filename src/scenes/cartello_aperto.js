let img_cartelloaperto;
let tasto_rilasciato = false;

const LARGHEZZA = 1280;
const ALTEZZA = 720;
const TASTO_INTERAZIONE = PP.key_codes.E;

function preload(s) {
    img_cartelloaperto = PP.assets.image.load(s, "assets/images/cartello_aperto.png");
}

function create(s) {
    tasto_rilasciato = false;

    PP.shapes.rectangle_add(s, LARGHEZZA / 2, ALTEZZA / 2, LARGHEZZA, ALTEZZA, "0x000000", 0.7);

    let cartello_aperto = PP.assets.image.add(s, img_cartelloaperto, 640, 360, 0.5, 0.5);

    cartello_aperto.geometry.scale_x = 0.8;
    cartello_aperto.geometry.scale_y = 0.8;
}


function update(s) {
    if (PP.interactive.kb.is_key_down(s, TASTO_INTERAZIONE) === false) {
        tasto_rilasciato = true;
    }

    if (tasto_rilasciato === true && PP.interactive.kb.is_key_just_down(s, TASTO_INTERAZIONE)) {
        PP.scenes.stop_overlay();
    }
}

function destroy(s) {}

PP.scenes.add("cartello_aperto", preload, create, update, destroy);