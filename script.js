const skills = [
  { name: "HTML", theme: "Développement Web" },
  { name: "CSS", theme: "Développement Web" },
  { name: "JavaScript", theme: "Développement Web" },
  { name: "Responsive design", theme: "Développement Web" },
  { name: "SQL", theme: "Bases de données" },
  { name: "Modélisation relationnelle", theme: "Bases de données" },
  { name: "Jointures", theme: "Bases de données" },
  { name: "Indexation", theme: "Bases de données" },
  { name: "Python", theme: "Programmation" },
  { name: "Programmation orientée objet", theme: "Programmation" },
  { name: "Structures de données", theme: "Programmation" },
  { name: "Git", theme: "Outils et bonnes pratiques" },
  { name: "Tests unitaires", theme: "Outils et bonnes pratiques" },
  { name: "Clean code", theme: "Outils et bonnes pratiques" }
];

// Selection des éléments DOM
const skillsList = document.querySelector('.skills-list');
const form = document.querySelector('form');
const input = document.querySelector('#skill-name');

// Fonction d'affichage
function displaySkills() {
  skillsList.innerHTML = '';
  
  skills.forEach(function(skill) {
    const li = document.createElement('li');
    li.textContent = skill.name;
    skillsList.appendChild(li);
  });
}

// Fonction d'ajout
function addSkill(event) {
  event.preventDefault();
  
  const skillName = input.value.trim();
  
  if (skillName === '') {
    alert('Veuillez entrer un nom de skill');
    return;
  }
  
  const skillExists = skills.some(skill => 
    skill.name.toLowerCase() === skillName.toLowerCase()
  );
  
  if (skillExists) {
    alert('Cette skill existe déjà !');
    return;
  }
  
  // Ajout
  skills.push({name: skillName});
  
  // Mise à jour
  displaySkills();
  input.value = '';
}

// Initialisation
displaySkills();
form.addEventListener('submit', addSkill);