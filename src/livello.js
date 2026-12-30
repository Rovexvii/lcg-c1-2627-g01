import { morte, respawn } from "./morte.js";
import { nuovo_livello, aggiorna_partita, piume_raccolte, item_raccolti } from "./partita.js";

export const Y_TERRENO = 592;
const TERRA = "0xB96E54";
const ROSSO = "0xFF0000";
const GIALLO = "0xFFFF00";
const BLU = "0x0000FF";

const VEL_PIATTAFORMA = [120, 120, 80, 115];
const VEL_PIATTAFORMAX = [150, 120];
const ESCURSIONE = 130;
const ESCURSIONEX = 200;

const L_MORTE = 80;
const A_MORTE = 137;


const L_PIUMA = 30;

const L_ITEM = 50;
const A_ITEM = 40;

const L_PEDANA = 90;
const A_PEDANA = 30;

const L_LIVELLO = 5000;

const A_LIVELLO = 500;

const ALTEZZA = 720;
const LARGHEZZA = 1280;
export const L_CANTIERE = 1500;
export const A_CANTIERE = 2250;

const A_MURO = 400;
const L_MURO = 60;

const A_MULETTO = 180;
const L_MULETTO = 300;
const MULETTO_SOPRA = 119;

const A_PIATTAFORMA = 50;
const L_PIATTAFORMA = 280;

const A_PIANO = 50;
const L_PIANO = 1200;

const A_CASSA = 80;
const L_CASSA = 80;

const A_ACQUA = 76;
const L_ACQUA = 63;
const A_ACQUA2 = 76;
const L_ACQUA2 = 63;

const A_GOCCIA = 14;
const VEL_GOCCIA = 90;
const DISTANZA_GOCCIA = 370;

const RITARDO_GOCCIA = 1250;
const RITARDO_GOCCIA2 = 2250;
const CICLO_ACQUA = 2000;
const RITARDO_ACQUA2 = 1000;

const A_CASSAFISSA = 240;
const L_CASSAFISSA = 80;

export const A_TERRENO = 600;

const SPAZIO_SOTTO = 500;

const ANTICIPO_CAMERA = 100;

const TEMPO_CADUTA = 850;
const TEMPO_RICOMPARSA = 2000;
const TOLLERANZA_CONTATTO = 15;
const Y_FINE_CADUTA = 1100;
const VEL_CADUTA = 1000;

const L_LEVA = 40;
const A_LEVA = 60;

const L_PORTA = 50;
const A_PORTA = 250;

const DISTANZA_LEVA = 100;


export let terreno;
export let cassa;
export let cantiere;
export let murosx;
export let murodx;
export let piattaforma;
export let muletto;
export let gru;
export let piano;
export let cassafissa;
export let piattaformamobile;
export let y_partenza;
export let x_partenza;
export let piattaformamobilex;
export let mulettoalto;
export let piattaformacadente;
export let piuma;
export let pedana;
export let luce;
export let fogne;
export let tempo_inizio_acqua;
export let blocco;
export let bloccoy;

export let png_c;
export let png_f;
export let png_b;

export let goccia;
export let posizione_goccia;
let goccia_attiva;
export let tempo_goccia;
/*
export let tempo_goccia2;
export let goccia2;
export let posizione_goccia2;
let goccia2_attiva;
*/
export let acqua;
export let acqua2;
export let acqua2_avviata = false;
export let item;

let stato_piattaforma;
let tempo_piattaforma;
let posizione_inizialey;

export let leva1;
export let leva2;

let porta;
let blocco_porta;

let leva1_attivata = false;
let leva2_attivata = false;

let porta_aperta = false;

let cartello;

export let img_cassa;
export let img_piattaforma;
export let img_cassafissa;
export let img_ruspa;
export let img_ruspaalto;
export let img_pedanamobile;
export let img_piattaformacadente;
export let img_cantiere;
export let img_luce;
export let img_fogne;
export let img_goccia;
export let img_piuma;
export let img_gru;
export let img_acqua;
export let ss_morte;
export let ss_acqua;
export let ss_acqua2;
export let ss_leva;
export let img_png_cantiere;
export let img_png_fogne;
export let img_png_banca;
export let img_tubo;
export let img_terreno = [];
export let immagini_terreno;
export let img_terreno_cantiere;
export let img_murodx1;
export let img_murosx1;
export let img_sfondocantiere;
export let img_palazzi;
export let img_cartello;
export let img_sfondofogne;
export let img_partebassa;
export let img_cassadoppia;
export let img_sfondobanca;
export let img_vetro;
export let img_iconaitem;
export let img_pedana;
export let img_portabanca


export function crea_layer(s, img) {
    let layer = PP.assets.tilesprite.add(s, img, 0,0, LARGHEZZA, ALTEZZA, 0, 0);
    layer.tile_geometry.scroll_factor_x = 0;
    layer.tile_geometry.scroll_factor_y = 0;
    return layer;
}

function crea_identificatore(x, y) {
    return x + "_" + y;
}


