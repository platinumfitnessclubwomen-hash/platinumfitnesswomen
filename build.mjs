/* ==========================================================================
   Build the three branch pages + sitemap + robots.
   Run:  node build.mjs
   Edit the `branches` object to update copy, phone numbers, hours or offers.
   ========================================================================== */
import { writeFileSync } from 'node:fs';

const BASE = 'https://platinumfitnessclubwomen-hash.github.io/platinumfitnesswomen';
const BRAND = 'Platinum Fitness Club — Women Exclusive';
const WA = '919849340257';
const WA_DISPLAY = '98493 40257';

const SOCIAL = {
  facebook: 'https://www.facebook.com/womenexclusiveofficial',
  instagram: 'https://www.instagram.com/platinumwomenfitness',
  instagramSaidabad: 'https://www.instagram.com/platinumwomenfitnesssaidabad/'
};

const socialIcons = {
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H17V3.6c-.3 0-1.3-.1-2.45-.1-2.45 0-4.15 1.5-4.15 4.25V9.9H7.7V13h2.7v8h3.1Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>'
};

const socialLinks = `
        <div class="footer__h footer__h--spaced">Follow us</div>
        <div class="footer__list">
          <a href="${SOCIAL.facebook}" target="_blank" rel="noopener">Facebook</a>
          <a href="${SOCIAL.instagram}" target="_blank" rel="noopener">Instagram</a>
          <a href="${SOCIAL.instagramSaidabad}" target="_blank" rel="noopener">Instagram — Saidabad</a>
        </div>`;

const stars = (n = 5) =>
  Array.from({ length: n }, () =>
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3 6.6 7 .9-5.2 4.9 1.4 7L12 18l-6.2 3.4 1.4-7L2 9.5l7-.9Z"/></svg>'
  ).join('');

const photo = (name) => `assets/img/src/${name}.jpg`;

