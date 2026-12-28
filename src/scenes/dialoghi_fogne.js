let img_dialoghi = [];
let immagine_dialogo;
let indice_dialogo = 0;

const DIALOGHI_FOGNE = [
    "assets/images/dialoghi_fogne.png",
    "assets/images/dialoghi_fogne1.png"
];

function preload(s) {
    for (let i = 0; i < DIALOGHI_FOGNE.length; i++) {
        img_dialoghi[i] = PP.assets.image.load(s, DIALOGHI_FOGNE[i]);
    }
}

function create(s) {
    indice_dialogo = 0;
    mostra_dialogo(s);
}

function mostra_dialogo(s) {
    immagine_dialogo = PP.assets.image.add(
        s,
        img_dialoghi[indice_dialogo],
        LARGHEZZA / 2,
        ALTEZZA / 2,
        0.5,
        0.5
    );

    PP.interactive.mouse.add(immagine_dialogo, "pointerdown", () => {
        prossimo_dialogo(s);
    });
}

function prossimo_dialogo(s) {
    indice_dialogo++;

    if (indice_dialogo >= DIALOGHI_FOGNE.length) {
        PP.scenes.stop_overlay();
        return;
    }

    mostra_dialogo(s);
}

function update(s) {}
function destroy(s) {}

PP.scenes.add("dialoghi_fogne", preload, create, update, destroy);