export function crea_piuma(s, x_piuma, y_piuma) {
    piuma = [];
    for (let i = 0; i < x_piuma.length; i++) {
        let id = crea_identificatore(x_piuma[i], y_piuma[i]);
        if (piume_raccolte.indexOf(id) === -1) {
            let u = PP.assets.image.add(s, img_piuma, x_piuma[i], y_piuma[i], 0.5, 0.5);
            piuma.push(u);

            u.geometry.scale_x = 1.5;
            u.geometry.scale_y = 1.5;

            PP.physics.add(s, u, PP.physics.type.STATIC);
            PP.physics.add_overlap_f(s, morte, u, raccogli_piuma);
        }
    }
}

function raccogli_piuma(s, morte, piuma) {
    let id = crea_identificatore(piuma.geometry.x, piuma.geometry.y);
    if (piume_raccolte.indexOf(id) === -1) {
        piume_raccolte.push(id);
        PP.assets.destroy(piuma);
    }
}

export function crea_blocco(s, x_blocco, y_blocco) {
    blocco = [];

    for (let i = 0; i < x_blocco.length; i++) {
        let bl = PP.shapes.rectangle_add(s, x_blocco[i], y_blocco[i], 200, 1, ROSSO, 0);
        blocco.push(bl);
    }

    for (let i = 0; i < blocco.length; i++) {
        PP.physics.add(s, blocco[i], PP.physics.type.STATIC);
        PP.physics.add_collider(s, morte, blocco[i]);
    }
}

export function crea_bloccoy(s, x_bloccoy, y_bloccoy) {
    bloccoy = [];

    for (let i = 0; i < x_bloccoy.length; i++) {
        let bly = PP.shapes.rectangle_add(s, x_bloccoy[i], y_bloccoy[i], 1, 200, ROSSO, 0);
        bloccoy.push(bly);
    }

    for (let i = 0; i < bloccoy.length; i++) {
        PP.physics.add(s, bloccoy[i], PP.physics.type.STATIC);
        PP.physics.add_collider(s, morte, bloccoy[i]);
    }
}


export function crea_item(s, x_item, y_item) {
    item = [];

    for (let i = 0; i < x_item.length; i++) {
        let id = crea_identificatore(x_item[i], y_item[i]);
        if (item_raccolti.indexOf(id) === -1) {
            let e = PP.assets.image.add(s, img_iconaitem, x_item[i], y_item[i], 0.5, 0.5);
            item.push(e);
            PP.physics.add(s, e, PP.physics.type.STATIC);
            PP.physics.add_overlap_f(s, morte, e, raccogli_item);
        }
    }
}

function raccogli_item(s, morte, item) {
    let id = crea_identificatore(item.geometry.x, item.geometry.y);
    if (item_raccolti.indexOf(id) === -1) {
        item_raccolti.push(id);
        item.visibility.alpha = 0;
        nuovo_livello("indizio");
    }
}

export function crea_sfondocantiere(s) {
    let sfondo_cantiere = PP.assets.image.add(s, img_sfondocantiere, 1650, -750, 0.5, 0.5);

    sfondo_cantiere.geometry.scale_x = 3.7;
    sfondo_cantiere.geometry.scale_y = 3.7;
}

export function crea_sfondobanca(s) {
    let sfondo_banca = PP.assets.image.add(s, img_sfondobanca, 2500, 500, 0.5, 0.5);

    sfondo_banca.geometry.scale_x = 2.1;
    sfondo_banca.geometry.scale_y = 2.1;
}

export function crea_vetro(s) {
    let vetro = PP.assets.image.add(s, img_vetro, 2500, 500, 0.5, 0.5);

    vetro.geometry.scale_x = 2.1;
    vetro.geometry.scale_y = 2.1;

    vetro.visibility.alpha = 0.5;
}

export function crea_sfondofogne(s){
    let sfondo_fogne = PP.assets.image.add(s, img_sfondofogne, 2800, -225, 0.5, 0.5);

    sfondo_fogne.geometry.scale_x = 3.7;
    sfondo_fogne.geometry.scale_y = 3.7;
}

export function crea_partebassa1(s) {
    let partebassa = PP.assets.image.add(s, img_partebassa, 4087, 675, 0.5, 0.5);

    partebassa.geometry.scale_x = 4.5;
    partebassa.geometry.scale_y = 4.4;
}

export function crea_partebassa2(s) {
    let partebassa = PP.assets.image.add(s, img_partebassa, 2465, 700, 0.5, 0.5);

    partebassa.geometry.scale_x = 3.5;
    partebassa.geometry.scale_y = 3.5;
}


export function crea_palazzi(s) {
    let palazzi= PP.assets.image.add(s, img_palazzi, 1500, -850, 0.5, 0.5);

    palazzi.geometry.scale_x = 3;
    palazzi.geometry.scale_y = 3;
}


export function crea_cartello(s) {
    cartello = PP.assets.image.add(s, img_cartello, 1700, 450, 0.5, 0.5);
    
    cartello.geometry.scale_x = 2.5;
    cartello.geometry.scale_y = 2.5;
}


