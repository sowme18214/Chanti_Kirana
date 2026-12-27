/* ==========================================================================
   SHOP DETAILS — Lakshmi Sowjanya Kirana & General Stores (Chanti Kirana)
   --------------------------------------------------------------------------
   Change phone numbers, timings, delivery charges and the team list here.
   Everything on the website reads from this one file.
   - Numbers are written without spaces or +91 where it says "digits only".
   - Money is in Indian Rupees, whole numbers, no commas.
   ========================================================================== */
window.LSK = window.LSK || {};

LSK.store = {
  name:    { en: 'Lakshmi Sowjanya Kirana & General Stores', te: 'లక్ష్మీ సౌజన్య కిరాణా & జనరల్ స్టోర్స్' },
  short:   { en: 'Lakshmi Sowjanya', te: 'లక్ష్మీ సౌజన్య' },
  aka:     { en: 'Chanti Kirana', te: 'చంటి కిరాణా' },
  tagline: { en: 'Quality is our speciality', te: 'నాణ్యతే మా ప్రత్యేకత' },

  /* Shop phone — for calls and support chats on WhatsApp (digits only) */
  phone: '9878232821',
  phoneIntl: '919878232821',
  phoneDisplay: '+91 98782 32821',

  /* WhatsApp that receives ORDERS from the website:
     cart orders, single-item orders, wholesale requests, new-item requests and reviews */
  orderWhatsapp: '916281376815',
  orderWhatsappDisplay: '+91 62813 76815',

  email: 'sowmekollepara18214@gmail.com',
  town:    { en: 'Chagallu', te: 'చాగల్లు' },
  address: { en: 'Chagallu, East Godavari district, Andhra Pradesh', te: 'చాగల్లు, తూర్పు గోదావరి జిల్లా, ఆంధ్రప్రదేశ్' },
  maps: 'https://www.google.com/maps/search/?api=1&query=Chanti+Kirana+Chagallu+East+Godavari+Andhra+Pradesh',

  /* Opening hours, every day (minutes after midnight, India time) */
  openMinute: 7 * 60,     // 7:00 AM
  closeMinute: 22 * 60,   // 10:00 PM

  /* Delivery */
  deliveryKm: 5,            // home delivery within this distance
  deliveryFee: 30,          // charge when the order is below the free limit
  freeDeliveryFrom: 500,    // orders of this amount or more get free delivery

  /* Wholesale: special rates from this many kg / litres */
  wholesaleMinKg: 10,

  payments: ['Cash', 'UPI', 'PhonePe', 'Google Pay', 'Paytm', 'Cards'],

  /* The family and team, shown on the Support page */
  team: [
    { name: { en: 'Kollepara Satyanarayana', te: 'కొల్లేపర సత్యనారాయణ' }, nick: { en: 'Chanti', te: 'చంటి' }, role: 'owner' },
    { name: { en: 'Kollepara Lakshmi Kumari', te: 'కొల్లేపర లక్ష్మీ కుమారి' }, role: 'coowner' },
    { name: { en: 'Kollepara Bala Sowmyasri', te: 'కొల్లేపర బాల సౌమ్యశ్రీ' }, role: 'coowner' },
    { name: { en: 'Jutta Nagendra', te: 'జుత్త నాగేంద్ర' }, role: 'manager' },
    { name: { en: 'Matte Krishna', te: 'మట్టే కృష్ణ' }, role: 'manager' },
    { name: { en: 'Matte Devi', te: 'మట్టే దేవి' }, role: 'manager' }
  ]
};
