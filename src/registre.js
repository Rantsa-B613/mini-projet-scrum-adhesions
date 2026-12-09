'use strict';

/**
 * Registre des adhérents et des cotisations de l'association.
 * Les données sont gardées en mémoire ; chaque user story ajoute ses fonctions.
 */
class Registre {
  constructor({ montantCotisation = 20000 } = {}) {
    this.montantCotisation = montantCotisation; // en ariary
    this.adherents = [];
    this.paiements = [];
  }
}

module.exports = { Registre };