export function crea_terreno(s, x_terreno, y_terreni, l_terreno, scala_x, scala_y) {
    terreno = [];
    immagini_terreno = [];

    for (let i = 0; i < x_terreno.length; i++) {

        let t = PP.shapes.rectangle_add(s, x_terreno[i], y_terreni[i], l_terreno[i], A_TERRENO, TERRA, 1);
        PP.physics.add(s, t, PP.physics.type.STATIC);
        terreno.push(t);

        // Seleziona un'immagine dall'array
        let immagine_terreno = img_terreno[i % img_terreno.length];

        // Controllo temporaneo per capire se l'immagine è caricata
        console.log("Immagine terreno:", i, immagine_terreno);

        let immagine = PP.assets.image.add(s, immagine_terreno, x_terreno[i], y_terreni[i], 0.5, 0.5);

        immagine.geometry.scale_x = scala_x[i] ?? 1;
        immagine.geometry.scale_y = scala_y[i] ?? 1;

        immagini_terreno.push(immagine);
    }
}


export function crea_terreno_cantiere(s, x, y, larghezza, altezza) {

    let terreno_cantiere = PP.assets.tilesprite.add(
        s, img_terreno_cantiere, x, y, larghezza, altezza, 0, 0
    );

    terreno_cantiere.geometry.scale_x = 3;
    terreno_cantiere.geometry.scale_y = 3;

    let t = PP.shapes.rectangle_add(
        s, x + larghezza / 2, (y + altezza / 2), larghezza, altezza,
        ROSSO,
        0
    );

    PP.physics.add(s, t, PP.physics.type.STATIC);

    terreno = [t];

    return terreno_cantiere;
}


export function crea_collisione_terreno(s) {
    for (let i = 0; i < terreno.length; i++) {
        PP.physics.add_collider(s, morte, terreno[i]);
    }
}

export function crea_gru(s, x_gru, y_gru) {
    gru = PP.assets.image.add(s, img_gru, x_gru[0], y_gru[0], 0.5, 0.5);

    gru.geometry.scale_x = 2.5;
    gru.geometry.scale_y = 2.5;

    PP.physics.add(s, gru, PP.physics.type.STATIC);
}

export function crea_muletto(s) {
    muletto = PP.assets.image.add(s, img_ruspa, 2218, (Y_TERRENO - A_MULETTO / 2), 0.5, 0.5);
    PP.physics.add(s, muletto, PP.physics.type.STATIC);
    PP.physics.add_collider(s, morte, muletto);
}

export function crea_mulettoalto(s) {
    mulettoalto = PP.assets.image.add(s, img_ruspaalto, 2220, (Y_TERRENO - A_MULETTO / 2 - MULETTO_SOPRA), 0.5, 0.5);
    PP.physics.add(s, mulettoalto, PP.physics.type.STATIC);
    PP.physics.add_collider(s, murodx[0], mulettoalto);
}

export function crea_cantiere(s) {
    cantiere = PP.assets.image.add(s, img_cantiere, L_CANTIERE, A_CANTIERE, 0.5, 0.5);
}


export function muro_sx(s, x_murosx, y_murosx) {
    murosx = [];
    for (let i = 0; i < x_murosx.length; i++) {
        let r = PP. assets.image.add(s, img_murosx1, x_murosx[i], y_murosx[i], 0.5, 0.5);

        r.geometry.scale_x = 1.5;
        r.geometry.scale_y = 1.5;

        murosx.push(r);
    }
    for (let i = 0; i < murosx.length; i++) {
        PP.physics.add(s, murosx[i], PP.physics.type.STATIC);
        PP.physics.add_collider(s, morte, murosx[i]);
    }
}

export function muro_dx(s, x_murodx, y_murodx) {
    murodx = [];
    for (let i = 0; i < x_murodx.length; i++) {
        let f = PP. assets.image.add(s, img_murodx1, x_murodx[i], y_murodx[i], 0.5, 0.5);

        f.geometry.scale_x = 1.5;
        f.geometry.scale_y = 1.5;

        murodx.push(f);
    }
    for (let i = 0; i < murodx.length; i++) {
        PP.physics.add(s, murodx[i], PP.physics.type.STATIC);
        PP.physics.add_collider(s, morte, murodx[i]);
    }
}


export function crea_piattaforma(s, x_piattaforma, y_piattaforma) {
    piattaforma = [];
    for (let i = 0; i < x_piattaforma.length; i++) {
        let p = PP.assets.image.add(s, img_piattaforma, x_piattaforma[i], y_piattaforma[i], 0.5, 0.5);
        piattaforma.push(p);
    }
    for (let i = 0; i < piattaforma.length; i++) {
        PP.physics.add(s, piattaforma[i], PP.physics.type.STATIC);
        PP.physics.add_collider(s, morte, piattaforma[i]);
    }
}

