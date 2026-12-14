/**
 * Ex Cineribus — Modular Scenario Book Batch 13 (Pages 67–72: Scenarios 55–59)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (55.webp, 55-1.webp, 56.webp, 57.webp, 58.webp, 59.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '55': {
      number: 55,
      title: 'The Last Stand',
      mapCoord: 'P4',
      location: 'Gloomhaven',
      complexity: '3/3',
      designer: 'Drew Penn',
      sourcePage: 'Pages 67–68',
      unlockedBy: '55.4',
      goals: 'The scenario is complete when there are no damage tokens next to the map and stone pillar ⓗ has been collapsed. At the end of that round, read 43.5.',
      conclusionSection: '43.5',
      scenarioEffects: [
        'Each character gains Wound and Muddle.'
      ],
      specialRules: [
        'Hail, represented by a numbered token, begins at ⓐ, has 4+(2×L) hit points, and cannot be moved. She is an ally to you and your allies and an enemy to all other monster types. Place 12 damage tokens next to the map. Whenever Hail would suffer damage, if there are fewer than 12 damage tokens next to the map, you may add one to negate that source of damage. Hail acts at initiative 99 each round and removes one damage token from the pile next to the map. If Hail is killed, the scenario is lost.',
        'Stone pillar ⓗ has 8+C×L/2 (rounded up) hit points and is an enemy to you and your allies and an ally to all other monsters. Destroying this objective collapses the tunnel and once it has been collapsed, monsters can no longer spawn at ⓔ.',
        'Depending on which of the following global achievements you have, spawn the appropriate monsters at the listed locations. These monsters are allies to you and your allies and enemies to all other monsters.',
        'An Uneasy Peace - Spawn one elite Vermling Scout at ⓑ and ⓒ.',
        'City Rule: Demons - Spawn one normal Earth Demon at ⓑ and one normal Wind Demon at ⓒ.',
        'City Rule: Merchants - Spawn one normal Living Corpse at ⓑ and one normal Living Bones at ⓒ.',
        'City Rule: Military - Spawn one normal City Guard at ⓑ and one normal City Archer at ⓒ.',
        'At the start of rounds 4, 8, 12, 16, etc., depending on which of the following global achievements you have, spawn the appropriate monsters at the listed locations. These monsters are allies to you and your allies and enemies to all other monsters.',
        'An Uneasy Peace - Spawn two elite Vermling Scouts at ⓓ.',
        'City Rule: Demons - Spawn one normal Earth Demon and one normal Wind Demon at ⓓ.',
        'City Rule: Merchants - Spawn one normal Living Corpse and one normal Living Bones at ⓓ.',
        'City Rule: Military - Spawn one normal City Guard and one normal City Archer at ⓓ.'
      ],
      mapLayout: ['05-A', '11-A', '16-B'],
      scenarioKey: {
        monsters: ['City Archer (Military Ally)', 'City Guard (Military Ally)', 'Earth Demon (Demons Ally)', 'Wind Demon (Demons Ally)', 'Living Bones (Merchants Ally)', 'Living Corpse (Merchants Ally)', 'Black Imp', 'Chaos Demon', 'Deep Terror', 'Harrower Infester', 'Vermling Scout (Neutral)'],
        overlays: [
          { name: 'Large Corridor', count: 1 },
          { name: 'Corridor', count: 2 },
          { name: 'Hot Coals', count: 4 },
          { name: 'Rubble', count: 6 },
          { name: 'Dark Pit', count: 1 },
          { name: 'Stone Pillar', count: 4 },
          { name: 'Stone Pillar (Objective)', count: 1 }
        ]
      },
      introduction: [
        'Hail lies dazed on the floor. She rescued you from the Gloom\'s clutches with an incredible blast of power, but the effort took all her strength. You stand around her in defensive positions as she clutches the Eye of the Elements.',
        'You\'re weakened, outnumbered, and nearly surrounded, but you still have one hope... Your allies have managed to break through on one flank, but the Gloom\'s monsters must have killed your friends on the other—corrupted minions stream unchecked from the hallway behind you. If you can cut them off, you might be able to survive long enough to think of a way out.',
        '"You\'ve already lost," the whisper fills the ruined chamber. You don\'t see the Gloom anywhere, but you can feel its hateful presence nearby. "Let me guide you home."'
      ],
      initialLinks: [
        { section: '71.1', label: 'At the start of round 3' },
        { section: '2.3', label: 'At the start of round 6' },
        { section: '72.2', label: 'At the start of round 9' },
        { section: '93.5', label: 'At the start of round 12' },
        { section: '67.1', label: 'At the start of round 15' }
      ]
    },

    '56': {
      number: 56,
      title: 'The Gloom',
      mapCoord: 'P5',
      location: 'Gloomhaven',
      complexity: '3/3',
      designer: 'Drew Penn',
      sourcePage: 'Page 69',
      unlockedBy: '43.5',
      goals: 'The scenario is complete when the Gloom is dead. At the end of that round, read 82.2.',
      conclusionSection: '82.2',
      specialRules: [
        'The Gloom gains Ward at the start of the scenario. Whenever the Gloom loses Ward, he gains Ward. The Gloom considers all Null modifier cards he draws to be +0 instead (printed as Null in 1st printing). The Gloom may focus on and target enemies that have Invisible as if they did not have Invisible.',
        'At the start of each listed round, spawn the following monsters at the listed location based on character count:',
        'Rounds 3, 6, 9, 12, etc. — Two Characters: ⓒ: One normal Chaos Demon, one normal Black Imp, and one normal Harrower Infester. Three Characters: ⓒ: One normal Chaos Demon, two normal Black Imps, and one Elite Harrower Infester. Four Characters: ⓒ: One elite Chaos Demon, two normal Black Imps, and one elite Harrower Infester.',
        'Throughout the scenario, whenever you read a new section, afterwards you may refer back to the appropriate section above for that section\'s special rules.'
      ],
      mapLayout: ['16-B'],
      scenarioKey: {
        monsters: ['The Gloom (Boss)', 'Black Imp', 'Chaos Demon', 'Deep Terror', 'Harrower Infester'],
        overlays: [
          { name: 'Hot Coals', count: 2 },
          { name: 'Rubble', count: 5 },
          { name: 'Stone Pillar', count: 3 }
        ]
      },
      introduction: [
        'The Gloom stands heavy on the floor, shaking in agony and rage. The Eye of the Elements lies in shards at its feet—the remains of Hail\'s spell that finally rendered the monster vulnerable.',
        'The Gloom\'s ghostly form has turned solid, its scattered Aesther essence wrenched from across the planes and trapped together into the corporeal body that pants before you. The corrupted being is no less terrifying in this form, but you finally have hope that it can be killed.',
        'You stand by Hail, who lies near death in the corner of the room. She summons the strength to whisper. "He\'s in there. Bastian—the man he was before the Gloom—he\'s in there. I heard him. He was somewhere too deep to find, but I made the waters shallow. Maybe he could...surface..." the enchanter falls unconscious, having fully exhausted her power in order to defeat the Gloom.',
        'You signal for your allies to drag Hail to safety. She helped get you this far, but now it\'s up to you to finish the fight.',
        'Shattered teeth grind in the Gloom\'s mouth. "All this time working to \'trap the Gloom,\' to \'cut it off from other planes\'..." The corrupted Aesther laughs like a choking dog. "But did you ever contemplate how to defeat me on this one?"',
        '"Yes, here I am, no way to escape." Glowing tears stream down its face. "But I\'m afraid I\'m far from trapped."',
        'It raises its swords with a bloodthirsty wail, but its attack is interrupted by a sudden explosion behind you.'
      ],
      initialLinks: [
        { section: '118.4', label: 'An Uneasy Peace (immediately)' },
        { section: '46.2', label: 'City Rule: Demons (immediately)' },
        { section: '110.2', label: 'City Rule: Merchants (immediately)' },
        { section: '45.5', label: 'City Rule: Military (immediately)' },
        { section: '6.1', label: 'The Candle Kept (optional — accept Candlekeeper Trice and the Vigil\'s help instead)' },
        { section: '39.4', label: 'At the start of round 3' },
        { section: '60.5', label: 'At the start of round 4' }
      ]
    },

    '57': {
      number: 57,
      title: 'Crypt Basement',
      mapCoord: 'E11',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Marcel Cwertetschka, Drew Penn',
      sourcePage: 'Page 70',
      unlockedBy: 'Personal Quest 5',
      requirements: [
        '"Seeker of Xorn" personal quest.'
      ],
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 107.3.',
      conclusionSection: '107.3',
      scenarioEffects: [
        'Each character gains Curse.'
      ],
      specialRules: [
        'Characters, character summons, and monsters that have Poison add +1 Attack to all their attacks.'
      ],
      mapLayout: ['11-A', '15-A', '11-C', '04-A'],
      scenarioKey: {
        monsters: ['Crystal Rot', 'Giant Viper', 'Living Bones', 'Living Corpse', 'Living Spirit'],
        overlays: [
          { name: 'Stone Door', count: 3 },
          { name: 'Poison and Immobilize Trap', count: 6 },
          { name: 'Stairs', count: 2 },
          { name: 'Boulder', count: 4 },
          { name: 'Stone Pillar', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The call of Xorn has been getting stronger as flashes of words and images invade your dreams. The word "Eastport." A city on a bay—the coastline looks like Gloomhaven\'s, but the buildings are strange and unfamiliar. Finally, a circle of stones covered in strange glyphs leading to an underground crypt. Then finally, a voice jolts you awake as it fills your mind: "FIND ME. FREE ME."',
        'You feel an overpowering urge to wander through the streets of Gloomhaven and end up at an old, dilapidated shack on the edge of the Sinking Market. Inside is a dirt basement with the same long, flat, glyph-covered stones from your dreams! After reaching out and touching the symbols, you\'re startled by a series of grinding cur-CLUNKs. The stones sink into the ground, each one progressively farther, until they form a staircase.',
        'You descend down the stairs to discover a circular room with a strange-looking forge at its center. The urge to approach is overpowering. But, the moment you cross some invisible threshold, your body seizes up and is lifted into the air, as if gripped by an ethereal force. A ghostly apparition emerges into view and takes its time studying you.',
        '"As the blight spreads!" it proclaims. "You are The Seeker of Xorn." Your feet return to the ground as the constricting force releases you. "I am the Warden of Xorn. It has been aeons, but now that you have arrived, I can finally begin my work."',
        'The Warden begins gathering objects from various shelves—a decayed skull, an unnatural-looking vine covered in thorns, a jar of maggots. "Once my work is complete, you can fulfill our shared destiny to bring Xorn\'s message back to this world."',
        'As you move deeper into the room, you notice a number of shambling figures moving in the shadows. "The enemies of Xorn would prefer he remain as he is. Despite the aeons, they have kept their minions here to stop what we are trying to do this day," the apparition says as it floats to the forge. "Try to survive while I finish my work."'
      ],
      initialLinks: [
        { section: '115.3', label: 'When door 1 is opened' },
        { section: '108.1', label: 'When door 2 is opened' },
        { section: '102.1', label: 'When door 3 is opened' }
      ]
    },

    '58': {
      number: 58,
      title: 'Palace of Ice',
      mapCoord: 'D8',
      location: 'Copperneck Mountains',
      complexity: '2/3',
      designer: 'Marcel Cwertetschka',
      sourcePage: 'Page 71',
      unlockedBy: 'Personal Quest 5',
      requirements: [
        '"Seeker of Xorn" personal quest, "Scepter of Xorn" item equipped.'
      ],
      goals: 'Unknown at this time.',
      specialRules: [
        'All Cave Bears add Poison to all their attacks. Whenever Poison would be applied to a Cave Bear, prevent the condition.'
      ],
      mapLayout: ['07-C', '16-A'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Frost Demon', 'Harrower Infester', 'Living Spirit'],
        overlays: [
          { name: 'Dark Fog', count: 1 },
          { name: 'Damage and Poison Trap', count: 4 },
          { name: 'Wound and Stun Trap', count: 4 },
          { name: 'Altar', count: 1 },
          { name: 'Stalagmites', count: 5 },
          { name: 'Stone Pillar', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You\'ve used the Scepter of Xorn to spread his plague far and wide, and, each time, you\'ve felt the bond strengthening until, finally, a vision showed you the path to his final resting place.',
        'Traveling high into the Copperneck Mountains, you realize you should have packed some warmer clothes. The weather gets worse the higher you climb, and you feel frozen through by the time you finally arrive at your destination. Still, the hard road to the peak was worth all the trouble. An overwhelming sight stands before you: a giant crystalline structure composed of icy filigree rests atop the mountain.',
        'The interior defies comprehension: a cathedral-like hall made from natural crevasses, solid frozen lakes, and stalagmites, with intricate stone pillars holding up massive ice domes spanning overhead. The walls are adorned with a series of strange murals of a giant, wormlike grub eating world after world after world. Except for the final mural, where a figure with a scepter stands defiantly as the grub approaches. You shake your head and wonder what they could mean, then continue exploring.',
        'Despite the beauty of the architecture, there is a foulness in the air. A green mist clings to the floor and walls as you venture farther, and the Scepter of Xorn seems to pulse dimly with energy. The pulses grow stronger as you enter a long hallway, and a group of large animals appear from behind an ice formation.',
        'Underneath matted fur, you catch glimpses of bones and rotten flesh. Something is not right about these bears.'
      ],
      initialLinks: [
        { section: '59.2', label: 'When door 1 is opened' }
      ]
    },

    '59': {
      number: 59,
      title: 'Foggy Thicket',
      mapCoord: 'G5',
      location: 'Dagger Forest',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 72',
      unlockedBy: '64.3',
      requirements: [
        '"Take Back the Trees" personal quest.'
      ],
      goals: 'The scenario is complete when all enemies in it are dead and the treasure tile in the third room is looted. At the end of that round, read 128.4.',
      conclusionSection: '128.4',
      scenarioEffects: [
        'Each character adds two -1 cards to their attack modifier deck.'
      ],
      specialRules: [
        'There is no defined map for this scenario. Instead, you will play through a random dungeon created by a modified dungeon deck (see Random Dungeon Deck on p58 of the rule book for details).',
        'Instead of using the entire monster and room decks, use only "Fierce," "Wild," "Scaled," "Cutthroat," "Mighty," and "Infected" for the monster cards, and use only "Trail," "Encampment," "Clearing," "Hovel," "Cabin," and "Crossroads" for the room cards. Use the suggested difficulty for penalties (minor penalty in the second room and major penalty in the third room).',
        'In the third room, replace whatever is normally in the "12" hex with a goal treasure tile.'
      ],
      mapLayout: [],
      scenarioKey: {
        monsters: [],
        overlays: []
      },
      introduction: [
        'After continuing to study the strip of purple fabric you found at the edge of the woods, you\'re sure it\'s from the cloak of one of the bandits who destroyed your village. It doesn\'t take long to convince your fellow mercenaries to do this job pro bono, and, with that, you venture into the forest.',
        'Following an old kivak trail through the brush, you spot more evidence of the bandits—a few scraps of purple cloak in a thorn bush, some discarded food, the still-warm remains of a campfire. You are closing on them.',
        'That\'s why you\'re all the more frustrated when you find yourself enveloped in a thick, lingering evening fog. You try to push on, but visibility has been reduced to almost nothing. Not only can you barely see and have lost the trail, but now you aren\'t even sure which direction you came from. You yell out in a rage. You were so close!',
        'After seething and pacing for a while, you notice a strange shape approaching you. Wait—make that shapes.',
        'Well, looks like you\'ll at least have an opportunity to take out your anger on something while you look for a way out of this impenetrable mist.'
      ],
      initialLinks: []
    }
  });
})();
