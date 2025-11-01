// Changer de style au clic
const btnColor = document.getElementById('changeColorBtn');
const targetDiv = document.getElementById('colorDiv');

const colors = ['#fde68a', '#c81583ff', '#85a8d2ff'];
let colorIndex = 0;
btnColor.addEventListener('click', 
     function() {
     targetDiv.style.backgroundColor = colors[colorIndex];
     colorIndex = (colorIndex + 1) % colors.length;
     }
);

//Afficher / Masquer le texte
const toggleBtn = document.getElementById('toggleBtn');
const myParagraph = document.getElementById('myParagraph');

toggleBtn.addEventListener('click', 
     function()  {
          if (myParagraph.style.display === 'none') {
             myParagraph.style.display = ''; // On le réaffiche
             toggleBtn.textContent = 'Masquer';  
          } else {
               myParagraph.style.display = 'none'; // On le cache
               toggleBtn.textContent = 'Afficher'; 
          }
     }
);

// Formulaire
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (event) => {
     event.preventDefault(); // Empeche l'envoi automatique du formulaire
     const name = document.getElementById('name').value.trim(); 
     const email = document.getElementById('email').value.trim();
     if (name && email) {
          formMessage.textContent = `Merci ${name}, ton formulaire a été envoyé avec succès !`;
          formMessage.style.color = 'green';
          contactForm.reset(); //  Réinitialise les champs du formulaire
     } else {
          formMessage.textContent = 'Veuillez remplir tous les champs.';
          formMessage.style.color = 'red';
     }
}
);

// Calculateur
const display = document.getElementById('display');

// Ajoute une valeur (chiffre ou opérateur) à l’écran
function appendValue(value) {
    display.value += value;
}

// Efface tout l’écran
function clearDisplay() {
    display.value = '';
}

// Supprime le dernier caractère
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Évalue l’expression (ex: "5+9")
function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Erreur';
    }
}

// Carousel d'images
const images = [
    "c:\Users\Safae\Downloads\paysage-naturel-avec-vue-sur-la-plage.jpg",
    "c:\Users\Safae\Downloads\studio-dekorasyon-vngzm4P2BTs-unsplash.jpg",
];
let index = 0;

function showImage() {
    const img = document.getElementById('carouselImage');
    img.src = images[index];
}

function nextImage() {
    index = (index + 1) % images.length;
    showImage();
}

function prevImage() {
    index = (index - 1 + images.length) % images.length;
    showImage();
}

// Menu déroulant animé
function toggleMenu() {
    const menuList = document.getElementById('menuList');
    if (menuList.style.display === 'block') {
        menuList.style.display = 'none';
    } else {
        menuList.style.display = 'block';
    }
}

// Timer en temps réel
let seconds = 0;
const timer = document.getElementById('timer');

setInterval(() => {
    seconds++;
    timer.textContent = seconds;
}, 1000);

// Evénements de souris
const souris = document.getElementById('souris');
souris.addEventListener('mouseover', 
     function() {
          souris.style.backgroundColor = '#791543';   
     }
);
souris.addEventListener('mouseout', 
     function() {
          souris.style.backgroundColor = '#205811ff';   
     }
);

// To-do list interactive
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// créer un élément de tâche et l'ajouter à la liste
function createTaskItem(text) {
  const li = document.createElement('li');
  li.className = 'task-item';

  const span = document.createElement('span');
  span.className = 'text';
  span.textContent = text;

  // bouton "fait"
  const doneBtn = document.createElement('button');
  doneBtn.textContent = 'Fait';
  doneBtn.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // bouton "supprimer"
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Supprimer';
  delBtn.addEventListener('click', () => {
    li.remove();
  });
  li.appendChild(span);
  li.appendChild(doneBtn);
  li.appendChild(delBtn); // Assemble l'élément

  return li;
}

// ajout via le bouton
addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return; // ne rien faire si vide
  const item = createTaskItem(text); // Créer l'item
  taskList.appendChild(item); // Ajouter l'item à la liste
  taskInput.value = ''; // Vider le champ de saisie
  taskInput.focus(); // Remet le focus dans le champ
});

// ajout par touche Enter
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTaskBtn.click();
  }
});

// Modale de notification
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const myModal = document.getElementById('myModal');

function openModal() {
  myModal.classList.add('open');
  myModal.setAttribute('aria-hidden', 'false');
  // verrouille le focus — place le focus sur le bouton fermer
  closeModalBtn.focus();
  // empêcher scroll du body quand modale ouverte
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  myModal.classList.remove('open');
  myModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  openModalBtn.focus(); // remettre le focus sur le bouton d'ouverture
}

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
// fermer au clic hors du contenu (overlay)
myModal.addEventListener('click', (e) => {
  if (e.target === myModal) closeModal();
});

// fermer avec la touche Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && myModal.classList.contains('open')) {
    closeModal();
  }
});

// Filtrage du tableau
const searchInput = document.getElementById('searchInput');
const products = Array.from(document.querySelectorAll('#productList .product'));

// écoute sur l'input pour filtrer en temps réel
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  // Pour chaque produit, on lit son texte
  products.forEach(li => {
    const text = li.textContent.toLowerCase();
    if (text.includes(q)) {
      li.classList.remove('hidden');
    } else {
      li.classList.add('hidden');
    }
  });
});

// 12. Responsive Page avec JS
// Sélectionne le conteneur
const container = document.getElementById("container");

// Fonction qui adapte le style selon la largeur
function adjustLayout() {
  if (window.innerWidth < 600) {
    container.style.flexDirection = "column"; // Empile les blocs
  } else {
    container.style.flexDirection = "row"; // Les remet en ligne
  }
}

// Exécuter au chargement
adjustLayout();

// Écouter quand on redimensionne la fenêtre
window.addEventListener("resize", adjustLayout);

// 13. Barre de progression
const bar = document.getElementById("progress-bar");
const button = document.getElementById("start-btn");

button.addEventListener("click", function() {
  let width = 0; // Valeur initiale (0%)
  // Exécute le code toutes les 50 ms
  const interval = setInterval(() => {
    if (width >= 100) {
      clearInterval(interval); // Stope l'animation à 100%
    } else {
      width++;
      bar.style.width = width + "%"; // Met à jour visuellement la barre
    }
  }, 50);
});

// 14. Drag and Drop
const item = document.getElementById("item");
const target = document.getElementById("target");

// Quand on commence à déplacer
item.addEventListener("dragstart", e => {
  e.dataTransfer.setData("text", e.target.id);
});

// Quand on passe sur la zone de dépôt
target.addEventListener("dragover", e => {
  e.preventDefault(); // Autorise le drop
});

// Quand on lâche dans la zone
target.addEventListener("drop", e => {
  e.preventDefault();
  const id = e.dataTransfer.getData("text");
  const draggedItem = document.getElementById(id);
  target.appendChild(draggedItem);
});

// 15. Thème clair/sombre
// Sélectionne le bouton et la section
const bouton = document.getElementById('toggle-theme');
const section = document.getElementById('zoneTheme');

// Vérifie si un thème est enregistré dans le stockage local
if (localStorage.getItem('themeSection') === 'dark') {
  section.classList.add('dark');
}

// Quand on clique sur le bouton :
bouton.addEventListener('click', () => {
  // Alterne la classe sombre sur la section
  section.classList.toggle('dark');

  // Sauvegarde la préférence dans le localStorage
  if (section.classList.contains('dark')) {
    localStorage.setItem('themeSection', 'dark');
  } else {
    localStorage.setItem('themeSection', 'light');
  }
});











    
