/**
 * Ex Cineribus — Modular Scenario Book Batch 21 (Pages 112–120: Scenarios 95–100)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (95.webp, 96.webp, 97.webp, 98.webp, 98-1.webp,
 * 99.webp, 99-1.webp, 100.webp, 100-1.webp) and cross-checked against
 * XHAVEN_GH2 combat rosters and room section triggers.
 *
 * Completes the full Gloomhaven 2nd Edition Scenario Book (Intro + Scenarios 1–100).
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '95': {
      number: 95,
      title: 'Cargo Ship',
      mapCoord: 'H15',
      location: 'Misty Sea',
      complexity: '2/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Page 112',
      unlockedBy: 'Event C-38',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 123.2.',
      conclusionSection: '123.2',
      specialRules: [
        'Remove water tiles ⓔ for three characters. At the start of each even round for two characters or each round for three and four characters, place one 1-hex water tile on the 02-A tile adjacent to any existing water tile. These tiles may be placed in occupied hexes and monsters may be spawned in hexes containing water tiles. If a water tile cannot be placed because each hex in 02-A already contains a water tile, the scenario is lost.',
        'Characters may pick up a 1-hex water tile through end-of-turn looting or by forgoing a top action for the round (discarding the card instead) while occupying a hex containing a 1-hex water tile. When they do, remove that tile from the map and place a face-down numbered token on the character\'s mat. A character with a numbered token may not pick up another water tile but may get rid of the token by ending their turn in one of the ⓓ hexes. The 2-hex and 3-hex water tiles may not be destroyed or relocated.',
        'Doors ① and ② are locked.'
      ],
      mapLayout: ['02-A', '07-D', '10-A', '10-D'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'Bandit Scout', 'Deep Terror', 'Lurker Soldier'],
        overlays: [
          { name: 'Wooden Door', count: 3 },
          { name: 'Huge Water', count: 2 },
          { name: 'Large Water', count: 1 },
          { name: 'Water', count: 6 },
          { name: 'Table', count: 2 },
          { name: 'Barrel', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'This is the last time you offer to pay off someone\'s debt. You don\'t typically intentionally put yourself in the way of pirates, but that goon of a loan shark, Bonecruncher, trapped you into this gig and you\'ve been stewing ever since you set foot aboard the Misty Mote.',
        'Bonecruncher has recently expanded his criminal enterprise into smuggling, but still apparently has a lot to learn. After his fourth cargo ship this month was raided by pirates, Bonecruncher decided he needed to beef up security. And now you\'re here, waiting in the hold for something to happen. You push aside a crate marked "SNOWTHISTLE - JHINDA" and settle in for a nap.',
        'You don\'t have long to wait—just as you start to drift off to sleep, a cannon blast tears a hole in the side of the hull and knocks you across the room. Before you know it, pirates are swarming the deck and the ship is taking on massive amounts of water. As the ocean fills the hold, creatures from the deep are swept in, too.',
        'Time to pay back your debt.'
      ],
      initialLinks: [
        { section: '11.4', label: 'At the start of round 4' },
        { section: '107.5', label: 'At the start of round 8' }
      ]
    },

    '96': {
      number: 96,
      title: 'Back Alley Brawl',
      mapCoord: 'R1',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 113',
      unlockedBy: '123.2',
      goals: 'The scenario is complete when all enemies in it except the City Archer and City Guard are dead. At the end of that round, read 56.3.',
      conclusionSection: '56.3',
      mapLayout: ['06-A', '09-B'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'City Archer', 'City Guard', 'Earth Demon', 'Flame Demon', 'Inox Guard', 'Savvas Lavaflow'],
        overlays: [
          { name: 'Stone Door', count: 1 },
          { name: 'Damage Trap', count: 2 },
          { name: 'Barrel', count: 1 },
          { name: 'Crate', count: 2 }
        ]
      },
      introduction: [
        'You\'re leaving The Sleeping Lion after a rowdy night of drinking and swapping stories with an Inox wearing a particularly fine hat and Quatryl with a penchant for explosives. As you walk into the alley and start to head home, you hear a voice behind you speak with an arrogant confidence. "It\'s time to repay your debt. Bonecruncher has some work for you."',
        'Your fist clenches in rage. Just hearing the name of the loan shark who scammed you is enough to ruin your night. You turn to find several of Bonecruncher\'s enforcers eyeing you with confident curiosity. Last time you did a job for him, you ended up in more debt than when you started, so you aren\'t particularly inclined to believe you\'ll come out debt-free even if you accept. By the look on the faces of the enforcers though, they aren\'t going to take "no" as an answer.',
        'You smile. Perhaps they\'d be open to considering an...alternative payment plan.'
      ],
      initialLinks: [
        { section: '111.4', label: 'When door ① is opened' }
      ]
    },

    '97': {
      number: 97,
      title: 'Vermling Camp',
      mapCoord: 'E12',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 114',
      unlockedBy: 'Event R-08',
      goals: 'The scenario is complete when all enemies in it are dead and the goal treasure tile has been looted. At the end of that round, read 114.3.',
      conclusionSection: '114.3',
      mapLayout: ['04-B', '03-C', '15-B', '09-D'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Hound', 'Vermling Priest', 'Vermling Scout'],
        overlays: [
          { name: 'Light Fog', count: 4 },
          { name: 'Damage Trap', count: 6 },
          { name: 'Log', count: 3 },
          { name: 'Bush', count: 2 },
          { name: 'Nest', count: 4 },
          { name: 'Stump', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The Vermling marauders who ambushed you don\'t put much effort into hiding their meager hovels. As you approach the area you marked on your map and scout around, it isn\'t hard to find them. In fact, you smell the stench of rotting meat and wet fur long before you lay your eyes on the crude structures and piles of brush that make up the camp.',
        'Scattered around are bones—so many bones. You spot what used to be a Valrath tail in a pile with the crystalline rib cage of an Orchid. Some of the remains still have chunks of meat and sinew dangling off them, but most are gnawed clean. You hear the pained roar of an Inox in the distance.',
        'You barely survived your last encounter with these Vermlings after they ambushed you with poison darts on the side of the road. This time, though, you\'ll be the one getting the drop on them.'
      ],
      initialLinks: [
        { section: '129.3', label: 'When door ① is opened' },
        { section: '103.5', label: 'The first time either door ② is opened' },
        { section: '113.1', label: 'The first time either door ③ is opened' }
      ]
    },

    '98': {
      number: 98,
      title: 'Metamorphic Fault',
      mapCoord: 'A1',
      location: 'Copperneck Mountains',
      complexity: '2/3',
      designer: 'Travis Chance',
      sourcePage: 'Pages 115–116',
      unlockedBy: '6.3',
      goals: 'The scenario is complete when the Disjointed Twin is dead. At the end of that round, read 94.2.',
      conclusionSection: '94.2',
      specialRules: [
        'Whenever a character ends their turn occupying a water tile, they suffer Damage L+1.',
        'Shuffle numbered tokens ①–⑥ and place them face-down in hexes ⓐ. These tokens can be looted normally. Door ⑦ is locked and can be opened when all tokens ①–④ have been looted.',
        'Until all tokens ①–④ have been looted, at the start of each listed round, spawn the following monsters at the listed location based on character count:',
        'Rounds 2, 5, 8, 11, etc.: Two Characters — ⓑ: One normal Flame Demon. Three Characters — ⓑ: One normal Flame Demon. Four Characters — ⓑ: One elite Flame Demon.',
        'Rounds 3, 6, 9, 12, etc.: Two Characters — ⓑ: One normal Earth Demon. Three Characters — ⓑ: One elite Earth Demon. Four Characters — ⓑ: One elite Earth Demon.'
      ],
      mapLayout: ['04-A', '07-B', '05-A', '12-D'],
      scenarioKey: {
        monsters: ['Deep Terror', 'Earth Demon', 'Flame Demon', 'Savvas Lavaflow'],
        overlays: [
          { name: 'Stone Door', count: 1 },
          { name: 'Corridor', count: 2 },
          { name: 'Damage Trap', count: 4 },
          { name: 'Huge Water', count: 2 },
          { name: 'Large Water', count: 6 },
          { name: 'Water', count: 1 },
          { name: 'Stone Pillar', count: 3 }
        ]
      },
      introduction: [
        'The Savvas you found meditating underwater described where its sibling lives. You\'ve followed the crude map, and you find yourself deeper in the wilderness than you\'ve ever been before. Any further and you\'ll end in the Imperial Mountains—or Frosthaven, Oak forbid.',
        'But, finally, after an extremely long and arduous trek, you approach the pit where the Savvas\' twin lives. You normally avoid underground caves full of lava, but the life of a mercenary doesn\'t always give you a choice—you promised the Savvas you\'d kill its brother to make its life force whole. So with a sigh, you steel yourself to the heat and smell, tie off your rope, and begin your descent.',
        'As you lower yourself into the darkness, you hear an odd din of unearthly voices. Your feet reach the ground, and as your eyes adjust, you find yourself in a long, empty room. There are stone doorways to your left and right, and in front of you is a thick metal gate. Its iron bars are woven into intricate patterns, with symbols that seem to represent earth, fire, ice, and wind—the primary four elements Savvas attempt to master. Each symbol has a keyhole in the center—these must be the locks for the gate!',
        'You\'re so distracted by the gate that it takes you a moment to notice the twisted-looking Savvas standing beyond it. "I smell my twin on you. I presume you\'re here to kill me, then." It laughs, then raises its arms. The ground starts to rumble around you. The murmuring of otherworldly voices gets louder. "Well, go ahead, if you think you can."'
      ],
      initialLinks: [
        { section: '116.5', label: 'When door ⑦ is opened' }
      ]
    },

    '99': {
      number: 99,
      title: 'Sintering Forge',
      mapCoord: 'M19',
      location: 'Misty Sea',
      complexity: '3/3',
      designer: 'Alexander JL Theoharis, Dennis Vögele',
      sourcePage: 'Pages 117–118',
      unlockedBy: 'Event C-10',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 129.4.',
      conclusionSection: '129.4',
      specialRules: [
        'At initiative 99 on rounds 1–14, the players collectively designate one featureless hex, then create one 1-hex obstacle in the designated hex (following normal obstacle placement rules). Any figure occupying that hex suffers trap damage and is relocated to the closest empty hex. If Light is strong, all figures in hexes adjacent to the designated hex suffer hazardous terrain damage (not including any figure that was relocated).',
        'Black Imps and Harrower Infesters add +1 Move to all their move abilities.',
        'At the start of each listed round, spawn the following monsters at the listed locations based on character count:',
        'Round 3: Two Characters — ⓐ: Two elite Black Imps and one normal Harrower Infester. Three Characters — ⓐ: One normal and one elite Black Imp and one elite Harrower Infester. Four Characters — ⓐ: Two elite Black Imps and one elite Harrower Infester.',
        'Round 6: Two Characters — ⓑ: One normal and one elite Black Imp and one normal Chaos Demon. Three Characters — ⓑ: Two normal Black Imps and one elite Chaos Demon. Four Characters — ⓑ: Two elite Black Imps and one elite Chaos Demon.',
        'Round 9: Two Characters — ⓒ: Two elite Black Imps and one normal Harrower Infester. Three Characters — ⓒ: Two normal Black Imps and one elite Harrower Infester. Four Characters — ⓒ: One normal and one elite Black Imp and one elite Harrower Infester.',
        'Round 12: Two Characters — ⓓ: One normal Harrower Infester and one normal Chaos Demon. Three Characters — ⓓ: One elite Harrower Infester and one normal Chaos Demon. Four Characters — ⓓ: One elite Harrower Infester and one elite Chaos Demon.'
      ],
      mapLayout: ['16-A', '13-C', '07-C', '10-C'],
      scenarioKey: {
        monsters: ['Ancient Artillery', 'Black Imp', 'Chaos Demon', 'Harrower Infester'],
        overlays: [
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 6 },
          { name: 'Rubble', count: 6 },
          { name: 'Huge Boulder', count: 3 },
          { name: 'Large Boulder', count: 3 },
          { name: 'Boulder', count: 6 },
          { name: 'Stalagmites', count: 1 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        '"Don\'t worry, I made all the arrangements. Because I\'m a great friend to everybody here, and that\'s what friends do!" Xain, your Orchid acquaintance-at-best from the Sleeping Lion, has organized a ship and motley crew to a point in the middle of the Misty Sea. You\'re heading to an ancient forge at the request of a sun demon that Xain refers to as "Sunny."',
        'There\'s no need for the lookout to announce you\'ve arrived—you\'ve been staring wide-eyed for an hour at the marvel you\'re approaching. It\'s an artificial island made of stone and metal protruding from the waves. Four massive pillars reach up into the sky, holding up a conical device of glass and metal taller than any building in Gloomhaven. The wide end of the device is pointed at the sun, and the narrow end is periodically emitting a beam of scorching yellow light onto the rig\'s surface. The ocean water around the rig boils from the heat generated by the platform.',
        'You and Sunny board the floating forge and spend a few minutes securing the landing zone. Now ready to move out, you discover Sunny has disappeared. Sigh—looks like you\'re doing this alone. While advancing through the maze of machinery and looking for signs of trouble, your boot slides a bit with a gooey squish. Lifting your foot and scraping the guts of a beetle off your boot, you idly ponder how odd it is to find a bug like that in the middle of the ocean. Unless... your heart sinks as a furious scuttling and chittering rises up over the din of the machinery. Bugs swarm out of the grates under you and form into a Harrower Infester.',
        'It advances threateningly until both you and the Harrower are distracted by a loud whirring noise. Everyone looks up to see the solar magnifier moving and rotating.',
        'After a moment, it stops...the narrow end pointed straight at you. At the top, Sunny is sitting in some sort of control chair. The sun demon gestures to you, then pulls a lever. You dive for cover as a blinding light engulfs the platform, the heat searing the edges of your clothes. But, just as quickly as it started, the light shuts off.',
        'Once your eyes recover, you see a smoldering pile of metal slag where the Harrower once stood. You look back up at Sunny, who looks in your direction. You aren\'t sure if demons can smile, but it sure looks like Sunny is beaming.'
      ],
      initialLinks: []
    },

    '100': {
      number: 100,
      title: 'Silence Falls',
      mapCoord: 'R2',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Alexander JL Theoharis, Drew Penn',
      sourcePage: 'Pages 119–120',
      unlockedBy: 'Event C-59',
      goals: 'The scenario is complete when all four Stone Pillars have been destroyed. At the end of that round, read 135.1.',
      conclusionSection: '135.1',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      specialRules: [
        'Whenever a Chaos Demon dies, place one goal treasure tile, which may be looted normally, in the hex it occupied (in addition to its money token). While a character with a goal treasure tile is adjacent to a Stone Pillar, they may lose that treasure tile to destroy the Stone Pillar. Stone Pillars may not be relocated or destroyed by any other means.',
        'Whenever a Stone Pillar is destroyed, infuse all elements and spawn the following monsters at the listed locations based on character count:',
        'Two Characters — ⓐ: One normal Chaos Demon; ⓑ: One elite Crystal Rot; ⓒ: One normal Living Bones and one normal Living Corpse.',
        'Three Characters — ⓐ: One elite Chaos Demon; ⓑ: One normal Crystal Rot, one normal Living Bones, and one normal Living Corpse; ⓒ: One normal Living Bones and one elite Living Corpse.',
        'Four Characters — ⓐ: One elite Chaos Demon; ⓑ and ⓒ: One elite Crystal Rot, one normal Living Bones, and one normal Living Corpse.'
      ],
      mapLayout: ['11-A', '07-B', '11-C'],
      scenarioKey: {
        monsters: ['Chaos Demon', 'Crystal Rot', 'Living Bones', 'Living Corpse'],
        overlays: [
          { name: 'Large Corridor', count: 4 },
          { name: 'Damage Trap', count: 2 },
          { name: 'Rubble', count: 3 },
          { name: 'Barrel', count: 2 },
          { name: 'Crate', count: 2 },
          { name: 'Stone Pillar', count: 4 },
          { name: 'Treasure', count: 3 }
        ]
      },
      introduction: [
        'The night before the operation, your body buzzes with so much nervous energy you can\'t sleep. You\'ve been on countless missions before, but never anything like this. You\'ve been suited up for an hour by the time Loop, the leader of the resistance cell, knocks softly on your door. You nod wordlessly at the Valrath, and you head to the Silent Bridge.',
        'A drunk man stumbles across to the Ward of Scales, unaware he\'ll be the last person to ever make the transit across. While you set a few traps to prevent anyone from interfering with your work, Loop drags a satchel of chalk across the wet cobblestones, building an elaborate symbol at the center of the bridge. His movements are uncertain, but his confidence builds as he goes—the ritual was deemed too dangerous to practice beforehand. The energy in the air crackles as he adds line after line.',
        '"We, the silent, have a voice... and that voice demands chaos!" With a flick of Loop\'s wrist, the chalk lines vibrate in a discordant hum. They inflate with a surge of power, and out steps the form of a chaos demon. It looks overcharged and on the verge of bursting. Loop looks to you and cries out, "Quickly! Harvest its energy, then destroy the weak points of the bridge!"',
        'But the sigil continues to pulse and glow, faster and faster. Tendrils of swirling darkness creep out, stretching along the ground. Loop looks concerned. "This... no...this isn\'t supposed to—"',
        'A tendril lashes out. Loop raises his hand to shield his face, but, with a bright flash, the tendril strikes him, knocking him out cold. As if that wasn\'t enough, you notice that, wherever the darkness touches the ground, undead hands begin pushing through the dirt, grasping at the soil and digging themselves out.',
        'Tonight is not going according to plan, but it\'s not too late to get the job done.'
      ],
      initialLinks: []
    }
  });
})();
