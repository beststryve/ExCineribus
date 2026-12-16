/* ============================================================================
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 11: Pages 99–108, §§ 99.1–108.6 & Special Scenario S)
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 * ============================================================================ */

(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    // ── Page 99 ─────────────────────────────────────────────────────────────
    '99.1': {
      code: '99.1',
      title: 'A Watery Rescue',
      sourcePage: 'Section Book p. 99',
      scenarioNumber: 94,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You move into a large, open chamber. The water churning here is rushing quickly, driven by some powerful, unnatural current. Peering ahead, you can see a formidable Lurker struggling with a smaller figure—it’s the Soultether! At your arrival, the crab-like creature looks in your direction and raises a glowing crystal scepter pinched in its claw. All the Lurkers turn menacingly to you, positioning themselves between you and your friend. A chorus of aggressive clacking reverberates toward you through the water.',
        'The gargantuan Lurker pins your friend against the back wall, then traces a circle around them with its pincer. The wall turns to frost, which quickly encases the Soultether’s arms, legs, and torso in an icy cage. Your friend sees you and shouts, “The crystals in the scepter! They’re controlling the Lurkers, or communicating with them, or…something. I don’t know exactly. Just grab it and free me!”',
        'The Lurkers begin to advance, snapping their claws and gnashing their mandibles. No matter what’s going on here, they’re holding your friend captive. And you’re here to save your friend. So, that is exactly what you’re going to do.'
      ],
      rules: [
        'Special Rules: The elite Lurker Soldier is the Alpha Lurker. It has HxC hit points. When it dies, it drops the Soultether’s scepter, signified by a treasure tile (in addition to a money token). If the character holding the Soultether’s scepter becomes exhausted, place the treasure tile in the hex they were occupying, where it may be looted as normal.',
        'Special Rules: Shuffle numbered tokens 1–2 face-down. At the start of each round while the Alpha Lurker is alive, flip over one of these tokens to determine the direction of the current for the round. If you ever need to flip a token and there are none remaining face-down, first flip over all face-up tokens and shuffle them face-down. After the token is revealed, all characters and character summons without flying are simultaneously forced to move one hex in the direction of the current, unless they are occupying tile 04-D or a hex directly downstream of an obstacle or wall hex in the direction of the current. If they cannot enter a hex because of another figure, an obstacle, or a wall, they instead suffer hazardous terrain damage.',
        'Map reveal: Tiles 04-D and 16-A (doors 1, 2, and 3; token a; treasures 42 and 13).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '99.2': {
      code: '99.2',
      title: 'Temple of the Elements',
      sourcePage: 'Section Book p. 99',
      scenarioNumber: 44,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 03-A (door 5; token d).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '99.3': {
      code: '99.3',
      title: 'Puzzle Book',
      sourcePage: 'Section Book p. 99',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'Dominic sits wide-eyed as you describe descending into the Harrower hive, looking for the next piece of your puzzle. When you get into the details of the fight, he waves that aside with his oversized sleeves and asks you to get on to the good stuff. That’s when you show him the tablet that you recovered from the heart of the nest.',
        '“More runic writing!” He exclaims. “But what does it mean? We’re supposed to speak a word aloud to summon something? I don’t know, that sounds scary.”',
        'Once again, it looks like it’s up to you to get to the bottom of this.'
      ],
      rules: [],
      rewards: [
        { type: 'note', label: 'Turn to pages 14 and 15 of the puzzle book.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 100 ────────────────────────────────────────────────────────────
    'S': {
      code: 'S',
      title: 'Challenger’s Rift',
      sourcePage: 'Section Book p. 100',
      scenarioNumber: null,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: '§ 119.3',
      narrative: [
        'You step through the strange rift and find yourself on an empty platform in a vast ocean of…nothing? Other platforms float off in the distance as smaller debris sails by overhead. Swirls of mist streak the emptiness. A few of them coalesce on the platform into the shapes of some of your familiar foes. It seems the lingering essence Hail accidentally released still has some fight left.',
        'Hail chimes in from the other side of the rift: “Looks like you have some company. I don’t think they can escape from this place, so I’m not in any danger. Want to find out how many you can take on? I’ll watch from here and pull you out if things look dicey.”'
      ],
      rules: [
        'Designer: Drew Penn. Complexity: 2/3. Unlocked by: § 119.3.',
        'Scenario Goals: Kill as many monsters as you can.',
        'Special Rules: Place numbered tokens 1–5 face-up, in numerical order, next to the map. Whenever a monster dies, flip the lowest-numbered face-up token face-down and spawn monsters based on that numbered token as follows: 1: Spawn one normal and one elite Forest Imp at a. 2: Spawn one normal and one elite Living Bones at b. 3: Spawn one normal and one elite Spitting Drake at c. 4: Spawn one normal and one elite Giant Viper at d. 5: Spawn one normal and one elite Chaos Demon at e.',
        'Special Rules: Monsters do not act during the round in which they spawn. Once all the tokens are face-down, flip them all face-up.',
        'Special Rules: Monsters do not drop money tokens when they die. Instead, whenever a monster dies, you may create one 1-hex obstacle tile in the featureless hex the monster occupied (following normal obstacle placement rules). Additionally, whenever a monster dies, add one damage token next to the map.',
        'Special Rules: This scenario may only be played at the recommended scenario level and with Advanced Monster Imbuement.',
        'Section Links: When all characters are exhausted, read § 123.5.',
        'Map Layout: Tiles 13-A, 16-B, and 13-C (spawn tokens a–e). Scenario Key: Chaos Demon, Forest Imp, Giant Viper, Living Bones, Spitting Drake; Large Corridor (2), Large Corridor (2), Corridor (3), Corridor (3); Rock Column (6), Rubble (6), Stalagmites (5), Stone Pillar (6).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 101 ────────────────────────────────────────────────────────────
    '101.1': {
      code: '101.1',
      title: 'Nightmare Peak',
      sourcePage: 'Section Book p. 101',
      scenarioNumber: 50,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You pass from the dark fog into a small clearing at the summit, just as an enormous winged demon lands before you and shrieks with fury. This is not the primal ferocity of the demons you’ve fought elsewhere—this creature exudes pure, unhinged rage, its mind consumed by the Gloom’s influence until it knows nothing but hatred.',
        'The corrupted demon rears back and spreads its wings, screaming maniacally until the boulders around you begin to crack. It’s only when you see the claws emerging from within the rough, round stones that you realize they aren’t rocks at all. The demon’s children are joining the fight, and they look hungry.'
      ],
      rules: [
        'Special Rules: Set the round tracker to 1. Now and at the start of rounds 3, 5, 7, 9, etc., spawn C eggs, represented by numbered tokens (use lettered tokens if you run out), in empty hexes adjacent (or as close as possible) to the Winged Horror. Each egg has 4+(L/2) hit points (rounded up) and is spawned with 1 damage suffered. The eggs are enemies to you and your allies and allies to all other monsters. They perform Heal 1 (self) at initiative 99 each round. If an egg’s hit point value would ever increase beyond its maximum, instead destroy that egg and spawn one normal Night Demon in the hex it occupied.',
        'Special Rules: When the Winged Horror’s hit point value is reduced to below half of its maximum (rounded up) for the first time, it relocates to a.',
        'Map reveal: Tile 10-C (door 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '101.2': {
      code: '101.2',
      title: 'Slave Pens',
      sourcePage: 'Section Book p. 101',
      scenarioNumber: 47,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 04-B (door 3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '101.3': {
      code: '101.3',
      title: 'Chronal Anchor',
      sourcePage: 'Section Book p. 101',
      scenarioNumber: 92,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Place one corridor tile in the d hex.',
        'Map reveal: Tile 02-D (token d).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '101.4': {
      code: '101.4',
      title: 'Vault of Secrets',
      sourcePage: 'Section Book p. 101',
      scenarioNumber: 78,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'Searching through the vault libraries, you find many strange texts among the shelves: “Constructing Constructs,” “The Life and Death of Xangroth the Deathless”, and “The Algox of the North.” There is a lot of hidden knowledge here, but there is no time to sort through it all. More of the Vigil could come down the stairs at any moment and alert the entire estate to your presence.',
        'Eventually, you locate the Codex of Directives, a leather-bound volume with gold embossing that flakes at the edge. You grab what you came for and run for the exit, stepping over the corpses of the guards who stood in your way. You are barely clear of the tunnels when you hear an alarm high above you on the other side of the market wall. Without hesitation, you continue your escape, getting the book back to Dominic as quickly as possible.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 3 prosperity.' },
        { type: 'note', label: 'Make a note on your campaign sheet to read § 105.2 after you complete two additional scenarios.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '101.5': {
      code: '101.5',
      title: 'C-48 Resolution',
      sourcePage: 'Section Book p. 101',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [],
      rewards: [
        { type: 'gold', label: 'PERSUASIVE, INTIMIDATING, OR OUTCAST: You know how to stick to the shadows, lose a tail, and convince anyone too curious that it’s not worth their attention. You wind up in the Boiler District and stash the rug and body behind some discarded crates. If anyone ever did find it, they certainly didn’t trace it back to you. Gain 15 collective gold.' },
        { type: 'gold', label: 'OTHERWISE: You catch the attention of a group of concerned citizens who trail you for a few blocks. Eventually, you convince them to lose interest with a few coins. You leave the rug and corpse in an alley and, if anyone found it thereafter, it certainly wasn’t your problem. Gain 10 collective gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 102 ────────────────────────────────────────────────────────────
    '102.1': {
      code: '102.1',
      title: 'Crypt Basement',
      sourcePage: 'Section Book p. 102',
      scenarioNumber: 57,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 11-C (door 3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '102.2': {
      code: '102.2',
      title: 'Imbuement 30',
      sourcePage: 'Section Book p. 102',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        '“I’ve prepared an experiment that should let you directly absorb some of the essence you’ve collected. If I’m doing my math right, there’s basically no chance it backfires, and, even if it did, it would probably only manifest as a negative in your great-grandchildren, so you’d be long gone by then. Anyway, I’ll leave it up to each of you to decide how much essence to put in.”'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'You may add up to five Bless cards into the monster attack modifier deck. Any Bless added, including those drawn during this experiment, remain in the monster modifier deck for the next scenario.' },
        { type: 'xp', label: 'One character at a time, each character gains an amount of experience determined by doing the following: Shuffle the monster attack modifier deck (with all available monster imbuements). Start with a base value of 15 experience. Draw the top card of the monster attack modifier deck and modify that experience based on the value of the card drawn (ignore added effects and shuffle symbols). You may draw cards and modify the experience value up to three times, drawing one card at a time. Treat all 2x as a +10 and the Null as a -10.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '102.3': {
      code: '102.3',
      title: 'Harried Village',
      sourcePage: 'Section Book p. 102',
      scenarioNumber: 93,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You sprint down the pier and leap onto a large fishing boat just as it untethers its lines and pushes out into the water. A volley of arrows splash harmlessly into the water behind you. By the time the Vermlings swarm the docks, you are out in the open sea.',
        'You collapse onto the deck, panting in exhaustion.',
        '“Thank you for holding off those wretched beasts,” one of the passengers says. “Without you, everyone on this boat would surely be dead.” Despite the wounds you suffered, you assure them you were happy to help—and you aren’t done helping yet.',
        'You request the boat drop you off at the Old Docks in Gloomhaven, and promise you’ll speak with the City Council about providing the village with some additional resources to defend against future attacks. The Council certainly owes you one after saving all these people.'
      ],
      rules: [],
      rewards: [
        { type: 'checkmark', label: 'Each character gains 1 checkmark.' },
        { type: 'reputation', label: 'If you have the global achievement “An Uneasy Peace”, gain 1 The Military reputation. Otherwise, gain one reputation with the ruling faction.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '102.4': {
      code: '102.4',
      title: 'Burning Mountain',
      sourcePage: 'Section Book p. 102',
      scenarioNumber: 90,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: Return to § 97.2 to reference its special rules, if necessary.',
        'Tokens: Door 5, token a, door 6.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '102.5': {
      code: '102.5',
      title: 'Well of the Unfortunate',
      sourcePage: 'Section Book p. 102',
      scenarioNumber: 72,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: The Living Spirits skip all of their move abilities and are immune to all forced movement.',
        'Map reveal: Tile 04-C (door 3; token a).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '102.6': {
      code: '102.6',
      title: 'Slave Pens',
      sourcePage: 'Section Book p. 102',
      scenarioNumber: 47,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: When door 3 is opened, read § 101.2.',
        'Map reveal: Tile 09-D (doors 2 and 3; treasure 76).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 103 ────────────────────────────────────────────────────────────
    '103.1': {
      code: '103.1',
      title: 'Chronal Anchor',
      sourcePage: 'Section Book p. 103',
      scenarioNumber: 92,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Place one corridor tile in the b hexes.',
        'Map reveal: Tile J-19 (tokens b).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '103.2': {
      code: '103.2',
      title: 'Tribal Assault',
      sourcePage: 'Section Book p. 103',
      scenarioNumber: 49,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile D-20 (door 3; tokens a).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '103.3': {
      code: '103.3',
      title: 'Wetlands Ambush',
      sourcePage: 'Section Book p. 103',
      scenarioNumber: 40,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You hear the approach of enemies from all sides, drawn by the commotion.'
      ],
      rules: [
        'Special Rules: Set the round tracker to 1. Until round 3, each character may forgo their top action (discarding the card instead) to create one damage, Immobilize trap in an adjacent unoccupied hex, up to a maximum of six (counting those placed in the initial setup).',
        'Special Rules: At the start of round 3, spawn one normal Savvas Lavaflow and one normal Earth Demon at a and one normal Savvas Icestorm and one normal Wind Demon at c. For three or four characters, additionally spawn one normal Savvas Lavaflow and one normal Flame Demon at b. For four characters, also spawn one elite Savvas Lavaflow at d.',
        'Section Links: When all revealed enemies are dead, read § 85.2.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '103.4': {
      code: '103.4',
      title: 'Sunkeeper Retires',
      sourcePage: 'Section Book p. 103',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'It is a somber moment, but you always knew the Sunkeeper wouldn’t journey with you forever. Having completed their goal, they return to their duties as protector of the Great Oak. Perhaps your paths will cross again someday.'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add events C-96 and C-97 to the city deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 96 },
        { deck: 'city', number: 97 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '103.5': {
      code: '103.5',
      title: 'Vermling Camp',
      sourcePage: 'Section Book p. 103',
      scenarioNumber: 97,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 03-C (doors 2 and 3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '103.6': {
      code: '103.6',
      title: 'Shrine of Strength',
      sourcePage: 'Section Book p. 103',
      scenarioNumber: 53,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Open doors 2. Set up pressure plates according to the character count: for two characters, set up pressure plates b, for three characters, set up b and c, and for four characters, set up all pressure plates. Remove pressure plate a.',
        'Section Links: When all characters are simultaneously occupying pressure plates at the end of a turn, read § 107.4.',
        'Map reveal: Tiles 12-A and 12-D (doors 2; pressure plates b, c, and d).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 104 ────────────────────────────────────────────────────────────
    '104.1': {
      code: '104.1',
      title: 'Lost Island',
      sourcePage: 'Section Book p. 104',
      scenarioNumber: 83,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'Who knew that so many of these creatures could exist on such a small island? You enter the derelict ship and face even more Vermlings. However, you recognize the glimmer of gold coins scattered among the rotting floorboards. These Vermlings have amassed a great hoard here—and since you came all this way, you might as well take it back with you.'
      ],
      rules: [
        'Section Links: When door 2 is opened, read § 32.2.',
        'Map reveal: Tile B-20 (doors 1 and 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '104.2': {
      code: '104.2',
      title: 'Nightmare Peak',
      sourcePage: 'Section Book p. 104',
      scenarioNumber: 50,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'Even as it dies, the giant demon rages, wailing in spite as it tries to claw your throats with its last breath. Finally it lies still, and a snowy quiet washes over the peak. Daylight breaks through and reveals the sweeping landscape.',
        'You take it all in with a deep breath, your own fury retreating with the darkness. The demon’s hateful influence no longer corrupts your minds, though you can’t help but wonder as you descend the mountain: if this lesser evil can affect you so intensely, what might become of your sanity when facing the Gloom itself?'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 prosperity.' },
        { type: 'achievement', label: 'Gain one “End of Corruption” global achievement. If this is your third “End of Corruption” global achievement, read § 79.2.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '104.3': {
      code: '104.3',
      title: 'R-55 Resolution',
      sourcePage: 'Section Book p. 104',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'The earth parts, and out flows a stream of exoskeletons—thousands of insects seeing the light of the sun for the first time. Their slumber has ended. An impossible number flow around you, inspecting you, touching and confirming your presence. Satisfied, the hive spreads outwards and dissolves into the ground, a wave of movement that leaves fresh, aerated land behind them as far as the eye can see.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 prosperity.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '104.4': {
      code: '104.4',
      title: 'Lair of the Unseeing Eye',
      sourcePage: 'Section Book p. 104',
      scenarioNumber: 51,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'A heavy stone door is sliding down from above you as you reach the sanctum of the horrible creature—a giant eyestalk with a gaping maw where its iris should be.',
        'Once again, your mind bends under its influence. You see now that your struggle is pointless, that it’s too late to run from your fate…Giving in to the mercy of the eye’s embrace is truly the only option you have…',
        'But again you refuse its hypnotic lure, and the monster grows angry. Its tentacles undulate in rage as eye stalks sprout from the walls and aim beams of pure darkness. You may have resisted the eye’s maddening call for now, but this fight is far from over.'
      ],
      rules: [
        'Special Rules: Remove all ability cards from the Deep Terror monster ability card deck except for the “Beam of Annihilation” cards.',
        'Special Rules: Shuffle numbered tokens 1–8 face-down. Set the round tracker to 1. At the start of each even round, flip over two of these tokens and spawn one Deep Terror at the hexes corresponding to the revealed numbers: 1 for a, 2 for b, 3 for c, etc. These spawns are normal for two characters, one normal and one elite for three characters, and all elite for four characters. If you ever need to flip a token and there are none remaining face-down, first flip over all face-up tokens and shuffle them face-down. Whenever a Deep Terror dies, the Sightless Eye gains Muddle (ignoring its condition immunity).',
        'Special Rules: At the start of the next round, remove the 11-A tile and door 1 from the scenario. Each figure that was occupying the 11-A tile or door 1 is placed in an empty hex closest to 1. Each character moved in this way suffers hazardous terrain damage.',
        'Special Rules: The Sightless Eye cannot be forced to move or change positions in any way. Whenever the Sightless Eye performs a single-target melee attack ability, it may attack enemies at any distance (but it remains a melee attack ability).',
        'Map reveal: Tile 15-A (door 1; tokens a–h; treasures 27 and 45).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 105 ────────────────────────────────────────────────────────────
    '105.1': {
      code: '105.1',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 105',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        '“You’re uh, you’re sure a different one, aren’t you? Never met one of your kind in Gloomhaven. You got weird… Eyes. And your face is all—hic!—wrong. They let you just walk around like you own the place, huh? Not on my watch, I’ll tell you! We got standards.”',
        'His friend intervenes, grabbing him by the collar. “Please ignore my friend here, he’s just a little into the drink tonight. Doesn’t mean any harm, really sorry.” He fishes out the drunk’s coin purse. “In fact, he’s so sorry he’s going to pick up your next round.”',
        'Your drunken challenger speaks up. “Wait, what?”',
        'His friend grabs him by the ear, continuing. “Yep, you’re getting the next round, so you don’t get beaten to a pulp by some of the strongest mercenaries in here.”',
        'He turns to you with a weak smile. “Again, he’s really sorry.”'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'Gain collective 5 gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '105.2': {
      code: '105.2',
      title: 'Puzzle Book',
      sourcePage: 'Section Book p. 105',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You’ve been avoiding Dominic for the past week while he’s been engrossed with the Codex of Directives, but finally he sends word that he’s ready to talk. As you walk into the small library, he waves a book at you that you haven’t seen before.',
        '“I’ve finished it!” he says enthusiastically.',
        'When you don’t share his enthusiasm, he frowns. “Didn’t I tell you? I was working on my own historical document this whole time: the true history of Gloomhaven. The original ruins, the Upheaval, the Demon War, all of it! And, now that you’ve given me the Codex of Directives, I was finally able to finish it. Soon the entire world will know what those Vigil jerks wanted to keep hidden.”',
        'He places the book on his desk and flips the pages. “What do you think? How would you like to be the first to read it? Give it a peer review?” He finds the page he was looking for and taps it.',
        '“Ah, here it is: the Upheaval. At the very least, you should read about this.” You approach the desk and humor him.',
        'This is the story told by the Aesther Naaret to the commanders of the Demon War:',
        'The ruins on which you now stand were once the capital of an expansive, thriving civilization. There were no Valraths or humans, just a single people, growing and maturing in harmony with their surroundings.',
        'In this place, ancient man had many noble pursuits. They looked into the very large expanse above us, contemplating the stars, and they also looked at the very tiny things that make up everything in this world. The ancient man’s quest for knowledge was vast, and it stretched too far.',
        'With great intensity, the ancient man’s gaze turned to something outside this world – to the infinite planes of being that existed beyond their own. They yearned to travel to them, and to learn what they could from them.',
        'And it was because of this desire that a rift between planes was created, and a great calamity was brought forth. For this new plane housed not the answers to ancient man’s infinite questions, but only the creatures of nightmares – demons bent on the ruination of everything they held dear. Despite all of ancient man’s knowledge and tools, their cities and people were ravaged beyond repair. Their walls turned to rubble and their families were torn apart, eaten, or driven into caves, where they huddled in the dark and waited for the end to come.',
        'This is known as the great Upheaval.',
        'But the end did not come for the ancient humanity as they huddled in the darkness of their caves, insane and broken. The harbingers of the Upheaval, a great army of demons, had succeeded in bringing a once-powerful and glorious civilization to its complete and utter end. This had been a challenge, but hunting down the wretched creatures who now huddled together like rats in a cage – there was no sport in that.',
        'The world lay shattered and ruined before them, and the Gloom grew bored. The forces withdrew and were dispatched to destroy some other world, and the Gloom decided it would be far more interesting and challenging to manipulate the wretched scraps of survivors into destroying themselves.',
        'One group of ancient humans, who had fled far to the south, were taken by the Gloom, their blood tainted with that of the demons. The result was unrecognizable – creatures hopelessly consumed by a relentless bloodlust, half demon and half man.',
        'And then the Gloom watched and waited. The Gloom stood silent as humanity emerged from their caves and began to rebuild themselves. The Gloom smiled at the newfound arrogance of man as they began to expand their territories and take back land from the unforgiving wilds. The Gloom waited for the day when its two creations met on the field of battle and destroyed each other completely.',
        'Dominic watches you from his chair as you finish the passage and look up. He shrugs and slumps back. “I know, I know, answers beget more questions, but I’ve gotta call it finished at some point. Would I like to know more about this Gloom character? Of course. Sounds like the mastermind behind everything, but this is the first time I’ve seen it mentioned in any text I have ever read.',
        '“I’ll tell you what.” Dominic sits up and looks intently at you. “Let me know if you find any more information on this ‘Gloom’ in your travels, and I’ll make sure you’re properly credited when I add it to my book.”'
      ],
      rules: [],
      rewards: [
        { type: 'note', label: 'If scenario 56 is complete, read § 114.1.' },
        { type: 'note', label: 'Otherwise, mark on your campaign sheet to read § 114.1 when scenario 56 is complete.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 106 ────────────────────────────────────────────────────────────
    '106.1': {
      code: '106.1',
      title: 'Chasing Secrets',
      sourcePage: 'Section Book p. 106',
      scenarioNumber: 43,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'Argeise sulks while setting up camp, but once the bonfire is lit, she removes a small metal instrument from her pack. She plays a simple melody for a while as she puffs clouds of crackling blue smoke from her pipe, and her anger over Olenna’s survival slowly ebbs.',
        '“I understand why you let her live,” the Spymaster grunts—the first words she’s spoken in hours. “Killing a surrendering foe…It would have been a disgrace.”',
        'At dawn, a soldier approaches in Vigil colors. “Coward,” Argeise mutters, “she couldn’t even come herself.”',
        '“Greetings, warriors,” the soldier calls. “As promised, the Candlekeeper sends the knowledge you seek.”',
        '“The Gloom corrupted the Eye of the Elements long ago, sealing away its true power,” the courier reports, handing you a rune-covered scroll. “The Vigil discovered a ritual that can break that seal, but it must be performed at a specific temple somewhere in the wilderness—and we don’t know where.”',
        'The soldier stands tall. “And, finally, the Candlekeeper was clear. This discharges the Vigil’s duty to you. When you fall to the Enemy, the Vigil will rise to our destiny. Your strength has earned our respect…but we are not your allies.”',
        '“Not a problem,” Argeise spits, tucking the ritual scroll into a saddlebag. “Mission accomplished, friends. Drinks on me back at the Brown Door.”'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 prosperity.' },
        { type: 'achievement', label: 'Gain “The Candle Kept” global achievement.' },
        { type: 'scenario', label: 'If Wetlands Ambush (40) is complete: New Scenario: Temple of the Elements (44)' }
      ],
      unlocks: [
        { type: 'scenario', number: 44, label: 'Temple of the Elements (if Wetlands Ambush (40) is complete)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '106.2': {
      code: '106.2',
      title: 'Abandoned Sewers',
      sourcePage: 'Section Book p. 106',
      scenarioNumber: 36,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The Vermlings’ blood mixes with the pools of water on the floor. You examine the corpses, but you can’t find any kind of poison.',
        '“Still you feed it,” a thin voice bounces off the dark stone walls, “The Thing beneath the city.” A white-and-brown Vermling steps slowly from behind the pipes. She wears a drooping braided necklace made of a horse’s tail and copper wire—she might be a chieftain, or a priest. “Its poison kills you, yet still you feed it.”',
        'She looks at the battlefield, unafraid of your weapons. “You fought your war to ‘save’ Gloomhaven… Proud. Stupid. You kill each other above, and you feed the enemy below.',
        '“War,” she says, “That’s all it wanted.” She stoops to hold the hand of a Vermling as he breathes his last. “Think,” the priest asks you, “Why does the water turn poison now, after centuries?',
        '“I will tell you: the Thing beneath the city hungered. And you fed it,” Her voice is cold. “Hatred. Death. Despair. It never mattered who came out victorious, as long as you fought and died. You were always part of its plan…and it won.”',
        'The priest reaches to close a dead Vermlings’ eyes. “The Thing feasted on your war and grew past its confines—and now its poison flows into Gloomhaven’s blood.',
        '“We are not the poisoners,” she says. “You are.”',
        'The Vermling’s eyes flare with an angry blue glow, but then her sadness overcomes her rage. “There’s no time for anger now.” Her ears drop slightly. “I am Hazel. You will join me to cleanse the water. If we are to redeem Gloomhaven, we must go deeper, to the place where our city drinks the corruption from below.” (37)'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenarios: Deep Ruins (37), Drake Nest (38)' }
      ],
      unlocks: [
        { type: 'scenario', number: 37, label: 'Deep Ruins' },
        { type: 'scenario', number: 38, label: 'Drake Nest' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '106.3': {
      code: '106.3',
      title: 'Shrine of Strength',
      sourcePage: 'Section Book p. 106',
      scenarioNumber: 53,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You rush forward, closing your hand on the small metal disc that floats above a pedestal in the center of the chamber. Thunder cracks and your foes disappear as quickly as they had come.',
        'You feel a great power welling up from inside, and your vision goes black as the force overwhelms you. When you can see again, the staggering power is gone, but you can feel a subtle difference in your body—you can move a little faster, swing a little harder. You proved your strength, and the shrine granted more of it in kind.'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'Each character gains 30 experience and 2 checkmarks.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '106.4': {
      code: '106.4',
      title: 'Plagueherald Retires',
      sourcePage: 'Section Book p. 106',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'The Plagueherald departs in the night without fanfare or even a goodbye. You wake the next morning to an unpleasant bug bite on your arm, but the rash fades a few days later.'
      ],
      rules: [],
      rewards: [
        { type: 'trait', label: 'Each character gains trait IMMUNITY.' },
        { type: 'event', label: 'Add event C-89 to the city deck and event R-72 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 89 },
        { deck: 'road', number: 72 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '106.5': {
      code: '106.5',
      title: 'Harrower Hive',
      sourcePage: 'Section Book p. 106',
      scenarioNumber: 77,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-H (tokens a).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 107 ────────────────────────────────────────────────────────────
    '107.1': {
      code: '107.1',
      title: 'Clockwork Factory',
      sourcePage: 'Section Book p. 107',
      scenarioNumber: 71,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 04-C (doors 3, 4, and 6; token d).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '107.2': {
      code: '107.2',
      title: 'Fading Lighthouse',
      sourcePage: 'Section Book p. 107',
      scenarioNumber: 63,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: When door 4 is opened, read § 89.4.',
        'Map reveal: Tile 01-F (doors 3 and 4; Goal).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '107.3': {
      code: '107.3',
      title: 'Crypt Basement',
      sourcePage: 'Section Book p. 107',
      scenarioNumber: 57,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'As you strike down another terrifying monster, you are overcome with a compulsion to return to the forge. As you approach, you see the Warden has finished with its work and is standing above a gruesome scepter. You feel an uncontrollable urge to take it and lift it over your head. As you do, the skull at the end of the scepter starts to glow and pulse before releasing a shockwave of green energy throughout the room, reducing your remaining enemies to dust.',
        'The apparition smiles in approval. “Go back into the world. Use the Scepter of Xorn. Spread his plague. The more it spreads, the stronger your connection to him will become. In time, he will reveal to you his final resting place. You have done well so far, Seeker of Xorn. Your journey is almost over.”',
        'As you depart, scepter in hand, the ghost begins to fade from view. “Thank you for finding me, my service is now complete. May the blight ever strengthen you.” You leave the crypt, eager to finally unlock the mysteries of Xorn.'
      ],
      rules: [],
      rewards: [
        { type: 'item', label: 'The character with the Seeker of Xorn personal quest gains “Scepter of Xorn” (Item 147). They may not sell this item.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '107.4': {
      code: '107.4',
      title: 'Shrine of Strength',
      sourcePage: 'Section Book p. 107',
      scenarioNumber: 53,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Open door 3.',
        'Map reveal: Tile 09-B (door 3; Goal).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '107.5': {
      code: '107.5',
      title: 'Cargo Ship',
      sourcePage: 'Section Book p. 107',
      scenarioNumber: 95,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'Just as you’re feeling like you might be able to get this situation under control, the whole ship shudders and a terrifying creak rips through the spine of the ship. The fighting stops for a moment as everyone—pirates, crew, and ocean creatures alike—stare in suspense. The respite doesn’t last long, though. With a final groan, the ship quakes and throws you to the ground. The walls between rooms start to collapse as the ship begins the process of breaking apart.',
        'You have to end the fighting—one way or another—so you can organize an evacuation.'
      ],
      rules: [
        'Special Rules: Immediately open door 2.',
        'Special Rules: Spawn the following monsters at the listed locations based on character count: Two Characters: One normal Deep Terror at each c. Three Characters: One normal Deep Terror at each c. Four Characters: One elite Deep Terror at each c.',
        'Map reveal: Tile 10-A (door 2; treasure 43).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 108 ────────────────────────────────────────────────────────────
    '108.1': {
      code: '108.1',
      title: 'Crypt Basement',
      sourcePage: 'Section Book p. 108',
      scenarioNumber: 57,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 04-A (door 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '108.2': {
      code: '108.2',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 108',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You stop by the University and ask for an expert tinkerer, particularly anyone with knowledge of Harrowers. An eccentric researcher by the name of Tillway invites you into his office.',
        '“Now, what is it that you’re looking to—” you pull out the iridescent Green Carapace artifact. Tillway immediately begins to stammer. “Oh, what a novel item that I haven’t seen… that’s obviously a Harrower, ahem, a Harrower mandible… organic—I mean, of Harrower design, clearly, you can see the… etching. It’s… is it warm? I should… let me get a glass of water, I’ll return momentarily—” as Tillway gets up to leave, you gently escort him back to his chair.',
        '“I truly don’t want trouble, truly. Please, I…” It doesn’t take much more than a glower to get him to spill.',
        '“I… occasionally I help an individual make some equipment. It started about a year ago. All anonymous, very clandestine, hush-hush, you understand. He would ask for certain things that appear to be from a Harrower’s repertoire… hook-guns and grenades and armor and… it was all very novel to me, being a researcher. And as a preeminent expert on all things Harrower, I—” he suddenly remembers this is an interrogation, not a tenure review.',
        '“He pays with good gold, and I don’t ask questions. But I have, on occasion, noticed the equipment I create appearing in news reports about the Green Carapace.” He shrinks down in his seat. “That’s really all I know. Well, that, and he returned a few items of the armor to be resized—I’ve never seen him directly, but I expect he’s a slim individual.”',
        'The presentation ceremony starts momentarily. It’s time to return to Greymare estate, accuse the thief, and recover the star iron.'
      ],
      rules: [],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Option A: Accuse Apollon, Councilman Greymare’s valet', targetSection: '122.2' },
        { label: 'Option B: Accuse Buzar, the visiting Harrower diplomat', targetSection: '120.1' },
        { label: 'Option C: Accuse Caddmia, the diplomat’s Orchid assistant', targetSection: '117.2' }
      ]
    },
    '108.3': {
      code: '108.3',
      title: 'Vault of Secrets',
      sourcePage: 'Section Book p. 108',
      scenarioNumber: 78,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-D (door 2; Goal).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '108.4': {
      code: '108.4',
      title: 'Harrower Hive',
      sourcePage: 'Section Book p. 108',
      scenarioNumber: 77,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 07-C (tokens a).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '108.5': {
      code: '108.5',
      title: 'Windswept Highlands',
      sourcePage: 'Section Book p. 108',
      scenarioNumber: 74,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You grab all the arrowvine you can, then climb carefully back down the mountain to avoid waking up any more drakes. You just hope all the pain and trouble was worth it.',
        'When you return to Gloomhaven, you immediately head to the Mixed District in search of a buyer. Despite your insistence the plant is a rare and extra potent strain, no one is particularly interested in buying a plant that grows everywhere.',
        'You eventually find a tinkerer who is curious about your claims. They offer to brew you a few potions in exchange for the alchemist’s logbook and the map.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 prosperity.' },
        { type: 'item', label: 'Gain “Major Power Potion” (Item 053).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '108.6': {
      code: '108.6',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 108',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'It’s a bloodbath. The streets are stained dark red, and the few guards who still have their lives are cowering in fear. The Inox steal whatever they can find and charge back out the gates before nightfall, leaving the terrified citizenry to pick up the pieces. It’s a good reminder why the military came to power in the first place, and you can be sure this is a lesson that won’t be soon forgotten.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Until the next scenario is completed, no character may buy or sell any items, enhance any cards, or retire. Lose 30 collective gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    }
  });
})();
