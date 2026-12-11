import { Jeu } from "./classes/Jeu.js";
import { Boutique } from "./classes/Boutique.js";
import { verifierPrix } from "./fonctions.js/fonctions.js";
import jeuDedans from "./data/jeux.js";


// Ajout des jeux au depart intégrés

let maBoutique = new Boutique ();

for (let j of jeuDedans) {
    let nouveau = new Jeu(j.nom, j.prix, j.categorie);
    maBoutique.ajouterJeu(nouveau);    
}


// Je vais chercher mes éléments avec les document et query

const listeJeux = document.getElementById("liste-jeux");
const compteur = document.querySelector("#compteur");
const formulaire = document.querySelector("#formAjout");
const buttonFiltre = document.getElementById("#btnChers");

const recherche = document.querySelector("#rechercher");


function affichage(liste = maBoutique.afficherJeux()) {
    listeJeux.innerHTML = "";

    liste.forEach((Jeu, index) => {
        let carte = document.createElement("div");
        carte.className = "carte";

        if (Jeu.prix > 60) {
            carte.classList.add("cher");
        }

        carte.innerHTML = `
            <h3>${Jeu.nom}</h3>
            <p>Prix : ${Jeu.prix}€ </p>
            <p>Catégorie : ${Jeu.categorie}</p>
            <p>${verifierPrix(Jeu.prix)}</p>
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

// ajout
formulaire.addEventListener("submit", function(e) {
    e.preventDefault();

    let nom = document.querySelector("#nomJeu").value;
    let prix = Number(document.querySelector("#prixJeu").value);
    let categ = document.querySelector("#categJeu").value;

    let jeu = new Jeu (nom, prix, categ);
    maBoutique.ajouterJeu(jeu);

    formulaire.reset()
    affichage();

})


//filtrage

// buttonFiltre.addEventListener("click", function() {
//     let chers = maBoutique.jeux.filter(j => j.prix > 60);
//     affichage(chers);
// });

// suppression
listeJeux.addEventListener("click", function(e) {
    if (e.target.classList.contains("suppr")) {
        let idsupp = e.target.dataset.index;
        maBoutique.supprimerJeu(idsupp);
        affichage();
    }
})



// BONUS

recherche.addEventListener("input", function() {
    let texte = recherche.value.toLowerCase();
    let resultats = maBoutique.jeux.filter(f => f.nom.toLowerCase().includes(texte));
    affichage(resultats);
});



// lancement programme 
affichage();

console.log("Boutique ok");