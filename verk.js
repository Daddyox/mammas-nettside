// =========================================================
//  ALLE VERKENE TIL OLOEY
//
//  Ett maleri per linje. Rekkefølgen her = rekkefølgen på siden
//  (lest fra venstre mot høyre, øverst først).
//  Målene brukes til å vise hvert maleri i sin riktige form.
//
//    fil      filnavnet i mappen "bilder", f.eks. "oloey-01.jpg"
//             ("" = vis en plassholder til bildet er klart)
//    bredde   bredde i cm
//    hoyde    høyde i cm   (siden viser målene som høyde × bredde,
//                           slik kunstverdenen gjør)
//
//  Valgfritt (kan legges til på hvert maleri):
//    aar: 2024                    →  årstall
//    teknikk: "Olje på lerret"    →  teknikk
//    pris: 12000                  →  viser "kr 12 000" under maleriet
//    solgt: true                  →  viser "Solgt" i stedet for pris
//
//  Originalfotoene (fra telefonen) ligger i "bilder-malerier"
//  – IMG_E5066 osv. Nummeret står i kommentaren bak hver linje.
// =========================================================

// Hvordan titlene skal vises (maleriene har bevisst ingen navn):
//   "uten-tittel"  →  Uten tittel XII
//   "nummer"       →  Nr. 12
//   "ingen"        →  bare årstall, teknikk og mål
const TITTELTYPE = "uten-tittel";

// FYLL INN: årstall og teknikk når mamma har fortalt dem
const VERK = [
  { fil: "oloey-01.jpg", bredde: 140, hoyde: 120 }, // IMG_E5066 – SJEKK MÅL (fotoet tyder på ca. 160 × 120)
  { fil: "oloey-02.jpg", bredde: 130, hoyde: 130 }, // IMG_E5067
  { fil: "oloey-03.jpg", bredde: 40,  hoyde: 30  }, // IMG_E5068
  { fil: "oloey-04.jpg", bredde: 40,  hoyde: 50  }, // IMG_E5069 – SJEKK MÅL (fotoet tyder på ca. 40 × 60)
  { fil: "oloey-05.jpg", bredde: 200, hoyde: 100 }, // IMG_E5070
  { fil: "oloey-06.jpg", bredde: 50,  hoyde: 40  }, // IMG_E5071
  { fil: "oloey-07.jpg", bredde: 100, hoyde: 150 }, // IMG_E5072
  { fil: "oloey-08.jpg", bredde: 60,  hoyde: 40  }, // IMG_E5074
  { fil: "oloey-09.jpg", bredde: 70,  hoyde: 120 }, // IMG_E5075
  { fil: "oloey-10.jpg", bredde: 130, hoyde: 130 }, // IMG_E5076
  { fil: "oloey-11.jpg", bredde: 70,  hoyde: 140 }, // IMG_E5077
  { fil: "oloey-12.jpg", bredde: 130, hoyde: 100 }, // IMG_E5078
  { fil: "oloey-13.jpg", bredde: 70,  hoyde: 170 }, // IMG_E5079
  { fil: "oloey-14.jpg", bredde: 90,  hoyde: 90  }, // IMG_E5080
  { fil: "oloey-15.jpg", bredde: 120, hoyde: 100 }, // IMG_E5081
  { fil: "oloey-16.jpg", bredde: 70,  hoyde: 100 }, // IMG_E5084
  { fil: "oloey-17.jpg", bredde: 100, hoyde: 100 }, // IMG_E5085
  { fil: "oloey-18.jpg", bredde: 130, hoyde: 130 }, // IMG_E5086
  { fil: "oloey-19.jpg", bredde: 40,  hoyde: 30  }, // IMG_E5089
  { fil: "oloey-20.jpg", bredde: 30,  hoyde: 30  }, // IMG_E5090
  { fil: "oloey-21.jpg", bredde: 50,  hoyde: 40  }, // IMG_E5091
  { fil: "oloey-22.jpg", bredde: 130, hoyde: 100 }, // IMG_E5092
  { fil: "oloey-23.jpg", bredde: 160, hoyde: 120 }, // IMG_E5093
  { fil: "oloey-24.jpg", bredde: 154, hoyde: 90  }, // IMG_E5094
];