export function crea_piattaformamobile (s, x_piattaformamobile, y_piattaformamobile) {
      piattaformamobile = [];
  y_partenza = y_piattaformamobile;
  for (let i = 0; i < y_piattaformamobile.length; i++) {
    let b = PP.assets.image.add (s, img_pedanamobile,
      x_piattaformamobile[i], y_piattaformamobile[i], 0.5, 0.5);
    PP.physics.add(s, b, PP.physics.type.DYNAMIC);
    PP.physics.set_allow_gravity(b, false);
    PP.physics.set_immovable(b, true);
    PP.physics.set_velocity_y(b, VEL_PIATTAFORMA[i]);
    PP.physics.add_collider(s, morte, b);
    piattaformamobile.push(b);
  }
}

 export function crea_piattaformamobilex (s, x_piattaformamobilex, y_piattaformamobilex) {
    piattaformamobilex=[];
  
    x_partenza = x_piattaformamobilex;
  for (let i = 0; i < x_piattaformamobilex.length; i++) {
    let m = PP.assets.image.add (s, img_pedanamobile, 
      x_piattaformamobilex[i], y_piattaformamobilex[i], 0.5, 0.5);
    PP.physics.add(s, m, PP.physics.type.DYNAMIC);
    PP.physics.set_allow_gravity(m, false);
    PP.physics.set_immovable(m, true);
    PP.physics.set_velocity_x(m, VEL_PIATTAFORMAX[i]);
    PP.physics.add_collider(s, morte, m);
    piattaformamobilex.push(m);
  }
 }

 export function muovi_piattaformax() {
      for (let i = 0; i < piattaformamobilex.length; i++) {
    let m = piattaformamobilex[i];
    if (m.geometry.x > x_partenza[i] + ESCURSIONEX) {
      PP.physics.set_velocity_x(m, -VEL_PIATTAFORMAX[i]);
    }
    if (m.geometry.x < x_partenza[i] - ESCURSIONEX) {
      PP.physics.set_velocity_x(m, VEL_PIATTAFORMAX[i]);
    }
  }
}

export function muovi_piattaforma() {
      for (let i = 0; i < piattaformamobile.length; i++) {
    let b = piattaformamobile[i];
    if (b.geometry.y > y_partenza[i] + ESCURSIONE) {
      PP.physics.set_velocity_y(b, -VEL_PIATTAFORMA[i]);
    }
    if (b.geometry.y < y_partenza[i] - ESCURSIONE) {
      PP.physics.set_velocity_y(b, VEL_PIATTAFORMA[i]);
    }
  }
}

export function crea_piattaformacadente(s, x_piattaformacadente, y_piattaformacadente) {
    piattaformacadente = [];
    stato_piattaforma = [];
    tempo_piattaforma = [];
    posizione_inizialey = [];

        for (let i = 0; i < x_piattaformacadente.length; i++) {

    let d = PP.assets.image.add(s, img_piattaformacadente, x_piattaformacadente[i], y_piattaformacadente[i], 0.5, 0.5);

    PP.physics.add(s, d, PP.physics.type.DYNAMIC);
    PP.physics.set_allow_gravity(d, false);
    PP.physics.set_immovable(d, true);

        piattaformacadente.push(d);
        stato_piattaforma.push(0);
        tempo_piattaforma.push(0);
        posizione_inizialey.push(y_piattaformacadente[i]);

    PP.physics.add_collider_f(s, morte, d, caduta);
    }
}

export function caduta(s, morte, piattaforma) {

    for (let i = 0; i < piattaformacadente.length; i++) {

    if (piattaforma === piattaformacadente[i] && stato_piattaforma[i] === 0) {
        let morte_sotto = morte.geometry.y + A_MORTE / 2;
        let piattaforma_sopra = piattaforma.geometry.y - A_PIATTAFORMA / 2;

        if (morte_sotto >= piattaforma_sopra - TOLLERANZA_CONTATTO && morte_sotto <= piattaforma_sopra + TOLLERANZA_CONTATTO && PP.physics.get_velocity_y(morte) >= 0) {
                stato_piattaforma[i] = 1;
                tempo_piattaforma[i] = PP.timers.get_time(s);
            }
        }
    }
}

export function muovi_piattaformacadente(s) {
    let tempo_attuale = PP.timers.get_time(s);
    for (let i = 0; i < piattaformacadente.length; i++) {
        let d = piattaformacadente[i];
        if (stato_piattaforma[i] === 1 && tempo_attuale - tempo_piattaforma[i] >= TEMPO_CADUTA) {

            PP.physics.set_immovable(d, false);
            PP.physics.set_velocity_y(d, VEL_CADUTA);

            stato_piattaforma[i] = 2;
        }
        if (stato_piattaforma[i] === 2 && d.geometry.y >= Y_FINE_CADUTA) {

            d.geometry.y = Y_FINE_CADUTA;
            PP.physics.set_velocity_y(d, 0);
            PP.physics.set_immovable(d, true);

            d.visibility.alpha = 0;

            tempo_piattaforma[i] = tempo_attuale;
            stato_piattaforma[i] = 3;
        }
        if (stato_piattaforma[i] === 3 && tempo_attuale - tempo_piattaforma[i] >= TEMPO_RICOMPARSA) {

            d.geometry.y = posizione_inizialey[i];

            d.visibility.alpha = 1;

            PP.physics.set_velocity_y(d, 0);
            PP.physics.set_immovable(d, true);

            stato_piattaforma[i] = 0;
        }
    }
}


