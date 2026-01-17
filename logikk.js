const tekstElement = document.getElementById("tekst");
const valgKnapper = document.getElementById("valg-knapper");

function startSpill() {
  visScene(scene1);
}

function visScene(scene) {
  tekstElement.innerText = scene.tekst;
  valgKnapper.innerHTML = "";

  scene.valg.forEach(valg => {
    const knapp = document.createElement("button");
    knapp.innerText = valg.tekst;
    knapp.onclick = () => visScene(valg.neste);
    valgKnapper.appendChild(knapp);
  });
}

// SCENER
const scene1 = {
  tekst: "Du våkner i en mystisk skog. Det er morgengry, og du hører fugler i det fjerne. Du må finne veien ut. Hva gjør du?",
  valg: [
    { tekst: "Gå mot elva 🌊", neste: null },
    { tekst: "Følg den mørke stien 🌲", neste: null },
    { tekst: "Klatre opp i et tre 🌳", neste: null }
  ]
};

const scene2 = {
  tekst: "Du følger elva og finner et sted der vannet er grunt. Du kan prøve å krysse, eller gå langs elva.",
  valg: [
    { tekst: "Kryss elva 🏞️", neste: null },
    { tekst: "Følg elva videre 🌾", neste: null },
    { tekst: "Gå tilbake til start ↩️", neste: scene1 }
  ]
};

const scene3 = {
  tekst: "Den mørke stien fører deg til en hule. Det lukter rart her inne...",
  valg: [
    { tekst: "Gå inn i hulen 🕳️", neste: null },
    { tekst: "Snur og går tilbake 🏃", neste: scene1 },
    { tekst: "Klatre opp på en stein for å se deg rundt 🪨", neste: null }
  ]
};

const scene4 = {
  tekst: "Fra toppen av treet ser du røyk i det fjerne — kanskje fra et bål! Kanskje det er folk der?",
  valg: [
    { tekst: "Klatre ned og gå mot røyken 🔥", neste: null },
    { tekst: "Se i motsatt retning 🌄", neste: null },
    { tekst: "Bli i treet litt til 🌿", neste: null }
  ]
};

// Hendelser
const sceneElvKryss = {
  tekst: "Du prøver å krysse elva, men strømmen er for sterk! Du mister fotfestet og må svømme tilbake — våt, men i live.",
  valg: [{ tekst: "Gå tilbake til elvebredden 🌊", neste: scene2 }]
};

const sceneElvVidere = {
  tekst: "Du følger elva, og plutselig åpner skogen seg! Du ser en vei og et skilt mot landsbyen. Du har funnet veien ut! 🏆",
  valg: [{ tekst: "Spill igjen 🔁", neste: scene1 }]
};

const sceneHule = {
  tekst: "Du går inn i hulen... og møter et stort bjørnebrøl! 🐻 Du løper ut igjen alt du kan, men du er på feil vei!",
  valg: [{ tekst: "Start på nytt 🔁", neste: scene1 }]
};

const sceneStein = {
  tekst: "Fra steinen ser du en lysning lenger borte! Kanskje det er veien ut?",
  valg: [
    { tekst: "Gå mot lysningen ☀️", neste: sceneElvVidere },
    { tekst: "Gå tilbake til stien 🌲", neste: scene3 }
  ]
};

const sceneRøyk = {
  tekst: "Du følger røyken og finner et bål — men ingen mennesker. Du ser en sti videre nordover.",
  valg: [
    { tekst: "Følg stien nordover 🧭", neste: sceneElvVidere },
    { tekst: "Sitt ved bålet og hvile 🔥", neste: null }
  ]
};

const sceneHvile = {
  tekst: "Du setter deg ved bålet og kjenner varmen. Du sovner... Når du våkner er bålet kaldt og natten mørk. Du må begynne på nytt. 🌙",
  valg: [{ tekst: "Start på nytt 🔁", neste: scene1 }]
};

const sceneSeBort = {
  tekst: "Du ser i motsatt retning og oppdager en mørk skygge som rører på seg. Det er et villsvin! 🐗",
  valg: [{ tekst: "Løp vekk fort! 🏃", neste: scene1 }]
};

const sceneTreet = {
  tekst: "Du sovner i treet og våkner når det er mørkt. Nå finner du ikke veien ned igjen... 🌙",
  valg: [{ tekst: "Start på nytt 🔁", neste: scene1 }]
};

// Koble sammen
scene1.valg[0].neste = scene2;
scene1.valg[1].neste = scene3;
scene1.valg[2].neste = scene4;

scene2.valg[0].neste = sceneElvKryss;
scene2.valg[1].neste = sceneElvVidere;

scene3.valg[0].neste = sceneHule;
scene3.valg[2].neste = sceneStein;

scene4.valg[0].neste = sceneRøyk;
scene4.valg[1].neste = sceneSeBort;
scene4.valg[2].neste = sceneTreet;

sceneRøyk.valg[1].neste = sceneHvile;

// Start spillet
startSpill();
