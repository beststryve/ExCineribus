/**
 * Ex Cineribus — Modular Scenario Book Batch 05 (Pages 24–29: Scenarios 20–24)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (20.webp, 21.webp, 22.webp, 23.webp, 23-1.webp, 24.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters (including 23A/23B variants).
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '20': {
      number: 20,
      title: 'Gloomhaven Warehouse',
      mapCoord: 'R5',
      location: 'Gloomhaven',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 24',
      unlockedBy: '29.1',
      goals: 'The scenario is complete when both Inox Bodyguards are dead. At the end of that round, read 21.3.',
      conclusionSection: '21.3',
      mapLayout: ['07-D', '10-D', '10-A', '01-A'],
      scenarioKey: {
        monsters: ['Inox Bodyguard (Boss)', 'Crystal Rot', 'Living Bones', 'Living Corpse'],
        overlays: [
          { name: 'Wooden Door', count: 4 },
          { name: 'Trap', count: 3 },
          { name: 'Bookcase', count: 4 },
          { name: 'Cabinet', count: 2 },
          { name: 'Crate', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"The military is but one barrier to my rule," Ka\'athrash says. "Your soldiers depend on their insipid Council, but the Merchant\'s Guild has a vast network of support, military power, and endless resources from all across Casskia. They think themselves invincible...and I will not indulge an endless resistance."',
        'The Prime Demon rests in his throne room. Scores of demons flow in and out of the chamber—the army is nearly ready to attack. "I mean to rule Gloomhaven, not slaughter it. The network of merchants is vital to my plan for the city—so you, my champions, must force them to kneel."',
        'Nilba speaks from the Prime Demon\'s side. "The merchant Jekserah is the public symbol of the Guild\'s power—and the Inox bodyguards she commands are the symbol of her strength. Kill the bodyguards, and the city\'s fear of Jekserah—and the Merchant\'s Guild—will weaken. With that fear goes their power, and with that power, their resistance."',
        '"The time of my invasion draws near, champions," the Prime Demon roars. "Succeed in this, and your reward shall be great indeed."',
        'Nilba brings you back to Gloomhaven and guides you through the rainy night to an unassuming warehouse, where Jekserah is meant to receive a shipment of goods.'
      ],
      initialLinks: [
        { section: '12.2', label: 'When door 1 is opened' }
      ]
    },

    '21': {
      number: 21,
      title: 'The Ghost Fortress',
      mapCoord: 'Q4',
      location: 'Gloomhaven',
      complexity: '1/3',
      designer: 'Mathew G. Somers',
      sourcePage: 'Page 25',
      unlockedBy: '49.1',
      goals: 'The scenario is complete when each character has looted one goal treasure tile and escaped. At the end of that round, read 33.3.',
      conclusionSection: '33.3',
      specialRules: [
        'Each character gains disadvantage on all their attacks and cannot use any items until they loot a goal treasure tile. Each character may only loot one goal treasure tile.',
        'If any character becomes exhausted, the scenario is lost.'
      ],
      mapLayout: ['13-A', '11-A', '09-B', '04-B', '01-C', '02-A'],
      scenarioKey: {
        monsters: ['Ancient Artillery', 'City Archer', 'City Guard', 'Hound'],
        overlays: [
          { name: 'Stone Door', count: 3 },
          { name: 'Wooden Door', count: 1 },
          { name: 'Corridor', count: 1 },
          { name: 'Immobilize and Damage Trap', count: 5 },
          { name: 'Boulder', count: 6 },
          { name: 'Bush', count: 3 },
          { name: 'Treasure', count: 4 }
        ]
      },
      introduction: [
        '"The military is plotting a coup to overthrow the Gloomhaven Council," Merchant\'s Guild leader Demitri Cass had said.',
        '"The Vigil are preparing their support from an estate in the Traveler\'s District," Merchant\'s Guild leader Demitri Cass had said.',
        '"It should be easy to infiltrate their keep and find proof," Merchant\'s Guild leader Demitri Cass had said.',
        'But it isn\'t Merchant\'s Guild leader Demitri Cass\'s face pressed to a cold dungeon floor—it\'s yours. You had snuck into the headquarters of the Vigil, a group of extremely militant humans entrenched in Gloomhaven\'s military force. You found the damning correspondence you needed in an officer\'s desk, but a group of patrolling guards got the jump on you and had you hauled into the Ghost Fortress—the imposing prison in the middle of the city.',
        'Your jailors took everything you had on you, but you managed to stash the letters in a secret pocket in one of your bags—if you can just get out of here and find your equipment, you\'ll have completed your mission, and, as a bonus, will no longer be imprisoned.',
        'Fortunately, despite the Ghost Fortress\'s fearsome reputation, First Shield Harmon has committed the military\'s best soldiers elsewhere, assigning patrol of your cell block to less-savvy guards. It\'s a simple matter to lure a hapless soldier close enough to the bars to incapacitate her and grab the keys. Soon you\'re pulling open the door to your cell, ready to recover your gear and take out anyone who stands in your way.'
      ],
      initialLinks: [
        { section: '20.3', label: 'When door 1 is opened' }
      ]
    },

    '22': {
      number: 22,
      title: 'Doomcannon Demolition',
      mapCoord: 'N7',
      location: 'Watcher Mountains',
      complexity: '2/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 26',
      unlockedBy: '49.1',
      goals: 'The scenario is complete when the Doomcannon is dead. At the end of that round, read 35.2.',
      conclusionSection: '35.2',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      specialRules: [
        'The elite Living Corpse is the Living Bomb. It is an ally to you and an enemy to all monsters. It will not use its ability card deck but will instead perform Move 3 at initiative 66 each round, controlled by you.'
      ],
      mapLayout: ['07-A', '13-E', '13-B'],
      scenarioKey: {
        monsters: ['Ancient Artillery', 'Flame Demon', 'Frost Demon', 'Living Corpse', 'Sun Demon'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 2 },
          { name: 'Thorns', count: 4 },
          { name: 'Stump', count: 3 }
        ]
      },
      introduction: [
        '"Well, this is new," Merchant\'s Guild leader Demitri Cass muses, reading over a brief report. "It seems those troublesome demons have a new weapon."',
        'You didn\'t know that demons built weapons.',
        '"Nor did I, my heavily armed friends," the merchant\'s smile doesn\'t break, "But here we are."',
        '"It sounds like some sort of focus for power, or demonic cannon, or elemental...something." Cass waves his hand. "I can\'t be bothered with details. I\'m off to a Council meeting to demand that the military solve the demon problem.',
        '"In the meantime, go solve the demon problem. I want results before the next Council meeting—do not let those idiot guards get there first!" He swirls a cloak over his shoulders and prepares to depart, but then quickly adds, "ah yes, I almost forgot: you\'ll have an invaluable ally to aid you on this mission." You\'re pretty sure you saw a smirk.',
        'You find the place in the foothills of the Watcher Mountains along with a disconcertingly docile living corpse that appears to be stuffed full of explosives. The glint of a metal contraption shines from just beyond the trees ahead as you creep forward, the air around you crackling with elemental energy. Before you can draw near enough to get a clear view of the weapon, though, a primal shriek cuts through the forest, and a wave of demons surges toward you from the brush.'
      ],
      initialLinks: [
        { section: '37.2', label: 'When door 1 is opened' }
      ]
    },

    '23': {
      number: 23,
      title: 'Gloomhaven Square A',
      mapCoord: 'Q4',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Pages 27–28',
      unlockedBy: '39.3 or 12.4',
      xhavenVariantKeys: ['23A', '23B'],
      goals: 'Sided with Demons: Jekserah is dead → read 57.3. Sided with Military: Jekserah is dead → read 45.3.',
      specialRules: [
        'If you sided with the Demons, read Scenario Goals 1, Introduction 1, Special Rules 1, and Section Links 1 (Page 27). If you sided with the Military, read Scenario Goals 2, Introduction 2, Special Rules 2, and Section Links 2 (Page 28).'
      ],
      mapLayout: ['04-A', '13-A', '13-D', '05-A'],
      scenarioKey: {
        monsters: ['Jekserah (Boss)', 'City Archer (Military)', 'City Guard (Military)', 'Earth Demon (Demons)', 'Night Demon (Demons)', 'Cultist', 'Living Bones', 'Living Corpse'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 1 },
          { name: 'Stun Trap', count: 2 },
          { name: 'Rubble', count: 6 },
          { name: 'Crate', count: 2 },
          { name: 'Fountain', count: 1 }
        ]
      },
      variants: [
        {
          id: 'demons',
          label: 'Path 1 — Sided with the Demons (Page 27)',
          goals: 'The scenario is complete when Jekserah is dead. At the end of that round, read 57.3.',
          introduction: [
            'The demon army swarms around the Void, flowing around each other like the elemental currents of their home plane. A few curious demons leap into the placid field of sand and are quickly turned to dust. "This will be my seat of power," the Prime Demon says. "The symbol of my rule over both Gloomhaven and the dangers that threaten it from beyond."',
            'You wonder which dangers he\'s talking about, but Nilba enters and interrupts your thoughts. "An undead army masses in the town square," the Savvas says. "The Merchant\'s Guild is preparing a counterattack."',
            'The Prime Demon looks to the south and growls. "My reign must be absolute, champions. I have conquered Gloomhaven, but I will not rule until we have quashed resistance wherever it festers. Show these arrogant merchants what becomes of those who challenge me."',
            'You lead a group of demons to the town square, where a horde of undead stands at the command of a familiar figure wearing golden armor under her blood-red cloak. Jekserah\'s wicked smile spreads as you approach. "Ah, my favorite mercenaries!" the necromancer cries from across the town square. She spreads her arms and gestures proudly to the animated corpses swarming the area. "What do you think of my little army? I made them myself!',
            '"I\'m sorry to tell you that our partnership is at an end." Jekserah pouts. "You see, I\'ve found warriors who will fight for much, much less coin."',
            'The merchant shrugs, her breastplate gleaming. "But, that\'s business, I suppose!"',
            'She sees the demons standing at your side and backs toward a nearby alley, signaling her minions to attack. Her undead army obeys, a wall of flesh stumbling toward you as the necromancer-merchant retreats to safety.'
          ],
          specialRules: [
            'At the start of the scenario, spawn the following monsters at the listed locations based on character count — Two Characters: ⓐ One normal Earth Demon, ⓑ One normal Night Demon | Three Characters: ⓐ One elite Earth Demon, ⓑ One normal Night Demon | Four Characters: ⓐ One elite Earth Demon, ⓑ One elite Night Demon.',
            'All Earth Demons and Night Demons are allies to you and your allies and enemies to all other monsters.',
            'Door ① is locked and will unlock when all revealed enemies are dead.'
          ],
          initialLinks: [
            { section: '3.3', label: 'When door 1 is opened (Demons Path)' }
          ]
        },
        {
          id: 'military',
          label: 'Path 2 — Sided with the Military (Page 28)',
          goals: 'The scenario is complete when Jekserah is dead. At the end of that round, read 45.3.',
          introduction: [
            '"Commander Harmon! Commander Harmon!" A runner sprints into the training yard of the West Barracks, a spatter of blood on her uniform.',
            'Harmon gives the command to mobilize and then turns to the young soldier. "Calm down," they say as bells toll through the barracks—the call to war. "Who\'s attacking, and where are they?"',
            '"The Merchant\'s Guild," the young courier gasps, "in the town square."',
            'Harmon dismisses the messenger and swears as you gather a squad of soldiers. "We were watching the port, the walls...How in Oak\'s Sap did they get in?!"',
            'You don\'t understand it either, but as you arrive in the town square, you have your answer: The Guild\'s army didn\'t have to get in—they were already here.',
            'A chorus of animated corpses moan in the courtyard, shuffling about under the command of a familiar figure wearing shining gold armor and a blood-red cloak.',
            'Jekserah\'s wicked grin spreads as you approach. "Ah, my favorite mercenaries," she cries from across the square. She spreads her arms and gestures to the undead monstrosities swarming the area. "What do you think of my little army? I made them myself...And I\'m quite proud, I must say!"',
            'Thankfully, you also see Jekserah\'s loyal Inox bodyguards lying slain on the ground nearby, surrounded by the corpses of a half-dozen soldiers who were brave enough to face down the mountainous warriors.',
            '"I\'m sorry to say that our partnership is at an end, my friends." Jekserah pouts. "You see, I\'ve found warriors who will fight for much, much less coin. I\'ll miss you terribly," she says with a shrug. "But, that\'s business, I suppose."',
            'She glances at the troops behind you and backs down a nearby alley. "Well, mercenaries, I would stay for the slaughter, but, really, that\'s what I made my army for."',
            'Jekserah waves a glowing hand and cries out in a forgotten tongue. The undead army obeys her command, choking the square in a wall of flesh as the necromancer-merchant retreats to safety.'
          ],
          specialRules: [
            'At the start of the scenario, spawn the following monsters at the listed locations based on character count — Two Characters: ⓐ One normal City Guard, ⓑ One normal City Archer | Three Characters: ⓐ One elite City Guard, ⓑ One normal City Archer | Four Characters: ⓐ One elite City Guard, ⓑ One elite City Archer.',
            'All City Archers and City Guards are allies to you and your allies and enemies to all other monsters.',
            'Door ① is locked and will unlock when all revealed enemies are dead.'
          ],
          initialLinks: [
            { section: '29.3', label: 'When door 1 is opened (Military Path)' }
          ]
        }
      ],
      initialLinks: [
        { section: '3.3', label: 'Door 1 (Demons Path)' },
        { section: '29.3', label: 'Door 1 (Military Path)' }
      ]
    },

    '24': {
      number: 24,
      title: 'Gloomhaven Square B',
      mapCoord: 'Q4',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 29',
      unlockedBy: '41.3',
      goals: 'The scenario is complete when First Shield Harmon is defeated. At the end of that round, read 54.1.',
      conclusionSection: '54.1',
      specialRules: [
        'All Living Corpses and Living Bones are allies to you and your allies and enemies to all other monsters.',
        'Door ① is locked and will unlock when all revealed enemies are dead.'
      ],
      mapLayout: ['04-A', '13-A', '13-D', '05-A'],
      scenarioKey: {
        monsters: ['First Shield Harmon (Boss)', 'City Archer', 'City Guard', 'Living Bones', 'Living Corpse'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Large Corridor', count: 4 },
          { name: 'Corridor', count: 1 },
          { name: 'Trap', count: 2 },
          { name: 'Rubble', count: 6 },
          { name: 'Crate', count: 2 },
          { name: 'Fountain', count: 1 }
        ]
      },
      introduction: [
        'The day has arrived. It\'s time for the Merchant\'s Guild to take Gloomhaven.',
        'You approach Gloomhaven\'s town square from the south, an army of animated skeletons and corpses in tow. The military is prepared, though—soldiers stand alert in the alleys, and you can see more behind them, ready to reinforce.',
        'Jekserah\'s wicked smile only broadens. "Ah, our first test," the necromancer exclaims. She spreads her arms and gestures proudly to the animated corpses. "What do you think of my army, guardlings?" she shouts. "I made them myself! And I\'m quite pleased, I must say."',
        'The soldiers look rattled, but keep their feet planted. "Have you heard about the Merchant\'s Revolution, my little soldiers?" Jekserah asks sweetly as her minions fill the alley. "I suppose not—I\'m certain they don\'t cover it in your academy.',
        '"Well, lucky for you, today you\'ll be part of its glorious conclusion!" Jekserah congratulates the guards. "If you put your swords down and flee right now, you might be able to get away before—" Her gloating is interrupted by the clash of battle from the town square. "Oops, too late," she pouts. "It sounds like you\'re surrounded!"',
        'She leaves your side and walks back the way you came. "Well, dear mercenaries, I would stay for the slaughter, but honestly, that\'s what I pay you for."',
        'Jekserah\'s hand glows as she waves a command, and the undead army advances alongside you toward the town square and victory.'
      ],
      initialLinks: [
        { section: '19.1', label: 'When door 1 is opened' }
      ]
    }
  });
})();