export function crea_piano(s, x_piano, y_piano) {
    piano = [];
    for (let i = 0; i < x_piano.length; i++) {
        let k = PP.assets.tilesprite.add(s, img_tubo, x_piano[i] - L_PIANO / 2, y_piano[i] - A_PIANO / 2, L_PIANO, A_PIANO, 0, 0);        piano.push(k);
    }
    for (let i = 0; i < piano.length; i++) {
        PP.physics.add(s, piano[i], PP.physics.type.STATIC);
        PP.physics.add_collider(s, morte, piano[i]);
        PP.physics.add_collider(s, cassa[1], piano[i])
    }
}

export function crea_pedana(s, x_pedana, y_pedana){
    pedana = []
    for (let i = 0; i < x_pedana.length; i++) {
        let e = PP.assets.image.add (s, img_pedana, x_pedana[i], y_pedana[i], 0.5, 0.5);
        pedana.push(e)

    e.geometry.scale_x = 1.2;
    e.geometry.scale_y = 2;
    }

    for (let i = 0; i < pedana.length; i++) {
        PP.physics.add (s, pedana[i], PP.physics.type.STATIC);
        PP.physics.add_collider(s, morte, pedana[i]);
        PP.physics.add_collider(s, piano[0], pedana[i]);
        PP.physics.add_collider(s, cassa[1], pedana[i]);
        PP.physics.add_collider(s, cassa[0], pedana[i]);

    }
}

export function crea_cassafissa(s, x_cassafissa, y_cassafissa) {
    cassafissa = []
    for (let i = 0; i < x_cassafissa.length; i++) {
        let f = PP.assets.image.add(s, img_cassafissa, x_cassafissa[i], y_cassafissa[i], 0.5, 0.5)
        cassafissa.push(f)
    }
    for (let i = 0; i < cassafissa.length; i++) {
        PP.physics.add(s, cassafissa[i], PP.physics.type.STATIC);
        PP.physics.add_collider(s, morte, cassafissa[0]);
        PP.physics.add_collider(s, morte, cassafissa[i]);
        PP.physics.add_collider(s, cassa[i], cassafissa[0]);
    }
}

export function crea_cassadoppia(s){
    let cassadoppia = PP.assets.image.add(s, img_cassadoppia, 1840, 101, 0.5, 0.5);

    PP.physics.add(s, cassadoppia, PP.physics.type.STATIC);
    PP.physics.add_collider(s, morte, cassadoppia);

}


export function crea_cassa(s, x_cassa, y_cassa) {
    cassa = [];
    for (let i = 0; i < x_cassa.length; i++) {
        let c = PP.assets.image.add(s, img_cassa, x_cassa[i], y_cassa[i], 0.5, 0.5);
        cassa.push(c);
    }
    for (let i = 0; i < cassa.length; i++) {
        PP.physics.add(s, cassa[i], PP.physics.type.DYNAMIC);
        PP.physics.add_collider_f(s, morte, cassa[i], spingi_cassa);

    for (let j = 0; j < terreno.length; j++) {
        PP.physics.add_collider(s, terreno[j], cassa[i]); }
    }
}

export function spingi_cassa(s, morte, cassa) {

    let velocita_x = PP.physics.get_velocity_x(morte);
    let differenza_y = Math.abs(morte.geometry.y - cassa.geometry.y);

    let contatto_laterale =
        differenza_y < (A_MORTE + A_CASSA) / 2 - 2;

    let spinge_destra =
        morte.geometry.x < cassa.geometry.x && velocita_x > 0;

    let spinge_sinistra =
        morte.geometry.x > cassa.geometry.x && velocita_x < 0;

    if (contatto_laterale && (spinge_destra || spinge_sinistra)) {
        PP.physics.set_velocity_x(cassa, velocita_x);
    }
}

export function ferma_cassa() {
    for (let i = 0; i < cassa.length; i++) {
        PP.physics.set_velocity_x(cassa[i], 0);
    }
}

export function crea_luce(s) {
    luce = PP.assets.image.add(s, img_luce, morte.geometry.x, morte.geometry.y, 0.5, 0.5);
}

export function crea_fogne (s) {
    fogne = PP.assets.image.add(s, img_fogne, 200, 500, 0.5, 0.5);
    
    img_fogne.scale.width = SCALA;
    img_fogne.scale.height = SCALA;
}

export function aggiorna_luce() {
    luce.geometry.x = morte.geometry.x;
    luce.geometry.y = morte.geometry.y;
}

