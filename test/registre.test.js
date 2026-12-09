'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Registre } = require('../src/registre');

test('un registre neuf ne contient ni adhérent ni paiement', () => {
  const r = new Registre();
  assert.equal(r.adherents.length, 0);
  assert.equal(r.paiements.length, 0);
  assert.equal(r.montantCotisation, 20000);
});
