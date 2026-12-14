/**
 * Ex Cineribus — Modular Scenario Book Batch 20 (Pages 106–111: Scenarios 90–94)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (90.webp, 91.webp, 92.webp, 93.webp, 93-1.webp, 94.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '90': {
      number: 90,
      title: 'Burning Mountain',
      mapCoord: 'M6',
      location: 'Watcher Mountains',
      complexity: '2/3',
      designer: 'Jeremy Kaemmer',
      sourcePage: 'Page 106',
      unlockedBy: 'Event R-06',
      goals: 'Unknown at this time.',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      specialRules: [
        'All doors are locked. Whenever an elite monster dies, immediately open the next door in ascending numerical order, starting with door ①.'
      ],
      mapLayout: ['10-B', '02-D', '03-A', '04-A', '12-A'],
      scenarioKey: {
        monsters: ['Earth Demon', 'Flame Demon', 'Stone Construct'],
        overlays: [
          { name: 'Stone Door', count: 6 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 3 },
          { name: 'Damage and Wound Trap', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The Inox takes you to a trail at the base of the mountain but refuses to go any further. As you wind your way up the scorched terrain, you think about the ritual you\'ve been told to perform to save their village. "Retrieve the artifacts and cast the greater into the flame." The ground trembles and shudders under your feet. You aren\'t exactly sure how throwing some old relics into some flames is going to stop a smoking, quaking mountain, but you\'re willing to try.',
        'A few hours into your journey, you find a pair of great stone doors, warm to the touch and intricately carved into the side of the mountain. Once inside, you see pools of liquid flame illuminating the room beyond in an eerie, red glow. Piles of charred rock are scattered everywhere.',
        'The earth shakes violently as demons crawl out of the lava pits and turn their gaze toward you.'
      ],
      initialLinks: [
        { section: '113.3', label: 'When door ① is opened' },
        { section: '117.1', label: 'When door ② is opened' },
        { section: '97.2', label: 'When door ③ is opened' },
        { section: '102.4', label: 'When door ⑤ is opened' }
      ]
    },

    '91': {
      number: 91,
      title: 'Shadows Within',
      mapCoord: 'R2',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Kim and Tim De Smet, Alexander JL Theoharis',
      sourcePage: 'Page 107',
      unlockedBy: 'Event C-46',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 81.4.',
      conclusionSection: '81.4',
      scenarioEffects: [
        'Each character gains Curse.'
      ],
      mapLayout: ['09-B', '10-B', '15-A'],
      scenarioKey: {
        monsters: ['Cultist', 'Flame Demon', 'Hound', 'Living Bones', 'Living Spirit'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Altar', count: 1 },
          { name: 'Stone Pillar', count: 2 }
        ]
      },
      introduction: [
        'It\'s a foggy evening just past midnight when you clandestinely meet Apollon, the secret identity of the vigilante known as the Green Carapace. He beckons you discreetly into an alley to discuss the plan of attack.',
        '"The Sin-Ra has set up shop inside this apothecary. They bring in bodies once a week, some of which are still moving. Nothing ever comes back out. Tonight, the Green Carapace will mete out justice, as deftly performed by you."',
        'He snaps to attention at the sound of something down the alley—it is revealed to be nothing more than a drunk Vermling stumbling home. Still, he looks both ways before quietly continuing.',
        '"With my broken hand, I won\'t be able to assist directly, but I expect mercenaries like you won\'t need my help in any case. I\'ll watch from the building\'s skylights and help stage the illusion that the Green Carapace is on scene. I\'ll draw a crowd, so try to emulate the fighting style of the scarab as best you can in case anyone catches a glimpse of you from outside. Once you\'ve cleared their den of evil, slip out and the Green Carapace will take the credit."',
        'Underneath his cloak, you catch a glimmer of metal—green armor ready for the grand reveal.',
        'With his good arm, he clasps your hand tightly, his voice dropping a register. "May the light of the scarab guide your blows. Good hunting."'
      ],
      initialLinks: [
        { section: '40.2', label: 'If all characters become exhausted' },
        { section: '127.6', label: 'If someone brought "Black Card" [113] into the scenario (immediately)' },
        { section: '125.3', label: 'When door ① is opened' }
      ]
    },

    '92': {
      number: 92,
      title: 'Chronal Anchor',
      mapCoord: 'D12',
      location: 'Copperneck Mountains',
      complexity: '2/3',
      designer: 'David Isakov, Drew Penn',
      sourcePage: 'Page 108',
      unlockedBy: '80.4',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 130.3.',
      conclusionSection: '130.3',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      specialRules: [
        'The Temporal Matrix ① is an ally to you and an enemy to all monsters. It has 4+C+2xL hit points and cannot be healed. Any character may lose one card from their hand or two from their discard to negate one source of damage to the Temporal Matrix. If the Temporal Matrix is destroyed, the scenario is lost. On each odd round, initiative order is determined normally (ordered from lowest to highest). On each even round, initiative order is instead ordered from highest to lowest (including the initiative 99 Temporal Matrix).'
      ],
      mapLayout: ['01-F', '05-A', '13-A', '02-D', '01-C'],
      scenarioKey: {
        monsters: ['Chaos Demon', 'Earth Demon', 'Flame Demon', 'Frost Demon', 'Wind Demon'],
        overlays: [
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 2 },
          { name: 'Damage Trap', count: 4 },
          { name: 'Bookcase', count: 1 },
          { name: 'Cabinet', count: 2 },
          { name: 'Crate', count: 2 },
          { name: 'Temporal Matrix', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You stare into the darkness beyond the strange metal door embedded in the mountainside. It opened when you touched the crystals in the correct order and revealed an impossibly deep tunnel, presumably leading to Qualco\'s Emergency Temporal Stash... whatever that is. You squeeze through and begin your descent.',
        'After walking long enough to lose track of time, you step through an archway made of welded chunks of twisted metal and into a workshop. Amidst clouds of steam and the steady hiss of valves and pistons, the clanging of metal on metal echoes throughout the musty chamber.',
        'Despite all the clutter and chaos, one area is immaculate. A polished stone pedestal stands in the center of the cave. On top of it, a mechanical contraption full of wires, switches, and dials gently hums as it floats above a round crystal plate, bathing the device in a softly pulsing white light. As you study it, you notice a plaque on the side of the pedestal - "Temporal Matrix v0.9" You aren\'t really sure what that means, but it sounds valuable.',
        'You reach to grab the device. But, the moment you touch it, Qualco\'s voice—the same one you heard at the door guarding the mouth of the tunnel—fills the air. "Intruder detected! All not-Qualco\'s were supposed to keep out! Activating self-destruct security measures. Qualco\'s stash will not fall into not-Qualco hands!"',
        'You sigh, readying your weapon. Whoever this Qualco is, you are beginning to dislike him.'
      ],
      initialLinks: [
        { section: '86.3', label: 'At the start of round 4' },
        { section: '134.3', label: 'At the start of round 7' },
        { section: '103.1', label: 'At the start of round 10' },
        { section: '101.3', label: 'At the start of round 13' }
      ]
    },

    '93': {
      number: 93,
      title: 'Harried Village',
      mapCoord: 'T3',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Pages 109–110',
      unlockedBy: 'Event C-87',
      goals: 'The scenario is complete when 7 villagers have been saved. At the end of that round, read 102.3.',
      conclusionSection: '102.3',
      specialRules: [
        'Villagers ⓘ, represented by numbered tokens, have 3+L hit points. They cannot be healed and are not considered allies to you. They are enemies to all monsters and act at initiative 99 each round, performing Move 3 toward the end of the docks ⓐ. Once they reach ⓐ, they are removed from the map and saved. If five villagers are killed, the scenario is lost.',
        'At the start of each listed round, spawn the following monsters at the listed locations based on character count: Odd rounds — Two Characters: ⓓ and ⓔ: One normal Vermling Scout; Three Characters: ⓓ: One elite Vermling Scout, ⓔ: One normal Vermling Scout; Four Characters: ⓓ and ⓔ: One elite Vermling Scout. Even rounds — Two Characters: ⓕ and ⓖ: One normal Vermling Scout; Three Characters: ⓕ: One normal Vermling Scout, ⓖ: One elite Vermling Scout; Four Characters: ⓕ and ⓖ: One elite Vermling Scout.',
        'Doors ⓑ and ⓒ are locked. Door ⓑ unlocks when the first villager is saved and door ⓒ unlocks when 3 villagers have been saved. When the first villager is saved, spawn Lurker Soldiers at the listed location based on character count: Two Characters — ⓗ: One elite Lurker Soldier; Three Characters — ⓗ: One elite Lurker Soldier and one normal Lurker Soldier; Four Characters — ⓗ: One elite Lurker Soldier and two normal Lurker Soldiers.'
      ],
      mapLayout: ['02-E', '02-B', '01-E', '15-B', '09-B', '02-C'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Lurker Soldier', 'Vermling Priest', 'Vermling Scout'],
        overlays: [
          { name: 'Wooden Door', count: 2 },
          { name: 'Large Corridor', count: 3 },
          { name: 'Corridor', count: 2 },
          { name: 'Barrel', count: 2 },
          { name: 'Cabinet', count: 2 },
          { name: 'Crate', count: 2 },
          { name: 'Fountain', count: 1 }
        ]
      },
      introduction: [
        'The Hook Coast is a ramshackle collection of huts to the south of Gloomhaven whose residents are primarily poor fisherman. Outside the walls of the city, this is a dangerous, chaotic place that experiences frequent Vermling raids.',
        'Your friend, the Mindthief, who told you about the village\'s plight, described the cycle: the alarm sounds, the villagers escape to the sea on their fishing boats, then the Vermlings scavenge for food, loot whatever supplies they can find, and kill any villagers who didn\'t make it to the boats to supplement their dinner. Eventually, they wander off and the villagers return to rebuild their huts. You fight for a living, but this sounds like a brutal existence even to you.',
        'You were expecting to have a while to set up defenses, arm the villagers, and teach them to defend themselves when you arrived on the Hook Coast. You weren\'t expecting a Vermling attack to start an hour after you got there.',
        'A quick glance at the raiders is all you need to know you aren\'t prepared for this sort of assault, and long before the Vermlings fire their first arrow, you can tell this isn\'t going to go well. The best you can do at this point is buy as much time as possible for the villagers to get to the boats and escape.'
      ],
      initialLinks: [
        { section: '119.5', label: 'When door ⓑ is opened' },
        { section: '123.4', label: 'When door ⓒ is opened' }
      ]
    },

    '94': {
      number: 94,
      title: 'A Watery Rescue',
      mapCoord: 'S3',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 111',
      unlockedBy: 'Event R-70',
      goals: 'The scenario is complete when the character holding the Soultether\'s scepter ends their turn adjacent to the Soultether ⓐ. At the end of that round, read 126.2.',
      conclusionSection: '126.2',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      specialRules: [
        'Each character without flying adds -1 Move to each of their move abilities.'
      ],
      mapLayout: ['04-D', '07-C', '16-A'],
      scenarioKey: {
        monsters: ['Frost Demon', 'Lurker Soldier', 'Ooze'],
        overlays: [
          { name: 'Dark Fog', count: 1 },
          { name: 'Corridor', count: 4 },
          { name: 'Damage and Muddle Trap', count: 4 },
          { name: 'Crystal', count: 1 },
          { name: 'Rock Column', count: 4 },
          { name: 'Stalagmites', count: 3 },
          { name: 'Treasure', count: 3 }
        ]
      },
      introduction: [
        'This rift is a distress beacon from the Soultether, and you charge through ready to come to your friend\'s aid. Traveling across the planar barrier, it feels as though you are being torn apart, but the trip is thankfully short. Just as your mouth opens to scream in pain, you fall face-first into water with a big splash. You open your eyes, find your footing, and stand back up to find yourself in a dark cave filled with knee-high salt water.',
        'You are wet, coughing up water, don\'t know where you are, and are grumpy about the unexpected change in plans for the day. There better be something nasty here to take these feelings out on.',
        'You hear a clickity-clack noise from the shadows. Ahhh, just the thing.'
      ],
      initialLinks: [
        { section: '99.1', label: 'When door ③ is opened' }
      ]
    }
  });
})();
