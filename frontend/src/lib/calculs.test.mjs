// Lancer avec : node src/lib/calculs.test.mjs
import assert from 'node:assert/strict'
import { noteEC, poidsValides, noteUE, validerUE, semestreValide, ecEligiblesRattrapage } from './calculs.js'

const P = { cc1: 0.1, cc2: 0.1, cc3: 0.1, tp: 0.2, examen: 0.5 } // exemple du §3.1
assert.ok(poidsValides(P))
assert.equal(noteEC({ cc1: 12, cc2: 14, cc3: 10, tp: 15, examen: 11 }, P), 12.1)   // 1,2+1,4+1,0+3,0+5,5
assert.equal(noteEC({ cc1: 12, cc2: 14, cc3: 10, tp: 15 }, P), null)                // examen manquant

const ue72 = (n) => [{ noteFinale: n[0], coefficient: 2 }, { noteFinale: n[1], coefficient: 2 }, { noteFinale: n[2], coefficient: 3 }, { noteFinale: n[3], coefficient: 3 }]
assert.equal(noteUE(ue72([11, 12, 9, 10])), 10.3)                                    // (22+24+27+30)/10
assert.equal(validerUE(ue72([11, 12, 9, 10])).statut, 'VALIDEE')                     // compensation : 9 compensé
assert.equal(validerUE(ue72([8, 7, 9, 10])).statut, 'NON_VALIDEE')                   // 8,7 < 10

const D = ue72([5, 9, 12, 12])                                                       // moyenne 10,00 mais un EC à 5
assert.equal(validerUE(D).statut, 'VALIDEE')                                         // sans seuil éliminatoire
assert.equal(validerUE(D, { seuilEliminatoire: 7 }).statut, 'NON_VALIDEE')           // avec seuil 7 : compensation bloquée
assert.equal(ecEligiblesRattrapage(D, { seuilEliminatoire: 7 }).length, 2)           // EC à 5 et à 9
assert.equal(ecEligiblesRattrapage(D).length, 0)                                     // UE validée : personne au rattrapage

assert.ok(semestreValide([{ statut: 'VALIDEE' }, { statut: 'VALIDEE' }]))
assert.ok(!semestreValide([{ statut: 'VALIDEE' }, { statut: 'NON_VALIDEE' }]))
console.log('Toutes les vérifications du §3 passent.')
