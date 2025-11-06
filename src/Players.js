import React from 'react'
import ph1 from './images/bechir-said.png';
import ph2 from './images/mohamed-sedki-debchi.png';
import ph3 from './images/memmiche.png';
import ph4 from './images/ibrahim-ben-sghaier.jpg';
import ph5 from './images/mokhtar-ifaoui.png';
import ph6 from './images/mohamed-ben-ali.png';
import ph7 from './images/mohamed-amine-ben-hmida.png';
import ph8 from './images/ben-mohamed-aymen.png';
import ph9 from './images/raed-bouchniba.png';

import ph10 from './images/hamza-jlassi.png';
import ph11 from './images/yassine-meriah.png';
import ph12 from './images/mohamed-amine-tougai.png';
import ph13 from './images/aholo.png';
import ph14 from './images/mohamed-derbali.png';
import ph15 from './images/zakariya-ayeb.png';
import ph16 from './images/khalil-gunichi.png';
import ph17 from './images/ouniche.png';//****/ */
import ph18 from './images/houssem-tka.png';
import ph19 from './images/yan-sasse.png';
import ph20 from './images/youssef-blaili.png';
import ph21 from './images/mohamed-derbali.png';
import ph22 from './images/achref-jabri.png';
import ph23 from './images/chiheb-jebeli.png';
import ph24 from './images/kada-zinedine.png';
import ph25 from './images/kassay-maacha.png';
import ph26 from './images/mohamed-mouhli.png';
import ph27 from './images/elias.png';
import ph28 from './images/rodrigo.png';
import ph29 from './images/aziz-khoudhai.png';
import ph30 from './images/ilyess-bouzaine.png'; 
import ph31 from './images/rayene-hamrouni.png';
import ph32 from './images/konate.jpg';
// --- IGNORE ---
// Roster extracted from https://www.est.org.tn/fr/equipe-pro
// image paths point to ./images/<slug>.jpg — place the images in src/images
const Players = [
  { name: 'Bechir Ben Saïd', team: 'EST', nationality: 'Tunisien', jerseyNumber: '32', age: '32', image: ph1 },
  { name: 'Mohamed Sedki Debchi', team: 'EST', nationality: 'Tunisien', jerseyNumber: '26', age: '25', image: ph2  },
  { name: 'Amanallah Memmiche', team: 'EST', nationality: 'Tunisien', jerseyNumber: '1', age: '21', image: ph3  },
  { name: 'Ibrahim Ben Sghaier', team: 'EST', nationality: 'Tunisien', image:  ph4 },
  { name: 'Mokhtar Ifaoui', team: 'EST', nationality: 'Tunisien', jerseyNumber: '16', age: '22', image:  ph5 },
  { name: 'Mohamed Ben Ali', team: 'EST', nationality: 'Tunisien', jerseyNumber: '2', age: '30', image:  ph6 },
  { name: 'Mohamed Amine Ben Hamida', team: 'EST', nationality: 'Tunisien', jerseyNumber: '20', age: '29', image: ph7 },
  { name: 'Aymen Ben Mohamed', team: 'EST', nationality: 'Tunisien', jerseyNumber: '22', age: '30', image: ph8 },
  { name: 'Raed Bouchniba', team: 'EST', nationality: 'Tunisien', jerseyNumber: '13', age: '21', image: ph9 },
  { name: 'Hamza Jlassi', team: 'EST', nationality: 'Tunisien', jerseyNumber: '6', age: '33', image: ph10 },
  { name: 'Yassine Meriah', team: 'EST', nationality: 'Tunisien', jerseyNumber: '5', age: '31', image: ph11 },
  { name: 'Mohamed Amine Tougai', team: 'EST', nationality: 'Algérien', jerseyNumber: '15', age: '25', image: ph12 },
  { name: 'Roger Aholou', team: 'EST', nationality: 'Togolais', jerseyNumber: '18', age: '31', image: ph13 },
  { name: 'Mohamed Wael Derbali', team: 'EST', nationality: 'Franco-tunisien', jerseyNumber: '4', age: '21', image: ph14 },
  { name: 'Zakaria El Ayeb', team: 'EST', nationality: 'Tunisien', jerseyNumber: '17', age: '22', image: ph15 },
  { name: 'Khalil Guennichi', team: 'EST', nationality: 'Tunisien', jerseyNumber: '27', age: '22', image: ph16 },
  { name: 'Onuche Ogbelu', team: 'EST', nationality: 'Nigérian', jerseyNumber: '14', age: '21', image: ph17 },
  { name: 'Houssem Tka', team: 'EST', nationality: 'Tunisien', jerseyNumber: '1', age: '24', image: ph18 },
  { name: 'Yan Sasse', team: 'EST', nationality: 'Brésilien', jerseyNumber: '10', age: '27', image: ph19 },
  { name: 'Youssef Belaïli', team: 'EST', nationality: 'Algérien', jerseyNumber: '11', age: '33', image: ph20 },
  { name: 'Aboubaker Diakité', team: 'EST', nationality: 'Malien', jerseyNumber: '29', age: '18', image: ph21},
  { name: 'Achref Jabri', team: 'EST', nationality: 'Tunisien', jerseyNumber: '19', age: '23', image: ph22 },
  { name: 'Chiheb Jebali', team: 'EST', nationality: 'Tunisien', jerseyNumber: '31', age: '28', image: ph23 },
  { name: 'Zinedine Kada', team: 'EST', nationality: 'Tunisien', jerseyNumber: '28', age: '19', image: ph24 },
  { name: 'Koussay Maacha', team: 'EST', nationality: 'Tunisien', jerseyNumber: '30', age: '17', image: ph25 },
  { name: 'Mohamed Mouhli', team: 'EST', nationality: 'Belge', jerseyNumber: '33', age: '26', image: ph26 },
  { name: 'Elias Mokwana', team: 'EST', nationality: 'Sud-Africain', jerseyNumber: '24', age: '25', image:ph27 },
  { name: 'Rodrigo Rodrigues', team: 'EST', nationality: 'Brésilien', jerseyNumber: '9', age: '28', image: ph28 },
  { name: 'Aziz Koudhai', team: 'EST', nationality: 'Tunisien', jerseyNumber: '35', age: '20', image: ph29 },
  { name: 'Ilyess Bouzaiene', team: 'EST', nationality: 'Tunisien-Suédois', jerseyNumber: '25', age: '27', image: ph30 },
  { name: 'Rayane Hamrouni', team: 'EST', nationality: 'Tunisien', jerseyNumber: '7', age: '22', image: ph31 },
  { name: 'Abderahman Konate', team: 'EST', image: ph32 }
];

export default Players