const fmt12 = (t) => {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, '0')} ${suffix}`;
};

const ico = {
  clock: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path d="M8 4.6V8l2.4 1.6"/></svg>',
  pin: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M8 14s-5-4.4-5-8a5 5 0 0 1 10 0c0 3.6-5 8-5 8Z"/><circle cx="8" cy="6" r="1.6"/></svg>',
  phone: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M4.5 2.5 6 6 4.7 7a9 9 0 0 0 4.3 4.3L10 10l3.5 1.5v2a1.4 1.4 0 0 1-1.6 1.4A12 12 0 0 1 3.1 5.9 1.4 1.4 0 0 1 4.5 4.3Z"/></svg>',
  arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>',
  ext: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6"/></svg>',
  check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3 8.5 3 3 7-7"/></svg>',
  north: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4"/></svg>'
};

const branches = [
  {
    slug: 'malakpet',
    short: 'Malakpet',
    initials: 'M',
    img: { hero: 'assets/img/src/w-power.jpg', story: 'assets/img/src/w-weights.jpg', work: ['w-latpull', 'w-class1', 'w-incl', 'w-senior1'], gallery: ['w-trainer', 'w-class1', 'w-senior2'] },
    title: "Women's Gym in Malakpet, Hyderabad | Platinum Fitness Club",
    meta: 'Women-only gym in Malakpet, Hyderabad. 4.7 from 307 Google reviews, 500+ members. Clinical training, female trainers, free trial.',
    rating: '4.7',
    reviews: '307',
    members: '500+',
    phoneDisplay: '092810 22896',
    phoneRaw: '+919281022896',
    wa: WA,
    open: '06:00',
    close: '21:00',
    closeLabel: '9:00 pm',
    address: '1st Floor, Zudio Building, opp. Metro Pillar No. 1456, Anand Nagar Colony, Malakpet, Hyderabad, Telangana 500036',
    addressShort: '1st Floor, Zudio Building, opp. Metro Pillar 1456, Anand Nagar Colony, Malakpet, Hyderabad 500036',
    locality: 'Malakpet',
    region: 'Hyderabad',
    postal: '500036',
    geo: { lat: '17.37263', lng: '78.50519' },
    plus: '9GF4+33',
    landmark: 'Opposite Metro Pillar No. 1456, in the Zudio building — first floor, look for the Platinum board.',
    metro: 'Malakpet metro station is a short walk away.',
    nearby: ['Dilsukhnagar', 'Santoshnagar', 'LB Nagar', 'Koti', 'Chaderghat', 'Moosarambagh', 'Amberpet', 'Saidabad'],
    intro: 'Our Malakpet branch sits on the first floor of the Zudio building, a minute from Malakpet metro. It is the busiest of the three — and the one most members simply walk to.',
    story: [
      'The Malakpet branch is the club\'s city-side home: a full floor of strength and cardio equipment, a dedicated space for group classes, and separate changing rooms with lockers and showers. Being a minute from Malakpet metro makes it the easiest branch to reach before work or after a late shift.',
      'Trainers here run a high proportion of PCOS and thyroid programmes, and the early-morning crowd is a fixture. If you have been meaning to start but keep putting it off until "next month", this is the branch to walk into on a Monday.'
    ],
    amenities: ['Female trainers', 'Pilates & yoga', 'Zumba & aerobics', 'Cardio zone', 'Sauna & steam', 'Lockers & showers', 'PCOS & thyroid care'],
    reasons: [
      ['A minute from the metro', 'Opposite Metro Pillar 1456, on the first floor of the Zudio building — easy before work, after college, or on the way home.'],
      ['Clinically informed, at every age', 'PCOS, thyroid, diabetes and joint-friendly programmes, scaled from first-timers in their twenties to women in their sixties.'],
      ['Women on the floor, always', 'Female trainers, a women-only floor, and 500+ members who mostly live within a few kilometres of the branch.'],
      ['The busiest branch, for a reason', '4.7 from 307 reviews, and one of the highest volumes of PCOS and thyroid programmes in the club.']
    ],
    local: [
      'If you are looking for a women\'s gym near Malakpet, Dilsukhnagar or LB Nagar, the branch is a short drive from all three. We are opposite Metro Pillar 1456 — the same building as Zudio — so the commute is one stop on the metro, or a straight run down the main road from Koti and Chaderghat.',
      'Members also travel from Santoshnagar, Moosarambagh, Amberpet and Saidabad. If you are coming by metro, get off at Malakpet and walk; if you are driving, call ahead and the team will point you to the entrance and the lift.'
    ],
    programmes: [
      { title: 'Strength & conditioning', desc: 'Free weights, racks and machines with a female trainer checking form, not just counting reps.', tags: ['Free weights', 'Form coaching'] },
      { title: 'PCOS & thyroid programmes', desc: 'Strength-first plans built around insulin resistance, fatigue and hormonal weight gain.', tags: ['PCOS', 'Thyroid'] },
      { title: 'Sauna, steam & recovery', desc: 'Finish with heat, then a shower and a locker that is actually yours for the hour.', tags: ['Recovery', 'Lockers'] },
      { title: 'Cardio & group classes', desc: 'Treadmills, cross trainers and cycles, plus yoga, Zumba and aerobics through the week.', tags: ['Heart health', 'Group energy'] }
    ],
    quotes: [
      { text: 'The equipment is clean and well-maintained, the staff is incredibly friendly and helpful … the atmosphere is motivating without being intimidating. I highly recommend it.', who: 'Hoor Banu', rating: 5 },
      { text: 'The environment is safe, clean, and truly motivating for women of all fitness levels. A special shoutout to Trainer Raziya, who is understanding, approachable, and truly one of the best trainers.', who: 'Sudeeksha Thota', rating: 5 },
      { text: 'Hygienic, professional trainers, very comfortable environment to workout.', who: 'Google member review', rating: 5 },
      { text: 'Excellent gym ambience and peaceful place to do your workouts.', who: 'Google member review', rating: 5 }
    ],
    faq: [
      ['What are the Malakpet branch timings?', 'Monday to Saturday, 6:00 am to 9:00 pm. The branch is closed on Sundays.'],
      ['Is there a free trial?', 'Yes — a free trial session with a body assessment. Call the branch or WhatsApp 98493 40257 to book a slot, Monday to Saturday.'],
      ['How do I reach the branch?', 'We are on the first floor of the Zudio building, opposite Metro Pillar No. 1456 in Anand Nagar Colony. Malakpet metro station is a short walk away.'],
      ['Do you have women trainers?', 'Yes. Our floor trainers are women, and they lead the strength, PCOS and thyroid programmes.'],
      ['Which areas do you serve?', 'Members travel to us from Malakpet, Dilsukhnagar, Santoshnagar, LB Nagar, Koti, Chaderghat, Moosarambagh, Amberpet and Saidabad.'],
      ['Do you train women of all ages?', 'Yes. Members range from women in their twenties to women in their sixties. Every programme is scaled to age, experience and medical history, and older members train with a trainer nearby on machines chosen for joints and balance.'],
      ['Is the training clinically informed?', 'Yes — PCOS, thyroid, diabetes, hypertension, menopause, bone health and post-partum programmes are built around the guidance you bring from your doctor or physiotherapist. We are trainers, not doctors, and we do not diagnose or treat conditions.'],
      ["Is there a women's gym near Malakpet metro station?", 'Yes. Our Malakpet branch is a minute from Malakpet metro, opposite Pillar 1456 in the Zudio building. It is the easiest of our three branches to reach by metro.'],
      ['Do you offer PCOS and thyroid programmes in Malakpet?', "Yes. Malakpet trainers run a high proportion of PCOS and thyroid programmes, built around your doctor's guidance with strength-first plans and sensible cardio."],
      ['Can a complete beginner join the Malakpet branch?', 'Yes. Most members start with no gym experience. Your free trial includes a body assessment, and a female trainer stays with you on the floor while you learn the machines.']
    ]
  },
  {
    slug: 'attapur',
    short: 'Attapur',
    initials: 'A',
    img: { hero: 'assets/img/src/w-group.jpg', story: 'assets/img/src/w-trainer.jpg', work: ['w-lift', 'w-class2', 'w-group', 'w-trainer2'], gallery: ['w-class2', 'w-group', 'w-trainer2'] },
    title: "Women's Gym in Attapur, Hyderabad | Platinum Fitness Club",
    meta: 'Women-only gym in Attapur, Hyderabad. 4.9 from 666 Google reviews, 500+ members. EMS, Pilates, clinical training, free trial.',
    rating: '4.9',
    reviews: '666',
    members: '500+',
    phoneDisplay: '098493 40257',
    phoneRaw: '+919849340257',
    wa: WA,
    open: '06:00',
    close: '21:00',
    closeLabel: '9:00 pm',
    address: 'Plot No. 396, 1st Floor, Shree Bhagya Laxmi Plaza, opp. Pillar No. 151, Attapur, Hyderabad, Telangana 500048',
    addressShort: 'Plot No. 396, 1st Floor, Shree Bhagya Laxmi Plaza, opp. Pillar No. 151, Attapur, Hyderabad 500048',
    locality: 'Attapur',
    region: 'Hyderabad',
    postal: '500048',
    geo: { lat: '17.36145', lng: '78.42820' },
    plus: '9C6H+H7',
    landmark: 'Opposite Pillar No. 151, first floor of Shree Bhagya Laxmi Plaza — above the shops, look for the Platinum board.',
    metro: 'A short auto ride from Mehdipatnam and Tolichowki.',
    nearby: ['Mehdipatnam', 'Tolichowki', 'Rajendranagar', 'Langar Houz', 'Gudimalkapur', 'Hyderguda', 'Bandlaguda', 'Aramghar'],
    intro: 'Attapur is our highest-rated branch — 4.9 from 666 reviews — on the first floor of Shree Bhagya Laxmi Plaza, opposite Pillar 151.',
    story: [
      'Attapur is the club at its most complete: a large strength floor, a cardio zone, space for group classes and recovery rooms for after. Members come from Mehdipatnam, Tolichowki and Rajendranagar, and the evening floor has the energy of a club that has been at it for years.',
      'If you are coming from the Financial District side, this is the straightest drive of the three. Come in the morning for a quieter floor, or after work when the music is up and the classes are full.'
    ],
    amenities: ['Female trainers', 'Pilates studio', 'EMS training', 'Sauna & steam', 'Group classes', 'Cardio zone', 'Lockers & showers', 'Nutrition guidance'],
    reasons: [
      ['The club\'s most complete floor', 'Strength, cardio, group-class space and recovery rooms on one floor — the branch most members picture when they think of Platinum.'],
      ['4.9 from 666 reviews', 'Our highest-rated branch, and the one with the longest waiting list for evening classes.'],
      ['Clinically informed, at every age', 'PCOS, thyroid, diabetes, menopause and joint-friendly programmes, with trainers who scale load to age and history.'],
      ['A physiotherapy clinic in the same building', 'Attapur shares its address with a physiotherapy clinic, which makes it the easiest branch for members managing an injury alongside training.']
    ],
    local: [
      'For women in Mehdipatnam, Tolichowki and Rajendranagar, Attapur is the straightest drive of our three branches: first floor of Shree Bhagya Laxmi Plaza, opposite Pillar No. 151. Members come from Langar Houz, Gudimalkapur, Hyderguda, Bandlaguda and Aramghar, and the evening floor fills up early.',
      'If you are searching for a women\'s gym near Attapur, call before you come and we will tell you exactly where to turn off the main road, where to park, and which lift takes you to the first floor.'
    ],
    programmes: [
      { title: 'Strength & conditioning', desc: 'A large free-weight floor with racks, cables and machines — and trainers who know the difference between sore and injured.', tags: ['Free weights', 'Machines'] },
      { title: 'Pilates & core', desc: 'Controlled, low-impact work for posture, deep core strength and recovery from desk-bound days.', tags: ['Posture', 'Low impact'] },
      { title: 'Zumba, yoga & aerobics', desc: 'The branch\'s group classes are the reason many members keep coming back through the week.', tags: ['Group energy'] },
      { title: 'Sauna, steam & recovery', desc: 'Finish with heat, then a shower and a locker that is actually yours for the hour.', tags: ['Recovery', 'Lockers'] }
    ],
    quotes: [
      { text: 'Newly joined at Platinum Women Exclusive and I am absolutely loving it! Best ladies gym with such a positive, safe and comfortable environment. The gym is very clean and well-maintained with great equipment.', who: 'Arefa Mohammadi', rating: 5 },
      { text: 'I had a really good experience at Platinum Gym! Raziya Parveen Ma’am is an amazing personal trainer — very supportive, motivating, patient, and dedicated.', who: 'Sumaiya Firdous', rating: 5 },
      { text: 'I am 62 years old, and I joined this gym one month ago. I really like the environment here. It is comfortable, positive, and welcoming. As a senior, I feel comfortable and confident working out here.', who: 'Shahnaz Parveen', rating: 5 },
      { text: 'The best thing about this place is its ambience and the facilities they provide.', who: 'Google member review', rating: 5 }
    ],
    faq: [
      ['What are the Attapur branch timings?', 'Monday to Saturday, 6:00 am to 9:00 pm. The branch is closed on Sundays.'],
      ['Is there a free trial?', 'Yes — a free trial session with a body assessment. Call the branch or WhatsApp 98493 40257 to book a slot, Monday to Saturday.'],
      ['How do I reach the branch?', 'We are on the first floor of Shree Bhagya Laxmi Plaza, opposite Pillar No. 151 in Attapur. Look for the Platinum board above the shops.'],
      ['Do you have Pilates and sauna?', 'Yes. Pilates and core work are part of the class schedule, and sauna and steam are available as recovery facilities. Confirm current class timings with the branch.'],
      ['Which areas do you serve?', 'Members travel to us from Attapur, Mehdipatnam, Tolichowki, Rajendranagar, Langar Houz, Gudimalkapur, Hyderguda and Bandlaguda.'],
      ['Do you train women of all ages?', 'Yes. Members range from women in their twenties to women in their sixties. Programming is scaled to age, experience and medical history — older members train with a trainer nearby, on machines chosen for joints and balance.'],
      ['Is the training clinically informed?', 'Yes — PCOS, thyroid, diabetes, hypertension, menopause, bone health and post-partum programmes are built around the guidance you bring from your doctor or physiotherapist. We are trainers, not doctors, and we do not diagnose or treat conditions.'],
      ['Where can I do EMS training near Attapur?', 'EMS is available at our Attapur branch only. It is a 20-minute low-impact session, useful if you are short on time or need a gentler start. Malakpet and Saidabad do not offer EMS.'],
      ['Are there group classes at the Attapur branch?', 'Yes. Attapur has space for group classes including yoga, Zumba and aerobics. Check the weekly timetable with the branch when you book your trial.'],
      ['Is Attapur convenient from Mehdipatnam and Tolichowki?', 'Yes. Members regularly travel from Mehdipatnam, Tolichowki, Rajendranagar and Langar Houz. The branch is opposite Pillar 151 on the first floor of Shree Bhagya Laxmi Plaza.']
    ]
  },
  {
    slug: 'saidabad',
    short: 'Saidabad',
    initials: 'S',
    img: { hero: 'assets/img/src/w-cardio.jpg', story: 'assets/img/src/w-bike.jpg', work: ['w-weights', 'w-cardio', 'w-latpull', 'w-bike'], gallery: ['w-cardio', 'w-bike', 'w-incl'] },
    title: "Women's Gym in Saidabad, Hyderabad | Neo Platinum Fitness",
    meta: 'Women-only gym in Saidabad, Hyderabad. 5.0 from 40 Google reviews, 500+ members. Gym-only floor, female trainers, free trial.',
    rating: '5.0',
    reviews: '40',
    members: '500+',
    phoneDisplay: '092810 22891',
    phoneRaw: '+919281022891',
    wa: WA,
    open: '06:15',
    close: '20:30',
    closeLabel: '8:30 pm',
    address: '1st Floor, above Ratnadeep Supermarket, D. No. 16-2-835/C/1, Zahoor Bagh, Shankeshwar Bazar, Saidabad, Hyderabad, Telangana 500059',
    addressShort: '1st Floor, above Ratnadeep Supermarket, Zahoor Bagh, Shankeshwar Bazar, Saidabad, Hyderabad 500059',
    locality: 'Saidabad',
    region: 'Hyderabad',
    postal: '500059',
    geo: { lat: '17.35850', lng: '78.51900' },
    plus: '9G59+CJ',
    landmark: 'Above Ratnadeep Supermarket on the first floor, at Zahoor Bagh — the entrance is from the Shankeshwar Bazar side.',
    metro: 'A short ride from Dilsukhnagar and Malakpet.',
    nearby: ['Saidabad', 'Saroornagar', 'Dilsukhnagar', 'Madannapet', 'Champapet', 'Kothapet', 'Malakpet', 'Asmangadh'],
    intro: 'Our newest branch, above Ratnadeep Supermarket in Saidabad — 5.0 from 40 reviews, with new equipment and a calmer floor. Saidabad is a gym-only floor: no group classes, just equipment, space and trainers.',
    story: [
      'Saidabad opened most recently, which means the equipment is new, the floor is quiet, and the trainers have time for women who are just starting. It is smaller and calmer than Attapur — many members describe it as the easiest place to begin.',
      'Being above Ratnadeep means errands and a workout fit into one trip. Come in the morning for a nearly empty floor, or in the early evening for a one-to-one session. There are no group classes on this floor — the equipment is yours when you need it.'
    ],
    amenities: ['Female trainers', 'New equipment', 'Strength & cardio', 'Personal training', '1:1 mobility work', 'Lockers & showers', 'PCOS & thyroid care'],
    reasons: [
      ['New equipment, quieter floor', 'Our newest branch means newer machines, a calmer floor and more of a trainer\'s time — particularly in the morning.'],
      ['The easiest place to begin', 'Many members start here. Personal training is available for the first few weeks if you would like someone beside you.'],
      ['Clinically informed, at every age', 'PCOS, thyroid, post-partum and joint-friendly programmes, scaled for women from their twenties to their sixties.'],
      ['Above Ratnadeep', 'Errands and a workout in one trip — the branch is on the first floor, with the entrance from the Shankeshwar Bazar side.']
    ],
    local: [
      'For women in Saidabad, Saroornagar and Champapet, this is the closest Platinum branch. We are above Ratnadeep Supermarket at Zahoor Bagh, Shankeshwar Bazar, with members travelling in from Madannapet, Kothapet, Dilsukhnagar and Malakpet.',
      'If you are looking for a women\'s gym near Saidabad, call the branch and we will walk you through the entrance, the lift and the timings — the floor is quietest mid-morning and early afternoon.'
    ],
    programmes: [
      { title: 'Personal training', desc: 'One-to-one coaching for your first three months — the fastest way to learn the machines and build a habit.', tags: ['1:1', 'Beginners'] },
      { title: 'Strength for beginners', desc: 'A gentle, progressive introduction to weights, with a trainer beside you for the first sessions.', tags: ['Beginners', 'Form coaching'] },
      { title: 'Mobility & stretching', desc: 'One-to-one mobility and stretching work for posture, joints and the kind of calm a busy week takes away.', tags: ['1:1', 'Mobility'] },
      { title: 'Cardio & conditioning', desc: 'Treadmills, cross trainers and cycles for heart health and stamina, with a trainer on hand to set the pace.', tags: ['Cardio', 'All ages'] }
    ],
    offer: {
      tag: 'Saidabad · limited seats',
      timerLabel: 'Saidabad offer resets at midnight',
      plans: [
        { name: '6 + 1 months', price: '₹10,000/-', total: '7 months · personal training focused', detail: 'Saidabad personal training plan for six months plus one month free. Trainer-led strength, cardio and mobility at the Saidabad branch. Limited seats.' },
        { name: '3 + 1 months', price: '₹7,500/-', total: '4 months · personal training focused', detail: 'Saidabad personal training plan for three months plus one month free. Trainer-led strength, cardio and mobility at the Saidabad branch. Limited seats.' }
      ]
    },
    quotes: [
      { text: 'Excellent gym with top-notch equipment and very flexible timings! The machines are all well-maintained and modern, perfect for both beginners and pros. Trainers are supportive and the atmosphere is very motivating.', who: 'Hena marryam', rating: 5 },
      { text: 'Feeling so delighted and healthy after joining here — from equipment to ambience everything is modern, the trainers and staff are also so knowledgeable and approachable. I definitely recommend to everyone.', who: 'porika shilpa', rating: 5 },
      { text: 'Really enjoying my experience here so far! The gym has a very comfortable and welcoming atmosphere with a clean, spacious and well-maintained environment. Even though I travel around 20 minutes to get here, I genuinely feel it’s worth the journey.', who: 'Hari Priya', rating: 5 },
      { text: 'A newly opened place with a very positive and comfortable atmosphere.', who: 'Google member review', rating: 5 }
    ],
    faq: [
      ['What are the Saidabad branch timings?', 'Monday to Saturday, 6:15 am to 8:30 pm. The branch is closed on Sundays.'],
      ['Is there a free trial?', 'Yes — a free trial session with a body assessment. Call the branch or WhatsApp 98493 40257 to book a slot, Monday to Saturday.'],
      ['How do I reach the branch?', 'We are on the first floor above Ratnadeep Supermarket at Zahoor Bagh, Shankeshwar Bazar, Saidabad. The entrance is from the Shankeshwar Bazar side.'],
      ['Is this a good branch for beginners?', 'Yes. Saidabad is our newest and calmest floor, and personal training is available if you would like a trainer beside you for the first few weeks.'],
      ['Do you run group classes at Saidabad?', 'No. Saidabad is a gym-only branch with no group classes on the floor. What you get is a quiet, well-equipped gym with female trainers, strength and cardio machines, personal training and one-to-one mobility work. If you want yoga, Pilates, Zumba or aerobics classes, our Malakpet and Attapur branches run those through the week.'],
      ['Which areas do you serve?', 'Members travel to us from Saidabad, Saroornagar, Dilsukhnagar, Madannapet, Champapet, Kothapet, Malakpet and Asmangadh.'],
      ['Do you train women of all ages?', 'Yes. Members range from women in their twenties to women in their sixties, and the branch is a particularly easy place for beginners. Every programme is scaled to age, experience and medical history.'],
      ['Is the training clinically informed?', 'Yes — PCOS, thyroid, post-partum, menopause and joint-friendly programmes are built around the guidance you bring from your doctor or physiotherapist. We are trainers, not doctors, and we do not diagnose or treat conditions.'],
      ['Is Saidabad a women-only gym?', 'Yes. The Saidabad floor is women-only, with female trainers and a private, comfortable setting above Ratnadeep Supermarket in Zahoor Bagh.'],
      ['What equipment is on the Saidabad floor?', 'You will find strength machines, free weights, cardio equipment and space for mobility and one-to-one mobility work. Personal training is available if you want a trainer beside you.'],
      ['Is EMS training available at Saidabad?', 'No. EMS training is offered at our Attapur branch only. Saidabad is a gym-only floor focused on strength, cardio and personal training.']
    ]
  }
];

const enquiryModal = () => `
<div class="enquiry" id="enquiry" aria-hidden="true">
  <div class="enquiry__backdrop" data-enquiry-close></div>
  <div class="enquiry__panel" role="dialog" aria-modal="true" aria-labelledby="enquiry-title" aria-describedby="enquiry-desc">
    <button class="enquiry__close" type="button" data-enquiry-close aria-label="Close enquiry form">&times;</button>
    <div class="enquiry__head">
      <img class="enquiry__logo" src="assets/img/src/logo-web.png" alt="Platinum Fitness Club Women Exclusive" width="180" height="46">
      <p class="eyebrow">Women-only &middot; Hyderabad</p>
      <h2 class="display-m" id="enquiry-title">Start with a <em class="serif-italic">conversation.</em></h2>
      <p id="enquiry-desc">Tell us what you're looking for. Your answers open in WhatsApp, ready to send to ${WA_DISPLAY}.</p>
    </div>
    <form class="enquiry__form" id="enquiry-form">
      <label>
        <span>Your name</span>
        <input type="text" name="name" autocomplete="name" placeholder="Your name" required>
      </label>
      <label>
        <span>Branch</span>
        <select name="branch" required>
          <option value="malakpet">Malakpet</option>
          <option value="attapur">Attapur</option>
          <option value="saidabad">Saidabad</option>
        </select>
      </label>
      <label>
        <span>I'm interested in</span>
        <select name="interest">
          <option>Free trial & body assessment</option>
          <option>Membership / 3 months + 1 free</option>
          <option>Strength & conditioning</option>
          <option>PCOS, thyroid or hormonal training</option>
          <option>Pilates, yoga or classes at Malakpet / Attapur</option>
          <option>Personal training</option>
          <option>EMS training (Attapur only)</option>
        </select>
      </label>
      <label>
        <span>Anything else?</span>
        <textarea name="message" rows="3" placeholder="Your goals, age group, health considerations&hellip;"></textarea>
      </label>
      <button class="btn btn--teal enquiry__submit" type="submit">
        Continue to WhatsApp
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>
      </button>
      <a class="enquiry__fallback" id="enquiry-fallback" href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp only &middot; ${WA_DISPLAY} &rarr;</a>
    </form>
  </div>
