// @ts-nocheck
const restaurants = [
  {
    id: 1,
    name: "Le Sans Gluten Paris",
    cuisine: "Français",
    safety: "Or",
    desc: "Cuisine dédiée, certifiée AFDIAG.",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=220&fit=crop",
    city: "Paris",
  },
  {
    id: 2,
    name: "Pizza Free Paris",
    cuisine: "Italien",
    safety: "Argent",
    desc: "Pâtes sans gluten fraîches.",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=220&fit=crop",
    city: "Paris",
  },
  {
    id: 3,
    name: "Bouchon Safe Lyon",
    cuisine: "Français",
    safety: "Or",
    desc: "Tradition lyonnaise sans gluten.",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=220&fit=crop",
    city: "Lyon",
  },
  {
    id: 4,
    name: "Asia Safe Lyon",
    cuisine: "Asiatique",
    safety: "Bronze",
    desc: "Sushis vegan sans gluten.",
    img: "https://images.unsplash.com/photo-1579586140626-3ffec2d86bf8?w=400&h=220&fit=crop",
    city: "Lyon",
  },
  {
    id: 5,
    name: "Marseille Veggie",
    cuisine: "Végétarien",
    safety: "Argent",
    desc: "Bouillabaisse adaptée sans gluten.",
    img: "https://images.unsplash.com/photo-1546833999-10a71bfed73d?w=400&h=220&fit=crop",
    city: "Marseille",
  },
  {
    id: 6,
    name: "Veggie Bordeaux Pro",
    cuisine: "Végétarien",
    safety: "Or",
    desc: "Certification pro cœliaque.",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=220&fit=crop",
    city: "Bordeaux",
  },
  {
    id: 7,
    name: "Lille Gluten Free",
    cuisine: "Français",
    safety: "Argent",
    desc: "Carbonnade flamande sans gluten.",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=220&fit=crop",
    city: "Lille",
  },
  {
    id: 8,
    name: "Toulouse Vegan",
    cuisine: "Végétarien",
    safety: "Bronze",
    desc: "Cassoulet végétarien safe.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=220&fit=crop",
    city: "Toulouse",
  },
  {
    id: 9,
    name: "Nice Italo-Free",
    cuisine: "Italien",
    safety: "Or",
    desc: "Pâtes niçoises sans gluten.",
    img: "https://images.unsplash.com/photo-1621996346565-e3adc6530e85?w=400&h=220&fit=crop",
    city: "Nice",
  },
  {
    id: 10,
    name: "Nantes Safe Eat",
    cuisine: "Français",
    safety: "Argent",
    desc: "Crêpes bretonnes sans gluten.",
    img: "https://images.unsplash.com/photo-1579873602534-17a414b6d98f?w=400&h=220&fit=crop",
    city: "Nantes",
  },
];

const list = document.getElementById("restaurantsList");
const search = document.getElementById("searchInput");
const geo = document.getElementById("geoBtn");
const cuisineF = document.getElementById("cuisineFilter");
const safetyF = document.getElementById("safetyFilter");
const map = document.getElementById("mapPlaceholder");
const themeBtn = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const body = document.body;

function render(restos) {
  list.innerHTML = "";
  if (restos.length === 0) {
    list.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #64748b;">Aucun restaurant trouvé 😔 Essayez autre chose !</p>';
    return;
  }
  restos.forEach((r) => {
    const card = document.createElement("div");
    card.className = "card-modern";
    card.innerHTML = `
            <img src="${r.img}" alt="${r.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=220&fit=crop'">
            <div class="safety-badge badge-${r.safety.toLowerCase()}">${r.safety}</div>
            <div class="card-content">
                <div class="card-title">${r.name}</div>
                <p>${r.cuisine} • ${r.city} • ${r.desc}</p>
            </div>
        `;
    list.appendChild(card);
  });
}

function filter() {
  const term = search.value.toLowerCase().trim();
  const cuisineVal = cuisineF.value;
  const safetyVal = safetyF.value;

  const filtered = restaurants.filter((r) => {
    // Recherche texte (nom + ville)
    const matchesSearch =
      term === "" ||
      r.name.toLowerCase().includes(term) ||
      r.city.toLowerCase().includes(term) ||
      r.desc.toLowerCase().includes(term);

    // Filtre cuisine EXACT (corrigé !)
    const matchesCuisine =
      cuisineVal === "Toute cuisine" || r.cuisine === cuisineVal;

    // Filtre sécurité EXACT
    const matchesSafety =
      safetyVal === "Tous niveaux" || r.safety === safetyVal;

    return matchesSearch && matchesCuisine && matchesSafety;
  });

  render(filtered);
}

// Back to Top
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});
backToTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Événements
geo.onclick = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      () => {
        alert("✅ Position détectée ! Voici les restos proches (mock).");
        map.style.display = "block";
        // Mock filtre "proches" (villes courantes)
        cuisineF.value = "Français";
        safetyF.value = "Or";
        filter();
      },
      () => alert("❌ Activez la géolocalisation."),
    );
  }
};

themeBtn.onclick = () => {
  body.classList.toggle("dark-theme");
  themeBtn.textContent = body.classList.contains("dark-theme") ? "☀️" : "🌙";
};

search.oninput = filter;
cuisineF.onchange = filter;
safetyF.onchange = filter;

// Reset filtres si "Toute"/"Tous"
cuisineF.onchange = () => {
  if (cuisineF.value === "Toute cuisine") search.value = "";
  filter();
};
safetyF.onchange = () => {
  if (safetyF.value === "Tous niveaux") search.value = "";
  filter();
};

// Init
render(restaurants);
