/**
 * Ex Cineribus — Modular Scenario Book Batch 04 (Pages 19–23: Scenarios 15–19)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (15.webp, 16.webp, 17.webp, 18.webp, 19.webp) and
 * cross-checked against XHAVEN_GH2 combat rosters, allies, objectives, and timers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '15': {
      number: 15,
      title: 'Plane of Elemental Power',
      mapCoord: 'C7',
      complexity: '2/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 19',
      unlockedBy: '27.3',
      goals: 'The scenario is complete when the Usurper is dead. At the end of that round, read 4.2.',
      conclusionSection: '4.2',
      specialRules: [
        'Until door ① is opened, at the start of each round, infuse Earth.'
      ],
      mapLayout: ['04-B', '13-E', '13-B', '07-A'],
      scenarioKey: {
        monsters: ['Earth Demon', 'Flame Demon', 'Frost Demon', 'Sun Demon'],
        overlays: [
          { name: 'Light Fog', count: 2 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Large Hot Coals', count: 3 },
          { name: 'Hot Coals', count: 8 },
          { name: 'Huge Water', count: 2 },
          { name: 'Large Water', count: 2 },
          { name: 'Rubble', count: 4 },
          { name: 'Water', count: 1 },
          { name: 'Altar', count: 1 },
          { name: 'Boulder', count: 2 },
          { name: 'Stump', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The leader of the Sect sits in a wheelchair in the back of a University laboratory. Its prosthetic legs hum nearby, plugged into an intricate machine that glows with green energy.',
        '"Recharging," Nilba explains, "I must return here every week or so."',
        '"I have told you that our master, the Prime Demon, will be the salvation of Casskia," the Savvas says. "But not all demons have sworn their loyalty to him, and many are jealous of his power. His victory cannot be complete until he rules his own plane without question."',
        'Machinery clanks elsewhere in the lab. "An ambitious demon plans to overthrow our master while he is distracted with his work here," Nilba continues, "and if she succeeds, Gloomhaven—and the whole continent of Casskia—is doomed. You must enter our master\'s home plane and stop this rebel before she destroys everything we have worked for."',
        'The Savvas waves its arm and a rift opens in the air next to you—not a black, corrupted gap in reality, but a chaotic spasm of elemental color. "If you succeed in this, the Prime Demon will be extremely grateful, and his friendship is valuable indeed."',
        'You pass through the portal and find your feet on solid ground, though strange elemental energies whirl all around you. Rivers of fire mix with earth and ice, clashing with torrential power wherever they meet.',
        'A demonic shriek rings out—a monstrous figure shouting orders from a distant platform. Shards of elemental earth fly toward you and crash into the ground nearby, forming into stony demons that immediately move to attack.'
      ],
      initialLinks: [
        { section: '62.2', label: 'When door 1 is opened' }
      ]
    },

    '16': {
      number: 16,
      title: 'Diamond Mine',
      mapCoord: 'L2',
      location: 'Watcher Mountains',
      complexity: '3/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 20',
      unlockedBy: '19.3',
      goals: 'The scenario is complete when the Merciless Taskmaster is dead and the goal treasure tile has been looted. At the end of that round, read 34.2.',
      conclusionSection: '34.2',
      mapLayout: ['02-H', '16-A', '10-C'],
      scenarioKey: {
        monsters: ['Merciless Taskmaster (Boss)', 'Bandit Archer', 'Bandit Scout', 'Hound', 'Vermling Scout'],
        overlays: [
          { name: 'Dark Fog', count: 3 },
          { name: 'Stun Trap', count: 6 },
          { name: 'Large Boulder', count: 4 },
          { name: 'Table', count: 1 },
          { name: 'Boulder', count: 6 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The Merchant\'s Guild penthouse buzzes with activity—members of Gloomhaven\'s upper crust chat merrily in all corners of the receiving room. Before you can join the party, a familiar pair of Inox appear and lead you to an ostentatious private office. Jekserah sits reading by a fire as her bodyguards resume their post.',
        '"Diamonds," she smiles, but doesn\'t look up, "Silly things. Surprisingly common, but fabulously expensive. And, in some cases, absolutely necessary."',
        'She turns a page as her guard stokes the fire. "I need one. A large one. There are no suitable stones for sale in Gloomhaven, but I know of a diamond mine in the southern mountains that\'s been lost to the wilderness. Doubtless it\'s full of nasty things, but that shouldn\'t be a problem for you."',
        'She finally meets your eyes. "Go there and grab the largest diamond you can find. And, if you can\'t find one, mine it yourselves."',
        'You set out for the diamond mine, where you follow the dark shaft into a damp underground cavern.',
        'You had expected to find a few wild imps within the mine, maybe a bear or two at most. You didn\'t expect a pack of vicious hounds chained to the cavern floor. You also didn\'t expect to step through a hidden tripwire, which releases the dogs\' chains with a loud "click." The hounds spring forward with a bark, and you realize you might have to adjust your expectations for this mission.'
      ],
      initialLinks: [
        { section: '30.2', label: 'When any door 1 is opened' }
      ]
    },

    '17': {
      number: 17,
      title: 'Demonic Rift',
      mapCoord: 'J7',
      complexity: '3/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 21',
      unlockedBy: '46.3',
      goals: 'Unknown at this time.',
      scenarioEffects: [
        'Each character adds two -1 cards to their attack modifier deck.'
      ],
      specialRules: [
        'The City Guard is an ally to you and an enemy to all monsters. They will not use their ability card deck but will instead perform Move +1; Attack -1 at initiative 30 each round, controlled by you.',
        'Set up both rooms immediately. Monsters in both rooms draw their ability cards and perform their turns each round regardless of whether one of their enemies is in that room. For characters, character summons, and the City Guard, the ⓐ hexes are linked to each other and the ⓑ hexes are linked to each other.',
        'At least one character or the City Guard must be in the bottom room at the start of each round or the scenario is lost. If at least one character or the City Guard is not in the top room at the start of each round after the first, spawn one Night Demon at either ⓒ. These spawns are normal for two characters, elite each second spawn for three characters, and all elite for four characters.'
      ],
      mapLayout: ['03-C', '04-B', '15-B'],
      scenarioKey: {
        monsters: ['City Guard', 'Earth Demon', 'Night Demon', 'Wind Demon'],
        overlays: [
          { name: 'Trap', count: 3 },
          { name: 'Hot Coals', count: 5 },
          { name: 'Thorns', count: 3 },
          { name: 'Altar', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"We\'re doing it ourselves." First Shield Harmon\'s tone leaves no room for negotiation. Military scouts discovered a demonic rift—a huge one—just east of a bend in the Serpent\'s Kiss river, and the Guard Commander ordered it closed. You suggested that you bring Hail, the foremost planar-rift expert you know, but Gloomhaven\'s military leader would have none of it.',
        '"Our security has been too lax," Harmon insists. "War approaches, and that demonic Sect cult has spies everywhere. That exposure ends now. No more civilians—present company excluded." They nod to you.',
        'Spymaster Argeise briefs you on your duties. "We can send along some help for the fighting part, but using that orb to close the rift is something you\'ll have to handle yourselves."',
        '"Oh, and try to do it quickly," she adds. "The demons probably won\'t appreciate your efforts."',
        'You arrive at the rift to find a young soldier pacing back and forth, looking nervously at the large tear in the fabric of the plane.',
        'You think back to the course Hail gave you on closing interplanar rifts. "You\'ll need to channel the energy on both sides in order to fully break the connection," she had said. "And once the connection is severed, you should have enough time to get back to the right side before the rift collapses...theoretically."',
        'You sigh and prepare to enter the rift. If everything goes according to plan, you should live through this...theoretically.'
      ],
      initialLinks: [
        { section: '40.3', label: 'When all enemies are dead' }
      ]
    },

    '18': {
      number: 18,
      title: 'Investigation',
      mapCoord: 'S1',
      location: 'Gloomhaven',
      complexity: '1/3',
      designer: 'Marcel Cwertetschka, Drew Penn',
      sourcePage: 'Page 22',
      unlockedBy: '46.3',
      goals: 'The scenario is complete when the Corrupt City Guard is dead. At the end of that round, read 13.4.',
      conclusionSection: '13.4',
      specialRules: [
        'Doors ②, ③, and ④ are locked.'
      ],
      mapLayout: ['03-A', '02-D', '10-B', '06-B', '01-C', '03-D'],
      scenarioKey: {
        monsters: ['Bandit Scout', 'City Archer', 'City Guard', 'Hound'],
        overlays: [
          { name: 'Stone Door', count: 5 },
          { name: 'Trap', count: 4 },
          { name: 'Table', count: 2 },
          { name: 'Boulder', count: 4 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        '"Corruption in the ranks is a war you can never stop fighting." First Shield Harmon looks out over the West Barracks training yard. "And as in any war, you have to pick your battles."',
        'The officer faces you. "Well, I\'m picking this one."',
        'Apparently, an entire squad of soldiers was recently bribed by the Merchant\'s Guild—to do what, the First Shield doesn\'t know—but with tensions rising and violent conflict on the horizon, Guild money eroding the loyalty of the troops requires a swift and decisive response.',
        'They give you the name of the weak link of the Merchant\'s Guild\'s cronies—a wall guard with mixed feelings about the upcoming treason. If anyone is going to give up the game, it\'s her.',
        'You stake out a location in the Sinking Market, and soon see your target moving amongst the line of covered booths. You subtly drop in behind her, matching her pace. She continues her calm walk, but as you get closer, she suddenly shoves a nearby couple into your path and sprints away, ducking into a military building on the edge of a precipitous cliff.'
      ],
      initialLinks: [
        { section: '42.5', label: 'When door 1 is opened' },
        { section: '16.6', label: 'When door 2 is opened' },
        { section: '24.2', label: 'When door 3 is opened' },
        { section: '75.1', label: 'When door 4 is opened' }
      ]
    },

    '19': {
      number: 19,
      title: 'Military Outpost',
      mapCoord: 'M9',
      location: 'Lingering Swamp',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 23',
      unlockedBy: '29.1',
      goals: 'The scenario is complete when all the Cleansing Pillar objectives have been destroyed. At the end of that round, read 60.2.',
      conclusionSection: '60.2',
      scenarioEffects: [
        'Each character adds two -1 cards to their attack modifier deck and gains Muddle.'
      ],
      specialRules: [
        'The Chaos Demon is an ally to you and an enemy to all monsters. If it dies, shuffle two Curse cards into each character\'s attack modifier deck.',
        'The Cleansing Pillars are objectives that are enemies to you and the Chaos Demon and allies to all other monsters. Each Cleansing Pillar has 2+C+L hit points and at the start of each even-numbered round performs Heal 1 (Target all, Range 2, Safeguard).',
        'Whenever a Cleansing Pillar is destroyed, all City Archers, City Guards, and Hounds within Range 2 of the hex it occupied gain Muddle and the Chaos Demon gains Strengthen.'
      ],
      mapLayout: ['06-B', '15-B', '07-A', '04-B'],
      scenarioKey: {
        monsters: ['Chaos Demon', 'City Archer', 'City Guard', 'Hound'],
        overlays: [
          { name: 'Light Fog', count: 3 },
          { name: 'Damage and Poison Trap', count: 3 },
          { name: 'Log', count: 3 },
          { name: 'Stump', count: 3 },
          { name: 'Cleansing Pillar', count: 6 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"An invisible barrier rises near your city," the Prime Demon\'s voice rumbles through a rift opened by Nilba. "A wall of negative elemental energy. My demons can\'t pass its force."',
        'Nilba nods. "I have heard from a Sect agent at the University. The Gloomhaven military knows an attack is coming soon, and they\'ve created a prototype device that will keep demons out."',
        '"They\'re testing it deep in the Lingering Swamp," the Sect leader continues in its gliding voice, "and therein lies our opportunity: the prototype was extremely difficult to create. If we destroy this one, the military will never be able to rebuild it before our invasion."',
        '"Remember, my champions," the Prime Demon warns, "Gloomhaven will fall to my army. These guards merely doom themselves with their petty resistance."',
        '"You must not fail in this, so I will send a powerful ally to aid you: a chaos demon. Unlike my other subjects, it can enter the negative elemental field." The Prime Demon\'s fiery mane flares and the rift closes.',
        'You arrive in the Lingering Swamp and meet your unsettling ally: a black, screeching thing that exudes all types of elemental energy at once. You soon find your target as well—soldiers plant blinking metallic rods in the muck at precise locations, creating a cleansing aura to repel elemental beings. The chaos demon by your side screeches in pain, but doesn\'t back away from the barrier, choosing instead to bound forward in a murderous rage.',
        'Gloomhaven is doomed either way, you remind yourself—whatever soldiers you kill now would probably be slaughtered in the upcoming invasion anyway. And if you have to choose between the Prime Demon\'s gratitude and certain death...well, it\'s not much of a choice. You steel your nerves and join the fray.'
      ],
      initialLinks: [
        { section: '28.3', label: 'When door 1 is opened' },
        { section: '45.1', label: 'When door 2 is opened' },
        { section: '31.1', label: 'When door 3 is opened' }
      ]
    }
  });
})();