</div>`;

const openingScene = () => `
<div class="opening" id="opening" aria-hidden="true">
  <div class="opening__side opening__side--dark">
    <img class="opening__logo" src="assets/img/src/logo-web.png" alt="" width="420" height="190">
    <span class="opening__label">Platinum Fitness Club</span>
  </div>
  <div class="opening__side opening__side--light">
    <img class="opening__logo" src="assets/img/src/logo-plain.png" alt="" width="420" height="190">
    <span class="opening__label">Women Exclusive</span>
  </div>
</div>`;

const headerNumbers = () => `
<div class="header__numbers" aria-label="Branch phone numbers">
  <div class="header__num"><span>${ico.phone}</span><span>Malakpet</span><a href="tel:+919281022896">092810 22896</a></div>
  <div class="header__num"><span>${ico.phone}</span><span>Attapur</span><a href="tel:+919849340257">098493 40257</a></div>
  <div class="header__num"><span>${ico.phone}</span><span>Saidabad</span><a href="tel:+919281022891">092810 22891</a></div>
  <div class="header__num header__num--wa"><span>${ico.phone}</span><span>WhatsApp</span><a href="https://wa.me/${WA}" target="_blank" rel="noopener">98493 40257</a></div>
</div>`;

const header = (b) => `
<header class="header" role="banner">
  ${headerNumbers()}
  <div class="header__row">
    <a class="header__brand" href="${b.slug === 'malakpet' ? '' : '../'}index.html" aria-label="Platinum Fitness Club — Women Exclusive">
      <img src="assets/img/src/logo-web.png" alt="" width="180" height="46">
    </a>
    <nav class="header__nav" aria-label="Main navigation">
      <a href="${b.slug === 'malakpet' ? '' : '../'}index.html">Home</a>
      <a href="${b.slug === 'malakpet' ? '' : '../'}malakpet.html">Malakpet</a>
      <a href="${b.slug === 'attapur' ? '' : '../'}attapur.html">Attapur</a>
      <a href="${b.slug === 'saidabad' ? '' : '../'}saidabad.html">Saidabad</a>
      <a href="${b.slug === 'malakpet' ? '' : '../'}#enquiry" class="header__cta">Enquire</a>
    </nav>
  </div>
