import { nuovo_livello } from "../partita.js";

const NERO = "0x000000";
const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";

const TASTI = [
    PP.key_codes.A, PP.key_codes.B, PP.key_codes.C,
    PP.key_codes.D, PP.key_codes.E, PP.key_codes.F,
    PP.key_codes.G, PP.key_codes.H, PP.key_codes.I,
    PP.key_codes.J, PP.key_codes.K, PP.key_codes.L,
    PP.key_codes.M, PP.key_codes.N, PP.key_codes.O,
    PP.key_codes.P, PP.key_codes.Q, PP.key_codes.R,
    PP.key_codes.S, PP.key_codes.T, PP.key_codes.U,
    PP.key_codes.V, PP.key_codes.W, PP.key_codes.X,
    PP.key_codes.Y, PP.key_codes.Z
];

const LETTERE = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I",
    "J", "K", "L", "M", "N", "O", "P", "Q", "R",
    "S", "T", "U", "V", "W", "X", "Y", "Z"
];


const SCENA_FINALE_ERRATO = "finale_errato";
const SCENA_FINALE_GUIDO = "finale_guido";
const SCENA_FINALE_GAETANO = "finale_guido_gaetano";
const SCENA_FINALE_COMPLETO = "finale_completo";


let bottone_esci;
let bottone_verifica;
let testo_bottone;

let campo_soluzione;
let testo_placeholder;
let testo_soluzione;

let soluzione = "";
let campo_attivo = false;
let cursore_visibile = true;

let stato_tasti = [];
let backspace_precedente = false;
let spazio_precedente = false;

let img_briccone;


function preload(s) {
    img_briccone = PP.assets.image.load(s, "assets/images/briccone.png");
}


function create(s) {
    soluzione = "";
    campo_attivo = false;
    cursore_visibile = true;

    stato_tasti = [];
    backspace_precedente = false;
    spazio_precedente = false;

    let sfondo_briccone = PP.assets.image.add(
        s, img_briccone, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5
    );

    sfondo_briccone.geometry.scale_x = 6;
    sfondo_briccone.geometry.scale_y = 6;

    crea_campo_soluzione(s);
    crea_bottoneverifica(s);
    crea_bottoneesci(s);
}


function crea_campo_soluzione(s) {

    campo_soluzione = PP.shapes.rectangle_add(
        s, LARGHEZZA / 2, ALTEZZA - 140, 450, 60, BIANCO, 1
    );

    testo_placeholder = PP.shapes.text_styled_add(
        s, LARGHEZZA / 2 - 210, ALTEZZA - 140,
        "DIGITA LA SOLUZIONE", 18, FONT, "normal",
        "0x888888", null, 0, 0.5
    );

    testo_soluzione = PP.shapes.text_styled_add(
        s, LARGHEZZA / 2 - 210, ALTEZZA - 140,
        "", 18, FONT, "normal", NERO, null, 0, 0.5
    );

    PP.interactive.mouse.add(
        campo_soluzione, "pointerdown", attiva_campo
    );

    PP.timers.add_timer(s, 500, lampeggia_cursore, true);
}


function attiva_campo(s) {
    campo_attivo = true;
    cursore_visibile = true;

    testo_placeholder.visibility.hidden = true;
}


function lampeggia_cursore(s) {

    if (campo_attivo) {
        cursore_visibile = !cursore_visibile;
    }
}


function aggiorna_campo_soluzione(s) {

    if (campo_attivo) {

        for (let i = 0; i < TASTI.length; i++) {

            let premuto = PP.interactive.kb.is_key_down(s, TASTI[i]);

            if (premuto && !stato_tasti[i]) {
                soluzione = soluzione + LETTERE[i];
            }

            stato_tasti[i] = premuto;
        }

        let backspace = PP.interactive.kb.is_key_down(
            s, PP.key_codes.BACKSPACE
        );

        if (backspace && !backspace_precedente && soluzione.length > 0) {
            soluzione = soluzione.slice(0, -1);
        }

        backspace_precedente = backspace;

        let spazio = PP.interactive.kb.is_key_down(
            s, PP.key_codes.SPACE
        );

        if (spazio && !spazio_precedente) {
            soluzione = soluzione + " ";
        }

        spazio_precedente = spazio;

        let testo_visibile = soluzione;

        if (cursore_visibile) {
            testo_visibile = testo_visibile + "|";
        }

        PP.shapes.text_change(testo_soluzione, testo_visibile);
    }
}


// PULSANTE PER VERIFICARE LA RISPOSTA

function crea_bottoneverifica(s) {

    bottone_verifica = PP.shapes.rectangle_add(
        s, LARGHEZZA / 2, ALTEZZA - 55, 220, 50, BLU, 1
    );

    testo_bottone = PP.shapes.text_styled_add(
        s, LARGHEZZA / 2, ALTEZZA - 55,
        "VERIFICA", 18, FONT, "normal", BIANCO, null, 0.5, 0.5
    );

    PP.interactive.mouse.add(
        bottone_verifica, "pointerdown", verifica_soluzione
    );

    PP.interactive.mouse.add(
        bottone_verifica, "pointerover", evidenzia_verifica
    );

    PP.interactive.mouse.add(
        bottone_verifica, "pointerout", normale_verifica
    );

    normale_verifica(s);
}


function verifica_soluzione(s) {

    let risposta = soluzione.trim().replace(/ +/g, " ").toUpperCase();

    if (risposta === "GUIDO") {

        nuovo_livello(SCENA_FINALE_GUIDO);

    } else if (risposta === "GUIDO GAETANO") {

        nuovo_livello(SCENA_FINALE_GAETANO);

    } else if (risposta === "GUIDO GAETANO CAROTA") {

        nuovo_livello(SCENA_FINALE_COMPLETO);

    } else {

        nuovo_livello(SCENA_FINALE_ERRATO);
    }
}


function evidenzia_verifica(s) {
    bottone_verifica.visibility.alpha = 1;
}


function normale_verifica(s) {
    bottone_verifica.visibility.alpha = 0.6;
}


// PULSANTE PER USCIRE

function crea_bottoneesci(s) {

    bottone_esci = PP.shapes.rectangle_add(
        s, LARGHEZZA - 65, ALTEZZA - 55, 50, 50, BLU, 1
    );

    PP.interactive.mouse.add(bottone_esci, "pointerdown", esci);
    PP.interactive.mouse.add(bottone_esci, "pointerover", evidenzia);
    PP.interactive.mouse.add(bottone_esci, "pointerout", normale);

    normale(s);
}


function esci(s) {
    PP.scenes.start_overlay("mappa");
}


function evidenzia(s) {
    bottone_esci.visibility.alpha = 1;
}


function normale(s) {
    bottone_esci.visibility.alpha = 0.6;
}


function update(s) {
    aggiorna_campo_soluzione(s);
}


function destroy(s) {}


PP.scenes.add("briccone", preload, create, update, destroy);