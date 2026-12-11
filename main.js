import {Jeu} from "./classes/Jeu.js";
import {Boutique} from "./classes/Boutique.js";
import {jeux} from "./data/jeux.js";
import jeuDedans from "./data/jeux.js";


// Ajout des jeux au depart intégrés

let maBoutique = new Boutique ();

for (let j of jeuDedans) {
    let nouveau = new Jeu(j.nom, j.prix, j.categorie);
    maBoutique.ajouterJeu(nouveau);    
}


// Je vais chercher mes éléments avec les document et query

let compteur = document.querySelector("#compteur");
let formulaire = document.querySelector(".formAjout");
let buttonFiltre = document.getElementById("#btnChers");
let listeJeux =  document.getElementById("#liste-jeux");



