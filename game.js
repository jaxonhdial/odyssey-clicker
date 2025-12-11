/* ================================
   GLOBAL STATE
================================== */

let mcPoints = 0;
let sceneIndex = 0;

/* Track Passive CPS (for display) */
let passiveCPS = 0;

/* Multiplier doubles each scene */
function getSceneMultiplier() {
  return Math.pow(2, sceneIndex); 
  // Book 9 (sceneIndex 0) → 1×
  // Book 10 (sceneIndex 1) → 2×
  // Book 11 (sceneIndex 2) → 4×
}

/* ================================
   UPGRADE LIST
================================== */

const upgrades = [
  {name: "Water Jugs", baseCost: 10, count: 0, cps: 0.1},
  {name: "Small Ladder", baseCost: 250, count: 0, cps: 0.5},
  {name: "Big Ladder", baseCost: 1000, count: 0, cps: 2},
  {name: "Speakers", baseCost: 2500, count: 0, cps: 5},
  {name: "Metronome", baseCost: 10000, count: 0, cps: 10},
];

/* ================================
   SCENE SUMMARIES
================================== */

let book9Summary = "\tAfter a Greek victory in the Trojan War, Odysseus left Troy to return to his home in Ithica, but the tides turned fast. An unexpected stop in the Land of the Cicones led to lots of violence with several deaths before escaping. Storms once again blew Odysseus’ ship off course for weeks until he landed on the island of the Lotus Eaters, where the Lotus fruit made sailors forget home. Odysseus dragged his men back to his ships to save their nostos, or homecoming. \n\tAfter more unfortunate winds, the crew landed in the Land of the Cyclopes. Odysseus expected xenia, the Greek concept for guest-friendship or hospitality, from the Cyclops, Polyphemus, but instead lost two of his men for the Cyclops’ meal. Odysseus blinded him and got away with it by calling himself “Outis” or “Noman” which tricked the Cyclopes and later escaped Polyphemus’ home tied under an abnormally large sheep. As they flee, Odysseus reveals his name to the Cyclops which angers him, and Polyphemus asks his father, Poseidon, to curse his journey home. This directly causes the misery that Odysseus will experience on the rest of his journey.";

let book9Parallel = "\tBook 9 shows Odysseus and his crew’s earliest challenges on their journey home in the forms of the Cicones, the Lotus Eaters, and Polyphemus. Our version came during Band Week with long marching rehearsals, extra meetings, intimidating tasks, and lots of pressure. \n\tSome of Odysseus’ men were killed in this first wave of adversity just like how we lost several members of KKY to audition cuts. Thoughts began forming of quitting the process (due to the Lotus Fruit, no doubt), but we pushed through regardless. The desire for the benefits KKY brings was strong, “So we sailed on, with sorrow in our hearts, glad to survive, but grieving for our friends” (Od. 565-6).";

let book10Summary = "\tAfter escaping the Cyclopes, Odysseus reaches the floating island of the wind god Aeolus who gives him a bag containing all the storms to ensure a smooth journey home. Odysseus tried to stay awake at the wheel, but when he inevitably fell asleep, his jealous crew wanted to take some of the treasure that he had collected. They unknowingly open the wind bag and blow the ships all the way back to Aeolus’ island. This time, Aeolus is much less helpful. \n\tWith new unfavorable winds, they arrive at the island of the Laestrygonians, giant cannibals who destroy all the ships and killed all of the crew except for Odysseus’ own ship who managed to escape. With only one ship remaining, Odysseus reaches Circe’s island, where the witch transforms part of the crew into pigs. Hermes gives Odysseus an antidote called Moly (or in EPIC: The Musical, Holy Moly) to resist Circe’s magic. Circe is excited to meet Odysseus after hearing stories about him from Hermes, and decides to help Odysseus by telling him to visit the prophet, Tiresias. The only problem is Tiresias is dead and in the Underworld.";

let book10Parallel = "\tBook 10 shows how reputation and support can change how others treat you. When Circe first meets Odysseus, “she mixed a drink for [him], [added] the drug—she hoped to do [him] harm” (Od. 10.316-7). However, as soon as she figures out that Hermes’ stories were about Odysseus, her attitude completely flips, and she becomes very supportive of Odysseus. \n\tIn KKY and LHB more broadly, we see similar dynamics. Actives and Upper Classmen positive words and guidance can shape how others are treated and viewed. Circe’s change reminds us to speak well of others and support them because our encouragement can open doors and build trust.";

let book11Summary = "\tIn an attempt to visit the prophet, Tiresias, Odysseus performs a nekyia, a necromancy ritual, where he encounters Elpenor (a fallen crew member), Anticleia (his mother), and finally Tiresias who tells Odysseus to not kill Helios’ (the sun god) cattle or else his entire crew will die (Unfortunately his crew may later kill said cattle and well…). Before leaving, he also meets famous Greek heroes, including Agamemnon, Achilles, and Ajax, as well as heroic women such as Megara (shout out Disney’s Hercules!). ";