export function crea_leveporta(s, x_leva1, y_leva1, x_leva2, y_leva2, x_porta, y_porta) {
    leva1_attivata = false;
    leva2_attivata = false;
    porta_aperta = false;

    leva1 = PP.assets.sprite.add(s, ss_leva, x_leva1, y_leva1, 0.5, 0.5);
    leva2 = PP.assets.sprite.add(s, ss_leva, x_leva2, y_leva2, 0.5, 0.5);

    PP.assets.sprite.animation_add(leva1, "attiva", 0, 2, 6, 0);
    PP.assets.sprite.animation_add(leva2, "attiva", 0, 2, 6, 0);

    porta = PP.assets.image.add(s, img_portabanca, x_porta, y_porta, 0.5, 0.5);

    blocco_porta = PP.shapes.rectangle_add(s, x_porta, y_porta, L_PORTA, A_PORTA, BLU, 0);

    PP.physics.add(s, blocco_porta, PP.physics.type.STATIC);
    PP.physics.add_collider(s, morte, blocco_porta);
}

export function controlla_leveporta(s) {
    let vicino_leva1 =
        Math.abs(morte.geometry.x - leva1.geometry.x) < DISTANZA_LEVA &&
        Math.abs(morte.geometry.y - leva1.geometry.y) < DISTANZA_LEVA;

    let vicino_leva2 =
        Math.abs(morte.geometry.x - leva2.geometry.x) < DISTANZA_LEVA &&
        Math.abs(morte.geometry.y - leva2.geometry.y) < DISTANZA_LEVA;

    if (PP.interactive.kb.is_key_just_down(s, TASTO_INTERAZIONE)) {
        if (vicino_leva1 && leva1_attivata === false) {
            leva1_attivata = true;
            PP.assets.sprite.animation_play(leva1, "attiva");

        } else if (vicino_leva2 && leva2_attivata === false) {
            leva2_attivata = true;
            PP.assets.sprite.animation_play(leva2, "attiva");
        }
    }

    if (leva1_attivata === true && leva2_attivata === true && porta_aperta === false) {
        porta_aperta = true;

        porta.visibility.alpha = 0;
        PP.assets.destroy(blocco_porta);
    }
}

export function crea_goccia(s, x_goccia, y_goccia) {
    goccia = [];
    posizione_goccia = [];
    tempo_goccia = [];
    goccia_attiva = [];

    for (let i = 0; i < x_goccia.length; i++) {
        let g = PP.assets.image.add(s, img_goccia, x_goccia[i], y_goccia[i], 0.5, 0.5);

        PP.physics.add(s, g, PP.physics.type.DYNAMIC);
        PP.physics.set_allow_gravity(g, false);
        PP.physics.add_overlap_f(s, morte, g, colpisci_goccia);

        g.geometry.scale_x = 1.7;
        g.geometry.scale_y = 1.7;

        goccia.push(g);
        posizione_goccia.push(y_goccia[i]);
        tempo_goccia.push(tempo_inizio_acqua + RITARDO_GOCCIA);
        goccia_attiva.push(false);

        g.visibility.alpha = 0;
    }
}

export function crea_goccia2(s, x_goccia, y_goccia) {
    goccia2 = [];
    posizione_goccia2 = [];
    tempo_goccia2 = [];
    goccia2_attiva = [];

    for (let i = 0; i < x_goccia.length; i++) {
        let h = PP.assets.image.add(s, img_goccia, x_goccia[i], y_goccia[i], 0.5, 0.5);

        PP.physics.add(s, h, PP.physics.type.DYNAMIC);
        PP.physics.set_allow_gravity(h, false);
        PP.physics.add_overlap_f(s, morte, h, colpisci_goccia);

        h.geometry.scale_x = 1.7;
        h.geometry.scale_y = 1.7;

        goccia2.push(h);
        posizione_goccia2.push(y_goccia[i]);
        tempo_goccia2.push(tempo_inizio_acqua + RITARDO_GOCCIA2);
        goccia2_attiva.push(false);

        h.visibility.alpha = 0;
    }
}

function colpisci_goccia(s, morte, g) {
    respawn(s, morte);
}

export function muovi_goccia(s) {
    let tempo_attuale = PP.timers.get_time(s);

    for (let i = 0; i < goccia.length; i++) {
        let g = goccia[i];

        if (goccia_attiva[i] === false &&
            tempo_attuale >= tempo_goccia[i]) {

            g.geometry.y = posizione_goccia[i];
            g.visibility.alpha = 1;

            goccia_attiva[i] = true;

            tempo_goccia[i] += CICLO_ACQUA;
        }

        if (goccia_attiva[i] === true) {

            g.geometry.y += VEL_GOCCIA / 60;

            if (g.geometry.y > posizione_goccia[i] + DISTANZA_GOCCIA) {
                g.visibility.alpha = 0;
                goccia_attiva[i] = false;
            }
        }
    }
}
/*
export function muovi_goccia2(s) {
    let tempo_attuale = PP.timers.get_time(s);

    for (let i = 0; i < goccia2.length; i++) {
        let h = goccia2[i];

        if (goccia2_attiva[i] === false &&
            tempo_attuale >= tempo_goccia2[i]) {

            h.geometry.y = posizione_goccia2[i];
            h.visibility.alpha = 1;
            goccia2_attiva[i] = true;

            tempo_goccia2[i] += CICLO_ACQUA;
        }

        if (goccia2_attiva[i] === true) {
            h.geometry.y += VEL_GOCCIA / 60;

            if (h.geometry.y > Y_TERRENO + 200) {
                h.visibility.alpha = 0;
                goccia2_attiva[i] = false;
            }
        }
    }
}
*/

