// BegMap Seattle demo seed data (v0.1)
// Model: every spot = place x thing x time window, with TWO clocks:
//   1) window        — when the opportunity itself is open
//   2) lastVerifiedHrs — freshness clock; how long since someone confirmed it is still true
// Sources: 2026-11-28 taxonomy research (Seattle). TGTG pins are a STORE LAYER demo —
// Too Good To Go has no public feed, so bags/prices must be checked in the TGTG app.
const SPOTS = [
  // --- Community fridges & little free pantries (A3) ---
  {id:'fridge-phinney', kind:'fridge', name:'Seattle Community Fridge — Phinney Ridge', hood:'Phinney Ridge · 225 N 70th St',
   lat:47.6793, lng:-122.3553, what:'Free groceries in a community fridge & pantry — stock is random, first come first served',
   window:'24/7 (fridge is always open; “has food” lasts 1–2h at a time)', lastVerifiedHrs:0.7, got:23, verifies:41,
   note:'Demo pin from Seattle Community Fridge public locations. Stock is never guaranteed — that is exactly what the ✅ Still here button is for.'},
  {id:'fridge-caphill', kind:'fridge', name:'Seattle Community Fridge — Capitol Hill', hood:'Capitol Hill · 745 19th Ave E',
   lat:47.6268, lng:-122.3073, what:'Free groceries, produce and baked goods in a community fridge',
   window:'24/7 (stock comes and goes all day)', lastVerifiedHrs:3.2, got:31, verifies:55,
   note:'One of ~6 Seattle Community Fridge locations. Take what you need, leave what you can.'},
  {id:'fridge-beacon', kind:'fridge', name:'Seattle Community Fridge — North Beacon Hill', hood:'North Beacon Hill',
   lat:47.5768, lng:-122.3087, what:'Community fridge & dry-goods pantry',
   window:'24/7 (stock random)', lastVerifiedHrs:11.5, got:9, verifies:17,
   note:'This pin is going stale — freshness decays until someone nearby re-verifies it. That decay loop is the core BegMap mechanic.'},
  {id:'pantry-dunlap', kind:'fridge', name:'Little Free Pantry — Dunlap / Rainier Beach', hood:'Rainier Beach',
   lat:47.5235, lng:-122.2675, what:'Little free pantry: canned goods, dry food, toiletries',
   window:'24/7', lastVerifiedHrs:26, got:6, verifies:8,
   note:'Seattle has ~145 little free pantries on community maps. Long-tail, hyper-local — perfect for anonymous signals.'},

  // --- Free markets, food banks, community meals (A4/A5) ---
  {id:'nw-harvest', kind:'market', name:'Northwest Harvest SODO Community Market', hood:'SODO · 1915 4th Ave S',
   lat:47.5798, lng:-122.3285, what:'Free grocery-store-style market — shop for free, no ID or income proof needed',
   window:'Market days, typically Mon / Wed / Fri daytime — check before going', lastVerifiedHrs:5.1, got:48, verifies:63,
   note:'A real grocery experience with zero checkout. Dignity is the product here, not charity vibes.'},
  {id:'ballard-fb', kind:'market', name:'Ballard Food Bank', hood:'Ballard · 1400 NW 49th St',
   lat:47.6617, lng:-122.3738, what:'Free groceries (market-style shopping) + home delivery program',
   window:'Weekday market hours — typically Mon–Thu', lastVerifiedHrs:8.4, got:19, verifies:22,
   note:'Seeded from Seattle Open Data emergency-food listings.'},
  {id:'udfb', kind:'market', name:'University District Food Bank', hood:'U District · 5017 Roosevelt Way NE',
   lat:47.6648, lng:-122.3176, what:'Free groceries; walk-in shopping + Rooftop Roots produce',
   window:'Several days a week, incl. a teen/young-adult friendly evening slot', lastVerifiedHrs:1.9, got:27, verifies:34,
   note:'Near UW — pairs naturally with the UW Food Pantry pin for students who are broke, not poor.'},
  {id:'uw-pantry', kind:'market', name:'UW Food Pantry', hood:'UW · Poplar Hall',
   lat:47.6560, lng:-122.3125, what:'Free food & essentials for UW students/staff with a Husky ID — once a week',
   window:'Semester schedule, several afternoons a week', lastVerifiedHrs:14.2, got:15, verifies:12,
   note:'Campus layer: UW also runs a Free Food Alert for event leftovers — flash-window signals, hours not days.'},
  {id:'community-lunch', kind:'market', name:'Community Lunch on Capitol Hill', hood:'Capitol Hill',
   lat:47.6195, lng:-122.3205, what:'Free hot lunch, open to everyone, no questions asked',
   window:'Weekday lunch service', lastVerifiedHrs:6.8, got:12, verifies:15,
   note:'Recurring weekly window — BegMap models this as a rhythm, not a one-off pin.'},

  // --- Too Good To Go store layer (A6) — store pins only, no live bags ---
  {id:'tgtg-bakery-nouveau', kind:'store', name:'Bakery Nouveau (TGTG store layer)', hood:'Capitol Hill',
   lat:47.6142, lng:-122.3198, what:'Surprise bags of end-of-day pastries via Too Good To Go — usually ~1/3 of retail',
   window:'Daily flash window — evening pickup, bags drop in the TGTG app', lastVerifiedHrs:2.6, got:37, verifies:29,
   note:'DEMO store-layer pin: TGTG has no public feed, so BegMap shows the store + rhythm and deep-links you to check today’s bag in the TGTG app. Flashfood is NOT a Seattle主力 (only ~3 locations) and is intentionally not featured.'},
  {id:'tgtg-macrina', kind:'store', name:'Macrina Bakery (TGTG store layer)', hood:'Belltown',
   lat:47.6148, lng:-122.3465, what:'Surprise bags: bread & pastries near closing time via Too Good To Go',
   window:'Daily flash window — evening pickup', lastVerifiedHrs:9.7, got:21, verifies:18,
   note:'DEMO store-layer pin. The pattern to learn: bakeries dump at close, every day, predictably.'},
  {id:'tgtg-grocery', kind:'store', name:'Grocery surprise bags (TGTG store layer)', hood:'Downtown / Belltown',
   lat:47.6098, lng:-122.3380, what:'Grocery & café surprise bags via Too Good To Go across downtown',
   window:'Daily, mostly evening pickup windows', lastVerifiedHrs:4.4, got:18, verifies:14,
   note:'DEMO cluster pin. In production this expands to one pin per participating store, verified by user signals.'},

  // --- Events with free food (A1) ---
  {id:'seattle-indies', kind:'event', name:'Seattle Indies social — free pizza', hood:'Seattle Center / SLU (venue rotates)',
   lat:47.6220, lng:-122.3370, what:'Monthly indie-game-dev social: “🍕 Free pizza for all!” — free entry, free food',
   window:'Monthly, one evening — RSVP on Meetup', lastVerifiedHrs:30, got:11, verifies:6,
   note:'The classic broke-city move: the meetup IS the meal. BegMap extracts “has free food” from event descriptions — free entry alone does not count.'},

  // --- Recurring deals (B2) ---
  {id:'mcd-fries', kind:'deal', name:'McDonald’s — free fries in the app', hood:'Citywide (example pin: Downtown)',
   lat:47.6068, lng:-122.3325, what:'Free medium fries with any $1+ app order — once a week, every week (not Friday-only anymore)',
   window:'Weekly refresh in the McDonald’s app, through 2026-12-31 at participating stores', lastVerifiedHrs:12.9, got:52, verifies:38,
   note:'Corrected 2026 rule: the old “Free Fries Friday” is now any-day, once per week. BegMap stores the rule, not a fake Friday calendar.'}
];
