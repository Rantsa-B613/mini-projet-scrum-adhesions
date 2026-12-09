'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Registre } = require('../src/registre');

function registreExemple() {
  const r = new Registre();
  r.ajouterAdherent({ nom: 'RAZAFY Hélène', telephone: '0331112233' });
  r.ajouterAdherent({ nom: 'ANDRIA Tiana', telephone: '0324445566' });
  r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '0341234567' });
  return r;
}

test('US2 – la liste est triée par ordre alphabétique du nom', () => {
  const noms = registreExemple().listerAdherents().map((a) => a.nom);
  assert.deepEqual(noms, ['ANDRIA Tiana', 'RAKOTO Fidy', 'RAZAFY Hélène']);
});

test('US2 – la recherche ignore les majuscules et les accents', () => {
  const r = registreExemple();
  assert.deepEqual(r.rechercherAdherents('rakoto').map((a) => a.nom), ['RAKOTO Fidy']);
  assert.deepEqual(r.rechercherAdherents('helene').map((a) => a.nom), ['RAZAFY Hélène']);
  assert.deepEqual(r.rechercherAdherents('ra').map((a) => a.nom), ['RAKOTO Fidy', 'RAZAFY Hélène']);
  assert.deepEqual(r.rechercherAdherents('inconnu'), []);
});