export function crea_acqua(s, x_acqua, y_acqua) {
    acqua = [];

    for (let i = 0; i < x_acqua.length; i++) {
        let q = PP.assets.sprite.add(s, ss_acqua, x_acqua[i], y_acqua[i], 0.5, 0.5);
        acqua.push(q);

        q.geometry.scale_x = 1.5;
        q.geometry.scale_y = 1.5;

        PP.assets.sprite.animation_add(q, "movimento", 0, 7, 4, -1);
        PP.assets.sprite.animation_play(q, "movimento");
    }

    tempo_inizio_acqua = PP.timers.get_time(s);
}
/*
export function crea_acqua2(s, x_acqua, y_acqua) {
    acqua2 = []
     for (let i = 0; i < x_acqua.length; i++) {
        let t = PP.assets.sprite.add(s, ss_acqua2, x_acqua[i], y_acqua[i], 0.5, 0.5);
        acqua2.push(t);

        t.geometry.scale_x = 1.5;
        t.geometry.scale_y = 1.5;

    PP.assets.sprite.animation_add(t, "movimento", 0, 7, 4, -1);
    t.visibility.alpha = 0;
    
    }
}

export function avvia_acqua2(s) {
    let tempo_attuale = PP.timers.get_time(s);

    if (acqua2_avviata === false &&
        tempo_attuale >= tempo_inizio_acqua + RITARDO_ACQUA2) {

        for (let i = 0; i < acqua2.length; i++) {
            PP.assets.sprite.animation_play(acqua2[i], "movimento");
            acqua2[i].visibility.alpha = 1;
        }

        acqua2_avviata = true;
    }
}
*/
export function png_cantiere(s, x, y) {
     png_c = PP.assets.image.add(s, img_png_cantiere, x, y, 0.5, 0.5);
}

export function png_fogne(s, x, y) {
    png_f = PP.assets.image.add(s, img_png_fogne, x, y, 0.5, 0.5);
}

export function png_banca(s, x, y) {
    png_b = PP.assets.image.add(s, img_png_banca, x, y, 0.5, 0.5);

    png_b.geometry.scale_x = 0.4;
    png_b.geometry.scale_y = 0.4;
}


export function carica_livellocantiere(s) {
    img_piattaforma = PP.assets.image.load(s, "assets/images/Sbarra di ferro.png");
    img_cassafissa = PP.assets.image.load(s, "assets/images/cassafissa.png");
    img_ruspa = PP.assets.image.load(s, "assets/images/muletto.png");
    img_ruspaalto = PP.assets.image.load(s, "assets/images/Ruspa_alto.png");
    img_pedanamobile = PP.assets.image.load (s, "assets/images/Pedana_mobile2.png");
    img_piattaformacadente = PP.assets.image.load (s, "assets/images/ruggine.png");
    img_piuma = PP.assets.image.load(s, "assets/images/Piuma_Blu.png");
    img_gru = PP.assets.image.load(s, "assets/images/gru.png");
    img_png_cantiere = PP.assets.image.load(s, "assets/images/PNGCantiere.png");
    img_terreno_cantiere = PP.assets.image.load(s, "assets/images/terreno_cantiere.png");
    img_murodx1 = PP.assets.image.load(s, "assets/images/muro_dx1.png");
    img_murosx1 = PP.assets.image.load(s, "assets/images/muro_sx1.png");
    img_sfondocantiere = PP.assets.image.load(s, "assets/images/sfondo_cantiere.png");
    img_palazzi = PP.assets.image.load(s, "assets/images/palazzi.png");
    img_cartello = PP.assets.image.load(s, "assets/images/cartellone_cantiere.png");
    img_iconaitem = PP.assets.image.load(s, "assets/images/icona_item.png");

}

