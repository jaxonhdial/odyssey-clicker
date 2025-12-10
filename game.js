let mcPoints = 0;
let sceneIndex = 0;

const upgrades = [
  {name: "Water Jugs", baseCost: 10, count: 0, cps: 1},
  {name: "Small Ladder", baseCost: 50, count: 0, cps: 5},
  {name: "Big Ladder", baseCost: 200, count: 0, cps: 20},
  {name: "Speakers", baseCost: 500, count: 0, cps: 50},
  {name: "Metronome", baseCost: 1000, count: 0, cps: 100},
  
  // New Mystery Pictures
  {name: "Mystery Picture 1", baseCost: 100, count: 0, cps: 0, imageUrl: "images/mystery1.jpeg"},
  {name: "Mystery Picture 2", baseCost: 200, count: 0, cps: 0, imageUrl: "images/mystery2.jpeg"},
  {name: "Mystery Picture 3", baseCost: 300, count: 0, cps: 0, imageUrl: "images/mystery3.jpeg"}
];


/* Book 9 Summary + Parallel */
let book9Summary = "\tAfter a Greek victory in the Trojan War, Odysseus left Troy to return to his home in Ithica, but the tides turned fast. An unexpected stop in the Land of the Cicones led to lots of violence with several deaths before escaping. Storms once again blew Odysseus’ ship off course for weeks until he landed on the island of the Lotus Eaters, where the Lotus fruit made sailors forget home. Odysseus dragged his men back to his ships to save their nostos, or homecoming. \n\tAfter more unfortunate winds, the crew landed in the Land of the Cyclopes. Odysseus expected xenia, the Greek concept for guest-friendship or hospitality, from the Cyclops, Polyphemus, but instead lost two of his men for the Cyclops’ meal. Odysseus blinded him and got away with it by calling himself “Outis” or “Noman” which tricked the Cyclopes and later escaped Polyphemus’ home tied under an abnormally large sheep. As they flee, Odysseus reveals his name to the Cyclops which angers him, and Polyphemus asks his father, Poseidon, to curse his journey home. This directly causes the misery that Odysseus will experience on the rest of his journey.";
let book9Parallel = "\tBook 9 shows Odysseus and his crew’s earliest challenges on their journey home in the forms of the Cicones, the Lotus Eaters, and Polyphemus. Our version came during Band Week with long marching rehearsals, extra meetings, intimidating tasks, and lots of pressure. \n\tSome of Odysseus’ men were killed in this first wave of adversity just like how we lost several members of KKY to audition cuts. Thoughts began forming of quitting the process (due to the Lotus Fruit, no doubt), but we pushed through regardless. The desire for the benefits KKY brings was strong, “So we sailed on, with sorrow in our hearts, glad to survive, but grieving for our friends” (Od. 565-6).";
let book10Summary = "\tAfter escaping the Cyclopes, Odysseus reaches the floating island of the wind god Aeolus who gives him a bag containing all the storms to ensure a smooth journey home. Odysseus tried to stay awake at the wheel, but when he inevitably fell asleep, his jealous crew wanted to take some of the treasure that he had collected. They unknowingly open the wind bag and blow the ships all the way back to Aeolus’ island. This time, Aeolus is much less helpful. \n\tWith new unfavorable winds, they arrive at the island of the Laestrygonians, giant cannibals who destroy all the ships and killed all of the crew except for Odysseus’ own ship who managed to escape. With only one ship remaining, Odysseus reaches Circe’s island, where the witch transforms part of the crew into pigs. Hermes gives Odysseus an antidote called Moly (or in EPIC: The Musical, Holy Moly) to resist Circe’s magic. Circe is excited to meet Odysseus after hearing stories about him from Hermes, and decides to help Odysseus by telling him to visit the prophet, Tiresias. The only problem is Tiresias is dead and in the Underworld.";
let book10Parallel = "\tBook 10 shows how reputation and support can change how others treat you. When Circe first meets Odysseus, “she mixed a drink for [him], [added] the drug—she hoped to do [him] harm” (Od. 10.316-7). However, as soon as she figures out that Hermes’ stories were about Odysseus, her attitude completely flips, and she becomes very supportive of Odysseus. \n\tIn KKY and LHB more broadly, we see similar dynamics. Actives and Upper Classmen positive words and guidance can shape how others are treated and viewed. Circe’s change reminds us to speak well of others and support them because our encouragement can open doors and build trust.";

