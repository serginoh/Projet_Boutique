export class Boutique {
    constructor() {
        this.jeux = [];
    }

    ajouterJeu(jeu) {
        this.jeux.push(jeu);
    }
    supprimerJeu(index) {
        this.jeux.splice(index, 1) ;
    }
    afficherJeux() {
        return this.jeux;
    }
    nombreJeux() {
        return this.jeux.length;
    }
}