'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Registre } = require('../src/registre');

// Données fictives uniquement (Definition of Done, critère 6).
const LE_9_DECEMBRE = new Date('2026-12-09T10:00:00Z');

test('US1 – un adhérent valide est ajouté avec un identifiant et sa date d’adhésion', () => {
  const r = new Registre();
  const a = r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '034 12 345 67' }, LE_9_DECEMBRE);
  assert.deepEqual(a, { id: 'A001', nom: 'RAKOTO Fidy', telephone: '0341234567', dateAdhesion: '2026-12-09' });
  assert.equal(r.adherents.length, 1);
});

test('US1 – un nom vide ou un numéro invalide est refusé avec un message clair', () => {
  const r = new Registre();
  assert.throws(() => r.ajouterAdherent({ nom: '   ', telephone: '0341234567' }), /nom .* obligatoire/);
  assert.throws(() => r.ajouterAdherent({ nom: 'RABE Hery', telephone: '12345' }), /Numéro de téléphone invalide/);
  assert.throws(() => r.ajouterAdherent({ nom: 'RABE Hery', telephone: '0311234567' }), /Numéro de téléphone invalide/);
  assert.equal(r.adherents.length, 0);
});

test('US1 – un numéro déjà enregistré est refusé (pas de doublon)', () => {
  const r = new Registre();
  r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '0341234567' });
  assert.throws(() => r.ajouterAdherent({ nom: 'RAKOTO Fidy bis', telephone: '034 12 345 67' }), /déjà enregistré/);
  assert.equal(r.adherents.length, 1);
});
