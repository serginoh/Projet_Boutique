import {Jeu} from "./classes/Jeu.js";
import {Boutique} from "./classes/Boutique.js";
import {jeux} from "./data/jeux.js";
import jeuDedans from "./data/jeux.js";




let maBoutique = new Boutique ();

for (let j of jeuDedans) {
    let nouveau = new Jeu(j.nom, j.prix, j.categorie);
    maBoutique.ajouterJeu(nouveau);    
}




