'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Registre } = require('../src/registre');

test('US4 – « À jour » avec un paiement de l’année, « Non à jour » sans paiement', () => {
  const r = new Registre();
  const fidy = r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '0341234567' });
  const tiana = r.ajouterAdherent({ nom: 'ANDRIA Tiana', telephone: '0324445566' });
  r.enregistrerPaiement(fidy.id, { montant: 20000, moyen: 'espèces' }, new Date('2026-03-15T09:00:00Z'));
  assert.equal(r.statutCotisation(fidy.id, 2026), 'À jour');
  assert.equal(r.statutCotisation(tiana.id, 2026), 'Non à jour');
});

test('US4 – un paiement de l’année précédente ne rend pas à jour pour l’année en cours', () => {
  const r = new Registre();
  const fidy = r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '0341234567' });
  r.enregistrerPaiement(fidy.id, { montant: 20000, moyen: 'mobile money' }, new Date('2025-11-20T09:00:00Z'));
  assert.equal(r.statutCotisation(fidy.id, 2025), 'À jour');
  assert.equal(r.statutCotisation(fidy.id, 2026), 'Non à jour');
});
