import { morte, crea_morte, muovi_morte, animazione, anima_morte, frena, carica_morte, ss_morte } from "../morte.js";
import { Y_TERRENO, terreno, cassa, crea_terreno, crea_collisione_terreno, crea_camera, crea_cantiere, muro_sx, muro_dx, 
    crea_piattaforma, crea_muletto, crea_mulettoalto, crea_piano, crea_cassa, crea_cassafissa, crea_piattaformamobile, muovi_piattaforma,
    crea_piattaformamobilex, muovi_piattaformax, carica_livellofogne, ferma_cassa, crea_pedana,
    crea_piattaformacadente, caduta, muovi_piattaformacadente, mulettoalto, crea_piuma,
    crea_luce, aggiorna_luce, crea_acqua, crea_item, crea_goccia, muovi_goccia, png_fogne,
    crea_sfondofogne, crea_partebassa2, crea_partebassa1, crea_blocco, crea_bloccoy, crea_cassadoppia,
    controlla_png_fogne} from "../livello.js";
import { nuovo_livello, aggiorna_partita, crea_hud, carica_hud } from "../partita.js";


const X_CASSA = [2140, 4600];
const Y_CASSA = [810, 55];

const X_PIUMA = [2000, 4950, 2500, 1520, 2800];
const Y_PIUMA = [100, -200, 450, 335, -350];

const X_ITEM = [4850];
const Y_ITEM = [525];

const X_ACQUA = [1350, 1700, 3100];
const Y_ACQUA = [252, 252, 252];

const X_ACQUA2 = [1525];
const Y_ACQUA2 = [252];

const X_GOCCIA = [1348, 1698, 3098];
const Y_GOCCIA = [260, 260, 260];
const X_GOCCIA2 = [1523];
const Y_GOCCIA2 = [260];

const X_CASSAFISSA = [4960];
const Y_CASSAFISSA = [-20];

const X_PIANO = [4750, 1700, 2800];
const Y_PIANO = [120, 200, 200];

const X_BLOCCO = [2000, 2200, 2400, 2600, 2800, 3000, 3200, 3250, 3000, 3200, 3250, 2800, 2600];
const Y_BLOCCO = [20, 20, 20, 20, 20, 20, 20, 20, -201, -201, -201, -201, -201];

const X_BLOCCOY = [3355, 2630, 2630];
const Y_BLOCCOY = [-100, -250, -450];

const X_TERRENO = [1000, 2050, 2550, 3210, 3535, 4135, 4900];
const Y_TERRENI = [900, 1100, 1150, 900, 1075, 1125, 875];
const L_TERRENO = [2000, 100, 900, 550, 100, 1110, 420];
const SCALA_X_TERRENO = [4, 4, 4, 4, 4, 4, 4, 4];
const SCALA_Y_TERRENO = [3, 3, 3, 3, 3, 3, 3, 3];

const X_PIATTAFORMAMOBILE = [3800, 3850];
const Y_PIATTAFORMAMOBILE = [340, -120];

const X_PEDANA = [4875, 2890];
const Y_PEDANA = [80, 835];

const FPS_FISICA = 300;

function preload(s) {
    carica_livellofogne(s);
    carica_morte(s);
    carica_hud(s);
}

 function create(s) {
    crea_sfondofogne(s);
    crea_partebassa1(s);
    crea_partebassa2(s);
    crea_acqua(s, X_ACQUA, Y_ACQUA);
    /*
    crea_acqua2(s, X_ACQUA2, Y_ACQUA2);
    */
    png_fogne(s, 800, 533);
    crea_terreno(s, X_TERRENO, Y_TERRENI, L_TERRENO, SCALA_X_TERRENO, SCALA_Y_TERRENO);
    crea_morte(s, ss_morte, terreno, Y_TERRENO);
    crea_goccia(s, X_GOCCIA, Y_GOCCIA);
    /*
    crea_goccia2(s, X_GOCCIA2, Y_GOCCIA2);
    */
    crea_collisione_terreno(s);
    crea_camera(s);
    crea_cassa(s, X_CASSA, Y_CASSA);
    crea_cassadoppia(s);
    crea_piattaformamobile (s, X_PIATTAFORMAMOBILE, Y_PIATTAFORMAMOBILE);
    PP.game.set_physics_fps(s, FPS_FISICA);
    crea_piano(s, X_PIANO, Y_PIANO);
    crea_pedana(s, X_PEDANA, Y_PEDANA);
    crea_cassafissa(s, X_CASSAFISSA, Y_CASSAFISSA);
    crea_luce(s);
    crea_piuma(s, X_PIUMA, Y_PIUMA);
    crea_item(s, X_ITEM, Y_ITEM);
    crea_hud(s);
    crea_blocco(s, X_BLOCCO, Y_BLOCCO);
    crea_bloccoy(s, X_BLOCCOY, Y_BLOCCOY);
    
}

function update(s) {
    muovi_morte(s);
    controlla_png_fogne(s);
    ferma_cassa ();
    muovi_piattaforma(s);
    anima_morte();
    aggiorna_luce();
    muovi_goccia(s);
    /*
    muovi_goccia2(s);
    
    muovi_goccia2(s);
    avvia_acqua2(s);
    */
    aggiorna_partita(s);
}

function destroy(s) {}

PP.scenes.add ("fogne", preload, create, update, destroy);