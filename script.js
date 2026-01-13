//Home-Page
var typed = new Typed("#element", {
  strings: ["Programmer", "Web Developer", "Technophile"],
  loop: true,
  typeSpeed: 50,
  backSpeed: 25,
  backDelay: 500,
});
// Side-Menu
var sidemenu = document.getElementById("sidemenu");
function openmenu() {
  sidemenu.style.right = "0";
}
function closemenu() {
  sidemenu.style.right = "-200px";
}

// About-Tabs
var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname) {
  for (tablink of tablinks) {
    tablink.classList.remove("active-link");
  }
  for (tabcontent of tabcontents) {
    tabcontent.classList.remove("active-tab");
  }
  event.currentTarget.classList.add("active-link");
  document.getElementById(tabname).classList.add("active-tab");
}


// Fetch skills from JSON and display
async function fetchSkills() {
  try {
    const response = await fetch("skills.json"); // make sure path is correct
    const skills = await response.json();
    showSkills(skills);
  } catch (err) {
    console.error("Error fetching skills:", err);
  }
}

// Function to display skills
function showSkills(skills) {
  const skillsContainer = document.getElementById("skillsContainer");
  if (!skillsContainer) return console.error("Skills container not found!");

  skillsContainer.innerHTML = skills
    .map(skill => `
      <div class="bar" style="
          background-color: ${skill.bgColor}; 
          border-radius: 12px; 
          padding: 15px; 
          margin: 8px; 
          display: flex; 
          align-items: center; 
          gap: 12px;
          flex: 1 1 calc(25% - 16px); 
          min-width: 180px;
      ">
        <img src="${skill.icon}" alt="${skill.name}" style="width: 50px; height: 50px;" />
        <span style="color: white; font-weight: bold; font-size: 18px;">${skill.name}</span>
      </div>
    `)
    .join('');
}

// Initialize skills section
fetchSkills();



// Scroll Projects
let scrollContainer = document.querySelector(".work-list");
let backBtn = document.getElementById("backBtn");
let nextBtn = document.getElementById("nextBtn");

scrollContainer.addEventListener("wheel", (evt) => {
  evt.preventDefault();
  scrollContainer.scrollLeft += evt.deltaY;
  scrollContainer.style.scrollBehavior = "auto";
});

nextBtn.addEventListener("click", () => {
  scrollContainer.style.scrollBehavior = "smooth";
  scrollContainer.scrollLeft += 500;
});

backBtn.addEventListener("click", () => {
  scrollContainer.scrollLeft -= 500;
});