/* ==========================================================================
   PRODUCT CATALOGUE — Lakshmi Sowjanya Kirana (Chanti Kirana), Chagallu
   --------------------------------------------------------------------------
   Made from "Chanti Kirana Product Categories.docx":
   7 categories, each with 5 sub-categories, each with its items.

   PRICES ARE SAMPLE PRICES. Please check every price before going live.

   HOW TO EDIT
   • Change a price: find the item and change the number after the brand.
       brands: { 'Loose': 165, 'Tata Sampann': 199 }
   • Add a brand: add  'Brand name': price,  inside brands { … }.
   • Remove a brand: delete  'Brand name': price,
   • Add an item: copy a whole line { id: … }, paste it below, change it.
       id must be unique, lower-case, words joined with - (it is used in links,
       the cart, reviews and the photo name: assets/img/items/<id>.webp).
   • Remove an item: delete its whole line.

   WHAT THE NUMBERS MEAN — "sell" says how an item is sold:
   • sell: 'kg'  → price is for 1 kg. The customer picks 250 g, 500 g, 1 kg …
   • sell: 'L'   → price is for 1 litre. The customer picks 500 ml, 1 L …
   • sell: 'pc'  → price is for 1 piece / packet (see pack). The customer picks 1, 2, 5 …
   A sub-category sets sell, qty and step for all its items; an item can override them.
   • qty:  the quick-pick buttons (in kg, litres or pieces)
   • step: how much the + and − buttons change the amount
   • pack: what one piece is, for 'pc' items (e.g. '150 g', '1 bar', 'pack of 10')
   • Different pack sizes per brand: give the brand a list of sizes:
       brands: { 'Colgate': { '100 g': 60, '150 g': 90 }, 'Pepsodent': { '150 g': 85 } }
   • types: choices that do not change the price, as ['English', 'తెలుగు'] pairs
   • kw: extra search words (Telugu words in English letters help a lot)
   • bulk: true → shown on the Wholesale page (10 kg / 10 litres and above)
   • added: 'YYYY-MM-DD' → date you started selling it (used by "Newly added").
            Items without a date count as added on LSK.catalogueDate.
   • photos: { 'Brand': 'file-name' } → your own photo of that brand's pack,
            saved as assets/img/brands/file-name.webp (and file-name-sm.webp)
   ========================================================================== */
window.LSK = window.LSK || {};

LSK.catalogueDate = '2026-12-26';

/* Shown on the home page, in this order (item ids) */
LSK.featured = ['sona-masoori-rice', 'toor-dal', 'sunflower-oil', 'wheat-atta', 'tea-powder', 'sugar', 'detergent-powder', 'bathing-soap'];

