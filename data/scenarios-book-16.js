/**
 * Ex Cineribus — Modular Scenario Book Batch 16 (Pages 85–90: Scenarios 70–74)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (70.webp, 71.webp, 72.webp, 73.webp, 74.webp, 74-1.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '70': {
      number: 70,
      title: 'Underwater Lagoon',
      mapCoord: 'L17',
      location: 'Misty Sea',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 85',
      unlockedBy: '120.3',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 68.3.',
      conclusionSection: '68.3',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      mapLayout: ['04-D', '12-B', '15-B'],
      scenarioKey: {
        monsters: ['Forest Imp', 'Ooze', 'Rending Drake'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Damage Trap', count: 3 },
          { name: 'Huge Water', count: 2 },
          { name: 'Large Water', count: 5 },
          { name: 'Water', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You head to the New Docks to meet the Orchid sea captain who overcame their fear of the Chained Isle with your promise of treasure. She takes the map you found and reviews it with her navigator, prepares the ship, and you get underway.',
        'You don\'t have to sail far before you arrive at your destination and the captain drops anchor. "Okay." She turns towards you. "We did our part. You\'re up."',
        'The crew lowers a dinghy into the water and you climb in. As she passes you the map, you catch her eyes flickering to the island as she says "Good luck." You feel like she means that in more ways than one.',
        'Following your map, you row toward the island and quickly find your destination: a triangle of rocky outcroppings along the coast. You peer over the side of the boat and can just barely make out a dark shape under the shimmering blue water. It looks like the mouth of a cave. You take a deep breath and leap into the sea.',
        'After getting your bearings underwater, you swim to the dark shape you saw from the surface. It\'s not just a cave—it\'s a tunnel. You follow it a short ways, and when it turns upward you emerge from the water into a beautiful earthen cave full of colorful, crystalline plant life. In the distance, you see a pool of water that radiates a vibrant shade of blue. Unfortunately, you also see the more hostile forms of life that inhabit the cavern. Oozes stir at your presence and advance toward you, hungry for an easy meal.'
      ],
      initialLinks: [
        { section: '91.3', label: 'When door ① is opened' }
      ]
    },

    '71': {
      number: 71,
      title: 'Clockwork Factory',
      mapCoord: 'G14',
      location: 'Copperneck Mountains',
      complexity: '2/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Page 86',
      unlockedBy: '131.1',
      goals: 'The scenario is complete when a character occupies pressure plate ⓔ at the end of their turn. At the end of that round, read 132.3.',
      conclusionSection: '132.3',
      specialRules: [
        'Doors ①, ②, ③, and ④ are locked and will open and remain open as long as any character occupies the corresponding pressure plate. If any character moves off a pressure plate, the corresponding doors close unless another pressure plate corresponding to the same door is also occupied. If any figure occupies a door when it closes, they suffer trap damage and relocate to the closest empty hex.',
        'Pressure plate ⓐ corresponds to door ①. Pressure plate ⓑ corresponds to doors ① and ②. Pressure plate ⓒ corresponds to doors ② and ③. Pressure plate ⓓ corresponds to doors ③ and ④.',
        'Doors ⑤ and ⑥ are also locked and open permanently when any character occupies pressure plate ⓓ at the end of their turn.',
        'Throughout the scenario, once a monster has been revealed, it takes its turn as normal even if its room is closed and it accordingly cannot find focus.'
      ],
      mapLayout: ['11-B', '03-A', '04-A', '01-F', '04-C', '01-C', '03-D'],
      scenarioKey: {
        monsters: ['Ancient Artillery', 'Living Spirit', 'Ooze', 'Stone Construct'],
        overlays: [
          { name: 'Stone Door', count: 6 },
          { name: 'Pressure Plate', count: 5 },
          { name: 'Damage Trap', count: 4 },
          { name: 'Large Water', count: 4 },
          { name: 'Water', count: 3 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'Dominic Scrim, the researcher studying the history of Gloomhaven who called you to help with a "side project," explodes through the doors of the University to meet you, arms overflowing with papers. "Oh, good! You\'re here. This discovery is huge. Huge! A small distraction from our typical work, but this is big enough to secure grant funding for ten, possibly fifteen researchers? And maybe even get tenure." You stare at him blankly, waiting for the part where he asks you to do something dangerous.',
        '"That letter you found? It helped me prove the Languages department head mistranslated this"—he points to some faded writing on a page that looks like gibberish to you—"as \'ancient meadow of apparatus.\' I always thought that sounded like nonsense, but she forgot to factor in the omission of main staves in ancient written Human text from this era—" he sees your eyes glaze over. "Anyway. It\'s not \'meadow\'—THE WORD IS FACTORY!"',
        'Dominic is jumping up and down in excitement. "This means they had FACTORIES! Thousands of years ago! I need you to go there and see what you can find. What did they manufacture there? What sort of valuable technology might be buried in the ruins, and what could we do with it when we find it?"',
        'He scatters all his papers on the ground, then shuffles through them until he locates a map. "Go north of the Corpsewood. Look right here for a secret entrance to this factory. And, err—" he pauses, glancing at your weapons. "Try not to break anything."'
      ],
      initialLinks: [
        { section: '44.5', label: 'When door ① is opened' },
        { section: '42.2', label: 'When door ② is opened' },
        { section: '107.1', label: 'When door ③ is opened' },
        { section: '117.5', label: 'When door ④ is opened' },
        { section: '70.5', label: 'When door ⑤ is opened' },
        { section: '95.4', label: 'When door ⑥ is opened' }
      ]
    },

    '72': {
      number: 72,
      title: 'Well of the Unfortunate',
      mapCoord: 'F8',
      complexity: '2/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Page 87',
      unlockedBy: '114.2',
      goals: 'The scenario is complete when a character carrying the doll ends their turn adjacent to well ⓐ. At the end of that round, read 72.1.',
      conclusionSection: '72.1',
      specialRules: [
        'At the start of the scenario, choose one character to hold the doll, signified by placing a treasure tile on that character\'s mat. The doll can be passed to another character, but only if another character performs a loot ability within loot range of the character holding the doll. If the character holding the doll becomes exhausted, place the treasure tile in the hex they occupied, where it may be looted as normal.',
        'Door ② is locked.'
      ],
      mapLayout: ['13-B', '11-A', '02-B', '04-C'],
      scenarioKey: {
        monsters: ['Forest Imp', 'Living Spirit', 'Stone Construct', 'Vermling Priest', 'Vermling Scout'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Stone Door', count: 2 },
          { name: 'Pressure Plate', count: 1 },
          { name: 'Damage Trap', count: 6 },
          { name: 'Log', count: 2 },
          { name: 'Bush', count: 3 },
          { name: 'Stone Pillar', count: 3 },
          { name: 'Well', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You set out north on the Stone Road, in search of a magical well you read about on a faded parchment scroll. According to Inox legend, if you drop something of value into the well, it will grant any wish.',
        'A short distance from the well\'s location, you run across a finely dressed middle-aged man crouched down and weeping into his hands. "There is no hope left," he sobs. "My daughter is dying. No healer can help her, no matter how much money I offer. I went searching for anything that could save her... my last hope is sacrificing her favorite doll to the well and wishing for a miracle." The man howls in sorrow, then continues. "But the whole shrine is overrun by Vermlings. There\'s no way to get to the well. She\'s doomed!"',
        'You sigh and grab the doll. For a price, you\'ll get the doll to the well.'
      ],
      initialLinks: [
        { section: '84.4', label: 'When door ① is opened' },
        { section: '121.3', label: 'When door ② is opened' }
      ]
    },

    '73': {
      number: 73,
      title: 'Chained Isle',
      mapCoord: 'J17',
      location: 'Misty Sea',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 88',
      unlockedBy: '134.2',
      goals: 'The scenario is complete when all demons in it are dead. At the end of that round, read 119.2.',
      conclusionSection: '119.2',
      scenarioEffects: [
        'Each character gains Curse.'
      ],
      specialRules: [
        'Normal Living Spirits spawn at the start of each round after the first. For two characters, a Living Spirit spawns at ⓐ each odd round and at ⓑ each even round. For three characters, a Living Spirit spawns at ⓐ each odd round and at both ⓐ and ⓑ each even round. For four characters, a Living Spirit spawns at both ⓐ and ⓑ each round.',
        'Living Spirits cannot be damaged in any way but are still vulnerable to conditions and other effects. Character summons will not focus on Living Spirits and Living Spirits will neither focus on nor target character summons with any abilities.',
        'Whenever a demon dies, players may remove any one Living Spirit from the map (the Living Spirit does not die and does not drop a money token).'
      ],
      mapLayout: ['13-E', '13-B', '01-E', '04-D', '01-B', '05-B'],
      scenarioKey: {
        monsters: ['Living Spirit', 'Night Demon', 'Wind Demon'],
        overlays: [
          { name: 'Dark Fog', count: 4 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 1 },
          { name: 'Damage Trap', count: 5 },
          { name: 'Thorns', count: 4 },
          { name: 'Log', count: 3 },
          { name: 'Tree', count: 3 },
          { name: 'Boulder', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You must have talked to almost every ship captain in Gloomhaven. You\'ve checked the Old Docks, the New Docks, The Sleeping Lion, The Brown Door, even The Burnt Onion. As soon as they hear you want to go to the Chained Isle, they turn pale and come up with some excuse about why they can\'t take you. Now you\'re at the Sinking Market, your best last chance of finding a captain desperate enough for work to take the job.',
        '"Looks ter be a sad story" the ship captain says as he flips the pages of the journal you found, detailing the story of refugees from some great calamity who get attacked by demons. Their torment is rumored to continue to this day, as their tortured souls stay tethered to the island. He furls the brow of his gaunt face and nervously adjusts his ragged, oversized shirt. You catch a glimpse of his bony arms underneath. "I\'ll take ya. Won\'t be moorin\' enywoor near da wretched place, but I\'ll git ya close enough."',
        'His boat has certainly seen better days, but it\'s seaworthy enough. You begin your voyage to the Chained Isle, hoping to make the seas a little safer by pacifying the spirits that haunt it.',
        'Not too far out to sea, a large mass of land appears on the horizon. "Close enough, I\'d say," the captain says, pulling on his ill-fitting shirt. "Crew\'s startin\'a get shifty. Weellabee waiting for yer here when ya return." He looks nervously at the island, looming in the distance. "Though we wonnbe waiting too long."',
        'He anchors a safe distance away from the shore and sends you off in a rowboat. Despite an increasing and unnatural sense of foreboding, you land on the beach without incident and carefully make your way toward the cave. As you get closer, you see that the entrance is teeming with demons. Looks like they\'re back to torment their old victims.'
      ],
      initialLinks: [
        { section: '111.3', label: 'When door ① is opened' }
      ]
    },

    '74': {
      number: 74,
      title: 'Windswept Highlands',
      mapCoord: 'K5',
      complexity: '2/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Pages 89–90',
      unlockedBy: '38.3',
      goals: 'The scenario is complete when all the goal treasure tiles have been looted and all characters have escaped. At the end of that round, read 108.5.',
      conclusionSection: '108.5',
      specialRules: [
        'Strong winds will force characters and character summons to move one hex in a different direction at the start of each round after the first. Starting with to the right in the second round, winds force movement in the order of right, down, left, up, and then back to the right. When forced to move up or down, players may choose either of the two available hexes to move into. This movement is resolved in initiative order.',
        'The Spitting Drakes on the map are asleep and do not act until they are woken up. This happens either when any character or character summon targets, damages, places any negative condition on, or ends any movement (including the forced movement at the start of the round) adjacent to the drake. While a drake is asleep, character summons will not focus or attack them unless directly controlled by a character. When a drake awakes, follow the rules as if it has just been spawned.',
        'Doors ①, ②, and ③ are locked.',
        'If any character becomes exhausted, the scenario is lost.',
        'Each ⓐ is an escape hex.',
        'When you loot a treasure tile, open the next door in ascending numerical order, starting with door ①.'
      ],
      mapLayout: ['09-D', '01-D', '02-H', '07-C', '13-E', '03-C', '02-B', '01-E'],
      scenarioKey: {
        monsters: ['Spitting Drake', 'Sun Demon', 'Wind Demon'],
        overlays: [
          { name: 'Dark Fog', count: 3 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 4 },
          { name: 'Damage Trap', count: 5 },
          { name: 'Tree', count: 1 },
          { name: 'Bush', count: 2 },
          { name: 'Treasure', count: 3 }
        ]
      },
      introduction: [
        'You follow the map in the alchemist\'s logbook to the highlands north of the Watcher Mountains. You\'re here looking for a rare strain of arrowvine which is key to brewing a powerful potion—or at least should be worth a lot of money.',
        'It\'s slow going, though. Every step of progress is a fight against the fierce winds whipping across the plateaus. Complicating matters further, the wind keeps shifting directions. One moment, you\'re pushed backwards by a headwind, and the next, you\'re propelled forward by a tailwind.',
        'Exhausted, you finally arrive at your destination, only to find drake nests as far as the eye can see. It\'s barely what you\'d consider "good luck," but at least they\'re all sleeping. For now. You\'ll have to tread carefully.'
      ],
      initialLinks: [
        { section: '82.4', label: 'When door ① is opened' },
        { section: '77.4', label: 'When door ② is opened' },
        { section: '2.4', label: 'When door ③ is opened' }
      ]
    }
  });
})();
