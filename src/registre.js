'use strict';

/**
 * Registre des adhérents et des cotisations de l'association.
 * Les données sont gardées en mémoire ; chaque user story ajoute ses fonctions.
 */

// Numéro mobile malgache : 03X suivi de 7 chiffres (espaces tolérés à la saisie).
const FORMAT_TELEPHONE = /^03[2-9]\d{7}$/;

function normaliserTelephone(telephone) {
  return String(telephone ?? '').replace(/\s+/g, '');
}

// Comparaison sans majuscules ni accents : « Hélène » == « helene ».
function simplifier(texte) {
  return String(texte ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function dateISO(date) {
  return date.toISOString().slice(0, 10);
}

class Registre {
  constructor({ montantCotisation = 20000 } = {}) {
    this.montantCotisation = montantCotisation; // en ariary
    this.adherents = [];
    this.paiements = [];
  }

  /** US1 – enregistre un nouvel adhérent et renvoie la fiche créée. */
  ajouterAdherent({ nom, telephone }, date = new Date()) {
    const nomPropre = String(nom ?? '').trim();
    if (!nomPropre) {
      throw new Error("Le nom de l'adhérent est obligatoire.");
    }
    const tel = normaliserTelephone(telephone);
    if (!FORMAT_TELEPHONE.test(tel)) {
      throw new Error(`Numéro de téléphone invalide : « ${telephone} » (attendu : 03X XX XXX XX).`);
    }
    if (this.adherents.some((a) => a.telephone === tel)) {
      throw new Error(`Le numéro ${tel} est déjà enregistré pour un autre adhérent.`);
    }
    const adherent = {
      id: `A${String(this.adherents.length + 1).padStart(3, '0')}`,
      nom: nomPropre,
      telephone: tel,
      dateAdhesion: dateISO(date),
    };
    this.adherents.push(adherent);
    return adherent;
  }

  /** US2 – liste des adhérents triée par ordre alphabétique du nom. */
  listerAdherents() {
    return [...this.adherents].sort((a, b) => a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' }));
  }

  /** US2 – recherche par morceau de nom, sans tenir compte des majuscules ni des accents. */
  rechercherAdherents(texte) {
    const cherche = simplifier(texte);
    return this.listerAdherents().filter((a) => simplifier(a.nom).includes(cherche));
  }
}

module.exports = { Registre };
