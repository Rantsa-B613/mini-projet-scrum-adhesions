'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Registre } = require('../src/registre');

test('US6 – tous les adhérents sans paiement pour l’année, et eux seuls', () => {
  const r = new Registre();
  const fidy = r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '0341234567' });
  r.ajouterAdherent({ nom: 'RAZAFY Hélène', telephone: '0331112233' });
  r.ajouterAdherent({ nom: 'ANDRIA Tiana', telephone: '0324445566' });
  r.enregistrerPaiement(fidy.id, { montant: 20000, moyen: 'espèces' }, new Date('2026-02-01T09:00:00Z'));
  const noms = r.adherentsARelancer(2026).map((a) => a.nom);
  assert.deepEqual(noms, ['ANDRIA Tiana', 'RAZAFY Hélène']);
  assert.equal(r.adherentsARelancer(2025).length, 3);
});

test('US6 – chaque ligne indique le nom et le téléphone', () => {
  const r = new Registre();
  r.ajouterAdherent({ nom: 'ANDRIA Tiana', telephone: '032 44 455 66' });
  assert.deepEqual(r.adherentsARelancer(2026), [{ nom: 'ANDRIA Tiana', telephone: '0324445566' }]);
});