</header>`;

const footer = (b) => `
<footer class="footer" role="contentinfo">
  <div class="footer__grid">
    <div>
      <img src="assets/img/src/logo-web.png" alt="" width="180" height="46">
      <p class="footer__tag">Women-only fitness. Clinically informed training. Hyderabad.</p>
    </div>
    <nav class="footer__nav" aria-label="Footer navigation">
      <div class="footer__h">Our Branches</div>
      <ul class="footer__list">
        <li><a href="${b.slug === 'malakpet' ? '' : '../'}malakpet.html">Malakpet</a></li>
        <li><a href="${b.slug === 'attapur' ? '' : '../'}attapur.html">Attapur</a></li>
        <li><a href="${b.slug === 'saidabad' ? '' : '../'}saidabad.html">Saidabad</a></li>
      </ul>
    </nav>
    <div>
      <div class="footer__h">Contact</div>
      <div class="footer__list">
        <a href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp &middot; ${WA_DISPLAY}</a>
        <a href="tel:+919281022896">Malakpet &middot; 092810 22896</a>
        <a href="tel:+919849340257">Attapur &middot; 098493 40257</a>
        <a href="tel:+919281022891">Saidabad &middot; 092810 22891</a>
      </div>
    </div>
    <div>
      ${socialLinks}
    </div>
  </div>
  <div class="footer__bottom">
    <p>&copy; ${new Date().getFullYear()} Platinum Fitness Club — Women Exclusive. All rights reserved.</p>
  </div>
