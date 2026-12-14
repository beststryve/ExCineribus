/**
 * Ex Cineribus — Modular Scenario Book Batch 17 (Pages 91–95: Scenarios 75–79)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (75.webp, 76.webp, 77.webp, 78.webp, 79.webp) and
 * cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '75': {
      number: 75,
      title: 'Rockslide Ridge',
      mapCoord: 'N5',
      location: 'Watcher Mountains',
      complexity: '2/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Page 91',
      unlockedBy: '25.3',
      goals: 'The scenario is complete when all enemies in it are dead and all goal treasure tiles have been looted. At the end of that round, read 126.1.',
      conclusionSection: '126.1',
      specialRules: [
        'At the start of each round, each of the three 1-hex boulder tiles at ⓐ moves three hexes to the left. They may enter and occupy the same hex as traps and difficult terrain but destroy any obstacles in hexes they enter. If a boulder enters a hex occupied by a figure, that figure suffers trap damage. If the boulder ends its movement in a hex occupied by a figure, that figure is relocated to the closest empty hex.',
        'These boulders may not be affected by any ability. When a boulder exits the leftmost hex of the map, relocate it to the ⓐ hex in the same row and it continues its movement.',
        'The dark pit obstacles cannot be destroyed or relocated.'
      ],
      mapLayout: ['13-E', '15-B', '05-B'],
      scenarioKey: {
        monsters: ['Ancient Artillery', 'Hound', 'Inox Archer', 'Inox Guard', 'Inox Priest'],
        overlays: [
          { name: 'Dark Fog', count: 1 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Damage and Stun Trap', count: 3 },
          { name: 'Rubble', count: 6 },
          { name: 'Huge Boulder', count: 2 },
          { name: 'Dark Pit', count: 2 },
          { name: 'Large Boulder', count: 2 },
          { name: 'Boulder', count: 3 },
          { name: 'Treasure', count: 3 }
        ]
      },
      introduction: [
        'As you follow your map and climb through this remote region of the Watcher Mountains, you begin to realize why Dominic, the researcher from the University, never tried to retrieve the talisman himself. In addition to traversing the sheer cliff faces and seemingly bottomless abysses, constant tremors cause frequent rock slides along the mountain face, making the climb incredibly dangerous. If you were Inox bandits looking for a good spot for a hideout, this seems like a pretty ideal place to set up camp.',
        'The Inox must have another path up, but without any knowledge of the area, you decide that the only way is the hard way. You grip your weapons tightly and look up as you hear the rumble of more falling boulders.'
      ],
      initialLinks: [
        { section: '136.2', label: 'When door ① is opened' }
      ]
    },

    '76': {
      number: 76,
      title: 'Oozing Grove',
      mapCoord: 'H12',
      location: 'Corpsewood',
      complexity: '2/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Page 92',
      unlockedBy: '15.6',
      goals: 'The scenario is complete when all trees have been destroyed and all Oozes are dead. At the end of that round, read 130.4.',
      conclusionSection: '130.4',
      scenarioEffects: [
        'Each character adds one -1 card to their attack modifier deck.'
      ],
      specialRules: [
        'Set the round tracker to 1.',
        'Trees are enemies to you and allies to all monsters. They have Cx(L+3) hit points. At the start of rounds 2, 5, 8, etc., each revealed tree spawns one Ooze in the closest empty hex. These spawns are normal for two characters, elite each second spawn for three characters (continued from room to room), and all elite for four characters.'
      ],
      mapLayout: ['13-E', '15-B', '13-B'],
      scenarioKey: {
        monsters: ['Forest Imp', 'Giant Viper', 'Ooze'],
        overlays: [
          { name: 'Light Fog', count: 2 },
          { name: 'Log', count: 3 },
          { name: 'Boulder', count: 6 },
          { name: 'Bush', count: 5 },
          { name: 'Stump', count: 1 },
          { name: 'Tree', count: 3 }
        ]
      },
      introduction: [
        '"Councilman Greymare is a friend of mine. Well, a patron." Dominic Scrim, the researcher studying the history of Gloomhaven and the surrounding area, pauses and looks pensive. "Okay, maybe a casual associate? Anyway. He stops by when he needs information. And in exchange, he helps me find artifacts for my research."',
        '"He was here a few days ago, complaining about his farm out in the Corpsewood. Apparently, he hasn\'t heard from his stewards in weeks, and none of his scheduled shipments have arrived at the market." Dominic talks so quickly his mouth is barely able to keep up with his words. "Personally, I\'d bet the farm got overrun with oozes. The Corpsewood is plagued with them this time of year! I suspect you could find enough there to power our device." Dominic gestures to the canister inlaid with emeralds.',
        'You agree and head off into the Corpsewood to locate Greymare\'s estate. Expecting a fancy farm fit for a Councilman, you are a little taken aback by the scene you find upon your arrival. The farmhouse is covered in thick, slimy mold and you find numerous skeletons, completely picked clean, around the property. It is as if this place has been abandoned for years, not weeks.',
        'Following the trail of dense mold, you come upon a grove of fruit trees. Here, the slime is thicker, and when you prod it with your weapon, it ripples and reacts. Suddenly, the grove is alive with movement and hostility.'
      ],
      initialLinks: [
        { section: '57.2', label: 'When door ① is opened' },
        { section: '64.1', label: 'When door ② is opened' }
      ]
    },

    '77': {
      number: 77,
      title: 'Harrower Hive',
      mapCoord: 'L3',
      location: 'Watcher Mountains',
      complexity: '2/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Page 93',
      unlockedBy: '94.1',
      goals: 'The scenario is complete when all rooms are revealed, all enemies are dead, and the goal treasure tile has been looted. At the end of that round, read 133.1.',
      conclusionSection: '133.1',
      scenarioEffects: [
        'Each character discards two cards at the start of the scenario.'
      ],
      specialRules: [
        'Place one damage token on each wall ⓐ when they are revealed; these walls can be destroyed through damage. Characters can target and attack the walls as if they were enemy objectives, but character summons will not focus or attack walls unless directly controlled by a character. Each wall has C+1+(L/2) hit points (rounded up). When a wall is destroyed, place one corridor tile in its hex, all enemies adjacent to it gain Disarm, and if the corridor reveals a new room, read the appropriate section.'
      ],
      mapLayout: ['02-B', '09-C', '07-C', '05-B', '02-H', '01-D', '01-E'],
      scenarioKey: {
        monsters: ['Giant Viper', 'Harrower Infester', 'Living Bones', 'Night Demon'],
        overlays: [
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor (Stone)', count: 6 },
          { name: 'Corridor (Natural)', count: 4 },
          { name: 'Stun Trap', count: 6 },
          { name: 'Rock Column', count: 3 },
          { name: 'Stalagmites', count: 3 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'Once outside the walls of Gloomhaven, you lift the lantern you created with Dominic, the University researcher you\'ve been working with to solve some ancient puzzles. You grasp the monster limb sticking out of the side of it, which serves as a pump handle, and pull downward. Ooze pumps through the device, and after a few moments the thick, dark green fog drifts out the top before solidifying into an unnaturally straight line.',
        'It seems to act like a compass, but instead of pointing north, it\'s directing you southwest. As you begin your trek and follow the line of fog, you wonder where it could it be sending you... and what you\'ll find when you arrive.',
        'You don\'t have to wonder long—it leads you straight to the foothills of the Watcher Mountains. You check your course once more, and the fog points straight into a rocky hill. You climb to the other side and try once more, but it points back to the hill again.',
        'Puzzled, you draw a little closer to the rock. That\'s when you hear a faint buzzing. You lean in and put your ear against the stone and the chittering grows louder.',
        'Whatever this lantern wants you to find is in the rocks, and you\'re going to have to dig it out.'
      ],
      initialLinks: [
        { section: '110.1', label: 'The first time map tile 05-B is revealed' },
        { section: '124.3', label: 'The first time map tile 09-C is revealed' },
        { section: '108.4', label: 'The first time map tile 07-C is revealed' },
        { section: '106.5', label: 'The first time map tile 02-H is revealed' },
        { section: '74.4', label: 'The first time map tile 01-D is revealed' },
        { section: '94.5', label: 'The first time map tile 01-E is revealed' }
      ]
    },

    '78': {
      number: 78,
      title: 'Vault of Secrets',
      mapCoord: 'Q4',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 94',
      unlockedBy: '85.3',
      goals: 'The scenario is complete when all City Guards in it are dead and all goal treasure tiles have been looted. At the end of that round, read 101.4.',
      conclusionSection: '101.4',
      specialRules: [
        'City Guards do not act normally, but instead perform Move 2 toward the closest pressure plate ⓐ (through door ①) to raise the alarm. After their move abilities, they find focus as normal and perform any other abilities as if they had no movement.',
        'City Guards can open door ① if they enter its hex, revealing the room beyond it. If any figure occupies a pressure plate ⓐ, the scenario is lost.',
        'When the first treasure tile is looted, spawn one City Guard at ⓑ. This spawn is normal for two characters, and elite for three and four characters.',
        'When the second treasure tile is looted, spawn one City Guard at ⓒ. This spawn is normal for two and three characters, and elite for four characters.'
      ],
      mapLayout: ['15-A', '02-D', '16-B', '02-F'],
      scenarioKey: {
        monsters: ['Ancient Artillery', 'City Guard', 'Hound', 'Stone Construct'],
        overlays: [
          { name: 'Stone Door', count: 3 },
          { name: 'Pressure Plate', count: 2 },
          { name: 'Damage and Stun Trap', count: 3 },
          { name: 'Bookcase', count: 4 },
          { name: 'Table', count: 2 },
          { name: 'Barrel', count: 2 },
          { name: 'Stone Pillar', count: 2 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'You look down at the map drawn by Dominic, the University researcher who sent you on this mission to steal the Codex of Directives. It was stolen by the Vigil, a xenophobic cult of humans as self-righteous as they are stubborn.',
        'Dominic is certain the Codex is stored in one of their strongholds, a hidden strongroom under the Deslin estate, owned by a powerful noble from the capital. The whole property is heavily guarded, but while studying the city\'s sewer schematics, Dominic discovered an access tunnel that leads straight under the vault. It pays to be such a bookworm sometimes.',
        'Under the cover of night, you head to the west wall of the New Market and search out the tunnel entrance. Dominic warns that the Vigil\'s security is more advanced than anything else in the city. If intruders are found inside, all the exits automatically seal and the room is pumped with an acidic gas that will destroy everything - and everyone - still inside.',
        'Your only hope is to infiltrate the Vigil\'s hidden base in secret and make sure that any guard alerted to your presence does not get the chance to raise an alarm.',
        'You traverse the twisting and winding tunnel until the map indicates you are directly under the estate. You quietly push aside the grate above you, climb out of the sewers, and prepare to silence all opposition on the way to the vault\'s secret libraries.'
      ],
      initialLinks: [
        { section: '115.1', label: 'When door ① is opened' },
        { section: '108.3', label: 'When door ② is opened' },
        { section: '119.7', label: 'When door ③ is opened' }
      ]
    },

    '79': {
      number: 79,
      title: 'Lurker Assault',
      mapCoord: 'S4',
      location: 'Misty Sea',
      complexity: '2/3',
      designer: 'Drew Penn',
      sourcePage: 'Page 95',
      unlockedBy: '10.2, 53.1, or 73.3',
      goals: 'The scenario is complete when the Tyrant of the Tides is dead. At the end of that round, read 109.2.',
      conclusionSection: '109.2',
      mapLayout: ['04-D', '16-A'],
      scenarioKey: {
        monsters: ['Lurker Soldier', 'Savvas Icestorm', 'Wind Demon'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Large Water', count: 3 },
          { name: 'Water', count: 5 },
          { name: 'Stalagmites', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The last thing the city needs is another massive battle so soon after the last one. When you hear about a massing army of Lurkers about to attack Gloomhaven, you move out quickly. You follow the coastline and see plenty of telltale signs of Lurker activity: strange churning in otherwise calm waters, the sounds of distant clicking being carried by the wind, and thousands of pockmarks on the beach from the points of their legs. They\'re staying out of sight, but they\'re here. Lots of them. More than you\'ve ever seen gathered in one place before.',
        'In the distance, you spot a brief flash of movement as something scuttles into a cave. You approach the entrance, and the sound of skittering and clacking amplifies. This seems like as good a place as any to start investigating.'
      ],
      initialLinks: [
        { section: '8.2', label: 'When door ① is opened' }
      ]
    }
  });
})();
