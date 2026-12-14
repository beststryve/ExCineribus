/**
 * Ex Cineribus — Modular Scenario Book Batch 18 (Pages 95–100: Scenarios 80–84)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (80.webp, 80-1.webp, 81.webp, 82.webp, 83.webp, 84.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '80': {
      number: 80,
      title: 'Lost Temple',
      mapCoord: 'K12',
      location: 'Lingering Swamp',
      complexity: '3/3',
      designer: 'Jared Gillespie, Drew Penn',
      sourcePage: 'Pages 95–96',
      unlockedBy: '20.1, 31.5, or 77.2',
      goals: 'Unknown at this time.',
      specialRules: [
        'Door ① is locked and opens when all Stone Constructs are killed. The Stone Constructs cannot act or be affected by any abilities until all pressure plates are simultaneously occupied at the end of a turn. When this happens, follow the rules as if they had just been spawned. Set up plates ⓐ for two characters, plates ⓐ and ⓑ for three characters, and plates ⓐ, ⓑ, and ⓒ for four characters.',
        'Chereth, represented by a numbered token, has 6+(2×L) hit points. He is an ally to you and an enemy to all monsters. He starts the scenario at ⓐ on tile 04-C. He acts at initiative 99 each round and will move onto his starting location if moved off, then perform Attack 3 (Target all adjacent enemies). If Chereth is killed, the scenario is lost.'
      ],
      mapLayout: ['03-D', '15-A', '01-F', '04-C', '12-A', '12-D'],
      scenarioKey: {
        monsters: ['The Betrayer', 'Giant Viper', 'Stone Construct'],
        overlays: [
          { name: 'Stone Door', count: 1 },
          { name: 'Pressure Plate', count: 5 },
          { name: 'Large Corridor', count: 3 },
          { name: 'Damage Trap', count: 6 },
          { name: 'Poison and Immobilize Trap', count: 2 },
          { name: 'Stone Pillar', count: 6 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'Sent to escort you to the location of the ancient weapon discovered by your political enemies, Chereth leads you deep into the Lingering Swamp to the remains of a crumbling temple, half sunk in the mud. The stone walls are covered with the faintest of markings, inscriptions worn away by time. "Untouched in centuries, by the look of it," Chereth says, as he pulls back a mess of vines to reveal an opening into the earth.',
        '"After you," he says with a grin.',
        'The slimy stone chute ends as abruptly as it began, dumping you in the center of a darkened room. As your eyes adjust, you discover you\'re in a narrow, but impossibly tall, cavern. Stone statues line the walls, silently looming over you while your footsteps echo off the arched ceilings.',
        'At your feet is an unusual tile that glows with the markings of ancient runes. Cautiously nudging it with your foot, you feel it give slightly and hear something mechanical whir. "Floor triggers!" Chereth exclaims. "It didn\'t seem to do anything on its own though... there must be others. I\'ll stand on this one, you go look for more." He points off into the darkness.'
      ],
      initialLinks: [
        { section: '88.1', label: 'When door ① opens (City Rule: Demons)' },
        { section: '92.1', label: 'When door ① opens (City Rule: Merchants)' },
        { section: '96.1', label: 'When door ① opens (City Rule: Military)' }
      ]
    },

    '81': {
      number: 81,
      title: 'Overgrown Graveyard',
      mapCoord: 'G12',
      location: 'Corpsewood',
      complexity: '1/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 97',
      unlockedBy: 'Event C-64',
      goals: 'The scenario is complete when the Bloated Victim is dead. At the end of that round, read 124.2.',
      conclusionSection: '124.2',
      scenarioEffects: [
        'Each character gains Curse.'
      ],
      specialRules: [
        'Only set up graves marked with a number that is equal to or less than the character count in your party. Whenever a character is adjacent to a grave, they may spend three movement points or perform a loot ability to dig up the grave. When this happens, destroy the grave and spawn one normal Living Corpse in a hex it occupied.'
      ],
      mapLayout: ['02-B', '07-A', '13-E', '13-B'],
      scenarioKey: {
        monsters: ['Crystal Rot', 'Living Bones', 'Living Corpse', 'Living Spirit'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Large Corridor', count: 3 },
          { name: 'Corridor', count: 3 },
          { name: 'Stun Trap', count: 3 },
          { name: 'Log', count: 3 },
          { name: 'Tree', count: 2 },
          { name: 'Stump', count: 4 },
          { name: 'Grave (2-Hex)', count: 3 },
          { name: 'Grave (1-Hex)', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You find yourself standing in front of a mangled, rusted metal gate leading to a mostly-forgotten burial ground. You\'re happy to do a favor for your friend-turned-Councilmember, but as you\'re overcome by a sense of foreboding, you can\'t help but think that perhaps this wasn\'t the best idea.',
        'You promised to find some evidence tying Councilman Myte to the rumors of his unsavory behavior. The latest of his interns to disappear was wearing a necklace with a feather–if you are able to find that in a graveyard, it\'d be pretty damning. That should be enough to end his career.',
        'Walking between the moss-covered tombstones, you approach a grave, pull out your shovel, and prepare to dig. But the moment your spade pierces the ground, an ethereal shriek echos through the graveyard. You whip your head around, scanning for the source. Through the fog, you can make out shadows, climbing out of the ground and shambling towards you. Looks like you\'ve disturbed something.'
      ],
      initialLinks: [
        { section: '74.2', label: 'When door ① is opened' },
        { section: '120.4', label: 'When the last grave is destroyed (instead of spawning one normal Living Corpse)' }
      ]
    },

    '82': {
      number: 82,
      title: 'Syndicate Hideout',
      mapCoord: 'R4',
      location: 'Gloomhaven',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 98',
      unlockedBy: 'Event C-71',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 98.4.',
      conclusionSection: '98.4',
      specialRules: [
        'All Cultists summon elite Giant Vipers instead of normal Living Bones.'
      ],
      mapLayout: ['02-E', '02-A', '02-C', '09-B', '10-D'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'Bandit Scout', 'Cultist', 'Giant Viper'],
        overlays: [
          { name: 'Wooden Door', count: 4 },
          { name: 'Poison Trap', count: 2 },
          { name: 'Damage Trap', count: 6 },
          { name: 'Table', count: 1 },
          { name: 'Barrel', count: 2 },
          { name: 'Treasure', count: 3 }
        ]
      },
      introduction: [
        'Your friend spent years in the Sin-Ra, and the way they silently glide from shadow to shadow through the dark streets of Gloomhaven proves it. You stop in an alley facing a run-down office building in the Old Docks.',
        '"I hope you weren\'t expecting anything grandiose," your friend says. "The Sin-Ra like to keep a low profile, which is why most people don\'t even know they exist. But the Grand Vizier, my friends, is their heart, and I intend to stab at it until it stops beating."',
        '"I\'ll drop in from the roof and hunt the Vizier. He\'ll be surrounded by guards, so I\'ll need you to draw them out and keep them busy while I complete my work. As I recall, you know how to stage a good distraction?"',
        'You smile with your friend, reminiscing about old times working together. "Once I give you the signal, go do your thing. Oh, and one last thing. This particular cell of the Sin-Ra has a thing for snakes."',
        'Before you can ask what the signal is—or what they mean by \'has a thing for snakes\'—your friend vanishes. After a few minutes of confusion, a dagger whistles through the air and impales the ground at your feet. Taking that as the signal, you draw your weapons and charge in.'
      ],
      initialLinks: [
        { section: '112.1', label: 'When door ① is opened' },
        { section: '110.3', label: 'When door ② is opened' },
        { section: '123.1', label: 'When door ③ is opened' },
        { section: '116.3', label: 'When door ④ is opened' }
      ]
    },

    '83': {
      number: 83,
      title: 'Lost Island',
      mapCoord: 'K17',
      location: 'Misty Sea',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 99',
      unlockedBy: '68.3 or 72.3',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 30.3.',
      conclusionSection: '30.3',
      mapLayout: ['03-B', '02-G', '13-E', '13-B', '02-E'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Vermling Priest', 'Vermling Scout'],
        overlays: [
          { name: 'Wooden Door', count: 3 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 1 },
          { name: 'Damage Trap', count: 3 },
          { name: 'Tree', count: 3 },
          { name: 'Bush', count: 3 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'There are many undiscovered islands in the Misty Sea. Most aren\'t worth finding, but you have good reason to believe that this one holds vast riches.',
        'You can\'t afford to charter a proper ship, so you hire an old Inox captain to brave the open water in her sun-cracked sailboat. Your stomach churns as the waves toss the small vessel, but finally you spy salvation—a small mass of land on the horizon.',
        'It doesn\'t get much bigger as you approach—just a simple, sandy slab jutting from water, boasting no more than some meager trees and a few large rocks. On the opposite side of the island, though, you see the remains of a derelict ship. The Inox captain drops anchor and you row as fast as you can to sweet, stable land.',
        'As your feet hit the sand, an arrow whizzes by your ear, and another grazes your leg. You drop into battle stances and see numerous Vermlings scurrying about your position. And then you hear the roar of a bear. You don\'t know how a creature of that size could find enough food to survive on this glorified sandbar, but you want to make sure it doesn\'t supplement today\'s diet with seasick mercenaries.'
      ],
      initialLinks: [
        { section: '104.1', label: 'When door ① is opened' }
      ]
    },

    '84': {
      number: 84,
      title: 'Wild Melee',
      mapCoord: 'E2',
      location: 'Dagger Forest',
      complexity: '2/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 100',
      unlockedBy: 'Event C-100',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 3.2.',
      conclusionSection: '3.2',
      specialRules: [
        'All Cave Bears and Hounds are allies to you and your allies and enemies to all other monsters.'
      ],
      mapLayout: ['09-D', '13-B', '13-E', '02-B'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'Bandit Scout', 'Cave Bear', 'Hound', 'Living Spirit'],
        overlays: [
          { name: 'Light Fog', count: 2 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Damage and Wound Trap', count: 6 },
          { name: 'Log', count: 2 },
          { name: 'Sarcophagus', count: 1 },
          { name: 'Bush', count: 3 },
          { name: 'Stump', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You trek deep into the Dagger Forest to meet up with your former compatriot, the Wildfury, who wants your help stopping a logging operation that\'s destroying the forest. You arrive to find them already there, idly gnawing the end of a twig into a sharp point.',
        '"Ah, so there\'s good news and bad news. The bad news is we\'re later than I\'d hoped—the logging has awoken the ancient spirits that protect this forest. We\'ll need to put them to rest. And by \'we,\' I mean you."',
        'You raise an eyebrow. Sensing your confusion, the Wildfury clues you in on the plan. "You\'re going in first to draw the loggers out. While you\'re teaching them to respect the forest, I\'ll sneak into their camp and sabotage their logging machines."',
        'There is a rustling behind you, and you spin around to see a massive armored bear covered in scars staring down at you. Behind it lurks several hounds, snarling and drooling.',
        '"Ah yes. The good news is, I found you some friends."',
        'You eye your new allies nervously. They look hungry.'
      ],
      initialLinks: [
        { section: '46.1', label: 'When door ① is opened' }
      ]
    }
  });
})();
