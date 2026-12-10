// P.4 Passive Voice Practice - Rich Curated Grammar Data & Passages
// Designed specifically for HK Primary 4 Passive Voice (Simple Present & Simple Past)

window.PASSIVE_DATA = (function () {
  // 65+ P.4 essential verbs (regular, CVC doubling, and irregular)
  const VERBS = [
    // Irregulars (high-frequency P.4)
    { base: 'give', s: 'gives', past: 'gave', pp: 'given', type: 'irregular', tip: 'give → gave → given' },
    { base: 'bring', s: 'brings', past: 'brought', pp: 'brought', type: 'irregular', tip: 'bring → brought → brought' },
    { base: 'tell', s: 'tells', past: 'told', pp: 'told', type: 'irregular', tip: 'tell → told → told' },
    { base: 'make', s: 'makes', past: 'made', pp: 'made', type: 'irregular', tip: 'make → made → made' },
    { base: 'write', s: 'writes', past: 'wrote', pp: 'written', type: 'irregular', tip: 'write → wrote → written (double t!)' },
    { base: 'eat', s: 'eats', past: 'ate', pp: 'eaten', type: 'irregular', tip: 'eat → ate → eaten' },
    { base: 'take', s: 'takes', past: 'took', pp: 'taken', type: 'irregular', tip: 'take → took → taken' },
    { base: 'see', s: 'sees', past: 'saw', pp: 'seen', type: 'irregular', tip: 'see → saw → seen' },
    { base: 'break', s: 'breaks', past: 'broke', pp: 'broken', type: 'irregular', tip: 'break → broke → broken' },
    { base: 'draw', s: 'draws', past: 'drew', pp: 'drawn', type: 'irregular', tip: 'draw → drew → drawn' },
    { base: 'buy', s: 'buys', past: 'bought', pp: 'bought', type: 'irregular', tip: 'buy → bought → bought' },
    { base: 'catch', s: 'catches', past: 'caught', pp: 'caught', type: 'irregular', tip: 'catch → caught → caught' },
    { base: 'teach', s: 'teaches', past: 'taught', pp: 'taught', type: 'irregular', tip: 'teach → taught → taught' },
    { base: 'choose', s: 'chooses', past: 'chose', pp: 'chosen', type: 'irregular', tip: 'choose → chose → chosen' },
    { base: 'steal', s: 'steals', past: 'stole', pp: 'stolen', type: 'irregular', tip: 'steal → stole → stolen' },
    { base: 'speak', s: 'speaks', past: 'spoke', pp: 'spoken', type: 'irregular', tip: 'speak → spoke → spoken' },
    { base: 'sing', s: 'sings', past: 'sang', pp: 'sung', type: 'irregular', tip: 'sing → sang → sung' },
    { base: 'drink', s: 'drinks', past: 'drank', pp: 'drunk', type: 'irregular', tip: 'drink → drank → drunk' },
    { base: 'drive', s: 'drives', past: 'drove', pp: 'driven', type: 'irregular', tip: 'drive → drove → driven' },
    { base: 'ride', s: 'rides', past: 'rode', pp: 'ridden', type: 'irregular', tip: 'ride → rode → ridden (double d!)' },
    { base: 'fly', s: 'flies', past: 'flew', pp: 'flown', type: 'irregular', tip: 'fly → flew → flown' },
    { base: 'grow', s: 'grows', past: 'grew', pp: 'grown', type: 'irregular', tip: 'grow → grew → grown' },
    { base: 'know', s: 'knows', past: 'knew', pp: 'known', type: 'irregular', tip: 'know → knew → known' },
    { base: 'throw', s: 'throws', past: 'threw', pp: 'thrown', type: 'irregular', tip: 'throw → threw → thrown' },
    { base: 'blow', s: 'blows', past: 'blew', pp: 'blown', type: 'irregular', tip: 'blow → blew → blown' },
    { base: 'wear', s: 'wears', past: 'wore', pp: 'worn', type: 'irregular', tip: 'wear → wore → worn' },
    { base: 'tear', s: 'tears', past: 'tore', pp: 'torn', type: 'irregular', tip: 'tear → tore → torn' },
    { base: 'hide', s: 'hides', past: 'hid', pp: 'hidden', type: 'irregular', tip: 'hide → hid → hidden (double d!)' },
    { base: 'bite', s: 'bites', past: 'bit', pp: 'bitten', type: 'irregular', tip: 'bite → bit → bitten (double t!)' },
    { base: 'forget', s: 'forgets', past: 'forgot', pp: 'forgotten', type: 'irregular', tip: 'forget → forgot → forgotten' },
    { base: 'freeze', s: 'freezes', past: 'froze', pp: 'frozen', type: 'irregular', tip: 'freeze → froze → frozen' },
    { base: 'wake', s: 'wakes', past: 'woke', pp: 'woken', type: 'irregular', tip: 'wake → woke → woken' },
    { base: 'send', s: 'sends', past: 'sent', pp: 'sent', type: 'irregular', tip: 'send → sent → sent' },
    { base: 'build', s: 'builds', past: 'built', pp: 'built', type: 'irregular', tip: 'build → built → built' },
    { base: 'spend', s: 'spends', past: 'spent', pp: 'spent', type: 'irregular', tip: 'spend → spent → spent' },
    { base: 'lend', s: 'lends', past: 'lent', pp: 'lent', type: 'irregular', tip: 'lend → lent → lent' },
    { base: 'keep', s: 'keeps', past: 'kept', pp: 'kept', type: 'irregular', tip: 'keep → kept → kept' },
    { base: 'sweep', s: 'sweeps', past: 'swept', pp: 'swept', type: 'irregular', tip: 'sweep → swept → swept' },
    { base: 'leave', s: 'leaves', past: 'left', pp: 'left', type: 'irregular', tip: 'leave → left → left' },
    { base: 'find', s: 'finds', past: 'found', pp: 'found', type: 'irregular', tip: 'find → found → found' },
    { base: 'hold', s: 'holds', past: 'held', pp: 'held', type: 'irregular', tip: 'hold → held → held' },
    { base: 'sell', s: 'sells', past: 'sold', pp: 'sold', type: 'irregular', tip: 'sell → sold → sold' },
    { base: 'pay', s: 'pays', past: 'paid', pp: 'paid', type: 'irregular', tip: 'pay → paid → paid' },
    { base: 'hear', s: 'hears', past: 'heard', pp: 'heard', type: 'irregular', tip: 'hear → heard → heard' },
    { base: 'read', s: 'reads', past: 'read', pp: 'read', type: 'irregular', tip: 'read → read → read (same spelling!)' },
    { base: 'put', s: 'puts', past: 'put', pp: 'put', type: 'irregular', tip: 'put → put → put (no change!)' },
    { base: 'cut', s: 'cuts', past: 'cut', pp: 'cut', type: 'irregular', tip: 'cut → cut → cut (no change!)' },
    { base: 'hit', s: 'hits', past: 'hit', pp: 'hit', type: 'irregular', tip: 'hit → hit → hit (no change!)' },
    { base: 'win', s: 'wins', past: 'won', pp: 'won', type: 'irregular', tip: 'win → won → won' },
    { base: 'lose', s: 'loses', past: 'lost', pp: 'lost', type: 'irregular', tip: 'lose → lost → lost' },
    { base: 'feed', s: 'feeds', past: 'fed', pp: 'fed', type: 'irregular', tip: 'feed → fed → fed' },
    { base: 'meet', s: 'meets', past: 'met', pp: 'met', type: 'irregular', tip: 'meet → met → met' },
    { base: 'show', s: 'shows', past: 'showed', pp: 'shown', type: 'irregular', tip: 'show → showed → shown' },
    { base: 'dig', s: 'digs', past: 'dug', pp: 'dug', type: 'irregular', tip: 'dig → dug → dug' },

    // Regular & Spelling-trap verbs (CVC doubling / -y -> -ied / -e -> -ed)
    { base: 'ship', s: 'ships', past: 'shipped', pp: 'shipped', type: 'double', tip: 'ship → shipped (double p!)' },
    { base: 'drop', s: 'drops', past: 'dropped', pp: 'dropped', type: 'double', tip: 'drop → dropped (double p!)' },
    { base: 'stop', s: 'stops', past: 'stopped', pp: 'stopped', type: 'double', tip: 'stop → stopped (double p!)' },
    { base: 'plan', s: 'plans', past: 'planned', pp: 'planned', type: 'double', tip: 'plan → planned (double n!)' },
    { base: 'wrap', s: 'wraps', past: 'wrapped', pp: 'wrapped', type: 'double', tip: 'wrap → wrapped (double p!)' },
    { base: 'trap', s: 'traps', past: 'trapped', pp: 'trapped', type: 'double', tip: 'trap → trapped (double p!)' },
    { base: 'carry', s: 'carries', past: 'carried', pp: 'carried', type: 'y-ied', tip: 'carry → carried (y → ied)' },
    { base: 'tidy', s: 'tidies', past: 'tidied', pp: 'tidied', type: 'y-ied', tip: 'tidy → tidied (y → ied)' },
    { base: 'fry', s: 'fries', past: 'fried', pp: 'fried', type: 'y-ied', tip: 'fry → fried (y → ied)' },
    { base: 'complete', s: 'completes', past: 'completed', pp: 'completed', type: 'regular', tip: 'complete → completed (+d)' },
    { base: 'design', s: 'designs', past: 'designed', pp: 'designed', type: 'regular', tip: 'design → designed (+ed)' },
    { base: 'invent', s: 'invents', past: 'invented', pp: 'invented', type: 'regular', tip: 'invent → invented (+ed)' },
    { base: 'discover', s: 'discovers', past: 'discovered', pp: 'discovered', type: 'regular', tip: 'discover → discovered (+ed)' },
    { base: 'paint', s: 'paints', past: 'painted', pp: 'painted', type: 'regular', tip: 'paint → painted (+ed)' },
    { base: 'bake', s: 'bakes', past: 'baked', pp: 'baked', type: 'regular', tip: 'bake → baked (+d)' },
    { base: 'clean', s: 'cleans', past: 'cleaned', pp: 'cleaned', type: 'regular', tip: 'clean → cleaned (+ed)' },
    { base: 'wash', s: 'washes', past: 'washed', pp: 'washed', type: 'regular', tip: 'wash → washed (+ed)' },
    { base: 'repair', s: 'repairs', past: 'repaired', pp: 'repaired', type: 'regular', tip: 'repair → repaired (+ed)' },
    { base: 'decorate', s: 'decorates', past: 'decorated', pp: 'decorated', type: 'regular', tip: 'decorate → decorated (+d)' },
    { base: 'plant', s: 'plants', past: 'planted', pp: 'planted', type: 'regular', tip: 'plant → planted (+ed)' },
    { base: 'water', s: 'waters', past: 'watered', pp: 'watered', type: 'regular', tip: 'water → watered (+ed)' },
    { base: 'invite', s: 'invites', past: 'invited', pp: 'invited', type: 'regular', tip: 'invite → invited (+d)' },
    { base: 'visit', s: 'visits', past: 'visited', pp: 'visited', type: 'regular', tip: 'visit → visited (+ed)' },
    { base: 'protect', s: 'protects', past: 'protected', pp: 'protected', type: 'regular', tip: 'protect → protected (+ed)' },
    { base: 'collect', s: 'collects', past: 'collected', pp: 'collected', type: 'regular', tip: 'collect → collected (+ed)' },
    { base: 'deliver', s: 'delivers', past: 'delivered', pp: 'delivered', type: 'regular', tip: 'deliver → delivered (+ed)' },
    { base: 'pick', s: 'picks', past: 'picked', pp: 'picked', type: 'regular', tip: 'pick → picked (+ed)' },
    { base: 'open', s: 'opens', past: 'opened', pp: 'opened', type: 'regular', tip: 'open → opened (+ed)' },
    { base: 'close', s: 'closes', past: 'closed', pp: 'closed', type: 'regular', tip: 'close → closed (+d)' },
    { base: 'cook', s: 'cooks', past: 'cooked', pp: 'cooked', type: 'regular', tip: 'cook → cooked (+ed)' },
    { base: 'help', s: 'helps', past: 'helped', pp: 'helped', type: 'regular', tip: 'help → helped (+ed)' },
    { base: 'check', s: 'checks', past: 'checked', pp: 'checked', type: 'regular', tip: 'check → checked (+ed)' },
    { base: 'pack', s: 'packs', past: 'packed', pp: 'packed', type: 'regular', tip: 'pack → packed (+ed)' },
    { base: 'serve', s: 'serves', past: 'served', pp: 'served', type: 'regular', tip: 'serve → served (+d)' },
    { base: 'celebrate', s: 'celebrates', past: 'celebrated', pp: 'celebrated', type: 'regular', tip: 'celebrate → celebrated (+d)' },
    { base: 'fix', s: 'fixes', past: 'fixed', pp: 'fixed', type: 'regular', tip: 'fix → fixed (+ed)' },
    { base: 'mix', s: 'mixes', past: 'mixed', pp: 'mixed', type: 'regular', tip: 'mix → mixed (+ed)' }
  ];

  // Time markers
  const TIME_PRESENT = [
    'every day', 'every morning', 'every evening', 'every week',
    'every Sunday', 'every weekend', 'on Fridays', 'on Saturdays'
  ];
  const TIME_PAST = [
    'yesterday', 'last night', 'last week', 'last Sunday',
    'two days ago', 'yesterday afternoon', 'yesterday morning', 'last month'
  ];

  // =========================================================================
  // COMBINATORIAL SENTENCE SCENARIOS (Generates 1,500+ natural P.4 sentences!)
  // =========================================================================

  // 1. Standard Transitive Scenarios (Affirmative & Negative, Present & Past)
  const SIMPLE_SCENARIOS = [
    {
      agents: [
        { text: 'Mum', plural: false, proper: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'Grandma', plural: false, proper: true },
        { text: 'Sam and Ben', plural: true, proper: true },
        { text: 'the baker', plural: false },
        { text: 'Amy', plural: false, proper: true }
      ],
      verb: 'bake',
      objects: [
        { text: 'a birthday cake', plural: false },
        { text: 'chocolate cookies', plural: true },
        { text: 'fresh bread', plural: false },
        { text: 'apple pies', plural: true },
        { text: 'strawberry cupcakes', plural: true }
      ],
      places: ['', 'in the kitchen'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'Mum', plural: false, proper: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'the chef', plural: false },
        { text: 'Grandpa', plural: false, proper: true },
        { text: 'Aunt May', plural: false, proper: true }
      ],
      verb: 'make',
      objects: [
        { text: 'a birthday cake', plural: false },
        { text: 'sandwiches', plural: true },
        { text: 'hot soup', plural: false },
        { text: 'a fruit salad', plural: false },
        { text: 'pancakes', plural: true }
      ],
      places: ['', 'in the kitchen', 'at home'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the students', plural: true },
        { text: 'Jenny', plural: false, proper: true },
        { text: 'Peter and Leo', plural: true, proper: true },
        { text: 'our class', plural: false },
        { text: 'the children', plural: true }
      ],
      verb: 'clean',
      objects: [
        { text: 'the classroom', plural: false },
        { text: 'the blackboard', plural: false },
        { text: 'the desks', plural: true },
        { text: 'the windows', plural: true }
      ],
      places: ['', 'after school'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the gardener', plural: false },
        { text: 'Grandpa', plural: false, proper: true },
        { text: 'Mum', plural: false, proper: true },
        { text: 'the children', plural: true }
      ],
      verb: 'water',
      objects: [
        { text: 'the flowers', plural: true },
        { text: 'the roses', plural: true },
        { text: 'the small tree', plural: false },
        { text: 'the plants', plural: true }
      ],
      places: ['', 'in the garden'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the postman', plural: false },
        { text: 'Mr Chan', plural: false, proper: true },
        { text: 'the delivery man', plural: false }
      ],
      verb: 'deliver',
      objects: [
        { text: 'the letters', plural: true },
        { text: 'a big parcel', plural: false },
        { text: 'the newspapers', plural: true },
        { text: 'the postcards', plural: true }
      ],
      places: ['', 'to our flat'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the artist', plural: false },
        { text: 'Chloe', plural: false, proper: true },
        { text: 'the pupils', plural: true },
        { text: 'Miss Wong', plural: false, proper: true }
      ],
      verb: 'paint',
      objects: [
        { text: 'a colourful poster', plural: false },
        { text: 'beautiful pictures', plural: true },
        { text: 'the wooden fence', plural: false },
        { text: 'a lovely landscape', plural: false }
      ],
      places: ['', 'in the art room'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'Dad', plural: false, proper: true },
        { text: 'Uncle Tom', plural: false, proper: true },
        { text: 'the workers', plural: true },
        { text: 'the mechanic', plural: false }
      ],
      verb: 'repair',
      objects: [
        { text: 'the old bicycle', plural: false },
        { text: 'the broken chairs', plural: true },
        { text: 'the blue car', plural: false },
        { text: 'the school bus', plural: false }
      ],
      places: ['', 'in the garage'],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the naughty cat', plural: false },
        { text: 'Tom', plural: false, proper: true },
        { text: 'the puppy', plural: false },
        { text: 'the boys', plural: true }
      ],
      verb: 'break',
      objects: [
        { text: 'the glass vase', plural: false },
        { text: 'two teacups', plural: true },
        { text: 'the bedroom window', plural: false },
        { text: 'the toy train', plural: false }
      ],
      places: ['', 'in the living room'],
      tenses: ['past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the children', plural: true },
        { text: 'the hungry dog', plural: false },
        { text: 'Ken and Ryan', plural: true, proper: true },
        { text: 'my little brother', plural: false }
      ],
      verb: 'eat',
      objects: [
        { text: 'the mango pudding', plural: false },
        { text: 'all the biscuits', plural: true },
        { text: 'the cheese sandwiches', plural: true },
        { text: 'the birthday cake', plural: false }
      ],
      places: [''],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the teacher', plural: false },
        { text: 'Miss Lee', plural: false, proper: true },
        { text: 'Mr Lam', plural: false, proper: true }
      ],
      verb: 'check',
      objects: [
        { text: 'our homework', plural: false },
        { text: 'the test papers', plural: true },
        { text: 'the grammar worksheets', plural: true },
        { text: 'the reading books', plural: true }
      ],
      places: ['', 'in class'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the zookeeper', plural: false },
        { text: 'Grandpa', plural: false, proper: true },
        { text: 'Sophie', plural: false, proper: true }
      ],
      verb: 'feed',
      objects: [
        { text: 'the pandas', plural: true },
        { text: 'the little rabbits', plural: true },
        { text: 'the goldfish', plural: true },
        { text: 'the baby elephant', plural: false }
      ],
      places: [''],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the students', plural: true },
        { text: 'Class 4E', plural: false, proper: true },
        { text: 'the girls', plural: true },
        { text: 'Mum and Dad', plural: true, proper: true }
      ],
      verb: 'decorate',
      objects: [
        { text: 'the Christmas tree', plural: false },
        { text: 'the school hall', plural: false },
        { text: 'the party room', plural: false },
        { text: 'the lanterns', plural: true }
      ],
      places: [''],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the author', plural: false },
        { text: 'Emma', plural: false, proper: true },
        { text: 'Grandma', plural: false, proper: true },
        { text: 'the children', plural: true }
      ],
      verb: 'write',
      objects: [
        { text: 'a funny story', plural: false },
        { text: 'thank-you cards', plural: true },
        { text: 'a short poem', plural: false },
        { text: 'many letters', plural: true }
      ],
      places: [''],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the police', plural: true },
        { text: 'the fisherman', plural: false },
        { text: 'the cat', plural: false }
      ],
      verb: 'catch',
      objects: [
        { text: 'the thief', plural: false },
        { text: 'two big fish', plural: true },
        { text: 'the little mouse', plural: false }
      ],
      places: [''],
      tenses: ['past'],
      allowNeg: true,
      paired: true // index-matched agent->object for realism
    },
    {
      agents: [
        { text: 'the farmers', plural: true },
        { text: 'Grandpa', plural: false, proper: true },
        { text: 'the villagers', plural: true }
      ],
      verb: 'grow',
      objects: [
        { text: 'fresh vegetables', plural: true },
        { text: 'sweet strawberries', plural: true },
        { text: 'rice', plural: false },
        { text: 'orange trees', plural: true }
      ],
      places: ['', 'on the farm'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the choir', plural: false },
        { text: 'the girls', plural: true },
        { text: 'Katie', plural: false, proper: true },
        { text: 'our class', plural: false }
      ],
      verb: 'sing',
      objects: [
        { text: 'the school song', plural: false },
        { text: 'Christmas carols', plural: true },
        { text: 'a sweet lullaby', plural: false }
      ],
      places: ['', 'in the hall'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'Mum', plural: false, proper: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'the shopkeeper', plural: false },
        { text: 'Kelly', plural: false, proper: true }
      ],
      verb: 'wrap',
      objects: [
        { text: 'the birthday presents', plural: true },
        { text: 'the gift box', plural: false },
        { text: 'the parcels', plural: true }
      ],
      places: [''],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      agents: [
        { text: 'the company', plural: false },
        { text: 'the workers', plural: true },
        { text: 'the factory', plural: false }
      ],
      verb: 'ship',
      objects: [
        { text: 'the toys', plural: true },
        { text: 'the books', plural: true },
        { text: 'the new computers', plural: true },
        { text: 'the statue', plural: false }
      ],
      places: ['to Hong Kong', 'to Japan', 'to London'],
      tenses: ['past', 'present'],
      allowNeg: true
    }
  ];

  // 2. Person + Place Scenarios (Directly targets Q2: "Mum did not bring Mary to the park yesterday.")
  // Teaches kid: Subject in passive is the PERSON (Mary), NOT the place (the park)!
  const PERSON_PLACE_SCENARIOS = [
    {
      verb: 'bring',
      agents: [
        { text: 'Mum', plural: false, proper: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'Grandpa', plural: false, proper: true },
        { text: 'Aunt Lily', plural: false, proper: true },
        { text: 'Miss Chan', plural: false, proper: true }
      ],
      targets: [
        { text: 'Mary', plural: false, proper: true },
        { text: 'Jenny', plural: false, proper: true },
        { text: 'the children', plural: true },
        { text: 'the twins', plural: true },
        { text: 'little Tim', plural: false, proper: true },
        { text: 'the puppy', plural: false }
      ],
      places: [
        'to the park', 'to the library', 'to the museum',
        'to the zoo', 'to the beach', 'to the playground'
      ],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      verb: 'take',
      agents: [
        { text: 'Dad', plural: false, proper: true },
        { text: 'Mum', plural: false, proper: true },
        { text: 'the teacher', plural: false },
        { text: 'Uncle Ben', plural: false, proper: true }
      ],
      targets: [
        { text: 'the students', plural: true },
        { text: 'Chloe', plural: false, proper: true },
        { text: 'Peter', plural: false, proper: true },
        { text: 'the class', plural: false },
        { text: 'the boys', plural: true }
      ],
      places: [
        'to the science museum', 'to the botanical garden',
        'to the swimming pool', 'to the theme park', 'to the cinema'
      ],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      verb: 'drive',
      agents: [
        { text: 'Dad', plural: false, proper: true },
        { text: 'Mum', plural: false, proper: true },
        { text: 'Uncle Sam', plural: false, proper: true }
      ],
      targets: [
        { text: 'Renie', plural: false, proper: true },
        { text: 'the girls', plural: true },
        { text: 'Grace', plural: false, proper: true },
        { text: 'the children', plural: true }
      ],
      places: [
        'to school', 'to the airport', 'to the music centre', 'to piano class'
      ],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      verb: 'invite',
      agents: [
        { text: 'Emma', plural: false, proper: true },
        { text: 'Mum and Dad', plural: true, proper: true },
        { text: 'Sophie', plural: false, proper: true },
        { text: 'our teacher', plural: false }
      ],
      targets: [
        { text: 'the classmates', plural: true },
        { text: 'Jenny', plural: false, proper: true },
        { text: 'all her friends', plural: true },
        { text: 'the parents', plural: true }
      ],
      places: [
        'to the birthday party', 'to the concert', 'to the school fair', 'to dinner'
      ],
      tenses: ['past'],
      allowNeg: true
    }
  ];

  // 3. Phrasal Verb Scenarios (Directly targets Q3: "Mum picks up Jenny at school.")
  const PHRASAL_SCENARIOS = [
    {
      verb: 'pick',
      particle: 'up',
      agents: [
        { text: 'Mum', plural: false, proper: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'Grandma', plural: false, proper: true },
        { text: 'Aunt May', plural: false, proper: true }
      ],
      objects: [
        { text: 'Jenny', plural: false, proper: true },
        { text: 'the children', plural: true },
        { text: 'Amy', plural: false, proper: true },
        { text: 'the twins', plural: true }
      ],
      places: ['at school', 'at the bus stop', 'at the MTR station', 'after school'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      verb: 'look',
      particle: 'after',
      verbObj: { base: 'look', s: 'looks', past: 'looked', pp: 'looked' },
      agents: [
        { text: 'Grandma', plural: false, proper: true },
        { text: 'Mum', plural: false, proper: true },
        { text: 'the nurses', plural: true },
        { text: 'my elder sister', plural: false }
      ],
      objects: [
        { text: 'the baby', plural: false },
        { text: 'the little puppy', plural: false },
        { text: 'the sick animals', plural: true },
        { text: 'the kittens', plural: true }
      ],
      places: ['', 'at home', 'every day'],
      tenses: ['present', 'past'],
      allowNeg: false
    },
    {
      verb: 'wake',
      particle: 'up',
      agents: [
        { text: 'Mum', plural: false, proper: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'the alarm clock', plural: false }
      ],
      objects: [
        { text: 'Leo', plural: false, proper: true },
        { text: 'the children', plural: true },
        { text: 'Emily', plural: false, proper: true }
      ],
      places: ['at seven o\'clock', 'early in the morning'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      verb: 'clean',
      particle: 'up',
      agents: [
        { text: 'the students', plural: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'the cleaners', plural: true },
        { text: 'Sam and Ben', plural: true, proper: true }
      ],
      objects: [
        { text: 'the mess', plural: false },
        { text: 'the picnic area', plural: false },
        { text: 'the playground', plural: false },
        { text: 'the art room', plural: false }
      ],
      places: ['', 'after the party'],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      verb: 'put',
      particle: 'away',
      agents: [
        { text: 'the children', plural: true },
        { text: 'Chloe', plural: false, proper: true },
        { text: 'Mum', plural: false, proper: true }
      ],
      objects: [
        { text: 'the toys', plural: true },
        { text: 'the storybooks', plural: true },
        { text: 'the winter coats', plural: true }
      ],
      places: ['', 'before dinner'],
      tenses: ['present', 'past'],
      allowNeg: true
    },
    {
      verb: 'throw',
      particle: 'away',
      agents: [
        { text: 'the workers', plural: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'the shopkeeper', plural: false }
      ],
      objects: [
        { text: 'the old newspapers', plural: true },
        { text: 'the broken umbrella', plural: false },
        { text: 'the empty bottles', plural: true }
      ],
      places: [''],
      tenses: ['past', 'present'],
      allowNeg: true
    },
    {
      verb: 'give',
      particle: 'out',
      agents: [
        { text: 'the teacher', plural: false },
        { text: 'Miss Wong', plural: false, proper: true },
        { text: 'the helpers', plural: true }
      ],
      objects: [
        { text: 'the worksheets', plural: true },
        { text: 'the prizes', plural: true },
        { text: 'the free stickers', plural: true },
        { text: 'the exam papers', plural: true }
      ],
      places: ['', 'in the hall'],
      tenses: ['past', 'present'],
      allowNeg: false
    }
  ];

  // 4. Double-Object Scenarios (Directly targets Q1: "The teacher told the children a joke.")
  // Accepts BOTH valid passive forms!
  const DOUBLE_OBJECT_SCENARIOS = [
    {
      verb: 'tell',
      prep: 'to',
      agents: [
        { text: 'the teacher', plural: false },
        { text: 'Grandpa', plural: false, proper: true },
        { text: 'Dad', plural: false, proper: true },
        { text: 'Miss Lee', plural: false, proper: true }
      ],
      recipients: [
        { text: 'the children', plural: true },
        { text: 'the students', plural: true },
        { text: 'Mary', plural: false, proper: true },
        { text: 'the class', plural: false }
      ],
      things: [
        { text: 'a joke', plural: false },
        { text: 'a funny story', plural: false },
        { text: 'a fairy tale', plural: false },
        { text: 'a secret', plural: false }
      ],
      tenses: ['past', 'present']
    },
    {
      verb: 'give',
      prep: 'to',
      agents: [
        { text: 'Mum', plural: false, proper: true },
        { text: 'Grandma', plural: false, proper: true },
        { text: 'the principal', plural: false },
        { text: 'Uncle Jack', plural: false, proper: true }
      ],
      recipients: [
        { text: 'Jenny', plural: false, proper: true },
        { text: 'the winners', plural: true },
        { text: 'Peter', plural: false, proper: true },
        { text: 'the pupils', plural: true }
      ],
      things: [
        { text: 'a gold medal', plural: false },
        { text: 'a new storybook', plural: false },
        { text: 'some stickers', plural: true },
        { text: 'a red packet', plural: false }
      ],
      tenses: ['past', 'present']
    },
    {
      verb: 'send',
      prep: 'to',
      agents: [
        { text: 'Aunt Lily', plural: false, proper: true },
        { text: 'my cousin', plural: false },
        { text: 'Sam', plural: false, proper: true }
      ],
      recipients: [
        { text: 'Grandma', plural: false, proper: true },
        { text: 'the children', plural: true },
        { text: 'Amy', plural: false, proper: true }
      ],
      things: [
        { text: 'a postcard', plural: false },
        { text: 'a birthday card', plural: false },
        { text: 'some photos', plural: true }
      ],
      tenses: ['past']
    },
    {
      verb: 'show',
      prep: 'to',
      agents: [
        { text: 'the guide', plural: false },
        { text: 'Mr Chan', plural: false, proper: true },
        { text: 'Grandpa', plural: false, proper: true }
      ],
      recipients: [
        { text: 'the visitors', plural: true },
        { text: 'the students', plural: true },
        { text: 'the girls', plural: true }
      ],
      things: [
        { text: 'an old map', plural: false },
        { text: 'a rare painting', plural: false },
        { text: 'some old photos', plural: true }
      ],
      tenses: ['past']
    },
    {
      verb: 'buy',
      prep: 'for',
      agents: [
        { text: 'Dad', plural: false, proper: true },
        { text: 'Mum', plural: false, proper: true },
        { text: 'Grandpa', plural: false, proper: true }
      ],
      recipients: [
        { text: 'Chloe', plural: false, proper: true },
        { text: 'the children', plural: true },
        { text: 'Ben', plural: false, proper: true }
      ],
      things: [
        { text: 'a new schoolbag', plural: false },
        { text: 'a cute teddy bear', plural: false },
        { text: 'some comic books', plural: true }
      ],
      tenses: ['past']
    }
  ];

  // =========================================================================
  // VOICE RADAR POOL (Active vs Passive — heavy focus on NO-"BY" Passive!)
  // =========================================================================
  const VOICE_RADAR_ITEMS = [
    // Passive WITHOUT "by" (Her #1 weakness in Part B!)
    { before: 'The bridge', verb: 'complete', after: 'in 1997.', answer: 'was completed', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'Can a bridge complete itself? No! And "in 1997" = Past.', clueZh: '條橋識唔識自己起好？唔識！所以係被動 (Passive)，加埋「in 1997」係過去式！' },
    { before: 'The parcels', verb: 'ship', after: 'to London yesterday.', answer: 'were shipped', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'Parcels cannot ship themselves! Plural + "yesterday" = were shipped.', clueZh: '包裹唔會自己寄出，係被人寄出 (Passive)！眾數 + yesterday → were shipped（記得雙寫 p！）' },
    { before: 'Rice', verb: 'grow', after: 'in many Asian countries.', answer: 'is grown', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'Fact (Simple Present). Rice is grown by farmers (even without "by").', clueZh: '講緊事實 (Simple Present)。米係被人種出嚟，唔係自己種自己 → is grown！' },
    { before: 'The museum', verb: 'open', after: 'in 1989.', answer: 'was opened', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'A museum is opened by people. "in 1989" = Simple Past.', clueZh: '博物館係由人開幕 (Passive)，1989年係過去式 → was opened。' },
    { before: 'English', verb: 'speak', after: 'all over the world.', answer: 'is spoken', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'Fact! English does not speak; people speak it → Passive Present.', clueZh: '英文唔會自己講嘢，係被人講 (Passive)！事實用 Simple Present → is spoken。' },
    { before: 'The thief', verb: 'catch', after: 'last night.', answer: 'was caught', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'Did the thief catch someone, or did the police catch the thief? Passive!', clueZh: '係賊仔被人捉到 (Passive)，last night 係過去式 → was caught！' },
    { before: 'The letters', verb: 'deliver', after: 'every morning.', answer: 'are delivered', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'Letters cannot deliver themselves. "every morning" = Present + plural.', clueZh: '信件唔會自己派，係被人派！every morning 係現在式，眾數 → are delivered。' },
    { before: 'Paper', verb: 'invent', after: 'in China long ago.', answer: 'was invented', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'Paper was invented by people! "long ago" = Simple Past.', clueZh: '紙張係被人發明 (Passive)，long ago 係過去式 → was invented。' },
    { before: 'These toys', verb: 'make', after: 'in Japan.', answer: 'are made', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'Toys are made in factories (fact). Plural → are made.', clueZh: '玩具係被人製造 (Passive)，眾數 + 事實 → are made。' },
    { before: 'The window', verb: 'break', after: 'during the typhoon yesterday.', answer: 'was broken', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'The window did not break something else — it got broken! Passive Past.', clueZh: '隻窗係被打爛 (Passive)，yesterday 係過去式 → was broken。' },
    { before: 'The missing cat', verb: 'find', after: 'in the park this morning.', answer: 'was found', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'Someone found the cat → The cat was found! (No "by" needed!)', clueZh: '隻貓係被人搵返 (Passive)，雖然冇寫 by，都要用 was found！' },
    { before: 'The school hall', verb: 'decorate', after: 'every Christmas.', answer: 'is decorated', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'A hall cannot decorate itself! "every Christmas" = Present.', clueZh: '禮堂唔會自己裝飾自己 (Passive)，every Christmas 係現在式 → is decorated。' },
    { before: 'The old books', verb: 'keep', after: 'in the library.', answer: 'are kept', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'Books are kept on shelves by librarians. Plural + fact → are kept.', clueZh: '舊書係被人放喺圖書館 (Passive)，眾數 + 事實 → are kept。' },
    { before: 'The painting', verb: 'steal', after: 'from the gallery last week.', answer: 'was stolen', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'A painting cannot steal! Someone stole it → was stolen.', clueZh: '幅畫唔會去偷嘢，係被人偷咗 (Passive)！last week → was stolen。' },
    { before: 'Fresh bread', verb: 'sell', after: 'at this bakery every day.', answer: 'is sold', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'Bread is uncountable (singular) and is sold by the baker → is sold.', clueZh: '麵包唔會自己賣自己，係被人賣 (Passive)！不可數名詞用 is sold。' },
    { before: 'The flowers', verb: 'water', after: 'every afternoon.', answer: 'are watered', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'Flowers cannot water themselves! Plural + every afternoon → are watered.', clueZh: '花唔會自己淋水，係被人淋水 (Passive)！眾數 → are watered。' },
    { before: 'The new park', verb: 'build', after: 'in 2022.', answer: 'was built', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'A park is built by workers. "in 2022" = Simple Past.', clueZh: '公園係由工人起出嚟 (Passive)，2022年係過去式 → was built。' },
    { before: 'The exam papers', verb: 'collect', after: 'after the test yesterday.', answer: 'were collected', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'Papers cannot collect themselves! Plural + yesterday → were collected.', clueZh: '試卷唔會自己收，係被人收走 (Passive)！眾數 + yesterday → were collected。' },
    { before: 'The gifts', verb: 'wrap', after: 'in shiny paper last night.', answer: 'were wrapped', voice: 'passive', tense: 'past', hasBy: false, clueEn: 'Gifts cannot wrap themselves! Plural + last night → were wrapped (double p!).', clueZh: '禮物係被人包起 (Passive)，眾數 + 過去式 → were wrapped（記得雙寫 p！）' },
    { before: 'The giant pandas', verb: 'protect', after: 'in China.', answer: 'are protected', voice: 'passive', tense: 'present', hasBy: false, clueEn: 'Pandas are protected by laws and people. Plural + fact → are protected.', clueZh: '大熊貓係受到保護 (Passive)，事實 + 眾數 → are protected。' },

    // Passive WITH "by"
    { before: 'The Eiffel Tower', verb: 'design', after: 'by Gustave Eiffel.', answer: 'was designed', voice: 'passive', tense: 'past', hasBy: true, clueEn: 'Look! "by Gustave Eiffel" = Passive! History = Simple Past.', clueZh: '見到「by Gustave Eiffel」就一定係 Passive！歷史事件用過去式 → was designed。' },
    { before: 'The Mona Lisa', verb: 'paint', after: 'by Leonardo da Vinci.', answer: 'was painted', voice: 'passive', tense: 'past', hasBy: true, clueEn: '"by Leonardo da Vinci" = Passive! Long ago = Simple Past.', clueZh: '有「by」做提示 → Passive，歷史事件 → was painted。' },
    { before: 'The school bus', verb: 'drive', after: 'by Mr Chan every morning.', answer: 'is driven', voice: 'passive', tense: 'present', hasBy: true, clueEn: '"by Mr Chan" = Passive! "every morning" = Simple Present.', clueZh: '有「by Mr Chan」→ Passive，every morning 係現在式 → is driven！' },
    { before: 'The birthday cake', verb: 'make', after: 'by Grandma yesterday.', answer: 'was made', voice: 'passive', tense: 'past', hasBy: true, clueEn: '"by Grandma" = Passive! "yesterday" = Simple Past.', clueZh: '有「by Grandma」→ Passive，yesterday 係過去式 → was made。' },

    // Active sentences (so she learns to distinguish Active vs Passive properly!)
    { before: 'The train', verb: 'arrive', after: 'at the station ten minutes ago.', answer: 'arrived', voice: 'active', tense: 'past', hasBy: false, clueEn: 'The train itself arrived! "arrive" is Active. "ten minutes ago" = Past.', clueZh: '火車自己到達車站，唔係被到達 → Active！ten minutes ago → arrived。' },
    { before: 'The dove', verb: 'represent', after: 'peace and hope.', answer: 'represents', voice: 'active', tense: 'present', hasBy: false, clueEn: 'Fact! The dove represents peace (Active, singular +s).', clueZh: '講緊事實！白鴿代表和平，係主動 (Active)，單數加 s → represents。' },
    { before: 'The sun', verb: 'rise', after: 'in the east every morning.', answer: 'rises', voice: 'active', tense: 'present', hasBy: false, clueEn: 'Science fact! The sun rises by itself → Active Present.', clueZh: '自然事實！太陽自己升起 → Active 現在式 rises。' },
    { before: 'Many tourists', verb: 'visit', after: 'Victoria Peak every year.', answer: 'visit', voice: 'active', tense: 'present', hasBy: false, clueEn: 'Who visits? Many tourists do the action! → Active Present (plural).', clueZh: '係遊客自己去參觀，主語做動作 → Active！眾數現在式 → visit。' },
    { before: 'Jenny', verb: 'win', after: 'the singing competition last week.', answer: 'won', voice: 'active', tense: 'past', hasBy: false, clueEn: 'Jenny did the winning herself! Active + "last week" → won.', clueZh: 'Jenny 自己贏得比賽 → Active！last week 係過去式 → won。' },
    { before: 'The chef', verb: 'cook', after: 'delicious noodles every day.', answer: 'cooks', voice: 'active', tense: 'present', hasBy: false, clueEn: 'The chef does the cooking! Active + "every day" → cooks.', clueZh: '廚師自己煮麵，係主動 (Active)！every day → cooks。' },
    { before: 'The ship', verb: 'sail', after: 'across the ocean in 1885.', answer: 'sailed', voice: 'active', tense: 'past', hasBy: false, clueEn: 'The ship sailed itself across the ocean → Active Past!', clueZh: '隻船自己航行過大海 → Active！1885年係過去式 → sailed。' },
    { before: 'Pandas', verb: 'live', after: 'in bamboo forests in China.', answer: 'live', voice: 'active', tense: 'present', hasBy: false, clueEn: 'Pandas live there themselves (fact) → Active Present (plural).', clueZh: '熊貓自己住喺竹林，係主動 (Active) + 事實 → live。' },
    { before: 'Thomas Edison', verb: 'invent', after: 'the light bulb in 1879.', answer: 'invented', voice: 'active', tense: 'past', hasBy: false, clueEn: 'Thomas Edison is the person who did the inventing! → Active Past.', clueZh: '愛迪生係做動作嘅人（佢發明燈泡），所以係 Active → invented！' },
    { before: 'The birds', verb: 'fly', after: 'south every winter.', answer: 'fly', voice: 'active', tense: 'present', hasBy: false, clueEn: 'The birds fly themselves! Fact + plural → Active Present.', clueZh: '雀仔自己飛去南方 → Active！事實 + 眾數 → fly。' },
    { before: 'My dog', verb: 'bark', after: 'at the stranger last night.', answer: 'barked', voice: 'active', tense: 'past', hasBy: false, clueEn: 'My dog did the barking! Active + "last night" → barked.', clueZh: '隻狗自己吠 → Active！last night → barked。' },
    { before: 'Water', verb: 'boil', after: 'at 100 degrees Celsius.', answer: 'boils', voice: 'active', tense: 'present', hasBy: false, clueEn: 'Science fact! Water boils by itself → Active Present (singular).', clueZh: '科學事實！水自己滾 → Active 現在式 boils。' }
  ];

  // =========================================================================
  // 16 RICH STORY CLOZE PASSAGES (Exactly like Part B of her worksheet!)
  // Mixes Simple Present / Simple Past & Active / Passive (with & without "by")
  // =========================================================================
  const STORY_PASSAGES = [
    {
      id: 'eiffel-tower',
      title: 'The Eiffel Tower',
      icon: '🗼',
      category: 'Landmarks',
      segments: [
        'The Eiffel Tower is a famous landmark in Paris. It ',
        { verb: 'design', answer: 'was designed', voice: 'passive', tense: 'past', hintEn: 'Notice "by Gustave Eiffel" + history → Past Passive!', hintZh: '見到 "by Gustave Eiffel" 加歷史事件 → 過去式被動 (was designed)！' },
        ' by Gustave Eiffel. Building work ',
        { verb: 'start', answer: 'started', voice: 'active', tense: 'past', hintEn: 'Building work started on its own in 1887 → Past Active.', hintZh: '工程喺 1887 年開始，用過去式主動 (started)。' },
        ' in 1887, and the tower ',
        { verb: 'complete', answer: 'was completed', voice: 'passive', tense: 'past', hintEn: 'Did the tower complete itself? No! (No "by", still Passive!)', hintZh: '座塔唔會自己起好，係被人完成！就算冇 "by" 都係被動 (was completed)！' },
        ' in 1889. Every seven years, the whole tower ',
        { verb: 'paint', answer: 'is painted', voice: 'passive', tense: 'present', hintEn: '"Every seven years" = Present! Does the tower paint itself? No!', hintZh: '「Every seven years」係現在式！座塔唔會自己油油 → is painted！' },
        ' to stop it from rusting. Today, millions of tourists ',
        { verb: 'visit', answer: 'visit', voice: 'active', tense: 'present', hintEn: 'Tourists do the visiting! "Today" = Simple Present Active.', hintZh: '遊客自己去參觀，係主動！眾數現在式 → visit。' },
        ' it every year. The tower ',
        { verb: 'stand', answer: 'stands', voice: 'active', tense: 'present', hintEn: 'Fact! The tower stands tall → Simple Present Active (singular).', hintZh: '講緊事實，單數主動加 s → stands。' },
        ' 330 metres tall!'
      ]
    },
    {
      id: 'peak-tram',
      title: 'Hong Kong’s Peak Tram',
      icon: '🚋',
      category: 'Hong Kong',
      segments: [
        'The Peak Tram is one of the oldest railways in Asia. It ',
        { verb: 'build', answer: 'was built', voice: 'passive', tense: 'past', hintEn: 'Can a tramway build itself? No! "in the 1880s" = Past Passive.', hintZh: '纜車路唔會自己起，係被人起 (Passive)！1880年代 → was built。' },
        ' in the 1880s and ',
        { verb: 'open', answer: 'was opened', alt: ['opened'], voice: 'passive', tense: 'past', hintEn: 'Opened by the governor in 1888 → Past Passive (or Active).', hintZh: '1888年啟用 → was opened。' },
        ' on 30 May, 1888. In the early days, the tram ',
        { verb: 'pull', answer: 'was pulled', voice: 'passive', tense: 'past', hintEn: 'Notice "by steam engines" → Past Passive!', hintZh: '見到 "by steam engines" → 過去式被動 was pulled！' },
        ' by steam engines. Later, the old carriages ',
        { verb: 'replace', answer: 'were replaced', voice: 'passive', tense: 'past', hintEn: 'Plural "carriages" + cannot replace themselves → were replaced!', hintZh: '眾數 carriages，被人更換 → were replaced！' },
        ' with modern green ones. Today, the tram ',
        { verb: 'carry', answer: 'carries', voice: 'active', tense: 'present', hintEn: 'The tram itself carries passengers! Singular Present → carries (y → ies).', hintZh: '纜車自己載客 → 主動現在式 carries！' },
        ' thousands of passengers up Victoria Peak every day, and it ',
        { verb: 'love', answer: 'is loved', voice: 'passive', tense: 'present', hintEn: 'Notice "by both locals and tourists" + "Today" → Present Passive!', hintZh: '見到 "by" 加現在事實 → is loved！' },
        ' by both locals and tourists.'
      ]
    },
    {
      id: 'giant-panda',
      title: 'The Giant Panda',
      icon: '🐼',
      category: 'Animals',
      segments: [
        'The giant panda is a beloved animal. It ',
        { verb: 'live', answer: 'lives', voice: 'active', tense: 'present', hintEn: 'Fact! The panda lives there itself → Present Active.', hintZh: '熊貓自己住喺中國，事實主動單數 → lives。' },
        ' in the bamboo forests of China. Bamboo ',
        { verb: 'eat', answer: 'is eaten', voice: 'passive', tense: 'present', hintEn: 'Notice "by pandas"! Bamboo does not eat → Present Passive.', hintZh: '竹係被熊貓食 (by pandas) → is eaten！' },
        ' by pandas for up to 12 hours a day. In 2007, two pandas named Ying Ying and Le Le ',
        { verb: 'give', answer: 'were given', voice: 'passive', tense: 'past', hintEn: '"In 2007" = Past! Two pandas (plural) + "by China" → were given.', hintZh: '2007年係過去式，兩隻熊貓係眾數 + by China → were given！' },
        ' to Hong Kong by China. They ',
        { verb: 'send', answer: 'were sent', voice: 'passive', tense: 'past', hintEn: 'Did the pandas send themselves? No! Plural Past Passive → were sent.', hintZh: '熊貓唔會自己寄自己，係被人送到海洋公園 → were sent！' },
        ' to Ocean Park, where they ',
        { verb: 'arrive', answer: 'arrived', voice: 'active', tense: 'past', hintEn: '"arrive" is always Active! Past event → arrived.', hintZh: 'arrive 永遠用主動！過去式 → arrived。' },
        ' safely in April. Today, they ',
        { verb: 'take', answer: 'are taken', voice: 'passive', tense: 'present', hintEn: 'They are taken care of by keepers → Present Passive (plural).', hintZh: '佢哋由飼養員照顧 (Passive)，眾數現在式 → are taken。' },
        ' good care of by their keepers.'
      ]
    },
    {
      id: 'paper-invention',
      title: 'The Invention of Paper',
      icon: '📜',
      category: 'History',
      segments: [
        'Before paper existed, people ',
        { verb: 'write', answer: 'wrote', voice: 'active', tense: 'past', hintEn: 'People did the writing themselves! Past → wrote.', hintZh: '古人自己寫字，主動過去式 → wrote。' },
        ' on bamboo strips and silk. About 2,000 years ago, paper ',
        { verb: 'invent', answer: 'was invented', voice: 'passive', tense: 'past', hintEn: '"by Cai Lun" + "2,000 years ago" → Past Passive!', hintZh: '見到 "by Cai Lun" 加二千年前 → was invented！' },
        ' by Cai Lun in China. At first, it ',
        { verb: 'make', answer: 'was made', voice: 'passive', tense: 'past', hintEn: 'Paper cannot make itself! Past Passive → was made.', hintZh: '紙唔會自己整自己，係被人整出嚟 → was made。' },
        ' from tree bark and old rags. Later, the secret of papermaking ',
        { verb: 'bring', answer: 'was brought', voice: 'passive', tense: 'past', hintEn: 'The secret was brought by travellers (no "by", still Passive!).', hintZh: '造紙秘密係被人帶去歐洲（冇寫 by 都係被動！）→ was brought。' },
        ' to Europe and the Middle East. Today, paper ',
        { verb: 'use', answer: 'is used', voice: 'passive', tense: 'present', hintEn: '"Today" = Present! Paper is used by people → is used.', hintZh: '今日紙張係被人使用 → 現在式被動 is used。' },
        ' everywhere, so we ',
        { verb: 'recycle', answer: 'recycle', voice: 'active', tense: 'present', hintEn: 'We do the recycling! Present Active (plural) → recycle.', hintZh: '我哋自己回收紙張，主動 → recycle。' },
        ' old paper to save trees.'
      ]
    },
    {
      id: 'chocolate-story',
      title: 'How Chocolate Is Made',
      icon: '🍫',
      category: 'Food',
      segments: [
        'Almost every child ',
        { verb: 'love', answer: 'loves', voice: 'active', tense: 'present', hintEn: 'Every child (singular) loves chocolate → Present Active.', hintZh: '每個小朋友都鍾意朱古力，單數主動 → loves。' },
        ' chocolate! Chocolate comes from cacao beans. First, the beans ',
        { verb: 'grow', answer: 'are grown', voice: 'passive', tense: 'present', hintEn: 'Beans (plural) are grown by farmers → Present Passive.', hintZh: '可可豆係被人種植，眾數現在式被動 → are grown。' },
        ' in warm countries. When they are ripe, they ',
        { verb: 'pick', answer: 'are picked', voice: 'passive', tense: 'present', hintEn: 'Can beans pick themselves? No! Plural Present Passive → are picked.', hintZh: '豆唔會自己摘自己，係被人摘 → are picked！' },
        ' and dried in the sun. Next, the beans ',
        { verb: 'ship', answer: 'are shipped', voice: 'passive', tense: 'present', hintEn: 'Beans are shipped to factories! Watch spelling: double p!', hintZh: '豆係被人運去工廠 → are shipped（記得雙寫 p！）' },
        ' to factories around the world. There, sugar and milk ',
        { verb: 'mix', answer: 'are mixed', voice: 'passive', tense: 'present', hintEn: 'Sugar and milk (plural) are mixed together → are mixed.', hintZh: '糖同牛奶（眾數）被人溝埋 → are mixed。' },
        ' with the roasted beans. Hundreds of years ago, chocolate ',
        { verb: 'drink', answer: 'was drunk', voice: 'passive', tense: 'past', hintEn: '"Hundreds of years ago" = Past! Passive of drink → was drunk.', hintZh: '幾百年前係過去式！朱古力係被人飲 → was drunk！' },
        ' only as a bitter hot drink!'
      ]
    },
    {
      id: 'great-wall',
      title: 'The Great Wall of China',
      icon: '🧱',
      category: 'Landmarks',
      segments: [
        'The Great Wall is one of the greatest wonders in the world. It ',
        { verb: 'build', answer: 'was built', voice: 'passive', tense: 'past', hintEn: 'Built over 2,000 years ago → Past Passive!', hintZh: '萬里長城係被人起，二千多年前 → was built。' },
        ' over 2,000 years ago to protect northern China. Millions of stones and bricks ',
        { verb: 'carry', answer: 'were carried', voice: 'passive', tense: 'past', hintEn: '"by workers" + plural + past → were carried (y → ied)!', hintZh: '眾數 + by workers + 過去式 → were carried（y 變 ied！）' },
        ' up the mountains by workers. Many watchtowers ',
        { verb: 'add', answer: 'were added', voice: 'passive', tense: 'past', hintEn: 'Watchtowers (plural) cannot add themselves → were added.', hintZh: '烽火台唔會自己加，係被人加建 → were added。' },
        ' along the wall so soldiers could send smoke signals. Today, the Great Wall ',
        { verb: 'stretch', answer: 'stretches', voice: 'active', tense: 'present', hintEn: 'Fact! The wall stretches across mountains → Active Present (+es).', hintZh: '長城伸延過山嶺，事實主動 → stretches。' },
        ' for more than 20,000 kilometres. Every year, it ',
        { verb: 'visit', answer: 'is visited', voice: 'passive', tense: 'present', hintEn: '"by people" + "Every year" → Present Passive!', hintZh: '見到 "by people" 加 Every year → is visited！' },
        ' by people from all over the world, and it ',
        { verb: 'protect', answer: 'is protected', voice: 'passive', tense: 'present', hintEn: 'Fact! It is protected as a world treasure → is protected.', hintZh: '長城受到保護，事實被動 → is protected。' },
        ' as a World Heritage Site.'
      ]
    },
    {
      id: 'mona-lisa',
      title: 'The Mona Lisa',
      icon: '🖼️',
      category: 'Art',
      segments: [
        'The Mona Lisa is the most famous painting in the world. It ',
        { verb: 'paint', answer: 'was painted', voice: 'passive', tense: 'past', hintEn: '"by Leonardo da Vinci" + history → was painted.', hintZh: '見到 "by Leonardo da Vinci" → was painted。' },
        ' by Leonardo da Vinci in the 1500s. In 1911, the painting ',
        { verb: 'steal', answer: 'was stolen', voice: 'passive', tense: 'past', hintEn: 'Can a painting steal? No! "In 1911" → was stolen!', hintZh: '幅畫係被人偷咗！1911年過去式被動 → was stolen！' },
        ' from the Louvre Museum in Paris. The police ',
        { verb: 'search', answer: 'searched', voice: 'active', tense: 'past', hintEn: 'The police did the searching! Past Active → searched.', hintZh: '警察自己去搵，主動過去式 → searched。' },
        ' everywhere for two years. Finally, the painting ',
        { verb: 'find', answer: 'was found', voice: 'passive', tense: 'past', hintEn: 'The painting was found in Italy (no "by", still Passive!).', hintZh: '幅畫喺意大利被人搵返（冇寫 by 都係被動！）→ was found。' },
        ' in Italy and returned to Paris. Now, it ',
        { verb: 'keep', answer: 'is kept', voice: 'passive', tense: 'present', hintEn: '"Now" = Present! It is kept behind special glass → is kept.', hintZh: '而家被放喺防彈玻璃後面 → is kept。' },
        ' behind bulletproof glass. The lady in the painting still ',
        { verb: 'smile', answer: 'smiles', voice: 'active', tense: 'present', hintEn: 'She smiles herself! Present Active singular → smiles.', hintZh: '畫中女士自己微笑，主動單數 → smiles。' },
        ' mysteriously at visitors every day.'
      ]
    },
    {
      id: 'star-ferry',
      title: 'The Star Ferry',
      icon: '⛴️',
      category: 'Hong Kong',
      segments: [
        'The Star Ferry is a famous symbol of Hong Kong. The ferry company ',
        { verb: 'start', answer: 'started', voice: 'active', tense: 'past', hintEn: 'The company started in 1888 → Past Active.', hintZh: '天星小輪公司喺 1888 年開始 → started。' },
        ' in 1888. In the beginning, only one steamboat ',
        { verb: 'use', answer: 'was used', voice: 'passive', tense: 'past', hintEn: 'A boat cannot use itself! Singular Past Passive → was used.', hintZh: '隻船係被人使用，單數過去式被動 → was used。' },
        ' to cross Victoria Harbour. Later, more ferries ',
        { verb: 'build', answer: 'were built', voice: 'passive', tense: 'past', hintEn: 'More ferries (plural) were built → Past Passive!', hintZh: '更多渡輪（眾數）被人建造 → were built！' },
        ' and painted green and white. Today, the ferries ',
        { verb: 'sail', answer: 'sail', voice: 'active', tense: 'present', hintEn: 'Ferries sail across the harbour themselves → Present Active (plural).', hintZh: '渡輪自己航行，眾數現在式主動 → sail。' },
        ' between Kowloon and Hong Kong Island every few minutes. Each ferry ',
        { verb: 'give', answer: 'is given', voice: 'passive', tense: 'present', hintEn: 'Fact! Each ferry (singular) is given a name with "Star" → is given.', hintZh: '每隻船（單數）都被改咗有「Star」嘅名 → is given！' },
        ' a name with the word "Star" in it. Every day, the harbour view ',
        { verb: 'enjoy', answer: 'is enjoyed', voice: 'passive', tense: 'present', hintEn: '"by thousands of riders" + "Every day" → is enjoyed!', hintZh: '見到 "by" 加 Every day → is enjoyed！' },
        ' by thousands of riders.'
      ]
    },
    {
      id: 'pyramids',
      title: 'The Pyramids of Egypt',
      icon: '🔺',
      category: 'History',
      segments: [
        'The Great Pyramid of Giza is over 4,500 years old. It ',
        { verb: 'build', answer: 'was built', voice: 'passive', tense: 'past', hintEn: 'Built as a tomb long ago → Past Passive!', hintZh: '金字塔係被人建造，過去式被動 → was built。' },
        ' as a tomb for King Khufu. Huge stone blocks ',
        { verb: 'cut', answer: 'were cut', voice: 'passive', tense: 'past', hintEn: 'Blocks (plural) + cut → cut → cut! Past Passive → were cut.', hintZh: '大石頭（眾數）被人切割，cut 過去分詞都係 cut → were cut！' },
        ' and pulled across the desert. Inside the pyramid, gold treasures ',
        { verb: 'hide', answer: 'were hidden', voice: 'passive', tense: 'past', hintEn: 'Treasures (plural) were hidden! Watch spelling: hidden (double d!).', hintZh: '寶藏（眾數）被人收埋 → were hidden（記得雙寫 d！）' },
        ' in secret rooms. Sadly, many treasures ',
        { verb: 'steal', answer: 'were stolen', voice: 'passive', tense: 'past', hintEn: 'Treasures were stolen by robbers! Plural Past Passive → were stolen.', hintZh: '好多寶藏被人偷咗 → were stolen！' },
        ' long ago. Today, the pyramids still ',
        { verb: 'stand', answer: 'stand', voice: 'active', tense: 'present', hintEn: 'Fact! The pyramids (plural) stand in the desert → stand.', hintZh: '金字塔矗立喺沙漠，眾數主動 → stand。' },
        ' proudly in the desert, and they ',
        { verb: 'photograph', answer: 'are photographed', voice: 'passive', tense: 'present', hintEn: '"by travellers" + "Today" → Present Passive (plural)!', hintZh: '見到 "by travellers" 加現在事實 → are photographed。' },
        ' by travellers every single day.'
      ]
    },
    {
      id: 'olympic-games',
      title: 'The Olympic Games',
      icon: '🏅',
      category: 'Sports',
      segments: [
        'The first Olympic Games ',
        { verb: 'hold', answer: 'were held', voice: 'passive', tense: 'past', hintEn: 'Games (plural) were held in Greece! hold → held → held.', hintZh: '奧運會（眾數）喺希臘舉行，係被舉行 → were held！' },
        ' in ancient Greece nearly 3,000 years ago. In those days, winners ',
        { verb: 'give', answer: 'were given', voice: 'passive', tense: 'past', hintEn: 'Winners (plural) were given olive wreaths → Past Passive!', hintZh: '勝出者（眾數）獲頒橄欖花環 → were given！' },
        ' crowns made of olive leaves instead of medals. In 1896, the modern Olympics ',
        { verb: 'begin', answer: 'began', voice: 'active', tense: 'past', hintEn: 'The modern Olympics began in Athens → Past Active (began).', hintZh: '現代奧運喺 1896 年開始，主動過去式 → began。' },
        ' in Athens. Today, the Olympic torch ',
        { verb: 'carry', answer: 'is carried', voice: 'passive', tense: 'present', hintEn: 'The torch (singular) is carried by runners → is carried.', hintZh: '火炬係被人傳遞，單數現在式被動 → is carried。' },
        ' from Greece to the host city. Athletes from around the world ',
        { verb: 'compete', answer: 'compete', voice: 'active', tense: 'present', hintEn: 'Athletes themselves compete! Present Active (plural) → compete.', hintZh: '運動員自己比賽，眾數主動 → compete。' },
        ' in exciting events, and the games ',
        { verb: 'watch', answer: 'are watched', voice: 'passive', tense: 'present', hintEn: '"by billions of people" + "Today" → are watched!', hintZh: '見到 "by billions of people" → are watched！' },
        ' by billions of people on TV.'
      ]
    },
    {
      id: 'sydney-opera',
      title: 'The Sydney Opera House',
      icon: '🎭',
      category: 'Landmarks',
      segments: [
        'The Sydney Opera House looks like white sailing boats on the water. It ',
        { verb: 'design', answer: 'was designed', voice: 'passive', tense: 'past', hintEn: '"by a Danish architect" + past → was designed!', hintZh: '見到 "by a Danish architect" → was designed！' },
        ' by a Danish architect named Jørn Utzon. Construction ',
        { verb: 'begin', answer: 'began', voice: 'active', tense: 'past', hintEn: 'Construction began in 1959 → Past Active.', hintZh: '工程喺 1959 年開始 → began。' },
        ' in 1959, and the building ',
        { verb: 'complete', answer: 'was completed', voice: 'passive', tense: 'past', hintEn: 'Did the building complete itself? No! Past Passive → was completed.', hintZh: '建築物唔會自己完成，係被人起好 → was completed！' },
        ' in 1973. Over one million white tiles ',
        { verb: 'put', answer: 'were put', voice: 'passive', tense: 'past', hintEn: 'Tiles (plural) + put → put → put! Past Passive → were put.', hintZh: '過百萬塊瓷磚（眾數）被人鋪上屋頂 → were put！' },
        ' on its curved roofs. Today, concerts and plays ',
        { verb: 'perform', answer: 'are performed', voice: 'passive', tense: 'present', hintEn: 'Concerts and plays (plural) are performed there → are performed.', hintZh: '音樂會同戲劇（眾數）喺度演出（被演出）→ are performed。' },
        ' there almost every night. The building ',
        { verb: 'represent', answer: 'represents', voice: 'active', tense: 'present', hintEn: 'Fact! Just like the Statue of Liberty → Active Present (represents)!', hintZh: '講緊事實！代表澳洲 → 主動現在式 represents！' },
        ' Australia to people all around the world.'
      ]
    },
    {
      id: 'honeybees',
      title: 'Busy Honeybees',
      icon: '🐝',
      category: 'Nature',
      segments: [
        'Honeybees are amazing little insects. They ',
        { verb: 'live', answer: 'live', voice: 'active', tense: 'present', hintEn: 'Fact! Bees live in hives themselves → Present Active.', hintZh: '蜜蜂自己住喺蜂巢，事實主動 → live。' },
        ' together in large hives. Every day, sweet nectar ',
        { verb: 'collect', answer: 'is collected', voice: 'passive', tense: 'present', hintEn: 'Nectar (uncountable) is collected from flowers → is collected.', hintZh: '花蜜（不可數單數）係被採集 → is collected。' },
        ' from colourful flowers. Inside the hive, the nectar ',
        { verb: 'turn', answer: 'is turned', voice: 'passive', tense: 'present', hintEn: 'Nectar is turned into honey → Present Passive.', hintZh: '花蜜被轉化成蜂蜜 → is turned。' },
        ' into golden honey. Beeswax ',
        { verb: 'make', answer: 'is made', voice: 'passive', tense: 'present', hintEn: '"by worker bees" + fact → is made!', hintZh: '見到 "by worker bees" 加事實 → is made！' },
        ' by worker bees to build the honeycomb. Honey ',
        { verb: 'store', answer: 'is stored', voice: 'passive', tense: 'present', hintEn: 'Honey cannot store itself! Present Passive → is stored.', hintZh: '蜂蜜係被儲存喺蜂巢入面 → is stored。' },
        ' in tiny hexagonal cells. Humans ',
        { verb: 'enjoy', answer: 'enjoy', voice: 'active', tense: 'present', hintEn: 'Humans do the enjoying! Present Active (plural) → enjoy.', hintZh: '人類自己享用蜂蜜，主動 → enjoy。' },
        ' sweet honey on toast and in warm tea.'
      ]
    },
    {
      id: 'ice-cream',
      title: 'The Sweet History of Ice Cream',
      icon: '🍦',
      category: 'Food',
      segments: [
        'Did you know that ice cream has a very long history? Over 2,000 years ago, snow and fruit juice ',
        { verb: 'mix', answer: 'were mixed', voice: 'passive', tense: 'past', hintEn: 'Snow and fruit juice (plural) + 2,000 years ago → were mixed.', hintZh: '雪同果汁（眾數）喺二千年前被人溝埋 → were mixed。' },
        ' together in ancient China. Later, the recipe ',
        { verb: 'bring', answer: 'was brought', voice: 'passive', tense: 'past', hintEn: 'The recipe was brought to Italy (no "by", still Passive!).', hintZh: '食譜係被人帶去意大利 → was brought！' },
        ' to Italy by explorers. In 1904, the waffle ice-cream cone ',
        { verb: 'invent', answer: 'was invented', voice: 'passive', tense: 'past', hintEn: '"In 1904" = Past! A cone cannot invent itself → was invented.', hintZh: '1904年，雪糕筒係被人發明 → was invented。' },
        ' at a big fair in the United States. People ',
        { verb: 'love', answer: 'loved', voice: 'active', tense: 'past', hintEn: 'People loved it immediately! Past Active → loved.', hintZh: '大家即刻愛上咗佢，主動過去式 → loved。' },
        ' it right away! Today, ice cream ',
        { verb: 'sell', answer: 'is sold', voice: 'passive', tense: 'present', hintEn: '"Today" = Present! Ice cream (singular) is sold → is sold.', hintZh: '今日雪糕係被人賣，不可數單數 → is sold。' },
        ' in hundreds of flavours, and it ',
        { verb: 'eat', answer: 'is eaten', voice: 'passive', tense: 'present', hintEn: '"by kids and adults" + "Today" → is eaten!', hintZh: '見到 "by kids and adults" → is eaten！' },
        ' by kids and adults all summer long.'
      ]
    },
    {
      id: 'dinosaurs',
      title: 'Dinosaur Fossils',
      icon: '🦕',
      category: 'Science',
      segments: [
        'Dinosaurs ',
        { verb: 'walk', answer: 'walked', voice: 'active', tense: 'past', hintEn: 'Dinosaurs walked on Earth themselves! Past Active → walked.', hintZh: '恐龍自己喺地球行，主動過去式 → walked。' },
        ' on Earth millions of years ago. They ',
        { verb: 'disappear', answer: 'disappeared', voice: 'active', tense: 'past', hintEn: 'Dinosaurs disappeared (always Active!) → disappeared.', hintZh: '恐龍滅絕消失，主動過去式 → disappeared。' },
        ' about 65 million years ago. Over time, their bones ',
        { verb: 'cover', answer: 'were covered', voice: 'passive', tense: 'past', hintEn: 'Bones (plural) were covered by mud and sand → were covered.', hintZh: '骨頭（眾數）被泥沙覆蓋 → were covered。' },
        ' by mud and sand, and slowly turned into fossils. In 1824, the first dinosaur ',
        { verb: 'name', answer: 'was named', voice: 'passive', tense: 'past', hintEn: '"by a British scientist" + 1824 → was named!', hintZh: '見到 "by" 加 1824年 → was named！' },
        ' by a British scientist. Today, dinosaur fossils ',
        { verb: 'dig', answer: 'are dug', voice: 'passive', tense: 'present', hintEn: 'Fossils (plural) are dug up! dig → dug → dug.', hintZh: '化石（眾數）係被人掘出嚟，dig 過去分詞係 dug → are dug！' },
        ' up in many countries, and they ',
        { verb: 'show', answer: 'are shown', voice: 'passive', tense: 'present', hintEn: 'Fossils are shown in museums → are shown!', hintZh: '化石喺博物館被展出 → are shown！' },
        ' in science museums for everyone to see.'
      ]
    },
    {
      id: 'tea-story',
      title: 'A Cup of Tea',
      icon: '🍵',
      category: 'Culture',
      segments: [
        'Tea is one of the most popular drinks in the world. According to legend, tea ',
        { verb: 'discover', answer: 'was discovered', voice: 'passive', tense: 'past', hintEn: '"by Emperor Shennong" + legend/past → was discovered!', hintZh: '見到 "by Emperor Shennong" 加古代傳說 → was discovered！' },
        ' by Emperor Shennong nearly 5,000 years ago. One day, a few dry leaves ',
        { verb: 'blow', answer: 'were blown', voice: 'passive', tense: 'past', hintEn: 'Leaves (plural) were blown into his pot! blow → blew → blown.', hintZh: '樹葉（眾數）被風吹入茶壺 → were blown！' },
        ' into his pot of boiling water. The emperor ',
        { verb: 'taste', answer: 'tasted', voice: 'active', tense: 'past', hintEn: 'The emperor tasted the drink himself! Past Active → tasted.', hintZh: '神農氏自己試飲，主動過去式 → tasted。' },
        ' the drink and found it delicious. In the 1600s, tea ',
        { verb: 'ship', answer: 'was shipped', voice: 'passive', tense: 'past', hintEn: 'Tea cannot ship itself! "In the 1600s" → was shipped (double p!).', hintZh: '茶葉係被人運去歐洲 → was shipped（記得雙寫 p！）' },
        ' to Europe for the first time. Today, tea leaves ',
        { verb: 'pick', answer: 'are picked', voice: 'passive', tense: 'present', hintEn: 'Leaves (plural) are picked by hand → are picked.', hintZh: '茶葉（眾數）係由人手採摘 → are picked。' },
        ' carefully on green hillsides, and hot tea ',
        { verb: 'serve', answer: 'is served', voice: 'passive', tense: 'present', hintEn: 'Hot tea (singular) is served in restaurants → is served.', hintZh: '熱茶（不可數單數）被端上餐桌 → is served。' },
        ' in dim sum restaurants across Hong Kong.'
      ]
    },
    {
      id: 'moon-landing',
      title: 'The First Moon Landing',
      icon: '🚀',
      category: 'Space',
      segments: [
        'In 1969, humans reached the Moon for the very first time! The giant rocket Apollo 11 ',
        { verb: 'build', answer: 'was built', voice: 'passive', tense: 'past', hintEn: 'A rocket cannot build itself! "In 1969" → was built.', hintZh: '火箭係由工程師建造，1969年 → was built。' },
        ' by thousands of engineers in the United States. On 16 July, 1969, the rocket ',
        { verb: 'launch', answer: 'was launched', voice: 'passive', tense: 'past', hintEn: 'The rocket was launched into space → Past Passive!', hintZh: '火箭被發射上太空（冇寫 by 都係被動！）→ was launched。' },
        ' into space. Four days later, the spacecraft ',
        { verb: 'land', answer: 'landed', voice: 'active', tense: 'past', hintEn: 'The spacecraft landed safely on the Moon → Past Active!', hintZh: '太空船降落喺月球，主動過去式 → landed。' },
        ' safely on the Moon. Neil Armstrong ',
        { verb: 'step', answer: 'stepped', voice: 'active', tense: 'past', hintEn: 'Neil Armstrong stepped out himself! Past Active (double p!).', hintZh: '岩士唐自己踏出一步，主動過去式 → stepped（雙寫 p！）' },
        ' onto the dusty surface, and the American flag ',
        { verb: 'plant', answer: 'was planted', voice: 'passive', tense: 'past', hintEn: 'The flag cannot plant itself! Past Passive → was planted.', hintZh: '支旗唔會自己插落去，係被人插上月球 → was planted。' },
        ' on the Moon. Today, the Moon still ',
        { verb: 'shine', answer: 'shines', voice: 'active', tense: 'present', hintEn: 'Fact! The Moon shines brightly → Present Active (singular).', hintZh: '事實！月亮自己發光，單數主動 → shines。' },
        ' brightly in our night sky.'
      ]
    }
  ];

  // =========================================================================
  // STICKER GARDEN REWARDS (Spend Stars to collect!)
  // =========================================================================
  const STICKERS = [
    { id: 'cat', name: 'Mochi Cat', zh: '麻糬貓貓', emoji: '🐱', cost: 20, rarity: 'Common' },
    { id: 'panda', name: 'Bamboo Panda', zh: '竹林熊貓', emoji: '🐼', cost: 25, rarity: 'Common' },
    { id: 'rabbit', name: 'Star Bunny', zh: '星星兔兔', emoji: '🐰', cost: 30, rarity: 'Common' },
    { id: 'sunflower', name: 'Sunny Bloom', zh: '向日葵', emoji: '🌻', cost: 35, rarity: 'Common' },
    { id: 'cupcake', name: 'Magic Cupcake', zh: '魔法杯子蛋糕', emoji: '🧁', cost: 40, rarity: 'Common' },
    { id: 'butterfly', name: 'Pastel Butterfly', zh: '粉彩蝴蝶', emoji: '🦋', cost: 50, rarity: 'Rare' },
    { id: 'owl', name: 'Grammar Owl', zh: '文法貓頭鷹', emoji: '🦉', cost: 60, rarity: 'Rare' },
    { id: 'unicorn', name: 'Cloud Unicorn', zh: '雲朵獨角獸', emoji: '🦄', cost: 80, rarity: 'Epic' },
    { id: 'castle', name: 'Dream Castle', zh: '夢幻城堡', emoji: '🏰', cost: 100, rarity: 'Epic' },
    { id: 'rocket', name: 'Star Rocket', zh: '星際火箭', emoji: '🚀', cost: 120, rarity: 'Epic' },
    { id: 'crown', name: 'Passive Queen Crown', zh: '被動語態皇冠', emoji: '👑', cost: 150, rarity: 'Legendary' },
    { id: 'dragon', name: 'Rainbow Dragon', zh: '彩虹小龍', emoji: '🐉', cost: 180, rarity: 'Legendary' }
  ];

  const BADGES = [
    { id: 'first_win', icon: '🌱', title: 'First Sprout', zh: '初次發芽', desc: 'Answer 5 questions correctly' },
    { id: 'streak_5', icon: '🔥', title: '5-in-a-Row!', zh: '連中 5 題！', desc: 'Get a streak of 5 correct answers' },
    { id: 'streak_10', icon: '⚡', title: 'Unstoppable 10', zh: '無敵 10 連勝', desc: 'Get a streak of 10 correct answers' },
    { id: 'no_by_ninja', icon: '🥷', title: 'No-"By" Ninja', zh: '無「By」忍者', desc: 'Master 5 hidden passive sentences' },
    { id: 'story_hero', icon: '📖', title: 'Story Explorer', zh: '故事探險家', desc: 'Complete 3 Story Cloze passages' },
    { id: 'quiz_ace', icon: '🏆', title: 'Quiz Superstar', zh: '小測之星', desc: 'Score 8/10 or higher on a Mini-Quiz' },
    { id: 'detective', icon: '🔍', title: 'Bug Catcher', zh: '捉蟲小偵探', desc: 'Catch 5 grammar bugs in Mistake Detective' },
    { id: 'collector', icon: '🎀', title: 'Garden Keeper', zh: '花園收藏家', desc: 'Unlock 4 stickers in Sticker Garden' }
  ];

  return {
    VERBS,
    TIME_PRESENT,
    TIME_PAST,
    SIMPLE_SCENARIOS,
    PERSON_PLACE_SCENARIOS,
    PHRASAL_SCENARIOS,
    DOUBLE_OBJECT_SCENARIOS,
    VOICE_RADAR_ITEMS,
    STORY_PASSAGES,
    STICKERS,
    BADGES
  };
})();