LSK.catalogue = [

  /* ======================================================================
     1. GRAINS, PULSES & FLOURS
     ====================================================================== */
  { id: 'grains', name: 'Grains, Pulses & Flours', te: 'ధాన్యాలు, పప్పులు & పిండ్లు', short: 'Grains & Dals', shortTe: 'ధాన్యాలు & పప్పులు', icon: 'wheat', img: 'cat/grains',
    blurb: 'Rice, dals, flours and millets, loose or packed', blurbTe: 'బియ్యం, పప్పులు, పిండ్లు, చిరుధాన్యాలు',
    subs: [
      { id: 'rice', name: 'Rice', te: 'బియ్యం', sell: 'kg', qty: [1, 5, 10, 25], step: 0.5, items: [
        { id: 'sona-masoori-rice', name: 'Sona Masoori rice', te: 'సోనా మసూరి బియ్యం', brands: { 'Loose': 56, 'Lalitha': 64, 'Fortune': 72 }, bulk: true, kw: 'biyyam sona masuri bpt annam' },
        { id: 'hmt-rice', name: 'HMT rice', te: 'హెచ్‌ఎంటీ బియ్యం', brands: { 'Loose': 60, 'Lalitha': 68 }, bulk: true, kw: 'biyyam hmt' },
        { id: 'basmati-rice', name: 'Basmati rice', te: 'బాస్మతి బియ్యం', brands: { 'India Gate': 160, 'Daawat': 170, 'Kohinoor': 150 }, qty: [0.5, 1, 2, 5], kw: 'biyyam biryani pulao' },
        { id: 'raw-rice', name: 'Raw rice', te: 'పచ్చి బియ్యం', brands: { 'Loose': 48 }, bulk: true, kw: 'pachi biyyam' },
        { id: 'boiled-rice', name: 'Boiled (parboiled) rice', te: 'ఉప్పుడు బియ్యం', brands: { 'Loose': 46 }, bulk: true, kw: 'uppudu biyyam parboiled' },
        { id: 'idli-rice', name: 'Idli rice', te: 'ఇడ్లీ బియ్యం', brands: { 'Loose': 44 }, bulk: true, kw: 'idly biyyam' },
        { id: 'brown-rice', name: 'Brown rice', te: 'బ్రౌన్ రైస్ (దంపుడు బియ్యం)', brands: { 'Loose': 80, '24 Mantra': 130 }, qty: [0.5, 1, 2, 5], kw: 'dampudu biyyam' },
        { id: 'red-rice', name: 'Red rice', te: 'ఎర్ర బియ్యం', brands: { 'Loose': 90 }, qty: [0.5, 1, 2, 5], kw: 'erra biyyam' },
        { id: 'black-rice', name: 'Black rice', te: 'నల్ల బియ్యం', brands: { 'Loose': 180, '24 Mantra': 260 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'nalla biyyam' },
        { id: 'broken-rice', name: 'Broken rice', te: 'నూకలు', brands: { 'Loose': 34 }, bulk: true, kw: 'nookalu nukalu' },
        { id: 'puffed-rice', name: 'Puffed rice (murmura)', te: 'మరమరాలు (బొరుగులు)', brands: { 'Loose': 90 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'borugulu maramaralu murmura' }
      ] },
      { id: 'dals', name: 'Dals (split pulses)', short: 'Dals', te: 'పప్పులు', sell: 'kg', qty: [0.25, 0.5, 1, 5], step: 0.25, items: [
        { id: 'toor-dal', name: 'Toor dal', te: 'కంది పప్పు', brands: { 'Loose': 165, 'Tata Sampann': 199, 'Fortune': 189 }, bulk: true, kw: 'kandi pappu kandipappu tur arhar dal' },
        { id: 'moong-dal', name: 'Moong dal (yellow)', te: 'పెసర పప్పు', brands: { 'Loose': 135, 'Tata Sampann': 165 }, bulk: true, kw: 'pesara pappu pesarapappu mung dal' },
        { id: 'green-moong-dal', name: 'Green moong dal (pesara pappu)', te: 'పొట్టు పెసర పప్పు', brands: { 'Loose': 130 }, kw: 'pesara pappu pottu green gram split' },
        { id: 'chana-dal', name: 'Chana dal', te: 'శనగ పప్పు', brands: { 'Loose': 95, 'Tata Sampann': 120 }, bulk: true, kw: 'senaga pappu shanaga bengal gram dal' },
        { id: 'urad-dal', name: 'Urad dal (white split)', te: 'మినప పప్పు', brands: { 'Loose': 150, 'Tata Sampann': 180 }, bulk: true, kw: 'minapa pappu minappappu black gram dal' },
        { id: 'masoor-dal', name: 'Masoor dal (red)', te: 'ఎర్ర పప్పు (మసూర్)', brands: { 'Loose': 110, 'Tata Sampann': 135 }, bulk: true, kw: 'erra pappu masur red lentil' },
        { id: 'roasted-gram-dal', name: 'Roasted gram dal (putnalu)', te: 'పుట్నాల పప్పు', brands: { 'Loose': 120 }, kw: 'putnala pappu putnalu pappulu' },
        { id: 'peas-dal', name: 'Peas dal', te: 'బఠాణీ పప్పు', brands: { 'Loose': 90 }, kw: 'batani pappu matar dal' },
        { id: 'mixed-dal', name: 'Mixed dal', te: 'మిక్స్‌డ్ పప్పు', brands: { 'Loose': 140 }, kw: 'mixed pappu' }
      ] },
      { id: 'whole-pulses', name: 'Whole pulses & beans', te: 'గింజ పప్పులు & బీన్స్', sell: 'kg', qty: [0.25, 0.5, 1, 5], step: 0.25, items: [
        { id: 'whole-moong', name: 'Whole moong (green gram)', te: 'పెసలు', brands: { 'Loose': 120 }, kw: 'pesalu green gram' },
        { id: 'whole-urad', name: 'Whole urad (black gram)', te: 'మినుములు', brands: { 'Loose': 130 }, kw: 'minumulu black gram' },
        { id: 'white-chickpeas', name: 'White chickpeas (kabuli chana)', te: 'కాబూలీ శనగలు', brands: { 'Loose': 140, 'Tata Sampann': 170 }, kw: 'tella senagalu kabuli chole' },
        { id: 'black-chana', name: 'Black chana', te: 'నల్ల శనగలు', brands: { 'Loose': 95 }, kw: 'nalla senagalu kala chana' },
        { id: 'rajma', name: 'Rajma (kidney beans)', te: 'రాజ్మా', brands: { 'Loose': 150, 'Tata Sampann': 185 }, kw: 'rajma kidney' },
        { id: 'cowpeas', name: 'Cowpeas (alasandalu)', te: 'అలసందలు', brands: { 'Loose': 110 }, kw: 'alasandalu bobbarlu' },
        { id: 'horse-gram', name: 'Horse gram (ulavalu)', te: 'ఉలవలు', brands: { 'Loose': 100 }, kw: 'ulavalu kulthi' },
        { id: 'dried-green-peas', name: 'Dried green peas', te: 'ఎండు పచ్చి బఠాణీలు', brands: { 'Loose': 110 }, kw: 'batani batanilu peas' },
        { id: 'soya-beans', name: 'Soya beans', te: 'సోయా గింజలు', brands: { 'Loose': 90 }, kw: 'soya' },
        { id: 'black-eyed-beans', name: 'Black-eyed beans (lobia)', te: 'బొబ్బర్లు (లోబియా)', brands: { 'Loose': 115 }, kw: 'bobbarlu lobia' },
        { id: 'groundnuts', name: 'Groundnuts (peanuts)', te: 'వేరుశనగ పప్పు (పల్లీలు)', brands: { 'Loose': 140 }, bulk: true, kw: 'palli pallilu verusenaga peanuts' }
      ] },
      { id: 'flours', name: 'Flours, Rava & Poha', te: 'పిండ్లు, రవ్వ & అటుకులు', sell: 'kg', qty: [0.5, 1, 2, 5], step: 0.5, items: [
        { id: 'wheat-atta', name: 'Wheat atta', te: 'గోధుమ పిండి', brands: { 'Loose': 44, 'Aashirvaad': 52, 'Pillsbury': 55 }, bulk: true, kw: 'godhuma pindi atta chapati roti' },
        { id: 'multigrain-atta', name: 'Multigrain atta', te: 'మల్టీగ్రెయిన్ పిండి', brands: { 'Aashirvaad': 85, 'Pillsbury': 80 }, kw: 'multigrain pindi' },
        { id: 'maida', name: 'Maida', te: 'మైదా', brands: { 'Loose': 42, 'Packet': 55 }, qty: [0.25, 0.5, 1, 2], step: 0.25, bulk: true, kw: 'maida all purpose flour' },
        { id: 'besan', name: 'Besan (gram flour)', te: 'శనగ పిండి', brands: { 'Loose': 100, 'Tata Sampann': 130 }, qty: [0.25, 0.5, 1, 2], step: 0.25, bulk: true, kw: 'senaga pindi besan' },
        { id: 'rice-flour', name: 'Rice flour', te: 'బియ్యప్పిండి', brands: { 'Loose': 50, 'Packet': 70 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'biyyam pindi biyyappindi' },
        { id: 'ragi-flour', name: 'Ragi flour', te: 'రాగి పిండి', brands: { 'Loose': 60, 'Packet': 80 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'ragi pindi' },
        { id: 'jowar-flour', name: 'Jowar flour', te: 'జొన్న పిండి', brands: { 'Loose': 60, 'Packet': 75 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'jonna pindi' },
        { id: 'bajra-flour', name: 'Bajra flour', te: 'సజ్జ పిండి', brands: { 'Loose': 55, 'Packet': 70 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'sajja pindi' },
        { id: 'corn-flour', name: 'Corn flour', te: 'కార్న్ ఫ్లోర్', sell: 'pc', pack: '100 g', qty: [1, 2, 5], step: 1, brands: { 'Weikfield': 25, 'Brown & Polson': 30 }, kw: 'corn flour cornflour mokkajonna pindi' },
        { id: 'bombay-rava', name: 'Sooji / Bombay rava', te: 'బొంబాయి రవ్వ', brands: { 'Loose': 50, 'Packet': 62 }, qty: [0.25, 0.5, 1, 2], step: 0.25, bulk: true, kw: 'bombay ravva sooji suji semolina upma' },
        { id: 'idli-rava', name: 'Idli rava', te: 'ఇడ్లీ రవ్వ', brands: { 'Loose': 48 }, kw: 'idli ravva' },
        { id: 'upma-rava', name: 'Upma rava', te: 'ఉప్మా రవ్వ', brands: { 'Loose': 52 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'upma ravva' },
        { id: 'poha', name: 'Poha', te: 'అటుకులు', brands: { 'Loose': 60, 'Packet': 75 }, types: [['Thick', 'మందం'], ['Thin', 'పలుచన']], qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'atukulu avalakki flattened rice' }
      ] },
      { id: 'millets', name: 'Millets & other grains', te: 'చిరుధాన్యాలు & ఇతర ధాన్యాలు', short: 'Millets', sell: 'kg', qty: [0.25, 0.5, 1, 2], step: 0.25, items: [
        { id: 'ragi', name: 'Ragi (finger millet)', te: 'రాగులు', brands: { 'Loose': 55 }, kw: 'ragulu ragi' },
        { id: 'jowar', name: 'Jowar (sorghum)', te: 'జొన్నలు', brands: { 'Loose': 50 }, kw: 'jonnalu' },
        { id: 'bajra', name: 'Bajra (pearl millet)', te: 'సజ్జలు', brands: { 'Loose': 45 }, kw: 'sajjalu' },
        { id: 'foxtail-millet', name: 'Foxtail millet (korralu)', te: 'కొర్రలు', brands: { 'Loose': 95, 'Packet': 120 }, kw: 'korralu' },
        { id: 'little-millet', name: 'Little millet (samalu)', te: 'సామలు', brands: { 'Loose': 110, 'Packet': 140 }, kw: 'samalu' },
        { id: 'barnyard-millet', name: 'Barnyard millet (udalu)', te: 'ఊదలు', brands: { 'Loose': 120, 'Packet': 150 }, kw: 'udalu oodalu' },
        { id: 'kodo-millet', name: 'Kodo millet (arikelu)', te: 'అరికెలు', brands: { 'Loose': 110, 'Packet': 140 }, kw: 'arikelu' },
        { id: 'broken-wheat', name: 'Broken wheat (dalia)', te: 'గోధుమ నూక (దలియా)', brands: { 'Loose': 55, 'Packet': 70 }, kw: 'godhuma nooka dalia' },
        { id: 'whole-wheat', name: 'Whole wheat', te: 'గోధుమలు', brands: { 'Loose': 40 }, qty: [1, 2, 5, 10], step: 1, bulk: true, kw: 'godhumalu wheat' },
        { id: 'maize', name: 'Maize', te: 'మొక్కజొన్నలు', brands: { 'Loose': 35 }, qty: [0.5, 1, 2, 5], step: 0.5, kw: 'mokkajonnalu corn' },
        { id: 'barley', name: 'Barley', te: 'బార్లీ', brands: { 'Loose': 90 }, kw: 'barley' },
        { id: 'sabudana', name: 'Sabudana (sago)', te: 'సగ్గుబియ్యం', brands: { 'Loose': 90, 'Packet': 110 }, kw: 'saggu biyyam sago' }
      ] }
    ] },

  /* ======================================================================
     2. SPICES, OILS & COOKING NEEDS
     ====================================================================== */
  { id: 'spices', name: 'Spices, Oils & Cooking Needs', te: 'మసాలాలు, నూనెలు & వంట సామాన్లు', short: 'Spices & Oils', shortTe: 'మసాలాలు & నూనెలు', icon: 'chilli', img: 'cat/spices',
    blurb: 'Whole spices, powders, masalas, oils, salt and sugar', blurbTe: 'మసాలాలు, పొడులు, నూనెలు, ఉప్పు, పంచదార',
    subs: [
      { id: 'whole-spices', name: 'Whole spices', te: 'మసాలా దినుసులు', sell: 'kg', qty: [0.05, 0.1, 0.25, 0.5], step: 0.05, items: [
        { id: 'dry-red-chillies', name: 'Dry red chillies', te: 'ఎండు మిరపకాయలు', brands: { 'Loose': 260 }, qty: [0.1, 0.25, 0.5, 1], kw: 'endu mirapakayalu mirchi chilli' },
        { id: 'coriander-seeds', name: 'Coriander seeds', te: 'ధనియాలు', brands: { 'Loose': 160 }, qty: [0.1, 0.25, 0.5, 1], kw: 'dhaniyalu dhania' },
        { id: 'cumin', name: 'Cumin (jeera)', te: 'జీలకర్ర', brands: { 'Loose': 400, 'Packet': 460 }, kw: 'jeelakarra jeera' },
        { id: 'mustard-seeds', name: 'Mustard seeds', te: 'ఆవాలు', brands: { 'Loose': 110 }, qty: [0.1, 0.25, 0.5, 1], kw: 'avalu' },
        { id: 'fenugreek', name: 'Fenugreek (menthulu)', te: 'మెంతులు', brands: { 'Loose': 120 }, kw: 'menthulu methi' },
        { id: 'black-pepper', name: 'Black pepper', te: 'మిరియాలు', brands: { 'Loose': 800 }, qty: [0.025, 0.05, 0.1, 0.25], step: 0.025, kw: 'miriyalu pepper' },
        { id: 'cloves', name: 'Cloves', te: 'లవంగాలు', brands: { 'Loose': 1200 }, qty: [0.01, 0.025, 0.05, 0.1], step: 0.01, kw: 'lavangalu' },
        { id: 'cardamom', name: 'Cardamom', te: 'యాలకులు', brands: { 'Loose': 3000 }, qty: [0.01, 0.025, 0.05, 0.1], step: 0.01, kw: 'yalakulu elaichi elakulu' },
        { id: 'cinnamon', name: 'Cinnamon', te: 'దాల్చిన చెక్క', brands: { 'Loose': 500 }, qty: [0.025, 0.05, 0.1, 0.25], step: 0.025, kw: 'dalchina chekka' },
        { id: 'bay-leaf', name: 'Bay leaf', te: 'బిర్యానీ ఆకు', brands: { 'Loose': 300 }, qty: [0.025, 0.05, 0.1], step: 0.025, kw: 'biryani aaku tej patta' },
        { id: 'star-anise', name: 'Star anise', te: 'అనాస పువ్వు', brands: { 'Loose': 1000 }, qty: [0.01, 0.025, 0.05, 0.1], step: 0.01, kw: 'anasa puvvu' },
        { id: 'fennel', name: 'Fennel (sombu)', te: 'సోంపు', brands: { 'Loose': 260 }, kw: 'sompu saunf' },
        { id: 'poppy-seeds', name: 'Poppy seeds (gasagasalu)', te: 'గసగసాలు', brands: { 'Loose': 1600 }, qty: [0.025, 0.05, 0.1], step: 0.025, kw: 'gasagasalu khus khus' },
        { id: 'sesame-seeds', name: 'Sesame seeds', te: 'నువ్వులు', brands: { 'Loose': 200 }, qty: [0.1, 0.25, 0.5, 1], kw: 'nuvvulu til' },
        { id: 'ajwain', name: 'Ajwain', te: 'వాము', brands: { 'Loose': 280 }, qty: [0.05, 0.1, 0.25], kw: 'vamu omam' },
        { id: 'kalonji', name: 'Kalonji', te: 'కలోంజి (నల్ల జీలకర్ర)', brands: { 'Loose': 320 }, qty: [0.05, 0.1, 0.25], kw: 'nalla jeelakarra nigella' },
        { id: 'nutmeg', name: 'Nutmeg', te: 'జాజికాయ', sell: 'pc', pack: '1 nutmeg', qty: [1, 2, 5], step: 1, brands: { 'Loose': 15 }, kw: 'jajikaya jaiphal' },
        { id: 'asafoetida', name: 'Asafoetida (hing)', te: 'ఇంగువ', sell: 'pc', pack: '50 g box', qty: [1, 2, 3], step: 1, brands: { 'LG': 95, 'Everest': 85 }, kw: 'inguva hing' },
        { id: 'tamarind', name: 'Tamarind (chintapandu)', te: 'చింతపండు', brands: { 'Loose': 160 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'chintapandu imli' },
        { id: 'dry-coconut', name: 'Dry coconut (copra)', te: 'ఎండు కొబ్బరి', brands: { 'Loose': 220 }, qty: [0.1, 0.25, 0.5, 1], kw: 'endu kobbari copra' }
      ] },
      { id: 'powdered-spices', name: 'Powdered spices', te: 'మసాలా పొడులు', sell: 'kg', qty: [0.05, 0.1, 0.2, 0.5], step: 0.05, items: [
        { id: 'turmeric-powder', name: 'Turmeric powder', te: 'పసుపు పొడి', brands: { 'Loose': 400, 'Aachi': 440, 'Everest': 480 }, qty: [0.1, 0.25, 0.5, 1], kw: 'pasupu haldi turmeric' },
        { id: 'red-chilli-powder', name: 'Red chilli powder', te: 'కారం పొడి', brands: { 'Loose': 550, 'Aachi': 600, 'Everest': 640 }, qty: [0.1, 0.25, 0.5, 1], kw: 'karam kaaram mirchi chilli powder' },
        { id: 'coriander-powder', name: 'Coriander powder', te: 'ధనియాల పొడి', brands: { 'Loose': 300, 'Aachi': 360 }, kw: 'dhaniyala podi' },
        { id: 'cumin-powder', name: 'Cumin powder', te: 'జీలకర్ర పొడి', brands: { 'Loose': 600, 'Everest': 700 }, kw: 'jeelakarra podi' },
        { id: 'pepper-powder', name: 'Pepper powder', te: 'మిరియాల పొడి', brands: { 'Loose': 1000, 'Everest': 1200 }, qty: [0.025, 0.05, 0.1], step: 0.025, kw: 'miriyala podi' },
        { id: 'garam-masala', name: 'Garam masala', te: 'గరం మసాలా', brands: { 'Aachi': 800, 'Everest': 900, 'MDH': 950 }, qty: [0.05, 0.1, 0.2], kw: 'garam masala' },
        { id: 'dry-ginger-powder', name: 'Dry ginger powder', te: 'శొంఠి పొడి', brands: { 'Loose': 700 }, qty: [0.05, 0.1, 0.2], kw: 'sonti podi sonthi' },
        { id: 'amchur', name: 'Amchur (dry mango powder)', te: 'ఆమ్‌చూర్ పొడి', brands: { 'Everest': 800, 'MDH': 850 }, qty: [0.05, 0.1], kw: 'mamidi podi amchoor' },
        { id: 'chaat-masala', name: 'Chaat masala', te: 'చాట్ మసాలా', brands: { 'Everest': 750, 'MDH': 800 }, qty: [0.05, 0.1], kw: 'chat masala' },
        { id: 'kasuri-methi', name: 'Kasuri methi', te: 'కసూరి మేతి', brands: { 'Everest': 900, 'MDH': 950 }, qty: [0.025, 0.05, 0.1], step: 0.025, kw: 'kasoori methi menthi aaku' },
        { id: 'hing-powder', name: 'Hing powder', te: 'ఇంగువ పొడి', sell: 'pc', pack: '50 g', qty: [1, 2, 3], step: 1, brands: { 'LG': 90, 'Everest': 80 }, kw: 'inguva podi asafoetida' }
      ] },
      { id: 'masalas', name: 'Ready masalas & podis', te: 'రెడీ మసాలాలు & పొడులు', short: 'Masalas & podis', sell: 'pc', pack: '100 g', qty: [1, 2, 3, 5], step: 1, items: [
        { id: 'sambar-powder', name: 'Sambar powder', te: 'సాంబార్ పొడి', brands: { 'Aachi': 45, 'MTR': 55, 'Priya': 48 }, kw: 'sambar podi' },
        { id: 'rasam-powder', name: 'Rasam powder', te: 'రసం పొడి', brands: { 'Aachi': 45, 'MTR': 55 }, kw: 'rasam podi charu' },
        { id: 'biryani-masala', name: 'Biryani masala', te: 'బిర్యానీ మసాలా', pack: '50 g', brands: { 'Aachi': 50, 'Everest': 60, 'MTR': 62 }, kw: 'biryani masala' },
        { id: 'chicken-masala', name: 'Chicken masala', te: 'చికెన్ మసాలా', brands: { 'Aachi': 45, 'Everest': 55 }, kw: 'kodi kura masala' },
        { id: 'meat-masala', name: 'Meat masala', te: 'మటన్ మసాలా', brands: { 'Aachi': 48, 'Everest': 58 }, kw: 'mutton masala mamsam' },
        { id: 'fish-curry-masala', name: 'Fish curry masala', te: 'చేపల కూర మసాలా', brands: { 'Aachi': 45, 'Everest': 52 }, kw: 'chepala pulusu fish masala' },
        { id: 'chole-masala', name: 'Chole masala', te: 'చోలే మసాలా', brands: { 'Everest': 55, 'MDH': 60 }, kw: 'chole chana masala' },
        { id: 'pav-bhaji-masala', name: 'Pav bhaji masala', te: 'పావ్ భాజీ మసాలా', brands: { 'Everest': 55, 'MDH': 60 }, kw: 'pav bhaji' },
        { id: 'tandoori-masala', name: 'Tandoori masala', te: 'తందూరి మసాలా', brands: { 'Everest': 58, 'MDH': 62 }, kw: 'tandoori' },
        { id: 'pulihora-mix', name: 'Pulihora mix', te: 'పులిహోర మిక్స్', brands: { 'Priya': 40, 'MTR': 50 }, kw: 'pulihora tamarind rice' },
        { id: 'karam-podi', name: 'Karam podi (idli podi)', te: 'కారం పొడి (ఇడ్లీ పొడి)', brands: { 'Priya': 45, 'Local': 40 }, kw: 'idli karam podi gun powder' },
        { id: 'curry-leaf-powder', name: 'Curry leaf powder', te: 'కరివేపాకు పొడి', brands: { 'Priya': 45, 'Local': 40 }, kw: 'karivepaku podi' },
        { id: 'tea-masala', name: 'Tea masala', te: 'టీ మసాలా', pack: '50 g', brands: { 'Everest': 45, 'MDH': 50 }, kw: 'chai masala' }
      ] },
      { id: 'oils-ghee', name: 'Oils & ghee', te: 'నూనెలు & నెయ్యి', sell: 'L', qty: [0.5, 1, 5, 15], step: 0.5, items: [
        { id: 'sunflower-oil', name: 'Sunflower oil', te: 'సన్‌ఫ్లవర్ నూనె', brands: { 'Crystal': 135, 'Fortune': 155, 'Saffola': 185 }, bulk: true, kw: 'sunflower nune noone vanta oil refined' },
        { id: 'groundnut-oil', name: 'Groundnut oil', te: 'వేరుశనగ నూనె (పల్లీ నూనె)', brands: { 'Local': 185, 'Dhara': 200, 'Fortune': 210 }, bulk: true, kw: 'palli nune verusenaga peanut oil' },
        { id: 'palm-oil', name: 'Palm oil', te: 'పామాయిల్', brands: { 'Gemini': 115, 'Ruchi Gold': 110 }, bulk: true, kw: 'palm oil pamoil' },
        { id: 'rice-bran-oil', name: 'Rice bran oil', te: 'రైస్ బ్రాన్ నూనె', brands: { 'Fortune': 150, 'Saffola': 175 }, bulk: true, kw: 'rice bran' },
        { id: 'gingelly-oil', name: 'Gingelly (sesame) oil', te: 'నువ్వుల నూనె', brands: { 'Idhayam': 380, 'Local': 320 }, qty: [0.5, 1, 2, 5], kw: 'nuvvula nune til sesame' },
        { id: 'coconut-oil', name: 'Coconut oil', te: 'కొబ్బరి నూనె', brands: { 'Parachute': 320, 'KLF Coconad': 300 }, qty: [0.2, 0.5, 1, 2], step: 0.1, kw: 'kobbari nune' },
        { id: 'mustard-oil', name: 'Mustard oil', te: 'ఆవ నూనె', brands: { 'Fortune': 190, 'Engine': 200 }, qty: [0.5, 1, 2], kw: 'ava nune' },
        { id: 'olive-oil', name: 'Olive oil', te: 'ఆలివ్ నూనె', brands: { 'Figaro': 900, 'Borges': 950 }, qty: [0.2, 0.5, 1], step: 0.1, kw: 'olive' },
        { id: 'vanaspati', name: 'Vanaspati', te: 'వనస్పతి (డాల్డా)', sell: 'kg', qty: [0.5, 1, 2], step: 0.5, brands: { 'Dalda': 150, 'Gagan': 140 }, kw: 'dalda vanaspati' },
        { id: 'ghee', name: 'Ghee', te: 'నెయ్యి', brands: { 'Heritage': 650, 'Amul': 640, 'Local': 600 }, types: [['Cow', 'ఆవు'], ['Buffalo', 'గేదె']], qty: [0.2, 0.5, 1, 2], step: 0.1, kw: 'neyyi ghee' }
      ] },
      { id: 'salt-sugar', name: 'Salt, sugar & baking', te: 'ఉప్పు, పంచదార & బేకింగ్', sell: 'kg', qty: [0.5, 1, 2, 5], step: 0.5, items: [
        { id: 'iodised-salt', name: 'Iodised salt', te: 'అయోడిన్ ఉప్పు', brands: { 'Annapurna': 22, 'Aashirvaad': 25, 'Tata Salt': 28 }, qty: [1, 2, 5], step: 1, bulk: true, kw: 'uppu salt namak' },
        { id: 'rock-salt', name: 'Rock salt', te: 'రాతి ఉప్పు (సైంధవ లవణం)', brands: { 'Loose': 60, 'Tata': 90 }, qty: [0.25, 0.5, 1], step: 0.25, kw: 'saindhava lavanam sendha namak' },
        { id: 'black-salt', name: 'Black salt', te: 'నల్ల ఉప్పు', brands: { 'Loose': 80 }, qty: [0.1, 0.25, 0.5], step: 0.05, kw: 'nalla uppu kala namak' },
        { id: 'sugar', name: 'Sugar', te: 'పంచదార', brands: { 'Loose': 46, 'Madhur': 58 }, types: [['Fine', 'సన్నది'], ['Medium', 'మధ్యస్థం']], bulk: true, kw: 'panchadara chakkera cheeni' },
        { id: 'jaggery', name: 'Jaggery (bellam)', te: 'బెల్లం', brands: { 'Loose': 70, 'Packet': 90 }, types: [['Block', 'అచ్చు'], ['Powder', 'పొడి']], qty: [0.25, 0.5, 1, 2], step: 0.25, bulk: true, kw: 'bellam gur' },
        { id: 'brown-sugar', name: 'Brown sugar', te: 'బ్రౌన్ షుగర్', brands: { 'Loose': 90 }, qty: [0.25, 0.5, 1], step: 0.25, kw: 'brown sugar' },
        { id: 'rock-sugar', name: 'Rock sugar (mishri)', te: 'పటిక బెల్లం', brands: { 'Loose': 120 }, qty: [0.1, 0.25, 0.5], step: 0.05, kw: 'patika bellam misri kalkandu' },
        { id: 'baking-soda', name: 'Baking soda', te: 'వంట సోడా', sell: 'pc', pack: '100 g', qty: [1, 2, 3], step: 1, brands: { 'Packet': 15, 'Weikfield': 30 }, kw: 'vanta soda cooking soda' },
        { id: 'baking-powder', name: 'Baking powder', te: 'బేకింగ్ పౌడర్', sell: 'pc', pack: '100 g', qty: [1, 2, 3], step: 1, brands: { 'Weikfield': 45, 'Blue Bird': 40 }, kw: 'baking powder' },
        { id: 'citric-acid', name: 'Citric acid', te: 'నిమ్మ ఉప్పు (సిట్రిక్ యాసిడ్)', sell: 'pc', pack: '50 g', qty: [1, 2, 3], step: 1, brands: { 'Packet': 20 }, kw: 'nimma uppu' }
      ] }
    ] },

  /* ======================================================================
     3. VEGETABLES & DAIRY
     ====================================================================== */
  { id: 'fresh', name: 'Vegetables & Dairy', te: 'కూరగాయలు & పాల ఉత్పత్తులు', short: 'Veg & Dairy', shortTe: 'కూరగాయలు & పాలు', icon: 'carrot', img: 'cat/fresh',
    blurb: 'Garlic, ginger, fresh vegetables, fruits, milk and eggs', blurbTe: 'వెల్లుల్లి, అల్లం, కూరగాయలు, పండ్లు, పాలు, గుడ్లు',
    subs: [
      /* Garlic and ginger are the core items of this category */
      { id: 'garlic-ginger', name: 'Garlic & ginger', te: 'వెల్లుల్లి & అల్లం', sell: 'kg', qty: [0.1, 0.25, 0.5, 1], step: 0.05, items: [
        { id: 'garlic', name: 'Garlic', te: 'వెల్లుల్లి', brands: { 'Fresh': 220 }, types: [['Large', 'పెద్దవి'], ['Small', 'చిన్నవి']], kw: 'vellulli garlic lehsun' },
        { id: 'peeled-garlic', name: 'Peeled garlic', te: 'పొట్టు తీసిన వెల్లుల్లి', brands: { 'Fresh': 320 }, qty: [0.1, 0.25, 0.5], kw: 'vellulli peeled' },
        { id: 'fresh-ginger', name: 'Fresh ginger', te: 'అల్లం', brands: { 'Fresh': 140 }, kw: 'allam ginger adrak' },
        { id: 'dry-ginger', name: 'Dry ginger', te: 'శొంఠి', brands: { 'Loose': 500 }, qty: [0.05, 0.1, 0.25], kw: 'sonti sonthi' },
        { id: 'ginger-garlic-paste', name: 'Ginger-garlic paste', te: 'అల్లం వెల్లుల్లి పేస్ట్', sell: 'pc', qty: [1, 2, 3], step: 1, brands: { 'Aachi': { 'Packet 100 g': 20, 'Jar 200 g': 55 }, 'Smith & Jones': { 'Packet 100 g': 22, 'Jar 200 g': 60 } }, kw: 'allam vellulli paste' }
      ] },
      /* The four sub-categories below are marked (optional) in the docx: delete what you do not keep */
      { id: 'onion-potato', name: 'Onion, potato & roots', te: 'ఉల్లి, బంగాళదుంప & దుంపలు', short: 'Onion & potato', sell: 'kg', qty: [0.5, 1, 2, 5], step: 0.5, items: [
        { id: 'onion', name: 'Onion', te: 'ఉల్లిపాయలు', brands: { 'Fresh': 40 }, types: [['Red', 'ఎర్రవి'], ['White', 'తెల్లవి']], bulk: true, kw: 'ullipayalu ullipaya onion' },
        { id: 'potato', name: 'Potato', te: 'బంగాళదుంపలు', brands: { 'Fresh': 35 }, bulk: true, kw: 'bangaladumpa aloo potato' },
        { id: 'sweet-potato', name: 'Sweet potato', te: 'చిలగడదుంపలు', brands: { 'Fresh': 50 }, kw: 'chilagada dumpa' },
        { id: 'carrot', name: 'Carrot', te: 'క్యారెట్', brands: { 'Fresh': 60 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'carrot' },
        { id: 'beetroot', name: 'Beetroot', te: 'బీట్‌రూట్', brands: { 'Fresh': 50 }, qty: [0.25, 0.5, 1, 2], step: 0.25, kw: 'beetroot' },
        { id: 'radish', name: 'Radish', te: 'ముల్లంగి', brands: { 'Fresh': 40 }, qty: [0.25, 0.5, 1], step: 0.25, kw: 'mullangi' },
        { id: 'raw-banana', name: 'Raw banana', te: 'అరటికాయ', sell: 'pc', pack: '1 piece', qty: [2, 4, 6, 12], step: 1, brands: { 'Fresh': 8 }, kw: 'aratikaya plantain' },
        { id: 'yam', name: 'Yam (kanda)', te: 'కంద', brands: { 'Fresh': 60 }, qty: [0.25, 0.5, 1], step: 0.25, kw: 'kanda dumpa' }
      ] },
      { id: 'greens', name: 'Greens, herbs & seasoning', te: 'ఆకుకూరలు & మసాలా ఆకులు', short: 'Greens & herbs', sell: 'pc', pack: '1 bunch', qty: [1, 2, 3, 5], step: 1, items: [
        { id: 'green-chillies', name: 'Green chillies', te: 'పచ్చి మిరపకాయలు', sell: 'kg', qty: [0.1, 0.25, 0.5], step: 0.05, brands: { 'Fresh': 80 }, kw: 'pachi mirapakayalu mirchi' },
        { id: 'curry-leaves', name: 'Curry leaves', te: 'కరివేపాకు', brands: { 'Fresh': 5 }, kw: 'karivepaku' },
        { id: 'coriander-leaves', name: 'Coriander leaves', te: 'కొత్తిమీర', brands: { 'Fresh': 10 }, kw: 'kothimeera dhania' },
        { id: 'mint-leaves', name: 'Mint leaves', te: 'పుదీనా', brands: { 'Fresh': 10 }, kw: 'pudina' },
        { id: 'lemon', name: 'Lemon', te: 'నిమ్మకాయలు', pack: '1 lemon', qty: [2, 5, 10, 20], brands: { 'Fresh': 5 }, kw: 'nimmakaya nimma' },
        { id: 'spinach', name: 'Spinach (palakura)', te: 'పాలకూర', brands: { 'Fresh': 15 }, kw: 'palakura palak' },
        { id: 'gongura', name: 'Gongura', te: 'గోంగూర', brands: { 'Fresh': 15 }, kw: 'gongura' },
        { id: 'spring-onion', name: 'Spring onion', te: 'ఉల్లికాడలు', brands: { 'Fresh': 15 }, kw: 'ullikadalu' }
      ] },
      { id: 'vegetables-fruits', name: 'Everyday vegetables & fruits', te: 'రోజువారీ కూరగాయలు & పండ్లు', short: 'Veg & fruits', sell: 'kg', qty: [0.25, 0.5, 1, 2], step: 0.25, items: [
        { id: 'tomato', name: 'Tomato', te: 'టమాటాలు', brands: { 'Fresh': 40 }, qty: [0.5, 1, 2, 5], step: 0.5, kw: 'tomato tamata' },
        { id: 'brinjal', name: 'Brinjal', te: 'వంకాయలు', brands: { 'Fresh': 50 }, kw: 'vankaya' },
        { id: 'ladies-finger', name: 'Ladies finger (okra)', te: 'బెండకాయలు', brands: { 'Fresh': 60 }, kw: 'bendakaya bhindi' },
        { id: 'beans', name: 'Beans', te: 'బీన్స్', brands: { 'Fresh': 80 }, kw: 'beans' },
        { id: 'cabbage', name: 'Cabbage', te: 'క్యాబేజీ', brands: { 'Fresh': 40 }, qty: [0.5, 1, 2], step: 0.5, kw: 'cabbage' },
        { id: 'cauliflower', name: 'Cauliflower', te: 'కాలీఫ్లవర్', sell: 'pc', pack: '1 flower (medium)', qty: [1, 2, 3], step: 1, brands: { 'Fresh': 40 }, kw: 'cauliflower gobi' },
        { id: 'capsicum', name: 'Capsicum', te: 'క్యాప్సికం', brands: { 'Fresh': 80 }, kw: 'capsicum bengaluru mirchi' },
        { id: 'drumstick', name: 'Drumstick', te: 'మునక్కాయలు', sell: 'pc', pack: '1 stick', qty: [2, 4, 6, 10], step: 1, brands: { 'Fresh': 10 }, kw: 'munakkaya munagakaya' },
        { id: 'bottle-gourd', name: 'Bottle gourd', te: 'సొరకాయ', sell: 'pc', pack: '1 piece', qty: [1, 2, 3], step: 1, brands: { 'Fresh': 35 }, kw: 'sorakaya anapakaya' },
        { id: 'cucumber', name: 'Cucumber', te: 'దోసకాయ', brands: { 'Fresh': 40 }, kw: 'dosakaya keera' },
        { id: 'bananas', name: 'Bananas', te: 'అరటిపండ్లు', sell: 'pc', qty: [1, 2, 3], step: 1, brands: { 'Fresh': { 'Half dozen': 30, '1 dozen': 60 } }, kw: 'arati pandu banana' },
        { id: 'apples', name: 'Apples', te: 'యాపిల్స్', brands: { 'Fresh': 180 }, qty: [0.5, 1, 2], step: 0.5, kw: 'apple' },
        { id: 'oranges', name: 'Oranges', te: 'కమలాపండ్లు', brands: { 'Fresh': 100 }, qty: [0.5, 1, 2], step: 0.5, kw: 'kamala pandu orange' },
        { id: 'coconut', name: 'Coconut (fresh)', te: 'కొబ్బరికాయ', sell: 'pc', pack: '1 coconut', qty: [1, 2, 5], step: 1, brands: { 'Fresh': 35 }, kw: 'kobbari kaya' }
      ] },
      { id: 'dairy-eggs', name: 'Dairy & eggs', te: 'పాలు, పెరుగు & గుడ్లు', sell: 'pc', qty: [1, 2, 5, 10], step: 1, items: [
        { id: 'milk', name: 'Milk packets', te: 'పాల ప్యాకెట్లు', qty: [1, 2, 4, 6], brands: { 'Heritage': { '500 ml': 34, '1 L': 68 }, 'Dodla': { '500 ml': 33, '1 L': 66 }, 'Jersey': { '500 ml': 33, '1 L': 66 } }, kw: 'palu milk' },
        { id: 'curd', name: 'Curd', te: 'పెరుగు', brands: { 'Heritage': { 'Cup 200 g': 25, 'Packet 500 g': 40 }, 'Dodla': { 'Cup 200 g': 22, 'Packet 500 g': 38 } }, kw: 'perugu dahi' },
        { id: 'buttermilk', name: 'Buttermilk', te: 'మజ్జిగ', pack: '200 ml packet', brands: { 'Heritage': 12, 'Dodla': 10 }, kw: 'majjiga' },
        { id: 'lassi', name: 'Lassi', te: 'లస్సీ', pack: '200 ml', brands: { 'Heritage': 25, 'Amul': 25 }, kw: 'lassi' },
        { id: 'butter', name: 'Butter', te: 'వెన్న', qty: [1, 2, 3], brands: { 'Amul': { '100 g': 62, '500 g': 290 }, 'Heritage': { '100 g': 58 } }, kw: 'venna butter' },
        { id: 'paneer', name: 'Paneer', te: 'పనీర్', pack: '200 g', qty: [1, 2, 3], brands: { 'Amul': 95, 'Heritage': 90 }, kw: 'paneer' },
        { id: 'cheese', name: 'Cheese', te: 'చీజ్', pack: '200 g', qty: [1, 2, 3], brands: { 'Amul': 150, 'Britannia': 145 }, types: [['Slices', 'స్లైసులు'], ['Cubes', 'క్యూబ్స్']], kw: 'cheese' },
        { id: 'fresh-cream', name: 'Fresh cream', te: 'ఫ్రెష్ క్రీమ్', pack: '200 ml', qty: [1, 2, 3], brands: { 'Amul': 75 }, kw: 'cream meegada' },
        { id: 'flavoured-milk', name: 'Flavoured milk', te: 'ఫ్లేవర్డ్ మిల్క్', pack: '180 ml', brands: { 'Amul Kool': 30, 'Heritage': 25 }, types: [['Badam', 'బాదం'], ['Rose', 'రోజ్'], ['Chocolate', 'చాక్లెట్']], kw: 'badam milk' },
        { id: 'eggs', name: 'Eggs', te: 'గుడ్లు', qty: [1, 2, 6, 12], brands: { 'Farm eggs': { '1 egg': 7, 'Tray of 30': 195 }, 'Country eggs (natu)': { '1 egg': 15 } }, kw: 'gudlu guddu egg kodi' }
      ] }
    ] },

  /* ======================================================================
     4. SNACKS, SWEETS & DRINKS
     ====================================================================== */
  { id: 'snacks', name: 'Snacks, Sweets & Drinks', te: 'స్నాక్స్, స్వీట్లు & డ్రింక్స్', short: 'Snacks & Drinks', shortTe: 'స్నాక్స్ & డ్రింక్స్', icon: 'cup', img: 'cat/snacks-drinks',
    blurb: 'Biscuits, chocolates, namkeen, cool drinks, tea and coffee', blurbTe: 'బిస్కెట్లు, చాక్లెట్లు, మిక్చర్, కూల్ డ్రింక్స్, టీ, కాఫీ',
    subs: [
      { id: 'biscuits', name: 'Biscuits & bakery', te: 'బిస్కెట్లు & బేకరీ', sell: 'pc', pack: '1 pack', qty: [1, 2, 5, 10], step: 1, items: [
        { id: 'glucose-biscuits', name: 'Glucose biscuits', te: 'గ్లూకోజ్ బిస్కెట్లు', pack: 'small pack', brands: { 'Parle-G': 10, 'Britannia Tiger': 10, 'Sunfeast Glucose': 10 }, kw: 'biscuit glucose parle' },
        { id: 'marie-biscuits', name: 'Marie biscuits', te: 'మేరీ బిస్కెట్లు', brands: { 'Britannia Marie Gold': 40, 'Sunfeast Marie Light': 35 }, kw: 'marie biscuit' },
        { id: 'cream-biscuits', name: 'Cream biscuits', te: 'క్రీమ్ బిస్కెట్లు', brands: { 'Britannia Bourbon': 30, 'Oreo': 30, 'Sunfeast Bounce': 20 }, kw: 'cream biscuit bourbon' },
        { id: 'butter-cookies', name: 'Butter cookies', te: 'బటర్ కుకీలు', brands: { 'Britannia Good Day': 30, 'Unibic': 35 }, kw: 'cookies butter biscuit' },
        { id: 'salted-crackers', name: 'Salted crackers', te: 'ఉప్పు బిస్కెట్లు (క్రాకర్స్)', brands: { 'Britannia 50-50': 20, 'Parle Monaco': 20, 'Parle Krackjack': 20 }, kw: 'salt biscuit crackers' },
        { id: 'digestive-biscuits', name: 'Digestive biscuits', te: 'డైజెస్టివ్ బిస్కెట్లు', brands: { "McVitie's": 80, 'Britannia NutriChoice': 60 }, kw: 'digestive biscuit' },
        { id: 'rusk', name: 'Rusk', te: 'రస్క్', brands: { 'Britannia Toastea': 40, 'Local bakery': 30 }, kw: 'rusk toast' },
        { id: 'packet-cakes', name: 'Packet cakes', te: 'ప్యాకెట్ కేకులు', brands: { 'Britannia': 25, 'Winkies': 25 }, kw: 'cake' },
        { id: 'bread', name: 'Bread', te: 'బ్రెడ్', pack: '1 loaf', qty: [1, 2, 3], brands: { 'Modern': 45, 'Local bakery': 40 }, types: [['White', 'తెల్లది'], ['Brown', 'బ్రౌన్']], kw: 'bread' },
        { id: 'buns', name: 'Buns', te: 'బన్నులు', pack: 'pack of 4', qty: [1, 2, 3], brands: { 'Local bakery': 30 }, kw: 'bun' },
        { id: 'puffs', name: 'Puffs', te: 'పఫ్స్', pack: '1 puff', brands: { 'Local bakery': 20 }, types: [['Veg', 'వెజ్'], ['Egg', 'ఎగ్']], kw: 'puff' }
      ] },
      { id: 'chocolates', name: 'Chocolates & candies', te: 'చాక్లెట్లు & క్యాండీలు', sell: 'pc', pack: '1 piece', qty: [1, 2, 5, 10], step: 1, items: [
        { id: 'milk-chocolate-bars', name: 'Milk chocolate bars', te: 'మిల్క్ చాక్లెట్లు', pack: '1 bar', brands: { 'Cadbury Dairy Milk': 50, 'Amul': 45 }, kw: 'chocolate dairy milk' },
        { id: 'wafer-chocolates', name: 'Wafer chocolates', te: 'వేఫర్ చాక్లెట్లు', pack: '1 bar', brands: { 'KitKat': 20, 'Perk': 10, 'Munch': 10 }, kw: 'wafer chocolate' },
        { id: 'chocolate-eclairs', name: 'Chocolate eclairs', te: 'చాక్లెట్ ఎక్లెయిర్స్', qty: [5, 10, 20, 50], brands: { 'Cadbury Eclairs': 2 }, kw: 'eclairs toffee' },
        { id: 'toffees', name: 'Toffees', te: 'టోఫీలు', qty: [5, 10, 20, 50], brands: { 'Parle Melody': 1, 'Alpenliebe': 1, 'Kopiko': 2 }, kw: 'toffee chocolate' },
        { id: 'lollipops', name: 'Lollipops', te: 'లాలీపాప్‌లు', brands: { 'Chupa Chups': 10, 'Alpenliebe Lollipop': 5 }, kw: 'lollipop' },
        { id: 'peppermints', name: 'Peppermints', te: 'పిప్పరమెంట్లు', pack: '1 roll', brands: { 'Polo': 10, 'Mentos': 10 }, kw: 'pippermint mint' },
        { id: 'jelly-candies', name: 'Jelly candies', te: 'జెల్లీ క్యాండీలు', pack: '1 packet', brands: { 'Local': 10 }, kw: 'jelly candy' },
        { id: 'chewing-gum', name: 'Chewing gum', te: 'చూయింగ్ గమ్', qty: [2, 5, 10, 20], brands: { 'Center Fresh': 2, 'Boomer': 2, 'Happydent': 2 }, kw: 'chewing gum bubble' },
        { id: 'chikki', name: 'Chikki', te: 'చిక్కీ (పల్లీ పట్టీ)', pack: '1 bar', brands: { 'Local': 10 }, types: [['Peanut', 'పల్లీ'], ['Sesame', 'నువ్వుల']], kw: 'palli patti chikki' },
        { id: 'candy-sticks', name: 'Candy sticks', te: 'క్యాండీ స్టిక్స్', pack: '1 stick', brands: { 'Local': 5 }, kw: 'candy' },
        { id: 'cream-rolls', name: 'Cream rolls', te: 'క్రీమ్ రోల్స్', brands: { 'Local bakery': 10 }, kw: 'cream roll' }
      ] },
      { id: 'chips-namkeen', name: 'Chips & namkeen', te: 'చిప్స్ & మిక్చర్', sell: 'kg', qty: [0.1, 0.25, 0.5, 1], step: 0.05, items: [
        { id: 'potato-chips', name: 'Potato chips', te: 'ఆలూ చిప్స్', sell: 'pc', pack: '1 packet', qty: [1, 2, 5, 10], step: 1, brands: { "Lay's": 20, 'Bingo': 20, 'Local': 10 }, kw: 'chips aloo lays' },
        { id: 'banana-chips', name: 'Banana chips', te: 'అరటి చిప్స్', brands: { 'Loose': 320 }, kw: 'arati chips' },
        { id: 'corn-puffs', name: 'Corn & masala puffs', te: 'కార్న్ పఫ్స్', sell: 'pc', pack: '1 packet', qty: [1, 2, 5, 10], step: 1, brands: { 'Kurkure': 20, 'Bingo Tedhe Medhe': 20 }, kw: 'kurkure puffs' },
        { id: 'mixture', name: 'Mixture', te: 'మిక్చర్', brands: { 'Loose': 260, "Haldiram's": 400 }, kw: 'mixture namkeen' },
        { id: 'murukku', name: 'Murukku', te: 'మురుకులు (జంతికలు)', brands: { 'Loose': 280 }, kw: 'jantikalu chakralu murukulu' },
        { id: 'sev', name: 'Sev', te: 'సేవ్ (కారప్పూస)', brands: { 'Loose': 260, "Haldiram's": 380 }, kw: 'karappusa sev' },
        { id: 'bhujia', name: 'Bhujia', te: 'భుజియా', brands: { "Haldiram's": 420, 'Bikaji': 400 }, kw: 'bhujia' },
        { id: 'roasted-peanuts', name: 'Roasted peanuts', te: 'వేయించిన పల్లీలు', brands: { 'Loose': 220 }, kw: 'palli roasted peanuts' },
        { id: 'roasted-chana', name: 'Roasted chana', te: 'వేయించిన శనగలు', brands: { 'Loose': 160 }, kw: 'putnalu senagalu' },
        { id: 'popcorn', name: 'Popcorn', te: 'పాప్‌కార్న్', sell: 'pc', pack: '1 packet', qty: [1, 2, 5], step: 1, brands: { 'Act II': 30, 'Local': 10 }, kw: 'popcorn' },
        { id: 'fryums', name: 'Fryums', te: 'ఫ్రైమ్స్', sell: 'pc', pack: '200 g', qty: [1, 2, 3], step: 1, brands: { 'Local': 40 }, kw: 'fryums vadiyalu' }
      ] },
      { id: 'cool-drinks', name: 'Cool drinks, juices & water', te: 'కూల్ డ్రింక్స్, జ్యూసులు & నీళ్లు', short: 'Cool drinks & water', sell: 'pc', qty: [1, 2, 4, 6], step: 1, items: [
        { id: 'cola-drinks', name: 'Cola drinks', te: 'కోలా డ్రింక్స్', brands: { 'Thums Up': { '250 ml': 20, '750 ml': 40, '2 L': 95 }, 'Coca-Cola': { '250 ml': 20, '750 ml': 40, '2 L': 95 }, 'Pepsi': { '250 ml': 20, '750 ml': 40, '2 L': 90 } }, kw: 'cool drink coke thumsup' },
        { id: 'lemon-drinks', name: 'Lemon drinks', te: 'నిమ్మ డ్రింక్స్', brands: { 'Sprite': { '250 ml': 20, '750 ml': 40, '2 L': 95 }, '7Up': { '250 ml': 20, '750 ml': 40 }, 'Limca': { '250 ml': 20, '750 ml': 40 } }, kw: 'sprite lemon cool drink' },
        { id: 'orange-drinks', name: 'Orange drinks', te: 'ఆరెంజ్ డ్రింక్స్', brands: { 'Fanta': { '250 ml': 20, '750 ml': 40 }, 'Mirinda': { '250 ml': 20, '750 ml': 40 } }, kw: 'fanta orange cool drink' },
        { id: 'mango-drinks', name: 'Mango drinks', te: 'మామిడి డ్రింక్స్', brands: { 'Maaza': { '250 ml': 20, '600 ml': 40, '1.2 L': 75 }, 'Frooti': { '200 ml': 15, '600 ml': 40 }, 'Slice': { '250 ml': 20, '600 ml': 40 } }, kw: 'maaza mango frooti' },
        { id: 'soda', name: 'Soda', te: 'సోడా', brands: { 'Kinley': { '750 ml': 20 }, 'Goli soda (local)': { '1 bottle': 15 } }, kw: 'soda goli' },
        { id: 'packaged-drinking-water', name: 'Packaged drinking water', te: 'మంచినీళ్ల బాటిళ్లు', brands: { 'Bisleri': { '500 ml': 10, '1 L': 20, '20 L can': 90 }, 'Kinley': { '500 ml': 10, '1 L': 20 }, 'Local RO': { '20 L can': 35 } }, kw: 'water bottle neellu can' },
        { id: 'fruit-juices', name: 'Fruit juices', te: 'పండ్ల రసాలు', brands: { 'Real': { '200 ml': 25, '1 L': 120 }, 'Tropicana': { '200 ml': 25, '1 L': 125 } }, types: [['Mixed fruit', 'మిక్స్‌డ్ ఫ్రూట్'], ['Orange', 'ఆరెంజ్'], ['Guava', 'జామ']], kw: 'juice' },
        { id: 'energy-drinks', name: 'Energy drinks', te: 'ఎనర్జీ డ్రింక్స్', pack: '250 ml', brands: { 'Sting': 20, 'Red Bull': 125 }, kw: 'energy sting' },
        { id: 'coconut-water', name: 'Coconut water', te: 'కొబ్బరి నీళ్లు', brands: { 'Tender coconut': { '1 coconut': 40 }, 'Paper Boat': { '200 ml': 50 } }, kw: 'kobbari neellu bondam' },
        { id: 'sharbat-syrups', name: 'Sharbat syrups', te: 'షర్బత్ సిరప్‌లు', pack: '750 ml', qty: [1, 2], brands: { 'Rooh Afza': 170, 'Nannari (local)': 120 }, kw: 'sharbat nannari rooh afza' },
        { id: 'ice-cream', name: 'Ice cream', te: 'ఐస్ క్రీమ్', brands: { 'Amul': { 'Cup 100 ml': 20, 'Cone': 40, 'Family pack 700 ml': 180 }, 'Arun': { 'Cup 100 ml': 25, 'Cone': 45 } }, kw: 'ice cream' }
      ] },
      { id: 'tea-coffee', name: 'Tea, coffee & health drinks', te: 'టీ, కాఫీ & హెల్త్ డ్రింక్స్', short: 'Tea & coffee', sell: 'pc', qty: [1, 2, 3], step: 1, items: [
        { id: 'tea-powder', name: 'Tea powder', te: 'టీ పొడి', sell: 'kg', qty: [0.1, 0.25, 0.5, 1], step: 0.05, brands: { 'Loose': 400, 'Red Label': 480, '3 Roses': 500 }, kw: 'tea chai podi' },
        { id: 'tea-bags', name: 'Tea bags', te: 'టీ బ్యాగులు', pack: 'box of 25', brands: { 'Red Label': 75, 'Tetley': 90 }, kw: 'tea bags' },
        { id: 'green-tea', name: 'Green tea', te: 'గ్రీన్ టీ', pack: 'box of 25', brands: { 'Tetley': 150, 'Lipton': 160 }, kw: 'green tea' },
        { id: 'instant-coffee', name: 'Instant coffee', te: 'ఇన్‌స్టంట్ కాఫీ', brands: { 'Nescafé Classic': { '45 g jar': 175, '100 g': 340 }, 'Bru Instant': { '50 g': 145, '100 g': 280 } }, kw: 'coffee nescafe bru' },
        { id: 'filter-coffee-powder', name: 'Filter coffee powder', te: 'ఫిల్టర్ కాఫీ పొడి', sell: 'kg', qty: [0.1, 0.25, 0.5], step: 0.05, brands: { 'Narasus': 700, 'Bru Green Label': 640, 'Local': 560 }, kw: 'filter coffee podi' },
        { id: 'malt-drinks', name: 'Malt drinks', te: 'మాల్ట్ డ్రింక్స్ (హార్లిక్స్, బూస్ట్)', pack: '500 g', brands: { 'Horlicks': 260, 'Boost': 260, 'Bournvita': 250 }, kw: 'horlicks boost bournvita health drink' },
        { id: 'milk-powder', name: 'Milk powder', te: 'పాల పొడి', pack: '500 g', brands: { 'Amul Spray': 260, 'Nestlé Everyday': 250 }, kw: 'palu podi milk powder' },
        { id: 'cocoa-powder', name: 'Cocoa powder', te: 'కోకో పొడి', pack: '150 g', brands: { 'Cadbury': 220, "Hershey's": 230 }, kw: 'cocoa' },
        { id: 'glucose-powder', name: 'Glucose powder', te: 'గ్లూకోజ్ పొడి', pack: '500 g', brands: { 'Glucon-D': 170, 'Dabur Glucose': 140 }, kw: 'glucose glucon' },
        { id: 'ors-sachets', name: 'ORS sachets', te: 'ఓఆర్ఎస్ ప్యాకెట్లు', pack: '1 sachet (21 g)', qty: [1, 2, 5, 10], brands: { 'Electral': 22 }, kw: 'ors electral' }
      ] }
    ] },

  /* ======================================================================
     5. PACKAGED & READY FOODS
     ====================================================================== */
  { id: 'packaged', name: 'Packaged & Ready Foods', te: 'ప్యాకెట్ & రెడీ ఆహారాలు', short: 'Packaged Foods', shortTe: 'ప్యాకెట్ ఆహారాలు', icon: 'jar', img: 'cat/packaged',
    blurb: 'Noodles, breakfast mixes, sauces, pickles and dry fruits', blurbTe: 'నూడుల్స్, టిఫిన్ మిక్స్‌లు, సాస్‌లు, పచ్చళ్లు, డ్రై ఫ్రూట్స్',
    subs: [
      { id: 'noodles', name: 'Noodles, pasta & vermicelli', te: 'నూడుల్స్, పాస్తా & సేమియా', short: 'Noodles & semiya', sell: 'pc', qty: [1, 2, 4, 6], step: 1, items: [
        { id: 'instant-noodles', name: 'Instant noodles', te: 'ఇన్‌స్టంట్ నూడుల్స్', pack: '1 pack (70 g)', qty: [1, 2, 4, 12], brands: { 'Maggi': 15, 'Yippee': 15, 'Top Ramen': 15 }, kw: 'maggi noodles' },
        { id: 'cup-noodles', name: 'Cup noodles', te: 'కప్ నూడుల్స్', pack: '1 cup', brands: { 'Maggi Cuppa': 50, 'Yippee Cup': 45 }, kw: 'cup noodles' },
        { id: 'macaroni', name: 'Macaroni', te: 'మాకరోని', pack: '400 g', brands: { 'Bambino': 50, 'Local': 35 }, kw: 'macaroni' },
        { id: 'pasta', name: 'Pasta', te: 'పాస్తా', pack: '500 g', brands: { 'Bambino': 60, 'Del Monte': 110 }, kw: 'pasta penne' },
        { id: 'vermicelli', name: 'Vermicelli', te: 'వర్మిసెల్లి', pack: '450 g', brands: { 'Bambino': 45, 'MTR': 50 }, types: [['Plain', 'సాదా'], ['Roasted', 'వేయించినది']], kw: 'semiya vermicelli payasam' },
        { id: 'semiya', name: 'Semiya', te: 'సేమియా', pack: '200 g', brands: { 'Local': 20, 'Bambino': 25 }, kw: 'semiya semya' },
        { id: 'rice-sevai', name: 'Rice sevai', te: 'రైస్ సేవై (బియ్యం సేమియా)', pack: '450 g', brands: { 'Anil': 70, 'MTR': 80 }, kw: 'rice sevai idiyappam' }
      ] },
      { id: 'breakfast', name: 'Breakfast & ready mixes', te: 'టిఫిన్ & రెడీ మిక్స్‌లు', short: 'Breakfast & mixes', sell: 'pc', qty: [1, 2, 3], step: 1, items: [
        { id: 'cornflakes', name: 'Cornflakes', te: 'కార్న్‌ఫ్లేక్స్', pack: '250 g', brands: { "Kellogg's": 120, "Bagrry's": 110 }, kw: 'cornflakes' },
        { id: 'muesli', name: 'Muesli', te: 'మ్యూస్లీ', pack: '500 g', brands: { "Kellogg's": 299, "Bagrry's": 260 }, kw: 'muesli' },
        { id: 'oats', name: 'Oats', te: 'ఓట్స్', brands: { 'Quaker': { '500 g': 105, '1 kg': 199 }, 'Saffola': { '500 g': 99, '1 kg': 189 } }, kw: 'oats' },
        { id: 'idli-dosa-mix', name: 'Idli & dosa mix', te: 'ఇడ్లీ, దోశ మిక్స్', pack: '500 g', brands: { 'MTR': 99, 'Aachi': 80, 'Gits': 85 }, types: [['Idli', 'ఇడ్లీ'], ['Dosa', 'దోశ']], kw: 'idli dosa mix' },
        { id: 'upma-mix', name: 'Upma mix', te: 'ఉప్మా మిక్స్', pack: '200 g', brands: { 'MTR': 55, 'Aachi': 45 }, kw: 'upma' },
        { id: 'pongal-mix', name: 'Pongal mix', te: 'పొంగల్ మిక్స్', pack: '200 g', brands: { 'MTR': 60 }, kw: 'pongal' },
        { id: 'gulab-jamun-mix', name: 'Gulab jamun mix', te: 'గులాబ్ జామూన్ మిక్స్', pack: '200 g', brands: { 'MTR': 95, 'Gits': 85 }, kw: 'gulab jamun' },
        { id: 'jalebi-mix', name: 'Jalebi mix', te: 'జిలేబీ మిక్స్', pack: '200 g', brands: { 'Gits': 75 }, kw: 'jilebi jalebi' },
        { id: 'custard-powder', name: 'Custard powder', te: 'కస్టర్డ్ పౌడర్', pack: '100 g', brands: { 'Weikfield': 45, 'Brown & Polson': 50 }, kw: 'custard' },
        { id: 'jelly-crystals', name: 'Jelly crystals', te: 'జెల్లీ క్రిస్టల్స్', pack: '90 g', brands: { 'Weikfield': 40 }, kw: 'jelly' },
        { id: 'payasam-mix', name: 'Payasam mix', te: 'పాయసం మిక్స్', pack: '200 g', brands: { 'MTR': 85, 'Aachi': 70 }, kw: 'payasam kheer' },
        { id: 'ready-to-eat-meals', name: 'Ready-to-eat meals', te: 'రెడీ-టు-ఈట్ భోజనాలు', pack: '300 g', brands: { 'MTR': 120, "Haldiram's": 110 }, kw: 'ready to eat meal' }
      ] },
      { id: 'sauces', name: 'Sauces, jams & spreads', te: 'సాస్‌లు, జామ్‌లు & స్ప్రెడ్‌లు', short: 'Sauces & jams', sell: 'pc', qty: [1, 2, 3], step: 1, items: [
        { id: 'tomato-ketchup', name: 'Tomato ketchup', te: 'టమాటా కెచప్', brands: { 'Kissan': { '200 g': 55, '1 kg': 160 }, 'Maggi': { '200 g': 60, '1 kg': 165 } }, kw: 'ketchup sauce' },
        { id: 'chilli-sauce', name: 'Chilli sauce', te: 'చిల్లీ సాస్', pack: '200 g', brands: { "Ching's": 60, 'Maggi': 65 }, kw: 'chilli sauce' },
        { id: 'soy-sauce', name: 'Soy sauce', te: 'సోయా సాస్', pack: '200 g', brands: { "Ching's": 55, 'Tops': 45 }, kw: 'soya sauce' },
        { id: 'vinegar', name: 'Vinegar', te: 'వెనిగర్', pack: '610 ml', brands: { 'Tops': 40, "Ching's": 45 }, kw: 'vinegar' },
        { id: 'mayonnaise', name: 'Mayonnaise', te: 'మయోనైస్', pack: '250 g', brands: { 'Veeba': 99, 'Dr. Oetker FunFoods': 105 }, kw: 'mayonnaise mayo' },
        { id: 'fruit-jam', name: 'Fruit jam', te: 'ఫ్రూట్ జామ్', pack: '200 g', brands: { 'Kissan': 80, 'Mapro': 95 }, types: [['Mixed fruit', 'మిక్స్‌డ్ ఫ్రూట్'], ['Mango', 'మామిడి'], ['Pineapple', 'అనాస']], kw: 'jam' },
        { id: 'peanut-butter', name: 'Peanut butter', te: 'పీనట్ బటర్', pack: '340 g', brands: { 'Pintola': 190, 'Sundrop': 170 }, kw: 'peanut butter' },
        { id: 'chocolate-spread', name: 'Chocolate spread', te: 'చాక్లెట్ స్ప్రెడ్', pack: '350 g', brands: { 'Nutella': 380, "Hershey's": 220 }, kw: 'chocolate spread nutella' },
        { id: 'honey', name: 'Honey', te: 'తేనె', pack: '250 g', brands: { 'Dabur': 120, 'Saffola': 115 }, kw: 'thene honey' }
      ] },
      { id: 'pickles', name: 'Pickles, papads & chutneys', te: 'పచ్చళ్లు, అప్పడాలు & పొడులు', short: 'Pickles & papads', sell: 'kg', qty: [0.25, 0.5, 1, 2], step: 0.25, items: [
        { id: 'mango-pickle', name: 'Mango pickle (avakaya)', te: 'ఆవకాయ', brands: { 'Local': 400, 'Priya': 480 }, kw: 'avakaya mamidi pachadi mango pickle' },
        { id: 'lemon-pickle', name: 'Lemon pickle', te: 'నిమ్మకాయ పచ్చడి', brands: { 'Local': 350, 'Priya': 440 }, kw: 'nimmakaya pachadi' },
        { id: 'tomato-pickle', name: 'Tomato pickle', te: 'టమాటా పచ్చడి', brands: { 'Local': 380, 'Priya': 460 }, kw: 'tomato pachadi' },
        { id: 'gongura-pickle', name: 'Gongura pickle', te: 'గోంగూర పచ్చడి', brands: { 'Local': 400, 'Priya': 480 }, kw: 'gongura pachadi' },
        { id: 'mixed-vegetable-pickle', name: 'Mixed vegetable pickle', te: 'మిక్స్‌డ్ వెజ్ పచ్చడి', brands: { 'Local': 360, 'Priya': 440 }, kw: 'mixed pickle pachadi' },
        { id: 'papad', name: 'Papad (appalam)', te: 'అప్పడాలు', sell: 'pc', pack: '200 g', qty: [1, 2, 3], step: 1, brands: { 'Lijjat': 60, 'Local': 45 }, kw: 'appadalu appalam papad' },
        { id: 'vadiyalu', name: 'Sandige & vadiyalu', te: 'వడియాలు', qty: [0.1, 0.25, 0.5], step: 0.05, brands: { 'Local': 300 }, kw: 'vadiyalu sandige' },
        { id: 'ready-chutney-powders', name: 'Ready chutney powders', te: 'రెడీ పచ్చడి పొడులు', sell: 'pc', pack: '100 g', qty: [1, 2, 3], step: 1, brands: { 'Priya': 50, 'Local': 45 }, types: [['Peanut', 'పల్లీ'], ['Dal', 'కంది'], ['Sesame', 'నువ్వుల']], kw: 'podi chutney powder' },
        { id: 'tamarind-paste', name: 'Tamarind paste', te: 'చింతపండు పేస్ట్', sell: 'pc', pack: '200 g', qty: [1, 2, 3], step: 1, brands: { 'Priya': 60, 'Aachi': 55 }, kw: 'chintapandu paste' }
      ] },
      { id: 'dry-fruits', name: 'Dry fruits & nuts', te: 'డ్రై ఫ్రూట్స్ & గింజలు', sell: 'kg', qty: [0.05, 0.1, 0.25, 0.5], step: 0.05, items: [
        { id: 'cashew', name: 'Cashew', te: 'జీడిపప్పు', brands: { 'Loose': 900, 'Packet': 1050 }, kw: 'jeedipappu kaju cashew' },
        { id: 'almonds', name: 'Almonds', te: 'బాదం', brands: { 'Loose': 850, 'Packet': 950 }, kw: 'badam' },
        { id: 'pistachio', name: 'Pistachio', te: 'పిస్తా', brands: { 'Loose': 1400 }, kw: 'pista' },
        { id: 'raisins', name: 'Raisins', te: 'కిస్మిస్ (ఎండు ద్రాక్ష)', brands: { 'Loose': 400 }, kw: 'kismis endu draksha' },
        { id: 'dates', name: 'Dates', te: 'ఖర్జూరం', brands: { 'Loose': 240, 'Lion': 280 }, qty: [0.25, 0.5, 1], step: 0.25, kw: 'kharjuram dates' },
        { id: 'walnuts', name: 'Walnuts', te: 'అక్రోట్లు (వాల్‌నట్స్)', brands: { 'Loose': 1300 }, kw: 'akrot walnut' },
        { id: 'figs', name: 'Figs', te: 'అంజీర్', brands: { 'Loose': 1200 }, kw: 'anjeer anjura' },
        { id: 'makhana', name: 'Makhana (fox nuts)', te: 'మఖానా (తామర గింజలు)', brands: { 'Loose': 1100 }, qty: [0.05, 0.1, 0.25], kw: 'makhana phool' },
        { id: 'dry-fruit-mix', name: 'Dry fruit mix', te: 'డ్రై ఫ్రూట్ మిక్స్', brands: { 'Loose': 1000 }, kw: 'dry fruits mix' },
        { id: 'dry-coconut-slices', name: 'Dry coconut slices', te: 'ఎండు కొబ్బరి ముక్కలు', brands: { 'Loose': 260 }, qty: [0.1, 0.25, 0.5], kw: 'endu kobbari mukkalu' }
      ] }
    ] },

  /* ======================================================================
     6. HOUSEHOLD, CLEANING & POOJA
     ====================================================================== */
  { id: 'household', name: 'Household, Cleaning & Pooja', te: 'ఇంటి సామాన్లు, శుభ్రత & పూజ', short: 'Home & Pooja', shortTe: 'ఇల్లు & పూజ', icon: 'bucket', img: 'cat/cleaning',
    blurb: 'Washing, cleaning, pest control and pooja items', blurbTe: 'బట్టలు, గిన్నెలు, ఇల్లు శుభ్రత, పూజ సామాన్లు',
    subs: [
      { id: 'laundry', name: 'Laundry', te: 'బట్టల ఉతుకు', sell: 'pc', qty: [1, 2, 3, 5], step: 1, items: [
        { id: 'detergent-powder', name: 'Detergent powder', te: 'డిటర్జెంట్ పౌడర్', brands: { 'Surf Excel': { '500 g': 75, '1 kg': 150 }, 'Rin': { '500 g': 55, '1 kg': 110 }, 'Wheel': { '500 g': 35, '1 kg': 70 } }, kw: 'surf detergent washing powder battala sabbu' },
        { id: 'liquid-detergent', name: 'Liquid detergent', te: 'లిక్విడ్ డిటర్జెంట్', brands: { 'Surf Excel Matic': { '500 ml': 120, '1 L': 230 }, 'Ariel Matic': { '1 L': 240 } }, kw: 'liquid detergent' },
        { id: 'washing-bar', name: 'Washing bar', te: 'బట్టల సబ్బు', pack: '1 bar', qty: [1, 2, 5, 10], brands: { 'Rin': 12, 'Wheel': 10, 'Sunlight': 12 }, kw: 'battala sabbu bar soap' },
        { id: 'fabric-softener', name: 'Fabric softener', te: 'ఫ్యాబ్రిక్ సాఫ్ట్‌నర్', brands: { 'Comfort': { '200 ml': 60, '860 ml': 230 } }, kw: 'comfort softener' },
        { id: 'fabric-whitener', name: 'Fabric whitener (neel)', te: 'నీలిమందు (నీల్)', pack: '1 bottle', brands: { 'Robin Blue': 20, 'Ujala': 30 }, kw: 'neeli mandu neel ujala robin' },
        { id: 'stain-remover', name: 'Stain remover', te: 'మరకల రిమూవర్', pack: '200 g', brands: { 'Vanish': 120 }, kw: 'stain marakalu' },
        { id: 'washing-soda', name: 'Washing soda', te: 'బట్టల సోడా', sell: 'kg', qty: [0.5, 1, 2], step: 0.5, brands: { 'Loose': 30 }, kw: 'chakali soda battala soda' },
        { id: 'clothes-pegs', name: 'Clothes pegs', te: 'బట్టల క్లిప్పులు', pack: 'pack of 12', brands: { 'Local': 40 }, kw: 'clips pegs' },
        { id: 'clothes-line-rope', name: 'Clothes line rope', te: 'బట్టల తాడు (దండెం తాడు)', pack: '10 metres', brands: { 'Local': 40 }, kw: 'dandem thadu rope' }
      ] },
      { id: 'dishwash', name: 'Dish wash & kitchen cleaning', te: 'గిన్నెలు & వంటగది శుభ్రత', short: 'Dish wash', sell: 'pc', pack: '1 piece', qty: [1, 2, 3, 5], step: 1, items: [
        { id: 'dish-wash-bar', name: 'Dish wash bar', te: 'గిన్నెల సబ్బు', pack: '1 bar', brands: { 'Vim': 20, 'Exo': 20 }, kw: 'ginnela sabbu vim bar' },
        { id: 'dish-wash-liquid', name: 'Dish wash liquid & gel', te: 'గిన్నెల లిక్విడ్', brands: { 'Vim': { '250 ml': 55, '500 ml': 95 }, 'Pril': { '425 ml': 99 }, 'Exo': { '250 ml': 50 } }, kw: 'ginnela liquid vim gel' },
        { id: 'scrubber', name: 'Scrubber', te: 'స్క్రబ్బర్', brands: { 'Scotch-Brite': 20, 'Local': 10 }, kw: 'scrubber' },
        { id: 'steel-wire-scrub', name: 'Steel wire scrub', te: 'స్టీల్ పీచు', brands: { 'Scotch-Brite': 25, 'Local': 10 }, kw: 'steel peechu wire' },
        { id: 'sponge', name: 'Sponge', te: 'స్పాంజ్', brands: { 'Scotch-Brite': 30, 'Local': 15 }, kw: 'sponge' },
        { id: 'kitchen-tissue-roll', name: 'Kitchen tissue roll', te: 'కిచెన్ టిష్యూ రోల్', pack: '1 roll', brands: { 'Origami': 60, 'Premier': 55 }, kw: 'tissue roll' },
        { id: 'aluminium-foil', name: 'Aluminium foil', te: 'అల్యూమినియం ఫాయిల్', pack: '9 m roll', brands: { 'Freshwrapp': 90, 'Local': 70 }, kw: 'foil' },
        { id: 'napkins', name: 'Napkins', te: 'నాప్‌కిన్స్ (టిష్యూ పేపర్)', pack: 'pack of 50', brands: { 'Origami': 40, 'Local': 25 }, kw: 'tissue napkin' },
        { id: 'garbage-bags', name: 'Garbage bags', te: 'చెత్త సంచులు', pack: 'roll of 30', brands: { 'Ezee': 80, 'Local': 50 }, kw: 'chetta sanchulu dustbin cover' },
        { id: 'gas-lighter', name: 'Gas lighter', te: 'గ్యాస్ లైటర్', brands: { 'Prestige': 120, 'Local': 60 }, kw: 'gas lighter' }
      ] },
      { id: 'floor-cleaning', name: 'Floor, toilet & bathroom cleaning', te: 'నేల, టాయిలెట్ & బాత్‌రూమ్ శుభ్రత', short: 'Floor & toilet', sell: 'pc', pack: '1 piece', qty: [1, 2, 3], step: 1, items: [
        { id: 'floor-cleaner', name: 'Floor cleaner', te: 'ఫ్లోర్ క్లీనర్', brands: { 'Lizol': { '500 ml': 115, '1 L': 220 }, 'Local': { '1 L': 80 } }, kw: 'floor cleaner lizol' },
        { id: 'phenyl', name: 'Phenyl', te: 'ఫినాయిల్', pack: '1 L', brands: { 'Local': 60 }, kw: 'phenyl phenoil' },
        { id: 'toilet-cleaner', name: 'Toilet cleaner', te: 'టాయిలెట్ క్లీనర్', brands: { 'Harpic': { '500 ml': 105, '1 L': 199 }, 'Domex': { '500 ml': 95 } }, kw: 'harpic toilet' },
        { id: 'bleaching-powder', name: 'Bleaching powder', te: 'బ్లీచింగ్ పౌడర్', sell: 'kg', qty: [0.5, 1], step: 0.5, brands: { 'Loose': 60 }, kw: 'bleaching' },
        { id: 'glass-cleaner', name: 'Glass cleaner', te: 'గ్లాస్ క్లీనర్', pack: '500 ml', brands: { 'Colin': 110 }, kw: 'colin glass' },
        { id: 'hand-wash-liquid', name: 'Hand wash liquid', te: 'హ్యాండ్ వాష్', brands: { 'Lifebuoy': { '190 ml refill': 50, '200 ml bottle': 99 }, 'Dettol': { '175 ml refill': 55, '200 ml bottle': 105 } }, kw: 'hand wash' },
        { id: 'broom', name: 'Broom', te: 'చీపురు', pack: '1 broom', brands: { 'Local': 80 }, types: [['Soft', 'మెత్తది'], ['Coconut stick', 'కొబ్బరి పుల్లలు']], kw: 'cheepuru broom' },
        { id: 'floor-wiper', name: 'Floor wiper', te: 'ఫ్లోర్ వైపర్', brands: { 'Gala': 180, 'Local': 120 }, kw: 'wiper' },
        { id: 'mop', name: 'Mop', te: 'మాప్ (తుడుపు కర్ర)', brands: { 'Gala': 350, 'Local': 200 }, kw: 'mop thudupu' },
        { id: 'dustpan', name: 'Dustpan', te: 'చెత్త చేట', brands: { 'Local': 60 }, kw: 'cheta dustpan' },
        { id: 'toilet-brush', name: 'Toilet brush', te: 'టాయిలెట్ బ్రష్', brands: { 'Gala': 120, 'Local': 70 }, kw: 'toilet brush' },
        { id: 'bucket', name: 'Bucket', te: 'బకెట్', brands: { 'Local': { '16 L': 150, '20 L': 190 } }, kw: 'bucket balti' },
        { id: 'mug', name: 'Mug', te: 'మగ్గు', pack: '1 mug', brands: { 'Local': 40 }, kw: 'mug chembu' }
      ] },
      { id: 'pest-control', name: 'Pest control & air fresheners', te: 'దోమలు, పురుగుల నివారణ & సువాసన', short: 'Pest control', sell: 'pc', qty: [1, 2, 3], step: 1, items: [
        { id: 'mosquito-coils', name: 'Mosquito coils', te: 'దోమల కాయిల్స్', pack: 'pack of 10', brands: { 'Good Knight': 45, 'Mortein': 45 }, kw: 'domala coil mosquito' },
        { id: 'mosquito-vaporiser', name: 'Liquid vaporiser & refills', te: 'దోమల లిక్విడ్ (మెషిన్ & రీఫిల్)', brands: { 'Good Knight': { 'Refill': 85, 'Machine + refill': 105 }, 'All Out': { 'Refill': 85, 'Machine + refill': 105 } }, kw: 'good knight all out refill domalu' },
        { id: 'mosquito-repellent-cream', name: 'Mosquito repellent cream', te: 'దోమల క్రీమ్', pack: '50 g', brands: { 'Odomos': 75 }, kw: 'odomos domala cream' },
        { id: 'cockroach-spray', name: 'Cockroach spray', te: 'బొద్దింకల స్ప్రే', pack: '200 ml', brands: { 'HIT': 199, 'Mortein': 190 }, kw: 'boddinka hit spray' },
        { id: 'insect-chalk', name: 'Lizard & ant chalk', te: 'బల్లి, చీమల చాక్', pack: '1 chalk', qty: [1, 2, 5], brands: { 'Laxman Rekha': 20 }, kw: 'laxman rekha chalk balli cheemalu' },
        { id: 'rat-glue-pads', name: 'Rat glue pads', te: 'ఎలుకల జిగురు ప్యాడ్', pack: '1 pad', brands: { 'Local': 60 }, kw: 'eluka rat glue' },
        { id: 'naphthalene-balls', name: 'Naphthalene balls', te: 'నాఫ్తలీన్ ఉండలు', pack: '100 g', brands: { 'Local': 30 }, kw: 'naphthalene balls' },
        { id: 'room-freshener-spray', name: 'Room freshener spray', te: 'రూమ్ ఫ్రెషనర్ స్ప్రే', pack: '240 ml', brands: { 'Godrej Aer': 220, 'Odonil': 199 }, kw: 'room spray' },
        { id: 'air-freshener-blocks', name: 'Air freshener blocks', te: 'ఎయిర్ ఫ్రెషనర్ బ్లాక్స్', pack: '50 g', brands: { 'Odonil': 55 }, kw: 'odonil block' }
      ] },
      { id: 'pooja', name: 'Pooja & festival items', te: 'పూజ & పండుగ సామాన్లు', short: 'Pooja items', sell: 'pc', qty: [1, 2, 3, 5], step: 1, items: [
        { id: 'agarbatti', name: 'Agarbatti (incense sticks)', te: 'అగరబత్తీలు', pack: 'pack of 3', brands: { 'Cycle': 30, 'Mangaldeep': 30 }, kw: 'agarbatti agarbathi incense pooja' },
        { id: 'dhoop', name: 'Dhoop', te: 'ధూప్ స్టిక్స్', pack: '1 box', brands: { 'Cycle': 40, 'Zed Black': 35 }, kw: 'dhoop dhoopam' },
        { id: 'camphor', name: 'Camphor', te: 'కర్పూరం', pack: '50 g', brands: { 'Mangaldeep': 60, 'Local': 45 }, kw: 'karpuram camphor' },
        { id: 'kumkum', name: 'Kumkum', te: 'కుంకుమ', pack: '100 g', brands: { 'Local': 30 }, kw: 'kumkuma' },
        { id: 'pasupu', name: 'Turmeric (pasupu)', te: 'పసుపు (పూజకు)', pack: '100 g', brands: { 'Local': 25 }, kw: 'pasupu pooja turmeric' },
        { id: 'sandal-paste', name: 'Sandal paste', te: 'గంధం', pack: '1 box', brands: { 'Local': 30 }, kw: 'gandham chandanam' },
        { id: 'vibhuti', name: 'Vibhuti', te: 'విభూతి', pack: '50 g', brands: { 'Local': 20 }, kw: 'vibhuthi bhasmam' },
        { id: 'cotton-wicks', name: 'Cotton wicks', te: 'వత్తులు', pack: 'pack of 100', brands: { 'Local': 20 }, types: [['Round', 'గుండ్రటి'], ['Long', 'పొడవు']], kw: 'vattulu wicks deepam' },
        { id: 'lamp-oil', name: 'Lamp oil', te: 'దీపారాధన నూనె', brands: { 'Local': { '500 ml': 75, '1 L': 140 } }, kw: 'deepam nune lamp oil' },
        { id: 'clay-lamps', name: 'Clay lamps (diyas)', te: 'మట్టి ప్రమిదలు', pack: 'set of 12', brands: { 'Local': 60 }, kw: 'pramidalu diya deepam' },
        { id: 'matchbox', name: 'Matchbox', te: 'అగ్గిపెట్టె', pack: '1 box', qty: [1, 5, 10], brands: { 'Ship': 2, 'Local': 1 }, kw: 'aggipette match' },
        { id: 'pooja-coconut', name: 'Coconuts', te: 'కొబ్బరికాయలు (పూజకు)', pack: '1 coconut', brands: { 'Local': 35 }, kw: 'kobbarikaya pooja coconut' },
        { id: 'betel-leaves', name: 'Betel leaves', te: 'తమలపాకులు', pack: '10 leaves', brands: { 'Fresh': 15 }, kw: 'tamalapaku tamalapakulu paan' },
        { id: 'areca-nuts', name: 'Areca nuts', te: 'వక్కలు', sell: 'kg', qty: [0.05, 0.1, 0.25], step: 0.05, brands: { 'Loose': 600 }, kw: 'vakkalu supari' },
        { id: 'rangoli-colours', name: 'Rangoli colours', te: 'ముగ్గు రంగులు', pack: 'set of 10 colours', brands: { 'Local': 100 }, kw: 'muggu rangulu rangoli' },
        { id: 'sacred-thread', name: 'Sacred thread', te: 'యజ్ఞోపవీతం (జంధ్యం)', pack: '1 thread', brands: { 'Local': 20 }, kw: 'jandhyam yagnopaveetham' }
      ] }
    ] },

  /* ======================================================================
     7. PERSONAL CARE, STATIONERY & GENERAL ITEMS
     ====================================================================== */
  { id: 'personal', name: 'Personal Care, Stationery & General Items', te: 'వ్యక్తిగత సంరక్షణ, స్టేషనరీ & జనరల్', short: 'Personal & General', shortTe: 'వ్యక్తిగత & జనరల్', icon: 'care', img: 'cat/personal-care',
    blurb: 'Soap, shampoo, baby care, school things and home goods', blurbTe: 'సబ్బులు, షాంపూ, పిల్లల సామాన్లు, స్కూల్ సామాన్లు',
    subs: [
      { id: 'bath-hair-oral', name: 'Bath, hair & oral care', te: 'స్నానం, జుట్టు & పళ్లు', short: 'Bath & hair', sell: 'pc', pack: '1 piece', qty: [1, 2, 3, 5], step: 1, items: [
        { id: 'bathing-soap', name: 'Bathing soap', te: 'స్నానపు సబ్బు', pack: '1 bar', qty: [1, 2, 4, 8], brands: { 'Lux': 40, 'Santoor': 38, 'Lifebuoy': 32, 'Dettol': 45 }, kw: 'sabbu snanam soap' },
        { id: 'shampoo', name: 'Shampoo', te: 'షాంపూ', qty: [1, 2, 5, 10], brands: { 'Clinic Plus': { 'Sachet': 2, '175 ml bottle': 110 }, 'Head & Shoulders': { 'Sachet': 3, '180 ml bottle': 190 }, 'Chik': { 'Sachet': 1, '180 ml bottle': 99 } }, kw: 'shampoo sachet' },
        { id: 'conditioner', name: 'Conditioner', te: 'కండిషనర్', pack: '180 ml', brands: { 'Dove': 220, 'Sunsilk': 160 }, kw: 'conditioner' },
        { id: 'hair-oil', name: 'Hair oil', te: 'తల నూనె', brands: { 'Parachute (coconut)': { '100 ml': 55, '250 ml': 125 }, 'Dabur Amla': { '100 ml': 60, '275 ml': 150 } }, kw: 'tala nune kobbari amla hair oil' },
        { id: 'comb', name: 'Comb', te: 'దువ్వెన', pack: '1 comb', brands: { 'Local': 20 }, kw: 'duvvena' },
        { id: 'hair-clips', name: 'Hair clips & rubber bands', te: 'హెయిర్ క్లిప్పులు & రబ్బర్ బ్యాండ్లు', pack: '1 card', brands: { 'Local': 20 }, types: [['Clips', 'క్లిప్పులు'], ['Rubber bands', 'రబ్బర్ బ్యాండ్లు']], kw: 'clips rubber band' },
        { id: 'toothpaste', name: 'Toothpaste', te: 'టూత్‌పేస్ట్', brands: { 'Colgate': { '100 g': 60, '150 g': 90, '200 g': 115 }, 'Pepsodent': { '150 g': 85 }, 'Close-Up': { '150 g': 95 } }, kw: 'paste colgate pallu' },
        { id: 'toothbrush', name: 'Toothbrush', te: 'టూత్‌బ్రష్', pack: '1 brush', brands: { 'Colgate': 30, 'Oral-B': 35 }, types: [['Adult', 'పెద్దలకు'], ['Kids', 'పిల్లలకు']], kw: 'brush' },
        { id: 'tooth-powder', name: 'Tooth powder', te: 'పళ్ల పొడి', pack: '100 g', brands: { 'Colgate': 50, 'Dabur Red': 60 }, kw: 'palla podi' },
        { id: 'mouthwash', name: 'Mouthwash', te: 'మౌత్‌వాష్', pack: '250 ml', brands: { 'Listerine': 160, 'Colgate Plax': 150 }, kw: 'mouthwash' },
        { id: 'tongue-cleaner', name: 'Tongue cleaner', te: 'నాలుక బద్ద', brands: { 'Local': 20 }, kw: 'naluka badda tongue' }
      ] },
      { id: 'skin-care', name: 'Skin care & grooming', te: 'చర్మ సంరక్షణ & గ్రూమింగ్', short: 'Skin care', sell: 'pc', pack: '1 piece', qty: [1, 2, 3], step: 1, items: [
        { id: 'face-cream', name: 'Face cream', te: 'ఫేస్ క్రీమ్', pack: '50 g', brands: { "Pond's": 95, 'Nivea': 120 }, kw: 'face cream' },
        { id: 'body-lotion', name: 'Body lotion', te: 'బాడీ లోషన్', pack: '200 ml', brands: { 'Vaseline': 199, 'Nivea': 210 }, kw: 'lotion' },
        { id: 'vaseline', name: 'Vaseline', te: 'వాసెలిన్ (పెట్రోలియం జెల్లీ)', brands: { 'Vaseline': { '42 ml': 60, '85 ml': 110 }, 'Local': { '50 g': 30 } }, kw: 'vaseline petroleum jelly' },
        { id: 'face-wash', name: 'Face wash', te: 'ఫేస్ వాష్', pack: '100 g', brands: { 'Himalaya': 150, "Pond's": 140 }, kw: 'face wash' },
        { id: 'talcum-powder', name: 'Talcum powder', te: 'పౌడర్', pack: '100 g', brands: { "Pond's": 95, 'Cuticura': 80, 'Santoor': 65 }, kw: 'powder talcum' },
        { id: 'deodorant', name: 'Deodorant', te: 'డియోడరెంట్', pack: '150 ml', brands: { 'Fogg': 230, 'Axe': 250, 'Nivea': 220 }, kw: 'deo spray' },
        { id: 'perfume', name: 'Perfume', te: 'పెర్ఫ్యూమ్ (సెంటు)', pack: '1 bottle', brands: { 'Attar (local)': 50, 'Fogg': 299 }, kw: 'scent perfume attar' },
        { id: 'kajal', name: 'Kajal', te: 'కాటుక', pack: '1 stick', brands: { 'Eyetex': 60, 'Maybelline': 179, 'Lakmé': 199 }, kw: 'katuka kajal' },
        { id: 'bindi', name: 'Bindi', te: 'బొట్టు బిళ్లలు', pack: '1 card', qty: [1, 2, 5], brands: { 'Local': 10 }, kw: 'bottu billalu bindi' },
        { id: 'nail-polish', name: 'Nail polish', te: 'నెయిల్ పాలిష్', pack: '1 bottle', brands: { 'Lakmé': 99, 'Local': 30 }, kw: 'nail polish' },
        { id: 'razor-blades', name: 'Razor & blades', te: 'రేజర్ & బ్లేడ్లు', brands: { 'Gillette': { 'Razor': 60, 'Blades (pack of 5)': 80 }, 'Topaz': { 'Blades (pack of 5)': 25 } }, kw: 'blade razor shaving' },
        { id: 'shaving-cream', name: 'Shaving cream', te: 'షేవింగ్ క్రీమ్', pack: '70 g', brands: { 'Gillette': 90, 'Palmolive': 70 }, kw: 'shaving cream' },
        { id: 'aftershave', name: 'Aftershave', te: 'ఆఫ్టర్‌షేవ్', pack: '50 ml', brands: { 'Old Spice': 150 }, kw: 'aftershave' },
        { id: 'sunscreen', name: 'Sunscreen', te: 'సన్‌స్క్రీన్', pack: '50 g', brands: { 'Lakmé': 250, 'Nivea': 280 }, kw: 'sunscreen' },
        { id: 'hand-sanitiser', name: 'Hand sanitiser', te: 'హ్యాండ్ శానిటైజర్', pack: '100 ml', brands: { 'Dettol': 50, 'Lifebuoy': 50 }, kw: 'sanitizer' },
        { id: 'cotton-roll', name: 'Cotton roll', te: 'దూది రోల్', pack: '100 g', brands: { 'Local': 40 }, kw: 'doodi cotton' },
        { id: 'cotton-buds', name: 'Cotton buds', te: 'కాటన్ బడ్స్', pack: 'box of 100', brands: { 'Local': 30 }, kw: 'ear buds' }
      ] },
      { id: 'women-baby', name: "Women's & baby care", te: 'మహిళలు & పిల్లల సంరక్షణ', short: 'Women & baby', sell: 'pc', pack: '1 piece', qty: [1, 2, 3], step: 1, items: [
        { id: 'sanitary-pads', name: 'Sanitary pads', te: 'శానిటరీ ప్యాడ్స్', brands: { 'Whisper': { '7 pads': 50, '15 pads': 115 }, 'Stayfree': { '6 pads': 38, '18 pads': 110 } }, kw: 'pads whisper stayfree napkin' },
        { id: 'diapers', name: 'Diapers', te: 'డైపర్లు', pack: 'pack of 10', brands: { 'Pampers': 199, 'MamyPoko': 189, 'Huggies': 199 }, types: [['Small', 'చిన్న'], ['Medium', 'మధ్యస్థ'], ['Large', 'పెద్ద']], kw: 'diaper pampers' },
        { id: 'baby-powder', name: 'Baby powder', te: 'బేబీ పౌడర్', pack: '100 g', brands: { "Johnson's": 95, 'Himalaya': 90 }, kw: 'baby powder' },
        { id: 'baby-soap', name: 'Baby soap', te: 'బేబీ సబ్బు', pack: '1 bar', brands: { "Johnson's": 60, 'Himalaya': 55 }, kw: 'baby soap' },
        { id: 'baby-oil', name: 'Baby oil', te: 'బేబీ ఆయిల్', pack: '100 ml', brands: { "Johnson's": 120, 'Himalaya': 110, 'Dabur Lal Tail': 90 }, kw: 'baby oil' },
        { id: 'baby-shampoo', name: 'Baby shampoo', te: 'బేబీ షాంపూ', pack: '100 ml', brands: { "Johnson's": 120, 'Himalaya': 110 }, kw: 'baby shampoo' },
        { id: 'baby-cream', name: 'Baby cream', te: 'బేబీ క్రీమ్', pack: '50 g', brands: { "Johnson's": 99, 'Himalaya': 85 }, kw: 'baby cream' },
        { id: 'baby-wipes', name: 'Baby wipes', te: 'బేబీ వైప్స్', pack: 'pack of 72', brands: { 'Mee Mee': 99, 'Himalaya': 110 }, kw: 'wipes' },
        { id: 'feeding-bottle', name: 'Feeding bottle', te: 'పాల సీసా', pack: '1 bottle', brands: { 'Pigeon': 220, 'Mee Mee': 199 }, kw: 'pala seesa feeding bottle' },
        { id: 'baby-cereal', name: 'Baby cereal', te: 'పిల్లల సెరెల్ (సెరెలాక్)', pack: '300 g', brands: { 'Cerelac': 299 }, kw: 'cerelac baby food' },
        { id: 'safety-pins', name: 'Safety pins', te: 'పిన్నీసులు', pack: '1 card', qty: [1, 2, 5], brands: { 'Local': 10 }, kw: 'pinnisulu pins' }
      ] },
      { id: 'stationery', name: 'Stationery & school items', te: 'స్టేషనరీ & స్కూల్ సామాన్లు', short: 'Stationery', sell: 'pc', pack: '1 piece', qty: [1, 2, 5, 10], step: 1, items: [
        { id: 'notebooks', name: 'Notebooks (all sizes)', te: 'నోట్‌బుక్స్', brands: { 'Classmate': { '100 pages': 35, '172 pages': 55, '200 pages': 65 }, 'Local': { '172 pages': 45 } }, kw: 'notebook book pustakam' },
        { id: 'long-books', name: 'Long books', te: 'లాంగ్ నోట్‌బుక్స్', brands: { 'Classmate': { '172 pages': 65, '240 pages': 85 }, 'Local': { '172 pages': 50 } }, kw: 'long book' },
        { id: 'drawing-books', name: 'Drawing books', te: 'డ్రాయింగ్ పుస్తకాలు', pack: '1 book', brands: { 'Classmate': 40, 'Local': 30 }, kw: 'drawing book' },
        { id: 'pencils', name: 'Pencils', te: 'పెన్సిళ్లు', pack: 'box of 10', qty: [1, 2, 3], brands: { 'Apsara': 50, 'Nataraj': 45 }, kw: 'pencil' },
        { id: 'erasers', name: 'Erasers', te: 'రబ్బర్లు', brands: { 'Apsara': 5, 'Nataraj': 5 }, kw: 'rubber eraser' },
        { id: 'sharpeners', name: 'Sharpeners', te: 'షార్ప్‌నర్లు', brands: { 'Apsara': 5, 'Nataraj': 5 }, kw: 'sharpener' },
        { id: 'ball-pens', name: 'Ball pens', te: 'బాల్ పెన్నులు', pack: '1 pen', brands: { 'Reynolds': 10, 'Cello': 10, 'Linc': 10 }, types: [['Blue', 'నీలం'], ['Black', 'నలుపు'], ['Red', 'ఎరుపు']], kw: 'pen' },
        { id: 'gel-pens', name: 'Gel pens', te: 'జెల్ పెన్నులు', pack: '1 pen', brands: { 'Cello': 15, 'Reynolds': 20 }, types: [['Blue', 'నీలం'], ['Black', 'నలుపు']], kw: 'gel pen' },
        { id: 'markers', name: 'Markers', te: 'మార్కర్లు', pack: '1 marker', brands: { 'Camlin': 25, 'Faber-Castell': 30 }, kw: 'marker' },
        { id: 'sketch-pens', name: 'Sketch pens', te: 'స్కెచ్ పెన్నులు', pack: 'set of 12', qty: [1, 2, 3], brands: { 'Camlin': 60, 'Faber-Castell': 70 }, kw: 'sketch' },
        { id: 'colour-pencils', name: 'Colour pencils', te: 'రంగు పెన్సిళ్లు', pack: 'set of 12', qty: [1, 2, 3], brands: { 'Camlin': 60, 'Faber-Castell': 75 }, kw: 'colour pencil' },
        { id: 'crayons', name: 'Crayons', te: 'క్రేయాన్స్', pack: 'set of 12', qty: [1, 2, 3], brands: { 'Camlin': 40, 'Faber-Castell': 50 }, kw: 'crayons' },
        { id: 'geometry-box', name: 'Geometry box', te: 'జామెట్రీ బాక్స్', pack: '1 box', qty: [1, 2], brands: { 'Faber-Castell': 140, 'Nataraj': 100 }, kw: 'geometry compass box' },
        { id: 'scale', name: 'Scale', te: 'స్కేలు', pack: '1 scale (30 cm)', brands: { 'Local': 10, 'Camlin': 15 }, kw: 'scale ruler' },
        { id: 'glue', name: 'Glue & gum', te: 'గమ్ (జిగురు)', brands: { 'Fevistik': 25, 'Camlin': 20 }, types: [['Glue stick', 'గ్లూ స్టిక్'], ['Liquid gum', 'గమ్ బాటిల్']], kw: 'gum glue fevicol' },
        { id: 'scissors', name: 'Scissors', te: 'కత్తెర', brands: { 'Local': 40 }, kw: 'kattera scissors' },
        { id: 'cello-tape', name: 'Cello tape', te: 'సెల్లో టేప్', pack: '1 roll', brands: { 'Local': 20 }, kw: 'tape' },
        { id: 'chart-paper', name: 'Chart paper', te: 'చార్ట్ పేపర్', pack: '1 sheet', brands: { 'Local': 10 }, kw: 'chart' },
        { id: 'a4-sheets', name: 'A4 sheets', te: 'A4 పేపర్లు', qty: [1, 2], brands: { 'JK Copier': { '100 sheets': 70, '500 sheets (ream)': 320 }, 'Local': { '100 sheets': 60 } }, kw: 'paper a4 bond' },
        { id: 'files-folders', name: 'Files & folders', te: 'ఫైల్స్ & ఫోల్డర్లు', pack: '1 file', brands: { 'Local': 20, 'Solo': 40 }, kw: 'file folder' },
        { id: 'stapler', name: 'Stapler & pins', te: 'స్టేప్లర్ & పిన్నులు', brands: { 'Kangaro': { 'Stapler': 80, 'Pins (1 box)': 15 } }, kw: 'stapler pins' },
        { id: 'correction-fluid', name: 'Correction fluid', te: 'వైట్‌నర్', pack: '1 bottle', brands: { 'Kores': 35, 'Camlin': 30 }, kw: 'whitener' },
        { id: 'slate-chalk', name: 'Slate & chalk', te: 'పలక & బలపం', brands: { 'Local': { 'Slate': 40, 'Chalk (box)': 20 } }, kw: 'palaka balapam slate' },
        { id: 'bill-books', name: 'Bill books', te: 'బిల్లు పుస్తకాలు', pack: '1 book', brands: { 'Local': 60 }, kw: 'bill book' },
        { id: 'envelopes', name: 'Envelopes', te: 'కవర్లు (ఎన్వలప్స్)', pack: 'pack of 10', brands: { 'Local': 20 }, kw: 'cover envelope' }
      ] },
      { id: 'general-goods', name: 'General household goods', te: 'జనరల్ ఇంటి సామాన్లు', short: 'General goods', sell: 'pc', pack: '1 piece', qty: [1, 2, 3, 5], step: 1, items: [
        { id: 'led-bulbs', name: 'LED bulbs', te: 'ఎల్ఈడీ బల్బులు', brands: { 'Philips': { '9 W': 100, '12 W': 140 }, 'Syska': { '9 W': 90, '12 W': 130 }, 'Wipro': { '9 W': 95 } }, kw: 'bulb led light' },
        { id: 'batteries', name: 'Batteries', te: 'బ్యాటరీలు (సెల్స్)', pack: 'pack of 2', brands: { 'Eveready': 40, 'Panasonic': 50, 'Duracell': 90 }, types: [['AA', 'AA (పెద్దవి)'], ['AAA', 'AAA (చిన్నవి)']], kw: 'battery cells' },
        { id: 'torch', name: 'Torch', te: 'టార్చ్ లైట్', brands: { 'Eveready': 150, 'Local': 100 }, kw: 'torch light' },
        { id: 'candles', name: 'Candles', te: 'కొవ్వొత్తులు', pack: 'pack of 6', brands: { 'Local': 30 }, kw: 'kovvottulu candle' },
        { id: 'plastic-containers', name: 'Plastic containers', te: 'ప్లాస్టిక్ డబ్బాలు', brands: { 'Local': { '500 ml': 40, '1 L': 60, '2 L': 90 } }, kw: 'dabba container' },
        { id: 'water-bottles', name: 'Water bottles', te: 'వాటర్ బాటిళ్లు', brands: { 'Milton': { '1 L': 250 }, 'Local': { '1 L': 80 } }, kw: 'bottle' },
        { id: 'disposable-plates', name: 'Disposable plates & cups', te: 'పేపర్ ప్లేట్లు & కప్పులు', pack: 'pack of 25', brands: { 'Local': 40 }, types: [['Plates', 'ప్లేట్లు'], ['Cups', 'కప్పులు']], kw: 'paper plate cup' },
        { id: 'plastic-covers', name: 'Plastic covers', te: 'ప్లాస్టిక్ కవర్లు', pack: 'pack of 50', brands: { 'Local': 30 }, kw: 'cover bags' },
        { id: 'rope', name: 'Rope', te: 'తాడు', pack: '10 metres', brands: { 'Local': 50 }, kw: 'thadu rope' },
        { id: 'padlocks', name: 'Padlocks', te: 'తాళాలు', pack: '1 lock', brands: { 'Godrej': 250, 'Harrison': 180, 'Local': 100 }, kw: 'talam lock' },
        { id: 'needle-thread', name: 'Needle & thread', te: 'సూది & దారం', pack: '1 set', brands: { 'Local': 20 }, kw: 'soodi daram' },
        { id: 'playing-cards', name: 'Playing cards', te: 'పేక ముక్కలు', pack: '1 pack', brands: { 'Local': 30 }, kw: 'peka cards' },
        { id: 'balloons', name: 'Balloons', te: 'బెలూన్లు', pack: 'pack of 25', brands: { 'Local': 50 }, kw: 'balloon' },
        { id: 'small-toys', name: 'Small toys', te: 'చిన్న బొమ్మలు', pack: '1 toy', brands: { 'Local': 30 }, kw: 'bommalu toys' },
        { id: 'mobile-charger', name: 'Mobile charger', te: 'మొబైల్ ఛార్జర్', pack: '1 charger', brands: { 'Local': 200 }, types: [['Type-C', 'టైప్-C'], ['Micro USB', 'మైక్రో USB']], kw: 'charger' },
        { id: 'earphones', name: 'Earphones', te: 'ఇయర్‌ఫోన్లు', pack: '1 pair', brands: { 'boAt': 399, 'Local': 150 }, kw: 'earphones headset' },
        { id: 'gift-wrap', name: 'Gift wrap', te: 'గిఫ్ట్ ర్యాపింగ్ పేపర్', pack: '1 sheet', brands: { 'Local': 10 }, kw: 'gift paper' }
      ] }
    ] }
];
