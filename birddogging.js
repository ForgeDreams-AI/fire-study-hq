/* ============================================================
   BIRD DOGGING — portable to command, giving reports.
   Tap-through radio-report practice from the On Scene Report
   deck's scene photos (slides noted per scene). The deck has
   no model answers, so model traffic is authored from what is
   visible in each photo only. NO GRADING: just options — he
   picks, the debrief shows the model traffic beside his log.
   Hose: PFD lines are 1¾-inch and 2-inch; an extended lay goes
   to a 1¾-inch line. No rule for choosing between them is stated.
   Beats are built in app.js: kind of fire → truck position on
   the lot map → hose → primary all clear → fire control →
   extension check → loss stopped.
   ============================================================ */
'use strict';

var BIRD_DOGGING = [
  {
    id: 'parking-garage-car', slide: 26,
    title: 'Parking Garage — Car Fire',
    sub: 'Deck slide 26 · Dispatched as car fire (1 Engine)',
    dispatch: 'Dispatched as car fire (1 Engine). (Deck caption, slide 26.) You are portable to Command.',
    arrival: 'Inside a parking garage: one car burning in the center background between the columns, smoke banking down from the ceiling. Other cars are parked nearby. No people are visible.',
    image: 'assets/birddogging/slide26-parking-garage-car.jpg',
    imageAlt: 'Parking garage interior, one car burning between columns, smoke banking down, other cars parked nearby.',
    mapLabel: 'PARKING GARAGE', area: 'the garage level around the fire car',
    extension: ['Checking the cars parked beside the fire car', 'Checking the attic/cockloft', 'Checking the floor above the garage', 'Checking the roof deck'],
    modelTraffic: [
      'Command, Engine 13 portable: working fire — one car involved inside the parking garage, smoke banking down.',
      'Command, Engine 13: bring the truck to the front of the garage, A side — do not drive into the smoke.',
      'Command, Engine 13: we are taking a 1¾-inch line in to the car.',
      'Command, Engine 13: primary all clear on this level around the fire car.',
      'Command, Engine 13: fire control — car knocked down.',
      'Command, Engine 13: checking the cars parked beside it for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'house-window', slide: 31,
    title: 'House — Front Window Fire',
    sub: 'Deck slide 31 · 1-story house, smoke and flame at a front window',
    dispatch: 'Engine 13 dispatched: reported house fire. You are portable to Command.',
    arrival: 'A 1-story house with a pitched roof. Heavy dark smoke and flame are coming from a front window left of the front door. The rest of the house is not yet showing fire. Nobody is visible outside.',
    image: 'assets/birddogging/slide31-house-window.jpg',
    imageAlt: '1-story house, heavy dark smoke and flame from a front window left of the front door.',
    mapLabel: 'HOUSE', area: 'the house',
    extension: ['Checking the attic over the fire room', 'Checking the walls around the fire room', 'Checking the garage', 'Checking the neighbor\u2019s house'],
    modelTraffic: [
      'Command, Engine 13 portable: working fire — front room of a 1-story house, flame out the front window.',
      'Command, Engine 13: position the truck on the street in front, A side.',
      'Command, Engine 13: we are taking a 1¾-inch line through the front door.',
      'Command, Engine 13: primary all clear in the house.',
      'Command, Engine 13: fire control — main body knocked down.',
      'Command, Engine 13: checking the attic over the fire room for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'two-story-house', slide: 35,
    title: '2-Story House — Right Side Fire',
    sub: 'Deck slide 35 · Fire at the right-side upper and lower windows',
    dispatch: 'Engine 13 dispatched: reported house fire. You are portable to Command.',
    arrival: 'A large 2-story stucco house with tile roof and garages on the left. Fire is showing at the lower right window with heavy black smoke rolling up past the upper windows on the right side. Nobody is visible outside.',
    image: 'assets/birddogging/slide35-two-story-house.jpg',
    imageAlt: 'Large 2-story stucco house, fire at the lower right window, heavy black smoke up past the upper right windows.',
    mapLabel: '2-STORY HOUSE', area: 'the house, both floors',
    extension: ['Checking the floor above the fire room', 'Checking the attic over the right side', 'Checking the garages', 'Checking the walls on the left side'],
    modelTraffic: [
      'Command, Engine 13 portable: working fire — right side of a large 2-story house, fire first floor extending up.',
      'Command, Engine 13: position the truck on the street, A side, clear of the driveway.',
      'Command, Engine 13: we are taking a 1¾-inch line in the front door to the fire room.',
      'Command, Engine 13: primary all clear, both floors.',
      'Command, Engine 13: fire control — main body knocked down.',
      'Command, Engine 13: checking the floor above and the attic on the right side for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'apartment-balcony', slide: 38,
    title: 'Apartments — Upper Balcony Smoke',
    sub: 'Deck slide 38 · 3-story apartments, heavy smoke at an upper balcony',
    dispatch: 'Engine 13 dispatched: reported apartment fire. You are portable to Command.',
    arrival: 'A 3-story stucco apartment/condo building with a tile roof. Heavy black smoke is pouring from an upper-floor balcony near the center. No flame is clearly visible from outside. Nobody is visible on the balconies.',
    image: 'assets/birddogging/slide38-apartment-balcony.jpg',
    imageAlt: '3-story apartment building with tile roof, heavy black smoke pouring from an upper-floor balcony.',
    mapLabel: 'APARTMENTS', area: 'the fire unit and the units beside it',
    extension: ['Checking the attic/cockloft over the fire unit', 'Checking the units beside and below the fire unit', 'Checking the roof deck', 'Checking the parking lot'],
    modelTraffic: [
      'Command, Engine 13 portable: smoke showing — heavy black smoke from an upper-floor balcony, third floor.',
      'Command, Engine 13: position the truck in the lot on the A side, below the fire unit.',
      'Command, Engine 13: we are taking a 1¾-inch line up the stairs to the fire unit — extended lay if we need the reach.',
      'Command, Engine 13: primary all clear in the fire unit and the units beside it.',
      'Command, Engine 13: fire control — fire knocked down in the unit.',
      'Command, Engine 13: checking the attic over the fire unit for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'apartment-building-6', slide: 40,
    title: 'Apartments — Building 6, First Floor',
    sub: 'Deck slide 40 · 2-story apartments, first-floor fire under a balcony',
    dispatch: 'Engine 13 dispatched: reported apartment fire. You are portable to Command.',
    arrival: 'A 2-story apartment building marked 6, with exterior stairs and balconies. Fire is showing in a first-floor unit under a balcony, with heavy black smoke rolling up past the second floor to the roof. Nobody is visible outside.',
    image: 'assets/birddogging/slide40-apartment-building-6.jpg',
    imageAlt: '2-story apartment building marked 6, fire in a first-floor unit under a balcony, heavy smoke to the roof.',
    mapLabel: 'APARTMENT BLDG 6', area: 'the fire unit and the unit above',
    extension: ['Checking the unit above the fire', 'Checking the attic over the building', 'Checking the units on the far end', 'Checking the roof deck'],
    modelTraffic: [
      'Command, Engine 13 portable: working fire — first-floor unit, building 6, fire extending up past the balcony.',
      'Command, Engine 13: position the truck in the lot on the A side facing building 6.',
      'Command, Engine 13: we are taking a 1¾-inch line into the fire unit.',
      'Command, Engine 13: primary all clear in the fire unit and the unit above.',
      'Command, Engine 13: fire control — main body knocked down.',
      'Command, Engine 13: checking the unit above and the attic for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'strip-mall-light-smoke', slide: 46,
    title: 'Strip Mall — Light Smoke, Center',
    sub: 'Deck slide 46 · Thrift store / sweets / coin laundry, light center smoke',
    dispatch: 'Engine 13 dispatched: reported smoke in a strip mall. You are portable to Command.',
    arrival: 'A 1-story strip mall — thrift store, a sweets shop, and a coin laundry — with cars parked in front. Only light smoke is visible near the center units. No flame is showing. People may be inside the open shops.',
    image: 'assets/birddogging/slide46-strip-mall-light-smoke.jpg',
    imageAlt: '1-story strip mall with thrift store and coin laundry, cars in front, light smoke near the center units.',
    mapLabel: 'STRIP MALL', area: 'the center units and both neighbors',
    extension: ['Checking the cockloft over the center units', 'Checking the neighboring shops on both sides', 'Checking the roof deck', 'Checking the parking lot'],
    modelTraffic: [
      'Command, Engine 13 portable: smoke showing — light smoke from the center of the strip mall, no flame visible.',
      'Command, Engine 13: position the truck in the lot on the A side, in front of the center units.',
      'Command, Engine 13: we are going in with the water can to find it, line ready at the door.',
      'Command, Engine 13: primary all clear in the center units and both neighbors.',
      'Command, Engine 13: fire control — small fire found and knocked down.',
      'Command, Engine 13: checking the cockloft and both neighboring shops for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'coin-laundry', slide: 66,
    title: 'Coin Laundry — Front Smoke',
    sub: 'Deck slide 66 · Coin laundry, heavy smoke at the front-center',
    dispatch: 'Engine 13 dispatched: reported fire in a coin laundry. You are portable to Command.',
    arrival: 'A 1-story coin laundry with a glass storefront and cars parked right in front. Heavy black smoke is pushing out of the front-center of the store. No flame is clearly visible through the glass. Nobody is visible outside.',
    image: 'assets/birddogging/slide66-coin-laundry.jpg',
    imageAlt: '1-story coin laundry with glass storefront, heavy black smoke pushing out of the front-center, cars parked in front.',
    mapLabel: 'COIN LAUNDRY', area: 'the laundry',
    extension: ['Checking the cockloft over the store', 'Checking the neighboring units', 'Checking behind the machines along the walls', 'Checking the roof deck'],
    modelTraffic: [
      'Command, Engine 13 portable: smoke showing — heavy black smoke from the front of the coin laundry.',
      'Command, Engine 13: position the truck in the lot on the A side, clear of the cars at the door.',
      'Command, Engine 13: we are taking a 1¾-inch line in the front door.',
      'Command, Engine 13: primary all clear in the laundry.',
      'Command, Engine 13: fire control — fire knocked down inside.',
      'Command, Engine 13: checking the cockloft and the neighboring units for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'brick-house-smoke', slide: 32,
    title: 'Brick House — Smoke at the Rear Roof',
    sub: 'Deck slide 32 · Brick house, small smoke column at the rear roof',
    dispatch: 'Engine 13 dispatched: reported house fire, smoke visible. You are portable to Command.',
    arrival: 'An older 1-story brick house with a steep pitched roof and a front porch. A small column of dark smoke is rising from the rear of the roof on the right side, and there is staining at the attic vent. No flame is visible. Nobody is visible outside.',
    image: 'assets/birddogging/slide32-brick-house-smoke.jpg',
    imageAlt: 'Older 1-story brick house with pitched roof, small dark smoke column at the rear roof, staining at the attic vent.',
    mapLabel: 'BRICK HOUSE', area: 'the house',
    extension: ['Checking the attic — smoke at the rear roof and vent staining', 'Checking the walls at the rear of the house', 'Checking the porch roof', 'Checking the neighbor\u2019s yard'],
    modelTraffic: [
      'Command, Engine 13 portable: smoke showing — dark smoke from the rear roof of a 1-story brick house, possible attic fire.',
      'Command, Engine 13: position the truck on the street, A side.',
      'Command, Engine 13: we are taking a 1¾-inch line in the front door and checking the attic.',
      'Command, Engine 13: primary all clear in the house.',
      'Command, Engine 13: fire control — fire knocked down.',
      'Command, Engine 13: checking the attic and the rear walls for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'antiques-smoke', slide: 44,
    title: 'Antiques Store — Smoke Behind the Roof',
    sub: 'Deck slide 44 · Antiques on Camelback, smoke behind the right roof',
    dispatch: 'Engine 13 dispatched: reported fire in an antiques store. You are portable to Command.',
    arrival: 'A 1-story antiques store on a corner, with a curved white roof. A heavy column of black smoke is rising from behind the right end of the roof. No flame is visible from the street. Nobody is visible outside.',
    image: 'assets/birddogging/slide44-antiques-smoke.jpg',
    imageAlt: '1-story antiques store on a corner, heavy black smoke column rising from behind the right end of the roof.',
    mapLabel: 'ANTIQUES STORE', area: 'the store',
    extension: ['Checking the cockloft/roof space at the right end', 'Checking the stock rooms at the rear', 'Checking the neighboring building', 'Checking the roof deck'],
    modelTraffic: [
      'Command, Engine 13 portable: smoke showing — heavy black smoke from behind the roof at the right end of the antiques store.',
      'Command, Engine 13: position the truck on the street at the corner, A side, with a view of the right end.',
      'Command, Engine 13: we are taking a 2-inch line in the front door toward the right end.',
      'Command, Engine 13: primary all clear in the store.',
      'Command, Engine 13: fire control — main body knocked down.',
      'Command, Engine 13: checking the roof space and rear stock rooms for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'collision-nothing-showing', slide: 67,
    title: 'Collision — Nothing Showing',
    sub: 'Deck slide 67 · Pickup vs. sedan, people visible, no fire',
    dispatch: 'Engine 13 dispatched: reported vehicle collision, possible fire. You are portable to Command.',
    arrival: 'A silver pickup and a red sedan have collided in the street. People are visible in both vehicles. There is no smoke and no flame showing from either vehicle.',
    image: 'assets/birddogging/slide67-collision-nothing-showing.jpg',
    imageAlt: 'Silver pickup and red sedan collided in the street, people visible in both vehicles, no smoke or flame.',
    mapLabel: 'COLLISION', area: 'both vehicles',
    extension: ['Checking both vehicles for fire or leaking fuel', 'Checking the attic/cockloft', 'Checking the neighboring houses', 'Checking the roof deck'],
    modelTraffic: [
      'Command, Engine 13 portable: nothing showing — two-vehicle collision, no smoke or flame, people still in both vehicles.',
      'Command, Engine 13: position the truck in the street behind the collision to block traffic.',
      'Command, Engine 13: we are going in with the water can while we check both vehicles.',
      'Command, Engine 13: primary all clear — all occupants accounted for.',
      'Command, Engine 13: fire control — no fire found, hazards controlled.',
      'Command, Engine 13: checking both vehicles for leaking fuel or hidden fire.',
      'Command, Engine 13: loss stopped.'
    ]
  }
];
