/* ============================================================
   BIRD DOGGING — portable to command, giving reports.
   Reps 1–8 are the Gallardo tactical sets & reps deck: an
   annotated aerial/lot map first, then the street-level
   arrival view (deck slides noted per rep). Reps 9–10 are
   On Scene Report deck scenes Gallardo lacks (fully involved;
   parking-garage car fire) and use a schematic lot instead of
   an aerial — that deck has no maps.
   Neither deck has model answers or report phrasing, so model
   traffic is authored from what is visible in the imagery
   only. NO GRADING: just options — he picks, the debrief
   shows the model traffic beside his log.
   The colored dots on the Gallardo aerials are hydrants
   (Anthony confirmed Dec 13, 2026) — legend under each aerial.
   Hose: PFD lines are 1¾-inch and 2-inch; an extended lay
   goes to a 1¾-inch line. No rule for choosing between them
   is stated — the model pull is one authored call, not a rule.
   Beats are built in app.js: truck position on the aerial →
   what kind of fire → hose → primary all clear → fire
   control → extension check → loss stopped.
   ============================================================ */
'use strict';

var BIRD_DOGGING = [
  {
    id: 'gallardo-romeros', slides: 'Gallardo slides 16–17',
    title: "Romero's — Nothing Showing",
    sub: 'Small restaurant, Van Buren × 27th Ave',
    dispatch: 'Engine 13 dispatched: reported fire in a small restaurant at Van Buren and 27th Ave.',
    mapNote: 'Aerial first: the restaurant is boxed on the corner lot. Where do you want the truck?',
    arrival: "A small 1-story restaurant with a red metal roof and a drive-thru lane. No smoke and no flame are showing from the building.",
    image: 'assets/birddogging/gallardo-romeros-arrival.jpg',
    imageAlt: "Small 1-story restaurant with red metal roof and drive-thru lane, no smoke or flame showing.",
    maps: [{
      image: 'assets/birddogging/gallardo-romeros-aerial.jpg',
      alt: 'Aerial of a small restaurant boxed on the corner of Van Buren and 27th Ave, parking lots around it.',
      points: [
        { t: 'Front — A side, in the lot off Van Buren', s: 'A · Front', x: 56, y: 50 },
        { t: 'Side B — west lot', s: 'B side', x: 37, y: 28 },
        { t: 'Rear — C side, north of the building', s: 'C · Rear', x: 56, y: 10 },
        { t: 'Side D — 27th Ave side', s: 'D side', x: 74, y: 30 },
        { t: 'Street — stay on Van Buren', s: 'Street', x: 36, y: 67 }
      ]
    }],
    area: 'the restaurant',
    extension: ['Checking the kitchen and the roof space over it', 'Checking the drive-thru lane and fenced patio', 'Checking the neighboring buildings across 27th Ave', 'Checking the parking lot'],
    modelTraffic: [
      'Command, Engine 13: position the truck in the lot on the A side, off Van Buren, clear of the drive-thru lane.',
      'Command, Engine 13 portable: nothing showing from a small 1-story restaurant — going in to look inside.',
      'Command, Engine 13: we are going in with the water spray can to find it.',
      'Command, Engine 13: primary all clear in the restaurant.',
      'Command, Engine 13: fire control — nothing found burning inside.',
      'Command, Engine 13: checking the kitchen and the roof space over it for extension before we clear.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'gallardo-macayos', slides: 'Gallardo slides 12–13',
    title: "Macayo's — Light Smoke",
    sub: "Restaurant, 48th Street × Warner Rd",
    dispatch: "Engine 13 dispatched: reported smoke in a restaurant at 48th Street and Warner Rd.",
    mapNote: "Aerial first: Macayo's is labeled, main entrance east, patio north, loading dock west on 48th Street. Where do you want the truck?",
    arrival: 'A 1-story stucco restaurant with a raised center section and a patio on the right. Light smoke and haze are showing above the roof. No flame is visible, and nothing is showing from the doors or windows.',
    image: 'assets/birddogging/gallardo-macayos-arrival.jpg',
    imageAlt: "1-story stucco restaurant, light smoke and haze above the roof, no flame visible.",
    maps: [{
      image: 'assets/birddogging/gallardo-macayos-aerial.jpg',
      alt: "Aerial of Macayo's restaurant between 48th Street and Warner Rd, main entrance, patio and loading dock labeled.",
      points: [
        { t: 'Front — A side, east lot at the main entrance', s: 'A · Front', x: 79, y: 28 },
        { t: 'Side B — south lot', s: 'B side', x: 63, y: 50 },
        { t: 'Rear — C side, loading dock on 48th Street', s: 'C · Rear', x: 44, y: 22 },
        { t: 'Side D — patio side, north', s: 'D side', x: 63, y: 9 },
        { t: 'Street — stay on Warner Rd', s: 'Street', x: 84, y: 72 }
      ]
    }],
    area: 'the restaurant',
    extension: ['Checking the roof space over the raised center section', 'Checking the kitchen toward the loading dock', 'Checking the patio structure', 'Checking the strip retail to the northeast'],
    modelTraffic: [
      'Command, Engine 13: position the truck in the east lot, A side at the main entrance.',
      "Command, Engine 13 portable: smoke showing — light smoke above the roof of a 1-story restaurant, no flame visible.",
      'Command, Engine 13: we are taking a 1¾-inch line in the main entrance.',
      'Command, Engine 13: primary all clear in the restaurant.',
      'Command, Engine 13: fire control — small fire knocked down inside.',
      'Command, Engine 13: checking the roof space over the raised center and back toward the loading dock for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'gallardo-phoenix-marketplace', slides: 'Gallardo slides 8–9',
    title: 'Phoenix Marketplace — Faint Smoke',
    sub: 'Big-box store, Thomas Rd × 67th Ave',
    dispatch: 'Engine 13 dispatched: reported smoke in a large retail store at Thomas Rd and 67th Ave.',
    mapNote: 'Aerial first: a very large single-story box, main entrance east, loading docks northwest and south, trash compactor southwest. Where do you want the truck?',
    arrival: 'A long, low big-box store across a huge empty parking lot. Only faint wisps of smoke are showing above the roofline — easy to miss. No flame is visible.',
    image: 'assets/birddogging/gallardo-phoenix-marketplace-arrival.jpg',
    imageAlt: 'Long low big-box store across a huge empty parking lot, faint wisps of smoke above the roofline.',
    maps: [{
      image: 'assets/birddogging/gallardo-phoenix-marketplace-aerial.jpg',
      alt: 'Aerial of the Phoenix Marketplace big-box store, main entrance east, loading docks and trash compactor labeled, huge parking lot east.',
      points: [
        { t: 'Front — A side, east lot at the main entrance', s: 'A · Front', x: 48, y: 48 },
        { t: 'Side B — south side, by the south loading dock', s: 'B side', x: 23, y: 88 },
        { t: 'Rear — C side, west loading dock', s: 'C · Rear', x: 11, y: 48 },
        { t: 'Side D — north side, Thomas Rd', s: 'D side', x: 23, y: 13 },
        { t: 'Street — stay on 67th Ave', s: 'Street', x: 88, y: 48 }
      ]
    }],
    area: 'the store',
    extension: ['Checking the roof space over the center of the store', 'Checking the loading docks and trash compactor', 'Checking the stock areas along the rear wall', 'Checking the parking lot'],
    modelTraffic: [
      'Command, Engine 13: position the truck in the east lot, A side at the main entrance — it is a long way across that lot.',
      'Command, Engine 13 portable: smoke showing — faint wisps above the roof of a large 1-story retail store, no flame visible.',
      'Command, Engine 13: we are making an extended lay, 1¾-inch, to the main entrance.',
      'Command, Engine 13: primary all clear in the store.',
      'Command, Engine 13: fire control — fire knocked down inside.',
      'Command, Engine 13: checking the roof space and the loading docks and trash compactor for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'gallardo-two-story-house', slides: 'Gallardo slides 1–2',
    title: '2-Story House — Heavy Smoke, Rear',
    sub: 'Large 2-story house, tight exposures',
    dispatch: 'Engine 13 dispatched: reported house fire in a subdivision.',
    mapNote: 'Aerial first: the target house is boxed, curved street along the south side, pool west, tight houses both sides. Where do you want the truck?',
    arrival: 'A large 2-story house with a 2-car garage and tight exposures on both sides. Heavy black smoke is rising behind the rear roofline. No flame is visible from the front, and the front of the house shows nothing.',
    image: 'assets/birddogging/gallardo-two-story-house-arrival.jpg',
    imageAlt: 'Large 2-story house, heavy black smoke rising behind the rear roofline, no flame visible from the front.',
    maps: [{
      image: 'assets/birddogging/gallardo-two-story-house-aerial.jpg',
      alt: 'Aerial of a subdivision, target house boxed on a curved street, community pool west, tight neighboring houses.',
      points: [
        { t: 'Front — A side, on the street in front of the house', s: 'A · Front', x: 73, y: 69 },
        { t: 'Side B — west side, by the pool', s: 'B side', x: 61, y: 45 },
        { t: 'Rear — C side, behind the house', s: 'C · Rear', x: 73, y: 21 },
        { t: 'Side D — east side, between the houses', s: 'D side', x: 87, y: 47 },
        { t: 'Street — stay back on the curved street', s: 'Street', x: 52, y: 74 }
      ]
    }],
    area: 'the house, both floors',
    extension: ['Checking the attic over the rear of the house', 'Checking the second floor at the rear', 'Checking the exposures on both sides', 'Checking the garage'],
    modelTraffic: [
      'Command, Engine 13: position the truck on the street, A side in front of the house.',
      'Command, Engine 13 portable: smoke showing — heavy black smoke from the rear of a large 2-story house, nothing showing from the front.',
      'Command, Engine 13: we are taking a 1¾-inch line in the front door toward the rear.',
      'Command, Engine 13: primary all clear, both floors.',
      'Command, Engine 13: fire control — main body knocked down at the rear.',
      'Command, Engine 13: checking the attic and second floor at the rear, and both exposures, for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'gallardo-woodridge', slides: 'Gallardo slides 5–7',
    title: 'Woodridge House — Heavy Smoke, Rear',
    sub: '1-story house, W Woodridge Dr, Bell Rd at the rear',
    dispatch: 'Engine 13 dispatched: reported house fire on W Woodridge Dr, just north of Bell Rd.',
    mapNote: 'Aerials first: wide neighborhood view, then the zoom — front on W Woodridge Dr, back lot line on Bell Rd, gated side yard. Where do you want the truck?',
    arrival: 'A 1-story ranch house with a 2-car garage, covered carport, gated side yard, and solar panels on the roof. Heavy black smoke is boiling from behind the rear roof. No flame is visible from the front.',
    image: 'assets/birddogging/gallardo-woodridge-arrival.jpg',
    imageAlt: '1-story ranch house with solar panels and gated side yard, heavy black smoke boiling from behind the rear roof.',
    maps: [
      {
        image: 'assets/birddogging/gallardo-woodridge-aerial-wide.jpg',
        alt: 'Wide aerial of the neighborhood around W Woodridge Dr and Bell Rd, target house pinned just north of Bell Rd.',
        caption: 'Wide view — house pinned just north of Bell Rd.'
      },
      {
        image: 'assets/birddogging/gallardo-woodridge-aerial-zoom.jpg',
        alt: 'Zoomed aerial: house boxed between W Woodridge Dr at the front and Bell Rd at the rear lot line.',
        caption: 'Zoom — front on W Woodridge Dr, rear on Bell Rd. Tap a position.',
        points: [
          { t: 'Front — A side, on W Woodridge Dr', s: 'A · Front', x: 68, y: 27 },
          { t: 'Side B — east side, toward N 37th Ave', s: 'B side', x: 86, y: 52 },
          { t: 'Rear — C side, off Bell Rd', s: 'C · Rear', x: 68, y: 79 },
          { t: 'Side D — west side, gated side yard', s: 'D side', x: 49, y: 52 },
          { t: 'Street — stay back on W Woodridge Dr', s: 'Street', x: 42, y: 27 }
        ]
      }
    ],
    area: 'the house',
    extension: ['Checking the attic under the solar panels', 'Checking the rear rooms and the back yard toward Bell Rd', 'Checking the gated side yard and carport', 'Checking the neighboring houses'],
    modelTraffic: [
      'Command, Engine 13: position the truck on W Woodridge Dr, A side in front of the house — rear access is off Bell Rd if we need it.',
      'Command, Engine 13 portable: smoke showing — heavy black smoke from the rear of a 1-story house, nothing showing from the front.',
      'Command, Engine 13: we are taking a 1¾-inch line in the front door toward the rear.',
      'Command, Engine 13: primary all clear in the house.',
      'Command, Engine 13: fire control — main body knocked down at the rear.',
      'Command, Engine 13: checking the attic under the solar panels, the rear rooms, and the gated side yard for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'gallardo-sunnyside', slides: 'Gallardo slides 10–11',
    title: 'Sunnyside House — Obscured Front',
    sub: '1-story stone house, Sunnyside Ave × 23rd Ave',
    dispatch: 'Engine 13 dispatched: reported house fire on Sunnyside Ave, east of 23rd Ave.',
    mapNote: 'Aerial first: the target house is boxed on the north side of Sunnyside Ave; the arrows show the approach south on 23rd Ave, then east on Sunnyside. Where do you want the truck?',
    arrival: 'A 1-story stone house largely hidden by mature trees. A heavy black smoke column is rising behind the rear roof, with haze across the whole roofline. No flame is visible, and the front is hard to read through the trees.',
    image: 'assets/birddogging/gallardo-sunnyside-arrival.jpg',
    imageAlt: '1-story stone house hidden by trees, heavy black smoke column behind the rear roof, haze across the roofline.',
    maps: [{
      image: 'assets/birddogging/gallardo-sunnyside-aerial.jpg',
      alt: 'Aerial of a residential grid, target house boxed on Sunnyside Ave, approach arrows from 23rd Ave.',
      points: [
        { t: 'Front — A side, on Sunnyside Ave', s: 'A · Front', x: 30, y: 79 },
        { t: 'Side B — west side of the house', s: 'B side', x: 15, y: 57 },
        { t: 'Rear — C side, behind the house', s: 'C · Rear', x: 28, y: 37 },
        { t: 'Side D — east side of the house', s: 'D side', x: 43, y: 63 },
        { t: 'Street — stay on 23rd Ave at the corner', s: 'Street', x: 11, y: 73 }
      ]
    }],
    area: 'the house',
    extension: ['Checking the attic over the rear of the house', 'Checking the rear rooms under the smoke column', 'Checking the trees and yard at the rear', 'Checking the neighboring houses'],
    modelTraffic: [
      'Command, Engine 13: position the truck on Sunnyside Ave, A side in front of the house.',
      'Command, Engine 13 portable: smoke showing — heavy black smoke from the rear of a 1-story house, front obscured by trees.',
      'Command, Engine 13: we are taking a 1¾-inch line in the front door toward the rear.',
      'Command, Engine 13: primary all clear in the house.',
      'Command, Engine 13: fire control — main body knocked down at the rear.',
      'Command, Engine 13: checking the attic and rear rooms for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'gallardo-four-story-complex', slides: 'Gallardo slides 3–4',
    title: '4-Story Complex — Upper Smoke',
    sub: '4-story complex around a courtyard, lots on three sides',
    dispatch: 'Engine 13 dispatched: reported fire in a 4-story complex.',
    mapNote: 'Aerial first: multi-wing 4-story complex around a courtyard pool, parking lots north, east, and south, curved street south. Where do you want the truck?',
    arrival: 'A 4-story building with exterior balcony corridors, seen from the parking lot. Diffuse dark smoke is showing across the roof and upper floors, with a wisp at an upper balcony. No flame is visible.',
    image: 'assets/birddogging/gallardo-four-story-complex-arrival.jpg',
    imageAlt: '4-story building with exterior balcony corridors, diffuse dark smoke across the roof and upper floors, no flame visible.',
    maps: [{
      image: 'assets/birddogging/gallardo-four-story-complex-aerial.jpg',
      alt: 'Aerial of a multi-wing 4-story complex around a courtyard pool, parking lots on three sides.',
      points: [
        { t: 'Front — A side, south lot off the curved street', s: 'A · Front', x: 62, y: 84 },
        { t: 'Side B — west lot', s: 'B side', x: 47, y: 50 },
        { t: 'Rear — C side, north lot', s: 'C · Rear', x: 62, y: 17 },
        { t: 'Side D — east lot', s: 'D side', x: 88, y: 50 },
        { t: 'Street — stay on the curved street south', s: 'Street', x: 33, y: 89 }
      ]
    }],
    area: 'the upper floors and the units beside the smoke',
    extension: ['Checking the attic/roof space over the upper floors', 'Checking the units beside and below the smoke', 'Checking the balcony corridors on the upper floors', 'Checking the courtyard wings'],
    modelTraffic: [
      'Command, Engine 13: position the truck in the south lot, A side, below the upper floors showing smoke.',
      'Command, Engine 13 portable: smoke showing — dark smoke across the roof and upper floors of a 4-story complex, no flame visible.',
      'Command, Engine 13: we are making an extended lay, 1¾-inch, up the stairs to the upper floor.',
      'Command, Engine 13: primary all clear on the upper floors and the units beside the smoke.',
      'Command, Engine 13: fire control — fire knocked down on the upper floor.',
      'Command, Engine 13: checking the roof space, the units beside and below, and the balcony corridors for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'gallardo-palmaire', slides: 'Gallardo slides 14–15',
    title: 'Palmaire Townhouse — Working Fire',
    sub: 'Attached 2-story units, W Palmaire Ave × N 54th Ave',
    dispatch: 'Engine 13 dispatched: reported fire in a townhouse on W Palmaire Ave, west of N 54th Ave.',
    mapNote: 'Aerial first: the target unit is boxed in an attached row on W Palmaire Ave; the arrows show the approach north on 54th Ave, then west on Palmaire. Cluttered lots at the rear. Where do you want the truck?',
    arrival: 'A row of attached 2-story units. Flame is showing at a first-floor opening of the target unit, with a heavy black smoke column drifting over the row. Attached units are exposed on both sides.',
    image: 'assets/birddogging/gallardo-palmaire-arrival.jpg',
    imageAlt: 'Row of attached 2-story units, flame at a first-floor opening of one unit, heavy black smoke column over the row.',
    maps: [{
      image: 'assets/birddogging/gallardo-palmaire-aerial.jpg',
      alt: 'Aerial of attached 2-story units along W Palmaire Ave, target unit boxed, approach arrows from N 54th Ave.',
      points: [
        { t: 'Front — A side, on W Palmaire Ave', s: 'A · Front', x: 44, y: 89 },
        { t: 'Side B — west, in front of the next unit', s: 'B side', x: 29, y: 68 },
        { t: 'Rear — C side, cluttered lots behind the row', s: 'C · Rear', x: 44, y: 44 },
        { t: 'Side D — east, in front of the next unit', s: 'D side', x: 59, y: 68 },
        { t: 'Street — stay on N 54th Ave', s: 'Street', x: 82, y: 83 }
      ]
    }],
    area: 'the fire unit and both attached units',
    extension: ['Checking both attached units, both floors', 'Checking the attic over the row', 'Checking the cluttered lots at the rear', 'Checking the units across W Palmaire Ave'],
    modelTraffic: [
      'Command, Engine 13: position the truck on W Palmaire Ave, A side in front of the fire unit.',
      'Command, Engine 13 portable: working fire — flame showing first floor of an attached 2-story unit, exposures both sides.',
      'Command, Engine 13: we are taking a 1¾-inch line in the front door of the fire unit.',
      'Command, Engine 13: primary all clear in the fire unit and both attached units.',
      'Command, Engine 13: fire control — main body knocked down.',
      'Command, Engine 13: checking both attached units, the attic over the row, and the rear lots for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'onscene-fully-involved', slides: 'On Scene Report slide 12',
    title: 'Apartments Over Garages — Fully Involved',
    sub: 'Garage bay and floor above fully flaming',
    dispatch: 'Engine 13 dispatched: reported apartment fire.',
    mapNote: 'No aerial for this one — the On Scene Report deck has no maps, so this is a schematic lot. Where do you want the truck?',
    arrival: 'A 2-story apartment building over a row of garages. One garage bay is fully flaming and fire is rolling out of the floor above it, with heavy black smoke over the roof. The rest of the building is exposed.',
    image: 'assets/birddogging/onscene-slide12-fully-involved.jpg',
    imageAlt: '2-story apartments over garages, one garage bay fully flaming with fire rolling out of the floor above.',
    schematic: true, mapLabel: 'APARTMENTS / GARAGES',
    area: 'the units beside and above the fire',
    extension: ['Checking the units beside the fire, both floors', 'Checking the attic over the building', 'Checking the adjoining garage bays', 'Checking the parking area and cars out front'],
    modelTraffic: [
      'Command, Engine 13: position the truck on the street, A side, clear of the fire building.',
      'Command, Engine 13 portable: fully involved — garage bay and the floor above it fully flaming, heavy smoke over the roof.',
      'Command, Engine 13: we are taking a 2-inch line from the street and protecting the exposures.',
      'Command, Engine 13: primary all clear in the units beside and above the fire.',
      'Command, Engine 13: fire control — main body knocked down.',
      'Command, Engine 13: checking the adjoining units and garage bays and the attic for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  },
  {
    id: 'onscene-parking-garage-car', slides: 'On Scene Report slide 26',
    title: 'Parking Garage — Car Fire',
    sub: 'Car fire, 1 Engine',
    dispatch: 'Dispatched as car fire (1 Engine).',
    mapNote: 'No aerial for this one — the On Scene Report deck has no maps, so this is a schematic lot. Where do you want the truck?',
    arrival: 'Inside a parking garage: one car burning between the columns, smoke banking down from the ceiling. Other cars are parked nearby. No people are visible.',
    image: 'assets/birddogging/onscene-slide26-parking-garage-car.jpg',
    imageAlt: 'Parking garage interior, one car burning between columns, smoke banking down, other cars parked nearby.',
    schematic: true, mapLabel: 'PARKING GARAGE',
    area: 'the garage level around the fire car',
    extension: ['Checking the cars parked beside the fire car', 'Checking the floor above the garage', 'Checking the ceiling and structure over the car', 'Checking the rest of the level for smoke'],
    modelTraffic: [
      'Command, Engine 13: bring the truck to the front of the garage, A side — do not drive into the smoke.',
      'Command, Engine 13 portable: working fire — one car involved inside the parking garage, smoke banking down.',
      'Command, Engine 13: we are going in with the water spray can on the car fire, line ready behind us.',
      'Command, Engine 13: primary all clear on this level around the fire car.',
      'Command, Engine 13: fire control — car knocked down.',
      'Command, Engine 13: checking the cars parked beside it and the ceiling over it for extension.',
      'Command, Engine 13: loss stopped.'
    ]
  }
];

/* Booter/probation — 3 beats only (Anthony, Dec 13, 2026):
   1. What do you see  2. Where is it (aerial map — where do you
   want the truck / stay; dots = hydrants)  3. What are you gonna
   do / what do you need from the truck. Debrief model is the
   same 3 parts; radio updates fold into part 3. */
var BIRD_BOOTER = {
  'gallardo-romeros': {
    see: ['Nothing showing — going in to look inside', 'Smoke showing over the roof', 'Working fire, flame out the doors', 'Fully involved'],
    doNeed: ['Water spray can in to find it, then check for extension', '1¾-inch line in the front door', '2-inch line in the drive-thru lane', 'Extended lay (1¾-inch) around the lot'],
    model: { see: 'Nothing showing — small 1-story restaurant, no smoke, no flame.', where: 'Truck in the lot on the A side, off Van Buren, clear of the drive-thru lane.', doNeed: 'Going in with the water spray can to find it. Primary all clear, fire control — nothing found burning, check kitchen and roof space over it for extension, loss stopped.' }
  },
  'gallardo-macayos': {
    see: ['Nothing showing', 'Smoke showing — light smoke above the roof, no flame', 'Working fire, flame out the patio', 'Fully involved'],
    doNeed: ['1¾-inch line in the main entrance', 'Water spray can only', '2-inch line to the loading dock', 'Extended lay (1¾-inch) across the lot'],
    model: { see: 'Smoke showing — light smoke above the roof of a 1-story restaurant, no flame visible.', where: 'Truck in the east lot, A side at the main entrance.', doNeed: '1¾-inch line in the main entrance. Primary all clear, fire control, check roof space over the raised center and toward the loading dock for extension, loss stopped.' }
  },
  'gallardo-phoenix-marketplace': {
    see: ['Nothing showing', 'Smoke showing — faint wisps above the roofline, no flame', 'Working fire, flame out the entrance', 'Fully involved'],
    doNeed: ['Extended lay (1¾-inch) to the main entrance — long way across the lot', 'Water spray can only', '1¾-inch line, short lay at the curb', '2-inch line to the loading docks'],
    model: { see: 'Smoke showing — faint wisps above the roof of a large 1-story retail store, no flame visible.', where: 'Truck in the east lot, A side at the main entrance.', doNeed: 'Extended lay, 1¾-inch, to the main entrance. Primary all clear, fire control, check roof space, loading docks and trash compactor for extension, loss stopped.' }
  },
  'gallardo-two-story-house': {
    see: ['Nothing showing from the front', 'Smoke showing — heavy black smoke from the rear, nothing from the front', 'Working fire, flame out the front windows', 'Fully involved'],
    doNeed: ['1¾-inch line in the front door toward the rear — need ladders and a backup line', 'Water spray can only', '2-inch line around the side to the rear', 'Extended lay (1¾-inch) down the street'],
    model: { see: 'Smoke showing — heavy black smoke from the rear of a large 2-story house, nothing showing from the front.', where: 'Truck on the street, A side in front of the house.', doNeed: '1¾-inch line in the front door toward the rear, ladders, backup line. Primary all clear both floors, fire control, check attic, second floor rear and both exposures for extension, loss stopped.' }
  },
  'gallardo-woodridge': {
    see: ['Nothing showing from the front', 'Smoke showing — heavy black smoke boiling from behind the rear roof', 'Working fire, flame through the front roof', 'Fully involved'],
    doNeed: ['1¾-inch line in the front door toward the rear — need ladders and a backup line', 'Water spray can only', '2-inch line through the gated side yard', 'Extended lay (1¾-inch) from Bell Rd'],
    model: { see: 'Smoke showing — heavy black smoke from the rear of a 1-story house, nothing showing from the front.', where: 'Truck on W Woodridge Dr, A side in front — rear access off Bell Rd if needed.', doNeed: '1¾-inch line in the front door toward the rear, ladders, backup line. Primary all clear, fire control, check attic under the solar panels, rear rooms and gated side yard for extension, loss stopped.' }
  },
  'gallardo-sunnyside': {
    see: ['Nothing showing', 'Smoke showing — heavy black smoke column behind the rear roof, front obscured by trees', 'Working fire, flame showing through the trees', 'Fully involved'],
    doNeed: ['1¾-inch line in the front door toward the rear — need ladders and a backup line', 'Water spray can only', '2-inch line around through the yard', 'Extended lay (1¾-inch) down Sunnyside Ave'],
    model: { see: 'Smoke showing — heavy black smoke from the rear of a 1-story house, front obscured by trees.', where: 'Truck on Sunnyside Ave, A side in front of the house.', doNeed: '1¾-inch line in the front door toward the rear, ladders, backup line. Primary all clear, fire control, check attic and rear rooms for extension, loss stopped.' }
  },
  'gallardo-four-story-complex': {
    see: ['Nothing showing', 'Smoke showing — dark smoke across the roof and upper floors, no flame', 'Working fire, flame off the balconies', 'Fully involved'],
    doNeed: ['Extended lay (1¾-inch) up the stairs to the upper floor — need ladders and a backup line', 'Water spray can up the stairs only', '1¾-inch line, short lay in the lot', '2-inch line into the courtyard'],
    model: { see: 'Smoke showing — dark smoke across the roof and upper floors of a 4-story complex, no flame visible.', where: 'Truck in the south lot, A side, below the upper floors showing smoke.', doNeed: 'Extended lay, 1¾-inch, up the stairs to the upper floor, ladders, backup line. Primary all clear upper floors, fire control, check roof space, units beside and below, balcony corridors for extension, loss stopped.' }
  },
  'gallardo-palmaire': {
    see: ['Nothing showing', 'Smoke showing only, no flame', 'Working fire — flame first floor, heavy black smoke, exposures both sides', 'Fully involved — whole row burning'],
    doNeed: ['1¾-inch line in the front door of the fire unit — need ladders and a backup line', 'Water spray can only', '2-inch line from the rear lots', 'Extended lay (1¾-inch) down W Palmaire Ave'],
    model: { see: 'Working fire — flame showing first floor of an attached 2-story unit, exposures both sides.', where: 'Truck on W Palmaire Ave, A side in front of the fire unit.', doNeed: '1¾-inch line in the front door, ladders, backup line. Primary all clear in fire unit and both attached units, fire control, check both attached units, attic over the row and rear lots for extension, loss stopped.' }
  },
  'onscene-fully-involved': {
    see: ['Nothing showing', 'Smoke showing only', 'Working fire, one garage bay involved', 'Fully involved — garage bay and floor above fully flaming'],
    doNeed: ['2-inch line from the street, protect exposures — need ladders and a backup line', 'Water spray can into the garage bay', '1¾-inch line in under the fire floor', 'Extended lay (1¾-inch) into the lot'],
    model: { see: 'Fully involved — garage bay and the floor above it fully flaming, heavy smoke over the roof.', where: 'Truck on the street, A side, clear of the fire building.', doNeed: '2-inch line from the street, protect exposures, ladders, backup line. Primary all clear beside and above, fire control, check adjoining units, garage bays and attic for extension, loss stopped.' }
  },
  'onscene-parking-garage-car': {
    see: ['Nothing showing', 'Smoke showing only, no fire found', 'Working fire — one car involved, smoke banking down', 'Fully involved — whole level burning'],
    doNeed: ['Water spray can on the car fire, line ready behind us', '2-inch line deep into the garage', 'Extended lay (1¾-inch) up the ramp', 'Drive the truck into the smoke to the car'],
    model: { see: 'Working fire — one car involved inside the parking garage, smoke banking down.', where: 'Truck at the front of the garage, A side — do not drive into the smoke.', doNeed: 'Water spray can on the car fire, line ready behind us. Primary all clear on this level, fire control, check cars beside it and ceiling over it for extension, loss stopped.' }
  }
};
BIRD_DOGGING.forEach(function (sc) { sc.booter = BIRD_BOOTER[sc.id]; });
