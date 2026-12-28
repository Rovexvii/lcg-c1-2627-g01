import { morte } from "./morte.js";
import { crea_layer } from "./livello.js";

const NERO = "0x000000";
const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";

const X_PARTENZA = 200;
const DURATA_INVULNERABILE = 2000;

const L_ICONA = 80;
const X_ICONA = 50;
const X_BRICCONE = 50;
const Y_MAPPA = 50;
const Y_INVENTARIO = 140;
const Y_BRICCONE = 665;

const TASTO_PAUSA = PP.key_codes.M;
const TASTO_INVENTARIO = PP.key_codes.I;

export let piume_raccolte = [];
export let item_raccolti = [];

let layer_hud;
let testo_piume;
let sfondo_testopiume;
let contatore_piume = 0;

let sfondo_iconamappa;
let sfondo_iconainventario;
let sfondo_iconabriccone;
let sfondo_iconapiuma;

let livello_attesa = null;

let img_iconamappa;
let img_iconainventario;
let img_iconabriccone;
let img_iconapiuma;

export function carica_hud(s) {
  img_iconamappa = PP.assets.image.load(s, "assets/images/icona_mappa.png");
  img_iconainventario = PP.assets.image.load(s, "assets/images/icona_inventario.png");
  img_iconapiuma = PP.assets.image.load(s, "assets/images/icona_penne.png");
  img_iconabriccone = PP.assets.image.load(s, "assets/images/icona_briccone.png");
}

export function crea_hud(s) {
  layer_hud = PP.layers.create(s);
  PP.layers.set_z_index(layer_hud, 2);

  crea_sfondo_testopiume(s);
  PP.layers.add_to_layer(layer_hud, sfondo_testopiume);

  crea_iconapiume(s);
  testo_piumeraccolte(s);
  PP.layers.add_to_layer(layer_hud, testo_piume);

  crea_iconamappa(s);
  crea_iconainventario(s);
  crea_iconabriccone(s);
}

function crea_iconapiume(s) {
  sfondo_iconapiuma = PP.assets.image.add(s, img_iconapiuma, LARGHEZZA - 175, 50, 0.5, 0.5);
  sfondo_iconapiuma.geometry.scale_x = 0.5;
  sfondo_iconapiuma.geometry.scale_y = 0.5;

  sfondo_iconapiuma.tile_geometry.scroll_factor_x = 0;
  sfondo_iconapiuma.tile_geometry.scroll_factor_y = 0;

  PP.layers.add_to_layer(layer_hud, sfondo_iconapiuma);
}

export function testo_piumeraccolte(s) {
testo_piume = PP.shapes.text_styled_add(s, LARGHEZZA - 100, 50, piume_raccolte.length+"/15", 35, FONT, "normal", "0xFFFFFF", null, 0.5, 0.5);

testo_piume.tile_geometry.scroll_factor_x = 0;
testo_piume.tile_geometry.scroll_factor_y = 0;
contatore_piume = piume_raccolte.length;
}

function crea_sfondo_testopiume(s) {
  sfondo_testopiume = PP.shapes.rectangle_add(s, LARGHEZZA - 140, 50, 160, 60, NERO, 0.5);
  sfondo_testopiume.tile_geometry.scroll_factor_x = 0;
  sfondo_testopiume.tile_geometry.scroll_factor_y = 0;
}


function aggiorna_contatore(s) {
  if (contatore_piume !== piume_raccolte.length) {
    PP.shapes.text_change(testo_piume, piume_raccolte.length+"/15");

  
    contatore_piume = piume_raccolte.length;
  }
}

function crea_iconamappa(s) {
  sfondo_iconamappa = PP.assets.image.add(s, img_iconamappa, X_ICONA, Y_MAPPA, 0.5, 0.5);

  sfondo_iconamappa.tile_geometry.scroll_factor_x = 0;
  sfondo_iconamappa.tile_geometry.scroll_factor_y = 0;

  PP.layers.add_to_layer(layer_hud, sfondo_iconamappa);

  PP.interactive.mouse.add(sfondo_iconamappa, "pointerdown", apri_mappa);
  PP.interactive.mouse.add(sfondo_iconamappa, "pointerout", normale_mappa);

  normale_mappa(s);
}

function crea_iconainventario(s) {
  sfondo_iconainventario = PP.assets.image.add(s, img_iconainventario, X_ICONA, Y_INVENTARIO, 0.5, 0.5);

  sfondo_iconainventario.tile_geometry.scroll_factor_x = 0;
  sfondo_iconainventario.tile_geometry.scroll_factor_y = 0;

  PP.layers.add_to_layer(layer_hud, sfondo_iconainventario);

  PP.interactive.mouse.add(sfondo_iconainventario, "pointerdown", apri_inventario);
  PP.interactive.mouse.add(sfondo_iconainventario, "pointerout", normale_inventario);

  normale_inventario(s);
}

function crea_iconabriccone(s) {
  sfondo_iconabriccone = PP.assets.image.add(s, img_iconabriccone, X_BRICCONE, Y_BRICCONE, 0.5, 0.5);

  sfondo_iconabriccone.tile_geometry.scroll_factor_x = 0;
  sfondo_iconabriccone.tile_geometry.scroll_factor_y = 0;

  PP.layers.add_to_layer(layer_hud, sfondo_iconabriccone);

  PP.interactive.mouse.add(sfondo_iconabriccone, "pointerdown", apri_briccone);
  PP.interactive.mouse.add(sfondo_iconabriccone, "pointerout", normale_briccone);

  normale_briccone(s);
}

function apri_mappa(s) {
  PP.scenes.start_overlay("mappa");
}

function apri_inventario(s) {
  PP.scenes.start_overlay("inventario");
}

function apri_briccone(s) {
    nuovo_livello("briccone");
}

function normale_inventario(s) {
  sfondo_iconainventario.visibility.alpha = 1;
}

function normale_mappa(s) {
  sfondo_iconamappa.visibility.alpha = 1;
}

function normale_briccone(s) {
    sfondo_iconabriccone.visibility.alpha = 1;
}

export function aggiorna_partita(s) {
  aggiorna_contatore(s);
  controlla_mappa(s);
  controlla_inventario(s);
}

export function richiedi_livello(livello) {
  livello_attesa = livello;
  PP.scenes.stop_overlay();
}

export function controlla_mappa(s) {
  if (livello_attesa !== null) {
    let prossimo_livello = livello_attesa;
    livello_attesa = null;
    nuovo_livello(prossimo_livello);
    return;
  }

  if (PP.interactive.kb.is_key_just_down(s, TASTO_PAUSA)) {
    PP.scenes.start_overlay("mappa");
  }
}

export function controlla_inventario(s) {
  if (PP.interactive.kb.is_key_just_down(s, TASTO_INVENTARIO)) {
    apri_inventario(s);
  }

}

export function azzera_partita() {
  piume_raccolte.length = 0;
  item_raccolti.length = 0;
  contatore_piume = 0;
  livello_attesa = null;
}

export function nuovo_livello(livello) {
  PP.game_state.set_variable("livello", livello);
  PP.game_state.set_variable("checkpoint", X_PARTENZA);
  PP.scenes.start(livello);
}