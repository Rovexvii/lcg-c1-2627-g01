import { morte } from "./morte.js";
import { crea_layer } from "./livello.js";

const NERO = "0x000000";
const BIANCO = "0xFFFFFF";
const BLU = "0x0024B4";

const X_PARTENZA = 200;
const DURATA_INVULNERABILE = 2000;

const L_ICONA = 80;
const X_ICONA = 50;
const Y_MAPPA = 50;
const Y_INVENTARIO = 140;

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

let livello_attesa = null;

let img_iconamappa;
let img_iconainventario;

export function carica_hud(s) {
  img_iconamappa = PP.assets.image.load(s, "assets/images/icona_mappa.png");
  img_iconainventario = PP.assets.image.load(s, "assets/images/icona_inventario.png");
}

export function crea_hud(s) {
  layer_hud = PP.layers.create(s);
  PP.layers.set_z_index(layer_hud, 2);

  testo_piumeraccolte(s);
  PP.layers.add_to_layer(layer_hud, testo_piume);

  crea_sfondo_testopiume(s);
  PP.layers.add_to_layer(layer_hud, sfondo_testopiume);

  crea_iconamappa(s);
  crea_iconainventario(s);
}

export function testo_piumeraccolte(s) {
testo_piume = PP.shapes.text_styled_add(s, LARGHEZZA - 100, 50, piume_raccolte.length+"/15", 35, FONT, "normal", "0xFFFFFF", null, 0.5, 0.5);

testo_piume.tile_geometry.scroll_factor_x = 0;
testo_piume.tile_geometry.scroll_factor_y = 0;
contatore_piume = piume_raccolte.length;
}

function crea_sfondo_testopiume(s) {
  sfondo_testopiume = PP.shapes.rectangle_add(s, LARGHEZZA - 100, 50, 100, 60, NERO, 0.5);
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
  PP.interactive.mouse.add(sfondo_iconamappa, "pointerover", evidenzia_mappa);
  PP.interactive.mouse.add(sfondo_iconamappa, "pointerout", normale_mappa);

  normale_mappa(s);
}

function crea_iconainventario(s) {
  sfondo_iconainventario = PP.assets.image.add(s, img_iconainventario, X_ICONA, Y_INVENTARIO, 0.5, 0.5);

  sfondo_iconainventario.tile_geometry.scroll_factor_x = 0;
  sfondo_iconainventario.tile_geometry.scroll_factor_y = 0;

  PP.layers.add_to_layer(layer_hud, sfondo_iconainventario);

  PP.interactive.mouse.add(sfondo_iconainventario, "pointerdown", apri_inventario);
  PP.interactive.mouse.add(sfondo_iconainventario, "pointerover", evidenzia_inventario);
  PP.interactive.mouse.add(sfondo_iconainventario, "pointerout", normale_inventario);

  normale_inventario(s);
}

function apri_mappa(s) {
  PP.scenes.start_overlay("mappa");
}

function apri_inventario(s) {
  PP.scenes.start_overlay("inventario");
}

function evidenzia_mappa(s) {
  sfondo_iconamappa.visibility.alpha = 1;
}

function evidenzia_inventario(s) {
  sfondo_iconainventario.visibility.alpha = 1;
}

function normale_inventario(s) {
  sfondo_iconainventario.visibility.alpha = 0.6;
}

function normale_mappa(s) {
  sfondo_iconamappa.visibility.alpha = 0.6;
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

export function nuovo_livello(livello) {
  PP.game_state.set_variable("livello", livello);
  PP.game_state.set_variable("checkpoint", X_PARTENZA);
  PP.scenes.start(livello);
}