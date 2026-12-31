import { morte, crea_mortebanca, muovi_morte, animazione, anima_morte, frena, carica_morte, ss_morte } from "../morte.js";
import { Y_TERRENO, terreno, crea_camera, carica_livellobanca, crea_blocco, crea_bloccoy, crea_sfondobanca,
    crea_piuma, crea_item, png_banca, crea_vetro,
    controlla_png_banca, crea_piattaformamobile, muovi_piattaforma, crea_leveporta, controlla_leveporta, img_mobile1, img_mobile2, img_mobile3} from "../livello.js";
import { nuovo_livello, aggiorna_partita, crea_hud, carica_hud } from "../partita.js";


const X_PIUMA = [3175, 2500, 1650, 1210, 1460];
const Y_PIUMA = [560, 400, 250, 475, 730];

const X_ITEM = [3410];
const Y_ITEM = [560];

const X_BLOCCO = [2200, 2400, 2600, 2800, 3000, 2000, 3200, 3400, 3600, 1954,
                  3600, 3400, 3200, 3125,
                  1600, 1754, 1400, 1200,
                  1070, 950,
                  1070, 950, 1150, 1350, 1408,
                  1408, 1208,
                  1050, 1067,
                  1050, 1250, 1450, 1650, 1850, 2050,
                  2050, 1960
];

const Y_BLOCCO = [667, 667, 667, 667, 667, 667, 667, 667, 667, 667,
                  420, 420, 420, 420,
                  1089, 1089, 1089, 1089,
                  837, 837,
                  641, 641, 641, 641, 641,
                  551, 551,
                  299, 299,
                  70, 70, 70, 70, 70, 70,
                  325, 325
];

const X_BLOCCOY = [3602, 3602, 3025,
                   1854, 1854,
                   1178, 1178,
                   1170, 1170,
                   951, 951, 950, 950,
                   1855
                ];
const Y_BLOCCOY = [600, 500, 320,
                   820, 1020,
                   937, 950,
                   450, 400,
                   200, 150, 800, 750,
                   225
            
];

const X_PIATTAFORMAMOBILE = [1200, 1200, 1800];
const Y_PIATTAFORMAMOBILE = [985, 450, 900];

const FPS_FISICA = 300;


function preload(s) {
    carica_livellobanca(s);
    carica_morte(s);
    carica_hud(s);
}

function create(s) {

    png_banca(s, 2250, 575)
    crea_vetro(s)
    crea_sfondobanca(s);
    crea_mortebanca(s, ss_morte, terreno, Y_TERRENO);
    crea_camera(s);
    crea_piattaformamobile(s, [1800, 1200, 1200], [900, 985, 450], [img_mobile1, img_mobile2, img_mobile3]);    crea_piuma(s, X_PIUMA, Y_PIUMA);
    crea_item(s, X_ITEM, Y_ITEM);
    crea_hud(s);
    crea_blocco(s, X_BLOCCO, Y_BLOCCO);
    crea_bloccoy(s, X_BLOCCOY, Y_BLOCCOY);
    crea_leveporta(s, 1000, 805, 1000, 265, 3050, 544);
}

function update(s) {
    muovi_morte(s);
    muovi_piattaforma(s);
    controlla_png_banca(s);
    anima_morte();
    aggiorna_partita(s);
    controlla_leveporta(s);
}

function destroy(s) {}

PP.scenes.add("banca", preload, create, update, destroy);