let book11Parallel = "\tIn Book 11, Odysseus meets shades of the dead who offer guidance and insight for him on his journey. Our football game against Sam Houston State University was Alumni Weekend, which is our own version of this experience. We reconnect with past members and friends, along with trailblazers of our organization and individual sections who have stories that make up our own mythology. Learning about the history of KKY and the origin stories of traditions within our sections helps us continue these traditions long into the future."

let book12Summary = "\tAfter finishing his meeting with the dead, Odysseus spends one last night feasting with Circe and hearing her warnings of what’s to come before sailing toward new dangers. First come the Sirens who are deadly singers whose beautiful songs lure sailors to their doom. Odysseus has his crew plug their ears with wax and tie him to the mast, so he can listen safely without throwing himself overboard. \n\tNext, the crew must choose between Scylla, a six-headed monster who has never left a sailor unharmed, or Charybdis, a whirlpool that would swallow the whole ship. Odysseus heeds Circe’s advice and chooses Scylla, losing six men but saving the ship. They reach Thrinacia, home of Helius’ cattle, and despite strict warnings not to touch them from the prophet, Tiresias, Eurylochus, a \“self-assertive member of Odysseus’ crew\" (Glossary) convinces the starving men that they need to eat, so they kill the cattle. Helius asks for Zeus to punish Odysseus’ men for what they’ve done, and Zeus answered, “I will immediately smite their ship with my bright thunderbolt, and smash it up in fragments, all across the wine-dark sea” (Od. 385-7). This kills everyone except Odysseus, who washes onto Calypso’s island alone. \n\tNote: This is the biggest discrepancy, so far in EPIC: The Musical and Homer’s Odyssey. In EPIC, one of the siren’s disguises herself as Odysseus’ wife, Penelope, while Odysseus gains information from her about Scylla. As stated above, in Homer’s Odyssey, Odysseus was tied to the mast listening to the sirens’ songs, and he already knew about Scylla from Circe.";

let book12Parallel = "\tBook 12 opens with Odysseus and his crew sharing one last feast at Circe’s island before departing. This is a perfect example of commensality, the ritual of eating together at the same table (Lecture 5.1). That meal isn’t just about food but also reaffirming trust and unity before facing danger. In the same way, every fun night we had after rehearsal brought us closer. Sitting around a table, sharing stories, and eating together strengthened our bonds and grew us closer together.";

let books5to8and13Summary = "\tAfter seven years on Calypso’s island, Athena finally convinces Zeus to let Odysseus continue his journey home. He builds a raft and sets sail. However, as always, a storm sends him off course, and he lands in Scheria, the land of the Phaeacians. Still protected by Athena, Odysseus is discovered by Princess Nausicaa, who brings him to the palace, and King Alcinous and Queen Arete take great care of him, displaying probably the first, and certainly the best, xenia we’ve seen on Odysseus’ journey so far. \n\tThe King and Queen hold a feast for Odysseus, even without realizing who he is, and the bard Demodocus performs songs about the Trojan War. As Odysseus listens to stories of his own, he’s overwhelmed with emotion and quietly begins to weep before outwardly sobbing to Demodocus’ song about the Trojan Horse. Alcinous presses Odysseus to explain why he’s so upset, and he finally reveals his identity and begins telling the story of his long, difficult journey from Troy that has brought him to the land of the Phaeacians. After finishing his story, the Phaeacians give him plenty of supplies and transport him back to Ithica in his sleep, so he can finally complete his homecoming.";

let books5to8and13Parllel = "\tThe Phaeacians show Odysseus incredible xenia, or hospitality, by welcoming him as a stranger, feeding him, clothing him, and treating him with kindness from the moment he arrived. This is exactly what we strive for in KKY to be friendly, approachable faces to everyone in LHB, whether we know them or not. When we go out of our way to make people feel included, especially the people we don’t know yet, we strengthen the Longhorn Band as a whole.";

let conclusionSummary = "And that’s all for Odysseus’ journey back to Ithica, but he still has a lot of work left to do at home as he reclaims his title as King.";

let conclusionParallel = "We may have finished our MC process, but just like Odysseus, we still have lots left to do. As Actives, we have the opportunity to support the band at all the football games and even see the process from the other side next year. We’ve become so tight as a class and have grown so much as people. I’m excited to see what we all accomplish as Actives, in our careers, and in the rest of our lives.";

