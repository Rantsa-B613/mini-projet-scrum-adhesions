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

const MOYENS_DE_PAIEMENT = ['espèces', 'mobile money'];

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

  /** Renvoie l'adhérent demandé ou lève une erreur s'il n'existe pas. */
  trouverAdherent(idAdherent) {
    const adherent = this.adherents.find((a) => a.id === idAdherent);
    if (!adherent) {
      throw new Error(`Adhérent inconnu : ${idAdherent}.`);
    }
    return adherent;
  }

  /** US3 – enregistre le paiement d'une cotisation (espèces ou mobile money). */
  enregistrerPaiement(idAdherent, { montant, moyen }, date = new Date()) {
    this.trouverAdherent(idAdherent);
    if (montant !== this.montantCotisation) {
      throw new Error(`Montant refusé : ${montant} Ar (la cotisation est de ${this.montantCotisation} Ar).`);
    }
    if (!MOYENS_DE_PAIEMENT.includes(moyen)) {
      throw new Error(`Moyen de paiement inconnu : « ${moyen} » (acceptés : ${MOYENS_DE_PAIEMENT.join(', ')}).`);
    }
    const paiement = {
      id: `P${String(this.paiements.length + 1).padStart(3, '0')}`,
      idAdherent,
      montant,
      moyen,
      date: dateISO(date),
    };
    this.paiements.push(paiement);
    return paiement;
  }

  /** US4 – « À jour » si un paiement existe pour l'année demandée, « Non à jour » sinon. */
  statutCotisation(idAdherent, annee) {
    this.trouverAdherent(idAdherent);
    const aPaye = this.paiements.some(
      (p) => p.idAdherent === idAdherent && p.date.startsWith(`${annee}-`),
    );
    return aPaye ? 'À jour' : 'Non à jour';
  }

  /** US6 – adhérents sans paiement pour l'année (nom et téléphone), triés par nom. */
  adherentsARelancer(annee) {
    return this.listerAdherents()
      .filter((a) => this.statutCotisation(a.id, annee) === 'Non à jour')
      .map(({ nom, telephone }) => ({ nom, telephone }));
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

  /** US5 – paiements d'un mois (du plus ancien au plus récent) et total encaissé. */
  paiementsDuMois(annee, mois) {
    const prefixe = `${annee}-${String(mois).padStart(2, '0')}-`;
    const paiements = this.paiements
      .filter((p) => p.date.startsWith(prefixe))
      .sort((a, b) => a.date.localeCompare(b.date));
    const total = paiements.reduce((somme, p) => somme + p.montant, 0);
    return { paiements, total };
  }
}

module.exports = { Registre };
