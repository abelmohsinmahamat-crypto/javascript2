function inverserChaine(str) {
    // Validation de l'entrée
    if (typeof str !== "string") {
        throw new TypeError("L'entrée doit être une chaîne de caractères.");
    }

    // Si la chaîne est vide ou d'un seul caractère, on la retourne telle quelle
    if (str.length <= 1) {
        return str;
    }

    // Conversion en tableau, inversion, puis recomposition en chaîne
    return str.split("").reverse().join("");
}

// Exemple d'utilisation
try {
    console.log(inverserChaine("Bonjour")); // ruojnoB
    console.log(inverserChaine(""));        // ""
    console.log(inverserChaine("A"));       // "A"
} catch (error) {
    console.error(error.message);
}

function compterCaracteres(str) {
    try {
        // Vérification du type
        if (typeof str !== 'string') {
            console.error("Erreur : l'entrée doit être une chaîne de caractères.");
            return 0;
        }

        // Retourne la longueur de la chaîne
        return str.length;
    } catch (error) {
        console.error("Une erreur est survenue :", error.message);
        return 0;
    }
}

// --- Exemples d'utilisation ---
console.log(compterCaracteres("Bonjour"));       // 7
console.log(compterCaracteres(""));              // 0
console.log(compterCaracteres("Hello World!"));  // 12
console.log(compterCaracteres(12345));           // Erreur + 0
console.log(compterCaracteres(null));            // Erreur + 0

function capitalizeWords(str) {
    // Validation de l'entrée
    if (typeof str !== 'string') {
        throw new TypeError("L'entrée doit être une chaîne de caractères.");
    }

    // Trim pour enlever les espaces en début/fin
    return str
        .trim()
        // Sépare par un ou plusieurs espaces
        .split(/\s+/)
        // Met en majuscule la première lettre et le reste en minuscule
        .map(word => {
            if (word.length === 0) return word; // mot vide
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        // Rejoint avec un espace
        .join(' ');
}

// Exemple d'utilisation
try {
    console.log(capitalizeWords("bonjour le monde"));       // "Bonjour Le Monde"
    console.log(capitalizeWords("   javascript   est génial ")); // "Javascript Est Génial"
    console.log(capitalizeWords("c'est déjà l'été"));       // "C'est Déjà L'été"
} catch (error) {
    console.error(error.message);
}
function findMax(arr) {
    if (!Array.isArray(arr)) {
        throw new TypeError("L'argument doit être un tableau.");
    }
    if (arr.length === 0) {
        return null; // Aucun élément
    }
    if (!arr.every(num => typeof num === "number" && !isNaN(num))) {
        throw new TypeError("Le tableau doit contenir uniquement des nombres valides.");
    }
    return arr.reduce((max, current) => current > max ? current : max, arr[0]);
}

function findMin(arr) {
    if (!Array.isArray(arr)) {
        throw new TypeError("L'argument doit être un tableau.");
    }
    if (arr.length === 0) {
        return null;
    }
    if (!arr.every(num => typeof num === "number" && !isNaN(num))) {
        throw new TypeError("Le tableau doit contenir uniquement des nombres valides.");
    }
    return arr.reduce((min, current) => current < min ? current : min, arr[0]);
}

// Exemple d'utilisation
try {
    const numbers = [5, -2, 9, 0, 12, 3];
    console.log("Max :", findMax(numbers)); // 12
    console.log("Min :", findMin(numbers)); // -2
} catch (error) {
    console.error("Erreur :", error.message);
}

function sommeTableau(arr) {
    // Validation : vérifier que c'est bien un tableau
    if (!Array.isArray(arr)) {
        throw new TypeError("L'argument doit être un tableau.");
    }

    // Validation : vérifier que tous les éléments sont des nombres
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] !== "number" || isNaN(arr[i])) {
            throw new TypeError(`L'élément à l'index ${i} n'est pas un nombre valide.`);
        }
    }

    // Calcul de la somme avec reduce
    return arr.reduce((acc, val) => acc + val, 0);
}

function filtrerTableau(array, condition) {
    // Validation des paramètres
    if (!Array.isArray(array)) {
        throw new TypeError("Le premier argument doit être un tableau.");
    }
    if (typeof condition !== "function") {
        throw new TypeError("Le second argument doit être une fonction.");
    }

    const resultat = [];
    for (let i = 0; i < array.length; i++) {
        try {
            if (condition(array[i], i, array)) {
                resultat.push(array[i]);
            }
        } catch (err) {
            console.error(`Erreur lors de l'évaluation de l'élément à l'index ${i}:`, err);
        }
    }
    return resultat;
}
function factorielle(n) {
    // Validation de l'entrée
    if (typeof n !== 'number' || !Number.isInteger(n)) {
        throw new Error("L'entrée doit être un entier.");
    }
    if (n < 0) {
        throw new Error("La factorielle n'est pas définie pour les nombres négatifs.");
    }

    // Cas de base : 0! = 1
    if (n === 0 || n === 1) {
        return 1;
    }

    // Calcul avec boucle
    let resultat = 1;
    for (let i = 2; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}

function estPremier(n) {
    // Validation de type
    if (typeof n !== "number" || !Number.isInteger(n)) {
        throw new Error("Veuillez fournir un entier valide.");
    }

    // Les nombres inférieurs à 2 ne sont pas premiers
    if (n < 2) return false;

    // 2 et 3 sont premiers
    if (n === 2 || n === 3) return true;

    // Éliminer les multiples de 2 et 3
    if (n % 2 === 0 || n % 3 === 0) return false;

    // Test des diviseurs jusqu'à √n
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) {
            return false;
        }
    }

    return true;
}
function fibonacci(n) {
    // Validation de l'entrée
    if (typeof n !== "number" || !Number.isInteger(n) || n <= 0) {
        throw new Error("Le nombre de termes doit être un entier positif.");
    }

    // Cas particuliers
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    // Initialisation avec les deux premiers termes
    const sequence = [0, 1];

    // Génération de la suite
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence;
}