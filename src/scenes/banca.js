import { carica_morte, ss_morte, crea_morte, muovi_morte, anima_morte } from "./morte.js";
import { Y_TERRENO, terreno, crea_terreno, crea_camera } from "./livello.js";
import { carica_hud, crea_hud, aggiorna_partita, nuovo_livello } from "./partita.js";


const X_TERRENO_BANCA = [1500];
const Y_TERRENI_BANCA = [Y_TERRENO];
const L_TERRENO_BANCA = [3000];


function preload(s) {
    carica_morte(s);
    carica_hud(s);
}

function create(s) {
    crea_terreno(s, X_TERRENO_BANCA, Y_TERRENI_BANCA, L_TERRENO_BANCA, 1, 1);
    crea_morte(s, ss_morte, terreno, Y_TERRENO);
    crea_camera(s);
    crea_hud(s);
}

function update(s) {
    muovi_morte(s);
    anima_morte();
    aggiorna_partita(s);
}

function destroy(s) {}

PP.scenes.add("banca", preload, create, update, destroy);