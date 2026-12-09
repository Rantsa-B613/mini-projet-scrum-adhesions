'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Registre } = require('../src/registre');

function registreAvecPaiements() {
  const r = new Registre();
  const fidy = r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '0341234567' });
  const tiana = r.ajouterAdherent({ nom: 'ANDRIA Tiana', telephone: '0324445566' });
  const helene = r.ajouterAdherent({ nom: 'RAZAFY Hélène', telephone: '0331112233' });
  r.enregistrerPaiement(tiana.id, { montant: 20000, moyen: 'espèces' }, new Date('2026-12-08T09:00:00Z'));
  r.enregistrerPaiement(helene.id, { montant: 20000, moyen: 'mobile money' }, new Date('2026-11-30T09:00:00Z'));
  r.enregistrerPaiement(fidy.id, { montant: 20000, moyen: 'mobile money' }, new Date('2026-12-02T09:00:00Z'));
  return r;
}

test('US5 – seuls les paiements du mois sont listés, du plus ancien au plus récent', () => {
  const { paiements } = registreAvecPaiements().paiementsDuMois(2026, 12);
  assert.deepEqual(paiements.map((p) => p.date), ['2026-12-02', '2026-12-08']);
});

test('US5 – le total est la somme exacte des paiements listés, 0 si aucun', () => {
  const r = registreAvecPaiements();
  assert.equal(r.paiementsDuMois(2026, 12).total, 40000);
  assert.equal(r.paiementsDuMois(2026, 11).total, 20000);
  assert.deepEqual(r.paiementsDuMois(2026, 1), { paiements: [], total: 0 });
});
