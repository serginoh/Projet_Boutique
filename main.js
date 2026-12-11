import {Jeu} from "./classes/Jeu.js";
import {Boutique} from "./classes/Boutique.js";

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



function affichage(liste = maBoutique.afficherJeux()) {
    listeJeux.innerHTML = "";

    liste.forEach((jeu, index) => {
        let carte = document.createElement("div");
        carte.className = "carte";

        if (jeu.prix > 60) {
            carte.classList.add(" trop cher");
        }

        carte.innerHTML = `
            <h3>${jeu.nom}</h3>
            <p>Prix : ${jeu.prix}€ </p>
            <p>Catégorie : ${jeu.categorie}</p>
            <p>${verifierPrix(jeu.prix)}</p>
            <button class="suppr" data-index="${index}">Supprimer</button>
        `;

       listeJeux.appendChild(carte);
    });

    compteur.textContent = `Nombre de jeux : ${maBoutique.nombreJeux()}`;
}

formulaire.addEventListener("submit", function(e) {
    e.preventDefault();

    let nom = document.querySelector("#nomJeu").value;
    let prix = Number(document.querySelector("prixJeu").value);
    let categ = document.querySelector("#categJeu").value;



    let jeu = new Jeu(nom,prix, categ);
    maBoutique.ajouterJeu(jeu);

    formulaire.reset();
    affichage();
});








// lancement programme 
affichage();

console.log("Boutique ok");