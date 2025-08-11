const longueurInput = document.getElementById("longueur");
const longueurLabel = longueurInput.nextElementSibling;
const boutonGenerer = document.querySelector("button");
const statsTotal = document.querySelectorAll(".grid div p:first-child")[0];
const statsForts = document.querySelectorAll(".grid div p:first-child")[1];
const statsLongueur = document.querySelectorAll(".grid div p:first-child")[2];
const listeContainer = document.querySelector(".pt-6");
const barreForce = document.getElementById("barre-force");
const texteForce = document.getElementById("texte-force");

// Pour stocker les mots de passe
let motsDePasse = [];

// L'affichage de la longueur
longueurInput.addEventListener("input", () => {
  longueurLabel.textContent = `${longueurInput.value} caractères`;
});

function calculerForce(motDePasse) {
  let score = 0;
  if (motDePasse.length >= 8) score += 20;
  if (/[A-Z]/.test(motDePasse)) score += 20;
  if (/[a-z]/.test(motDePasse)) score += 20;
  if (/[0-9]/.test(motDePasse)) score += 20;
  if (/[^A-Za-z0-9]/.test(motDePasse)) score += 20;
  return score;
}

// Affichage visuel de la force
function afficherForce(force) {
  let couleur = "";
  let texte = "";

  if (force < 40) {
    couleur = "bg-red-500";
    texte = `Faible (${force}/100)`;
  } else if (force < 70) {
    couleur = "bg-yellow-500";
    texte = `Moyen (${force}/100)`;
  } else if (force < 90) {
    couleur = "bg-green-500";
    texte = `Fort (${force}/100)`;
  } else {
    couleur = "bg-blue-500";
    texte = `Très fort (${force}/100)`;
  }

  barreForce.className = `h-2 rounded ${couleur}`;
  barreForce.style.width = `${force}%`;
  texteForce.textContent = `Force : ${texte}`;
}

// Génération du mot de passe
function genererMotDePasse() {
  const longueur = parseInt(longueurInput.value);
  const checkboxes = document.querySelectorAll("input[type='checkbox']");
  
  let caracteres = "";
  if (checkboxes[0].checked) caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (checkboxes[1].checked) caracteres += "abcdefghijklmnopqrstuvwxyz";
  if (checkboxes[2].checked) caracteres += "0123456789";
  if (checkboxes[3].checked) caracteres += "!@#$%";

  if (!caracteres) {
    alert("Veuillez sélectionner au moins une option !");
    return;
  }

  let motDePasse = "";
  for (let i = 0; i < longueur; i++) {
    motDePasse += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
  }

  const force = calculerForce(motDePasse);
  afficherForce(force);

  const date = new Date().toLocaleDateString("fr-FR");
  motsDePasse.push({ site: document.getElementById("site").value || "—", motDePasse, date, force });

  afficherMotsDePasse();
}
function afficherMotsDePasse() {
  const listeHTML = motsDePasse.map((item, index) => {
    let couleurForce = item.force >= 80 ? "text-green-500" : item.force >= 50 ? "text-yellow-500" : "text-red-500";
    return `
      <div class="bg-white border rounded-lg p-3 mt-3 flex justify-between items-center">
        <div>
          <p class="font-bold">${item.motDePasse}</p>
          <p class="text-sm text-gray-500">Créé le ${item.date}</p>
          <p class="text-sm ${couleurForce}">Force: ${item.force}/100</p>
        </div>
        <div class="flex gap-2">
          <button onclick="copierMdp('${item.motDePasse}')" class="bg-green-500 text-white px-3 py-1 rounded">Copier</button>
          <button onclick="supprimerMdp(${index})" class="bg-red-500 text-white px-3 py-1 rounded">Supprimer</button>
        </div>
      </div>
    `;
  }).join("");

  const listeContainer = document.getElementById("liste-mots-de-passe");
  listeContainer.innerHTML = listeHTML || `<p class="text-center text-gray-400 mt-4 text-sm">Aucun mot de passe sauvegardé</p>`;

  mettreAJourStats();
}

// Copier un mot de passe
window.copierMdp = function(motDePasse) {
  navigator.clipboard.writeText(motDePasse);
  alert("Mot de passe copié !");
};

// Supprimer un mot de passe
window.supprimerMdp = function(index) {
  motsDePasse.splice(index, 1);
  afficherMotsDePasse();
};


function mettreAJourStats() {
  statsTotal.textContent = motsDePasse.length;
  statsForts.textContent = motsDePasse.filter(m => m.force >= 80).length;
  statsLongueur.textContent = motsDePasse.length ? Math.round(motsDePasse.reduce((sum, m) => sum + m.motDePasse.length, 0) / motsDePasse.length) : 0;
}

// Événement sur le bouton
boutonGenerer.addEventListener("click", genererMotDePasse);
