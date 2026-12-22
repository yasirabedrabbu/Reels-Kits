export const C = {
  line: '#2e1d16', white: '#ffffff', paper: '#fff6e4', text: '#33200f', amber: '#ffb938', red: '#d8382e', mouth: '#6e1f2a', tongue: '#d2696b',
  nightTop: '#0d1830', nightBottom: '#2b4166', wet: '#18243a', neonPink: '#ff5f8f', neonTeal: '#38e0d0',
  dawnTop: '#f39a62', dawnBottom: '#ffe3ae', dayTop: '#7fc4ea', dayBottom: '#e4f4fb',
  homeWall: '#8a5a45', homeDark: '#4e3028', floor: '#6b4636', wood: '#7a4a2b', woodLight: '#a96f42',
  pressWall: '#cfdccf', pressDark: '#8fa597', pressFloor: '#6d7a75', metal: '#8f9aa6', metalDark: '#4d5661',
  steel: '#c9d1d9', brick: '#9c4a37', road: '#2a2f3a', pave: '#565b66', green: '#2f8f5b', blue: '#3f74b5',
  rice: '#fbfaf0', dal: '#e5a823', potato: '#d9a45a', ticket: '#f3e3b4', sepia: '#b08a5a',
};

export type Outfit = 'shirt' | 'home' | 'saree' | 'apron' | 'vest' | 'panjabi';
export type Look = {
  skin: string; hair: string; top: string; bottom: string; accent: string; outfit: Outfit;
  female?: boolean; glasses?: boolean; beard?: string; mustache?: boolean; bag?: boolean; greyHair?: boolean; tired?: boolean;
};

export const cast = {
  rafi: {skin: '#b97c55', hair: '#1a100c', top: '#7ea6c9', bottom: '#2f3646', accent: '#1d1d22', outfit: 'shirt', bag: true, tired: true},
  rafiHome: {skin: '#b97c55', hair: '#1a100c', top: '#f1efe8', bottom: '#2f6f73', accent: '#d9c27a', outfit: 'home', tired: true},
  salma: {skin: '#c28a62', hair: '#241712', top: '#b9775a', bottom: '#b9775a', accent: '#7c2f24', outfit: 'saree', female: true, glasses: true, greyHair: true},
  young: {skin: '#c8906a', hair: '#1b100d', top: '#f4f1ea', bottom: '#2c4a7c', accent: '#2c4a7c', outfit: 'saree', female: true},
  imran: {skin: '#c99468', hair: '#201410', top: '#2f8f5b', bottom: '#3a3f4a', accent: '#d8c9a3', outfit: 'apron'},
  puller: {skin: '#8f5b3c', hair: '#4a4440', top: '#e9e4d6', bottom: '#4c6a8f', accent: '#c4453a', outfit: 'vest', beard: '#b9b4ac'},
  client: {skin: '#b27a55', hair: '#1d130f', top: '#ece4cf', bottom: '#e8e8e4', accent: '#8a6a3a', outfit: 'panjabi', mustache: true},
  // Part 4: flashback-er choto Rafi (school dress) ar kom boyosh-er Ma
  rafiSchool: {skin: '#c8906a', hair: '#1b100d', top: '#f4f1ea', bottom: '#2c4a7c', accent: '#8a5a3a', outfit: 'shirt', bag: true},
  salmaYoung: {skin: '#c28a62', hair: '#241712', top: '#b9775a', bottom: '#b9775a', accent: '#7c2f24', outfit: 'saree', female: true},
  // Part 5: Imran (Rafi-r bondhu, sobuj shirt)
  imranFriend: {skin: '#c99468', hair: '#201410', top: '#2f8f5b', bottom: '#3a3f4a', accent: '#8a5a3a', outfit: 'shirt'},
  // Part 6: Interview board-er sir (dana chosma, polaa chul, mustache)
  sir: {skin: '#b98a62', hair: '#3a3532', top: '#dfe3e8', bottom: '#2f3846', accent: '#8a2f2a', outfit: 'shirt', glasses: true, greyHair: true, mustache: true},
  // Part 6 flashback: baba (Rafi-r baba, jeno chobi-r purono sepia frame)
  baba: {skin: '#b07e58', hair: '#1b120e', top: '#d9d2c2', bottom: '#3c3a44', accent: '#6b5a44', outfit: 'panjabi', mustache: true},
} satisfies Record<string, Look>;
export type CastId = keyof typeof cast;
