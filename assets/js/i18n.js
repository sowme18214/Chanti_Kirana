/* ==========================================================================
   Words used by the site's shared parts (menu, cart, search, product pages…)
   English (en) and Telugu (te). Page text lives in each page's HTML,
   with the Telugu version in a data-te="…" attribute next to it.
   {n}, {p} … are filled in automatically.
   ========================================================================== */
window.LSK = window.LSK || {};

/* Telugu names for the general "brands" used in catalogue.js
   (real brand names like Fortune or Colgate stay as they are) */
LSK.brandTe = {
  'Loose': 'విడిగా (లూజ్)', 'Local': 'లోకల్', 'Fresh': 'తాజా', 'Packet': 'ప్యాకెట్', 'Local bakery': 'లోకల్ బేకరీ',
  'Farm eggs': 'ఫారం గుడ్లు', 'Country eggs (natu)': 'నాటు కోడి గుడ్లు', 'Local RO': 'లోకల్ RO నీళ్లు',
  'Tender coconut': 'బొండాం', 'Goli soda (local)': 'గోళీ సోడా', 'Nannari (local)': 'నన్నారి (లోకల్)', 'Attar (local)': 'అత్తరు (లోకల్)',
  'Parachute (coconut)': 'పారాచూట్ (కొబ్బరి)'
};

