/**
 * Ex Cineribus — Modular Scenario Book Batch 19 (Pages 101–105: Scenarios 85–89)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (85.webp, 86.webp, 87.webp, 88.webp, 89.webp) and
 * cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '85': {
      number: 85,
      title: 'Crossroads Station',
      mapCoord: 'H7',
      complexity: '2/3',
      designer: 'Marcel Cwertetschka, Drew Penn',
      sourcePage: 'Page 101',
      unlockedBy: 'Event C-67',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 26.2.',
      conclusionSection: '26.2',
      specialRules: [
        'No more than half the characters (rounded up) may enter the scenario from the same room.'
      ],
      mapLayout: ['02-A', '07-D', '03-C', '04-B'],
      scenarioKey: {
        monsters: ['Black Imp', 'City Guard', 'Earth Demon', 'Harrower Infester'],
        overlays: [
          { name: 'Wooden Door', count: 3 },
          { name: 'Stun Trap', count: 3 },
          { name: 'Table', count: 1 },
          { name: 'Bush', count: 3 },
          { name: 'Bone Pile', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You approach Crossroads Station, the final rest stop on easterly journeys toward Gloomhaven. Your former compatriot-turned-innkeeper was headed here to drum up business, and hasn\'t been heard from since. The building\'s old, worn-out wooden façade, typically surrounded by wagons and travelers, is instead being guarded by earth elementals and Harrowers. You chuckle softly—your friend always had a knack for finding themselves in the thick of things...',
        'It\'s not clear how many enemies you might find in the building, so you decide a pincer-style sneak attack is the best course of action. Get rid of the guards outside before they can sound an alarm, then divide and conquer whoever\'s inside the building, attacking from both directions. You spring into action to rescue your friend, thinking fondly back to the old days when they fought alongside you.'
      ],
      initialLinks: [
        { section: '118.2', label: 'When either door ① is opened' }
      ]
    },

    '86': {
      number: 86,
      title: 'Magma Pit',
      mapCoord: 'M1',
      location: 'Watcher Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 102',
      unlockedBy: '27.1',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 129.2.',
      conclusionSection: '129.2',
      scenarioEffects: [
        'Each character gains Wound.'
      ],
      specialRules: [
        'Whenever a character ends their turn adjacent to a Hot Coals hazardous terrain tile, they suffer Damage X, where X is equal to half hazardous terrain damage (rounded up).'
      ],
      mapLayout: ['04-D', '10-C', '12-B'],
      scenarioKey: {
        monsters: ['Flame Demon', 'Inox Archer', 'Inox Guard', 'Vermling Scout'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Large Hot Coals', count: 3 },
          { name: 'Hot Coals', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"My sources uncovered the location of the would-be assassins you thwarted," Councilman Greymare told you just before he sent you off to Mount Ash, high up in the Watcher Mountains. "We still don\'t know who they are, or why they targeted a nobleman, but maybe you can get to the bottom of it. Or at least get some payback for, uh..." he gestured at your chest, still wrapped in a bandage from where the crossbow hit.',
        'After a day of trekking through the foothills, you begin your ascent. An active volcano is not typically one of your top choices of places to visit, and you pray with every step that this massive pot of boiling lava doesn\'t start pouring out its contents while you\'re at the mouth of the spigot.',
        'The rocky terrain makes for a tough climb, and the heat from the magma is getting to be unbearable, but you finally approach the peak. As you round the corner of a switchback, you\'re startled by the all-too-familiar THUNK of a crossbow bolt embedding itself in the boulder just beside you.',
        'Sounds like you\'re at the right place.'
      ],
      initialLinks: [
        { section: '126.3', label: 'When door ① is opened' }
      ]
    },

    '87': {
      number: 87,
      title: 'Sulfur Mine',
      mapCoord: 'L5',
      location: 'Watcher Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 103',
      unlockedBy: 'Event C-14',
      goals: 'The scenario is complete when all enemies in unlocked rooms are dead and C+1 goal treasure tiles have been looted. At the end of that round, read 2.2.',
      conclusionSection: '2.2',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      specialRules: [
        'For two and three characters, door ⑤ is locked and cannot be unlocked. For two characters, door ⑥ is locked and cannot be unlocked.'
      ],
      mapLayout: ['10-D', '02-E', '09-C', '02-G', '02-A', '09-A', '02-C'],
      scenarioKey: {
        monsters: ['Hound', 'Inox Priest', 'Vermling Scout'],
        overlays: [
          { name: 'Dark Fog', count: 6 },
          { name: 'Damage Trap', count: 2 },
          { name: 'Bookshelf', count: 2 },
          { name: 'Barrel', count: 2 },
          { name: 'Boulder', count: 6 },
          { name: 'Cabinet', count: 2 },
          { name: 'Treasure', count: 5 }
        ]
      },
      introduction: [
        'As you approach the mine, you start to realize why it\'s been abandoned for centuries. According to the map, you\'re still half an hour away but the stench of sulfur is already stifling. However, Pinter Droman, the Quatryl Tinkerer who sent you on this quest, insisted there might be some sort of ancient device in here that could revolutionize mining—plus, you already picked out your reward—so onward you go.',
        'As you get closer, the rotten smell only grows stronger until you can barely breathe. You\'re already wondering whether this trip is worth it even before you notice distinct signs of a Vermling nest and hear a deep howling coming from the mouth of the mine.',
        'With Vermlings present, you doubt any sort of intricate contraption has been left intact, but perhaps some information about the drill can be salvaged. You hold your breath and step into the tunnel.'
      ],
      initialLinks: [
        { section: '60.1', label: 'When door ① is opened' },
        { section: '133.3', label: 'When door ② is opened' },
        { section: '136.4', label: 'When door ③ is opened' },
        { section: '131.3', label: 'When door ④ is opened' },
        { section: '123.3', label: 'When door ⑤ is opened' },
        { section: '127.1', label: 'When door ⑥ is opened' }
      ]
    },

    '88': {
      number: 88,
      title: 'Arcane Library',
      mapCoord: 'K2',
      complexity: '1/3',
      designer: 'Rob Daviau, Drew Penn',
      sourcePage: 'Page 104',
      unlockedBy: 'Event C-09',
      goals: 'The scenario is complete when the Arcane Construct is dead. At the end of that round, read 119.6.',
      conclusionSection: '119.6',
      specialRules: [
        'Door ① is locked and will unlock when all revealed enemies are dead.'
      ],
      mapLayout: ['13-E', '01-E', '07-A', '01-C', '15-A', '12-A'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Forest Imp', 'Stone Construct'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Stone Door', count: 2 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Corridor', count: 2 },
          { name: 'Damage and Stun Trap', count: 6 },
          { name: 'Damage and Immobilize Trap', count: 6 },
          { name: 'Thorns', count: 2 },
          { name: 'Huge Water', count: 2 },
          { name: 'Large Water', count: 3 },
          { name: 'Log', count: 1 },
          { name: 'Water', count: 2 },
          { name: 'Tree', count: 3 },
          { name: 'Bookcase', count: 4 },
          { name: 'Boulder', count: 6 },
          { name: 'Bush', count: 3 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The East Road is full of caravans heading to and from the Capital, and your travels along the road were fast and easy. You\'d give anything to be back on that road now. You turned off the well-worn road at the point marked by the book Councilwoman Vale\'s daughter found, and it\'s taken you hours to make mere steps of progress.',
        'It takes days of bushwhacking, treacherous ascents, and dangerous traversals, but you finally arrive at the location of the tower to find...stony ruins. Whatever structure was once here is gone. There\'s nothing here but rubble. Well, rubble and forest creatures upset at your intrusion. You\'ll never be able to outrun them the way you came, so your only path is through.',
        'To your right, a gap in the rubble seems to lead to an underground tunnel into the depths of the old tower. The light goes just deep enough to see it\'s full of sludgy water and fallen debris. It looks unstable and dangerous.',
        'Alternatively, straight ahead of you, there is daylight peaking through some thick overgrowth. It\'ll take a few minutes, but you can probably hack through it. Maybe there\'s another way out through there.',
        'Time to decide which way to go.'
      ],
      initialLinks: [
        { section: '68.2', label: 'When door ① is opened' },
        { section: '42.3', label: 'The first time either door ② is opened' }
      ]
    },

    '89': {
      number: 89,
      title: 'Community Service',
      mapCoord: 'J2',
      location: 'Lingering Swamp',
      complexity: '2/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Page 105',
      unlockedBy: '120.2',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 131.4.',
      conclusionSection: '131.4',
      scenarioEffects: [
        'Each character gains Poison.'
      ],
      specialRules: [
        'Whenever a character or character summon that has Poison enters a water hex, they suffer trap damage. Character summons that have Poison treat water hexes as negative hexes.',
        'At the end of each round, place Damage 2 next to door ①. This represents damage to an objective through door ①. The objective has 17 hit points and if it is destroyed, the scenario is lost.'
      ],
      mapLayout: ['03-C', '07-A', '02-B', '15-B'],
      scenarioKey: {
        monsters: ['Black Imp', 'Giant Viper', 'Living Corpse', 'Rending Drake'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Huge Water', count: 2 },
          { name: 'Large Water', count: 4 },
          { name: 'Water', count: 6 },
          { name: 'Tree', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'Community service isn\'t the worst thing you\'ve been asked to do as a mercenary, but you\'re disappointed the arbiters refused to consider paying even discounted rates. But the law is the law, and justice is justice, so here you are, ready to run security for the annual Essence Festival. This event commemorates a great, vibrant tree with unique healing properties that rests in the heart of the Lingering Swamp.',
        'When you arrive at the site of the celebration, however, the scene is not at all what you expected. Amidst poisoned waters, the giant tree stands ablaze. A number of drakes and other dark creatures scurry around it.',
        '"The drakes!" an old Inox woman yells as she approaches you in a panic. "I\'ve... I\'ve seen this before. Up north." She catches her breath and adjusts a flower garland woven between her horns. "It\'s a mating ritual of some kind. They burn down trees as a show of strength... but they\'ve never come this far south before."',
        'She gestures to the large tree behind her. "That tree is sacred. Please, you must do something! If the tree dies, my village will have no way to sustain itself."',
        'Maybe community service will be more fun than you thought.'
      ],
      initialLinks: [
        { section: '125.1', label: 'When door ① is opened' }
      ]
    }
  });
})();
