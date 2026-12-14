/**
 * Ex Cineribus — Modular Scenario Book Batch 15 (Pages 80–84: Scenarios 65–69)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (65.webp, 66.webp, 67.webp, 68.webp, 69.webp) and
 * cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 *
 * Note: Scenario 69 (Corrupted Cove) already carries its full Milestone 7
 * entry and 3 verified sections (132.1, 76.2, 36.2) in js/scenario-db.js;
 * this batch enriches it cleanly with its Scenario Key and conclusionSection
 * without overwriting its verified sections.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '65': {
      number: 65,
      title: 'Hero\'s Mausoleum',
      mapCoord: 'J11',
      location: 'Lingering Swamp',
      complexity: '1/3',
      designer: 'Dennis Vögele',
      sourcePage: 'Page 80',
      unlockedBy: 'Personal Quest 12',
      requirements: [
        '"Implement of Light" personal quest.'
      ],
      goals: 'The scenario is complete when all enemies in it are dead and the goal treasure tile has been looted. At the end of that round, read 122.4.',
      conclusionSection: '122.4',
      scenarioEffects: [
        'Each character gains Curse.'
      ],
      specialRules: [
        'If the character with the "Implement of Light" personal quest exhausts before looting the treasure tile, the scenario is lost.'
      ],
      mapLayout: ['16-B', '15-A'],
      scenarioKey: {
        monsters: ['Crystal Rot', 'Living Bones', 'Living Corpse', 'Living Spirit'],
        overlays: [
          { name: 'Stone Door', count: 1 },
          { name: 'Rubble', count: 5 },
          { name: 'Sarcophagus', count: 3 },
          { name: 'Stone Pillar', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'It didn\'t take much to convince your new friends to come here. Maybe they were moved by your single-minded, passionate focus on your mission to protect the weak and drive back evil. Or maybe it was because this adventure involved an ancient mausoleum and a legendary artifact lost to time.',
        'It\'s these noble thoughts that keep morale high while trekking through the muck of the Lingering Swamp in search of the tomb. Despite the length of the journey, your painstaking research does not lead you astray.',
        'You eventually find a moss-covered stone archway set into the side of a hill and your excitement builds. What great deeds was this hero responsible for? What magical equipment, long forgotten by history, was buried with them? What light might you bring into this world using whatever you find within?',
        'After clearing out centuries of overgrowth and cobwebs, you enter the tomb. Emerging into a narrow hallway, you sigh. Of course the tools of a great hero of the light would be guarded by undead horrors and manifestations of evil. The irony is not lost on you.'
      ],
      initialLinks: [
        { section: '52.1', label: 'When door ① is opened' }
      ]
    },

    '66': {
      number: 66,
      title: 'A Friend in Need',
      mapCoord: 'F11',
      location: 'Corpsewood',
      complexity: '2/3',
      designer: 'Dennis Vögele',
      sourcePage: 'Page 81',
      unlockedBy: '122.5',
      requirements: [
        '"Adoptive Parent" personal quest.'
      ],
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 127.3.',
      conclusionSection: '127.3',
      specialRules: [
        'Door ① is locked. The bear is untargetable and does not act (do not draw a card from its ability card deck). When the elite Bandit Scout dies, it drops a key, represented by a numbered token (in addition to its money token). This key can be looted by the character with the "Adoptive Parent" personal quest.'
      ],
      mapLayout: ['12-B', '01-E', '02-E', '15-B'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'Bandit Scout', 'Cave Bear', 'Hound'],
        overlays: [
          { name: 'Dark Fog', count: 1 },
          { name: 'Wooden Door', count: 1 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Log', count: 1 },
          { name: 'Rubble', count: 1 },
          { name: 'Barrel', count: 2 },
          { name: 'Bush', count: 4 },
          { name: 'Cabinet', count: 2 },
          { name: 'Crate', count: 2 },
          { name: 'Stalagmites', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The Vermling leads you to the bandit camp, deep in the Corpsewood, where you hope to find the bear. The camp is pretty pitiful: a derelict shack by a clearing and a pile of smoldering trash. A primitive thatch door partially obscures the entrance to a cave.',
        'The bandits look malnourished and feeble—although their knives and arrows still look plenty sharp. You can make out the sounds of more bandits, laughing and hollering, in the hut. You also hear a familiar growling coming from the cave.',
        'The bandits inside would surely notice any scuffle in the clearing. Since you aren\'t sure how many there are, a frontal assault seems unwise.',
        '"Their minds are weak," your new Vermling ally whispers, eyes closed and a paw at its temple. You look up and see the bandits in the clearing have started moving. Their movements are stiff and twitchy, their legs jerking with each step as if they\'re fighting against themselves. They disappear into the woods. "That won\'t last forever. Go!"',
        'You slip into the cave undetected and immediately spot your furry friend in a cage surrounded by a handful of bandits. You close the door behind you and bar it. Now they\'re trapped in here with you.'
      ],
      initialLinks: [
        { section: '6.2', label: 'When the character with the "Adoptive Parent" personal quest ends their turn in a hex adjacent to the bear while holding the key' }
      ]
    },

    '67': {
      number: 67,
      title: 'Temple of the Eclipse',
      mapCoord: 'D2',
      location: 'Dagger Forest',
      complexity: '2/3',
      designer: 'Marcel Cwertetschka',
      sourcePage: 'Page 82',
      unlockedBy: '74.3',
      goals: 'The scenario is complete when the Colorless is dead. At the end of that round, read 117.3.',
      conclusionSection: '117.3',
      specialRules: [
        'At the start of each odd round, infuse Light. At the start of each even round, infuse Dark.',
        'Looting the first treasure tile gives that character the Crystal of Zenith. Looting the second treasure tile gives that character the Sphere of Midnight. These are not items, but having them will be useful in the scenario.'
      ],
      mapLayout: ['11-A', '11-C', '04-A'],
      scenarioKey: {
        monsters: ['The Colorless (Boss)', 'Ancient Artillery', 'Night Demon', 'Stone Construct', 'Sun Demon'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Poison and Immobilize Trap', count: 6 },
          { name: 'Altar', count: 1 },
          { name: 'Stone Pillar', count: 5 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'Dark clouds fill the sky as you approach your destination: a small temple hidden in the Dagger Forest. The wanted poster you came across for "The Colorless" indicated you\'d find the rogue Savvas here.',
        'At first glance, the building seems abandoned, but, once you are inside, you are transfixed by a fascinating sight: an eternal twilight sky spans over you. Caught between night and day, the room is illuminated by a strange glow. A quick survey of your surroundings, however, indicates that you are not welcome. Demons of light and shadow approach. What did this Savvas get itself into?'
      ],
      initialLinks: [
        { section: '98.2', label: 'When door ① is opened' }
      ]
    },

    '68': {
      number: 68,
      title: 'Sunken Vessel',
      mapCoord: 'N17',
      location: 'Misty Sea',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 83',
      unlockedBy: '12.1',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 95.3.',
      conclusionSection: '95.3',
      scenarioEffects: [
        'Each character gains Immobilize.'
      ],
      mapLayout: ['12-C', '07-A', '10-A', '02-E'],
      scenarioKey: {
        monsters: ['Frost Demon', 'Living Spirit', 'Lurker Soldier'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Wooden Door', count: 1 },
          { name: 'Damage and Stun Trap', count: 3 },
          { name: 'Thorns', count: 2 },
          { name: 'Large Water', count: 4 },
          { name: 'Water', count: 5 },
          { name: 'Barrel', count: 2 },
          { name: 'Crystal', count: 2 },
          { name: 'Rock Column', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You clutch the fragments of the map you found to your chest, afraid of the harsh winds ripping it from your hands and into the sea. You\'ve been sailing your small rented ship in circles off the coast of the Lingering Swamp for what feels like ages, looking for this forgotten shipwreck. Despite the indecipherable charts and figures covering the map, you are emboldened when you occasionally spot a landmark that matches something on the aged parchment.',
        'Finally, after days of salty sea spray drying out your skin, you catch a glimpse of a foreboding island on the horizon. As you approach, you can make out a battered ship pinioned against the island\'s shoals, half sunken and barely held together.',
        'You sail around to the far side of the island, where a remote and inviting beach allows for safer anchoring. The thought of what treasures await you warms you against the wind, but you also wonder what dangers might be guarding the shipwreck. As your dinghy makes its way to the shore, you see a school of Lurkers rise up from the surf to greet you. They must have been following your ship from the depths, waiting for the opportune time to strike.',
        'You aren\'t likely to survive a Lurker attack on this small rowboat. You splash your oars in the water and race for the shore, hoping to beat them to the beach.'
      ],
      initialLinks: [
        { section: '90.3', label: 'When door ① is opened' }
      ]
    },

    '69': {
      conclusionSection: '36.2',
      scenarioKey: {
        monsters: ['Black Imp', 'Deep Terror', 'Lurker Soldier', 'Ooze'],
        overlays: [
          { name: 'Dark Fog', count: 1 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 3 },
          { name: 'Poison and Immobilize Trap', count: 5 },
          { name: 'Water', count: 6 },
          { name: 'Rock Column', count: 6 },
          { name: 'Stalagmites', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      }
    }
  });
})();