LSK.i18n = {
  en: {
    'skip': 'Skip to content',
    'nav.shop': 'Shop', 'nav.wholesale': 'Wholesale', 'nav.about': 'About', 'nav.support': 'Support',
    'nav.search': 'Search', 'nav.cart': 'Cart', 'nav.menu': 'Menu', 'nav.close': 'Close',
    'nav.home': 'Home', 'lang.switch': 'తెలుగులో చూడండి', 'lang.label': 'Language',

    'mega.label': 'Shop by category', 'mega.all': 'All products', 'mega.items': '{n} items', 'mega.seeAll': 'See all {n} items',
    'mega.bulkTitle': 'Wholesale & bulk', 'mega.request': 'Request a new item',

    'search.placeholder': 'Search rice, pappu, oil, soap…', 'search.hint': 'Try',
    'search.empty': 'No items found. Try another word.', 'search.seeAll': 'See all results',
    'search.label': 'Search products', 'search.request': 'Not here? Request it',

    'card.add': 'Add', 'card.view': 'View', 'card.from': 'from', 'card.bulk': 'Bulk rates', 'card.new': 'New',
    'card.brands': '{n} brands', 'card.inCart': 'In cart', 'card.choose': 'Choose',

    'u.kg': 'kg', 'u.g': 'g', 'u.L': 'L', 'u.ml': 'ml', 'u.perkg': '/kg', 'u.perL': '/L',
    'u.perkgLong': 'per kg', 'u.perLLong': 'per litre', 'u.each': 'each',

    'bb.brand': 'Choose brand', 'bb.size': 'Pack size', 'bb.type': 'Choose type',
    'bb.qty': 'How much?', 'bb.qtyPc': 'How many?', 'bb.other': 'Other', 'bb.otherTitle': 'Type the amount you need',
    'bb.ok': 'OK', 'bb.min': 'At least {n}', 'bb.max': 'For more than {n}, please ask for wholesale rates.',
    'bb.badNum': 'Please type a number.', 'bb.total': 'Total', 'bb.add': 'Add to cart', 'bb.update': 'Add more to cart',
    'bb.order': 'Order on WhatsApp', 'bb.inCart': '{n} in your cart', 'bb.priceNote': 'Prices change with the market. We confirm the final price on WhatsApp.',
    'bb.pack': 'Pack',

    'qs.title': 'Choose and add', 'qs.details': 'See full details',

    'cart.title': 'Your cart', 'cart.empty': 'Your cart is empty.',
    'cart.emptySub': 'Add the things you need today.', 'cart.startShopping': 'Start shopping',
    'cart.items': '{n} items', 'cart.item': '1 item', 'cart.subtotal': 'Items total', 'cart.delivery': 'Delivery',
    'cart.deliveryHome': 'Home delivery', 'cart.deliveryHomeSub': 'Within 5 km · ₹30, free above ₹500',
    'cart.pickup': 'Pick up at shop', 'cart.pickupSub': 'Free · 7 AM – 10 PM',
    'cart.free': 'FREE', 'cart.total': 'Total to pay',
    'cart.freeLeft': 'Add ₹{n} more for FREE delivery', 'cart.freeYes': 'Yay! You get FREE delivery',
    'cart.details': 'Your details', 'cart.name': 'Your name', 'cart.address': 'Address / landmark',
    'cart.note': 'Anything else? (optional)', 'cart.send': 'Order on WhatsApp',
    'cart.sendSub': 'Goes to our order WhatsApp {n}. No payment now.',
    'cart.remove': 'Remove', 'cart.clear': 'Clear cart',
    'cart.sentTitle': 'Dhanyavadalu!', 'cart.sentText': 'Your order is ready in WhatsApp. Press send there, and we will reply soon.',
    'cart.sentClear': 'Order sent? Clear cart', 'cart.keep': 'Keep my cart',
    'cart.popular': 'Daily essentials', 'cart.needAddress': 'Please add your address for delivery.',

    'toast.added': 'Added to cart', 'toast.view': 'View cart',

    'wa.greeting': 'Namaste! I would like to order:', 'wa.itemsTotal': 'Items total',
    'wa.delivery': 'Delivery (within 5 km)', 'wa.deliveryFree': 'Delivery: FREE (order above ₹{n})', 'wa.pickup': 'I will pick up at the shop',
    'wa.total': 'Total', 'wa.name': 'Name', 'wa.address': 'Address',
    'wa.note': 'Note', 'wa.footer': 'Sent from the shop website',

    'status.open': 'Open now', 'status.closesAt': 'till 10 PM', 'status.closed': 'Closed now',
    'status.opensAt': 'opens 7 AM', 'status.closingSoon': 'Closing soon',

    'footer.ctaTitle': 'Need something today?', 'footer.ctaText': 'Call or WhatsApp us. Free delivery above ₹500, within 5 km.',
    'footer.visit': 'Visit us', 'footer.hours': 'Every day, 7 AM – 10 PM',
    'footer.shop': 'Shop', 'footer.company': 'Store', 'footer.policies': 'Policies',
    'footer.privacy': 'Privacy Policy', 'footer.refund': 'Refund Policy', 'footer.terms': 'Terms & Conditions',
    'footer.pay': 'We accept', 'footer.rights': 'All rights reserved.',
    'footer.thanks': 'Dhanyavadalu — thank you for shopping with us', 'footer.directions': 'Get directions',
    'footer.aka': 'Known locally as Chanti Kirana', 'footer.call': 'Call us', 'footer.whatsapp': 'WhatsApp',
    'footer.cash': 'Cash', 'footer.cards': 'Cards', 'footer.request': 'Request a new item',

    'bar.call': 'Call', 'bar.whatsapp': 'WhatsApp', 'bar.cart': 'Cart',

    'p.notFound': 'Sorry, we could not find this item.', 'p.back': 'Back to shop',
    'p.delivery': 'Free home delivery above ₹500 (₹30 below), within 5 km', 'p.returns': 'Easy returns within 48 hours',
    'p.pay': 'Pay by cash, UPI or card', 'p.waOne': 'Namaste! I would like to order:',
    'p.bulkTitle': 'Need 10 kg or more?', 'p.bulkText': 'Ask for our special wholesale rates.', 'p.bulkCta': 'Get bulk rates',
    'p.quality': 'Quality', 'p.qualityTitle': 'Good quality, every time.', 'p.qualitySub': 'What to look for, and how to keep it fresh at home.',
    'p.good': 'Why it is good', 'p.life': 'Shelf life', 'p.store': 'How to store',
    'p.reviews': 'Reviews', 'p.photoNote': 'Photo for illustration. Pack may look different.',

    'r.title': 'What customers say.', 'r.none': 'No reviews yet', 'r.beFirst': 'Be the first to review this item.',
    'r.count': '{n} reviews', 'r.count1': '1 review', 'r.outOf': 'out of 5',
    'r.write': 'Write a review', 'r.stars': 'Tap the stars', 'r.name': 'Your name', 'r.namePh': 'e.g. Ramesh, Chagallu',
    'r.text': 'Your review', 'r.textPh': 'What did you like? Keep it short.', 'r.submit': 'Post review',
    'r.needStars': 'Please tap the stars to rate.', 'r.needName': 'Please write your name.', 'r.needText': 'Please write a few words.',
    'r.thanks': 'Thank you! Your review is saved on this phone.', 'r.sendShop': 'Send it to the shop too',
    'r.sendShopSub': 'So the shop can show it to everyone.', 'r.mine': 'Your review', 'r.delete': 'Delete',
    'r.wa': 'Namaste! My review of {p} from your website:', 'r.s1': 'Poor', 'r.s2': 'Fair', 'r.s3': 'Good', 'r.s4': 'Very good', 'r.s5': 'Excellent',
    'r.local': 'Reviews you post are saved on this phone. The shop adds reviews for everyone to see.',

    'shop.searchPh': 'Search 400+ items: rice, pappu, soap…', 'shop.cats': 'Shop by category', 'shop.allItems': 'All items',
    'shop.all': 'All', 'shop.sortBy': 'Sort by', 'shop.filter': 'Filter', 'shop.filters': 'Filters',
    'shop.count': '{n} items', 'shop.count1': '1 item', 'shop.showing': 'Showing {a} of {n}', 'shop.more': 'Show more',
    'shop.empty': 'No items found.', 'shop.emptySub': 'Try another word, or clear the filters.',
    'shop.request': 'Can’t find it? We can bring it for you.', 'shop.requestBtn': 'Request this item',
    'shop.allCats': 'All categories', 'shop.subs': 'Sub-categories', 'shop.bulkBanner': 'Buying 10 kg or more?',
    'shop.bulkBannerText': 'Rice, oil, dal and sugar at wholesale rates.', 'shop.bulkCta': 'Ask for rates',
    'shop.inCat': 'in {c}',

    'sort.rec': 'Recommended', 'sort.low': 'Price: low to high', 'sort.high': 'Price: high to low',
    'sort.new': 'Newly added to oldest', 'sort.old': 'Oldest to newest', 'sort.az': 'Name: A to Z', 'sort.rating': 'Top rated',

    'f.category': 'Category', 'f.sub': 'Sub-category', 'f.brand': 'Brand', 'f.price': 'Price',
    'f.any': 'Any', 'f.allCats': 'All categories', 'f.allSubs': 'All', 'f.under': 'Under ₹{n}', 'f.range': '₹{a} – ₹{b}', 'f.above': 'Above ₹{n}',
    'f.min': 'From ₹', 'f.max': 'To ₹', 'f.clear': 'Clear filters', 'f.show': 'Show {n} items', 'f.show1': 'Show 1 item',
    'f.moreBrands': 'Show all {n} brands', 'f.lessBrands': 'Show fewer brands', 'f.priceNote': 'Price per kg, per litre or per pack',
    'f.searchFor': 'Search: “{q}”',

    'wb.item': 'Item', 'wb.qty': 'Quantity', 'wb.add': 'Add another item', 'wb.name': 'Your name',
    'wb.business': 'You are a', 'wb.shop': 'Shop', 'wb.hotel': 'Hotel', 'wb.hall': 'Function hall', 'wb.event': 'Home event',
    'wb.place': 'Deliver to (village / town)', 'wb.when': 'When do you need it?', 'wb.send': 'Ask rates on WhatsApp',
    'wb.email': 'Or send by email', 'wb.min': 'Minimum 10', 'wb.greeting': 'Namaste! Please share wholesale rates for:',
    'wb.empty': 'Add at least one item.', 'wb.remove': 'Remove', 'wb.footer': 'Sent from the wholesale page',
    'wb.whenToday': 'This week', 'wb.whenSoon': 'Within 2 weeks', 'wb.whenLater': 'Just asking rates',
    'wb.type': 'Type', 'wb.placePh': 'e.g. Kovvur, Nidadavole',

    'rq.choose': 'Choose a category', 'rq.needItem': 'Please write the item name.', 'rq.needCat': 'Please choose a category.',
    'rq.needQty': 'Please write how much you need.', 'rq.needDate': 'Please choose a date.', 'rq.pastDate': 'Please choose today or a later date.',
    'rq.needName': 'Please write your name.', 'rq.needPhone': 'Please write a 10-digit mobile number.',
    'rq.fix': 'Please fill the boxes marked in red.', 'rq.wa': 'Namaste! I would like to request a new item:',
    'rq.item': 'Item', 'rq.cat': 'Category', 'rq.qty': 'Quantity', 'rq.date': 'Needed by', 'rq.name': 'Name', 'rq.phone': 'Phone', 'rq.note': 'Note',
    'rq.ref': 'Request no.', 'rq.footer': 'Sent from the website (Request a New Item)', 'rq.subject': 'New item request',
    'rq.received': 'Request received!', 'rq.receivedText': 'Thank you, {name}. We have your request for {item}. We will call you on {phone} soon.',
    'rq.sentVia': 'Your request opened in {via}. Please press send there if you have not already.',
    'rq.again': 'Send again', 'rq.another': 'Request another item',

    'team.owner': 'Owner', 'team.coowner': 'Co-owner', 'team.manager': 'Manager',

    'unit.kg': 'kg', 'unit.litre': 'litres',
    'policy.enOnly': ''
  },

  te: {
    'skip': 'ముఖ్య భాగానికి వెళ్ళండి',
    'nav.shop': 'సరుకులు', 'nav.wholesale': 'హోల్‌సేల్', 'nav.about': 'మా గురించి', 'nav.support': 'సహాయం',
    'nav.search': 'వెతకండి', 'nav.cart': 'కార్ట్', 'nav.menu': 'మెనూ', 'nav.close': 'మూసివేయి',
    'nav.home': 'హోమ్', 'lang.switch': 'Switch to English', 'lang.label': 'భాష',

    'mega.label': 'విభాగాల వారీగా', 'mega.all': 'అన్ని సరుకులు', 'mega.items': '{n} రకాలు', 'mega.seeAll': 'మొత్తం {n} రకాలు చూడండి',
    'mega.bulkTitle': 'హోల్‌సేల్ & బల్క్', 'mega.request': 'కొత్త వస్తువు అడగండి',

    'search.placeholder': 'బియ్యం, పప్పు, నూనె, సబ్బు… వెతకండి', 'search.hint': 'ఇవి చూడండి',
    'search.empty': 'ఏమీ దొరకలేదు. వేరే పదం ప్రయత్నించండి.', 'search.seeAll': 'అన్నీ చూడండి',
    'search.label': 'సరుకులు వెతకండి', 'search.request': 'ఇక్కడ లేదా? అడగండి',

    'card.add': 'చేర్చండి', 'card.view': 'చూడండి', 'card.from': 'నుండి', 'card.bulk': 'హోల్‌సేల్ ధరలు', 'card.new': 'కొత్తది',
    'card.brands': '{n} బ్రాండ్లు', 'card.inCart': 'కార్ట్‌లో ఉంది', 'card.choose': 'ఎంచుకోండి',

    'u.kg': 'కిలో', 'u.g': 'గ్రా', 'u.L': 'లీ', 'u.ml': 'మి.లీ', 'u.perkg': '/కిలో', 'u.perL': '/లీటర్',
    'u.perkgLong': 'కిలోకి', 'u.perLLong': 'లీటర్‌కి', 'u.each': 'ఒక్కొక్కటి',

    'bb.brand': 'బ్రాండ్ ఎంచుకోండి', 'bb.size': 'ప్యాక్ సైజు', 'bb.type': 'రకం ఎంచుకోండి',
    'bb.qty': 'ఎంత కావాలి?', 'bb.qtyPc': 'ఎన్ని కావాలి?', 'bb.other': 'వేరే', 'bb.otherTitle': 'మీకు కావలసినంత రాయండి',
    'bb.ok': 'సరే', 'bb.min': 'కనీసం {n}', 'bb.max': '{n} కంటే ఎక్కువ కావాలంటే హోల్‌సేల్ ధరలు అడగండి.',
    'bb.badNum': 'దయచేసి సంఖ్య రాయండి.', 'bb.total': 'మొత్తం', 'bb.add': 'కార్ట్‌లో వేయండి', 'bb.update': 'ఇంకా కార్ట్‌లో వేయండి',
    'bb.order': 'వాట్సాప్‌లో ఆర్డర్', 'bb.inCart': 'మీ కార్ట్‌లో {n}', 'bb.priceNote': 'మార్కెట్‌ని బట్టి ధరలు మారవచ్చు. చివరి ధర వాట్సాప్‌లో చెబుతాం.',
    'bb.pack': 'ప్యాక్',

    'qs.title': 'ఎంచుకుని చేర్చండి', 'qs.details': 'పూర్తి వివరాలు చూడండి',

    'cart.title': 'మీ కార్ట్', 'cart.empty': 'మీ కార్ట్ ఖాళీగా ఉంది.',
    'cart.emptySub': 'ఈరోజు మీకు కావలసినవి చేర్చండి.', 'cart.startShopping': 'కొనడం మొదలుపెట్టండి',
    'cart.items': '{n} రకాలు', 'cart.item': '1 రకం', 'cart.subtotal': 'సరుకుల మొత్తం', 'cart.delivery': 'డెలివరీ',
    'cart.deliveryHome': 'ఇంటికి డెలివరీ', 'cart.deliveryHomeSub': '5 కి.మీ. లోపు · ₹30, ₹500 పైన ఉచితం',
    'cart.pickup': 'షాప్‌కి వచ్చి తీసుకుంటాను', 'cart.pickupSub': 'ఉచితం · ఉదయం 7 – రాత్రి 10',
    'cart.free': 'ఉచితం', 'cart.total': 'కట్టాల్సిన మొత్తం',
    'cart.freeLeft': 'ఉచిత డెలివరీకి ఇంకా ₹{n} సరుకులు చేర్చండి', 'cart.freeYes': 'మీకు ఉచిత డెలివరీ!',
    'cart.details': 'మీ వివరాలు', 'cart.name': 'మీ పేరు', 'cart.address': 'చిరునామా / గుర్తు',
    'cart.note': 'ఇంకేమైనా? (ఐచ్ఛికం)', 'cart.send': 'వాట్సాప్‌లో ఆర్డర్ చేయండి',
    'cart.sendSub': 'మా ఆర్డర్ వాట్సాప్ {n}కి వెళ్తుంది. ఇప్పుడు డబ్బు కట్టనక్కర్లేదు.',
    'cart.remove': 'తీసివేయి', 'cart.clear': 'కార్ట్ ఖాళీ చేయి',
    'cart.sentTitle': 'ధన్యవాదాలు!', 'cart.sentText': 'మీ ఆర్డర్ వాట్సాప్‌లో సిద్ధంగా ఉంది. అక్కడ పంపు నొక్కండి. త్వరలో జవాబిస్తాం.',
    'cart.sentClear': 'ఆర్డర్ పంపారా? కార్ట్ ఖాళీ చేయండి', 'cart.keep': 'కార్ట్ ఉంచండి',
    'cart.popular': 'రోజువారీ అవసరాలు', 'cart.needAddress': 'డెలివరీ కోసం మీ చిరునామా రాయండి.',

    'toast.added': 'కార్ట్‌లో చేరింది', 'toast.view': 'కార్ట్ చూడండి',

    'wa.greeting': 'నమస్తే! నాకు ఈ సరుకులు కావాలి:', 'wa.itemsTotal': 'సరుకుల మొత్తం',
    'wa.delivery': 'డెలివరీ (5 కి.మీ. లోపు)', 'wa.deliveryFree': 'డెలివరీ: ఉచితం (₹{n} పైన ఆర్డర్)', 'wa.pickup': 'షాప్‌కి వచ్చి తీసుకుంటాను',
    'wa.total': 'మొత్తం', 'wa.name': 'పేరు', 'wa.address': 'చిరునామా',
    'wa.note': 'గమనిక', 'wa.footer': 'వెబ్‌సైట్ నుండి పంపిన ఆర్డర్',

    'status.open': 'ఇప్పుడు తెరిచి ఉంది', 'status.closesAt': 'రాత్రి 10 వరకు', 'status.closed': 'ఇప్పుడు మూసి ఉంది',
    'status.opensAt': 'ఉదయం 7కి తెరుస్తాం', 'status.closingSoon': 'త్వరలో మూసేస్తాం',

    'footer.ctaTitle': 'ఈరోజు ఏమైనా కావాలా?', 'footer.ctaText': 'కాల్ లేదా వాట్సాప్ చేయండి. 5 కి.మీ. లోపు, ₹500 పైన ఉచిత డెలివరీ.',
    'footer.visit': 'మా దుకాణం', 'footer.hours': 'ప్రతిరోజూ, ఉదయం 7 – రాత్రి 10',
    'footer.shop': 'సరుకులు', 'footer.company': 'దుకాణం', 'footer.policies': 'నియమాలు',
    'footer.privacy': 'గోప్యతా విధానం', 'footer.refund': 'రిఫండ్ విధానం', 'footer.terms': 'నిబంధనలు & షరతులు',
    'footer.pay': 'చెల్లింపులు', 'footer.rights': 'అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.',
    'footer.thanks': 'మా దగ్గర కొన్నందుకు ధన్యవాదాలు', 'footer.directions': 'దారి చూపించు',
    'footer.aka': 'అందరికీ తెలిసిన పేరు: చంటి కిరాణా', 'footer.call': 'కాల్ చేయండి', 'footer.whatsapp': 'వాట్సాప్',
    'footer.cash': 'నగదు', 'footer.cards': 'కార్డులు', 'footer.request': 'కొత్త వస్తువు అడగండి',

    'bar.call': 'కాల్', 'bar.whatsapp': 'వాట్సాప్', 'bar.cart': 'కార్ట్',

    'p.notFound': 'క్షమించండి, ఈ వస్తువు దొరకలేదు.', 'p.back': 'షాప్‌కి వెళ్ళండి',
    'p.delivery': '5 కి.మీ. లోపు, ₹500 పైన ఉచిత డెలివరీ (తక్కువైతే ₹30)', 'p.returns': '48 గంటల్లో సులువుగా రిటర్న్',
    'p.pay': 'నగదు, UPI లేదా కార్డుతో చెల్లించండి', 'p.waOne': 'నమస్తే! నాకు ఇది కావాలి:',
    'p.bulkTitle': '10 కిలోలు లేదా ఎక్కువ కావాలా?', 'p.bulkText': 'మా ప్రత్యేక హోల్‌సేల్ ధరలు అడగండి.', 'p.bulkCta': 'హోల్‌సేల్ ధరలు',
    'p.quality': 'నాణ్యత', 'p.qualityTitle': 'ఎప్పుడూ మంచి నాణ్యత.', 'p.qualitySub': 'ఏం చూడాలి, ఇంట్లో తాజాగా ఎలా ఉంచాలి.',
    'p.good': 'ఎందుకు మంచిది', 'p.life': 'ఎంత కాలం ఉంటుంది', 'p.store': 'ఎలా నిల్వ చేయాలి',
    'p.reviews': 'రివ్యూలు', 'p.photoNote': 'ఫోటో ఉదాహరణకు మాత్రమే. ప్యాకెట్ వేరుగా ఉండవచ్చు.',

    'r.title': 'కొన్నవాళ్లు ఏమంటున్నారు.', 'r.none': 'ఇంకా రివ్యూలు లేవు', 'r.beFirst': 'ఈ వస్తువుకు మొదటి రివ్యూ మీరే రాయండి.',
    'r.count': '{n} రివ్యూలు', 'r.count1': '1 రివ్యూ', 'r.outOf': '5 లో',
    'r.write': 'రివ్యూ రాయండి', 'r.stars': 'నక్షత్రాలు నొక్కండి', 'r.name': 'మీ పేరు', 'r.namePh': 'ఉదా. రమేష్, చాగల్లు',
    'r.text': 'మీ రివ్యూ', 'r.textPh': 'మీకు ఏం నచ్చింది? చిన్నగా రాయండి.', 'r.submit': 'రివ్యూ పెట్టండి',
    'r.needStars': 'దయచేసి నక్షత్రాలు నొక్కి రేటింగ్ ఇవ్వండి.', 'r.needName': 'దయచేసి మీ పేరు రాయండి.', 'r.needText': 'దయచేసి కొన్ని మాటలు రాయండి.',
    'r.thanks': 'ధన్యవాదాలు! మీ రివ్యూ ఈ ఫోన్‌లో సేవ్ అయింది.', 'r.sendShop': 'షాప్‌కి కూడా పంపండి',
    'r.sendShopSub': 'అప్పుడు షాప్ దాన్ని అందరికీ చూపిస్తుంది.', 'r.mine': 'మీ రివ్యూ', 'r.delete': 'తొలగించు',
    'r.wa': 'నమస్తే! మీ వెబ్‌సైట్ నుండి {p} గురించి నా రివ్యూ:', 'r.s1': 'బాగాలేదు', 'r.s2': 'పర్వాలేదు', 'r.s3': 'బాగుంది', 'r.s4': 'చాలా బాగుంది', 'r.s5': 'అద్భుతం',
    'r.local': 'మీరు రాసిన రివ్యూ ఈ ఫోన్‌లో సేవ్ అవుతుంది. అందరూ చూసే రివ్యూలను షాప్ చేరుస్తుంది.',

    'shop.searchPh': '400+ సరుకులు వెతకండి: బియ్యం, పప్పు, సబ్బు…', 'shop.cats': 'విభాగాల వారీగా', 'shop.allItems': 'అన్ని సరుకులు',
    'shop.all': 'అన్నీ', 'shop.sortBy': 'వరుస', 'shop.filter': 'ఫిల్టర్', 'shop.filters': 'ఫిల్టర్లు',
    'shop.count': '{n} రకాలు', 'shop.count1': '1 రకం', 'shop.showing': '{n} లో {a} చూపిస్తున్నాం', 'shop.more': 'ఇంకా చూపించు',
    'shop.empty': 'ఏమీ దొరకలేదు.', 'shop.emptySub': 'వేరే పదం ప్రయత్నించండి, లేదా ఫిల్టర్లు తీసేయండి.',
    'shop.request': 'దొరకలేదా? మేము తెప్పిస్తాం.', 'shop.requestBtn': 'ఈ వస్తువు అడగండి',
    'shop.allCats': 'అన్ని విభాగాలు', 'shop.subs': 'ఉప విభాగాలు', 'shop.bulkBanner': '10 కిలోలు లేదా ఎక్కువ కొంటున్నారా?',
    'shop.bulkBannerText': 'బియ్యం, నూనె, పప్పు, పంచదార హోల్‌సేల్ ధరలకు.', 'shop.bulkCta': 'ధరలు అడగండి',
    'shop.inCat': '{c} లో',

    'sort.rec': 'మా ఎంపిక', 'sort.low': 'ధర: తక్కువ నుండి ఎక్కువ', 'sort.high': 'ధర: ఎక్కువ నుండి తక్కువ',
    'sort.new': 'కొత్తవి ముందు', 'sort.old': 'పాతవి ముందు', 'sort.az': 'పేరు: A నుండి Z', 'sort.rating': 'ఎక్కువ రేటింగ్',

    'f.category': 'విభాగం', 'f.sub': 'ఉప విభాగం', 'f.brand': 'బ్రాండ్', 'f.price': 'ధర',
    'f.any': 'ఏదైనా', 'f.allCats': 'అన్ని విభాగాలు', 'f.allSubs': 'అన్నీ', 'f.under': '₹{n} లోపు', 'f.range': '₹{a} – ₹{b}', 'f.above': '₹{n} పైన',
    'f.min': 'నుండి ₹', 'f.max': 'వరకు ₹', 'f.clear': 'ఫిల్టర్లు తీసేయండి', 'f.show': '{n} రకాలు చూపించు', 'f.show1': '1 రకం చూపించు',
    'f.moreBrands': 'మొత్తం {n} బ్రాండ్లు చూపించు', 'f.lessBrands': 'తక్కువ చూపించు', 'f.priceNote': 'కిలో, లీటర్ లేదా ప్యాకెట్ ధర',
    'f.searchFor': 'వెతుకుతున్నది: “{q}”',

    'wb.item': 'సరుకు', 'wb.qty': 'పరిమాణం', 'wb.add': 'ఇంకో సరుకు చేర్చండి', 'wb.name': 'మీ పేరు',
    'wb.business': 'మీరు', 'wb.shop': 'దుకాణం', 'wb.hotel': 'హోటల్', 'wb.hall': 'ఫంక్షన్ హాల్', 'wb.event': 'ఇంట్లో కార్యక్రమం',
    'wb.place': 'డెలివరీ ఊరు / పట్టణం', 'wb.when': 'ఎప్పుడు కావాలి?', 'wb.send': 'వాట్సాప్‌లో ధరలు అడగండి',
    'wb.email': 'లేదా ఈమెయిల్ పంపండి', 'wb.min': 'కనీసం 10', 'wb.greeting': 'నమస్తే! ఈ సరుకులకు హోల్‌సేల్ ధరలు చెప్పండి:',
    'wb.empty': 'కనీసం ఒక సరుకు చేర్చండి.', 'wb.remove': 'తీసివేయి', 'wb.footer': 'హోల్‌సేల్ పేజీ నుండి పంపినది',
    'wb.whenToday': 'ఈ వారంలో', 'wb.whenSoon': '2 వారాల్లో', 'wb.whenLater': 'ధరలు మాత్రమే',
    'wb.type': 'రకం', 'wb.placePh': 'ఉదా. కొవ్వూరు, నిడదవోలు',

    'rq.choose': 'విభాగం ఎంచుకోండి', 'rq.needItem': 'దయచేసి వస్తువు పేరు రాయండి.', 'rq.needCat': 'దయచేసి విభాగం ఎంచుకోండి.',
    'rq.needQty': 'ఎంత కావాలో రాయండి.', 'rq.needDate': 'దయచేసి తేదీ ఎంచుకోండి.', 'rq.pastDate': 'ఈరోజు లేదా తర్వాతి తేదీ ఎంచుకోండి.',
    'rq.needName': 'దయచేసి మీ పేరు రాయండి.', 'rq.needPhone': 'దయచేసి 10 అంకెల మొబైల్ నంబర్ రాయండి.',
    'rq.fix': 'ఎరుపు రంగులో ఉన్న బాక్సులు నింపండి.', 'rq.wa': 'నమస్తే! నాకు ఈ కొత్త వస్తువు కావాలి:',
    'rq.item': 'వస్తువు', 'rq.cat': 'విభాగం', 'rq.qty': 'పరిమాణం', 'rq.date': 'ఈ తేదీకి కావాలి', 'rq.name': 'పేరు', 'rq.phone': 'ఫోన్', 'rq.note': 'గమనిక',
    'rq.ref': 'అభ్యర్థన నం.', 'rq.footer': 'వెబ్‌సైట్ నుండి పంపినది (కొత్త వస్తువు అభ్యర్థన)', 'rq.subject': 'కొత్త వస్తువు అభ్యర్థన',
    'rq.received': 'అభ్యర్థన అందింది!', 'rq.receivedText': 'ధన్యవాదాలు, {name}. {item} కోసం మీ అభ్యర్థన మాకు చేరింది. త్వరలో {phone}కి కాల్ చేస్తాం.',
    'rq.sentVia': 'మీ అభ్యర్థన {via}లో తెరుచుకుంది. ఇంకా పంపకపోతే అక్కడ పంపు నొక్కండి.',
    'rq.again': 'మళ్లీ పంపండి', 'rq.another': 'ఇంకో వస్తువు అడగండి',

    'team.owner': 'యజమాని', 'team.coowner': 'సహ యజమాని', 'team.manager': 'మేనేజర్',

    'unit.kg': 'కిలోలు', 'unit.litre': 'లీటర్లు',
    'policy.enOnly': 'ఈ పేజీ ఇంగ్లీష్‌లో మాత్రమే ఉంది. ఏమైనా సందేహం ఉంటే మాకు కాల్ లేదా వాట్సాప్ చేయండి.'
  }
};
