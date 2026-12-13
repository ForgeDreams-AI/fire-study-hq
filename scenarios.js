/* ============================================================
   SCENARIOS — On Scene Report PPT with Sets & Reps (71 slides)
   The deck teaches the model (slides 2-9, 30) and gives 61
   uncaptioned scene photos as practice prompts. It has NO model
   answers, so every model report below is authored from what is
   visible in the photo only. No addresses are invented; Engine 13
   is the first-arriving unit throughout.
   NO GRADING: every option is just a pick. Picks are logged and
   the debrief puts them beside the authored model report.
   Hose: PFD lines are 1¾-inch and 2-inch; an extended lay goes
   to a 1¾-inch line. No rule for choosing between them is stated.
   Schema (beats are built in app.js from these fields):
     building/fire/life  — Fireground factor picks (slide 4 defs)
     report              — on-scene report builder (slide 8 order)
     continuation        — slide 9 continuation picks
     assign31            — initial 3 & 1 assignment pick (slide 30)
     benchmarks          — All Clear / Fire Control / Loss Stopped
     modelReport / modelContinuation — authored model traffic
   ============================================================ */
'use strict';

var SCENARIOS = [
  {
    id: 'house-roof', slide: 10,
    title: 'House — Fire Through the Roof',
    sub: '2-story house, flame through the upper roof',
    dispatch: 'Engine 13 dispatched: reported house fire, smoke and flames visible.',
    arrival: 'You arrive first on Engine 13. A large 2-story stucco house with a tile roof and attached garage. Flame is through the roof at the upper level and heavy black smoke is pushing across the whole top of the house. A pickup sits in the driveway. Nobody is visible outside.',
    image: 'assets/scenarios/slide10-house-roof.jpg',
    imageAlt: 'Large 2-story stucco house, flame through the upper roof, heavy black smoke, pickup in the driveway.',
    building: [
      '1-story ranch, flat roof, no attic space to speak of',
      'Large 2-story stucco house, tile roof, attached garage — fire already in the roof/attic area',
      '2-story apartment building, center hallway, common attic',
      'Manufactured home, metal roof, carport on the side'
    ],
    fire: [
      'Small contents fire, one room, light smoke from a window',
      'Nothing showing from the street — checking inside',
      'Working fire: flame through the roof at the upper level, heavy black smoke, traveling in the attic/roof',
      'Fully involved — the whole house is on fire top to bottom'
    ],
    life: [
      'Confirmed empty — occupants met you at the curb',
      'Occupants unknown, nobody visible outside; assume people could be inside until searched',
      'Large crowd trapped on the roof',
      'No life hazard — vacant commercial building'
    ],
    report: {
      area: ['Apartment complex, courtyard side', 'Single-family house, front of the house facing the street', 'Strip mall, center storefront', 'High-rise, upper floors'],
      occupancy: ['Small, 1 story', 'Medium, 1 story', 'Large, 2 story', 'Large, 10 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — light smoke from the eaves', 'Working fire — flame through the roof, heavy smoke', 'Fully involved'],
      action: ['Assuming command, laying a line, attacking with a 1¾-inch line', 'Assuming command, holding in the street for more units', 'Returning all other units', 'Assuming command, defensive streams only from the street'],
      command: ['Engine 13 will have Command', 'No command needed on a house fire', 'Command will be established when the chief arrives, no name given', 'Alarm will have Command']
    },
    continuation: {
      safety: ['No safety concerns', 'Fire through the roof — watch for roof/ceiling collapse and fire dropping into the rooms below', 'Gas cylinders stacked beside the fire', 'Basement fire under the crews'],
      accountability: ['Accountability at the front door / Engine 13 at the curb', 'No accountability needed yet', 'Accountability inside the garage', 'Accountability at the rear fence'],
      resources: ['Hold all responding units — working fire', 'Return everyone, Engine 13 has it', 'Add units — fire in the roof of a large 2-story house', 'Hold the balance, no adds'],
      iric: ['IRIC in place before interior crews commit', 'IRIC not needed on a house fire', 'IRIC after the fire is out', 'IRIC is the same crew as attack']
    },
    assign31: [
      'Attack line to the fire floor, search, backup line, ladder company to the roof/attic and utilities',
      'All three engines on defensive streams, ladder company to staging',
      'One engine attacks, everyone else returns to quarters',
      'Ladder company attacks, engines search, nobody on water supply'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear — search complete, no victims found', 'Command, still searching the bedrooms', 'All clear not needed, nobody lived here', 'Command, secondary all clear before primary'],
      fireControl: ['Command, fire control — main body knocked down, checking the attic for extension', 'Command, fire control — still flame through the roof', 'Fire control not called until overhaul is done', 'Command, loss stopped, fire still burning'],
      lossStopped: ['Command, loss stopped — extension checked, overhaul underway', 'Loss stopped called on arrival', 'Command, loss stopped — fire still in the attic', 'Never call loss stopped on a house']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a large 2-story single-family house. We have a working fire with flame through the roof and heavy black smoke. Engine 13 is assuming command, laying a line, and attacking with a 1¾-inch line. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: fire is in the roof and attic — watch for ceiling collapse and fire dropping below. Accountability is started at Engine 13 at the curb. Hold all responding units and add to the assignment for a large 2-story house with fire in the roof. IRIC is in place.'
  },
  {
    id: 'apartment', slide: 11,
    title: 'Apartment — Fire First to Second Floor',
    sub: '2-story apartment, flame up the center-left',
    dispatch: 'Engine 13 dispatched: reported apartment fire.',
    arrival: 'You arrive first on Engine 13. A long 2-story stucco apartment building. Flame is coming out of a first-floor patio area and licking up past the second-floor window above it, with black smoke at the roofline. The rest of the building looks uninvolved. Nobody is visible outside.',
    image: 'assets/scenarios/slide11-apartment.jpg',
    imageAlt: 'Long 2-story apartment building, flame from a first-floor patio up past the second-floor window, black smoke at the roofline.',
    building: [
      '2-story apartment building, multiple units, common attic over the whole building',
      'Single-family house, 2 story',
      '1-story strip mall, multiple storefronts',
      'High-rise residential tower'
    ],
    fire: [
      'Nothing showing',
      'Working fire: first-floor unit/patio involved, flame extending up to the second floor and toward the attic',
      'Smoke only, no flame anywhere',
      'Fully involved — every unit in the building is burning'
    ],
    life: [
      'No life hazard — building is vacant',
      'One occupant, confirmed out',
      'Multiple families possible in the fire unit and the units beside and above it; nobody visible outside yet',
      'Life hazard only in the parking lot'
    ],
    report: {
      area: ['2-story apartment building, street side', 'Single-family house', 'Parking garage, lower level', 'Church, basement entrance'],
      occupancy: ['Small, 1 story', 'Medium, 2 story', 'Large, 2 story apartment building', 'Large, 1 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — light smoke from one window', 'Working fire — first floor involved, extending to the second floor', 'Fully involved'],
      action: ['Assuming command, laying a line, attacking with a 1¾-inch line and starting search of the fire unit and units above', 'Assuming command, waiting in the street', 'Returning the balance of the assignment', 'Defensive only — no entry into any unit'],
      command: ['Engine 13 will have Command', 'No command on an apartment fire', 'The apartment manager will have Command', 'Command confirmed with no name']
    },
    continuation: {
      safety: ['Extension into the common attic and the unit above — get ahead of it', 'No safety concerns', 'Hazardous materials placard on the building', 'Collapse of the whole building is imminent'],
      accountability: ['Accountability at Engine 13 on the street side', 'Accountability inside the fire unit', 'No accountability until the chief arrives', 'Accountability in the rear alley only'],
      resources: ['Hold all units — multiple units to search and check for extension', 'Return all other units', 'Add units for search and extension checks in adjoining units', 'Hold one engine, return the rest'],
      iric: ['IRIC in place', 'IRIC after knockdown', 'No IRIC on apartment fires', 'IRIC is the search crew']
    },
    assign31: [
      'Attack the fire unit, search fire unit and unit above, backup line, ladder company for roof/attic and adjoining units',
      'All units to the roof first, nobody inside',
      'One engine handles it, return the rest',
      'Defensive streams from the street, no search'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear in the fire unit and the unit above', 'All clear called from the street without searching', 'Command, still searching adjoining units', 'All clear is not a benchmark here'],
      fireControl: ['Command, fire control — fire knocked down, checking the attic and adjoining units for extension', 'Fire control while flame is still up the wall', 'Command, loss stopped with fire still showing', 'Fire control after overhaul only'],
      lossStopped: ['Command, loss stopped — extension checked in attic and adjoining units', 'Loss stopped on arrival', 'Command, loss stopped — second floor still burning', 'Never call loss stopped at apartments']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a large 2-story apartment building. We have a working fire in a first-floor unit extending to the second floor, with heavy black smoke at the roofline. Engine 13 is assuming command, laying a line, attacking with a 1¾-inch line, and starting search. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: extension into the unit above and the common attic. Accountability is started at Engine 13 on the street side. Hold all responding units and add for search and extension checks in adjoining units. IRIC is in place.'
  },
  {
    id: 'highrise', slide: 15,
    title: 'High-Rise — Smoke Upper Floors',
    sub: 'High-rise, heavy smoke from the upper-left floors',
    dispatch: 'Engine 13 dispatched: reported high-rise fire, smoke from an upper floor.',
    arrival: 'You arrive first on Engine 13. A large multi-story downtown building, roughly ten stories, with a restaurant at street level. Heavy black smoke is pouring from the upper-left side of the building. No flame is visible from the street. The street and parking areas in front are clear.',
    image: 'assets/scenarios/slide15-highrise.jpg',
    imageAlt: 'Large multi-story downtown building with heavy black smoke pouring from the upper-left floors, restaurant at street level.',
    building: [
      'Large high-rise, roughly ten stories, restaurant at street level — long travel to the fire floor',
      '2-story apartment building',
      '1-story retail warehouse',
      'Single-family house'
    ],
    fire: [
      'Nothing showing',
      'Working fire on the ground floor, flame out the restaurant windows',
      'Smoke showing: heavy black smoke from the upper-left floors, no flame visible from the street — fire floor and size unknown until crews get up there',
      'Fully involved high-rise'
    ],
    life: [
      'No life hazard — building empty at all hours',
      'Many occupants possible above and around the fire floor; evacuation and search will take resources and time',
      'One occupant, confirmed out',
      'Life hazard only in the restaurant'
    ],
    report: {
      area: ['High-rise building, downtown, street side', 'Strip mall', 'Manufactured home park', 'Parking garage'],
      occupancy: ['Small, 1 story', 'Medium, 2 story', 'Large, multi-story high-rise', 'Medium, 1 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — heavy black smoke from the upper floors', 'Working fire — flame showing on the ground floor', 'Fully involved'],
      action: ['Assuming command, laying a line, crews heading up to locate the fire floor and start search/evacuation', 'Assuming command, attacking from the street with a handline', 'Returning all other units', 'Waiting at the curb for the chief before doing anything'],
      command: ['Engine 13 will have Command', 'No command needed downtown', 'The restaurant will have Command', 'Command with no name confirmed']
    },
    continuation: {
      safety: ['No safety concerns', 'Smoke in the upper floors — stairwell and floor-above conditions, occupants evacuating into smoke', 'Gas cylinders at the fire', 'Roof collapse over the street'],
      accountability: ['Accountability in the lobby / at Engine 13', 'Accountability on the fire floor only', 'No accountability in a high-rise', 'Accountability in the parking lot across town'],
      resources: ['Add units — high-rise fire floor unknown, search and evacuation above', 'Return everyone', 'Hold the balance, no adds ever', 'One engine is enough for a high-rise'],
      iric: ['IRIC in place', 'IRIC not used in high-rises', 'IRIC after the fire is out', 'IRIC is the lobby crew']
    },
    assign31: [
      'First crews up to locate and attack the fire floor, search/evacuation above, backup line, ladder company for search and ventilation support',
      'All units defensive from the street',
      'One crew up alone, everyone else returns',
      'Nobody goes up until the chief arrives'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear on the fire floor and the floor above', 'All clear for the whole building from the lobby', 'Command, still evacuating upper floors', 'All clear not used in high-rises'],
      fireControl: ['Command, fire control — fire floor knocked down, checking the floor above for extension', 'Fire control while smoke is still pouring out', 'Command, loss stopped, fire floor unknown', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — extension checked above and beside the fire area', 'Loss stopped before the fire is found', 'Command, loss stopped — upper floors still smoking', 'Never call loss stopped downtown']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a large multi-story high-rise building. We have heavy black smoke showing from the upper floors, no flame visible from the street. Engine 13 is assuming command, laying a line, and sending crews up to locate the fire floor and start search and evacuation. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: smoke conditions in the stairwells and on the floors above, with occupants evacuating. Accountability is started in the lobby at Engine 13. Add units to the assignment for search, evacuation, and fire-floor operations. IRIC is in place.'
  },
  {
    id: 'strip-mall', slide: 45,
    title: 'Strip Mall — Center Storefront',
    sub: '1-story strip mall, heavy smoke from a center unit',
    dispatch: 'Engine 13 dispatched: reported fire in a strip mall.',
    arrival: 'You arrive first on Engine 13. A 1-story strip mall with a blue metal roof — barber shop, a vacant unit, and a grocery among the storefronts. Heavy black smoke is boiling out of a center storefront and through the roof above it. Cars are parked in front of the other shops. Nobody is visible outside the fire unit.',
    image: 'assets/scenarios/slide45-strip-mall.jpg',
    imageAlt: '1-story strip mall with blue metal roof, heavy black smoke from a center storefront and through the roof above it.',
    building: [
      '1-story strip mall, multiple storefronts under one roof — common attic/cockloft over all the units',
      '2-story apartment building',
      'Large high-rise',
      'Single-family house'
    ],
    fire: [
      'Nothing showing',
      'Working fire: center storefront involved, heavy black smoke through the roof, extension risk to both neighboring shops',
      'Light smoke only from a dumpster out back',
      'Fully involved — the whole mall is burning'
    ],
    life: [
      'Shops on both sides may be occupied; fire unit occupants unknown — check the exposures',
      'No life hazard anywhere in a mall',
      'Hundreds trapped inside the fire unit',
      'Life hazard only in the parking lot'
    ],
    report: {
      area: ['Strip mall, center storefront, parking-lot side', 'Apartment building, courtyard', 'Church basement', 'House, rear yard'],
      occupancy: ['Small, 1 story', 'Medium, 1 story strip mall', 'Large, 2 story', 'Large, 10 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — light smoke at the roof', 'Working fire — center unit involved, heavy smoke through the roof', 'Fully involved'],
      action: ['Assuming command, laying a line, attacking with a 2-inch line and checking both neighboring shops', 'Assuming command, holding in the parking lot', 'Returning all other units', 'Attacking with the water can only'],
      command: ['Engine 13 will have Command', 'The barber shop will have Command', 'No command on commercial fires', 'Command unnamed']
    },
    continuation: {
      safety: ['Common cockloft over all units — fire can run the roof over the exposures; watch the metal roof', 'No safety concerns', 'Basement under the crews', 'Chemical placard on the fire unit'],
      accountability: ['Accountability at Engine 13 in the parking lot', 'Accountability inside the fire unit', 'No accountability on commercial fires', 'Accountability at the grocery checkout'],
      resources: ['Hold all units and add — exposures on both sides to check and protect', 'Return everyone', 'Hold one engine only', 'Add units next week'],
      iric: ['IRIC in place', 'IRIC after knockdown', 'No IRIC in strip malls', 'IRIC is the attack crew']
    },
    assign31: [
      'Attack the fire unit, search/check both neighboring shops, backup line, ladder company to the roof and cockloft',
      'All streams defensive from the parking lot, no entry anywhere',
      'One engine attacks, return the rest',
      'Ladder company attacks alone, engines stage'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear in the fire unit and both neighboring shops', 'All clear without checking the exposures', 'Command, still checking the grocery', 'All clear not a benchmark in malls'],
      fireControl: ['Command, fire control — main fire knocked down, checking the cockloft and both exposures for extension', 'Fire control with smoke still through the roof', 'Command, loss stopped, fire still in the unit', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — cockloft and exposures checked, overhaul underway', 'Loss stopped before entry', 'Command, loss stopped — roof still smoking', 'Never call loss stopped at a mall']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a medium 1-story strip mall. We have a working fire in a center storefront with heavy black smoke through the roof. Engine 13 is assuming command, laying a line, attacking with a 2-inch line, and checking the neighboring shops. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: common cockloft over all the units — fire can travel the roof over both exposures. Accountability is started at Engine 13 in the parking lot. Hold all responding units and add for exposure checks. IRIC is in place.'
  },
  {
    id: 'chemical', slide: 19,
    title: 'Chemical Plant — Smoke, No Flame',
    sub: 'A.C.E. Chemical Co., greenish smoke, NFPA diamond',
    dispatch: 'Engine 13 dispatched: reported smoke from a chemical company.',
    arrival: 'You arrive first on Engine 13. A 1-story industrial building signed A.C.E. Chemical Co. Inc., with an NFPA diamond on the front wall. Greenish smoke is hanging over and behind the building. No flame is visible anywhere. Cars are parked in front. Nobody is visible outside.',
    image: 'assets/scenarios/slide19-chemical.jpg',
    imageAlt: '1-story chemical company building with NFPA diamond on the wall and greenish smoke over and behind it, no flame visible.',
    building: [
      '2-story apartment building',
      '1-story industrial/chemical occupancy, NFPA diamond posted — unknown chemicals inside',
      'Single-family house',
      'Strip mall'
    ],
    fire: [
      'Working fire, flame out the front windows',
      'Fully involved',
      'Smoke showing: greenish smoke over and behind the building, no flame visible — source and product unknown',
      'Nothing showing at all'
    ],
    life: [
      'Workers may be inside; unknown product means unknown hazard to them and to crews — identify before committing',
      'No life hazard, building is always empty',
      'Families trapped in bedrooms',
      'Life hazard only in the parked cars'
    ],
    report: {
      area: ['Chemical company, front of the building', 'Apartment courtyard', 'House, driveway side', 'High-rise lobby'],
      occupancy: ['Small, 1 story', 'Medium, 1 story industrial', 'Large, 2 story', 'Medium, 3 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — greenish smoke over the building, no flame visible', 'Working fire — flame through the roof', 'Fully involved'],
      action: ['Assuming command, holding crews out until the product is identified, requesting hazmat resources', 'Assuming command, rushing in with a 1¾-inch line', 'Returning all other units', 'Attacking with the water can'],
      command: ['Engine 13 will have Command', 'The chemical company will have Command', 'No command on hazmat calls', 'Command unnamed']
    },
    continuation: {
      safety: ['Unknown chemical product — do not commit crews inside until it is identified; watch wind and runoff', 'No safety concerns', 'Roof collapse only', 'Basement fire'],
      accountability: ['Accountability at Engine 13, upwind of the building', 'Accountability inside the plant', 'No accountability needed', 'Accountability downwind in the smoke'],
      resources: ['Add units — hazmat and additional companies to identify the product and evacuate as needed', 'Return everyone', 'Hold one engine, no adds', 'Add units after entry'],
      iric: ['IRIC in place before any entry', 'IRIC not needed with chemicals', 'IRIC inside the building', 'IRIC after the incident']
    },
    assign31: [
      'Hold positions upwind, identify the product and evacuate, backup line ready, ladder company for recon from outside',
      'All three engines attack inside at once',
      'One crew enters alone to look around',
      'Defensive streams into the building with no identification'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear — building evacuated and accounted for', 'All clear without checking for workers', 'Command, still accounting for employees', 'All clear not used on hazmat'],
      fireControl: ['Command, fire control — source identified and controlled, checking for extension', 'Fire control while the product is still unknown', 'Command, loss stopped, smoke still pushing', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — product controlled, no extension, overhaul with hazmat guidance', 'Loss stopped before identification', 'Command, loss stopped — smoke still over the building', 'Never call loss stopped at a plant']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a medium 1-story chemical company. We have greenish smoke showing over the building, no flame visible, product unknown. Engine 13 is assuming command, holding crews out until the product is identified, and requesting hazmat resources. This will be a defensive strategy until we know what we have. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: unknown chemical product — no crews committed inside until it is identified. Accountability is started at Engine 13, upwind. Add hazmat and additional companies. IRIC is in place before any entry.'
  },
  {
    id: 'nothing-showing', slide: 43,
    title: 'Commercial — Nothing Showing',
    sub: 'Large yellow commercial building, no smoke or flame',
    dispatch: 'Engine 13 dispatched: reported fire alarm / smoke inside a commercial building.',
    arrival: 'You arrive first on Engine 13. A large 1-story yellow commercial building with a domed roof section and a covered entrance. Cones are set out in the parking lot. There is no smoke and no flame visible anywhere from the front. The entrance door stands open.',
    image: 'assets/scenarios/slide43-nothing-showing.jpg',
    imageAlt: 'Large 1-story yellow commercial building with domed roof section, cones in the parking lot, no smoke or flame visible.',
    building: [
      'Large 1-story commercial building, domed roof section — big open interior, long travel inside',
      '2-story house',
      'Manufactured home',
      'High-rise'
    ],
    fire: [
      'Working fire through the roof',
      'Fully involved',
      'Smoke showing from every door',
      'Nothing showing from the front — the problem, if any, is inside and has to be found'
    ],
    life: [
      'Occupants unknown; a building this size can hold a lot of people — check inside and account for them',
      'Confirmed empty, manager met you outside',
      'No life hazard in commercial buildings',
      'People trapped on the roof'
    ],
    report: {
      area: ['Large commercial building, front entrance side', 'Apartment building', 'House, rear yard', 'Parking garage'],
      occupancy: ['Small, 1 story', 'Large, 1 story commercial', 'Medium, 2 story', 'Large, 10 story'],
      problem: ['Nothing showing — Engine 13 will be checking inside', 'Smoke showing — heavy smoke from the entrance', 'Working fire', 'Fully involved'],
      action: ['Assuming command, going in to investigate with the water can and a thermal imager if available', 'Assuming command, laying a 2-inch line and flowing water into the entrance', 'Returning all other units before checking', 'Defensive streams from the parking lot'],
      command: ['Engine 13 will have Command', 'No command when nothing is showing', 'The building will have Command', 'Command unnamed']
    },
    continuation: {
      safety: ['Big open interior — crews can get disoriented far from the door; maintain orientation and accountability', 'No safety concerns ever when nothing shows', 'Gas cylinders at the entrance', 'Basement fire confirmed'],
      accountability: ['Accountability at the front entrance / Engine 13', 'Accountability deep inside the building', 'No accountability for an investigation', 'Accountability in the rear lot only'],
      resources: ['Hold all responding units until the interior is checked', 'Return everyone before going in', 'Add a second alarm immediately', 'Hold one firefighter, return the rest'],
      iric: ['IRIC in place while crews investigate inside', 'IRIC not needed for investigations', 'IRIC after the check is done', 'IRIC is the investigating crew']
    },
    assign31: [
      'First crew investigates inside, second engine stages with a line ready, ladder company checks the roof and other sides',
      'All units return to quarters',
      'All three engines lay lines and flow water',
      'Nobody goes in — wait in the lot'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear — interior checked, no victims, no fire found', 'All clear from the parking lot', 'Command, still checking the interior', 'All clear not used on investigations'],
      fireControl: ['Command, fire control — small fire found and knocked down with the can, checking for extension', 'Fire control with nothing found yet', 'Command, loss stopped, interior unchecked', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — no extension, building turned back over', 'Loss stopped before going in', 'Command, loss stopped — still investigating', 'Never call loss stopped on an alarm']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a large 1-story commercial building. We have nothing showing from the front. Engine 13 will be checking inside. Engine 13 is assuming command and going in to investigate. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: large open interior — crews maintain orientation and accountability. Accountability is started at the front entrance at Engine 13. Hold all responding units until the interior is checked. IRIC is in place.'
  },
  {
    id: 'smoke-only-house', slide: 33,
    title: 'House — Smoke Only, No Flame',
    sub: 'Flat-roof house, smoke column behind the roof',
    dispatch: 'Engine 13 dispatched: reported house fire, smoke visible.',
    arrival: 'You arrive first on Engine 13. A 1-story flat-roof stucco house with two garage doors and cars in the driveway. A heavy column of dark smoke is rising from behind the roofline near the front entry. No flame is visible from the street. Nobody is visible outside.',
    image: 'assets/scenarios/slide33-smoke-only-house.jpg',
    imageAlt: '1-story flat-roof stucco house with a heavy column of dark smoke rising behind the roofline, no flame visible.',
    building: [
      '1-story flat-roof stucco house, attached garages — attic/cockloft space under the flat roof',
      '2-story apartment building',
      'Strip mall',
      'Church with a basement'
    ],
    fire: [
      'Nothing showing',
      'Smoke showing: heavy dark smoke column from behind the roofline, no flame visible — fire location inside or in the attic is unknown',
      'Fully involved house',
      'Small contents fire already out'
    ],
    life: [
      'Cars in the driveway suggest occupants may be home; nobody visible outside — assume a life hazard until searched',
      'Confirmed empty',
      'No life hazard in houses',
      'Crowd trapped in the garage'
    ],
    report: {
      area: ['Single-family house, street side', 'Apartment building', 'Retail warehouse', 'Chemical plant'],
      occupancy: ['Small, 1 story', 'Medium, 1 story', 'Large, 2 story', 'Medium, 3 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — heavy smoke from behind the roofline, no flame visible', 'Working fire — flame through the roof', 'Fully involved'],
      action: ['Assuming command, laying a line, attacking with a 1¾-inch line and starting search', 'Assuming command, waiting for flame to show', 'Returning all other units', 'Water can only, no line laid'],
      command: ['Engine 13 will have Command', 'No command until flame shows', 'Alarm will have Command', 'Command unnamed']
    },
    continuation: {
      safety: ['Fire may be in the attic/cockloft over crews — watch the ceiling and check overhead', 'No safety concerns', 'Chemical placard on the house', 'Cylinders beside the fire'],
      accountability: ['Accountability at Engine 13 at the curb', 'Accountability inside the garage', 'No accountability yet', 'Accountability in the back yard only'],
      resources: ['Hold all responding units — smoke showing, fire location unknown', 'Return everyone', 'Hold one engine only', 'Add units tomorrow'],
      iric: ['IRIC in place', 'IRIC after the fire is found', 'No IRIC on smoke calls', 'IRIC is the search crew']
    },
    assign31: [
      'Attack line inside to find and hit the fire, search, backup line, ladder company to check the roof/attic',
      'All units defensive from the street',
      'One crew in alone, return the rest',
      'Nobody enters until flame shows'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear — search complete, no victims found', 'All clear from the street', 'Command, still searching bedrooms', 'All clear not needed'],
      fireControl: ['Command, fire control — fire knocked down, checking the attic for extension', 'Fire control while smoke is still pushing', 'Command, loss stopped, fire not found', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — attic checked, overhaul underway', 'Loss stopped before entry', 'Command, loss stopped — smoke still rising', 'Never call loss stopped on smoke']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a medium 1-story single-family house. We have heavy smoke showing from behind the roofline, no flame visible. Engine 13 is assuming command, laying a line, attacking with a 1¾-inch line, and starting search. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: fire may be in the attic over interior crews. Accountability is started at Engine 13 at the curb. Hold all responding units. IRIC is in place.'
  },
  {
    id: 'church-basement', slide: 64,
    title: 'Church — Basement Fire',
    sub: 'Brick church, smoke at the basement entrance',
    dispatch: 'Engine 13 dispatched: reported basement fire in a church.',
    arrival: 'You arrive first on Engine 13. A large brick church with tall stained-glass windows and a tower. Dark smoke is pushing out of the below-grade basement entrance at the front of the building. No flame is visible from the street. Nobody is visible outside.',
    image: 'assets/scenarios/slide64-church-basement.jpg',
    imageAlt: 'Large brick church with tower and stained-glass windows, dark smoke pushing from the below-grade basement entrance.',
    building: [
      'Large brick church, tall open sanctuary over a basement — fire below the main floor',
      '1-story strip mall',
      'Manufactured home',
      'Parking garage'
    ],
    fire: [
      'Nothing showing',
      'Working fire in the sanctuary, flame through the roof',
      'Smoke showing: dark smoke pushing from the basement entrance — below-grade fire, size unknown',
      'Fully involved church'
    ],
    life: [
      'Occupants unknown; anyone in the sanctuary or basement has to be accounted for, smoke rising into the main floor',
      'No life hazard in a church',
      'Confirmed empty by the pastor at the curb',
      'Life hazard only in the parking lot'
    ],
    report: {
      area: ['Brick church, front of the building, basement entrance side', 'Apartment building', 'House', 'Retail store'],
      occupancy: ['Small, 1 story', 'Large, 1 story church with a basement', 'Medium, 2 story', 'Large, 10 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — dark smoke from the basement entrance', 'Working fire — flame through the roof', 'Fully involved'],
      action: ['Assuming command, laying a line, attacking the basement fire with a 1¾-inch line and searching the main floor', 'Assuming command, sending crews across the sanctuary floor without checking below', 'Returning all other units', 'Defensive only from the street'],
      command: ['Engine 13 will have Command', 'The church will have Command', 'No command on church fires', 'Command unnamed']
    },
    continuation: {
      safety: ['Basement fire under the sanctuary floor — floor integrity and heat below crews; limited basement access/egress', 'No safety concerns', 'Gas cylinders at the door', 'Chemical product unknown'],
      accountability: ['Accountability at Engine 13 at the front of the church', 'Accountability in the basement', 'No accountability needed', 'Accountability at the rear only'],
      resources: ['Hold all units and add — basement fire in a large church', 'Return everyone', 'Hold one engine only', 'Add units after knockdown'],
      iric: ['IRIC in place before basement entry', 'IRIC not needed below grade', 'IRIC after the fire is out', 'IRIC is the attack crew']
    },
    assign31: [
      'Attack line to the basement, search the main floor, backup line, ladder company for ventilation and checking the sanctuary/roof',
      'All crews into the basement at once',
      'One engine handles it alone',
      'Defensive streams through the stained glass'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear on the main floor and basement', 'All clear from the sidewalk', 'Command, still searching the sanctuary', 'All clear not used in churches'],
      fireControl: ['Command, fire control — basement fire knocked down, checking the floor above for extension', 'Fire control with smoke still pushing from the basement', 'Command, loss stopped, basement still burning', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — extension checked above the basement, overhaul underway', 'Loss stopped before entry', 'Command, loss stopped — smoke still showing', 'Never call loss stopped at a church']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a large 1-story brick church with a basement. We have dark smoke showing from the basement entrance, no flame visible. Engine 13 is assuming command, laying a line, attacking with a 1¾-inch line, and searching the main floor. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: basement fire below the sanctuary floor — watch floor integrity and limited basement egress. Accountability is started at Engine 13 at the front of the church. Hold all responding units and add to the assignment. IRIC is in place.'
  },
  {
    id: 'dumpster-cylinders', slide: 59,
    title: 'Dumpster Fire — Gas Cylinders',
    sub: 'Dumpster fire surrounded by gas cylinders',
    dispatch: 'Engine 13 dispatched: reported dumpster fire at an industrial yard.',
    arrival: 'You arrive first on Engine 13. A large blue dumpster is burning with flame and heavy black smoke. The deck caption says it started in the dumpster. Dozens of gas cylinders and large white tanks are stored all around it, some only a few feet from the fire. Nobody is visible in the yard.',
    image: 'assets/scenarios/slide59-dumpster-cylinders.jpg',
    imageAlt: 'Burning blue dumpster with flame and heavy black smoke, surrounded by stored gas cylinders and large white tanks.',
    building: [
      'Open industrial yard — no building involved yet, but cylinders and tanks stored all around the fire',
      '2-story apartment building',
      'Single-family house',
      'Church'
    ],
    fire: [
      'Nothing showing',
      'Working fire: dumpster fully involved, flame and heavy black smoke, impinging toward stored gas cylinders',
      'Smoke only, no flame',
      'Fully involved warehouse'
    ],
    life: [
      'Nobody visible in the yard; the hazard is crews getting close to heated cylinders — keep distance and protect exposures',
      'Families trapped inside',
      'No hazard at all, walk right up',
      'Life hazard only from the smoke column'
    ],
    report: {
      area: ['Industrial yard, dumpster area', 'Apartment courtyard', 'House driveway', 'Strip mall parking lot'],
      occupancy: ['Small, 1 story', 'Medium, 1 story industrial yard', 'Large, 2 story', 'Large, 1 story retail'],
      problem: ['Nothing showing, checking', 'Smoke showing — light smoke only', 'Working fire — dumpster involved, cylinders exposed', 'Fully involved building'],
      action: ['Assuming command, laying a line, attacking from a protected position and cooling exposed cylinders', 'Assuming command, walking up to the dumpster with the water can', 'Returning all other units', 'Moving the cylinders by hand first'],
      command: ['Engine 13 will have Command', 'The yard will have Command', 'No command on dumpster fires', 'Command unnamed']
    },
    continuation: {
      safety: ['Gas cylinders exposed to flame — risk of rupture; keep crews back, cool exposures, watch for relief valves venting', 'No safety concerns', 'Basement fire', 'Roof collapse'],
      accountability: ['Accountability at Engine 13, clear of the cylinder storage', 'Accountability beside the dumpster', 'No accountability outdoors', 'Accountability inside the yard office only'],
      resources: ['Hold all responding units — cylinder exposure problem', 'Return everyone, it is just a dumpster', 'Add units for water supply and exposure protection', 'Hold one firefighter only'],
      iric: ['IRIC in place', 'IRIC not needed outdoors', 'IRIC beside the cylinders', 'IRIC after knockdown']
    },
    assign31: [
      'Attack from a protected position, cool exposed cylinders, backup line, ladder company for an elevated stream if needed',
      'All crews surround the dumpster up close',
      'One crew with the can, return the rest',
      'Let it burn with nobody watching the cylinders'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear — yard checked, no victims, cylinders accounted for', 'All clear without checking the yard', 'Command, still checking the storage area', 'All clear not used outdoors'],
      fireControl: ['Command, fire control — dumpster knocked down, cooling cylinders and checking for extension', 'Fire control with flame still impinging on cylinders', 'Command, loss stopped, dumpster still burning', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — cylinders cooled and checked, no extension', 'Loss stopped before water is applied', 'Command, loss stopped — cylinders still hot', 'Never call loss stopped in a yard']
    },
    modelReport: 'Alarm, Engine 13 is on scene at an industrial yard. We have a working fire in a dumpster with flame and heavy black smoke, and gas cylinders exposed all around it. Engine 13 is assuming command, laying a line, and attacking from a protected position while cooling the exposed cylinders. This will be an offensive strategy from a safe distance. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: gas cylinders exposed to flame — crews stay back and cool exposures. Accountability is started at Engine 13, clear of the cylinder storage. Hold all responding units. IRIC is in place.'
  },
  {
    id: 'manufactured-home', slide: 61,
    title: 'Manufactured Home — Window Fire',
    sub: 'Manufactured home, smoke and flame at the front window',
    dispatch: 'Engine 13 dispatched: reported manufactured home fire.',
    arrival: 'You arrive first on Engine 13. A single-wide manufactured home with a carport on the left and a fenced front yard. Heavy dark smoke is boiling out of a front window near the center of the home, with fire visible in the window. The rest of the home is smoke-stained but not yet showing flame. Nobody is visible outside.',
    image: 'assets/scenarios/slide61-manufactured-home.jpg',
    imageAlt: 'Single-wide manufactured home with carport, heavy dark smoke and fire at a front window, fenced front yard.',
    building: [
      'Manufactured home, lightweight construction — fire travels fast in walls and the roof/ceiling space',
      'Large 2-story stucco house',
      'Brick church',
      'High-rise'
    ],
    fire: [
      'Nothing showing',
      'Smoke only, no fire anywhere',
      'Working fire: front room involved, heavy smoke out the window, extension risk through the whole home',
      'Fully involved — every room burning'
    ],
    life: [
      'Occupants unknown, nobody visible outside; small home, bedrooms close to the fire — search fast',
      'Confirmed empty',
      'No life hazard in manufactured homes',
      'Crowd on the roof'
    ],
    report: {
      area: ['Manufactured home, street side', 'Apartment building', 'Strip mall', 'Chemical plant'],
      occupancy: ['Small, 1 story manufactured home', 'Medium, 2 story', 'Large, 1 story', 'Large, 10 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — light smoke at the eaves', 'Working fire — front room involved, heavy smoke', 'Fully involved'],
      action: ['Assuming command, laying a line, attacking with a 1¾-inch line and starting search', 'Assuming command, holding at the fence', 'Returning all other units', 'Water can only from the street'],
      command: ['Engine 13 will have Command', 'No command on manufactured homes', 'Alarm will have Command', 'Command unnamed']
    },
    continuation: {
      safety: ['Lightweight construction — fast fire travel and early floor/roof failure; watch conditions overhead and underfoot', 'No safety concerns', 'Chemical placard', 'Basement fire'],
      accountability: ['Accountability at Engine 13 at the street', 'Accountability inside the home', 'No accountability needed', 'Accountability in the carport only'],
      resources: ['Hold all responding units — working fire, search and extension', 'Return everyone', 'Hold one engine only', 'Add units next shift'],
      iric: ['IRIC in place', 'IRIC after knockdown', 'No IRIC in manufactured homes', 'IRIC is the attack crew']
    },
    assign31: [
      'Attack the fire room, search bedrooms, backup line, ladder company for roof/ceiling and utilities',
      'All defensive from the street, no search',
      'One crew in alone, return the rest',
      'Ladder company attacks, engines watch'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear — search complete, no victims found', 'All clear from the street', 'Command, still searching bedrooms', 'All clear not needed'],
      fireControl: ['Command, fire control — main fire knocked down, checking walls and ceiling space for extension', 'Fire control with fire still out the window', 'Command, loss stopped, fire still burning', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — extension checked, overhaul underway', 'Loss stopped before entry', 'Command, loss stopped — smoke still pushing', 'Never call loss stopped here']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a small 1-story manufactured home. We have a working fire in the front room with heavy smoke showing. Engine 13 is assuming command, laying a line, attacking with a 1¾-inch line, and starting search. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: lightweight construction with fast fire travel — watch the floor and ceiling. Accountability is started at Engine 13 at the street. Hold all responding units. IRIC is in place.'
  },
  {
    id: 'retail-roof-smoke', slide: 42,
    title: 'Retail — Smoke Through the Roof',
    sub: 'Large retail store, heavy smoke from the roof',
    dispatch: 'Engine 13 dispatched: reported fire in a large retail store.',
    arrival: 'You arrive first on Engine 13. A large 1-story retail warehouse store with a big parking lot full of cars. Heavy black smoke is pouring through the roof over the front entrance area. No flame is visible from the lot. A few people are visible near the entrance and in the lot.',
    image: 'assets/scenarios/slide42-retail-roof-smoke.jpg',
    imageAlt: 'Large 1-story retail store with full parking lot, heavy black smoke pouring through the roof over the entrance.',
    building: [
      'Large 1-story retail warehouse — big open floor, high ceiling, long travel to the seat of the fire',
      '2-story apartment building',
      'Single-family house',
      'Church'
    ],
    fire: [
      'Nothing showing',
      'Smoke showing: heavy black smoke through the roof over the entrance, no flame visible — fire location and size inside unknown',
      'Working fire, flame out every window',
      'Fully involved store'
    ],
    life: [
      'Store appears open with cars in the lot — many occupants possible; evacuation and accountability of shoppers and staff come first',
      'No life hazard, store closed and empty',
      'One occupant confirmed out',
      'Life hazard only in the parking lot'
    ],
    report: {
      area: ['Large retail store, front entrance side', 'Apartment courtyard', 'House', 'Industrial yard'],
      occupancy: ['Small, 1 story', 'Medium, 1 story', 'Large, 1 story retail', 'Large, 5 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — heavy smoke through the roof', 'Working fire — flame showing at the entrance', 'Fully involved'],
      action: ['Assuming command, laying a line, evacuating the store and attacking with a 2-inch line', 'Assuming command, holding in the lot', 'Returning all other units', 'Water can at the entrance only'],
      command: ['Engine 13 will have Command', 'The store will have Command', 'No command on retail fires', 'Command unnamed']
    },
    continuation: {
      safety: ['Large open floor and high ceiling — crews can get lost far from the door; roof structure over the fire area', 'No safety concerns', 'Basement fire', 'Cylinders at the door'],
      accountability: ['Accountability at Engine 13 at the front entrance', 'Accountability deep inside the store', 'No accountability in big stores', 'Accountability in the rear lot only'],
      resources: ['Add units — large retail fire, evacuation plus interior attack', 'Return everyone', 'Hold one engine only', 'Add units after the fire is out'],
      iric: ['IRIC in place before interior crews commit', 'IRIC not needed in retail', 'IRIC after knockdown', 'IRIC is the evacuation crew']
    },
    assign31: [
      'Attack line inside, evacuation/search, backup line, ladder company to the roof to check extension and conditions',
      'All defensive from the parking lot',
      'One crew in alone, return the rest',
      'Nobody enters until the store is empty and the chief arrives'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear — store evacuated and searched', 'All clear from the parking lot', 'Command, still evacuating shoppers', 'All clear not used in stores'],
      fireControl: ['Command, fire control — main fire knocked down, checking the roof space for extension', 'Fire control with smoke still through the roof', 'Command, loss stopped, fire location unknown', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — roof space and stock areas checked, overhaul underway', 'Loss stopped before entry', 'Command, loss stopped — smoke still rising', 'Never call loss stopped at retail']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a large 1-story retail store. We have heavy black smoke showing through the roof over the entrance, no flame visible. Engine 13 is assuming command, laying a line, evacuating the store, and attacking with a 2-inch line. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: large open floor with long travel inside and fire in the roof space over crews. Accountability is started at Engine 13 at the front entrance. Add units to the assignment. IRIC is in place.'
  },
  {
    id: 'rosatis-kitchen', slide: 27,
    title: 'Rosati\u2019s Pizza — Kitchen Fire',
    sub: 'Night, commercial strip, light smoke over the roof',
    dispatch: 'Dispatched as kitchen fire at Rosati\u2019s Pizza.',
    arrival: 'You arrive first on Engine 13 at night. A 1-story commercial strip with a mostly empty parking lot. Light smoke is drifting over the roof above the restaurant unit. No flame is visible from the lot, and the storefronts are dark. Nobody is visible outside.',
    image: 'assets/scenarios/slide27-rosatis-kitchen.jpg',
    imageAlt: 'Night view of a 1-story commercial strip, light smoke drifting over the roof above a restaurant unit, empty parking lot.',
    building: [
      '1-story commercial strip, restaurant unit with a kitchen — hood/duct and cockloft over the units',
      '2-story house',
      'High-rise',
      'Manufactured home'
    ],
    fire: [
      'Nothing showing at all',
      'Smoke showing: light smoke over the roof above the restaurant, no flame visible — kitchen fire reported, extension into the duct/cockloft unknown',
      'Working fire, flame through the roof',
      'Fully involved strip'
    ],
    life: [
      'Restaurant staff may still be inside at night; neighboring units likely closed — check the restaurant first',
      'No life hazard at night',
      'Hundreds trapped inside',
      'Life hazard only in the lot'
    ],
    report: {
      area: ['Commercial strip, restaurant unit, parking-lot side', 'Apartment building', 'House', 'Church basement'],
      occupancy: ['Small, 1 story', 'Medium, 1 story commercial strip', 'Large, 2 story', 'Large, 10 story'],
      problem: ['Nothing showing, checking', 'Smoke showing — light smoke over the roof', 'Working fire — flame through the roof', 'Fully involved'],
      action: ['Assuming command, laying a line, going in with a 1¾-inch line to check the kitchen and the duct/cockloft', 'Assuming command, holding in the lot until flame shows', 'Returning all other units', 'Defensive streams over the roof'],
      command: ['Engine 13 will have Command', 'The restaurant will have Command', 'No command at night', 'Command unnamed']
    },
    continuation: {
      safety: ['Kitchen fire can extend into the hood, duct, and cockloft over neighboring units — check overhead and next door', 'No safety concerns', 'Cylinders in the lot', 'Basement fire'],
      accountability: ['Accountability at Engine 13 in the parking lot', 'Accountability in the kitchen', 'No accountability at night', 'Accountability at the rear only'],
      resources: ['Hold all responding units until the kitchen and cockloft are checked', 'Return everyone', 'Hold one engine only', 'Add units tomorrow'],
      iric: ['IRIC in place', 'IRIC after the check', 'No IRIC on kitchen fires', 'IRIC is the attack crew']
    },
    assign31: [
      'Attack/check the kitchen, search the restaurant, backup line, ladder company to the roof and cockloft over the strip',
      'All defensive from the lot',
      'One crew in alone, return the rest',
      'Nobody goes in — it is probably out'
    ],
    benchmarks: {
      allClear: ['Command, primary all clear in the restaurant', 'All clear from the lot', 'Command, still checking the kitchen', 'All clear not used at night'],
      fireControl: ['Command, fire control — kitchen fire knocked down, checking the duct and cockloft for extension', 'Fire control with smoke still over the roof', 'Command, loss stopped, kitchen unchecked', 'Fire control on arrival'],
      lossStopped: ['Command, loss stopped — duct, cockloft, and neighboring units checked', 'Loss stopped before entry', 'Command, loss stopped — smoke still drifting', 'Never call loss stopped at a restaurant']
    },
    modelReport: 'Alarm, Engine 13 is on scene of a medium 1-story commercial strip, dispatched as a kitchen fire at Rosati\u2019s Pizza. We have light smoke showing over the roof, no flame visible. Engine 13 is assuming command, laying a line, and going in with a 1¾-inch line to check the kitchen. This will be an offensive strategy. Engine 13 will have Command.',
    modelContinuation: 'Safety concern: extension into the hood, duct, and cockloft over the neighboring units. Accountability is started at Engine 13 in the parking lot. Hold all responding units until the kitchen and cockloft are checked. IRIC is in place.'
  }
];

/* Booter/probation — 3 beats only (Anthony, Dec 13, 2026):
   1. What do you see (sc.fire)  2. Where is it  3. What are you
   gonna do / what do you need from the truck. Debrief model is
   the same 3 parts; benchmarks fold into part 3. */
var SCEN_BOOTER = {
  'house-roof': {
    where: ['Upper level — roof/attic, top of the house', 'Garage only', 'Basement', 'The pickup in the driveway'],
    doNeed: ['1¾-inch line in, search — need ladders to the roof/attic and a backup line', 'Water can only, then check for extension', 'Defensive streams from the street, no search', 'Hold in the street for more units'],
    model: { see: 'Working fire — flame through the roof, heavy black smoke.', where: 'Upper level, roof/attic of a large 2-story house.', doNeed: 'Attack with a 1¾-inch line, search, ladders to the roof/attic, backup line. Primary all clear, fire control, check attic and rooms below for extension, loss stopped.' }
  },
  'apartment': {
    where: ['First-floor unit/patio, extending to the second floor above', 'Roof only, no unit involved', 'Parking lot', 'Every unit in the building'],
    doNeed: ['1¾-inch line into the fire unit, search fire unit and unit above — need ladders and a backup line', 'Water can only from the patio', 'Defensive only, no entry into any unit', 'Return the balance, one engine has it'],
    model: { see: 'Working fire — flame out of the first floor, licking up past the second-floor window, black smoke at the roofline.', where: 'First-floor unit, extending to the unit above and toward the attic.', doNeed: 'Attack with a 1¾-inch line, search the fire unit and the unit above, ladders and backup line. Primary all clear, fire control, check unit above and common attic for extension, loss stopped.' }
  },
  'highrise': {
    where: ['Upper floors, upper-left side — fire floor unknown', 'Ground-floor restaurant', 'Parking areas in front', 'Whole building, every floor'],
    doNeed: ['Crews up to find the fire floor, search/evacuate above — need ladders, backup line, more units', 'Attack from the street with a handline', 'Water can up the stairs, no line', 'Wait at the curb for the chief'],
    model: { see: 'Smoke showing — heavy black smoke from the upper floors, no flame visible.', where: 'Upper-left floors of a large high-rise; fire floor unknown until crews get up there.', doNeed: 'Crews up to locate the fire floor, search/evacuation above, backup line, add units. Primary all clear, fire control, check floors above for extension, loss stopped.' }
  },
  'strip-mall': {
    where: ['Center storefront, through the roof above it', 'Dumpster out back', 'Every storefront in the mall', 'Cars in front of the shops'],
    doNeed: ['2-inch line into the fire unit, check both neighboring shops — need ladders to the roof/cockloft and a backup line', 'Water can only', 'Defensive streams from the lot, no entry', 'Hold in the parking lot'],
    model: { see: 'Working fire — heavy black smoke boiling out of a center storefront and through the roof.', where: 'Center unit of a 1-story strip mall, cockloft over all units.', doNeed: 'Attack with a 2-inch line, check both neighboring shops, ladders to the roof/cockloft, backup line. Primary all clear, fire control, check cockloft and exposures for extension, loss stopped.' }
  },
  'chemical': {
    where: ['Over and behind the chemical building — source unknown', 'Front windows, flame showing', 'Cars parked in front', 'Whole building fully involved'],
    doNeed: ['Hold crews out, identify the product, evacuate — need hazmat and a backup line ready', 'Rush in with a 1¾-inch line', 'Water can inside', 'Defensive streams into the building, no identification'],
    model: { see: 'Smoke showing — greenish smoke, no flame visible, NFPA diamond on the wall.', where: 'Over and behind a 1-story chemical company; product and source unknown.', doNeed: 'Hold crews out upwind until the product is identified, evacuate, hazmat and backup line ready. No entry until identified.' }
  },
  'nothing-showing': {
    where: ['Inside — nothing showing from the front, has to be found', 'Through the roof', 'Every door, smoke showing', 'Parking lot cones'],
    doNeed: ['Go in and look inside with the water can — need a line ready and ladders to check the roof/other sides', '2-inch line flowing into the entrance', 'Defensive streams from the lot', 'Return all units before checking'],
    model: { see: 'Nothing showing — no smoke, no flame from the front.', where: 'Large 1-story commercial building; problem, if any, is inside.', doNeed: 'Go in to investigate with the water can, line ready behind us, check roof and other sides, then check for extension. Primary all clear, loss stopped.' }
  },
  'smoke-only-house': {
    where: ['Behind the roofline near the front entry — inside or attic, unknown', 'Garage doors only', 'Cars in the driveway', 'Whole house fully involved'],
    doNeed: ['1¾-inch line in to find and hit it, search — need ladders to check the roof/attic and a backup line', 'Water can only, no line laid', 'Wait for flame to show', 'Defensive only from the street'],
    model: { see: 'Smoke showing — heavy dark smoke column behind the roofline, no flame visible.', where: '1-story flat-roof house; fire inside or in the attic, location unknown.', doNeed: 'Attack with a 1¾-inch line, search, ladders to the roof/attic, backup line. Primary all clear, fire control, check attic for extension, loss stopped.' }
  },
  'church-basement': {
    where: ['Basement — smoke pushing from the below-grade entrance', 'Sanctuary, flame through the roof', 'Tower', 'Whole church fully involved'],
    doNeed: ['1¾-inch line to the basement, search the main floor — need ladders for ventilation and a backup line', 'Crews across the sanctuary floor without checking below', 'Water can at the basement door only', 'Defensive only from the street'],
    model: { see: 'Smoke showing — dark smoke pushing from the basement entrance, no flame visible.', where: 'Basement of a large brick church, below the sanctuary floor.', doNeed: 'Attack the basement with a 1¾-inch line, search the main floor, ladders for ventilation, backup line. Primary all clear, fire control, check sanctuary floor and above for extension, loss stopped.' }
  },
  'dumpster-cylinders': {
    where: ['Dumpster in the yard, gas cylinders stored all around it', 'Warehouse fully involved', 'Inside a building, nothing showing', 'Parking lot, smoke only'],
    doNeed: ['Line from a protected position, cool the exposed cylinders — need a backup line, elevated stream if needed', 'Walk up with the water can', 'Move the cylinders by hand first', 'Let it burn, nobody watching the cylinders'],
    model: { see: 'Working fire — dumpster fully involved, flame and heavy black smoke.', where: 'Industrial yard, dozens of gas cylinders a few feet from the fire.', doNeed: 'Attack from a protected position, cool exposed cylinders, backup line. Fire control, check cylinders and yard for extension, loss stopped.' }
  },
  'manufactured-home': {
    where: ['Front room — smoke and fire at the front window', 'Carport only', 'Fenced front yard', 'Every room burning'],
    doNeed: ['1¾-inch line into the fire room, search bedrooms — need ladders and a backup line', 'Water can only from the street', 'Hold at the fence', 'Defensive only, no search'],
    model: { see: 'Working fire — heavy dark smoke boiling out of a front window, fire visible in the window.', where: 'Front room of a single-wide manufactured home.', doNeed: 'Attack with a 1¾-inch line, search bedrooms, ladders and backup line. Primary all clear, fire control, check ceiling and rest of the home for extension, loss stopped.' }
  },
  'retail-roof-smoke': {
    where: ['Through the roof over the front entrance — fire inside, location unknown', 'Parking lot cars', 'Every window, flame showing', 'Whole store fully involved'],
    doNeed: ['Evacuate the store, 2-inch line in — need ladders to the roof and a backup line, add units', 'Water can at the entrance only', 'Defensive streams from the lot', 'Hold in the lot'],
    model: { see: 'Smoke showing — heavy black smoke through the roof over the entrance, no flame visible.', where: 'Large 1-story retail store; fire location and size inside unknown.', doNeed: 'Evacuate, attack with a 2-inch line, ladders to the roof, backup line, add units. Primary all clear, fire control, check roof space for extension, loss stopped.' }
  },
  'rosatis-kitchen': {
    where: ['Over the roof above the restaurant — kitchen, duct/cockloft unknown', 'Whole strip fully involved', 'Parking lot', 'Flame through the roof'],
    doNeed: ['1¾-inch line in to check the kitchen and duct/cockloft — need ladders to the roof and a backup line', 'Hold in the lot until flame shows', 'Defensive streams over the roof', 'Nobody goes in — probably out'],
    model: { see: 'Smoke showing — light smoke over the roof above the restaurant, no flame visible, night.', where: 'Kitchen of the restaurant unit in a 1-story strip; extension into duct/cockloft unknown.', doNeed: 'Go in with a 1¾-inch line, check kitchen, hood, duct and cockloft, ladders to the roof, backup line. Primary all clear, fire control, check cockloft over neighboring units for extension, loss stopped.' }
  }
};
SCENARIOS.forEach(function (sc) { sc.booter = SCEN_BOOTER[sc.id]; });
