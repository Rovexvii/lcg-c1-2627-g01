import { morte, crea_morte, muovi_morte, animazione, anima_morte, frena, carica_morte, ss_morte } from "../morte.js";
import { Y_TERRENO, terreno, cassa, crea_terreno, crea_collisione_terreno, crea_camera, crea_cantiere, muro_sx, muro_dx, 
    crea_piattaforma, crea_muletto, crea_mulettoalto, crea_piano, crea_cassa, crea_cassafissa, crea_piattaformamobile, muovi_piattaforma,
    crea_piattaformamobilex, muovi_piattaformax, carica_livellocantiere, crea_item, A_CANTIERE, L_CANTIERE,
    crea_piattaformacadente, caduta, muovi_piattaformacadente, mulettoalto, crea_piuma, crea_gru, png_cantiere, 
    crea_terreno_cantiere, A_TERRENO, crea_sfondocantiere, crea_cartello, crea_palazzi, controlla_png_cantiere, controlla_cartello} from "../livello.js";
import { nuovo_livello, aggiorna_partita, crea_hud, carica_hud } from "../partita.js";

const X_PIATTAFORMA = [1700, 1200, L_CANTIERE * 0.6, (L_CANTIERE * 0.6) + 170];
const Y_PIATTAFORMA = [280, 120, -475, -1275];

const X_PIANO = [];
const Y_PIANO = [];

const X_GRU = [250];
const Y_GRU = [-1300];

const X_CASSA = [2230];
const Y_CASSA = [-265];

const X_MUROSX = [L_CANTIERE * 0.6, L_CANTIERE * 0.6, L_CANTIERE * 0.6, L_CANTIERE * 0.6, L_CANTIERE * 0.6];
const Y_MUROSX = [150, -250, -950, -1350, -1750];

const X_MURODX = [L_CANTIERE * 1.6, L_CANTIERE * 1.6, L_CANTIERE * 1.6, L_CANTIERE * 1.6, L_CANTIERE * 1.6];
const Y_MURODX = [392, -8, -408, -808, -1208];

const X_TERRENO = [1000];
const Y_TERRENI = [892];
const L_TERRENO = [4000];

const X_CASSAFISSA = [3130];
const Y_CASSAFISSA = [-345];

const X_PIUMA = [100, 2225, 2000, 1100, 1200];
const Y_PIUMA = [-1200, 180, -650, -1030, -150];

const X_ITEM = [(L_CANTIERE * 0.6) + 170];
const Y_ITEM = [-1350];

const X_PIATTAFORMAMOBILE = [2200, 500, 100, 1250];
const Y_PIATTAFORMAMOBILE = [-280, -600, -800, -665];

const X_PIATTAFORMAMOBILEX = [1725, 1750];
const Y_PIATTAFORMAMOBILEX = [-50, -500];

const X_PIATTAFORMACADENTE = [1600, 2050, 1600];
const Y_PIATTAFORMACADENTE = [-900, -1050, -1200];

const FPS_FISICA = 300;

function preload(s) {
    carica_livellocantiere(s);
    carica_morte(s);
    carica_hud(s);
}

 function create(s) {
    crea_palazzi(s);
    crea_sfondocantiere(s);
    crea_terreno_cantiere(s, X_TERRENO[0] - L_TERRENO[0] / 2, Y_TERRENI[0] - A_TERRENO / 2, L_TERRENO[0], A_TERRENO);
    png_cantiere(s, 700, Y_TERRENO - 69);
    crea_morte(s, ss_morte, terreno, Y_TERRENO);
    crea_cartello(s);
    crea_collisione_terreno(s);
    crea_camera(s);
    muro_sx(s, X_MUROSX, Y_MUROSX);
    muro_dx(s, X_MURODX, Y_MURODX);
    crea_piattaforma(s, X_PIATTAFORMA, Y_PIATTAFORMA);
    crea_muletto(s);
    crea_mulettoalto(s);
    crea_piattaformamobile (s, X_PIATTAFORMAMOBILE, Y_PIATTAFORMAMOBILE);
    s.children.moveAbove(morte.ph_obj, mulettoalto.ph_obj);
    crea_piano(s, X_PIANO, Y_PIANO);
    /* crea_cassa(s, X_CASSA, Y_CASSA);
    crea_cassafissa(s, X_CASSAFISSA, Y_CASSAFISSA); */
    PP.game.set_physics_fps(s, FPS_FISICA);
    crea_gru(s, X_GRU, Y_GRU);
    crea_piattaformamobilex(s, X_PIATTAFORMAMOBILEX, Y_PIATTAFORMAMOBILEX);
    crea_piattaformacadente(s, X_PIATTAFORMACADENTE, Y_PIATTAFORMACADENTE);
    crea_piuma(s, X_PIUMA, Y_PIUMA);
    crea_item(s, X_ITEM, Y_ITEM);
    crea_hud(s);    
}

function update(s) {
    muovi_morte(s);
    controlla_png_cantiere(s);
    controlla_cartello(s);
    muovi_piattaforma(s);
    muovi_piattaformax(s);
    anima_morte();
    muovi_piattaformacadente(s);
    aggiorna_partita(s);
}


function destroy(s) {}

PP.scenes.add ("cantiere", preload, create, update, destroy);