export class Jeu {
constructor(nom,prix,categorie) {
this.nom = nom;
this.prix = prix;
this.categorie = categorie;    
}

afficher() {
    console.log(this.nom);
    console.log(this.prix + "€");
    console.log(this.categorie);
    }
}
