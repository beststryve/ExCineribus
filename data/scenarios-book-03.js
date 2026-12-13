/**
 * Ex Cineribus — Modular Scenario Book Batch 03 (Pages 13–18: Scenarios 10–14)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (10.webp, 11.webp, 11-1.webp, 12.webp, 13.webp, 14.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters, timers, and door triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '10': {
      number: 10,
      title: 'Mountain Pass',
      mapCoord: 'C5',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 13',
      unlockedBy: '24.5',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 25.4.',
      conclusionSection: '25.4',
      specialRules: [
        'Set the round tracker to 1. At the end of the sixth round and each round after that, each character occupying tile 01-D, 02-H, or any corridor tiles connecting those two tiles suffers hazardous terrain damage.'
      ],
      mapLayout: ['01-E', '12-C', '02-H', '01-D', '10-C'],
      scenarioKey: {
        monsters: ['Earth Demon', 'Inox Archer', 'Inox Guard', 'Wind Demon'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Trap', count: 4 },
          { name: 'Large Boulder', count: 3 },
          { name: 'Boulder', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'A bunch of ranchers in the Copperneck Mountains have lost entire herds this season, and according to Spymaster Argeise\'s intelligence network, the locals are blaming a "dragon." It\'s obviously some folksy superstition, but Argeise asked you to investigate anyway. As long as Gloomhaven\'s military is paying for your mission, it doesn\'t really matter. They provide you with climbing gear and a sled for your trip, and you set out for Icecrag Peak, the tallest mountain in the Copperneck range. To get there, though, you need to get through the Northern Pass—a narrow corridor that\'s known for both its frequent avalanches and its marauding bands of Inox.',
        'You travel carefully through the pass, watching high above you for any signs of an ambush. This wariness is all that saves you from being crushed by a sudden hail of boulders rumbling down the cliff side. You dive away as the rocks hit, then look back up to see a group of Inox emerging from a concealed cave, ornate weapons in hand.',
        'They had clearly intended to kill you with the rocks, but it seems your survival has motivated them to pursue a more conventional method of murder.'
      ],
      initialLinks: [
        { section: '21.2', label: 'When door 1 is opened' }
      ]
    },

    '11': {
      number: 11,
      title: 'Ritual Chamber',
      mapCoord: 'E4',
      location: 'Dagger Forest',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Pages 14–15',
      unlockedBy: '11.2',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 27.3.',
      conclusionSection: '27.3',
      specialRules: [
        'All Living Corpses are one level higher than the scenario level, up to a maximum of 7.',
        'At the start of each listed round, spawn the following monsters at the listed locations based on character count — Rounds 2, 5, 8, 11: Two Characters: ⓐ One normal Cultist | Three Characters: ⓐ One elite Cultist | Four Characters: ⓐ and ⓑ One normal Cultist.',
        'On their turns, all Cultists will perform Move 2 towards the nearest unopened door and then find focus as normal and perform any other abilities as if they had no movement. If a Cultist cannot find a path to an unopened door (or if all doors are open), it will instead perform its turn as normal.'
      ],
      mapLayout: ['03-D', '15-A', '02-F', '03-A'],
      scenarioKey: {
        monsters: ['Cultist', 'Living Bones', 'Living Corpse', 'Night Demon', 'Sun Demon'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Altar', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"Traitors?" Nilba laughs like falling gravel. "The Merchant\'s Guild would bleed dry every child in Gloomhaven if they found a buyer for blood...yet they call us traitors?"',
        'The leader of the demonic group known as The Sect leans on a cane as you walk together through a park in the New Docks district. You suppose even an underground society needs fresh air sometimes.',
        'The Savvas\'s voice clacks in agitation. "When we bring this city to salvation, the Guild will be the first to feel the wrath of the Prime Demon." You realize that Nilba often speaks about "saving Gloomhaven," but hasn\'t ever told you what the Sect plans to do once that salvation is complete. As far as you can tell, you\'re the ones stopping those black-robed cultists. So how does the Prime Demon\'s "wrath" fit in?',
        'You\'re about to voice your concerns when a passing guard blows his nose into a handkerchief and tosses it in your path. You turn to teach him some respect, but Nilba stops you and grabs the cloth from the ground. "Many threads in our tapestry, siblings," Nilba smiles and displays the handkerchief, which contains not phlegm, but a cipher of ink dots—a secret message.',
        '"The Sect has agents everywhere," Nilba winks, "but so do our enemies. We must be ever cautious." It reads the note. "Our enemies move again... Another crypt."',
        'You narrow your eyes—the last time Nilba sent you into a crypt, you walked right into a trap set by the Merchant\'s Guild. The Savvas sees your hesitation and nods. "We have confirmed this rumor ourselves—the cultists\' army grows among the graves."',
        'With the conversation concluded, you depart from the West Gate and descend into yet another crypt. This time, the scouts got it right: black robes; chants around a planar rift; the screams of corrupted demons echoing from nearby chambers...classic cultist stuff.',
        'The leader spots you and shouts. "Interlopers! Release the demons!" Cultists rush to open doors as another bellows an arcane command into the rift. The hole in reality shimmers in response, and a group of horrible, bloated corpses emerge and stumble toward you.',
        'Maybe Nilba hasn\'t told you everything, you think as you prepare to charge, but at least your goals align. The Sect wants you to kill cultists, and you want to kill cultists. Everybody wins.',
        '...except the cultists.'
      ],
      initialLinks: [
        { section: '51.4', label: 'When door 1 is opened' },
        { section: '30.4', label: 'When door 2 is opened' }
      ]
    },

    '12': {
      number: 12,
      title: 'Inox Encampment',
      mapCoord: 'G3',
      location: 'Dagger Forest',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 16',
      unlockedBy: '19.3',
      goals: 'The scenario is complete when 5×C enemies have been killed. At the end of that round, read 13.2.',
      conclusionSection: '13.2',
      specialRules: [
        'Whenever a door is opened, spawn one Inox Archer and one Inox Guard in starting hexes. They are both normal for two characters, the Archer is normal and the Guard is elite for three characters, and they are both elite for four characters.'
      ],
      mapLayout: ['02-G', '02-E', '13-E', '13-B', '05-B', '02-A', '02-C'],
      scenarioKey: {
        monsters: ['Inox Archer', 'Inox Guard', 'Inox Priest'],
        overlays: [
          { name: 'Dark Fog', count: 1 },
          { name: 'Wooden Door', count: 4 },
          { name: 'Large Corridor', count: 3 },
          { name: 'Corridor', count: 1 },
          { name: 'Trap', count: 3 },
          { name: 'Thorns', count: 3 },
          { name: 'Barrel', count: 2 },
          { name: 'Bush', count: 3 },
          { name: 'Crate', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"The Inox in the Dagger Forest have become a problem," Jekserah sits on an elegant fainting couch in the Merchant\'s Guild penthouse. "They\'ve ransacked several Guild caravans over the last year. Of course I\'ve told our bumbling city guards," she sighs, "but they\'re too busy sticking their hands into every bag of gold that passes through the port that they can\'t be bothered with something as trivial as roving bands of murderers."',
        'Her smile turns sour. "One clan has become especially bold, and they\'ve developed a reputation among the other Inox as some sort of heroes within the forest."',
        'Jekserah leans back and takes a bite of an exotic stone fruit. "By now, you know my feelings on thieves. Make an example of these marauders, and perhaps the rest will regain their respect for my property.',
        '"You\'ve heard the phrase \'cut your losses\'?" Jekserah smiles. "Go cut my losses."',
        'You follow the merchant\'s directions to the Dagger Forest and move through it as quietly as you can. The Inox encampment is well hidden, and you narrowly dodge skirmishes with several patrols on your way.',
        'Finally, you hear the sounds of camp life murmuring through the trees, and find a dense cluster of huts in a small clearing. You watch for a while, looking for an opening. The bandits are heavily armed, to be sure, but they\'re relaxed and chatty as they work, weaving jade and copper flourishes into their armor and weapons. They seem more like a merry band of friends than the severe raiding crews you usually see among Inox.',
        'Well, happy murderers are still murderers. You recall the innocent merchant lives ended by these robbers as you prepare your attack.'
      ],
      initialLinks: [
        { section: '17.4', label: 'When door 1 is opened' },
        { section: '37.4', label: 'When door 2 is opened' },
        { section: '24.1', label: 'When door 3 is opened' },
        { section: '26.3', label: 'When door 4 is opened' },
        { section: '51.3', label: 'When door 5 is opened' }
      ]
    },

    '13': {
      number: 13,
      title: 'Icecrag Ascent',
      mapCoord: 'B5',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 17',
      unlockedBy: '25.4',
      goals: 'The scenario is complete when all characters have escaped. At the end of that round, read 18.3.',
      conclusionSection: '18.3',
      scenarioEffects: [
        'Each character adds one -1 card to their attack modifier deck.'
      ],
      specialRules: [
        'If any character becomes exhausted, the scenario is lost.'
      ],
      mapLayout: ['12-C', '16-A', '07-C'],
      scenarioKey: {
        monsters: ['Hound', 'Rending Drake', 'Spitting Drake'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Damage and Stun Trap', count: 4 },
          { name: 'Rubble', count: 2 },
          { name: 'Huge Boulder', count: 1 },
          { name: 'Large Boulder', count: 4 },
          { name: 'Boulder', count: 6 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'Even in the lower peaks, the Copperneck Mountains are not accommodating. The weather gets progressively worse the farther north you travel. Your packs are unbearably heavy. The cold creeps through your bones. And then you start climbing the Icecrag.',
        'You wonder whether all this trouble is worth it—what good would it be to slay a dragon if you freeze to death doing it? Multiple times you contemplate turning back, dreaming of the warm glow of the Sleeping Lion\'s hearth.',
        'But, then, you hear a faint screeching sound blowing on the wind. It could be nothing...or it could be something. Curious, you creep forward, trying to maintain a low profile among the flurries of snow.',
        'Suddenly, you hear growls from the snowbanks ahead. By the time you see the white-coated wolves, they\'re already upon you.'
      ],
      initialLinks: [
        { section: '14.1', label: 'When door 1 is opened' }
      ]
    },

    '14': {
      number: 14,
      title: 'Echo Chamber',
      mapCoord: 'C6',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 18',
      unlockedBy: '25.4',
      goals: 'The scenario is complete when all doors have been opened. At the end of that round, read 73.2.',
      conclusionSection: '73.2',
      specialRules: [
        'No more than one door may be opened each round. Throughout the scenario, only read a section if it has not yet been read.'
      ],
      mapLayout: ['04-D', '02-H', '13-C', '01-D', '11-B', '07-C'],
      scenarioKey: {
        monsters: ['Living Spirit', 'Ooze', 'Rending Drake'],
        overlays: [
          { name: 'Dark Fog', count: 6 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Stun Trap', count: 4 },
          { name: 'Nest', count: 2 },
          { name: 'Rock Column', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You delve into the underground tunnels, heeding the call of a voice in your head. You\'re distantly aware of the danger that you could be walking into another trap—a helpless lamb in some sinister game. The Voice offers calm assurances, though. Everything will be fine, it says, as long as you keep descending into the darkness.',
        'Against all reason, you continue.',
        'The Voice has no language, but still you understand its intent. It was imprisoned by some powerful force, and it needs your help to free it. You express curiosity. Who imprisoned it, and why? But at this, the Voice falls silent.',
        'Deep in the dark you wander, completely lost without the guidance of the Voice. When it finally speaks again, it continues to direct your path, but provides no answers to your questions.',
        'The Voice tells you of the monsters placed to guard it, and it gives you a plan: if you can connect all the rooms in its chamber, the Voice will be able to banish its captors.',
        'The Voice says you are near. It tells you to prepare yourselves.'
      ],
      initialLinks: [
        { section: '16.4', label: 'When door 1 is opened' },
        { section: '48.1', label: 'When either door 2 is opened' },
        { section: '44.2', label: 'When either door 3 is opened' },
        { section: '34.1', label: 'When either door 4 is opened' }
      ]
    }
  });
})();
