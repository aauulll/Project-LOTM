// PATHWAYS DATA
const pathways = [
  {
    name: "THE FOOL",
    desc: "The beginning of all journeys.",
    img: "img/fool0.jpg",
  },
  {
    name: "THE MAGICIAN",
    desc: "Master of will and manifestation.",
    img: "img/magician1.jpg",
  },
  {
    name: "THE HIGH PRIESTESS",
    desc: "Keeper of hidden knowledge.",
    img: "img/high priestess2.jpg",
  },
  {
    name: "THE EMPRESS",
    desc: "Symbol of creation and nature.",
    img: "img/empress3.jpg",
  },
  {
    name: "THE EMPEROR",
    desc: "Authority and structure.",
    img: "img/emperor4.jpg",
  },
  {
    name: "THE HIEROPHANT",
    desc: "Tradition and sacred wisdom.",
    img: "img/hierophant5.jpg",
  },
  { name: "THE LOVERS", desc: "Union and choices.", img: "img/lovers6.jpg" },
  {
    name: "THE CHARIOT",
    desc: "Victory through control.",
    img: "img/chariot7.jpg",
  },
  {
    name: "STRENGTH",
    desc: "Inner power and courage.",
    img: "img/strength8.jpg",
  },
  { name: "THE HERMIT", desc: "Solitude and wisdom.", img: "img/hermit9.jpg" },
  {
    name: "WHEEL OF FORTUNE",
    desc: "Cycles and fate.",
    img: "img/wheel of fortune10.jpg",
  },
  { name: "JUSTICE", desc: "Truth and balance.", img: "img/justice11.jpg" },
  {
    name: "THE HANGED MAN",
    desc: "Sacrifice and new perspective.",
    img: "img/hanged man12.jpg",
  },
  {
    name: "DEATH",
    desc: "Endings and transformation.",
    img: "img/death13.jpg",
  },
  {
    name: "TEMPERANCE",
    desc: "Harmony and patience.",
    img: "img/temperance14.jpg",
  },
  {
    name: "THE DEVIL",
    desc: "Bondage and temptation.",
    img: "img/devil15.jpg",
  },
  { name: "THE TOWER", desc: "Sudden destruction.", img: "img/tower16.jpg" },
  { name: "THE STAR", desc: "Hope and guidance.", img: "img/star17.jpg" },
  { name: "THE MOON", desc: "Illusion and fear.", img: "img/moon18.jpg" },
  { name: "THE SUN", desc: "Joy and success.", img: "img/sun19.jpg" },
  {
    name: "JUDGEMENT",
    desc: "Rebirth and awakening.",
    img: "img/judgement20.jpg",
  },
  {
    name: "THE WORLD",
    desc: "Completion and fulfillment.",
    img: "img/world21.jpg",
  },
];

// ==========================================
// INIT LIBRARY CARDS
// ==========================================
const wrapper = document.getElementById("card-wrapper");
let currentIndex = 0;

pathways.forEach((path, index) => {
  const card = document.createElement("div");
  card.className = `sequence-card ${index === 0 ? "active" : ""}`;
  card.onclick = () => {
    selectPath(card, path);
    openModal(path.img);
  };
  card.innerHTML = `<img src="${path.img}" alt="${path.name}" loading="lazy"><div class="card-info"><h3>${path.name}</h3></div>`;
  wrapper.appendChild(card);
});

function selectPath(el, data) {
  document
    .querySelectorAll(".sequence-card")
    .forEach((c) => c.classList.remove("active"));
  el.classList.add("active");

  document.getElementById("selected-path-title").innerText = data.name;
  document.getElementById("selected-path-desc").innerText = data.desc;

  const bg = document.getElementById("dynamic-bg");
  bg.style.opacity = "0";
  bg.style.transform = "scale(1.2)";

  setTimeout(() => {
    bg.style.backgroundImage = `url('${data.img}')`;
    bg.style.backgroundPosition = "50% 20%";
    bg.style.opacity = "0.3";
    bg.style.transform = "scale(1.1)";
  }, 300);
}

function scrollLibrary(dir) {
  const card = wrapper.querySelector(".sequence-card");
  if (!card) return;
  const cardWidth = card.offsetWidth + 16; // 16 = gap
  currentIndex += dir;
  if (currentIndex < 0) currentIndex = 0;
  if (currentIndex > pathways.length - 3) currentIndex = pathways.length - 3;
  wrapper.scrollTo({ left: currentIndex * cardWidth, behavior: "smooth" });
}

// ==========================================
// HOME TAGS SWITCH
// ==========================================
const loreText = document.getElementById("lore-desc");
const tags = document.querySelectorAll(".lore-tag");