</footer>`;

const writePage = (b) => {
  const url = `${BASE}/${b.slug}.html`;
  const isMalakpet = b.slug === 'malakpet';
  const isSaidabad = b.slug === 'saidabad';
  const baseHref = '';

  let offerHtml = '';
  if (isSaidabad && b.offer) {
    offerHtml = `
  <section class="offer" aria-labelledby="offer-title">
    <div class="container">
      <div class="offer__head">
        <span class="offer__tag">${b.offer.tag}</span>
        <h2 class="offer__title" id="offer-title">Limited seats &middot; Personal training focused</h2>
        <div class="offer__timer" aria-live="polite" aria-label="${b.offer.timerLabel}">
          <div class="offer__timer-row">
            <span class="offer__timer-val" id="offer-days">00</span>
            <span class="offer__timer-label">Days</span>
            <span class="offer__timer-val" id="offer-hours">00</span>
            <span class="offer__timer-label">Hours</span>
            <span class="offer__timer-val" id="offer-mins">00</span>
            <span class="offer__timer-label">Mins</span>
            <span class="offer__timer-val" id="offer-secs">00</span>
            <span class="offer__timer-label">Secs</span>
          </div>
          <p class="offer__reset">${b.offer.timerLabel}</p>
        </div>
      </div>
      <div class="offer__plans">
        ${b.offer.plans.map(p => `
        <article class="offer__card">
          <div class="offer__card-head">
            <h3 class="offer__card-name">${p.name}</h3>
            <div class="offer__card-price">${p.price}</div>
          </div>
          <p class="offer__card-total">${p.total}</p>
          <p class="offer__card-detail">${p.detail}</p>
          <button class="btn btn--teal offer__btn" type="button" data-branch="${b.slug}" data-plan="${p.name}">Book via WhatsApp</button>
        </article>
        `).join('')}
      </div>
    </div>
  </section>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${b.title}</title>
  <meta name="description" content="${b.meta}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${b.title}">
  <meta property="og:description" content="${b.meta}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${BASE}${b.img.hero.replace('assets/', '/assets/')}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${baseHref}assets/css/style.css?v=3">
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: b.short === 'Saidabad' ? 'Neo Platinum Fitness — Women Exclusive' : 'Platinum Fitness Club — Women Exclusive',
    alternateName: 'Platinum Fitness Club Women Exclusive',
    description: b.meta,
    url: url,
    telephone: b.phoneRaw,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.addressShort.split(',')[0],
      addressLocality: b.locality,
      addressRegion: 'Telangana',
      postalCode: b.postal,
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: b.geo.lat,
      longitude: b.geo.lng
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: b.open,
      closes: b.close
    }],
    sameAs: [SOCIAL.facebook, SOCIAL.instagram],
    image: `${BASE}${b.img.hero.replace('assets/', '/assets/')}`,
    priceRange: '₹₹',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: b.rating,
      reviewCount: parseInt(b.reviews, 10)
    }
  }, null, 2)}</script>
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Platinum Fitness Club — Women Exclusive',
    url: BASE,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE}/?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  }, null, 2)}</script>
