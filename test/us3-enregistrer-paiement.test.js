'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Registre } = require('../src/registre');

function registreAvecUnAdherent() {
  const r = new Registre();
  const a = r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '0341234567' });
  return { r, a };
}

test('US3 – un paiement de 20 000 Ar est enregistré avec sa date et son moyen de paiement', () => {
  const { r, a } = registreAvecUnAdherent();
  const p = r.enregistrerPaiement(a.id, { montant: 20000, moyen: 'mobile money' }, new Date('2026-12-09T08:00:00Z'));
  assert.deepEqual(p, { id: 'P001', idAdherent: 'A001', montant: 20000, moyen: 'mobile money', date: '2026-12-09' });
  r.enregistrerPaiement(a.id, { montant: 20000, moyen: 'espèces' });
  assert.equal(r.paiements.length, 2);
});

test('US3 – adhérent inconnu, montant différent ou moyen inconnu : le paiement est refusé', () => {
  const { r, a } = registreAvecUnAdherent();
  assert.throws(() => r.enregistrerPaiement('A999', { montant: 20000, moyen: 'espèces' }), /Adhérent inconnu/);
  assert.throws(() => r.enregistrerPaiement(a.id, { montant: 15000, moyen: 'espèces' }), /Montant refusé/);
  assert.throws(() => r.enregistrerPaiement(a.id, { montant: 20000, moyen: 'chèque' }), /Moyen de paiement inconnu/);
  assert.equal(r.paiements.length, 0);
});