const homeLore = {
  "btn-chronicles": `"Di balik kabut sejarah yang terlupakan, terdapat 22 jalur menuju keilahian di mana setiap langkah adalah pertaruhan antara kewarasan dan kekuatan absolut. Pengetahuan adalah kutukan yang manis dan kekuatan selalu menuntut tumbal, memaksa setiap pencari takdir untuk memilih antara menjadi dewa yang bertakhta di atas awan atau hancur menjadi monster tanpa jiwa di kedalaman kegelapan."`,
  "btn-epoch": `"Age of Iron, era di mana umat manusia berjuang di bawah bayang-bayang dewa-dewa sejati. Di balik tirai besi industri, para Beyonder menelusuri 22 jalur terlarang demi mendaki hierarki kekuatan yang menuntut kewarasan sebagai taruhannya—sebuah era transisi di mana kemajuan teknologi hanyalah tabir tipis yang menutupi kengerian mistis dari dimensi yang tak terlihat."`,
};

tags.forEach((tag) => {
  tag.addEventListener("click", function () {
    tags.forEach((t) => t.classList.remove("active"));
    this.classList.add("active");
    loreText.style.opacity = 0;
    setTimeout(() => {
      loreText.innerText = homeLore[this.id];
      loreText.style.opacity = 1;
    }, 350);
  });
});

