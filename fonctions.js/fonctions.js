export function calculReduction (prix) {
    if (prix > 60) {
        return prix * 0.9;
    }
    return prix
}

export function verifierPrix (prix) {
    if (prix > 70) {
        return"Jeu cher";
    } else { 
        return "Prix correct";
    }

}
