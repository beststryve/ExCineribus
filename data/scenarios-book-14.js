/**
 * Ex Cineribus — Modular Scenario Book Batch 14 (Pages 73–79: Scenarios 60–64)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (60.webp, 61.webp, 62.webp, 62-1.webp, 63.webp, 64.webp, 64-1.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '60': {
      number: 60,
      title: 'Bandit\'s Wood',
      mapCoord: 'G4',
      location: 'Dagger Forest',
      complexity: '1/3',
      designer: 'Marcel Cwertetschka',
      sourcePage: 'Page 73',
      unlockedBy: '128.4',
      requirements: [
        '"Take Back the Trees" personal quest.'
      ],
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 95.2.',
      conclusionSection: '95.2',
      mapLayout: ['13-B', '03-C', '01-E', '15-B'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'Bandit Scout', 'Hound', 'Rending Drake'],
        overlays: [
          { name: 'Light Fog', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Log', count: 3 },
          { name: 'Bush', count: 5 },
          { name: 'Stump', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'With the help of the map to the bandit\'s camp, it\'s trivial to make your way quickly out of the fog and back onto the path. It doesn\'t take long to arrive at the spot circled on the map. But, before you can do any reconnaissance on the camp, you hear a low chuckle and a deep, animalistic growl coming from up the road.',
        '"Well, hello there. You take a wrong turn?" A man in a purple cloak watches you, smiling sinisterly. His hound snarls and lunges, straining at its collar. The man holds the leashed animal back, but just barely. "These are our woods you\'re passing through. We—" the man pauses, his smile fading as several well-armed outlaws emerge from the treeline, "—strongly encourage folks to pay a tribute." The bandits laugh, then start to advance.',
        'You draw your weapons. It\'s time to end this.'
      ],
      initialLinks: [
        { section: '85.1', label: 'When door ① is opened' }
      ]
    },

    '61': {
      number: 61,
      title: 'Dangerous Grove',
      mapCoord: 'F1',
      location: 'Dagger Forest',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 74',
      unlockedBy: '55.3',
      requirements: [
        '"Finding the Cure" personal quest.'
      ],
      goals: 'The scenario is complete when all enemies in it are dead and the goal treasure tile has been looted. At the end of that round, read 118.5.',
      conclusionSection: '118.5',
      scenarioEffects: [
        'Each character adds two -1 cards to their attack modifier deck.'
      ],
      mapLayout: ['15-B', '04-B', '01-E', '13-E'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Forest Imp', 'Hound'],
        overlays: [
          { name: 'Light Fog', count: 2 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Damage and Immobilize Trap', count: 3 },
          { name: 'Thorns', count: 3 },
          { name: 'Log', count: 3 },
          { name: 'Tree', count: 3 },
          { name: 'Bush', count: 3 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"Okay, so." Professor Haltrip, a Quatryl researcher from the University, sighs. "So, it\'s not bad, but it\'s definitely not good. Alchemy is a very precise science. You can\'t just go around substituting ingredients with whatever you have laying around like it\'s Black Imp Stew."',
        'He turns, climbing onto a stool under his chalkboard, and begins scribbling furiously. He mutters to himself as the board fills up with equations and diagrams. "Carry the three, compensate for the extra nitrates, re-attenuate the biovariance in the radial containment centrifuge... yes. Yes! Okay, I\'ve got it."',
        'He turns back to you excitedly. "There\'s one more ingredient that should stabilize the..." The Quatryl notices your confused expression. "You know what? Nevermind. Just get me some fruit from a passionivy plant. I know exactly where it grows, too. But..." Professor Haltrip\'s face falls a bit. "It uh... might be dangerous."',
        'What else is new?'
      ],
      initialLinks: [
        { section: '78.2', label: 'When door ① is opened' }
      ]
    },

    '62': {
      number: 62,
      title: 'Alchemy Lab',
      mapCoord: 'Q3',
      location: 'Gloomhaven',
      complexity: '3/3',
      designer: 'Drew Penn',
      sourcePage: 'Pages 75–76',
      unlockedBy: '118.5',
      requirements: [
        '"Finding the Cure" personal quest.'
      ],
      goals: 'The scenario is complete when 4 goal treasure tiles have been looted and all characters are occupying tile 01-B or 06-B or have exhausted while occupying those tiles. At the end of that round, read 125.2.',
      conclusionSection: '125.2',
      specialRules: [
        'Set the round tracker to 1. If any character becomes exhausted while not occupying tile 01-B or 06-B, the scenario is lost. If the round tracker advances beyond the 12th round, the scenario is lost.',
        'At the start of each round, each character occupying tile 06-B or 01-B removes all damage tokens from their character mat. Each character not occupying tile 06-B or 01-B suffers Damage X/2 (rounded up), where X is the number of damage tokens on their character mat, and then places one damage token on their mat.',
        'At the start of each round, if there is no water tile at ⓐ, place one 1-hex water tile at ⓐ. Whenever any character ends their turn adjacent to ⓐ, if they are not already carrying a water tile, they may remove the water tile at ⓐ and place it on their mat. Whenever a character with a water tile on their mat ends their turn occupying a tile other than 06-B and 01-B, they may remove the water tile from their mat to move the round tracker backward three rounds or to remove three damage tokens from their mat.',
        'Rubble objectives are enemies to you and allies to all monsters. They have C+L hit points. Whenever an objective is destroyed, replace it with a corridor tile (revealing any newly connected room).',
        'For two and three characters, set up ⓑ, and for two characters additionally set up ⓒ. These are Robotic Lab Helpers. They do not affect whether a hex is considered occupied for the purpose of movement or summoning, but they cannot enter a hex occupied by a figure. They cannot be targeted or interacted with by any abilities and they cannot open doors. They perform Move 3 at initiative 99 each round, controlled by you. They may carry and use water tiles following the same rules as characters and may loot goal treasure tiles with end-of-turn looting. Place corresponding letter tokens next to the map to track what they are carrying. All Robotic Lab Helpers carrying treasure tiles must be occupying tile 01-B or 06-B to successfully complete the scenario.'
      ],
      mapLayout: ['01-B', '02-G', '02-C', '02-E', '06-B', '07-D', '10-D'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Giant Viper', 'Hound', 'Ooze', 'Spitting Drake'],
        overlays: [
          { name: 'Wood Door', count: 2 },
          { name: 'Corridor', count: 4 },
          { name: 'Log', count: 1 },
          { name: 'Water', count: 5 },
          { name: 'Bookcase', count: 2 },
          { name: 'Barrel', count: 2 },
          { name: 'Cabinet', count: 1 },
          { name: 'Crate', count: 2 },
          { name: 'Nest', count: 1 },
          { name: 'Rubble (Objective)', count: 3 },
          { name: 'Treasure', count: 4 }
        ]
      },
      introduction: [
        'You arrive at the University with the final ingredient necessary to stabilize your potion and cure the disease that\'s spreading. You find the Quatryl researcher in her lab, laboring over flasks and beakers filled with bubbling liquids.',
        '"Ah, you found it!" she squeals. She grabs the passionivy fruit out of your hands. "Oh, this one is very potent. Just what we need to regulate the reaction." She glances at her chalkboard, double checking her calculations, then squeezes the fruit over a beaker filled with steaming green liquid. As the juice drips into the concoction, it turns a deep shade of red.',
        'The Quatryl looks puzzled. Her eyes dart between the reddening mixture and the chalkboard. "Oh, wait. That should have been a four, not a three... Hmm. We should run." She throws the fruit to you then sprints out of the room.',
        'You just make it into the hallway when an explosion rips through the room behind you, rocking the building. Over the shriek of the alarms, you can hear the Quatryl call out: "The rest of your ingredients are in the storage rooms! If you get them, we can still craft your potion. I\'ll meet you outside."',
        'Stumbling down the hallway through the thickening smoke, you see a Valrath with a surgeon\'s bonesaw running towards—no—past you. She yells over her shoulder "They\'re free. The explosion knocked the cage doors open—they\'re free!"',
        'As if this day couldn\'t get any worse...'
      ],
      initialLinks: [
        { section: '121.1', label: 'When door ① is opened' },
        { section: '116.1', label: 'When door ② is opened' },
        { section: '79.4', label: 'The first time one of rubble ③ or ④ is destroyed' },
        { section: '136.5', label: 'When rubble ⑤ is destroyed' }
      ]
    },

    '63': {
      number: 63,
      title: 'Fading Lighthouse',
      mapCoord: 'N11',
      location: 'Lingering Swamp',
      complexity: '3/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 77',
      unlockedBy: '115.2',
      requirements: [
        '"The Fall of Man" personal quest.'
      ],
      goals: 'The scenario is complete when all the goal treasure tiles have been looted. At the end of that round, read 43.4.',
      conclusionSection: '43.4',
      scenarioEffects: [
        'Each character gains Brittle.'
      ],
      specialRules: [
        'Set the round tracker to 1. The monsters in the scenario are split into two groups. Oozes and Giant Vipers constitute "Group 1." Flame Demons and Frost Demons constitute "Group 2."',
        'During all odd rounds, starting with the first, only Group 1 monsters activate and can be affected by abilities. During these rounds, Group 2 monsters do not activate and are unaffected by all abilities. All figures can move through hexes containing Group 2 monsters, but cannot end their movement, summon, or place overlay tiles in those hexes.',
        'During even rounds, the exact opposite is the case. Group 2 monsters act normally, while Group 1 monsters do not activate and are unaffected by all abilities. Do not flip ability cards for monsters that do not activate that round.',
        'The treasure tiles can only be looted by forgoing a bottom action (discarding the card instead) while occupying or adjacent to the hex containing the treasure tile or with a loot ability. They cannot be looted by normal end-of-turn looting.'
      ],
      mapLayout: ['03-A', '01-F', '04-A', '01-C', '15-A'],
      scenarioKey: {
        monsters: ['Flame Demon', 'Frost Demon', 'Giant Viper', 'Ooze'],
        overlays: [
          { name: 'Stone Door', count: 4 },
          { name: 'Damage and Immobilize Trap', count: 2 },
          { name: 'Stairs', count: 2 },
          { name: 'Wall Section', count: 2 },
          { name: 'Nest', count: 1 },
          { name: 'Stone Pillar', count: 5 },
          { name: 'Treasure', count: 4 }
        ]
      },
      introduction: [
        'You follow the trail of mysterious stones as they drift in and out of existence, leading you closer and closer to your answers. Through a break in the trees, you can just make out a lighthouse. Then, the lighthouse is gone. Then, back again. Phasing in and out of existence, at the same frequency as the stones.',
        'After an arduous approach, you\'re finally standing on the southern cliffs overlooking the Misty Sea. Before you, the antiquated lighthouse fades in and out of sight, as if it\'s being pulled back and forth between two planes of existence. A gaping hole near the top suggests there had been an explosion inside, long ago.',
        'The building\'s architecture and construction is like nothing you\'ve ever seen—its surface is impossibly smooth, without seams or mortar. It must have been built by those who came before. You enter without hesitation, knowing this place\'s unique condition is the key to your search. You hope to find some evidence of what happened here—journals, notes, letters... anything to help you unravel the mystery that\'s consumed you for so long.'
      ],
      initialLinks: [
        { section: '83.1', label: 'When door ① is opened' }
      ]
    },

    '64': {
      number: 64,
      title: 'Roots of Chaos',
      mapCoord: 'E7',
      complexity: '3/3',
      designer: 'Drew Penn',
      sourcePage: 'Pages 78–79',
      unlockedBy: '14.3',
      requirements: [
        '"Aberrant Slayer" personal quest.'
      ],
      goals: 'The scenario is complete when the Convergence is dead. At the end of that round, read 113.4.',
      conclusionSection: '113.4',
      scenarioEffects: [
        'Each character gains Wound.'
      ],
      specialRules: [
        'The Chaos Demon is the Convergence. It has Y×C×2 hit points, where Y is a normal Chaos Demon\'s regular hit point value, and it gains Safeguard at the start of the scenario.',
        'Shuffle numbered tokens ①–⑥ face-down. At the start of each round, flip over one of these tokens. If you ever need to flip a token and there are none remaining face-down, first flip over all face-up tokens and shuffle them face-down. Each numbered token corresponds to a type of demon and its element. ① is Flame, ② is Frost, ③ is Wind, ④ is Earth, ⑤ is Sun, and ⑥ is Night. When you flip that demon type\'s number, first infuse the corresponding element.',
        'If there are any of that demon type alive, those demons skip their turns (but are still considered to have the initiative of their flipped ability card for the purpose of focusing), and the Convergence is immune to all damage for the round except for damage suffered from demon deaths. While the Convergence is immune to damage, summons will not focus it.',
        'If there are none of that demon type alive, the Convergence does not act that round (do not draw a card from its ability card deck) but has an initiative of 01 for the purpose of focusing. Instead, spawn one of the corresponding demon type at the appropriate hex: ⓐ for Flame, ⓑ for Frost, ⓒ for Wind, ⓓ for Earth, ⓔ for Sun, and ⓕ for Night.',
        'These spawns are all normal for two characters, elite each second spawn for three characters, and all elite for four characters.',
        'Whenever a demon dies, the Convergence suffers Damage L/2+2 (rounded up).'
      ],
      mapLayout: ['12-C', '12-A', '03-A', '09-D'],
      scenarioKey: {
        monsters: ['Chaos Demon', 'Earth Demon', 'Flame Demon', 'Frost Demon', 'Night Demon', 'Sun Demon', 'Wind Demon'],
        overlays: [
          { name: 'Large Corridor', count: 3 },
          { name: 'Hot Coals', count: 4 },
          { name: 'Thorns', count: 2 },
          { name: 'Rubble', count: 3 },
          { name: 'Sarcophagus', count: 1 },
          { name: 'Altar', count: 1 },
          { name: 'Crystal', count: 2 },
          { name: 'Stone Pillar', count: 2 }
        ]
      },
      introduction: [
        'You may never know why this chaos demon chose you to torment and torture. But after the ritual revealed its location, you\'re ready to turn the tables. Marching closer and closer to the place where you sensed the eddies and churning in the elemental rivers, the visions and blackouts get stronger and more frequent. Your grasp on sanity is slipping away, but at least you\'re confident this is the right direction.',
        'You walk through a break in the treeline and stop at the edge of a strange sinkhole. The ground beneath you buckles and twitches, the shadows of the trees don\'t seem to line up with the rays of the sun, the wind stutters and shifts directions violently. The air buzzes with an unnatural energy, and it feels like reality is going slightly astray.',
        'This is it. Your inner demon is in this cavern, but a strange darkness over the pit makes it impossible to see what\'s happening below. There\'s only one thing to do, only one way to save your mind before you\'re lost to the chaos demon\'s corruption forever.',
        'You steel yourself, then leap into the unknown.'
      ],
      initialLinks: []
    }
  });
})();