// ==========================================
// SEQUENCES TABLE
// ==========================================
const fullTableData = [
  // Group: Lord of Mysteries
  {
    name: "The Fool",
    s9: "Seer",
    s8: "Clown",
    s7: "Magician",
    s6: "Faceless",
    s5: "Marionettist",
    s4: "Bizarro Sorcerer",
    s3: "Scholar of Yore",
    s2: "Miracle Invoker",
    s1: "Attendant of Mysteries",
    s0: "Fool",
    ats: "Lord of Mysteries",
    group: "lom",
    first: true,
    span: 3,
  },
  {
    name: "Error",
    s9: "Marauder",
    s8: "Swindler",
    s7: "Cryptologist",
    s6: "Prometheus",
    s5: "Dream Stealer",
    s4: "Parasite",
    s3: "Mentor of Deceit",
    s2: "Trojan Horse of Destiny",
    s1: "Worm of Time",
    s0: "Error",
    group: "lom",
  },
  {
    name: "Door",
    s9: "Apprentice",
    s8: "Trickmaster",
    s7: "Astrologer",
    s6: "Scribe",
    s5: "Traveler",
    s4: "Secrets Sorcerer",
    s3: "Wanderer",
    s2: "Planeswalker",
    s1: "Key of Stars",
    s0: "Door",
    group: "lom",
  },
  // Group: Visionary
  {
    name: "Visionary",
    s9: "Spectator",
    s8: "Telepathist",
    s7: "Psychiatrist",
    s6: "Hypnotist",
    s5: "Dreamwalker",
    s4: "Manipulator",
    s3: "Dream Weaver",
    s2: "Discerner",
    s1: "Author",
    s0: "Visionary",
    ats: "God Almighty",
    group: "ga",
    first: true,
    span: 2,
  },
  {
    name: "Sun",
    s9: "Bard",
    s8: "Light Supplicant",
    s7: "Solar High Priest",
    s6: "Notary",
    s5: "Priest of Light",
    s4: "Unshadowed",
    s3: "Justice Mentor",
    s2: "Lightseeker",
    s1: "White Angel",
    s0: "Sun",
    group: "ga",
  },
  // Remaining pathways
  {
    name: "Sailor",
    s9: "Sailor",
    s8: "Cataclysmic Interrer",
    s7: "Seafarer",
    s6: "Squall",
    s5: "Ocean Singer",
    s4: "Sea King",
    s3: "Calamity Cardinal",
    s2: "Sea Serpent",
    s1: "Catastrophe Cardinal",
    s0: "Tyrant",
    ats: "God of Storms",
    group: "gs",
    first: true,
    span: 1,
  },
  {
    name: "Hunter",
    s9: "Hunter",
    s8: "Provoker",
    s7: "Disciplinary Paladin",
    s6: "Phobio Master",
    s5: "Demon Hunter",
    s4: "Demon Slayer",
    s3: "Dark Guardian",
    s2: "Gloom",
    s1: "Gatekeeper",
    s0: "Inevitability",
    ats: "God of Inevitability",
    group: "gi",
    first: true,
    span: 1,
  },
  {
    name: "Assassin",
    s9: "Assassin",
    s8: "Instigator",
    s7: "Shadow Ascetic",
    s6: "Hidden Blade",
    s5: "Twilight Giant",
    s4: "Soul Assaulter",
    s3: "Servant of Concealment",
    s2: "God of Concealment's Apostle",
    s1: "Concealment Immortal",
    s0: "Moon",
    ats: "God of Night",
    group: "gn",
    first: true,
    span: 1,
  },
  {
    name: "Prisoner",
    s9: "Prisoner",
    s8: "Lunatic",
    s7: "Witch Doctor",
    s6: "Shaman King",
    s5: "Nightmare",
    s4: "Desire Apostle",
    s3: "Blood Cardinal",
    s2: "Blood Emperor",
    s1: "Calamity",
    s0: "Inevitability",
    ats: "Ancient Goddess of Blood",
    group: "agb",
    first: true,
    span: 1,
  },
  {
    name: "Demoness",
    s9: "Demoness",
    s8: "Witch",
    s7: "Desire Apostle",
    s6: "Iridescent Witch",
    s5: "Ghost Fox",
    s4: "Paramour",
    s3: "Siren",
    s2: "Desire",
    s1: "Lust Cardinal",
    s0: "Lust",
    ats: "Primordial Demoness",
    group: "pd",
    first: true,
    span: 1,
  },
  {
    name: "Wheel of Fortune",
    s9: "Listener",
    s8: "Lucky One",
    s7: "Knowledge Warlock",
    s6: "Lucky Fool",
    s5: "Appraiser",
    s4: "Fateweaver",
    s3: "Fate Weaving Sorcerer",
    s2: "Fortune Messenger",
    s1: "Luck Stealer",
    s0: "Wheel of Fortune",
    ats: "Goddess of Fortune",
    group: "gf",
    first: true,
    span: 1,
  },
  {
    name: "Justiciar",
    s9: "Sheriff",
    s8: "Interrogator",
    s7: "Arbiter",
    s6: "Enforcer",
    s5: "Punisher",
    s4: "Justiciar",
    s3: "Iron-Blooded Knight",
    s2: "Paladin of Fate",
    s1: "Red Priest",
    s0: "Justiciar",
    ats: "God of Justice",
    group: "gj",
    first: true,
    span: 1,
  },
  {
    name: "Contender",
    s9: "Warrior",
    s8: "Fighter",
    s7: "Knight",
    s6: "Gladiator",
    s5: "Weapon Master",
    s4: "Dawn Paladin",
    s3: "Light Ascetic",
    s2: "Templar",
    s1: "Angelic",
    s0: "Contender",
    ats: "God of War",
    group: "gw",
    first: true,
    span: 1,
  },
  {
    name: "Darkness",
    s9: "Gravedigger",
    s8: "Corpse Collector",
    s7: "Witch",
    s6: "Scarlet Scholar",
    s5: "Demon",
    s4: "Scarlet Priest",
    s3: "Fallen Angel",
    s2: "Devil",
    s1: "Evil God Apostle",
    s0: "Darkness",
    ats: "Ancient Darkness God",
    group: "adg",
    first: true,
    span: 1,
  },
  {
    name: "White Tower",
    s9: "Arcanist",
    s8: "Linguist",
    s7: "Warlock",
    s6: "Scholar",
    s5: "Elemental Mage",
    s4: "Magic Empiricist",
    s3: "Savant",
    s2: "Wisdom Angel",
    s1: "Knowledge Keeper",
    s0: "White Tower",
    ats: "Goddess of Wisdom",
    group: "gow",
    first: true,
    span: 1,
  },
  {
    name: "Paragon",
    s9: "Ordinary Person",
    s8: "Blessed",
    s7: "Priest",
    s6: "Bishop",
    s5: "Holy Penitent",
    s4: "Faithful Knight",
    s3: "Chosen One",
    s2: "Earth Angel",
    s1: "Archangel",
    s0: "Paragon",
    ats: "Paragon God",
    group: "pg",
    first: true,
    span: 1,
  },
  {
    name: "Abyss",
    s9: "Researcher",
    s8: "Spirit Medium",
    s7: "Warlock",
    s6: "Conjurer",
    s5: "Summoning Master",
    s4: "Godoran",
    s3: "Spiritworld King",
    s2: "Watcher of the Abyss",
    s1: "God of the Abyss",
    s0: "Abyss",
    ats: "Abyss God",
    group: "ag",
    first: true,
    span: 1,
  },
  {
    name: "Mother",
    s9: "Farmer",
    s8: "Planter",
    s7: "Shepherd",
    s6: "Druid",
    s5: "Forest Watcher",
    s4: "Earth Shaman",
    s3: "Wood Elf",
    s2: "Nature's Apostle",
    s1: "Guardian of the Forest",
    s0: "Mother",
    ats: "Earth Mother",
    group: "em",
    first: true,
    span: 1,
  },
  {
    name: "Chaos",
    s9: "Apprentice",
    s8: "Elementalist",
    s7: "Chaos Mage",
    s6: "Abomination",
    s5: "Dragon",
    s4: "Mythical Dragon",
    s3: "Chaos Ancient Dragon",
    s2: "Dragon God Apostle",
    s1: "Dragon God",
    s0: "Chaos",
    ats: "Dragon God",
    group: "dg",
    first: true,
    span: 1,
  },
  {
    name: "Evernight",
    s9: "Sleepless",
    s8: "Midnight Poet",
    s7: "Nightmare",
    s6: "Soul Assaulter",
    s5: "Instigator",
    s4: "Nightmare Bishop",
    s3: "Night Angel",
    s2: "Nightmare Angel",
    s1: "Evernight Bishop",
    s0: "Evernight",
    ats: "Evernight Goddess",
    group: "eg",
    first: true,
    span: 1,
  },
  {
    name: "Harvest",
    s9: "Planter",
    s8: "Harvest Commoner",
    s7: "Gatherer",
    s6: "Sower",
    s5: "Abundant Knight",
    s4: "Harvest Bishop",
    s3: "Earth Deity",
    s2: "Harvest Angel",
    s1: "Harvest Deity",
    s0: "Harvest",
    ats: "Harvest Goddess",
    group: "hg",
    first: true,
    span: 1,
  },
];

