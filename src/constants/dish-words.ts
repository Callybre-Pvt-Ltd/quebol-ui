/** One spelling for each word that menus across India write in several ways. */
const SPELLINGS: Record<string, string> = {
  paneer: 'paner panner panir panneer chaman chhanar',
  chicken: 'chiken chikan murgh murg murghi murgi kozhi koli kori kodi',
  mutton: 'lamb goat gosht ghost mamsam mangsho mangshor aattu aatu aattukal maas',
  fish: 'machhi machi machli maach macher machher meen chepala chapala maachh macha machha',
  prawn: 'prawns shrimp shrimps jhinga jheenga chingri royyala royyalu chemmeen eral era',
  egg: 'anda mutta muttai guddu dim ande',
  keema: 'kheema qeema mince',
  brinjal: 'baingan vankaya venkaya kathirikai kathirikkai begun baigan ringan vangi eggplant',
  aloo: 'alu aaloo potato batata urulai aloor allo',
  gobi: 'gobhi cauliflower phulkopi',
  palak: 'spinach palakura',
  bhindi: 'bindi bindhi okra bendakaya vendakkai ladyfinger',
  matar: 'mutter mattar muttar peas pea',
  mushroom: 'khumb mashroom kumbh',
  corn: 'makai sweetcorn',
  curd: 'dahi doi yogurt yoghurt thayir perugu',
  coconut: 'nariyal thengai narikol',
  onion: 'pyaz pyaaz ulli',
  lemon: 'nimbu lime',
  veg: 'vegetable vegetables vegetarian vegitable subz',
  chilli: 'chilly chili chille chillies mirchi mirch',
  fry: 'fried vepudu varuval bhaja',
  curry: 'kura kari sabji sabzi subji bhaaji',
  kuzhambu: 'kulambu kuzhambhu kozhambu pulusu',
  korma: 'kurma kuruma qorma',
  dal: 'daal dhal dhall pappu paruppu parippu',
  rice: 'chawal sadam bhat annam bhaat',
  biryani: 'biriyani briyani biriani biryni',
  pulao: 'pulav pulaw pilaf polao pulaav palav',
  kebab: 'kabab kababs kebabs kabob',
  tikka: 'tika tikkas',
  makhani: 'makhni makhanwala makhanwali',
  kadai: 'kadhai karahi kadahi karhai kadhayi kadaai',
  tadka: 'tadaka tarka taka',
  jeera: 'zeera cumin',
  schezwan: 'szechuan szechwan sichuan schzwan',
  manchurian: 'manchuri manchurain',
  noodle: 'noodles chowmein chowmin',
  momo: 'momos dimsum dumpling dumplings',
  roti: 'rotti chapati chapathi chappathi phulka fulka',
  paratha: 'parantha prantha parathas porota',
  parotta: 'porotta barotta parota',
  puri: 'poori pori puris',
  naan: 'nan',
  rumali: 'roomali',
  lachha: 'laccha lacha',
  dosa: 'dosai dose thosai',
  idli: 'idly iddli',
  vada: 'vadai wada bada bara vade',
  uttapam: 'uthappam uthapam utappam oothappam',
  appam: 'aappam',
  sambar: 'sambhar sambaar',
  bhaji: 'bajji bhajji bajje bhajiya bhajia baje',
  pakora: 'pakoda pakkoda pakauda pakodi pakoras',
  chat: 'chaat chaats',
  papad: 'papadum papadam pappad appalam',
  halwa: 'halva halua',
  ladoo: 'laddu laddoo ladu lado',
  jamun: 'jamoon',
  rasgulla: 'rasagola rosogolla rasogolla rasgola rossogolla',
  kheer: 'payasam payesh',
  barfi: 'burfi burfee',
  omelette: 'omelet omlet omlette',
  sandwich: 'sandwhich sandwitch',
  chai: 'tea',
  shake: 'milkshake',
  juice: 'ras',
  lassi: 'lassy',
  paniyaram: 'paniaram kulipaniaram kuzhipaniyaram kulipaniyaram',
  bhurji: 'burji bhurjee podimas',
  kada: 'kaada kadah karah',
  chikoo: 'chikku chiku sapota chickoo',
  tawa: 'thava tava thawa',
  dum: 'dom',
  chaas: 'chaach chhaas',
  soup: 'shorba',
  roll: 'kathi kati',
}

export const SPELLING = new Map(
  Object.entries(SPELLINGS).flatMap(([word, others]) =>
    others.split(' ').map((other) => [other, word] as const),
  ),
)

const list = (words: string) => new Set(words.split(' '))

export const MEATS = list(
  'chicken mutton fish prawn egg keema beef pork crab squid duck quail liver kaleji mussel sausage pomfret surmai',
)

/** What the dish is: a photo of another kind of dish is the wrong photo. */
export const KINDS = list(
  'pizza burger sandwich roll wrap frankie shawarma biryani pulao rice noodle pasta spaghetti soup ' +
    'salad paratha parotta naan kulcha roti rotti puri dosa uttapam idli vada appam puttu shake lassi ' +
    'juice chai coffee soda mojito cake pastry cream kulfi kebab tikka momo taco pakora bhaji ' +
    'manchurian samosa kachori raita halwa ladoo kheer barfi papad toast thali meal platter cutlet ' +
    'curry fry dal kofta korma kuzhambu chutney pickle sizzler puff bread stew rasam sambar custard',
)

/** What is in it. */
export const INGREDIENTS = list(
  'paneer mushroom corn aloo gobi palak bhindi brinjal matar mango chocolate strawberry butterscotch ' +
    'pista vanilla banana pineapple coconut soya chaap kaju cheese rajma chana lemon curd onion ' +
    'tomato rava ragi bajra jowar sattu methi watermelon orange grape apple pomegranate badam jackfruit',
)

/** Says how a dish is sold, not what it looks like. */
export const FILLER = list(
  'special spl plain regular classic homemade fresh hot full half small medium large pc pcs piece ' +
    'plate with and in of the style desi authentic signature chef our new combo ml ltr single double ' +
    'extra served dry gravy boneless bone veg non nonveg ki ka ke da di de no nu ni masala',
)