const scenes = [
  {
    title: "Book 9",
    audio: "audio/book9.mp3",
    summary: book9Summary,
    parallel: book9Parallel
  },

  {
    title: "Book 10",
    audio: "audio/book10.mp3",
    summary: book10Summary,
    parallel: book10Parallel
  },

  {
    title: "Book 11",
    audio: "audio/book11.mp3",
    summary: book11Summary,
    parallel: book11Parallel
  },

  {
    title: "Book 12",
    audio: "audio/book12.mp3",
    summary: book12Summary,
    parallel: book12Parallel
  },

  {
    title: "Books 5–8 + 13",
    audio: "audio/books5-8-13.mp3",
    summary: books5to8and13Summary,
    parallel: books5to8and13Parllel
  },

  {
    title: "Conclusion",
    audio: "audio/conclusion.mp3",
    summary: conclusionSummary,
    parallel: conclusionParallel
  }
];


/* ================================
   DOM ELEMENTS
================================== */

const clickButton = document.getElementById("clickButton");
const mcPointsDisplay = document.getElementById("mcPointsDisplay");
const sceneTitleDiv = document.getElementById("sceneTitle");
const sceneAudio = document.getElementById("sceneAudio");
const readSummaryBtn = document.getElementById("readSummaryBtn");
const summaryPanel = document.getElementById("summaryPanel");
const summaryBackdrop = document.getElementById("summaryBackdrop");
const summaryText = document.getElementById("summaryText");
const parallelText = document.getElementById("parallelText");
const nextSceneBtn = document.getElementById("nextSceneBtn");
const upgradeButtons = document.getElementById("upgradeButtons");

/* ================================
   BUILD UPGRADE UI
================================== */

upgrades.forEach((u, index) => {
  const btn = document.createElement("button");
  btn.innerHTML = `${u.name} — Cost: ${u.baseCost} — Owned: ${u.count}`;
  btn.onclick = () => buyUpgrade(index);
  upgradeButtons.appendChild(btn);
});

/* ================================
   BUY UPGRADE
================================== */

function buyUpgrade(i) {
  const upg = upgrades[i];
  const cost = Math.floor(upg.baseCost * Math.pow(1.15, upg.count));

  if (mcPoints >= cost) {
    mcPoints -= cost;
    upg.count++;

    upgradeButtons.children[i].innerHTML =
      `${upg.name} — Cost: ${Math.floor(upg.baseCost * Math.pow(1.15, upg.count))} — Owned: ${upg.count}`;

    updateDisplay();
  }
}

/* ================================
   UPDATE DISPLAY
================================== */

function updateDisplay() {
  mcPointsDisplay.textContent =
    `MC Points: ${Math.floor(mcPoints)}  |  Passive: ${passiveCPS.toFixed(1)} / sec`;

  upgrades.forEach((u, i) => {
    const cost = Math.floor(u.baseCost * Math.pow(1.15, u.count));
    upgradeButtons.children[i].disabled = mcPoints < cost;
  });
}

/* ================================
   CLICKER LOGIC (NOW MULTIPLIED)
================================== */

clickButton.onclick = () => {
  mcPoints += 1 * getSceneMultiplier();
  updateDisplay();
};

/* ================================
   PASSIVE POINT GENERATION
   (ALSO MULTIPLIED BY SCENE)
================================== */

setInterval(() => {
  passiveCPS = upgrades.reduce((sum, u) => sum + u.cps * u.count, 0);

  // apply scene multiplier to passive CPS
  mcPoints += (passiveCPS * getSceneMultiplier()) / 10;

  updateDisplay();
}, 100);

/* ================================
   LOAD SCENE
================================== */

function loadScene(i) {
  const s = scenes[i];
  sceneTitleDiv.textContent = s.title;

  readSummaryBtn.disabled = true;
  summaryPanel.style.display = "none";

  sceneAudio.src = s.audio;
  sceneAudio.play();

  sceneAudio.onended = () => {
    readSummaryBtn.disabled = false;
  };
}

/* ================================
   SUMMARY MODAL
================================== */

readSummaryBtn.onclick = () => {
  const s = scenes[sceneIndex];
  summaryText.textContent = s.summary;
  parallelText.textContent = s.parallel;

  summaryPanel.style.display = "block";
  summaryBackdrop.style.display = "block";
};

summaryBackdrop.onclick = () => {
  summaryPanel.style.display = "none";
  summaryBackdrop.style.display = "none";
};

/* Next Scene */
nextSceneBtn.onclick = () => {
  summaryPanel.style.display = "none";
  summaryBackdrop.style.display = "none";

  sceneIndex++;
  if (sceneIndex < scenes.length) {
    loadScene(sceneIndex);
  } else {
    alert("I love you, Odyssey <3");
  }
};

/* ================================
   INITIALIZE
================================== */

loadScene(sceneIndex);
updateDisplay();