function initSequenceTable() {
  const tbody =
    document.getElementById("sequence-tbody") ||
    document.querySelector("tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  fullTableData.forEach((path) => {
    const row = document.createElement("tr");

    let atsCell = "";
    if (path.first) {
      atsCell = `<td rowspan="${path.span || 1}" class="ats-cell">${path.ats}</td>`;
    }

    row.innerHTML = `
      <td class="sticky-col pathway-name">${path.name}</td>
      <td>${path.s9}</td>
      <td>${path.s8}</td>
      <td>${path.s7}</td>
      <td>${path.s6}</td>
      <td>${path.s5}</td>
      <td class="highlight-saint">${path.s4}</td>
      <td class="highlight-saint">${path.s3}</td>
      <td class="highlight-angel">${path.s2}</td>
      <td class="highlight-angel">${path.s1}</td>
      <td class="god-cell">${path.s0}</td>
      ${atsCell}
    `;
    tbody.appendChild(row);
  });
}

initSequenceTable();

// ==========================================
// TAROT CLUB
// ==========================================
const tarotClub = [
  {
    name: "THE FOOL",
    pathwayIcon: "img/fool-symbol.png",
    quote:
      "\u201cI won't lose too much, just myself. There are always some things that are more important than others.\u201d",
    lore: "Klein Moretti is the main protagonist of Lord of Mysteries, and an important side character of Circle of Inevitability. He is also the mysterious leader of the Tarot Club known as The Fool and a Transmigrator who comes from the modern era. He is the 'Blessed' of the Evernight Goddess.",
    image: "img/the-fool.png",
  },
  {
    name: "JUSTICE",
    pathwayIcon: "img/justice-symbol.png",
    quote:
      "\u201cIt's faith towards the Goddess, but for The Fool, it's worship.\u201d",
    lore: "Audrey Hall is a Beyonder of the Spectator Pathway. She is one of the first members of the Tarot Club, codenamed Justice, and later joins the Psychology Alchemists. Her companion partner is Susie. She is a believer in the Evernight Goddess and has adopted the idea of equality for all people.",
    image: "img/justice.png",
  },
  {
    name: "THE HANGED MAN",
    pathwayIcon: "img/tyrant.png",
    quote:
      "\u201cEven Gehrman Sparrow can't stand my singing. How should I act as an Ocean Songster...\u201d",
    lore: "Alger Wilson is a Beyonder of the Sailor Pathway. The Captain of the Blue Avenger that once belonged to the Church of the Lord of Storms. He is one of the first members of the Tarot Club, codenamed The Hanged Man.",
    image: "img/hanged-man.png",
  },
  {
    name: "THE SUN",
    pathwayIcon: "img/sun-symbol.png",
    quote:
      "\u201cSo, I want to be the Sun... When there was a Sun shining over the land, we had never encountered any curse.\u201d",
    lore: "Derrick Berg is a Beyonder of the Bard Pathway. Codename The Sun in the Tarot Club. He was a teenager who lives in the City of Silver, which resides in the Forsaken Land of the Gods.",
    image: "img/sun.png",
  },
  {
    name: "THE MAGICIAN",
    pathwayIcon: "img/door.png",
    quote:
      "\u201cIf only I could understand what the murmurs are saying... I wish to die in the know, and not be buried clueless...\u201d",
    lore: "Fors Wall is a Beyonder of the Apprentice Pathway. Her codename in the Tarot Club is The Magician. She is a bestselling novelist, and good friends with Xio Derecha.",
    image: "img/magician.png",
  },
  {
    name: "THE MOON",
    pathwayIcon: "img/moon.png",
    quote: "\u201cI'm very confident in my intelligence.\u201d",
    lore: "Emlyn White is a Sanguine, a high-ranking deacon in the Harvest Church, and a member of the Tarot Club with the codename The Moon.",
    image: "img/the-moon.png",
  },
  {
    name: "THE HERMIT",
    pathwayIcon: "img/hermit.png",
    quote: "\u201cIs this my destiny, Your majesty?\u201d",
    lore: "Cattleya is one of the 6 Pirate Kings and is a Beyonder of the Mystery Pryer Pathway. Her codename in the Tarot Club is The Hermit. She is one of the ten Pillars of the Moses Ascetic Order.",
    image: "img/the-hermit.png",
  },
  {
    name: "THE STAR",
    pathwayIcon: "img/darkness.png",
    quote: "\u201cHe's overtaken me by leaps and bounds...\u201d",
    lore: "Leonard Mitchell is a captain of the Red Gloves, a division under the Church of the Evernight Goddess, in Backlund diocese.",
    image: "img/star.png",
  },
  {
    name: "JUDGEMENT",
    pathwayIcon: "img/justiciar.png",
    quote:
      "\u201cIf not for this, do you think we can avoid the torrent of fate?\u201d",
    lore: "Xio Derecha is a Beyonder from the Arbiter Pathway. She is a friend of Fors Wall. She is currently a member of the Tarot Club. Her codename is Judgment.",
    image: "img/xio.png",
    offsetY: "-5%",
  },
  {
    name: "THE WORLD",
    pathwayIcon: "img/fool-symbol.png",
    quote:
      "\u201cI wouldn't reject them from giving me money. That's basic courtesy.\u201d",
    lore: "Gehrman Sparrow is a persona used by Klein Moretti, reflecting a side of him that is cautious, ruthless, and highly calculative. He is a member of the Tarot Club, holding the codename The World.",
    image: "img/the-world.png",
    offsetY: "13%",
  },
];

