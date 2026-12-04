import { morte } from "./morte.js";

const X_PARTENZA = 200;

const TASTO_PAUSA = PP.key_codes.M;

export function aggiorna_partita(s) {
  if (PP.interactive.kb.is_key_just_down(s, TASTO_PAUSA)) {
    PP.scenes.start_overlay("mappa");
  }
}

export function nuovo_livello(livello) {
  PP.game_state.set_variable("livello", livello);
  PP.game_state.set_variable("checkpoint", X_PARTENZA);
  PP.scenes.start(livello);
}