import { nuovo_livello } from "../partita.js";

let img_crediti

function preload(s) {
    img_crediti = PP.assets.image.load(s, "assets/images/crediti.png");
}

function create(s) {
    let sfondo_crediti = PP.assets.image.add(s, img_crediti, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);
}

function update(s) {}

function destroy(s) {}

PP.scenes.add("crediti", preload, create, update, destroy);