let currentTarotIndex = 0;
let typeTimeout;

function changeMember(direction) {
  const content = document.querySelector(".fog-left");
  const img = document.getElementById("member-img");
  const quoteElem = document.getElementById("member-quote");

  // FADE OUT
  content.classList.add("hidden");
  img.classList.add("hidden");
  clearTimeout(typeTimeout);

  setTimeout(() => {
    // UPDATE INDEX
    currentTarotIndex =
      (currentTarotIndex + direction + tarotClub.length) % tarotClub.length;
    const member = tarotClub[currentTarotIndex];

    img.src = member.image;

    // UPDATE TEKS
    document.getElementById("member-name").innerHTML = member.name.replace(
      " ",
      "<br>",
    );
    document.getElementById("member-lore").innerText = member.lore;
    document.getElementById("member-icon").src = member.pathwayIcon;

    // TYPEWRITER
    if (quoteElem) {
      quoteElem.textContent = "";
      let i = 0;
      const text = member.quote || "";
      function typeWriter() {
        if (i < text.length) {
          quoteElem.textContent += text.charAt(i);
          i++;
          typeTimeout = setTimeout(typeWriter, 28);
        }
      }
      typeWriter();
    }

    // FADE IN
    img.onload = () => {
      img.classList.remove("hidden");
    };

    // Kalau gambar sudah di-cache, onload tidak terpanggil — fallback ini
    if (img.complete) {
      img.classList.remove("hidden");
    }

    content.classList.remove("hidden");
  }, 400);
}

// ==========================================
// MODAL
// ==========================================
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const closeModal = document.getElementById("close-modal");

function openModal(src) {
  modal.style.display = "flex";
  modalImg.src = src;
}

closeModal.onclick = () => (modal.style.display = "none");
modal.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// ==========================================
// CLOSE NAVBAR ON LINK CLICK (Mobile UX)
// ==========================================
document.querySelectorAll("#navbarMenu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navCollapse = document.getElementById("navbarMenu");
    const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
    if (bsCollapse) bsCollapse.hide();
  });
});
