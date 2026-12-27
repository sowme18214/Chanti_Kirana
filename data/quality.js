/* ==========================================================================
   QUALITY NOTES — shown in the "Quality" section of every product page
   --------------------------------------------------------------------------
   Three short lines for each sub-category:
     good  = what makes it good (freshness, purity, what to look for)
     life  = shelf life / expiry advice
     store = how to store it at home
   Each line is ['English', 'తెలుగు'].
   LSK.quality.items can change one or more lines for a single item
   (use the item id from catalogue.js). Lines you leave out come from the
   sub-category.
   ========================================================================== */
window.LSK = window.LSK || {};

LSK.quality = {
  subs: {
    /* ---- 1. Grains, Pulses & Flours ---- */
    'rice': {
      good:  ['Clean, even grains with no stones, husk or insects, and a fresh, mild smell.', 'రాళ్లు, పొట్టు, పురుగులు లేని శుభ్రమైన, సమానమైన గింజలు. తాజా, తేలికపాటి వాసన.'],
      life:  ['Best within 12 months of packing. Older rice cooks softer and fluffier.', 'ప్యాకింగ్ నుండి 12 నెలల్లో వాడితే మంచిది. పాత బియ్యం మెత్తగా, పొడిపొడిగా ఉడుకుతుంది.'],
      store: ['Keep in a closed drum or tin, off the floor, in a dry place. A few dry neem leaves keep insects away.', 'మూత ఉన్న డ్రమ్ము లేదా డబ్బాలో, నేలకు తగలకుండా, పొడి చోట ఉంచండి. ఎండిన వేప ఆకులు వేస్తే పురుగులు పట్టవు.']
    },
    'dals': {
      good:  ['Even colour, no stones or dust, and a fresh smell. Clean dal cooks faster and tastes better.', 'ఒకే రంగు, రాళ్లు, దుమ్ము లేకుండా, తాజా వాసన. శుభ్రమైన పప్పు త్వరగా ఉడికి, రుచిగా ఉంటుంది.'],
      life:  ['Best within 6 to 9 months. Old dal takes longer to cook.', '6 నుండి 9 నెలల్లో వాడండి. పాత పప్పు ఉడకడానికి ఎక్కువ సమయం పడుతుంది.'],
      store: ['Airtight jar in a cool, dry place. Always use a dry spoon. A dry red chilli or neem leaves keep insects away.', 'గాలి చొరని డబ్బాలో, చల్లని పొడి చోట ఉంచండి. పొడి చెంచా వాడండి. ఒక ఎండు మిరపకాయ లేదా వేప ఆకులు వేస్తే పురుగులు రావు.']
    },
    'whole-pulses': {
      good:  ['Whole, shiny seeds of the same size, with no holes, stones or insects.', 'ఒకే సైజులో ఉన్న, మెరిసే గింజలు. రంధ్రాలు, రాళ్లు, పురుగులు ఉండకూడదు.'],
      life:  ['Best within 12 months. Soak overnight before cooking; older pulses need longer soaking.', '12 నెలల్లో వాడండి. వండే ముందు రాత్రంతా నానబెట్టండి; పాత గింజలకు ఎక్కువ సేపు నానబెట్టాలి.'],
      store: ['Airtight container in a cool, dry place, away from sunlight.', 'గాలి చొరని డబ్బాలో, ఎండ తగలని చల్లని పొడి చోట.']
    },
    'flours': {
      good:  ['Fine, smooth flour with a fresh smell, no lumps, and no bitter or sour smell.', 'మెత్తని, ఉండలు లేని పిండి, తాజా వాసన. చేదు లేదా పులుపు వాసన ఉండకూడదు.'],
      life:  ['Flour stays fresh for 1 to 3 months. Check the date on the pack.', 'పిండి 1 నుండి 3 నెలలు తాజాగా ఉంటుంది. ప్యాకెట్ మీద తేదీ చూడండి.'],
      store: ['Airtight container in a dry place. In the rainy season keep atta in the fridge so it does not get insects.', 'గాలి చొరని డబ్బాలో, పొడి చోట. వర్షాకాలంలో పిండి ఫ్రిజ్‌లో ఉంచితే పురుగులు రావు.']
    },
    'millets': {
      good:  ['Clean, dry grains with no stones or dust. Millets are rich in fibre and keep you full for longer.', 'రాళ్లు, దుమ్ము లేని శుభ్రమైన, పొడి గింజలు. చిరుధాన్యాల్లో పీచు ఎక్కువ, ఎక్కువ సేపు ఆకలి వేయదు.'],
      life:  ['Best within 6 months. Millets have natural oils, so buy small amounts often.', '6 నెలల్లో వాడండి. వీటిలో సహజమైన నూనె ఉంటుంది కాబట్టి కొంచెం కొంచెం కొనండి.'],
      store: ['Airtight jar in a cool, dry place. Wash and soak before cooking.', 'గాలి చొరని డబ్బాలో, చల్లని పొడి చోట. వండే ముందు కడిగి నానబెట్టండి.']
    },

    /* ---- 2. Spices, Oils & Cooking Needs ---- */
    'whole-spices': {
      good:  ['Strong natural smell, good colour and fully dry. Rub a little between your fingers: good spices smell strong.', 'ఘాటైన సహజ వాసన, మంచి రంగు, పూర్తిగా ఎండినవి. వేళ్లతో కొంచెం నలిపితే మంచి మసాలాలకు ఘాటైన వాసన వస్తుంది.'],
      life:  ['Whole spices stay good for about 1 year. Grind them only when you need them.', 'మసాలా దినుసులు సుమారు 1 సంవత్సరం బాగుంటాయి. అవసరమైనప్పుడే పొడి చేసుకోండి.'],
      store: ['Small airtight jars, away from the stove and sunlight. Use a dry spoon.', 'చిన్న గాలి చొరని సీసాల్లో, పొయ్యి వేడికి, ఎండకు దూరంగా. పొడి చెంచా వాడండి.']
    },
    'powdered-spices': {
      good:  ['Bright natural colour and a strong smell. Pure powder is dry and free-flowing, with no lumps.', 'సహజమైన మంచి రంగు, ఘాటైన వాసన. స్వచ్ఛమైన పొడి ఉండలు లేకుండా పొడిగా ఉంటుంది.'],
      life:  ['Powders keep their taste for 6 to 12 months. Check the date on the pack.', 'పొడులు 6 నుండి 12 నెలలు రుచిగా ఉంటాయి. ప్యాకెట్ మీద తేదీ చూడండి.'],
      store: ['Airtight jar, away from steam and sunlight. Never put a wet spoon in.', 'గాలి చొరని సీసాలో, ఆవిరికి, ఎండకు దూరంగా. తడి చెంచా ఎప్పుడూ పెట్టకండి.']
    },
    'masalas': {
      good:  ['A ready mix of roasted spices for the right taste every time. Choose a sealed pack with a clear date.', 'వేయించిన మసాలాల రెడీ మిశ్రమం, ప్రతిసారీ సరైన రుచి. సీల్ ఉన్న, తేదీ స్పష్టంగా ఉన్న ప్యాకెట్ ఎంచుకోండి.'],
      life:  ['Best before the date on the pack (usually 6 to 12 months). Use within 2 months of opening.', 'ప్యాకెట్ మీద ఉన్న తేదీలోపు వాడండి (సాధారణంగా 6–12 నెలలు). తెరిచాక 2 నెలల్లో వాడండి.'],
      store: ['After opening, fold the pack tightly or move it to an airtight jar. Keep away from heat.', 'తెరిచాక ప్యాకెట్ గట్టిగా మడవండి లేదా గాలి చొరని సీసాలో వేయండి. వేడికి దూరంగా ఉంచండి.']
    },
    'oils-ghee': {
      good:  ['Clear oil with no bad smell, in a sealed pouch or tin. Check for the FSSAI mark and the packing date.', 'చెడు వాసన లేని స్పష్టమైన నూనె, సీల్ ఉన్న ప్యాకెట్ లేదా డబ్బా. FSSAI గుర్తు, ప్యాకింగ్ తేదీ చూడండి.'],
      life:  ['Use within 6 to 9 months of packing. Once opened, use within 2 to 3 months.', 'ప్యాకింగ్ నుండి 6–9 నెలల్లో వాడండి. తెరిచాక 2–3 నెలల్లో వాడండి.'],
      store: ['Keep the lid closed, away from the stove and sunlight. Do not reuse frying oil again and again.', 'మూత మూసి, పొయ్యికి, ఎండకు దూరంగా ఉంచండి. వేయించిన నూనెను మళ్లీ మళ్లీ వాడకండి.']
    },
    'salt-sugar': {
      good:  ['Clean, dry and free-flowing, with no dirt, lumps or smell.', 'శుభ్రంగా, పొడిగా, ఉండలు, మట్టి, వాసన లేకుండా ఉండాలి.'],
      life:  ['Salt and sugar keep for a long time if dry. Baking soda and baking powder: use before the date on the pack.', 'తడి తగలకపోతే ఉప్పు, పంచదార చాలా కాలం ఉంటాయి. వంట సోడా, బేకింగ్ పౌడర్ ప్యాకెట్ మీది తేదీలోపు వాడండి.'],
      store: ['Airtight jar and a dry spoon. Keep away from water and steam.', 'గాలి చొరని డబ్బా, పొడి చెంచా. నీళ్లకు, ఆవిరికి దూరంగా.']
    },

    /* ---- 3. Vegetables & Dairy ---- */
    'garlic-ginger': {
      good:  ['Firm, heavy pieces with dry skin and a strong smell. No soft spots, mould or sprouts.', 'గట్టిగా, బరువుగా, పొడి పొట్టు, ఘాటైన వాసన. మెత్తబడిన చోట్లు, బూజు, మొలకలు ఉండకూడదు.'],
      life:  ['Garlic keeps 3 to 4 weeks, fresh ginger about 2 weeks. Paste: use before the date; after opening keep it in the fridge.', 'వెల్లుల్లి 3–4 వారాలు, అల్లం సుమారు 2 వారాలు ఉంటాయి. పేస్ట్ తేదీలోపు వాడండి; తెరిచాక ఫ్రిజ్‌లో ఉంచండి.'],
      store: ['Keep garlic in an open basket in a cool, airy place. Keep ginger in a paper bag in the fridge.', 'వెల్లుల్లిని గాలి తగిలే బుట్టలో, చల్లని చోట ఉంచండి. అల్లం పేపర్ కవర్లో పెట్టి ఫ్రిజ్‌లో ఉంచండి.']
    },
    'onion-potato': {
      good:  ['Firm and dry with smooth skin. No cuts, soft spots, green patches or sprouts.', 'గట్టిగా, పొడిగా, నున్నటి తొక్క. కోతలు, మెత్తబడిన చోట్లు, పచ్చ మచ్చలు, మొలకలు ఉండకూడదు.'],
      life:  ['Onions and potatoes keep 2 to 4 weeks; carrots, beetroot and radish about 1 week in the fridge.', 'ఉల్లి, బంగాళదుంపలు 2–4 వారాలు ఉంటాయి; క్యారెట్, బీట్‌రూట్, ముల్లంగి ఫ్రిజ్‌లో సుమారు 1 వారం.'],
      store: ['Keep onions and potatoes apart, in a cool, dark, airy place. Do not wash them before storing.', 'ఉల్లి, బంగాళదుంపలను వేరువేరుగా, చల్లని, చీకటి, గాలి తగిలే చోట ఉంచండి. నిల్వకు ముందు కడగకండి.']
    },
    'greens': {
      good:  ['Fresh green leaves with a strong smell. No yellow, wilted or slimy leaves.', 'తాజా పచ్చని ఆకులు, మంచి వాసన. పసుపు రంగు, వాడిపోయిన, జిగటగా ఉన్న ఆకులు ఉండకూడదు.'],
      life:  ['Best on the day you buy them. Most greens keep 2 to 3 days in the fridge.', 'కొన్న రోజే వాడితే మంచిది. చాలా ఆకుకూరలు ఫ్రిజ్‌లో 2–3 రోజులు ఉంటాయి.'],
      store: ['Wrap in a damp cloth or paper and keep in the fridge. Wash just before cooking.', 'తడి గుడ్డ లేదా పేపర్‌లో చుట్టి ఫ్రిజ్‌లో ఉంచండి. వండే ముందే కడగండి.']
    },
    'vegetables-fruits': {
      good:  ['Bright colour, firm and fresh, with no cuts, bruises or soft spots.', 'మంచి రంగు, గట్టిగా, తాజాగా. కోతలు, దెబ్బలు, మెత్తబడిన చోట్లు ఉండకూడదు.'],
      life:  ['Most vegetables stay fresh for 3 to 5 days. Fruits ripen within a few days at home.', 'చాలా కూరగాయలు 3–5 రోజులు తాజాగా ఉంటాయి. పండ్లు ఇంట్లో కొన్ని రోజుల్లో పండుతాయి.'],
      store: ['Keep vegetables in the fridge in a cloth bag. Keep bananas and unripe tomatoes outside, away from sunlight.', 'కూరగాయలను గుడ్డ సంచిలో పెట్టి ఫ్రిజ్‌లో ఉంచండి. అరటిపండ్లు, పండని టమాటాలను బయట, ఎండ తగలకుండా ఉంచండి.']
    },
    'dairy-eggs': {
      good:  ['Sealed, cold packs. Always check the "use by" date. Eggs should be clean, with no cracks.', 'సీల్ ఉన్న, చల్లని ప్యాకెట్లు. ఎప్పుడూ "వాడాల్సిన తేదీ" చూడండి. గుడ్లు శుభ్రంగా, పగుళ్లు లేకుండా ఉండాలి.'],
      life:  ['Milk and curd: use within 1 to 2 days. Paneer, butter and cheese: by the date on the pack.', 'పాలు, పెరుగు 1–2 రోజుల్లో వాడండి. పనీర్, వెన్న, చీజ్ ప్యాకెట్ మీది తేదీలోపు.'],
      store: ['Keep in the fridge at all times. Boil milk soon after you bring it home.', 'ఎప్పుడూ ఫ్రిజ్‌లోనే ఉంచండి. ఇంటికి తెచ్చిన వెంటనే పాలు కాచండి.']
    },

    /* ---- 4. Snacks, Sweets & Drinks ---- */
    'biscuits': {
      good:  ['Sealed, fresh packs that are crisp, not soft or broken. Bakery items taste best on the same day.', 'సీల్ ఉన్న తాజా ప్యాకెట్లు, కరకరలాడేవి, మెత్తబడనివి. బేకరీ సామాన్లు అదే రోజు తింటే బాగుంటాయి.'],
      life:  ['Biscuits: until the date on the pack. Bread, buns and puffs: 2 to 3 days.', 'బిస్కెట్లు ప్యాకెట్ మీది తేదీ వరకు. బ్రెడ్, బన్ను, పఫ్స్ 2–3 రోజులు.'],
      store: ['After opening, keep in an airtight box so they stay crisp. Keep bread in a cool place.', 'తెరిచాక గాలి చొరని డబ్బాలో పెడితే కరకరలాడుతూ ఉంటాయి. బ్రెడ్ చల్లని చోట ఉంచండి.']
    },
    'chocolates': {
      good:  ['Sealed wrappers within their date. Chocolate should look smooth and shiny, not white or dusty.', 'తేదీలోపు ఉన్న సీల్ ర్యాపర్లు. చాక్లెట్ నున్నగా, మెరుస్తూ ఉండాలి; తెల్లగా, పొడిగా కాదు.'],
      life:  ['Until the date on the wrapper, usually 6 to 12 months.', 'ర్యాపర్ మీది తేదీ వరకు, సాధారణంగా 6–12 నెలలు.'],
      store: ['Keep in a cool place, or in the fridge in summer, so it does not melt.', 'కరగకుండా చల్లని చోట, ఎండాకాలంలో ఫ్రిజ్‌లో ఉంచండి.']
    },
    'chips-namkeen': {
      good:  ['Crisp and fresh, made in clean oil, with no stale or oily smell.', 'కరకరలాడుతూ, తాజాగా, శుభ్రమైన నూనెలో చేసినవి. పాత లేదా నూనె వాసన ఉండకూడదు.'],
      life:  ['Packets: until the date. Loose namkeen is best within 2 to 3 weeks.', 'ప్యాకెట్లు తేదీ వరకు. లూజ్ మిక్చర్ 2–3 వారాల్లో తింటే మంచిది.'],
      store: ['Airtight box after opening so it stays crunchy. Keep away from damp.', 'తెరిచాక గాలి చొరని డబ్బాలో పెడితే కరకరలాడుతాయి. తేమకు దూరంగా.']
    },
    'cool-drinks': {
      good:  ['Sealed bottles and cans within their date. Drinking water should have the ISI mark on the label.', 'తేదీలోపు ఉన్న సీల్ బాటిళ్లు, డబ్బాలు. నీళ్ల బాటిల్ మీద ISI గుర్తు ఉండాలి.'],
      life:  ['Until the date on the bottle. Once opened, finish within 1 to 2 days.', 'బాటిల్ మీది తేదీ వరకు. తెరిచాక 1–2 రోజుల్లో తాగేయండి.'],
      store: ['Keep in a cool, shady place. Best served chilled.', 'ఎండ తగలని చల్లని చోట ఉంచండి. చల్లగా తాగితే బాగుంటుంది.']
    },
    'tea-coffee': {
      good:  ['Strong colour and a rich smell. Sealed packs with a clear packing date.', 'ఘాటైన రంగు, కమ్మని వాసన. ప్యాకింగ్ తేదీ స్పష్టంగా ఉన్న సీల్ ప్యాకెట్లు.'],
      life:  ['Tea and coffee taste best within 6 to 12 months. Use within 2 months of opening.', 'టీ, కాఫీ 6–12 నెలల్లో రుచిగా ఉంటాయి. తెరిచాక 2 నెలల్లో వాడండి.'],
      store: ['Airtight jar, away from strong-smelling spices, steam and sunlight.', 'గాలి చొరని డబ్బాలో, ఘాటైన మసాలాలకు, ఆవిరికి, ఎండకు దూరంగా.']
    },

    /* ---- 5. Packaged & Ready Foods ---- */
    'noodles': {
      good:  ['Sealed packs with no holes. Noodles and semiya should be whole, not crushed.', 'రంధ్రాలు లేని సీల్ ప్యాకెట్లు. నూడుల్స్, సేమియా నలిగిపోకుండా ఉండాలి.'],
      life:  ['Until the date on the pack, usually 6 to 12 months.', 'ప్యాకెట్ మీది తేదీ వరకు, సాధారణంగా 6–12 నెలలు.'],
      store: ['Cool, dry place. After opening, keep in an airtight box.', 'చల్లని పొడి చోట. తెరిచాక గాలి చొరని డబ్బాలో.']
    },
    'breakfast': {
      good:  ['Quick and easy: sealed packs within their date for a fresh taste.', 'త్వరగా, సులువుగా: తేదీలోపు ఉన్న సీల్ ప్యాకెట్లు, తాజా రుచి.'],
      life:  ['Until the date on the pack. After opening, use within 1 month.', 'ప్యాకెట్ మీది తేదీ వరకు. తెరిచాక 1 నెలలో వాడండి.'],
      store: ['Close the pack tightly or keep it in an airtight box in a dry place.', 'ప్యాకెట్ గట్టిగా మూసి లేదా గాలి చొరని డబ్బాలో, పొడి చోట ఉంచండి.']
    },
    'sauces': {
      good:  ['Sealed jars and bottles with an unbroken cap and a clear date.', 'మూత పగలని, తేదీ స్పష్టంగా ఉన్న సీల్ సీసాలు.'],
      life:  ['Until the date on the label. Once opened, most keep 1 to 3 months.', 'లేబుల్ మీది తేదీ వరకు. తెరిచాక చాలావరకు 1–3 నెలలు ఉంటాయి.'],
      store: ['Keep the cap tight. Ketchup, jam and mayonnaise go in the fridge after opening.', 'మూత గట్టిగా పెట్టండి. కెచప్, జామ్, మయోనైస్ తెరిచాక ఫ్రిజ్‌లో పెట్టండి.']
    },
    'pickles': {
      good:  ['Pickles with a good layer of oil on top, bright colour and a strong smell. Papads should be dry and crisp.', 'పైన మంచి నూనె పొర, మంచి రంగు, ఘాటైన వాసన ఉన్న పచ్చళ్లు. అప్పడాలు పొడిగా, కరకరలాడేలా ఉండాలి.'],
      life:  ['Pickles keep 6 to 12 months if no water touches them. Papads and vadiyalu about 6 months.', 'నీళ్లు తగలకపోతే పచ్చళ్లు 6–12 నెలలు ఉంటాయి. అప్పడాలు, వడియాలు సుమారు 6 నెలలు.'],
      store: ['Use a dry spoon every time and keep the oil layer on top. Keep papads and vadiyalu in an airtight tin.', 'ప్రతిసారీ పొడి చెంచా వాడండి, పైన నూనె పొర ఉండేలా చూడండి. అప్పడాలు, వడియాలు గాలి చొరని డబ్బాలో.']
    },
    'dry-fruits': {
      good:  ['Whole, crunchy pieces of the same size, with no bitter smell, holes or dust.', 'ఒకే సైజులో, విరగని, కరకరలాడే గింజలు; చేదు వాసన, రంధ్రాలు, దుమ్ము ఉండకూడదు.'],
      life:  ['Best within 6 months. Nuts have natural oils and can turn bitter in the heat.', '6 నెలల్లో వాడితే మంచిది. వీటిలో సహజ నూనె ఉంటుంది, వేడికి చేదెక్కవచ్చు.'],
      store: ['Airtight jar in a cool place. In summer keep them in the fridge.', 'గాలి చొరని డబ్బాలో, చల్లని చోట. ఎండాకాలంలో ఫ్రిజ్‌లో ఉంచండి.']
    },

    /* ---- 6. Household, Cleaning & Pooja ---- */
    'laundry': {
      good:  ['Trusted brands that clean well. Powder for hand wash, liquid for washing machines.', 'బాగా శుభ్రం చేసే నమ్మకమైన బ్రాండ్లు. చేతి ఉతుకుకు పౌడర్, వాషింగ్ మెషిన్‌కు లిక్విడ్.'],
      life:  ['Lasts a long time. If the pack has a date, use it before then.', 'చాలా కాలం ఉంటుంది. ప్యాకెట్ మీద తేదీ ఉంటే ఆ లోపు వాడండి.'],
      store: ['Keep the pack closed and dry, away from children and food.', 'ప్యాకెట్ మూసి, పొడిగా, పిల్లలకు, ఆహారానికి దూరంగా ఉంచండి.']
    },
    'dishwash': {
      good:  ['Cuts grease and leaves vessels shining, with no strong smell left behind.', 'జిడ్డు పోగొట్టి గిన్నెలు మెరిసేలా చేస్తుంది, ఘాటు వాసన మిగలదు.'],
      life:  ['Bars and liquids last a long time. Change scrubbers and sponges every 2 to 4 weeks.', 'సబ్బులు, లిక్విడ్‌లు చాలా కాలం ఉంటాయి. స్క్రబ్బర్, స్పాంజ్ 2–4 వారాలకు ఒకసారి మార్చండి.'],
      store: ['Keep bars on a dry soap stand. Let sponges and scrubbers dry after use.', 'సబ్బును పొడి స్టాండ్‌పై ఉంచండి. వాడాక స్పాంజ్, స్క్రబ్బర్ ఆరనివ్వండి.']
    },
    'floor-cleaning': {
      good:  ['Cleaners for a clean, fresh home. Brooms, mops and buckets that are strong and last long.', 'ఇంటిని శుభ్రంగా, తాజాగా ఉంచే క్లీనర్లు. గట్టిగా, ఎక్కువ కాలం మన్నే చీపుర్లు, మాప్‌లు, బకెట్లు.'],
      life:  ['Liquids: use before the date on the bottle. Brooms and mops last months with care.', 'లిక్విడ్‌లు బాటిల్ మీది తేదీలోపు వాడండి. జాగ్రత్తగా వాడితే చీపుర్లు, మాప్‌లు నెలల తరబడి మన్నుతాయి.'],
      store: ['Close caps tightly and keep cleaners away from children and food. Hang brooms and mops to dry.', 'మూతలు గట్టిగా పెట్టి, క్లీనర్లను పిల్లలకు, ఆహారానికి దూరంగా ఉంచండి. చీపురు, మాప్ వేలాడదీసి ఆరనివ్వండి.']
    },
    'pest-control': {
      good:  ['Trusted brands that keep mosquitoes, cockroaches and ants away. Always follow the directions on the pack.', 'దోమలు, బొద్దింకలు, చీమలను దూరంగా ఉంచే నమ్మకమైన బ్రాండ్లు. ప్యాకెట్ మీది సూచనలు తప్పక పాటించండి.'],
      life:  ['Use before the date on the pack. A vaporiser refill lasts about 30 to 60 nights.', 'ప్యాకెట్ మీది తేదీలోపు వాడండి. రీఫిల్ సుమారు 30–60 రాత్రులు వస్తుంది.'],
      store: ['Keep away from children, food and fire. Keep coils dry.', 'పిల్లలకు, ఆహారానికి, నిప్పుకు దూరంగా ఉంచండి. కాయిల్స్ తడి తగలకుండా ఉంచండి.']
    },
    'pooja': {
      good:  ['Clean, pure pooja items with a pleasant smell, for daily worship and festivals.', 'రోజువారీ పూజకు, పండుగలకు మంచి వాసనతో, స్వచ్ఛమైన పూజ సామాన్లు.'],
      life:  ['Most items last for months. Betel leaves and coconuts are best within a few days.', 'చాలా వస్తువులు నెలల తరబడి ఉంటాయి. తమలపాకులు, కొబ్బరికాయలు కొన్ని రోజుల్లో వాడితే మంచిది.'],
      store: ['Keep in a clean, dry box in the pooja room.', 'పూజ గదిలో శుభ్రమైన, పొడి డబ్బాలో ఉంచండి.']
    },

    /* ---- 7. Personal Care, Stationery & General Items ---- */
    'bath-hair-oral': {
      good:  ['Trusted brands that are gentle on skin, hair and teeth. Sealed packs only.', 'చర్మానికి, జుట్టుకు, పళ్లకు మృదువైన నమ్మకమైన బ్రాండ్లు. సీల్ ఉన్న ప్యాకెట్లే.'],
      life:  ['Use before the date on the pack (usually 2 to 3 years). Change your toothbrush every 3 months.', 'ప్యాకెట్ మీది తేదీలోపు వాడండి (సాధారణంగా 2–3 సంవత్సరాలు). ప్రతి 3 నెలలకు టూత్‌బ్రష్ మార్చండి.'],
      store: ['Keep soap dry between uses. Close caps tightly. Keep in a cool place.', 'వాడాక సబ్బును పొడిగా ఉంచండి. మూతలు గట్టిగా పెట్టండి. చల్లని చోట ఉంచండి.']
    },
    'skin-care': {
      good:  ['Original, sealed products from trusted brands. Check the date before you buy.', 'నమ్మకమైన బ్రాండ్ల అసలైన, సీల్ ఉన్న ఉత్పత్తులు. కొనే ముందు తేదీ చూడండి.'],
      life:  ['Use before the date on the pack. After opening, most creams are best within 6 to 12 months.', 'ప్యాకెట్ మీది తేదీలోపు వాడండి. తెరిచాక చాలా క్రీములు 6–12 నెలల్లో వాడితే మంచిది.'],
      store: ['Cool, dry place away from sunlight. Close caps tightly. Keep razors away from children.', 'ఎండ తగలని చల్లని పొడి చోట. మూతలు గట్టిగా పెట్టండి. రేజర్లను పిల్లలకు దూరంగా ఉంచండి.']
    },
    'women-baby': {
      good:  ['Gentle, trusted brands for mothers and babies. Sealed, clean packs only.', 'తల్లులకు, పిల్లలకు మృదువైన నమ్మకమైన బ్రాండ్లు. సీల్ ఉన్న శుభ్రమైన ప్యాకెట్లే.'],
      life:  ['Use before the date on the pack.', 'ప్యాకెట్ మీది తేదీలోపు వాడండి.'],
      store: ['Clean, dry place, away from sunlight.', 'ఎండ తగలని శుభ్రమైన పొడి చోట.']
    },
    'stationery': {
      good:  ['Good quality notebooks, pens and school things that last the whole school year.', 'స్కూల్ సంవత్సరం అంతా మన్నే మంచి నాణ్యత గల నోట్‌బుక్స్, పెన్నులు, స్కూల్ సామాన్లు.'],
      life:  ['No expiry. Pens and markers last longer with the cap closed.', 'గడువు తేదీ లేదు. మూత పెడితే పెన్నులు, మార్కర్లు ఎక్కువ కాలం వస్తాయి.'],
      store: ['Keep books dry and flat. Close pen and marker caps after use.', 'పుస్తకాలు పొడిగా, చదునుగా ఉంచండి. వాడాక పెన్ను, మార్కర్ మూతలు పెట్టండి.']
    },
    'general-goods': {
      good:  ['Useful everyday things for the home, in trusted brands and local makes.', 'ఇంటికి రోజూ ఉపయోగపడే వస్తువులు, నమ్మకమైన బ్రాండ్లు, లోకల్ తయారీ.'],
      life:  ['Most items have no expiry. Batteries: use before the date on the pack.', 'చాలా వస్తువులకు గడువు తేదీ ఉండదు. బ్యాటరీలు ప్యాకెట్ మీది తేదీలోపు వాడండి.'],
      store: ['Keep batteries and chargers dry and away from children. Keep containers clean and dry.', 'బ్యాటరీలు, ఛార్జర్లు పొడిగా, పిల్లలకు దూరంగా ఉంచండి. డబ్బాలు శుభ్రంగా, పొడిగా ఉంచండి.']
    }
  },

  /* Notes for single items (only the lines that differ) */
  items: {
    'sona-masoori-rice': { good: ['Light, soft everyday rice, loved across Andhra Pradesh. Clean grains with no stones.', 'తేలికైన, మెత్తని రోజువారీ బియ్యం, ఆంధ్రప్రదేశ్ అంతటా ఇష్టమైనది. రాళ్లు లేని శుభ్రమైన గింజలు.'] },
    'basmati-rice': { good: ['Long, thin grains that grow longer when cooked, with a lovely smell. Best for biryani and pulao.', 'ఉడికాక ఇంకా పొడవయ్యే పొడవైన, సన్నని గింజలు, మంచి సువాసన. బిర్యానీ, పులావ్‌కి బాగుంటుంది.'] },
    'puffed-rice': { life: ['Stays crisp for 1 to 2 months in an airtight tin.', 'గాలి చొరని డబ్బాలో 1–2 నెలలు కరకరలాడుతూ ఉంటాయి.'], store: ['Airtight tin. If it turns soft, warm it in a dry pan for a minute.', 'గాలి చొరని డబ్బా. మెత్తబడితే పొడి బాణలిలో ఒక నిమిషం వేడి చేయండి.'] },
    'toor-dal': { good: ['Even yellow, clean and polished. Cooks soft for pappu and sambar.', 'ఒకే పసుపు రంగు, శుభ్రమైన, పాలిష్ చేసిన పప్పు. పప్పు, సాంబార్‌కి మెత్తగా ఉడుకుతుంది.'] },
    'groundnuts': { life: ['Best within 3 to 6 months. Old groundnuts taste bitter.', '3–6 నెలల్లో వాడితే మంచిది. పాత పల్లీలు చేదుగా ఉంటాయి.'] },
    'poha': { life: ['Best within 3 months.', '3 నెలల్లో వాడితే మంచిది.'] },
    'tamarind': { life: ['Keeps about 1 year in a closed jar. Older tamarind turns darker but is still good.', 'మూసిన డబ్బాలో సుమారు 1 సంవత్సరం ఉంటుంది. పాత చింతపండు నల్లబడుతుంది, కానీ బాగానే ఉంటుంది.'], store: ['Remove seeds and fibre, and keep in a jar with a little salt.', 'గింజలు, పీచు తీసి, కొంచెం ఉప్పుతో డబ్బాలో ఉంచండి.'] },
    'dry-coconut': { life: ['Best within 2 to 3 months.', '2–3 నెలల్లో వాడితే మంచిది.'], store: ['Airtight box. In summer keep it in the fridge.', 'గాలి చొరని డబ్బా. ఎండాకాలంలో ఫ్రిజ్‌లో ఉంచండి.'] },
    'cardamom': { good: ['Green, plump, unbroken pods with a strong sweet smell.', 'పచ్చని, బొద్దుగా, విరగని కాయలు, ఘాటైన తీపి వాసన.'] },
    'sunflower-oil': { good: ['Light, refined oil for everyday cooking and frying. Check for the FSSAI mark and the packing date.', 'రోజువారీ వంటకు, వేపుళ్లకు తేలికైన రిఫైన్డ్ నూనె. FSSAI గుర్తు, ప్యాకింగ్ తేదీ చూడండి.'] },
    'groundnut-oil': { good: ['Rich smell and taste. Good for frying, curries and pickles.', 'కమ్మని వాసన, రుచి. వేపుళ్లకు, కూరలకు, పచ్చళ్లకు బాగుంటుంది.'] },
    'gingelly-oil': { good: ['Traditional oil with a nutty smell, for pickles, podis and sweets.', 'కమ్మని వాసనతో సంప్రదాయ నూనె; పచ్చళ్లకు, పొడులకు, స్వీట్లకు.'] },
    'coconut-oil': { store: ['It turns solid in cold weather: stand the bottle in warm water for a few minutes.', 'చలికాలంలో గడ్డ కడుతుంది: సీసాను కొన్ని నిమిషాలు వేడి నీళ్లలో ఉంచండి.'] },
    'ghee': { good: ['Rich smell, golden colour and a grainy texture.', 'కమ్మని వాసన, బంగారు రంగు, గింజలు గింజలుగా ఉంటుంది.'], life: ['Good for 6 to 9 months. After opening, use within 3 months.', '6–9 నెలలు బాగుంటుంది. తెరిచాక 3 నెలల్లో వాడండి.'], store: ['Always use a dry spoon. No fridge needed.', 'ఎప్పుడూ పొడి చెంచా వాడండి. ఫ్రిజ్ అక్కర్లేదు.'] },
    'iodised-salt': { good: ['Clean, white and free-flowing. Iodine in salt helps keep the thyroid healthy.', 'శుభ్రమైన, తెల్లని, గడ్డ కట్టని ఉప్పు. ఉప్పులోని అయోడిన్ థైరాయిడ్‌కి మంచిది.'] },
    'jaggery': { good: ['Golden-brown jaggery with a sweet smell, and no sand or grit.', 'తీపి వాసనతో, ఇసుక లేని బంగారు-గోధుమ రంగు బెల్లం.'], life: ['Keeps about 6 months if dry. It turns sticky in damp weather.', 'పొడిగా ఉంచితే సుమారు 6 నెలలు ఉంటుంది. తేమకు జిగటగా మారుతుంది.'] },
    'baking-soda': { life: ['Use before the date. To test it, drop a pinch into lemon juice: it should fizz.', 'తేదీలోపు వాడండి. చిటికెడు నిమ్మరసంలో వేస్తే బుడగలు రావాలి.'] },
    'milk': { life: ['Use within 1 day. Boil it soon after you bring it home.', '1 రోజులో వాడండి. ఇంటికి తెచ్చిన వెంటనే కాచండి.'] },
    'paneer': { life: ['Use within 2 to 3 days of opening.', 'తెరిచాక 2–3 రోజుల్లో వాడండి.'], store: ['Keep it in water in a closed box in the fridge, and change the water daily.', 'మూసిన డబ్బాలో నీళ్లలో వేసి ఫ్రిజ్‌లో ఉంచండి, రోజూ నీళ్లు మార్చండి.'] },
    'eggs': { good: ['Clean shells with no cracks. Country (natu) eggs are smaller, with brown shells.', 'పగుళ్లు లేని శుభ్రమైన పెంకులు. నాటు కోడి గుడ్లు చిన్నవిగా, గోధుమ రంగు పెంకుతో ఉంటాయి.'], life: ['About 2 weeks outside, up to 4 weeks in the fridge.', 'బయట సుమారు 2 వారాలు, ఫ్రిజ్‌లో 4 వారాల వరకు.'], store: ['Keep in the fridge with the pointed end down. Do not wash them before storing.', 'సన్నని వైపు కిందికి ఉంచి ఫ్రిజ్‌లో పెట్టండి. నిల్వకు ముందు కడగకండి.'] },
    'bananas': { life: ['Ripe in 2 to 4 days at home.', 'ఇంట్లో 2–4 రోజుల్లో పండుతాయి.'], store: ['Hang them or keep them outside the fridge.', 'వేలాడదీయండి లేదా ఫ్రిజ్ బయట ఉంచండి.'] },
    'coconut': { store: ['Keep in a cool place. Once broken, keep the pieces in the fridge and use them in 2 to 3 days.', 'చల్లని చోట ఉంచండి. పగలగొట్టాక ముక్కలను ఫ్రిజ్‌లో పెట్టి 2–3 రోజుల్లో వాడండి.'] },
    'bread': { life: ['2 to 3 days. Check the date on the packet.', '2–3 రోజులు. ప్యాకెట్ మీద తేదీ చూడండి.'] },
    'instant-coffee': { store: ['Close the jar tightly: instant coffee takes in damp very fast.', 'జాడీ మూత గట్టిగా పెట్టండి: ఇన్‌స్టంట్ కాఫీ త్వరగా తేమ పీల్చుకుంటుంది.'] },
    'ors-sachets': { good: ['Oral rehydration salts. Mix exactly as written on the pack, in clean drinking water.', 'ఓఆర్ఎస్ ఉప్పులు. ప్యాకెట్ మీద రాసినట్లే, శుభ్రమైన తాగునీటిలో కలపండి.'], life: ['Use before the date. Drink the mixed solution within 24 hours.', 'తేదీలోపు వాడండి. కలిపిన ద్రావణం 24 గంటల్లో తాగేయండి.'] },
    'honey': { good: ['Thick honey that flows slowly. It may set (crystallise) in winter: that is natural.', 'నెమ్మదిగా జారే చిక్కని తేనె. చలికాలంలో గడ్డ కట్టవచ్చు: అది సహజం.'], life: ['Honey keeps for a very long time.', 'తేనె చాలా కాలం నిల్వ ఉంటుంది.'], store: ['Tight lid and a dry spoon. No fridge needed.', 'మూత గట్టిగా, పొడి చెంచా. ఫ్రిజ్ అక్కర్లేదు.'] },
    'mango-pickle': { good: ['Andhra avakaya: sour raw mango with red chilli and mustard, in plenty of oil.', 'ఆంధ్ర ఆవకాయ: పుల్లని మామిడికాయ, కారం, ఆవాలు, పుష్కలంగా నూనె.'] },
    'lamp-oil': { good: ['For lamps only. Do not use it for cooking.', 'దీపాలకు మాత్రమే. వంటకు వాడకండి.'] },
    'camphor': { store: ['Keep it in a closed box so it does not evaporate.', 'ఆవిరైపోకుండా మూసిన డబ్బాలో ఉంచండి.'] },
    'betel-leaves': { life: ['Fresh for 2 to 3 days.', '2–3 రోజులు తాజాగా ఉంటాయి.'], store: ['Wrap in a damp cloth.', 'తడి గుడ్డలో చుట్టి ఉంచండి.'] },
    'matchbox': { store: ['Keep dry and away from children.', 'పొడిగా, పిల్లలకు దూరంగా ఉంచండి.'] },
    'baby-cereal': { life: ['Use before the date, and within 3 to 4 weeks of opening.', 'తేదీలోపు, తెరిచాక 3–4 వారాల్లో వాడండి.'], store: ['Close tightly after every use. Use a clean, dry spoon.', 'ప్రతిసారీ వాడాక గట్టిగా మూయండి. శుభ్రమైన పొడి చెంచా వాడండి.'] },
    'feeding-bottle': { good: ['Clean, food-grade bottles from trusted brands.', 'నమ్మకమైన బ్రాండ్ల శుభ్రమైన, ఆహారానికి తగిన సీసాలు.'], store: ['Wash well and boil before every use.', 'ప్రతిసారీ వాడే ముందు బాగా కడిగి మరిగించండి.'] },
    'led-bulbs': { good: ['Uses much less electricity than old bulbs and lasts for years.', 'పాత బల్బుల కంటే చాలా తక్కువ కరెంటు వాడుతుంది, ఏళ్ల తరబడి మన్నుతుంది.'] },
    'batteries': { store: ['Keep dry. Take them out of things you will not use for a long time.', 'పొడిగా ఉంచండి. ఎక్కువ కాలం వాడని వస్తువుల్లోంచి తీసేయండి.'] },
    'mobile-charger': { good: ['Choose the right pin for your phone: Type-C or Micro USB.', 'మీ ఫోన్‌కు సరైన పిన్ ఎంచుకోండి: టైప్-C లేదా మైక్రో USB.'], store: ['Unplug it when not in use. Keep it dry.', 'వాడనప్పుడు ప్లగ్ తీసేయండి. పొడిగా ఉంచండి.'] }
  }
};