</head>
<body data-page="${b.slug}">
  ${openingScene()}
  ${header(b)}
  <main id="main">
    <section class="hero" aria-labelledby="hero-title" style="background-image: url('${b.img.hero}');">
      <div class="hero__overlay"></div>
      <div class="container hero__inner">
        <p class="eyebrow">${b.short} &middot; Hyderabad</p>
        <h1 class="display-l" id="hero-title">Stronger, <em class="serif-italic">every day.</em></h1>
        <div class="hero__badges">
          <span class="badge">${stars(5)} ${b.rating} Google (${b.reviews} reviews)</span>
          <span class="badge">${b.members} active members</span>
          ${isSaidabad ? '<span class="badge badge--saida">Gym-only · No group classes</span>' : ''}
        </div>
        <div class="hero__actions">
          <a href="#enquiry" class="btn btn--teal" data-enquiry-open>
            Book free trial & assessment
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>
          </a>
          <a href="https://wa.me/${WA}" class="btn btn--outline" target="_blank" rel="noopener">
            WhatsApp ${WA_DISPLAY}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6"/></svg>
          </a>
        </div>
      </div>
    </section>
${offerHtml}
    <section class="intro" aria-labelledby="intro-title">
      <div class="container">
        <h2 class="display-m" id="intro-title">Welcome to ${b.short}</h2>
        <div class="intro__grid">
          <div class="intro__copy">
            <p>${b.intro}</p>
            ${b.story.map(s => `<p>${s}</p>`).join('')}
          </div>
          <figure class="intro__img">
            <img src="${b.img.story}" alt="${b.short} branch interior" width="640" height="480" loading="lazy">
          </figure>
        </div>
      </div>
    </section>
    <section class="reasons" aria-labelledby="reasons-title">
      <div class="container">
        <h2 class="display-m" id="reasons-title">Why women choose ${b.short}</h2>
        <div class="reasons__grid">
          ${b.reasons.map(([title, desc]) => `
          <article class="reason">
            <h3 class="reason__title">${title}</h3>
            <p class="reason__desc">${desc}</p>
          </article>
          `).join('')}
        </div>
      </div>
    </section>
    <section class="amenities" aria-labelledby="amenities-title">
      <div class="container">
        <h2 class="display-m" id="amenities-title">What you'll find</h2>
        <ul class="amenities__list">
          ${b.amenities.map(a => `<li><span>${ico.check}</span>${a}</li>`).join('')}
        </ul>
      </div>
    </section>
    <section class="programmes" aria-labelledby="programmes-title">
      <div class="container">
        <h2 class="display-m" id="programmes-title">Training programmes</h2>
        <div class="programmes__grid">
          ${b.programmes.map(p => `
          <article class="programme">
            <h3 class="programme__title">${p.title}</h3>
            <p class="programme__desc">${p.desc}</p>
            <ul class="programme__tags">
              ${p.tags.map(t => `<li>${t}</li>`).join('')}
            </ul>
          </article>
          `).join('')}
        </div>
      </div>
    </section>
    <section class="reviews" aria-labelledby="reviews-title">
      <div class="container">
        <h2 class="display-m" id="reviews-title">What members say about ${b.short}</h2>
        <div class="reviews__grid">
          ${b.quotes.map(q => `
          <article class="review">
            <div class="review__stars">${stars(q.rating)}</div>
            <blockquote class="review__text">"${q.text}"</blockquote>
            <footer class="review__footer">
              <cite class="review__who">&mdash; ${q.who}</cite>
            </footer>
          </article>
          `).join('')}
        </div>
      </div>
    </section>
    <section class="local" aria-labelledby="local-title">
      <div class="container">
        <h2 class="display-m" id="local-title">${b.short} &mdash; local guide</h2>
        <div class="local__grid">
          <div class="local__copy">
            ${b.local.map(l => `<p>${l}</p>`).join('')}
          </div>
          <aside class="local__meta">
            <dl class="local__dl">
              <dt>Address</dt>
              <dd>${b.addressShort}</dd>
              <dt>Landmark</dt>
              <dd>${b.landmark}</dd>
              <dt>Metro / travel</dt>
              <dd>${b.metro}</dd>
              <dt>Hours</dt>
              <dd>Mon&ndash;Sat ${fmt12(b.open)} &ndash; ${b.closeLabel}</dd>
              <dt>Closed</dt>
              <dd>Sunday</dd>
              <dt>Plus code</dt>
              <dd>${b.plus}</dd>
            </dl>
            <div class="local__nearby">
              <strong>Nearby areas we serve:</strong>
              ${b.nearby.map(n => `<span>${n}</span>`).join('')}
            </div>
          </aside>
        </div>
      </div>
    </section>
    <section class="faq" aria-labelledby="faq-title">
      <div class="container">
        <h2 class="display-m" id="faq-title">Common questions</h2>
        <dl class="faq__list">
          ${b.faq.map(([q, a]) => `
          <dt>${q}</dt>
          <dd>${a}</dd>
          `).join('')}
        </dl>
      </div>
    </section>
    <section class="cta" aria-labelledby="cta-title">
      <div class="container">
        <h2 class="display-m" id="cta-title">Ready to start?</h2>
        <p class="cta__copy">Your first session is free and includes a body assessment. No pressure &mdash; just come see how it feels.</p>
        <div class="cta__actions">
          <a href="#enquiry" class="btn btn--teal" data-enquiry-open>Book free trial & assessment</a>
          <a href="https://wa.me/${WA}" class="btn btn--outline" target="_blank" rel="noopener">WhatsApp ${WA_DISPLAY}</a>
        </div>
        <p class="cta__disclaimer">We are trainers, not doctors. Our programmes are clinically informed and built around the guidance you bring from your doctor or physiotherapist. We do not diagnose or treat medical conditions.</p>
      </div>
    </section>
  </main>
  ${footer(b)}
  ${enquiryModal()}
  <script src="${baseHref}assets/js/main.js?v=2"></script>
</body>
</html>`;
};

// ---------- write output ----------
for (const b of branches) {
  writeFileSync(`./${b.slug}.html`, writePage(b));
}

const pages = branches.map(b => ({
  url: `${BASE}/${b.slug}.html`,
  lastmod: new Date().toISOString().split('T')[0],
  changefreq: 'weekly',
  priority: b.slug === 'malakpet' ? '0.9' : '0.8'
}));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${p.url}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

writeFileSync('./sitemap.xml', sitemap);

const robots = `User-agent: *
Allow: /

Sitemap: ${BASE}/sitemap.xml`;

writeFileSync('./robots.txt', robots);

console.log(`Built ${branches.length} branch pages, sitemap.xml and robots.txt`);