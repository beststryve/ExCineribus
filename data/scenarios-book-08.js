/**
 * Ex Cineribus — Modular Scenario Book Batch 08 (Pages 37–42: Scenarios 30–34)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (30.webp, 31.webp, 32.webp, 33.webp, 33-1.webp, 34.webp)
 * and cross-checked against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '30': {
      number: 30,
      title: 'Shrine of the Depths',
      mapCoord: 'N15',
      location: 'Misty Sea',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 37',
      unlockedBy: '73.2',
      goals: 'The scenario is complete when the goal treasure tile has been looted. At the end of that round, read 65.3.',
      conclusionSection: '65.3',
      scenarioEffects: [
        'Each character adds two -1 cards to their attack modifier deck.'
      ],
      mapLayout: ['05-A', '13-A', '16-B'],
      scenarioKey: {
        monsters: ['Deep Terror', 'Lurker Soldier', 'Ooze'],
        overlays: [
          { name: 'Stone Door', count: 1 },
          { name: 'Large Corridor', count: 3 },
          { name: 'Corridor', count: 2 },
          { name: 'Damage and Wound Trap', count: 2 },
          { name: 'Huge Water', count: 2 },
          { name: 'Large Water', count: 6 },
          { name: 'Stairs', count: 2 },
          { name: 'Water', count: 6 },
          { name: 'Wall Section', count: 2 },
          { name: 'Boulder', count: 3 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"So, there\'s a disembodied voice trapped in a cavern below the Copperneck Mountains, and it wants you to help it escape?" A bookish Quatryl at the University adjusts his glasses to look up at you. "And you want to know what it is?"',
        '"Okay, well, I\'ll do what I can. Let me see," he drifts over to a bookshelf and taps his way through a row of dusty tomes. "It sounds like some sort of extraplanar prison, which might mean it\'s Aesther in origin. Aesther sources are very rare and hard to decipher, but I\'ll poke around and see what I can find. Could be a while..."',
        'You return the next day to a Quatryl who looks very pleased with himself. "It was quite the journey, my friends, so I\'ll give you the short version. I started with a treatise on Aesther binding rituals, which made reference to a Savvas binding that happened around the area you mentioned."',
        'The Quatryl continues, gradually talking more quickly and excitedly. "So then I read through so many Savvas texts from that region, including some poetry—blegh!—and eventually found an account of a ritual to bind some ancient, world-devouring god deep within the earth, which sounds really bad to me, but anyway, apparently there was a scepter that could strengthen the seal, and it was placed in an island shrine just off the coast of the Lingering Swamp, but, that was a very long time ago, and who knows if the shrine is even still there?"',
        'The Quatryl finally takes a breath, leaving you to wonder what the long version would have been like.',
        'Two days later, you discover the shrine is still there, though it sits half-sunken into the waterlogged earth; the term "island" was a little generous for this mucky bar of sand. You speak the incantation the Quatryl taught you and the door rumbles open. You had hoped to simply grab the scepter and go, but from the ominous bubbling and slurping sounds coming from within the shrine, you get the sense that the door wasn\'t the only thing between you and your goal.'
      ],
      initialLinks: [
        { section: '73.1', label: 'When door 1 is opened' }
      ]
    },

    '31': {
      number: 31,
      title: 'Decrepit Wood',
      mapCoord: 'L11',
      location: 'Lingering Swamp',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 38',
      unlockedBy: '73.2',
      goals: 'The scenario is complete when the 07-D tile has been revealed, all revealed enemies are dead, and the goal treasure tile has been looted. At the end of that round, read 18.4.',
      conclusionSection: '18.4',
      mapLayout: ['07-D', '01-C', '10-D', '13-B', '09-D'],
      scenarioKey: {
        monsters: ['Black Imp', 'Deep Terror', 'Giant Viper', 'Harrower Infester'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Wooden Door', count: 3 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Corridor', count: 1 },
          { name: 'Damage and Immobilize Trap', count: 6 },
          { name: 'Damage and Poison Trap', count: 3 },
          { name: 'Huge Boulder', count: 1 },
          { name: 'Large Boulder', count: 4 },
          { name: 'Table', count: 2 },
          { name: 'Nest', count: 3 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The thick brush recedes as you close in on the location of the first vessel of the Voice. Through the trees, you see a moldy wooden cabin, its walls and roof partly collapsed with decay. The area around it stinks of a seeping black rot that seems to have spread from within the building.',
        'The Voice claims the place is home to a group of territorial Harrowers. No one would dare approach this area unless they had an extreme death wish.',
        'So here you are.',
        'You creep up as stealthily as you can, scouting the place for vulnerabilities. You could charge through the front door as usual, but you spot another entrance around the side of the building, too. You could probably avoid some of the Harrowers by sneaking along there, but the path to that door looks deeply unpleasant—the swamp gasses floating over the rotting ground churn your stomachs even from this distance.'
      ],
      initialLinks: [
        { section: '41.1', label: 'When door 1 is opened' },
        { section: '48.3', label: 'When door 2 is opened' }
      ]
    },

    '32': {
      number: 32,
      title: 'Savvas Armory',
      mapCoord: 'A7',
      location: 'Copperneck Mountains',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 39',
      unlockedBy: '18.3 or 76.1',
      goals: 'The scenario is complete when all the goal treasure tiles have been looted and all characters have escaped. At the end of that round, read 62.5.',
      conclusionSection: '62.5',
      specialRules: [
        'Door ① is locked and opens when it is destroyed. It has 4+L hit points and is an enemy to you.',
        'If any character becomes exhausted, the scenario is lost.'
      ],
      mapLayout: ['15-A', '10-B', '01-D', '03-D', '01-F'],
      scenarioKey: {
        monsters: ['Earth Demon', 'Flame Demon', 'Frost Demon', 'Savvas Icestorm', 'Savvas Lavaflow', 'Wind Demon'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Pressure Plate', count: 4 },
          { name: 'Trap', count: 6 },
          { name: 'Rubble', count: 5 },
          { name: 'Stone Door (Objective)', count: 1 },
          { name: 'Treasure', count: 4 }
        ]
      },
      introduction: [
        'Commanded to retrieve a priceless treasure, you now plot to break into an armory deep below the Savvas city of Allikia in the Copperneck Mountains.',
        'Assaulting the city head-on would be hopeless, but you\'ve scouted out the armory\'s security: A secret passage under the north wall of the city leads directly into the vault, bypassing the rest of Allikia\'s defenses.',
        'You\'ll need to act quickly, though. The guards will certainly sound an alarm as soon as you enter, so you must grab what you came for and get out before you\'re overwhelmed by reinforcements.',
        'You creep through the secret tunnel until you reach a simple wooden door. You give the handle a careful tug, but the door doesn\'t budge, so you resort to your default method: busting through and rushing in blindly, weapons swinging.'
      ],
      initialLinks: [
        { section: '65.2', label: 'When door 1 is opened' }
      ]
    },

    '33': {
      number: 33,
      title: 'Ancient Defense Network',
      mapCoord: 'F12',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Pages 40–41',
      unlockedBy: '26.6 or 81.5',
      goals: 'The scenario is complete when all characters are simultaneously occupying pressure plates at the end of a turn. At the end of that round, read 53.2.',
      conclusionSection: '53.2',
      scenarioEffects: [
        'Each character gains Muddle.'
      ],
      specialRules: [
        'Set up the pressure plates immediately: for two characters, only set up pressure plates ⓐ. For three characters, set up ⓐ and ⓑ. For four characters, set up ⓐ, ⓑ, and ⓒ.',
        'If any character becomes exhausted, the scenario is lost.'
      ],
      mapLayout: ['04-C', '04-A', '15-A', '01-F', '13-A', '03-A', '12-D'],
      scenarioKey: {
        monsters: ['Cave Bear', 'Flame Demon', 'Forest Imp', 'Living Corpse', 'Stone Construct'],
        overlays: [
          { name: 'Stone Door', count: 6 },
          { name: 'Pressure Plate', count: 4 },
          { name: 'Trap', count: 6 },
          { name: 'Wound and Stun Trap', count: 4 },
          { name: 'Large Hot Coals', count: 3 },
          { name: 'Hot Coals', count: 5 },
          { name: 'Nest', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"There is but one vessel left," the Voice calls to you. "We are so very close."',
        '"The final group that worked to imprison me was a guild of humans who have long since passed from this plane. Even the graves of those who died are lost to your histories—they thought to hide my power among their bones, securing my prison by letting its key fade from this world\'s memory."',
        '"But I remember... I remember everything."',
        'Your heads fill with visions of a tomb, its crumbling halls rife with traps and other deadly instruments. You set off toward the location in the eastern Copperneck Mountains to risk your necks for another earthen jar.',
        '"The vessel was buried with the leader of the guild, in a tomb designed to kill any who enter," the Voice says. "This will be your most difficult task. Before you can even enter the tomb, you will have to disable its defense network, which is controlled by a series of switches that must be activated simultaneously."',
        'Sure enough, you delve into another cave beneath the mountains and find the entrance to the tomb. You drop down into the ruins, but you barely have time to rise to your feet before a blaring alarm fills the room. Red lights flash and you hear traps arming themselves in the next rooms as mummified corpses rise from the ground and reach toward you.',
        'If you had to guess—and you absolutely do—you\'d say the switches to deactivate the security system lie beyond each of this chamber\'s two doors. You\'ll have to split up—you\'ll have to hurry to kill the system before the system kills you.'
      ],
      initialLinks: [
        { section: '33.1', label: 'When door 1 is opened' },
        { section: '76.3', label: 'When door 2 is opened' },
        { section: '98.1', label: 'When door 3 is opened' },
        { section: '97.4', label: 'When door 4 is opened' },
        { section: '82.3', label: 'When door 5 is opened' },
        { section: '54.3', label: 'When door 6 is opened' }
      ]
    },

    '34': {
      number: 34,
      title: 'Timeworn Tomb',
      mapCoord: 'F13',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 42',
      unlockedBy: '53.2',
      goals: 'The scenario is complete when all characters have escaped. At the end of that round, read 91.2.',
      conclusionSection: '91.2',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      specialRules: [
        'If any character becomes exhausted, the scenario is lost.'
      ],
      mapLayout: ['15-A', '13-A', '05-A'],
      scenarioKey: {
        monsters: ['Ancient Artillery', 'Living Corpse', 'Living Spirit', 'Stone Construct'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Pressure Plate', count: 1 },
          { name: 'Damage and Poison Trap', count: 6 },
          { name: 'Sarcophagus', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You climb down the ladder into the musty tomb. With the defense network disabled, everything is as still as...well, a tomb. Not that the tombs you\'ve visited lately have been very still.',
        'You approach the sarcophagus in the center chamber. It should be a simple matter of retrieving the vessel and getting out of this ghoulish place. You grab the earthen jar at the foot of the coffin, and another high-pitched siren shatters the reverent silence as the secondary defense system activates. You see movement from the room\'s shadowy corners—automated guns whirr to life, prepared to eliminate all intruders.',
        'See, there it is. You wonder if any tomb in Casskia is actually still.'
      ],
      initialLinks: [
        { section: '84.5', label: 'When door 1 is opened' }
      ]
    }
  });
})();
