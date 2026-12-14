/**
 * Ex Cineribus — Modular Scenario Book Batch 10 (Pages 48–53: Scenarios 40–44)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (40.webp, 40-1.webp, 41.webp, 42.webp, 43.webp, 44.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 *
 * Note: Scenario 43 (Chasing Secrets) merges its Scenario Key onto the existing
 * branching-section entry in js/scenario-db.js without overwriting its verified
 * Milestone 7 sections or initialLinks.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '40': {
      number: 40,
      title: 'Wetlands Ambush',
      mapCoord: 'N9',
      location: 'Lingering Swamp',
      complexity: '2/3',
      designer: 'Kalim Oldziey',
      sourcePage: 'Pages 48–49',
      unlockedBy: '86.1',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 14.2.',
      conclusionSection: '14.2',
      scenarioEffects: [
        'Each character discards two cards at the start of the scenario.'
      ],
      specialRules: [
        'Set up all overlay tiles and enemies on tiles 13-E and 13-B as if they had been revealed but the enemies do not act until door ① has been opened. Remove trap ⓕ for two or three characters and trap ⓖ for two characters.',
        'If a character or character summon would spring one of the traps placed during scenario setup, that figure gains Disarm instead of suffering damage from the trap (they still gain Immobilize).',
        'Remove the following cards from the Savvas Icestorm monster ability deck for the scenario: "Call to the Wind (98)", "Call to the Frost (98)", and "Repulsive Torrent (70)". Similarly, remove the following cards from the Savvas Lavaflow deck: "Call to the Earth (97)", "Call to the Flame (97)", and "Flowing Magma (51)".'
      ],
      mapLayout: ['03-C', '13-E', '13-B', '01-E'],
      scenarioKey: {
        monsters: ['Earth Demon', 'Flame Demon', 'Frost Demon', 'Savvas Icestorm', 'Savvas Lavaflow', 'Wind Demon'],
        overlays: [
          { name: 'Dark Fog', count: 3 },
          { name: 'Light Fog', count: 1 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 2 },
          { name: 'Damage and Immobilize Trap', count: 6 },
          { name: 'Large Hot Coals', count: 2 },
          { name: 'Hot Coals', count: 4 },
          { name: 'Large Water', count: 4 },
          { name: 'Log', count: 2 },
          { name: 'Water', count: 2 },
          { name: 'Tree', count: 2 },
          { name: 'Bush', count: 5 },
          { name: 'Stump', count: 2 }
        ]
      },
      introduction: [
        'You travel southwest from Gloomhaven on an unpleasant hike through the Lingering Swamp. You\'ve been on worse marches, but you were always getting paid for the trouble—somehow it\'s less exciting to wade through briny muck when there\'s no payday waiting on the other end.',
        'As you follow her enchanted map to the Temple of the Elements, Hail relays her knowledge of the Gloom—knowledge she had never revealed to anyone. "I knew him," the Aesther admits, "I mean, I knew it. I knew him before he was...it."',
        'Hail gazes into the past. "He was brilliant. Scintillating. Everyone gravitated to his genius and charm." Her translucent form fades a bit as she walks. "We studied together, laughed together...mourned together. And then...he changed." Hail\'s voice hardens. "He became obsessed, suddenly consumed with some terrible new research.',
        '"So many others followed him, though, just like always, but I left before they completed his mad experiment. So I wasn\'t there to see what happened. But, suddenly one day, I was...gone."',
        'She shakes her head at your quizzical look. "Even after centuries, I still can\'t describe what it was like after. It was like... swimming in nothing. And every once in a while a tiny part of my self would float by, and I\'d cling to it like a raft. And I did that enough times, until—" she gestures at her ghostly body, "—I made it back. Mostly."',
        '"Most of us died. Many are still lost out there and might never come back." Hail crests a hill and looks back at you, stone-faced. "The Gloom unleashed terrible, terrible things on the world, as well as on me and my friends. And if given the chance, it would do so again."',
        'Hail suddenly cracks a smile and points to a tall building over the treeline. "But look, that must be it!" she cries. The Eye of the Elements pulses in excitement.',
        'Just then, gouts of wind and flame scorch the earth around you. "You may not enter the temple," a calm voice says.',
        'A group of Savvas float up onto the crest of the hill, elemental magic surging around them. Their leader speaks in a tranquil tone. "You will turn away. The Temple of the Elements does not welcome outsiders."',
        'You draw your weapons—you don\'t remember asking the temple for permission.',
        'You back your way into the treeline and prepare for battle. A fight on an open field against a group of elemental masters is a good way to get roasted, frozen, and crushed all at once, but if you can draw them into the brush, you might stand a chance.',
        '"Ugh, why is it that everywhere we go," Hail mutters as she follows along, "everyone wants to kill you?"'
      ],
      initialLinks: [
        { section: '60.3', label: 'When any door 1 is opened' }
      ]
    },

    '41': {
      number: 41,
      title: 'Ancient Cistern',
      mapCoord: 'S3',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 50',
      unlockedBy: '29.2',
      requirements: [
        'Into the Depths (Global).'
      ],
      goals: 'The scenario is complete when all Water Pumps have been cleansed. At the end of that round, read 64.4.',
      conclusionSection: '64.4',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      mapLayout: ['15-A', '03-A', '11-A', '13-A'],
      scenarioKey: {
        monsters: ['Black Imp', 'Living Corpse', 'Ooze', 'Night Demon'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Stun Trap', count: 4 },
          { name: 'Huge Water', count: 2 },
          { name: 'Water', count: 5 },
          { name: 'Large Boulder', count: 1 },
          { name: 'Boulder', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The Vermling priest Hazel assured you that this passageway filled with centuries-old stagnant water would lead you to the source of the poison that\'s filtering into Gloomhaven\'s water supply. You\'re glad for the assurance, because as you proceed, the fetid water soon grows black as a cloudy night sky. Your enchanted drakescale belts speed you through the water and keep your body dry, but you can still feel the congealed chunks of ancient, unidentifiable material sloshing past your skin.',
        'A few minutes later, you see a light in the distance...but you can tell the belt\'s energy is about to give out. You kick harder, willing the enchantment to last until you\'re free of this nauseating liquid. Your belt\'s magic dies just as you emerge on the other side of the flooded hallway, and in the end you make it out mostly dry, with only a wet pair of boots. You resolve to burn them when you get home.',
        'You\'re distracted from your footwear, though, by a vile gurgling sound. Globs of noxious ooze undulate toward you, and undead monstrosities wade, unfeeling, through the acidic sludge.',
        'Well, if your boots weren\'t ruined before, they\'re about to be. You draw your weapons and charge ahead.'
      ],
      initialLinks: [
        { section: '47.2', label: 'When door 5 is opened' }
      ]
    },

    '42': {
      number: 42,
      title: 'Secluded Valley',
      mapCoord: 'K1',
      location: 'Watcher Mountains',
      complexity: '2/3',
      designer: 'Dennis Vögele',
      sourcePage: 'Page 51',
      unlockedBy: '67.3',
      goals: 'The scenario is complete when all enemies in it are dead and both objectives have been destroyed. At the end of that round, read 110.4.',
      conclusionSection: '110.4',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      mapLayout: ['13-B', '13-E', '15-B', '09-D'],
      scenarioKey: {
        monsters: ['Cave Bear', 'City Guard', 'Forest Imp', 'Hound', 'Stone Construct'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 3 },
          { name: 'Log', count: 3 },
          { name: 'Tree', count: 3 },
          { name: 'Book Shelf', count: 1 },
          { name: 'Bush', count: 5 },
          { name: 'Stump', count: 3 },
          { name: 'Wheel (Objective)', count: 2 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'You sit at a wobbly table in the Brown Door, a rough pub in the Old Docks district that reeks of stale beer and seaweed. You prefer the less pungent air of the Sleeping Lion Inn, but given the number of unexpected visitors you\'ve received there lately, you decided that too many people know where to find you.',
        '"Say, friends, share a drink?" A sea-tossed Quatryl flops onto an empty chair and sloshes a few mugs of brackish ale onto the table. "I wouldn\'t drink that," she whispers, "Just blend in while we talk." She peels back her hood and you recognize Argeise Gantry, the military\'s Spymaster. So much for people not knowing where to find you.',
        '"How much do you know about the Vigil?" she asks. You remember that the Spymaster had some nasty words about the Vigil, but First Shield Harmon told you that the Vigil is simply a group of researchers who work with the military.',
        'Argeise scoffs. "\'Researchers\' is one way to say it. \'Intolerant, oppressive goons\' is another. They\'re extremists who believe that humans—and only humans—are destined to rule Casskia. But more importantly," she leans in, "their specialty is the Gloom—and anything connected to it," she nods meaningfully to the Eye of the Elements.',
        '"The Vigil\'s idea of \'research\' is to steal any text that even gets close to mentioning the Gloom or its history, because only they can defeat the Gloom, and nobody else is worthy of the knowledge." Argeise rolls her eyes. "So, if there\'s any book that can help you with that orb, the Vigil has it."',
        'A couple of off-duty soldiers walk into the tavern and Argeise throws her hood up.',
        '"They keep their books in a secret library here in the city," Argeise says, "and whenever their shelves are full, they load everything onto a wagon bound for the Vigil hideout in the Watcher Mountains."',
        'The Spymaster\'s eyes glimmer. "Conveniently, \'someone\' tipped the Vigil off about a huge hoard of Gloom books just last week," she puffs with pride, "and the idiots did what they always do—storm in and grab more books than they could carry.',
        '"So that means," Argeise says with a smile, "their wagon is loading up right now; it leaves tomorrow. The Vigil libraries are well guarded, but if we hit the wagon in transit, we\'ll have a much easier time picking through the goods.',
        'Her eyes flash with unburied rage. "I\'m coming with you. I wouldn\'t miss the chance to put a knife in a few Vigil bellies." She stands to go. "I\'ll get horses and meet you at dawn. Oh, and if Harmon asks, we\'re going to...um...watch a garralev migration."',
        'You ride to the foothills of the Watcher mountains, where you catch up to the Vigil wagon as it enters a narrow valley. As you race toward your goal, though, shouts ring from the ridges above. Arrows rattle off the stones, and the wagon driver whips his animals to a gallop as Vigil troops sprint down to cut you off. If you\'re going to catch that wagon, you\'ll have to take out its escort first.'
      ],
      initialLinks: [
        { section: '83.4', label: 'When door 1 is opened' }
      ]
    },

    '43': {
      scenarioKey: {
        monsters: ['Candlekeeper Trice (Boss)', 'City Guard', 'Hound', 'Stone Construct'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 3 },
          { name: 'Log', count: 1 },
          { name: 'Tree', count: 1 },
          { name: 'Bush', count: 3 },
          { name: 'Stump', count: 2 },
          { name: 'Book Shelf (Objective)', count: 1 }
        ]
      }
    },

    '44': {
      number: 44,
      title: 'Temple of the Elements',
      mapCoord: 'O9',
      location: 'Lingering Swamp',
      complexity: '2/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 53',
      unlockedBy: '14.2, 80.3, 106.1, or 132.4',
      goals: 'The scenario is complete when all the Elemental Tethers have been destroyed and all Cultists are dead. At the end of that round, read 90.1.',
      conclusionSection: '90.1',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      specialRules: [
        'Each Elemental Tether has 2+C×L hit points, is an enemy to you and an ally to all monsters, and provides a bonus to all Demons until it is destroyed.',
        'ⓐ Maximum hit points increased by 2.',
        'ⓑ Add Wound to all attacks.',
        'ⓒ Add Push 1, Muddle to all attacks.',
        'ⓓ Gain Retaliate 1.',
        'Once an Elemental Tether has been destroyed, all characters and character summons gain a bonus for the remainder of the scenario, corresponding to the Tether:',
        'ⓐ Perform Heal 1 (self) at the start of each of their turns.',
        'ⓑ Add +1 Attack to all their attacks.',
        'ⓒ Add +2 Move to all their move abilities.',
        'ⓓ Add Pierce 2 to all their attacks.',
        'Whenever an Elemental Tether is destroyed, spawn one Cultist at ⓔ.',
        'These spawns are normal for two characters, elite each second spawn for three characters, and all elite for four characters. When the last Tether is destroyed, spawn one additional Cultist at ⓔ (two total).'
      ],
      mapLayout: ['02-D', '04-C', '04-A', '15-A', '03-A', '03-D'],
      scenarioKey: {
        monsters: ['Cultist', 'Earth Demon', 'Flame Demon', 'Frost Demon', 'Living Bones', 'Wind Demon'],
        overlays: [
          { name: 'Stone Door', count: 5 },
          { name: 'Hot Coals', count: 7 },
          { name: 'Rubble', count: 2 },
          { name: 'Boulder', count: 3 },
          { name: 'Ice Block', count: 2 },
          { name: 'Elemental Tether (Objective)', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You approach the Temple of the Elements, where the Seer of the Watcher Mountains told you how to unleash the hidden power within the Eye of the Elements. You obtained a ritual from the Vigil to do exactly that, and Hail offered to guide you to the temple and perform the ritual herself. You\'re almost prepared to face your greatest foe, but you\'ll need to master the Eye\'s power if you want to end the Gloom\'s corruption for good.',
        'Hail remains outside while you step in to secure the tower. As you do, you notice signs of recent visitors—smoldering torches, footprints in the dust. You enter the main chamber as a group of hooded figures leaps from the shadows.',
        '"You\'re too late," a cultist of the Gloom crows. "We control this temple, and its power serves our master!"'
      ],
      initialLinks: [
        { section: '97.5', label: 'When door 1 is opened' },
        { section: '118.1', label: 'When door 2 is opened' },
        { section: '48.4', label: 'When door 3 is opened' },
        { section: '43.3', label: 'When door 4 is opened' },
        { section: '99.2', label: 'When door 5 is opened' }
      ]
    }
  });
})();
