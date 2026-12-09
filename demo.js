'use strict';
// Démonstration du parcours trésorier (Sprint Review). Données fictives.
const { Registre } = require('./src/registre');

const r = new Registre();
const fidy = r.ajouterAdherent({ nom: 'RAKOTO Fidy', telephone: '034 12 345 67' });
const tiana = r.ajouterAdherent({ nom: 'ANDRIA Tiana', telephone: '032 44 455 66' });
r.ajouterAdherent({ nom: 'RAZAFY Hélène', telephone: '033 11 122 33' });

console.log('Adhérents (US1, US2) :');
for (const a of r.listerAdherents()) console.log(`  ${a.id}  ${a.nom.padEnd(15)} ${a.telephone}`);
console.log(`Recherche « helene » : ${r.rechercherAdherents('helene').map((a) => a.nom).join(', ')}`);

try {
  r.ajouterAdherent({ nom: 'Doublon', telephone: '0341234567' });
} catch (e) {
  console.log(`Refus attendu : ${e.message}`);
}

r.enregistrerPaiement(fidy.id, { montant: 20000, moyen: 'mobile money' });
r.enregistrerPaiement(tiana.id, { montant: 20000, moyen: 'espèces' });
console.log(`\nPaiements enregistrés (US3) : ${r.paiements.length}`);

const annee = new Date().getFullYear();
console.log(`\nStatut ${annee} (US4) :`);
for (const a of r.listerAdherents()) console.log(`  ${a.nom.padEnd(15)} ${r.statutCotisation(a.id, annee)}`);