export function carica_livellofogne(s) {
    img_cassa = PP.assets.image.load(s, "assets/images/Cassa2.png");
    img_pedanamobile = PP.assets.image.load(s, "assets/images/Pedana_mobile21.png");
    img_cassafissa = PP.assets.image.load(s, "assets/images/cassafissa.png");
    img_luce = PP.assets.image.load(s, "assets/images/immagine_luce.png")
    img_goccia = PP.assets.image.load(s, "assets/images/Goccia.png");
    ss_acqua = PP.assets.sprite.load_spritesheet(s, "assets/images/Sprite_goccia.png", L_ACQUA, A_ACQUA);
    ss_acqua2 = PP.assets.sprite.load_spritesheet(s, "assets/images/Sprite_goccia.png", L_ACQUA2, A_ACQUA2);
    img_piuma = PP.assets.image.load(s, "assets/images/Piuma.png");
    img_png_fogne = PP.assets.image.load(s, "assets/images/PNGFogne.png");
    img_tubo = PP.assets.image.load(s, "assets/images/tubo.png");
    img_sfondofogne = PP.assets.image.load(s, "assets/images/sfondo_fogne.png");
    img_partebassa = PP.assets.image.load(s, "assets/images/partebassa.png");
    img_cassadoppia = PP.assets.image.load(s, "assets/images/cassadoppia.png");
    img_iconaitem = PP.assets.image.load(s, "assets/images/icona_item.png");
    img_pedana = PP.assets.image.load(s, "assets/images/pedana.png");



    img_terreno = [];

    img_terreno.push(PP.assets.image.load(s, "assets/images/fogne_terreno1.png"));
    img_terreno.push(PP.assets.image.load(s, "assets/images/fogne_terreno5.png"));
    img_terreno.push(PP.assets.image.load(s, "assets/images/fogne_terreno3.png"));
    img_terreno.push(PP.assets.image.load(s, "assets/images/fogne_terreno4.png"));
    img_terreno.push(PP.assets.image.load(s, "assets/images/fogne_terreno5.png"));
    img_terreno.push(PP.assets.image.load(s, "assets/images/fogne_terreno6.png"));
    img_terreno.push(PP.assets.image.load(s, "assets/images/fogne_terreno7.png"));

}

export function carica_livellobanca(s) {
    img_sfondobanca = PP.assets.image.load(s, "assets/images/Banca.png");
    img_piuma = PP.assets.image.load(s, "assets/images/piuma_verde.png");
    img_png_banca = PP.assets.image.load(s, "assets/images/PNGbanca.png");
    img_vetro = PP.assets.image.load(s, "assets/images/vetro.png");
    img_iconaitem = PP.assets.image.load(s, "assets/images/icona_item.png");
    img_pedanamobile = PP.assets.image.load(s, "assets/images/Pedana_mobile21.png");
    ss_leva = PP.assets.sprite.load_spritesheet(s, "assets/images/leva_spritesheet.png", 45, 60);
    img_portabanca = PP.assets.image.load(s, "assets/images/porta_banca.png");
}

export function crea_camera(s) {
    PP.physics.set_world_bounds(s, 0, Y_TERRENO - A_CANTIERE, L_LIVELLO, A_CANTIERE + A_TERRENO );
    PP.camera.set_bounds(s, 0, Y_TERRENO - A_CANTIERE, L_LIVELLO, A_CANTIERE + A_TERRENO + SPAZIO_SOTTO);
    PP.camera.start_follow(s, morte, 0, 100);
    /*
    PP.camera.set_deadzone(s, 0, 300);*/
}

export function crea_attrito (s, attrito) {
    for ( let i = 0; i < terreno.length; i++) {PP.physics.add_collider_f(s, morte, terreno [i], attrito);}
}

const TASTO_INTERAZIONE = PP.key_codes.E;

export function controlla_cartello(s) {

    let vicino =
        Math.abs(morte.geometry.x - cartello.geometry.x) < 150 &&
        Math.abs(morte.geometry.y - cartello.geometry.y) < 160;

    if (vicino && PP.interactive.kb.is_key_just_down(s, TASTO_INTERAZIONE)) {
        PP.scenes.start_overlay("cartello_aperto");
    }
}

export function controlla_png_cantiere(s) {

    // Controlla se Morte è vicina al PNG
    let vicino =
        Math.abs(morte.geometry.x - png_c.geometry.x) < 150 &&
        Math.abs(morte.geometry.y - png_c.geometry.y) < 160;

    // Se è vicina e preme E, apre i dialoghi
    if (vicino && PP.interactive.kb.is_key_just_down(s, TASTO_INTERAZIONE)) {
        PP.scenes.start_overlay("dialoghi");
    }
}

export function controlla_png_fogne(s) {

    // Controlla se Morte è vicina al PNG
    let vicino =
        Math.abs(morte.geometry.x - png_f.geometry.x) < 150 &&
        Math.abs(morte.geometry.y - png_f.geometry.y) < 160;

    // Se è vicina e preme E, apre i dialoghi
    if (vicino && PP.interactive.kb.is_key_just_down(s, TASTO_INTERAZIONE)) {
        PP.scenes.start_overlay("dialoghi_fogne");
    }
}

export function controlla_png_banca(s) {

    // Controlla se Morte è vicina al PNG
    let vicino =
        Math.abs(morte.geometry.x - png_b.geometry.x) < 150 &&
        Math.abs(morte.geometry.y - png_b.geometry.y) < 160;

    // Se è vicina e preme E, apre i dialoghi
    if (vicino && PP.interactive.kb.is_key_just_down(s, TASTO_INTERAZIONE)) {
        PP.scenes.start_overlay("dialoghi_banca");
    }
}