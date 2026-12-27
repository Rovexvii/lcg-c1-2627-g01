import { carica_morte, crea_morte, morte } from "../morte.js";
import { Y_TERRENO, crea_layer } from "../livello.js";
import { nuovo_livello } from "../partita.js";

const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";
const NERO = "0x000000";

const L_BOTTONE = 230;
const A_BOTTONE = 65;
const X_BOTTONI = 310;
const Y_GIOCA = 445;
const Y_STORIA = 520;
const Y_CREDITI = 595;

let bottone;
let bottone_storia;
let bottone_crediti;
let sfondo_bottone;
let sfondo_bottonestoria;
let sfondo_bottonecrediti;

let img_sfondocopertina;
let img_sfondobottonestoria
let img_sfondobottonecrediti
let img_sfondobottonegioca;

function preload(s) {
    img_sfondocopertina = PP.assets.image.load(s, "assets/images/sfondo_copertina.PNG");
    img_sfondobottonestoria = PP.assets.image.load(s, "assets/images/bottone_storia.png");
    img_sfondobottonecrediti = PP.assets.image.load(s, "assets/images/bottone_crediti.png");
    img_sfondobottonegioca = PP.assets.image.load(s, "assets/images/bottone_gioca.png");
}

function create(s) {
    crea_sfondocopertina(s);
    /*mostra_titolo(s);*/
    crea_bottone(s);
     crea_bottonestoria(s);
     crea_bottonecrediti(s);
}

function crea_sfondocopertina(s) {
  let sfondo_copertina = PP.assets.image.add(s, img_sfondocopertina, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);
}

/*function mostra_titolo(s) {
    PP.shapes.text_styled_add(s, LARGHEZZA - 1020, ALTEZZA / 5, "DEADtective", 64, FONT, 
    "normal", BIANCO, null, 0.5, 0.5);
}*/

function crea_bottone(s) {
    sfondo_bottone = PP.assets.image.add(
        s, img_sfondobottonegioca, X_BOTTONI, Y_GIOCA, 0.5, 0.5
    );

    /*bottone = PP.shapes.text_styled_add(s,
        X_BOTTONI, Y_GIOCA, " GIOCA ",
        32, FONT, "normal", BIANCO, null, 0.5, 0.5);*/

    PP.interactive.mouse.add(sfondo_bottone, "pointerdown", gioca);
    PP.interactive.mouse.add(sfondo_bottone, "pointerover", evidenzia);
    PP.interactive.mouse.add(sfondo_bottone, "pointerout", normale);

    normale(s);
}

function crea_bottonestoria(s) {
    sfondo_bottonestoria = PP.assets.image.add(
        s, img_sfondobottonestoria, X_BOTTONI, Y_STORIA, 0.5, 0.5
    );

    /*bottone_storia = PP.shapes.text_styled_add(s,
        X_BOTTONI, Y_STORIA, " STORIA ",
        32, FONT, "normal", BIANCO, null, 0.5, 0.5);*/

    PP.interactive.mouse.add(sfondo_bottonestoria, "pointerdown", storia);
    PP.interactive.mouse.add(sfondo_bottonestoria, "pointerover", evidenzia_storia);
    PP.interactive.mouse.add(sfondo_bottonestoria, "pointerout", normale_storia);

    normale_storia(s);
}

function crea_bottonecrediti(s) {
    sfondo_bottonecrediti = PP.assets.image.add(
        s, img_sfondobottonecrediti, X_BOTTONI, Y_CREDITI, 0.5, 0.5
    );

    /*bottone_crediti = PP.shapes.text_styled_add(s,
        X_BOTTONI, Y_CREDITI, " CREDITI ",
        32, FONT, "normal", BIANCO, null, 0.5, 0.5);*/

    PP.interactive.mouse.add(sfondo_bottonecrediti, "pointerdown", crediti);
    PP.interactive.mouse.add(sfondo_bottonecrediti, "pointerover", evidenzia_crediti);
    PP.interactive.mouse.add(sfondo_bottonecrediti, "pointerout", normale_crediti);

    normale_crediti(s);
}



function gioca(s) {
  nuovo_livello("mappa");
}

function storia(s) {
  nuovo_livello("storia");
}

function crediti(s) {
  nuovo_livello("crediti");
}

function evidenzia(s) {
    sfondo_bottone.visibility.alpha = 1;
}

function normale(s) {
    sfondo_bottone.visibility.alpha = 0.8;
}

function evidenzia_storia(s) {
    sfondo_bottonestoria.visibility.alpha = 1;
}

function normale_storia(s) {
    sfondo_bottonestoria.visibility.alpha = 0.8;
}

function evidenzia_crediti(s) {
    sfondo_bottonecrediti.visibility.alpha = 1;
}

function normale_crediti(s) {
    sfondo_bottonecrediti.visibility.alpha = 0.8;
}

function update(s) {}

function destroy(s) {}

PP.scenes.add("menu", preload, create, update, destroy);