import type { Unit } from '../types'
import { inp, lesson, mc, pair, seq, unit } from './build'

/** Lessons 7 to 10 and beyond for the first group of courses. Keyed by course id. */
export const MORE1: Record<string, Unit[]> = {
  english: [
    unit('en-more', 'Writing well', 'Punctuation, sentences and word building', [
      lesson(
        'en2-punct',
        'Punctuation that matters',
        ['An apostrophe shows possession (the learner’s book) or a missing letter (it’s = it is).', 'A comma separates items in a list and marks off extra information. A colon introduces a list or explanation. A semicolon joins two closely related complete sentences.', 'In direct speech the spoken words sit inside quotation marks, and a comma comes before them: She said, “I am ready.”', 'Its (no apostrophe) means belonging to it. It’s always means it is or it has.'],
        [
          mc('Which phrase shows that the book belongs to ONE learner?', ['the learner’s book', 'the learners book', 'the learners’ book', 'the learner books'], 'The apostrophe goes before the s for one owner.'),
          mc('"It’s" is short for…', ['it is or it has', 'belonging to it', 'its own', 'it was only'], 'Its with no apostrophe shows possession.'),
          mc('Which mark introduces a list?', ['a colon (:)', 'a full stop (.)', 'a comma (,)', 'an exclamation mark (!)'], 'You will need: pens, paper and a ruler.'),
          mc('A semicolon joins…', ['two closely related complete sentences', 'a sentence and a fragment', 'a name and a title', 'two single words'], 'I was tired; I kept studying.'),
          mc('Which sentence is punctuated correctly?', ['He asked, “Are you coming?”', 'He asked “are you coming”?', 'He asked. “Are you coming?”', 'He asked: are you coming.'], 'A comma before the quotation, and the question mark sits inside the quotation marks.'),
        ],
      ),
      lesson(
        'en2-sentence',
        'Sentence structure',
        ['A clause has a subject and a verb. A simple sentence has one clause: The cat sat.', 'A compound sentence joins two main clauses with a conjunction such as and, but or so: I studied, and she slept.', 'A complex sentence has a main clause and a subordinate clause that cannot stand alone: Because it rained, we stayed inside.', 'Subordinating conjunctions include because, although, when, if and since.'],
        [
          pair('Match the sentence to its type', [['The dog barked.', 'simple'], ['I was tired, but I kept studying.', 'compound'], ['Because it rained, we stayed in.', 'complex']], 'Count the clauses and look at how they join.'),
          inp('Type the conjunction in: I was tired, but I kept studying.', ['but'], '"But" joins two main clauses, so the sentence is compound.'),
          mc('A subordinate clause…', ['cannot stand alone as a sentence', 'always starts a paragraph', 'has no verb', 'is always a question'], '"Because it rained" is not a complete thought by itself.'),
          mc('Which word is a subordinating conjunction?', ['although', 'and', 'but', 'or'], 'Although, because, when, if and since start subordinate clauses.'),
          mc('The subject of "The learners wrote the test" is…', ['the learners', 'wrote', 'the test', 'wrote the test'], 'The subject is who or what does the action.'),
        ],
      ),
      lesson(
        'en2-affix',
        'Prefixes, suffixes and word roots',
        ['A prefix goes at the start of a word and changes its meaning: un-happy, re-write, dis-agree, pre-view.', 'A suffix goes at the end and often changes the word class: help → helpful, help → helpless, kind → kindness.', 'Knowing common prefixes and roots helps you work out new words.', 'anti- means against, mis- means wrongly, pre- means before, re- means again.'],
        [
          pair('Match the prefix to its meaning', [['re-', 'again'], ['pre-', 'before'], ['mis-', 'wrongly'], ['anti-', 'against']], 'Use these to decode unfamiliar words.'),
          inp('Add a prefix to "agree" to make its opposite', ['disagree'], 'dis- reverses the meaning.'),
          mc('What does the suffix -less mean?', ['without', 'full of', 'again', 'before'], 'Hopeless means without hope.'),
          mc('Which suffix turns "kind" into a noun?', ['-ness', '-ful', '-less', '-ly'], 'Kind → kindness.'),
          mc('"Misspell" means to…', ['spell wrongly', 'spell again', 'spell before', 'spell against'], 'mis- means wrongly.'),
        ],
      ),
    ]),
  ],

  mathlit: [
    unit('ml-more', 'Going further', 'Budgets, money abroad, chance and plans', [
      lesson(
        'ml-budget',
        'Budgets',
        ['A budget compares income (money in) with expenses (money out) over a period.', 'Fixed expenses stay the same (rent, school fees). Variable expenses change (food, airtime, transport).', 'Balance = total income − total expenses. A negative balance means you are spending more than you earn.', 'Percentage of income spent on an item = item ÷ income × 100.'],
        [
          inp('Income is R5 000 and expenses are R4 200. What is the balance? (number only)', ['800', 'R800'], '5 000 − 4 200 = 800.', { numeric: true }),
          mc('Which is a fixed expense?', ['Rent', 'Airtime', 'Groceries', 'Takeaways'], 'Rent is the same every month.'),
          inp('Rent is R1 500 and income is R6 000. What percentage of income goes on rent? (number only)', ['25'], '1 500 ÷ 6 000 × 100 = 25.', { numeric: true }),
          mc('A budget with a negative balance means…', ['expenses are greater than income', 'income is greater than expenses', 'the budget is balanced', 'there are no expenses'], 'You would need to cut costs or earn more.'),
          mc('What is a good first step if expenses are too high?', ['Cut variable expenses', 'Stop paying rent', 'Borrow to cover it every month', 'Ignore the budget'], 'Variable expenses are easiest to reduce.'),
        ],
      ),
      lesson(
        'ml-exchange',
        'Exchange rates and travel',
        ['An exchange rate tells you how much of one currency you get for another, e.g. R18 = $1.', 'To change rand into dollars, divide by the rate. To change dollars into rand, multiply by the rate.', 'When the rand weakens, you need more rand for each dollar.', 'Banks and exchange bureaus charge commission, a percentage or fee for the service.'],
        [
          inp('R18 = $1. How many rand do you need for $20? (number only)', ['360', 'R360'], '20 × 18 = 360.', { numeric: true }),
          inp('R18 = $1. How many dollars is R450? (number only)', ['25', '$25'], '450 ÷ 18 = 25.', { numeric: true }),
          mc('The exchange rate changes from R18 to R19 per dollar. The rand has…', ['weakened', 'strengthened', 'stayed the same', 'been replaced'], 'You need more rand for one dollar.'),
          inp('A bureau charges 2% commission on R1 000. How much is the commission? (number only)', ['20', 'R20'], '1 000 × 0.02 = 20.', { numeric: true }),
          mc('A weaker rand makes imported goods…', ['more expensive', 'cheaper', 'free', 'unchanged'], 'Importers pay more rand for the same dollars.'),
        ],
      ),
      lesson(
        'ml-prob',
        'Probability',
        ['Probability = number of favourable outcomes ÷ total number of outcomes.', 'It is a number from 0 (impossible) to 1 (certain). It can also be written as a fraction or percentage.', 'The probability of an event NOT happening = 1 − the probability that it does.', 'Expected number = probability × number of trials.'],
        [
          inp('A bag has 3 red and 7 blue counters. What is P(red) as a decimal?', ['0.3', '3/10'], '3 ÷ 10 = 0.3.', { numeric: true }),
          mc('A probability of 0 means the event is…', ['impossible', 'certain', 'likely', 'equally likely'], '1 means certain.'),
          inp('There is a 0.35 chance of rain. What is the chance it does NOT rain?', ['0.65', '65/100'], '1 − 0.35 = 0.65.', { numeric: true }),
          inp('You roll a fair die 60 times. About how many sixes do you expect?', ['10'], '1/6 × 60 = 10.', { numeric: true }),
          mc('Which cannot be a probability?', ['1.4', '0.5', '0', '1'], 'A probability is never more than 1.'),
        ],
      ),
      lesson(
        'ml-maps',
        'Maps, plans and scale',
        ['A scale such as 1 : 200 means 1 cm on the plan is 200 cm (2 m) in real life.', 'Real length = plan length × scale. Plan length = real length ÷ scale.', 'Compass directions: N, NE, E, SE, S, SW, W, NW. The opposite of north-east is south-west.', 'A grid reference uses a letter and a number to find a block on a map.'],
        [
          inp('The scale is 1 : 200. A wall is 5 cm long on the plan. How long is it in real life, in metres?', ['10'], '5 × 200 = 1 000 cm = 10 m.', { numeric: true }),
          inp('The scale is 1 : 100. A room is 4 m long. How long is it on the plan, in cm?', ['4'], '400 cm ÷ 100 = 4 cm.', { numeric: true }),
          mc('What is the opposite direction of north-east?', ['South-west', 'South-east', 'North-west', 'West'], 'Directly opposite.'),
          mc('On a map with scale 1 : 50 000, 1 cm represents…', ['500 m', '50 m', '5 km', '50 km'], '50 000 cm = 500 m.'),
          mc('What does a grid reference such as C4 tell you?', ['Which block of the map to look in', 'The scale of the map', 'The distance travelled', 'The height of the land'], 'Letter for the column, number for the row.'),
        ],
      ),
    ]),
  ],

  physci: [
    unit('ps-more', 'Going further', 'Energy, momentum, bonding and acids', [
      lesson(
        'ps-energy',
        'Work, energy and power',
        ['Work is done when a force moves an object: W = F × Δx (in joules).', 'Gravitational potential energy: Ep = mgh. Kinetic energy: Ek = ½mv².', 'Power is the rate of doing work: P = W ÷ Δt (in watts).', 'Energy is never created or destroyed. It changes form (conservation of energy).'],
        [
          inp('A 10 N force moves a box 3 m. How much work is done in joules?', ['30'], 'W = F × Δx = 10 × 3.', { numeric: true }),
          inp('What is the potential energy of a 2 kg book 5 m above the ground? (g = 9.8, answer in J)', ['98'], 'Ep = mgh = 2 × 9.8 × 5.', { numeric: true }),
          inp('What is the kinetic energy of a 4 kg trolley moving at 3 m/s, in joules?', ['18'], 'Ek = ½ × 4 × 3² = 18.', { numeric: true }),
          inp('A machine does 600 J of work in 30 s. What is its power in watts?', ['20'], 'P = W ÷ t = 600 ÷ 30.', { numeric: true }),
          mc('What is the unit of power?', ['watt (W)', 'joule (J)', 'newton (N)', 'pascal (Pa)'], '1 watt = 1 joule per second.'),
        ],
      ),
      lesson(
        'ps-momentum',
        'Momentum and impulse',
        ['Momentum p = m × v. It is a vector, measured in kg·m·s⁻¹.', 'Impulse = FnetΔt = Δp. A bigger force over a longer time gives a bigger change in momentum.', 'In a closed system, total momentum before a collision equals total momentum after it.', 'Airbags and crumple zones increase the time of impact, so the force on the passengers is smaller.'],
        [
          inp('A 1 200 kg car moves at 20 m/s. What is its momentum in kg·m/s?', ['24000', '24 000'], 'p = mv = 1 200 × 20.', { numeric: true }),
          inp('A net force of 10 N acts for 3 s. What is the change in momentum in kg·m/s?', ['30'], 'Δp = FΔt = 10 × 3.', { numeric: true }),
          mc('Why do airbags reduce injuries?', ['They increase the time of impact so the force is smaller', 'They increase the momentum', 'They reduce the car’s mass', 'They stop the car instantly'], 'Same change in momentum over a longer time means a smaller force.'),
          mc('In an isolated system, total momentum is…', ['conserved', 'always zero', 'always doubled', 'lost as heat'], 'Total momentum before = total momentum after.'),
          mc('Momentum is a…', ['vector', 'scalar', 'unit', 'constant'], 'It has a direction, the same as the velocity.'),
        ],
      ),
      lesson(
        'ps-bonding',
        'Chemical bonding',
        ['Ionic bond: electrons are transferred from a metal to a non-metal, forming ions that attract each other (NaCl).', 'Covalent bond: atoms share electrons (H₂O, CO₂, O₂).', 'Metallic bond: positive metal ions sit in a sea of free electrons, so metals conduct electricity.', 'Atoms bond to get a full outer shell of electrons, like a noble gas.'],
        [
          pair('Match the substance to its bonding', [['NaCl', 'ionic'], ['H₂O', 'covalent'], ['Copper', 'metallic']], 'Metal + non-metal: ionic. Non-metals sharing: covalent.'),
          mc('In an ionic bond, electrons are…', ['transferred', 'shared equally', 'destroyed', 'free in a sea'], 'The metal loses electrons and the non-metal gains them.'),
          mc('Why do metals conduct electricity?', ['They have free electrons', 'They have no electrons', 'They contain ions that cannot move', 'They are shiny'], 'The sea of delocalised electrons carries charge.'),
          mc('How many electrons are in the outer shell of a noble gas atom such as neon?', ['8', '2', '1', '4'], 'A full outer shell makes it unreactive (helium has 2).'),
          mc('Which bond forms between two chlorine atoms in Cl₂?', ['Covalent', 'Ionic', 'Metallic', 'None'], 'Two non-metals share a pair of electrons.'),
        ],
      ),
      lesson(
        'ps-acids',
        'Acids and bases',
        ['Acids have a pH below 7, bases above 7, and neutral substances are at 7.', 'Acids give H⁺ ions in water; bases give OH⁻ ions.', 'Neutralisation: acid + base → salt + water.', 'Litmus paper turns red in acid and blue in base. Universal indicator shows the pH on a colour scale.'],
        [
          mc('A solution has pH 3. It is…', ['an acid', 'a base', 'neutral', 'a salt'], 'Below 7 is acidic.'),
          mc('What are the products of neutralising an acid with a base?', ['A salt and water', 'Only water', 'A gas and a metal', 'Two acids'], 'HCl + NaOH → NaCl + H₂O.'),
          mc('Which colour does blue litmus turn in an acid?', ['Red', 'Blue', 'Green', 'It stays colourless'], 'Acid turns litmus red.'),
          mc('Which of these is a base?', ['Sodium hydroxide (NaOH)', 'Hydrochloric acid (HCl)', 'Sulfuric acid (H₂SO₄)', 'Vinegar'], 'NaOH is a strong base.'),
          inp('What is the pH of a neutral solution?', ['7'], 'Pure water is neutral at pH 7.', { numeric: true }),
        ],
      ),
    ]),
  ],

  lifesci: [
    unit('ls-more', 'Going further', 'Ecosystems, nerves, hormones and reproduction', [
      lesson(
        'ls-eco',
        'Ecosystems and food chains',
        ['An ecosystem is the living (biotic) and non-living (abiotic) things in an area and how they interact.', 'Producers (plants) make food by photosynthesis. Consumers eat other organisms. Decomposers break down dead material and return nutrients to the soil.', 'In a food chain the arrow points to the organism that eats: grass → grasshopper → frog → snake.', 'Only about 10% of the energy is passed on at each step, so food chains are short.'],
        [
          seq('Put this food chain in order, starting with the producer', ['Grass', 'Grasshopper', 'Frog', 'Snake'], 'Arrows point from the food to the eater.'),
          mc('Which of these is an abiotic factor?', ['Temperature', 'A tree', 'A bacterium', 'A fish'], 'Abiotic means non-living: temperature, water, light, soil.'),
          mc('Decomposers…', ['break down dead material and release nutrients', 'make food from sunlight', 'only eat living animals', 'are always large animals'], 'Fungi and bacteria recycle nutrients.'),
          mc('Why are food chains usually short?', ['Energy is lost at each step', 'Animals do not eat plants', 'There are too many producers', 'Decomposers use all the energy'], 'Only about 10% is passed on.'),
          mc('Which organism is the producer in a pond food chain?', ['Algae', 'Fish', 'Heron', 'Frog'], 'Algae photosynthesise.'),
        ],
      ),
      lesson(
        'ls-nerves',
        'The nervous system',
        ['The central nervous system (CNS) is the brain and spinal cord. Nerves carry impulses to and from the body.', 'A neuron has a cell body, dendrites that receive impulses and an axon that carries them away.', 'A reflex action is fast and automatic. Path: stimulus → receptor → sensory neuron → CNS → motor neuron → effector → response.', 'Sensory neurons carry impulses to the CNS; motor neurons carry them away to muscles or glands.'],
        [
          seq('Put the reflex arc in order', ['Stimulus', 'Receptor', 'Sensory neuron', 'Spinal cord (CNS)', 'Motor neuron', 'Effector (muscle)'], 'Stimulus to response.'),
          mc('The central nervous system consists of…', ['the brain and spinal cord', 'the brain and nerves', 'the heart and lungs', 'all the nerves'], 'The CNS is the control centre.'),
          mc('Which neuron carries impulses TO the CNS?', ['Sensory neuron', 'Motor neuron', 'Effector', 'Receptor'], 'Sensory neurons bring information in.'),
          mc('You pull your hand away from a hot stove. This is…', ['a reflex action', 'a voluntary action', 'a hormone response', 'digestion'], 'It is fast and does not wait for the brain.'),
          mc('Which part of a neuron receives impulses?', ['Dendrites', 'Axon', 'Nucleus', 'Muscle'], 'Dendrites receive; the axon sends.'),
        ],
      ),
      lesson(
        'ls-hormones',
        'Hormones and homeostasis',
        ['Hormones are chemical messengers made in glands and carried in the blood. Their effects are slower but last longer than nerve impulses.', 'Homeostasis keeps the internal environment steady (temperature, blood glucose, water).', 'Negative feedback: a change is detected and the response reverses it.', 'After a meal, the pancreas releases insulin, which lowers blood glucose. Glucagon raises it when it is too low.'],
        [
          mc('Which hormone lowers blood glucose?', ['Insulin', 'Glucagon', 'Adrenaline', 'Oestrogen'], 'Insulin helps cells take up glucose.'),
          mc('Hormones travel in the…', ['blood', 'neurons', 'bones', 'lymph only'], 'They act on target organs.'),
          mc('Homeostasis means…', ['keeping the internal environment steady', 'growing quickly', 'making new cells', 'digesting food'], 'It keeps conditions within a narrow range.'),
          mc('You get too hot and start to sweat. This is an example of…', ['negative feedback', 'positive feedback', 'a reflex arc only', 'diabetes'], 'Sweating cools the body and reverses the change.'),
          mc('Which organ releases insulin?', ['Pancreas', 'Liver', 'Kidney', 'Stomach'], 'The pancreas controls blood glucose.'),
        ],
      ),
      lesson(
        'ls-repro',
        'Human reproduction',
        ['Gametes are sex cells: sperm from the testes and ova (egg cells) from the ovaries. Each has half the chromosomes (23).', 'Fertilisation, when a sperm joins an ovum, normally happens in the oviduct and makes a zygote with 46 chromosomes.', 'The embryo implants in the uterus lining. The placenta passes oxygen and nutrients to the baby and takes waste away.', 'Ovulation, the release of an ovum, happens about halfway through a 28-day menstrual cycle.'],
        [
          mc('Where does fertilisation normally take place?', ['In the oviduct', 'In the uterus', 'In the ovary', 'In the vagina'], 'The zygote then travels to the uterus.'),
          mc('How many chromosomes does a zygote have?', ['46', '23', '92', '12'], '23 from the sperm plus 23 from the ovum.'),
          mc('What does the placenta do?', ['Passes oxygen and nutrients to the baby and removes waste', 'Makes the ovum', 'Produces sperm', 'Protects the ovary'], 'Mother and baby blood do not mix, but substances diffuse across.'),
          mc('Ovulation is the release of…', ['an ovum from the ovary', 'sperm from the testes', 'the placenta', 'the zygote'], 'About day 14 of a 28-day cycle.'),
          pair('Match the structure to its job', [['Testes', 'make sperm'], ['Ovaries', 'make ova'], ['Uterus', 'where the embryo develops']], 'Each has a clear function.'),
        ],
      ),
    ]),
  ],

  geography: [
    unit('geo-more', 'Going further', 'Plate tectonics, population, water and GIS', [
      lesson(
        'geo-tectonics',
        'Plate tectonics',
        ['The Earth has a crust, a mantle and a core. The crust is broken into tectonic plates that move slowly on the mantle.', 'Divergent boundaries: plates move apart (the Mid-Atlantic Ridge). Convergent: plates collide (the Himalayas, the Andes). Transform: plates slide past each other (the San Andreas Fault).', 'Earthquakes and volcanoes are common at plate boundaries, such as the Pacific "Ring of Fire".', 'Earthquakes are measured with a seismograph. South Africa is in the middle of a plate, so big earthquakes are rare.'],
        [
          pair('Match the boundary to its movement', [['Divergent', 'plates move apart'], ['Convergent', 'plates move together'], ['Transform', 'plates slide past each other']], 'Learn one example of each.'),
          mc('Which instrument measures earthquakes?', ['Seismograph', 'Barometer', 'Anemometer', 'Hygrometer'], 'It records ground movement.'),
          mc('Why is South Africa rarely hit by large earthquakes?', ['It is far from plate boundaries', 'It has no crust', 'It sits on a divergent boundary', 'The rock is too soft'], 'It is in the interior of the African Plate.'),
          mc('Mountains such as the Himalayas formed at a…', ['convergent boundary', 'divergent boundary', 'transform boundary', 'hotspot only'], 'Collision pushes the crust upward.'),
          mc('The Ring of Fire is a belt of earthquakes and volcanoes around the…', ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'], 'Many plates meet there.'),
        ],
      ),
      lesson(
        'geo-population',
        'Population geography',
        ['Birth rate and death rate are the number of births and deaths per 1 000 people per year. Natural increase = birth rate − death rate.', 'Population density = number of people ÷ area (people per km²).', 'A population pyramid shows age and sex. A wide base means many young people and high birth rates.', 'A census counts everyone in a country, normally every ten years.'],
        [
          inp('The birth rate is 25 and the death rate is 10 per 1 000. What is the natural increase per 1 000?', ['15'], '25 − 10.', { numeric: true }),
          inp('A region has 60 000 people on 200 km². What is the density in people per km²?', ['300'], '60 000 ÷ 200.', { numeric: true }),
          mc('A population pyramid with a very wide base shows…', ['a young population with high birth rates', 'an ageing population', 'no births', 'equal numbers of all ages'], 'Many children and fewer old people.'),
          mc('What is a census?', ['A count of all the people in a country', 'A kind of tax', 'A weather survey', 'A type of map'], 'South Africa holds one about every ten years.'),
          mc('Dependency ratio compares…', ['people who depend on others (young and old) to working-age people', 'births to deaths', 'urban to rural people', 'men to women'], 'A high ratio puts pressure on workers.'),
        ],
      ),
      lesson(
        'geo-water',
        'Water and sustainable use',
        ['Renewable resources can be replaced naturally (water, wind, sun). Non-renewable resources run out (coal, oil).', 'South Africa is a water-scarce country with uneven rain: the east is wetter and the west is drier.', 'Sustainable use meets today’s needs without harming the future: saving water, recycling, and protecting catchments.', 'Cape Town’s 2018 "Day Zero" drought showed how quickly a city can run short of water.'],
        [
          mc('Which resource is non-renewable?', ['Coal', 'Wind', 'Sunlight', 'Rainwater'], 'Fossil fuels take millions of years to form.'),
          mc('Sustainable use means…', ['meeting present needs without harming the future', 'using as much as possible now', 'never using resources', 'only using money'], 'It protects resources for later generations.'),
          mc('Which action saves water at home?', ['Fixing leaking taps', 'Leaving taps running', 'Watering the garden at midday', 'Washing the car every day'], 'Leaks waste litres every day.'),
          mc('A catchment area is…', ['the land that collects rainwater for a river or dam', 'a type of dam wall', 'a pipeline', 'a map symbol'], 'Protecting it keeps the water clean.'),
          mc('South Africa’s rainfall is…', ['uneven, wetter in the east and drier in the west', 'the same everywhere', 'highest in the Northern Cape', 'only in winter everywhere'], 'This is why water has to be moved between regions.'),
        ],
      ),
      lesson(
        'geo-gis',
        'GIS and remote sensing',
        ['GIS (Geographic Information System) stores map data in layers, such as roads, rivers and buildings, so they can be analysed together.', 'Remote sensing collects information from a distance, for example from satellites or aerial photographs.', 'GPS uses satellites to find your exact position on Earth.', 'Uses include planning towns, tracking floods and fires, and monitoring crops.'],
        [
          mc('A GIS stores information as…', ['layers that can be combined', 'a single photograph', 'a written list only', 'a weather chart'], 'Each layer shows one type of feature.'),
          mc('Which is an example of remote sensing?', ['A satellite image of a flood', 'Walking a field with a notebook', 'Measuring a room with a tape', 'Reading a newspaper'], 'Information gathered without being there.'),
          mc('What does GPS do?', ['Finds your position using satellites', 'Draws contour lines', 'Measures rainfall', 'Prints maps'], 'GPS = Global Positioning System.'),
          mc('How can GIS help a municipality?', ['By showing where to build roads or clinics', 'By changing the weather', 'By printing money', 'By removing the need for maps'], 'Layers show where people, roads and services are.'),
          mc('What is a major advantage of satellite images?', ['They cover large areas and can be repeated over time', 'They show tiny details of a single room', 'They are always colour-free', 'They never need computers'], 'They let you see change across time.'),
        ],
      ),
    ]),
  ],
}
