/**
 * Ex Cineribus — Modular Scenario Book Batch 12 (Pages 60–66: Scenarios 50–54)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (50.webp, 51.webp, 52.webp, 52-1.webp, 53.webp, 54.webp,
 * 54-1.webp) and cross-checked against XHAVEN_GH2 combat rosters and room
 * section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '50': {
      number: 50,
      title: 'Nightmare Peak',
      mapCoord: 'A11',
      location: 'Copperneck Mountains',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 60',
      unlockedBy: '28.4',
      goals: 'The scenario is complete when the Winged Horror is dead. At the end of that round, read 104.2.',
      conclusionSection: '104.2',
      scenarioEffects: [
        'Each character gains Muddle and adds two -1 cards to their attack modifier deck.'
      ],
      specialRules: [
        'At the start of the scenario, if you have one of the following global achievements, spawn the appropriate monster in an empty starting hex. This monster is an ally to you and an enemy to all other monsters.',
        'City Rule: Demons - Spawn one normal Flame Demon.',
        'City Rule: Merchants - Spawn one normal Living Bones.',
        'City Rule: Military - Spawn one normal City Guard.',
        'At the start of each allied monster\'s turn, if there are no enemies on the map and there is a closed door, you may have that monster perform Move +0 toward any hex adjacent to the closed door instead of its normal turn.',
        'Until it is opened, at initiative 73 each round, door ① performs Push 1 (Target all characters, Range 4). You may use the boss initiative order token as a reminder.'
      ],
      mapLayout: ['11-B', '12-C', '10-C'],
      scenarioKey: {
        monsters: ['Winged Horror (Boss)', 'City Guard (Military Ally)', 'Flame Demon (Demons Ally)', 'Living Bones (Merchants Ally)', 'Frost Demon', 'Night Demon', 'Savvas Icestorm', 'Wind Demon'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Stun Trap', count: 6 },
          { name: 'Rubble', count: 6 },
          { name: 'Boulder', count: 6 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'With the weather-controlling altar of ice destroyed, the blizzard retreats, and the rest of your climb up the mountain is uneventful. You\'re almost enjoying yourself, admiring the view of the Copperneck range and the foothills beyond. As you approach the peak, however, you ascend into a dark cloud hugging the summit. It casts a night-like pall over your path, but still you climb.',
        'As the cloud swallows the world outside, you continue your hike in silence, accompanied only by your thoughts. You wonder why you are always the ones climbing the mountains and diving under the seas to prevent the apocalypse—why isn\'t the military out here \'saving the realm\'? Probably because they\'re too busy playing politics, you think: the soldiers and the merchants and the Council and the Sect, all scrabbling over each other like rats on meat. And is the realm worth saving anyway? Bandits feed on gold-fattened merchants along the East Road; beggars die in the gutters while nobles promenade in the Sekhem Gardens; everyone you meet expects you to risk your lives on their little errands with hardly a thanks in return...',
        'A violent screech pierces your bitter thoughts. It echoes again from the peak and you squint through the darkness, just able to see the demonic shapes storming toward you like an avalanche of claws and teeth. You shake away your stewing anger and prepare to fight your way to the summit.'
      ],
      initialLinks: [
        { section: '58.2', label: 'When door 1 is opened' }
      ]
    },

    '51': {
      number: 51,
      title: 'Lair of the Unseeing Eye',
      mapCoord: 'H18',
      location: 'Misty Sea',
      complexity: '2/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 61',
      unlockedBy: '33.2',
      goals: 'The scenario is complete when the Sightless Eye is dead. At the end of that round, read 111.2.',
      conclusionSection: '111.2',
      scenarioEffects: [
        'Each character gains Curse and adds one -1 card to their attack modifier deck.'
      ],
      specialRules: [
        'At the start of the scenario, if you have one of the following global achievements, spawn the appropriate monster in an empty starting hex. This monster is an ally to you and an enemy to all other monsters.',
        'City Rule: Demons - Spawn one normal Sun Demon.',
        'City Rule: Merchants - Spawn one normal Living Corpse.',
        'City Rule: Military - Spawn one normal City Archer.'
      ],
      mapLayout: ['11-A', '15-A'],
      scenarioKey: {
        monsters: ['The Sightless Eye (Boss)', 'City Archer (Military Ally)', 'Sun Demon (Demons Ally)', 'Living Corpse (Merchants Ally)', 'Deep Terror', 'Harrower Infester', 'Lurker Soldier'],
        overlays: [
          { name: 'Stone Door', count: 1 },
          { name: 'Large Water', count: 3 },
          { name: 'Water', count: 3 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'You wander through the imposing stone structure for what feels like hours, every noise echoing through the dark, silent halls. A horrid stillness eats away at you with each step. But still you go on, and soon realize that you\'re not alone after all... Something old and powerful awaits you at the end of this corridor. It calls to you, inviting you to climb into its open maw and embrace the sweet release of infinity.',
        'This is what you came to defeat. But even without seeing the creature, you are suddenly filled with an unrelenting hopelessness. You know for certain you will die in these lightless halls. Nobody could stand against the beast that lurks here.',
        'You shake your heads and push back against the overwhelming despair. This creature stands between you and the Gloom, you remind yourselves, and suddenly everything is simple. Even if your deaths await, the only thing you can do is move forward.'
      ],
      initialLinks: [
        { section: '104.4', label: 'When door 1 is opened' }
      ]
    },

    '52': {
      number: 52,
      title: 'Shadow Weald',
      mapCoord: 'E1',
      location: 'Dagger Forest',
      complexity: '3/3',
      designer: 'Isaac Childres',
      sourcePage: 'Pages 62–63',
      unlockedBy: '69.2',
      goals: 'The scenario is complete when the Dark Rider is dead. At the end of that round, read 55.2.',
      conclusionSection: '55.2',
      scenarioEffects: [
        'Each character adds two -1 cards to their attack modifier deck.'
      ],
      specialRules: [
        'At the start of the scenario, if you have one of the following global achievements, spawn the appropriate monster in an empty starting hex. This monster is an ally to you and an enemy to all other monsters.',
        'City Rule: Demons - Spawn one normal Night Demon.',
        'City Rule: Merchants - Spawn one normal Living Bones.',
        'City Rule: Military - Spawn one normal City Guard.',
        'Place one face-up numbered token next to the map. This token represents Redthorn\'s aid. Once during the scenario, during ordering of initiative, if the Dark Rider is on the map, you may flip this token face-down to have the Dark Rider suffer C×L damage and gain Immobilize (ignoring his condition immunity).',
        'The Dark Rider does not start the scenario on the map, instead place a face-down numbered token on ⓐ at the start of the scenario. The Dark Rider may only perform move and attack abilities while he is on the map. Whenever the Dark Rider would perform his turn, if he is not on the map, instead of performing his listed abilities, place him in the hex containing the face-down numbered token (or the closest empty hex), move the numbered token to the next letter in alphabetical order (jumping back to ⓐ after ⓕ), and he then summons monsters depending on the letter at which he was placed:',
        'ⓐ and ⓓ: One Forest Imp.',
        'ⓑ and ⓔ: One Earth Demon.',
        'ⓒ and ⓕ: One Harrower Infester.',
        'These summons are all normal for two characters, elite each second summon for three characters, and all elite for four characters.',
        'At the end of each of the Dark Rider\'s attack abilities (if an attack was performed), remove him from the map.'
      ],
      mapLayout: ['13-E', '13-B'],
      scenarioKey: {
        monsters: ['Dark Rider (Boss)', 'City Guard (Military Ally)', 'Night Demon (Demons Ally)', 'Living Bones (Merchants Ally)', 'Earth Demon', 'Forest Imp', 'Harrower Infester'],
        overlays: [
          { name: 'Large Corridor', count: 3 },
          { name: 'Corridor', count: 3 },
          { name: 'Log', count: 2 },
          { name: 'Tree', count: 2 },
          { name: 'Bush', count: 3 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'Redthorn, your Orchid guide, leads you deep into the Dagger Forest. The brambles and thorns grow thick, and you quickly lose your orientation among the twisting paths through the wild foliage. But still Redthorn finds a way through.',
        '"This was once the heart of the forest," Redthorn whispers. "Unreachable by any normal means. Safe and perfect."',
        'A clammy mist laps at your feet. The air is still. "Then it came," Redthorn says, "and it brought death in its wake. Now this place holds nothing but nightmares...and the forest rots from within."',
        'The mist thickens as you trudge along. You remember the slaughter of the Orchid village, the cruelty of the Inox slavers... and the death you brought upon those slavers in turn. These woods have always been dangerous, but the influence of the Gloom in the heart of the forest has driven the people here into murderous conflict.',
        '"Look," Redthorn\'s voice snaps you out of it. "We\'re close." You follow his gaze to a dead, dismal clearing shrouded in a cold fog.',
        'Redthorn looks down at the withered earth. "My tradition forbids me from setting foot here. I can\'t enter this place with you, but I will be near... And when you call for my aid, I will strike."',
        'Redthorn fades into the mist as you step into stillness. Silence surrounds you.',
        'And then, hoofbeats. Faint at first, they grow step by step into a terrible thunder rolling through the trees. The ground trembles as the creature bursts through the mist: a headless specter in armor and cape rears back on an enormous, night-black warhorse with glowing red eyes. It spurs its mount into a frenzied charge, swinging its deadly mace at your heads. You dive out of the way, and by the time you rise, the rider has already disappeared back into the mist. The terrifying hoofbeats echo and fade. You turn back-to-back, waiting in tense silence for the headless nightmare to reappear.'
      ],
      initialLinks: []
    },

    '53': {
      number: 53,
      title: 'Shrine of Strength',
      mapCoord: 'B11',
      location: 'Copperneck Mountains',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 64',
      unlockedBy: '28.4 or 75.3',
      goals: 'The scenario is complete when the goal treasure tile has been looted. At the end of that round, read 106.3.',
      conclusionSection: '106.3',
      specialRules: [
        'Until door ③ is opened, if any character becomes exhausted, the scenario is lost.'
      ],
      mapLayout: ['09-B', '12-A', '12-D', '15-A', '16-B'],
      scenarioKey: {
        monsters: ['Frost Demon', 'Harrower Infester', 'Savvas Icestorm', 'Stone Construct', 'Wind Demon'],
        overlays: [
          { name: 'Stone Door', count: 4 },
          { name: 'Pressure Plate', count: 5 },
          { name: 'Damage and Poison Trap', count: 6 },
          { name: 'Damage and Wound Trap', count: 6 },
          { name: 'Wall Section', count: 4 },
          { name: 'Stone Pillar', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'It was not easy to find this holy place nestled on the shore of a lake high in the Copperneck Mountains, but your determination won out. Towering oak trees—far too tall for this altitude—rise along the ridge, offering shade from the beating sun. You approach the shrine and see ancient runes carved in an arc over the shrine\'s doorway. You\'re inexperienced with the language, but you have picked up enough to slowly translate a simple mantra: "Strength begets strength."',
        'You open the doors and immediately come face-to-face with that ideology in practice. A Savvas materializes before you and channels powerful elemental energy in your direction. You\'ll need to prove yourself if you want to get at whatever\'s in this temple.'
      ],
      initialLinks: [
        { section: '98.3', label: 'When door 1 is opened' }
      ]
    },

    '54': {
      number: 54,
      title: 'The Void',
      mapCoord: 'O4',
      location: 'Gloomhaven',
      complexity: '3/3',
      designer: 'Drew Penn',
      sourcePage: 'Pages 65–66',
      unlockedBy: '79.2',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 55.4.',
      conclusionSection: '55.4',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      specialRules: [
        'Whenever Cultists would perform the action of the "Dark Ritual" ability card, they instead perform: The highest health enemy within Range 5 and within line-of-sight suffers X damage; Heal X (Range 5) where X is equal to hazardous terrain damage.',
        'Depending on which of the following global achievements you have, spawn the appropriate monsters at the listed locations. These monsters are allies to you and your allies and enemies to all other monsters.',
        'An Uneasy Peace - Spawn one elite Vermling Scout at ⓐ and ⓑ.',
        'City Rule: Demons - Spawn one normal Night Demon at ⓐ and ⓑ.',
        'City Rule: Merchants - Spawn one normal Living Bones at ⓐ and ⓑ.',
        'City Rule: Military - Spawn one normal City Guard at ⓐ and one normal City Archer at ⓑ.',
        'At the start of each allied monster\'s turn, if there are no enemies on the map and there is a closed door, you may have that monster perform Move +0 toward any hex adjacent to the closed door instead of its normal turn.'
      ],
      mapLayout: ['05-A', '12-A', '11-A', '16-B', '12-D'],
      scenarioKey: {
        monsters: ['City Archer (Military Ally)', 'City Guard (Military Ally)', 'Frost Demon (Demons Ally)', 'Night Demon (Demons Ally)', 'Living Bones (Merchants Ally)', 'Living Corpse (Merchants Ally)', 'Black Imp', 'Chaos Demon', 'Cultist', 'Harrower Infester', 'Vermling Scout (Neutral)'],
        overlays: [
          { name: 'Stone Door', count: 3 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Corridor', count: 3 },
          { name: 'Damage and Curse Trap', count: 6 },
          { name: 'Rubble', count: 6 },
          { name: 'Stairs', count: 2 },
          { name: 'Dark Pit', count: 1 },
          { name: 'Stone Pillar', count: 6 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You approach the Void—the Gloom\'s final stronghold upon this plane. Since Gloomhaven\'s founding, the Void has offered swift obliteration to anything that attempted to cross its deadly perimeter, but, today, you intend to do just that. The placid field of black sand has turned into a vicious tornado, howling with corrupted rage. You look around at the allies who have agreed to join this dangerous mission as they fall into line behind you. You see groups of Gloomhaven civilians have armed themselves and joined your ranks as well—volunteers prepared to lose their lives to save their city. Even still, you know it might not be enough.',
        'You signal Hail, who has gathered every conjurer, enchanter, and priest Gloomhaven has to offer into a circle around the Void. She raises the Eye of the Elements, and, together, the magic users begin the ritual designed to let you pass through the deadly tornado.',
        'As the chants grow in fervor, the orb rises from Hail\'s hand, glowing a blinding white. The deadly tornado shrinks from the light, drawing back like a curtain to reveal a great stone staircase. The Eye of the Elements hovers above you, shining like a guiding star as you descend into the lair of the Gloom.',
        'The world behind you fades into silence and darkness grasps at your heels.',
        '"Yes, come, puppets." The words find you in the torchlit quiet—a throaty rasp, like that of an old, old man—or a prisoner hoarse from screaming. "Your corruption is inevitable."',
        'A pallid, purple-green light crawls up the chamber\'s walls and you see the tortured forms of black-robed cultists swaying toward you, shrieking in grief. Their faces are eyeless masks of horror and despair, their empty sockets dripping with glowing, blue-green tears.',
        '"Lay aside your fears," the Gloom\'s voice rasps as its thralls approach, "These servants will deliver you to my embrace, and you will share in my blessing."',
        'It\'s a tempting offer, but you didn\'t come for the Gloom\'s blessing—you came for its head.'
      ],
      initialLinks: [
        { section: '4.1', label: 'When door 1 is opened' }
      ]
    }
  });
})();