const scenes = [
  {title: "Book 9", text: "Odysseus fights Cyclops...", audio: "audio/book9.mp3", summary: book9Summary, parallel: book9Parallel},
  {title: "Book 10", text: "Aeolus, Laestrygonians, Circe...", audio: "audio/book10.mp3", summary: book10Summary, parallel: book10Parallel},
  {title: "Book 11", text: "Underworld / Nekyia...", audio: "audio/book11.mp3", summary: "Book 11 summary...", parallel: "Book 11 KKY parallel..."},
  {title: "Book 12", text: "Scylla, Charybdis, Return to Ithaca...", audio: "audio/book12.mp3", summary: "Book 12 summary...", parallel: "Book 12 KKY parallel..."},
  {title: "Books 5-7", text: "Summary of Books 5-7...", audio: "audio/books5-7.mp3", summary: "Books 5-7 summary...", parallel: "Books 5-7 KKY parallel..."},
  {title: "Book 8", text: "Summary of Book 8", audio: "audio/book8.mp3", summary: "Book 8 summary...", parallel: "Book 8 KKY parallel..."},
  {title: "Conclusion", text: "Conclusion...", audio: "audio/conclusion.mp3", summary: "Conclusion summary...", parallel: "Conclusion KKY Parallel..."}
];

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

/* Build Upgrade Buttons */
upgrades.forEach((u, i) => {
  const btn = document.createElement("button");
  btn.textContent = `${u.name} (Cost: ${u.baseCost})`;
  btn.onclick = () => buyUpgrade(i);
  upgradeButtons.appendChild(btn);
});

/* Buy Upgrade */
function buyUpgrade(i) {
  const upg = upgrades[i];
  const cost = Math.floor(upg.baseCost * Math.pow(1.15, upg.count));
  if (mcPoints >= cost) {
    mcPoints -= cost;
    upg.count++;
    updateDisplay();
    upgradeButtons.children[i].textContent =
      `${upg.name} (Cost: ${Math.floor(upg.baseCost * Math.pow(1.15, upg.count))})`;
    
    // If upgrade has imageUrl, trigger download
    if (upg.imageUrl) {
      const a = document.createElement("a");
      a.href = upg.imageUrl;
      a.download = upg.name.replace(/ /g, "_") + ".jpeg";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }
}


/* Update Display */
function updateDisplay() {
  mcPointsDisplay.textContent = `MC Points: ${Math.floor(mcPoints)}`;
  upgrades.forEach((u, i) => {
    const cost = Math.floor(u.baseCost * Math.pow(1.15, u.count));
    upgradeButtons.children[i].disabled = mcPoints < cost;
  });
}

/* Clicker */
clickButton.onclick = () => { mcPoints++; updateDisplay(); };

/* Passive Income */
setInterval(() => {
  let cps = upgrades.reduce((sum, u) => sum + u.cps * u.count, 0);
  mcPoints += cps / 10;
  updateDisplay();
}, 100);

/* Load Scene */
function loadScene(i) {
  const s = scenes[i];
  sceneTitleDiv.textContent = s.title;
  readSummaryBtn.disabled = true;
  sceneAudio.src = s.audio;
  sceneAudio.play();
  sceneAudio.onended = () => { readSummaryBtn.disabled = false; };
}

/* Show Summary as Modal */
readSummaryBtn.onclick = () => {
  const s = scenes[sceneIndex];
  summaryText.textContent = s.summary;
  parallelText.textContent = s.parallel;
  summaryPanel.style.display = "block";
  summaryBackdrop.style.display = "block";
};

/* Hide Summary */
function hideSummary() {
  summaryPanel.style.display = "none";
  summaryBackdrop.style.display = "none";
}

nextSceneBtn.onclick = () => {
  hideSummary();
  sceneIndex++;
  if (sceneIndex < scenes.length) loadScene(sceneIndex);
  else alert("You finished the Odyssey!");
};

/* Close modal on backdrop click */
summaryBackdrop.onclick = hideSummary;

/* Initial Load */
loadScene(sceneIndex);
updateDisplay();
