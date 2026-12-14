/**
 * Ex Cineribus — Modular Scenario Book Batch 09 (Pages 43–47: Scenarios 35–39)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (35.webp, 36.webp, 37.webp, 38.webp, 39.webp) and
 * cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '35': {
      number: 35,
      title: 'Realm of the Voice',
      mapCoord: 'B6',
      complexity: '2/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Page 43',
      unlockedBy: '65.3',
      goals: 'The scenario is complete when all vocal chords have been destroyed. At the end of that round, read 40.6.',
      conclusionSection: '40.6',
      scenarioEffects: [
        'Each character gains Muddle and Curse.'
      ],
      specialRules: [
        'Vocal Chord ⓐ has L×C+4 hit points, is an enemy to you and an ally to all monsters. While it is alive, all characters suffer 1 damage at the start of their turns and all monsters perform Heal 1 (self) at the start of their turns.'
      ],
      mapLayout: ['16-A', '07-C', '11-D', '12-C'],
      scenarioKey: {
        monsters: ['Deep Terror', 'Living Spirit', 'Night Demon', 'Wind Demon'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Corridor', count: 1 },
          { name: 'Altar', count: 2 },
          { name: 'Rock Column (Objective)', count: 4 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'You stand before the entrance of the mountain cave, scepter in hand. The Voice calls out once again, echoing insistently through your minds. "Your intentions are noble. You fear me and wish to keep me imprisoned. I understand, but what you are doing will lead only to disaster.',
        '"That scepter was created to imprison one of my greatest foes—a being of unfathomable death and hatred. Now that same foe has corrupted the scepter...and if you bring it to my chamber, you risk the annihilation of your entire world."',
        'You block the Voice\'s lies from your mind—it would say anything to gain its freedom. You make your way to the Echo Chamber, and before the Voice can speak another word you lift the scepter and channel its power. Streaks of white light emit from the scepter\'s tip, bouncing chaotically through the crystalline cavern before overwhelming you in a blinding aura.',
        'The Voice screams, but there is no coherence in the sound—only pain.',
        'When you blink away your blindness, you realize that the Echo Chamber has disappeared—some dark and hostile realm has taken you prisoner.',
        'Ravenous words slice the darkness. "Finally, its power is mine...another lock broken, devoured..." It doesn\'t sound like the melodious Voice you\'ve been hearing in your heads—this one hisses with pure malice and hunger. The corrupted columns around the room vibrate in time with the terrible words.',
        '"Welcome, liberators," you feel the presence focus on you, "You\'ll be the first to feel the power of the Voice combined with my own!"'
      ],
      initialLinks: [
        { section: '134.1', label: 'When door 1 is opened' }
      ]
    },

    '36': {
      number: 36,
      title: 'Abandoned Sewers',
      mapCoord: 'R2',
      location: 'Gloomhaven',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 44',
      unlockedBy: '10.1, 50.2, or 57.3',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 106.2.',
      conclusionSection: '106.2',
      scenarioEffects: [
        'Each character adds one -1 card to their attack modifier deck.'
      ],
      mapLayout: ['01-D', '01-F', '09-B', '06-A', '15-A'],
      scenarioKey: {
        monsters: ['Giant Viper', 'Ooze', 'Vermling Scout'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Huge Water', count: 2 },
          { name: 'Large Water', count: 6 },
          { name: 'Water', count: 4 },
          { name: 'Nest', count: 2 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'First Shield Harmon looks as though they haven\'t slept in days. The recent battles in Gloomhaven have taken their toll, and though the officer has retained their position among the shifting political sands, it\'s clear they\'ve lost something dear.',
        '"The city is poisoned," they say as you enter. You wonder if it\'s a metaphor, but Harmon clarifies. "Our water supply—people are getting sick. Dying."',
        'Argeise speaks from the corner. "The ancient city that was here before Gloomhaven had marvelous technological pumps to supply its water," she says, "And when the new city was built over the old one, we just hooked our new pipes right up to the old ones."',
        '"And now those pumps are drawing poison," Harmon finishes. "Go and find out why—follow the sewers. Silent Bridge area." Their head bobs heavily. Argeise ushers you out and shuts the door behind her.',
        '"Go on," she says. "The last thing we need after that war is another panic. I\'ll stay here and make sure Harmon gets some sleep."',
        'The First Shield\'s instructions were vague, but you eventually find a rusted-out grate leading into the sewers. You step inside and light some enchanted blue lanterns—best not to risk torch flame here. You trudge for a while up a slight incline, doing your best to avoid the stream of brackish liquid flowing in the opposite direction. After a few minutes, the path opens into a series of branching passageways.',
        'You\'re trying to decide which way to go when a nasty hissing sound echoes off the stonework, interrupting your deliberation. You drop your lanterns and prepare to fight as dark shapes slither toward you through the filth.'
      ],
      initialLinks: [
        { section: '91.1', label: 'When door 1 is opened' }
      ]
    },

    '37': {
      number: 37,
      title: 'Deep Ruins',
      mapCoord: 'R3',
      location: 'Gloomhaven',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 45',
      unlockedBy: '106.2',
      goals: 'The scenario is complete when all Ancient Artillery are dead and all characters are simultaneously occupying pressure plates at the end of a turn. At the end of that round, read 29.2.',
      conclusionSection: '29.2',
      scenarioEffects: [
        'Each character adds two -1 cards to their attack modifier deck.'
      ],
      specialRules: [
        'Set up the pressure plates immediately: for two characters, only set up pressure plates ⓐ. For three characters, set up ⓐ and ⓑ. For four characters, set up ⓐ, ⓑ, and ⓒ.',
        'If any character becomes exhausted, the scenario is lost.'
      ],
      mapLayout: ['04-A', '15-A', '12-D', '10-B'],
      scenarioKey: {
        monsters: ['Ancient Artillery', 'Crystal Rot', 'Living Bones', 'Living Spirit', 'Stone Construct'],
        overlays: [
          { name: 'Stone Door', count: 3 },
          { name: 'Pressure Plate', count: 4 },
          { name: 'Trap', count: 3 },
          { name: 'Boulder', count: 6 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'The Vermling priest Hazel leads you through the dark passages beneath Gloomhaven\'s sewers, the way lit only by the green glow of your enchanted lanterns. Walls of ruined brickwork eventually give way to passages of intricate stone in a state of extreme disrepair. An unfamiliar runic language decorates the walls, but even if you knew the letters, you couldn\'t read them—the ages have eroded the stone beyond comprehension.',
        'You follow the passage to a large chamber full of ruined machinery. A door stands on the far wall, but as you step forward, an alarm clangs through the room. The "ruined" machinery springs to life and swivels around, intent on attacking any intruders.'
      ],
      initialLinks: [
        { section: '80.1', label: 'When door 1 is opened' },
        { section: '93.4', label: 'When door 2 is opened' },
        { section: '61.3', label: 'When door 3 is opened' }
      ]
    },

    '38': {
      number: 38,
      title: 'Drake Nest',
      mapCoord: 'D4',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 46',
      unlockedBy: '84.2 or 106.2',
      goals: 'The scenario is complete when 4×C Drakes have been killed. At the end of that round, read 74.1.',
      conclusionSection: '74.1',
      mapLayout: ['07-C', '10-C', '16-A', '05-B', '01-D', '01-E'],
      scenarioKey: {
        monsters: ['Flame Demon', 'Rending Drake', 'Spitting Drake'],
        overlays: [
          { name: 'Dark Fog', count: 6 },
          { name: 'Stun Trap', count: 6 },
          { name: 'Boulder', count: 6 },
          { name: 'Nest', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"Can\'t be done," Hail shakes her head, "or at least, it can\'t be done here. I don\'t build things in my workshop—I enchant them. It\'s very different. Sorry, you\'re out of luck."',
        'You wait—Hail understands the importance of what you\'re doing and knows that you\'ll need to find a way to swim underwater with great speed. You know she won\'t let you down. "Oh, fine," she admits, "I do know someone at the University who can help. A human artificer named Tilway runs a lab there, and he can probably make you something. Well, he can definitely make you something—he\'s very good at what he does." Hail\'s ghostly form brightens. "But do NOT tell him I said that! Actually, don\'t tell him I sent you AT ALL."',
        '"So, Hail sent you, eh?" Tilway smirks in his University lab. "Well, I\'m not surprised. She\'s not really equipped for advanced work in her tavern over there, is she?" The artificer gives a pretentious chuckle.',
        '"I think I can help you, wanderers," Tilway pronounces in delight, "but I\'ll need materials—drake scales. Wait, no..." He closes his eyes, visualizing the device. "Yes, drake scales. Whole ones—don\'t butcher them. I don\'t work with inferior materials.',
        '"There\'s a nest of drakes just at the northern border of the Dagger Forest. Ask around, I\'m sure someone in this place has a map."',
        'Someone does, and you follow it to the mouth of a cave. A distinct hissing emanates from within. You\'ll need as many scales as you can carry—this will be no easy hunt.'
      ],
      initialLinks: [
        { section: '66.4', label: 'When door 1 is opened' },
        { section: '95.5', label: 'When door 2 is opened' },
        { section: '48.5', label: 'When either door 3 is opened' },
        { section: '28.5', label: 'When door 4 is opened' },
        { section: '50.5', label: 'When door 5 is opened' }
      ]
    },

    '39': {
      number: 39,
      title: 'Vibrant Grotto',
      mapCoord: 'C12',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 47',
      unlockedBy: '67.3',
      goals: 'The scenario is complete when all goal treasure tiles have been looted. At the end of that round, read 86.1.',
      conclusionSection: '86.1',
      specialRules: [
        'Throughout the scenario, only read a section if it has not yet been read.'
      ],
      mapLayout: ['02-H', '06-B', '07-C', '03-C', '04-D', '15-B'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Earth Demon', 'Forest Imp', 'Inox Priest'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Light Fog', count: 3 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Corridor', count: 1 },
          { name: 'Poison and Stun Trap', count: 4 },
          { name: 'Thorns', count: 4 },
          { name: 'Bush', count: 5 },
          { name: 'Treasure', count: 5 }
        ]
      },
      introduction: [
        'Hail stares intently at the Eye of the Elements as it rests on a decrepit table. "So, this thing is a direct link to the GLOOM? I\'m not entirely surprised..." Hail stands in silence for an uncomfortably long time.',
        '"I should have let you walk out that door the first time I saw you," she mutters. "But, instead, I let my curiosity get the better of me, and now, here I am. Nothing to do but embrace the end of the world."',
        'You raise your eyebrows and Hail stops dead. The last time you mentioned the Gloom, she mocked the very concept...and now it\'s clear she knows much more than she had said.',
        '"Okay, okay." Hail sits on a warped wooden chair. "I couldn\'t talk about it before, and I\'m sure you have a lot of questions, but the main thing to know is that I am going to help you stop him, because I refuse to let him do this again."',
        'She looks over at the artifact with new intent. "So, he bound its power to attune himself to another plane," the Aesther marvels. "It just shouldn\'t be possible..."',
        'She instantly appears beside you, holding the orb with a face of determination. "Well, if this orb hasn\'t killed you yet, we\'re probably OK to keep using it," she says, "And, yes, mastering its power sounds like a good idea. You say there\'s a way to do that?"',
        'You repeat the Seer\'s wisdom: In order to release the power that was hidden by the Gloom, you need to find the counterpart for the Eye of the Elements. Unfortunately, the Seer didn\'t say what that is, or where.',
        '"Oh! If the Eye has a partner, it\'s a simple scrying matter," Hail delights. "Enchantments that are split in two tend to pull toward each other. So, if I can figure out where this orb wants to go—we can go there!"',
        '"But," she wrinkles her lip, "the main component I need for that is biteroot, and I ran out of it last week. I was going to go gather more, but I\'m in luck—now I can send you to do it instead!"',
        'You follow Hail\'s directions to a clearing in the northern reaches of the Dagger Forest. The place is teeming with life, which doesn\'t delay in making itself known—a number of hostile animals roar in through the lush foliage, teeth and claws bared.'
      ],
      initialLinks: [
        { section: '81.1', label: 'When door 1 is opened' },
        { section: '84.1', label: 'When door 2 is opened' },
        { section: '83.2', label: 'When door 3 is opened' },
        { section: '39.2', label: 'When door 4 is opened' }
      ]
    }
  });
})();
