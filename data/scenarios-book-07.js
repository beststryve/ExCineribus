/**
 * Ex Cineribus — Modular Scenario Book Batch 07 (Pages 34–36: Scenarios 27–29)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (27.webp, 28.webp, 29.webp) and cross-checked against
 * XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '27': {
      number: 27,
      title: 'Infernal Throne',
      mapCoord: 'D7',
      complexity: '3/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 34',
      unlockedBy: '49.2 or 61.5',
      goals: 'The scenario is complete when the Prime Demon is dead. At the end of that round, read 69.1.',
      conclusionSection: '69.1',
      scenarioEffects: [
        'Each character gains Wound and Curse.'
      ],
      specialRules: [
        'The Prime Demon and altar ⓐ share hit points and initiative. The Prime Demon cannot be damaged in any way and will not be focused on by summons. Instead, damage must be done to the altar.'
      ],
      mapLayout: ['04-C', '04-A', '11-C', '11-A', '05-A'],
      scenarioKey: {
        monsters: ['The Prime Demon (Boss)', 'Earth Demon', 'Flame Demon', 'Frost Demon', 'Night Demon', 'Sun Demon', 'Wind Demon'],
        overlays: [
          { name: 'Stone Door', count: 3 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Altar', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'Already exhausted from the day\'s battles, you approach the interplanar rift that unleashed the Prime Demon\'s army upon Gloomhaven. With your help, Gloomhaven\'s defenders repelled the first assault, but you know the city can\'t survive another attack. An army of bloodthirsty demons will rage through the streets if the Prime Demon returns...so you need to make sure he doesn\'t.',
        'You don\'t know what to expect on the other side of the rift, but you don\'t have much choice. You draw your weapons and jump in.',
        'Your feet find solid ground, but mighty elemental rivers of fire, frost, and stone crash all around you. The chaos is so loud that you almost don\'t hear the evil laugh echoing inside your heads.',
        '"Arrogant vermin," the voice of the Prime Demon tears at your skull. "You think to complete your victory now?"',
        'The words come from every direction at once. "You should have awaited your deaths, safe behind your walls of stone. But now, in your hubris, you\'ve entered my seat of power.',
        '"I am Ka\'athrash, Prime Demon of the Elemental Plane of Power," the demon booms with pride, "and in this place, all things obey my command. I can\'t be destroyed here, little mortals...but you can. And your deaths will seal Gloomhaven\'s fate."',
        'The rift slams shut behind you, trapping you in the Prime Demon\'s sanctum. Retreat is no longer an option. You have to win, or die trying.'
      ],
      initialLinks: [
        { section: '63.1', label: 'When door 1 is opened' }
      ]
    },

    '28': {
      number: 28,
      title: 'Temple of the Seer',
      mapCoord: 'N3',
      location: 'Watcher Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 35',
      unlockedBy: '24.5',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 67.3.',
      conclusionSection: '67.3',
      mapLayout: ['15-A', '16-B'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Living Spirit', 'Spitting Drake', 'Stone Construct'],
        overlays: [
          { name: 'Stone Door', count: 1 },
          { name: 'Damage and Muddle Trap', count: 3 },
          { name: 'Altar', count: 1 },
          { name: 'Stone Pillar', count: 6 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You\'ve only had his magical orb for a little while, but its power has already proven wondrous. Hail had started to get worried about a bunch of mercenaries walking around Gloomhaven with an artifact of unknown power, so she sent you on an errand to find more information about the orb. Surprisingly, your best lead comes from a novice at the Temple of the Great Oak. They are obsessed with the ancient texts kept in the temple\'s basement, and one particularly weathered scroll speaks of a temple high in the Watcher Mountains where a great seer resides who can answer any question.',
        'You can\'t imagine any seer would be alive after so much time, but you decide to check it out nonetheless. The hike is anything but easy—you nearly fall to your deaths as you scale the cliff to the temple. Finally, you reach the mountain\'s shoulder, where a huge triangular door stands, shut tightly against the mountainside.',
        'A deep voice rumbles from within. "Oh? Visitors? How genuinely lovely. It has been so very long since anyone has come seeking wisdom. Years? Centuries? I can\'t quite remember...',
        '"I was here before the ancients, you know, before the mountains," the voice continues, shaking the ground beneath your feet. "I have seen everything since the dawn of life on this continent, and anything you could wish to ask, I could answer.',
        '"There is a trial, though," the seer says sadly as the door yawns open. "Has to be a trial. Just the way it is. Do come in, and try not to die."',
        'You step forward, and no sooner have you crossed the threshold than a group of massive stone constructs materialize before you.',
        '"I really do hope you survive!" the seer\'s voice booms.'
      ],
      initialLinks: [
        { section: '22.2', label: 'When door 1 is opened' }
      ]
    },

    '29': {
      number: 29,
      title: 'Scorched Summit',
      mapCoord: 'A4',
      location: 'Copperneck Mountains',
      complexity: '3/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 36',
      unlockedBy: '18.3 or 51.1',
      goals: 'The scenario is complete when the Elder Drake is dead. At the end of that round, read 70.2.',
      conclusionSection: '70.2',
      scenarioEffects: [
        'Each character gains Wound and Muddle.'
      ],
      specialRules: [
        'The Elder Drake occupies all three hexes of the obstacle it is on. If a figure can target any one of these hexes, they can target the Elder Drake. The Elder Drake cannot be forced to move or change positions in any way. The huge boulder obstacles cannot be destroyed.',
        'All the Elder Drake\'s attack abilities without an area of effect can target figures at any range and are considered melee attack abilities.',
        'The Elder Drake does not find a focus as normal, but instead each time he would perform an attack ability, he first moves to the perch (huge boulders ⓐ, ⓑ, or ⓒ) from which he can attack the most targets. From there, he prioritizes attacking the greatest number of targets, breaking ties by proximity to the target and then initiative.',
        'Whenever the Elder Drake attacks a character or character summon, create one 1-hex hazardous terrain tile in the featureless hex that figure is occupying. At the end of each character and character summon\'s turn, if they are occupying a tile containing hazardous terrain, they suffer hazardous terrain damage.',
        'The first time the Elder Drake\'s hit point value is reduced to below 3/4 (rounded up) of its maximum, the following happens:',
        'The Elder Drake relocates to the next perch in order (ⓐ to ⓑ, ⓑ to ⓒ, ⓒ to ⓐ) and will not move for the remainder of the round (during its turn it will attack as many targets as possible from its current location). Spawn one Spitting Drake at ⓓ and one Rending Drake at ⓔ. These spawns are normal for two characters, the Spitting Drake is normal and the Rending Drake is elite for three characters, and they are both elite for four characters. These spawns do not act in the round in which they spawn.',
        'The first time the Elder Drake\'s hit point value is reduced to below 1/2 (rounded up) and 1/4 (rounded up) its maximum, repeat the above steps.'
      ],
      mapLayout: ['13-F', '13-C'],
      scenarioKey: {
        monsters: ['The Elder Drake (Boss)', 'Rending Drake', 'Spitting Drake'],
        overlays: [
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 2 },
          { name: 'Huge Boulder', count: 3 },
          { name: 'Nest', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You\'ve never known a friendly drake—even if you did return his disgusting gland, he might just decide to eat you anyway. Besides, the Savvas city he wants you to raid is far across the Copperneck range, and you aren\'t about to hike for days just to satisfy a lizard\'s grudge.',
        'The air thins as you climb to the summit and stand before the great, proud drake, who shakes his head in disappointment.',
        '"Did I not just spare your lives?" the monster asks. "Yet here you are to toss them away."',
        'You draw steel, and the drake spreads his wings. "So that\'s your choice, is it? Well, I suppose I could eat, if you insist." He draws a deep breath as you leap into battle.'
      ],
      initialLinks: []
    }
  });
})();
