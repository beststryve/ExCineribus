/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 06: Pages 49–58, §§ 49.1–58.3)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 49–58.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '49.1': {
      code: '49.1',
      title: 'Merchant Reputation 6',
      sourcePage: 'Section Book p. 49',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Merchant’s Guild Reputation 6',
      narrative: [
        'You answer another invitation to the Merchant’s Guild penthouse in the Coin District. Jekserah lounges in the lavish receiving room as usual, but today an impeccably dressed human keeps her company in a reading chair nearby.',
        '“Demitri Cass,” he shakes your hands with a charming grin, “head of the Merchant’s Guild here in Gloomhaven.”',
        'His bald head shines as he turns to Jekserah. “And these are they?” he asks excitedly. Jekserah nods with a smile and Cass lights up. “Marvelous! Friends of Jekserah’s are friends of mine...and be assured that my friends always have coin in their pockets!” He gestures for you to sit on the expensive furniture.',
        '“You have performed great service to our guild, friends—great service,” Cass gushes. “And now I hope you will accept our invitation to join the Merchant Guild’s newest business venture...” he pauses dramatically. “Governing Gloomhaven!”',
        'Your eyes widen.',
        '“Just listen.” Jekserah’s jewelry chimes down her arm.',
        '“The military here have the city by the throat, dear friends,” Cass speaks with theatrical flair. “Our darling First Shield Harmon has the Council shaking in fear over the ‘dangers of the wilds,’ all while the military brass grow fat on the taxes of our poor citizens.”',
        'Cass rises and pours wine into crystal glasses. “And what do the people of Gloomhaven get for their trouble?” he chuckles. “Nothing at all! Bandits positively swarm along the East Road—the lifeblood of this city. And inside the walls? Thieves, murderers, those demon-worshiping Sect maniacs...',
        '“Suffice to say, my friends,” the guild leader continues as he serves the drinks himself. “These military authorities are an absolute font of incompetence, excess, and corruption.',
        '“And I’m not saying we should get rid of them,” he exclaims, “not at all! Guards are vital for survival in these wild lands. But they ought to remain what they are—guards—and leave the governance of Gloomhaven to those with the ability to do it.',
        '“The Guild governs every other human city on the continent, did you know?” Cass puffs. “The fortuitous result of a revolution some twenty-odd years ago. Imagine, my friends: every single city in Casskia enjoys a modern, prosperous government...except Gloomhaven!”',
        'Jekserah offers a reassuring smile. “There is no need for this to turn into a deadly revolt,” she says. “There’s no profit in bloodletting. We simply need to prove to the Council that the Merchant’s Guild is the best chance for Gloomhaven’s prosperity. And that’s where you come in.”',
        'Guild leader Cass rises, gazing out over the city through the penthouse window. “With your help, my friends,” he fairly glows, “We’ll succeed in controlling those demons where the guards have failed, and we’ll expose the rampant corruption within the military. After that, the Council will be forced to see reason!”',
        '“And if not...” He grins at Jekserah, “We always have Plan B.”'
      ],
      unlocks: [
        { type: 'scenario', number: 21, label: 'The Ghost Fortress (21)' },
        { type: 'scenario', number: 22, label: 'Doomcannon Demolition (22)' }
      ]
    },

    '49.2': {
      code: '49.2',
      title: 'Gloomhaven Battlements A',
      sourcePage: 'Section Book p. 49',
      scenarioNumber: 25,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 25',
      narrative: [
        'The moans of undead mix with human war cries and demonic wails as your enemies continue to assault the walls. Wounded mercenaries groan around you as wave after wave of elemental demons threaten to overwhelm the city.',
        'Just as you’re about to collapse, the Prime Demon roars in pain and leaps away. The tide of invading demons ebbs to a trickle—and then retreats, rushing toward their exhausted monarch as he gallops back toward the enormous elemental rift, his body bristling with arrows.',
        'Before he enters the rift, the Prime Demon turns back with a final threat: “Your time will come, guardians of Gloomhaven,” his voice thunders across the battlefield. “Time and battle wither your bones, but not ours. You have won today,” he admits, “but your walls will soon crumble.” With that, he disappears back through the interplanar rift, along with the remainder of his assault force.',
        'You look around the battlements and realize the demon is right. Gloomhaven’s defenses are weakened—there’s little chance the city could recover in time to survive a second attack. There’s only one option, then: if you can’t defend the city, you must stop the demons from coming back—with an invasion of your own. You’ll have to enter the rift and destroy the Prime Demon before he can muster the strength for another assault.',
        'Most of Jekserah’s undead minions were destroyed in the fight, and it’s clear from the way she holds her broken ribs that she’s too wounded to lead them through the portal anyway. The Guild’s human mercenaries are bloody and beaten as well—they would just be a liability. So, as usual, it’s up to you. After catching your breath, your muscles scream in protest as you lift your weapons and approach the rift, but you know this is Gloomhaven’s only chance for survival. If you don’t win now, you and the whole city are doomed.'
      ],
      unlocks: [
        { type: 'scenario', number: 27, label: 'Infernal Throne (27) [Linked]' }
      ]
    },

    '49.3': {
      code: '49.3',
      title: 'Barrow Lair',
      sourcePage: 'Section Book p. 49',
      scenarioNumber: 8,
      category: 'scenario',
      unlockedBy: 'Scenario 8 (When door ⑤ is opened)',
      choices: [
        { label: 'Return to § 22.3 to reference its special rules and section links, if necessary', targetSection: '22.3' }
      ]
    },

    '50.1': {
      code: '50.1',
      title: 'C-33 Resolution',
      sourcePage: 'Section Book p. 50',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 33',
      narrative: [
        'You’re walking through the Coin District when you hear a woman cry out: “That man! He stole my purse!” You and the rest of your party each have different vantage points on the thief, but you’ll need to spot them in the crowd before they disappear.'
      ],
      rules: [
        'Hold the card upright so that only you can see the front, and any other players can only see the back. This is the same scene from two different angles at slightly different times. Your goal is to determine the face of the purse thief. You may communicate as you wish, but cannot show your side of the card to other players.',
        'If you are playing solo, you may look at both sides of the card freely.'
      ],
      choices: [
        { label: 'When you have determined the face of the thief', targetSection: '81.3' }
      ]
    },

    '50.2': {
      code: '50.2',
      title: 'Infernal Throne',
      sourcePage: 'Section Book p. 50',
      scenarioNumber: 27,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 27 (Military Path)',
      narrative: [
        '“Come with me,” First Shield Harmon accosts you, directing you to the top of Gloomhaven’s wall. You just barely limped back from another plane, leaning on each other most of the way—and now this maniac wants you to climb stairs?',
        '“March!” Harmon barks, “And stand up straight once we get there.”',
        'The chaos that reigned when last you stood atop this wall is gone. Now a quiet peace blankets the city as calm light filters through the clouds above. Citizens drag wounded combatants into medical tents and gather fabric to cover the dead—and even the undead, who fell back to rest when Jekserah died.',
        'Their voice sharpens. “I already ordered you, mercenaries: stand up straight.” You lift your drooping limbs as First Shield Harmon barks into the courtyard, “ATTENTION!”',
        'Every guard able to stand rises and turns toward your position above the gate.',
        '“Today, at the brink of defeat,” the First Shield’s voice echoes over the rooftops, “this group of mercenaries prevented the fall of Gloomhaven and the loss of countless lives within our walls.” Harmon produces a thin silver box, and a curious tension rises among the crowd.',
        '“The conduct they displayed today demands the highest honor of gratitude it is in my power to give.” They open the ornate box. Polished badges gleam in the morning sun: shields bearing the sigil of Gloomhaven’s military.',
        '“To the city, its Council, and the citizens within its walls, I present your honored protectors—the True Shields of Gloomhaven!”',
        'The First Shield snaps a salute, gratitude and pride welling in their eyes. The citizens in the courtyard erupt in cheers.',
        '“Smile and wave, you idiots,” Argeise whispers from your side as you sway with exhaustion. “And wait until you’re out of sight to collapse.”'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'Reputation', label: 'The Military reputation can now be increased above 12. Gain 2 The Military reputation.' },
        { type: 'Reputation', label: 'Lose 10 The Sect and 10 The Merchant’s Guild reputation.' },
        { type: 'Achievement', label: 'Gain “Peace Through Bloodshed” and “City Rule: Military” global achievements.' },
        { type: 'Envelope', label: 'Open envelope The Military.' },
        { type: 'Campaign', label: 'Lock the The Sect and The Merchant’s Guild 6- and 12-reputation sections on the campaign sheet by filling in their boxes without reading the corresponding sections.' },
        { type: 'Campaign', label: 'Lock Scenarios: 4, 6, 7, 8, 11, 12, 15, 16, 19, 20, 21, and 22.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 36 },
        { deck: 'city', number: 53 },
        { deck: 'city', number: 56 },
        { deck: 'road', number: 38 }
      ],
      unlocks: [
        { type: 'scenario', number: 36, label: 'Abandoned Sewers (36)' }
      ]
    },

    '50.3': {
      code: '50.3',
      title: 'The Ghost Fortress',
      sourcePage: 'Section Book p. 50',
      scenarioNumber: 21,
      category: 'scenario',
      unlockedBy: 'Scenario 21 (When door ④ is opened)',
      rules: [
        'Each a is an escape hex.',
        'Map tile 02-B revealed beyond door ④ with two escape hexes marked a (see Section Book p. 50 map layout).'
      ]
    },

    '50.4': {
      code: '50.4',
      title: 'Imbuement 40',
      sourcePage: 'Section Book p. 50',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Imbuement 40',
      narrative: [
        '“I’ve prepared a second urn so you can collect larger samples. Are you brave enough to handle a bit more?”'
      ],
      rewards: [
        { type: 'Enhancement', label: 'Each character may immediately gain one free +1 Move enhancement.' }
      ]
    },

    '50.5': {
      code: '50.5',
      title: 'Drake Nest',
      sourcePage: 'Section Book p. 50',
      scenarioNumber: 38,
      category: 'scenario',
      unlockedBy: 'Scenario 38 (When door ⑤ is opened)',
      rules: [
        'Map tile 01-E revealed beyond door ⑤ (see Section Book p. 50 map layout).'
      ]
    },

    '50.6': {
      code: '50.6',
      title: 'R-04 Resolution',
      sourcePage: 'Section Book p. 50',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 04',
      narrative: [
        'You hand over the gold and take hold of the metal. Looking more closely at the etchings, it’s clear they’re meaningless scratches made by rats and bugs.',
        '“All sales final!”',
        'Oh well, sometimes the long shot doesn’t pay off.'
      ]
    },

    '51.1': {
      code: '51.1',
      title: 'Icecrag Ascent',
      sourcePage: 'Section Book p. 51',
      scenarioNumber: 13,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 13 (via § 18.3, if Scenario 32 is complete)',
      narrative: [
        'You realize that you’ve already been to the city of Allikia—and since you grabbed everything you could get your hands on, you probably have the very thing he wants you to retrieve.',
        'You could give the trophy back to the drake...but if you want to kill the monster later, there would be no point in helping him now.'
      ],
      choices: [
        { label: 'If you want to return the drake’s fire gland (this will be your only chance to do so)', targetSection: '44.3' }
      ],
      unlocks: [
        { type: 'scenario', number: 29, label: 'Scorched Summit (29) [Otherwise]' }
      ]
    },

    '51.2': {
      code: '51.2',
      title: 'Puzzle Book Page 3 Solve',
      sourcePage: 'Section Book p. 51',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Puzzle Book Page 3',
      narrative: [
        'It’s slow going at first, but eventually you catch the patterns in the language on the scroll and reason out what it is trying to tell you. Dominic is uncharacteristically silent as your hands move the tumbler on the box back and forth. In that silence, you hear a small click as the last number falls into place, and the lid of the box swings open. Inside is...',
        'Nothing.',
        'Well, not exactly nothing. There’s more writing on the inside lid along with a motif of an oak tree. There’s also some writing on the bottom of the box, along with a slot of some kind.',
        '“Ah, the Oak,” Dominic says reverently as you try to puzzle out what this all means. “As legend has it, when humans emerged from the caves, the first thing they saw was a giant oak tree – the Great Oak, as it’s called – and they built their first city under its branches. They saw this oak as a divine being, and their city of White Oak would be under its protection. They decided it was the will of the divine that they would prosper on the surface of this land.',
        '“And prosper they did, but I’m not sure what any of that has to do with the problem at hand,” Dominic mutters, as if admonishing himself. “It looks as though specific items should be placed in each of these compartments.”'
      ],
      rewards: [
        { type: 'Item', label: 'Gain “Sword of the Sands” (Item 151).' },
        { type: 'Puzzle Book', label: 'Turn to pages 4 and 5 of the puzzle book.' }
      ]
    },

    '51.3': {
      code: '51.3',
      title: 'Inox Encampment',
      sourcePage: 'Section Book p. 51',
      scenarioNumber: 12,
      category: 'scenario',
      unlockedBy: 'Scenario 12 (When door ⑤ is opened)',
      narrative: [
        'You push your way through the mouth of the cave, but the Inox are ready for you—a group of archers cover the entrance, and they’ve laid spikes to slow you down. The first volley ricochets off the stone wall as you dive for cover.'
      ],
      rules: [
        'Map tile 05-B revealed beyond door ⑤ with treasure tile 28 (see Section Book p. 51 map layout).'
      ]
    },

    '51.4': {
      code: '51.4',
      title: 'Ritual Chamber',
      sourcePage: 'Section Book p. 51',
      scenarioNumber: 11,
      category: 'scenario',
      unlockedBy: 'Scenario 11 (When door ① is opened)',
      rules: [
        'Map tile 03-D revealed beyond door ① (see Section Book p. 51 map layout).'
      ]
    },

    '51.5': {
      code: '51.5',
      title: 'Piety in All Things',
      sourcePage: 'Section Book p. 51',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Piety in All Things',
      narrative: [
        '“Truly, you have experienced the blessings of the Great Oak. Your offerings have supported the poor, the helpless, the infirmed...”',
        'You’re at the dedication ceremony for a new ward in the Temple of the Great Oak. The Keeper is beaming with pride at the accommodations, happily pointing out the state-of-the-art medicinal supply, library of herbs, and amputation room.',
        '“Many hearts and many hands went to making this a reality, but there is one person who contributed so much to make this possible.” With a broad smile, he gestures to you.',
        '“This mercenary did what so many others could not even imagine. This mercenary donated to the Great Oak without any expectation of return, selflessly, day after day. This mercenary is a true steward of greatness, who aspires to bring others to their level.”',
        'The Keeper is openly weeping now. “You have attracted some of the best and brightest healers from across the land to this healing center, so it is my great honor to dedicate it in your name. Gloomhaven will forevermore be known as a place of healing!”'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Sawbones.' },
        { type: 'Retirement', label: 'The character with the “Piety in All Things” personal quest retires during the next city phase.' }
      ]
    },

    '52.1': {
      code: '52.1',
      title: 'Hero’s Mausoleum',
      sourcePage: 'Section Book p. 52',
      scenarioNumber: 65,
      category: 'scenario',
      unlockedBy: 'Scenario 65 (When door ① is opened)',
      narrative: [
        'After eliminating the welcoming party, you shove open the heavy stone door to the mausoleum’s main chamber. The grand hall is cluttered with dusty piles of ribs, skulls, and dried remains. Rotting corpses lumber towards you, attracted to the noise of the door and the smell of fresh meat. But there, in the back of the room—you see something magnificent! A large heater shield emblazoned with a golden metal bird floats suspended in the air, surrounded by a pulsing white glow. You must kill these monsters and liberate the shield.'
      ],
      rules: [
        'The treasure tile may only be looted once all enemies are dead and only the character with the “Implement of Light” personal quest may loot it.',
        'Map tile 10-B revealed beyond door ① with treasure tile 59 (see Section Book p. 52 map layout).'
      ],
      choices: [
        { label: 'Once the goal treasure has been looted', targetSection: '65.1' }
      ]
    },

    '52.2': {
      code: '52.2',
      title: 'Eternal Wanderer',
      sourcePage: 'Section Book p. 52',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Eternal Wanderer',
      narrative: [
        'You’ve made it your purpose to explore the world, to push past the unreachable and add it to the long list of experiences you’ve gained.',
        'There’s an old saying among the Valraths: “The trail ends where others stopped.” Today, you’ve found the end of your trail, and some fresher mercenary will need to blaze further into the unknown. You always knew the end was looming, but it feels sudden somehow, all the same.',
        'There is another old Valrath saying you take to heart: “Kick the rocks from the road so the next traveler may pass more swiftly.”',
        'You’ve done your best to clear the way for those that follow, and you hope your efforts have made someone’s future life a better one.'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Soultether.' },
        { type: 'Retirement', label: 'The character with the “Eternal Wanderer” personal quest retires during the next city phase.' }
      ]
    },

    '52.3': {
      code: '52.3',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 52',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 53',
      narrative: [
        '“Report just came in: they’ve crushed the Inox at the Western Gate! Just stand strong here and we’ll survive this yet!”'
      ],
      rules: [
        'You may move up to 4 cards from any other piles to the Northern Gate pile, then shuffle it. Draw up to 6 cards from the Northern Gate pile and sum the results.'
      ],
      choices: [
        { label: 'If the result exceeds 7', targetSection: '109.4' },
        { label: 'Otherwise', targetSection: '121.5' }
      ]
    },

    '52.4': {
      code: '52.4',
      title: 'Treacherous Divide',
      sourcePage: 'Section Book p. 52',
      scenarioNumber: 48,
      category: 'scenario',
      unlockedBy: 'Scenario 48 (When door ① is opened)',
      narrative: [
        'Even if you survive this fight, the storm will kill you—there’s no way you can make it to the mountain peak through this blizzard. You spot a nearby cave, and scramble toward your only chance to escape the biting ice.',
        'There are more demons inside—of course there are—but you are more concerned about the stone altar at the back of the cave. A small creature made of pure snow writhes in agony, suspended in the air above the dais by a group of cultists. A glowing vortex of ice radiates from its body and the wind outside intensifies with each of its pained cries.',
        'The pieces fall into place. They’re using this creature to control the weather here, blocking your passage to the peak. If you can destroy that altar, perhaps the deadly blizzard will subside.'
      ],
      rules: [
        'Altar c has 2+CxL hit points and is an enemy to you and your allies and an ally to all other monsters.'
      ]
    },

    '53.1': {
      code: '53.1',
      title: 'Military Reputation 16',
      sourcePage: 'Section Book p. 53',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Military Reputation 16',
      narrative: [
        '“I’m trying to run a city—we don’t have time to fight off ANOTHER invasion! Get me the reserve armory inventory update.” A group of advisors hustle past you as you enter the room. First Shield Harmon, looking angrier than normal, sees you and pounds the table in frustration. “Can you believe this? After all this city has been through already!”',
        'Harmon gestures at a table in front of them, covered in maps of the coast. “Someone has figured out how to control Lurkers. They’re staging quite an impressive army on the shores east of Gloomhaven. We’re massing the City Guard and the latest battalion of soldiers from White Oak to defend the city walls, but I want you to infiltrate and investigate. And, if possible, stop this invasion before it starts.”'
      ],
      unlocks: [
        { type: 'scenario', number: 79, label: 'Lurker Assault (79)' }
      ]
    },

    '53.2': {
      code: '53.2',
      title: 'Ancient Defense Network',
      sourcePage: 'Section Book p. 53',
      scenarioNumber: 33,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 33',
      narrative: [
        'From opposite ends of the network, you activate the switches and pray that your intuition served you well. You thank the Oak as the alarm subsides and the locked doors open, leading you back to the entrance of the tomb. There, the center of the stone floor slides away, revealing a narrow ladder descending into the darkness.',
        '“The way to the tomb is clear,” the Voice says. “Go now, and retrieve what is mine.”'
      ],
      rewards: [
        { type: 'Achievement', label: 'Gain one “Ancient Technology” global achievement. If this is your fifth “Ancient Technology” global achievement, read § 109.3.' }
      ],
      choices: [
        { label: 'If this is your fifth “Ancient Technology” global achievement', targetSection: '109.3' }
      ],
      unlocks: [
        { type: 'scenario', number: 34, label: 'Timeworn Tomb (34) [Linked]' }
      ]
    },

    '53.3': {
      code: '53.3',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 53',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 28 (via § 3.1 Option B)',
      narrative: [
        'A hulking Inox opens the door to the penthouse apartment that the Merchant’s Guild calls home. Jekserah waves you in, swirling some amber liquid in a wine glass. “Mercenaries! To what do I owe the pleasure?”',
        'You explain the situation, describing what you’ve learned thus far. Jekserah takes it in quietly, although she does raise an eyebrow towards the end of your tale.',
        '“And I take it you’ve come to me in hopes that I know the identity of this Green Carapace? I’ll be the first to admit that I don’t mind the spectacle of their methods. Too often criminals target our very own merchants. Of course, I can’t complain about anything that shows just how foolish the town guard is, either.” She plucks a delicate cake off a tiered display, debating whether it’s worth consuming.',
        '“And yes, I have found a bit about this so-called ‘Green Carapace’ ...even allies need to be monitored.” She snaps her fingers, and one of the Inox guards quickly hands her a green cowl. “The vigilante is good, very good. Highly trained, but even professionals make mistakes. In one of their earliest apprehensions a year ago, they mistakenly left their cowl at the scene. This cowl.” She tosses it to you, and you instantly spot the long brown hairs matted into the inside of the hood.',
        '“Have you ever met a Harrower with hair? Curious, isn’t it.” She waves you off, calling after you. “If you do find them, be sure to report back!”',
        'The presentation ceremony starts momentarily. It’s time to return to Greymare estate, accuse the thief, and recover the star iron.'
      ],
      choices: [
        { label: 'Option A: Accuse Apollon, Councilman Greymare’s valet', targetSection: '122.2' },
        { label: 'Option B: Accuse Buzar, the visiting Harrower diplomat', targetSection: '120.1' },
        { label: 'Option C: Accuse Caddmia, the diplomat’s Orchid assistant', targetSection: '117.2' }
      ]
    },

    '53.4': {
      code: '53.4',
      title: 'Gloomhaven Square A',
      sourcePage: 'Section Book p. 53',
      scenarioNumber: 23,
      category: 'scenario',
      unlockedBy: 'Scenario 23 (When door ② is opened — Military Path)',
      narrative: [
        'Jekserah sighs as you kick through the door to her hiding spot. “You must understand that this worthless military is a plague upon our city, yes?” She holds a dagger loosely by her side, apparently unconcerned by your progress through her ranks.',
        '“What do you think these glorified page boys will do once they defeat my little army, hm?” the merchant’s voice rises. “Things will return to normal for them: beating the poor, palming bribes, ignoring the murderers on the road...” Jekserah’s eyes burn. “They strangle this city’s prosperity, mercenaries, and Gloomhaven is doomed unless you and I have the courage to save it! My creations are the only ones who can defeat these meat-headed buffoons!”',
        '“Here, I’ll demonstrate,” Jekserah says... and then suddenly flings her dagger at your faces, leaping behind another group of ravenous corpses as she draws her dueling swords.'
      ],
      rules: [
        'At the start of each of Jekserah’s turns, spawn one monster in the empty hex closest to her. This spawned monster does not take a turn during the round in which it is spawned. If the initiative value of Jekserah’s ability card for the round is less than 50, spawn one Living Bones. If it is greater than 50, spawn one Living Corpse. These spawns are all normal for two characters, elite each second spawn for three characters, and all elite for four characters.'
      ]
    },

    '54.1': {
      code: '54.1',
      title: 'Gloomhaven Square B',
      sourcePage: 'Section Book p. 54',
      scenarioNumber: 24,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 24',
      narrative: [
        'First Shield Harmon attacks with abandon, their sword swinging wildly as they try to fight you off. But the exhaustion of battle soon catches up to them, and, for an instant, their sword arm droops just low enough to miss a parry. That’s all you needed—your pommel slams into Harmon’s nose and they crumple to the ground.',
        'You kick their blade away and close in for the kill, but the dazed officer isn’t looking at you. Instead, they gaze around the pitched battle in the square: Soldiers flee in terror as undead horrors sink their claws into the fallen.',
        'Harmon pushes up onto all fours, blood dripping from their broken face as you raise your blade. It’s a moment that will be immortalized in the coming weeks—carvings, paintings, sculptures, and songs: First Shield Nithran Harmon, Guard Commander of Gloomhaven’s military, gives the order nobody within the walls thought possible:',
        '“We yield.”',
        'You check your strike.',
        '“We yield,” Harmon coughs. “Stop. We surrender.”',
        'They rise to their knees and raise empty hands. Blades clang against the courtyard stone as the other survivors follow suit, and, all at once, the undead minions cease their attack.',
        'The necromancer Jekserah steps into the room. “Calling a surrender just as the blade is about to find your neck?” Jekserah lilts. “Concern for your troops, or pure cowardice, I wonder?”',
        'Blood streams down the First Shield’s face. “All I beg is mercy for those who surrendered, and for the people of Gloomhaven,” Harmon says. “You’ll meet no resistance from us... The city is yours.”',
        'Jekserah squats to meet Harmon’s eye, her golden breastplate shining. “Yes, my pet. Yes it is.” She reaches gently to Harmon’s chin.',
        '“Don’t worry about your precious citizens, nor your little soldiers—someone needs to guard my walls, after all. As for your dead...” The necromancer gestures to the square, where her minions have begun to lift the guards’ corpses and carry them back to her sanctum. “They’re mine now.” She beams as Harmon looks on in horror.',
        '“You’ll remain to lead the guards,” Jekserah commands. “See to their training and manage my walls. But remember this,” her sharp teeth shine, “if you ever so much as consider whipping your little guardlings into rebellion...” she gestures to her animated corpses. “I’ll take over their training myself.”',
        'Her gloating complete, Jekserah stands with a satisfied smile. “Come, now, mercenaries,” the necromancer sings. “The worst is over and the war is won. We should report this happy—”',
        'CLANG! CLANG! CLANG!',
        'A frightful bell panics across the city. “The alarm from the wall,” Harmon’s voice is cold despair. “The demons are here.”',
        'Jekserah swears in Valrath and Harmon pleads, “Let me up. I can help—”',
        '“I think not,” Jekserah kicks the officer over, cracking their head on the stone floor. “You need to rest.',
        '“Come now, mercenaries,” she says, waving her undead army toward the bells. “We just won these walls—it would be a shame to lose them!”'
      ],
      unlocks: [
        { type: 'scenario', number: 25, label: 'Gloomhaven Battlements A (25) [Linked]' }
      ]
    },

    '54.2': {
      code: '54.2',
      title: 'Prosperity 4',
      sourcePage: 'Section Book p. 54',
      scenarioNumber: null,
      category: 'town',
      unlockedBy: 'Prosperity Level 4',
      rewards: [
        { type: 'Events', label: 'Add events C-21 through C-28 to the city deck and events R-21 through R-25 to the road deck.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 21 },
        { deck: 'city', number: 22 },
        { deck: 'city', number: 23 },
        { deck: 'city', number: 24 },
        { deck: 'city', number: 25 },
        { deck: 'city', number: 26 },
        { deck: 'city', number: 27 },
        { deck: 'city', number: 28 },
        { deck: 'road', number: 21 },
        { deck: 'road', number: 22 },
        { deck: 'road', number: 23 },
        { deck: 'road', number: 24 },
        { deck: 'road', number: 25 }
      ]
    },

    '54.3': {
      code: '54.3',
      title: 'Ancient Defense Network',
      sourcePage: 'Section Book p. 54',
      scenarioNumber: 33,
      category: 'scenario',
      unlockedBy: 'Scenario 33 (When door ⑥ is opened)',
      rules: [
        'Map tile 01-F revealed beyond door ⑥ with locations a, c and treasure tile 50 (see Section Book p. 54 map layout).'
      ]
    },

    '54.4': {
      code: '54.4',
      title: 'Investigation',
      sourcePage: 'Section Book p. 54',
      scenarioNumber: 18,
      category: 'scenario',
      unlockedBy: 'Scenario 18',
      narrative: [
        'The guards lie groaning on the ground. You yank an iron ring off one of their belts and shuffle through the keys—you figure your informant wasn’t the only one with access to the secret hideout.'
      ],
      rules: [
        'Unlock door ②.'
      ]
    },

    '55.1': {
      code: '55.1',
      title: 'Slave Pens',
      sourcePage: 'Section Book p. 55',
      scenarioNumber: 47,
      category: 'scenario',
      unlockedBy: 'Scenario 47 (When door ① is opened)',
      rules: [
        'Map tile 15-B revealed beyond door ① leading to door ② (see Section Book p. 55 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '102.6' }
      ]
    },

    '55.2': {
      code: '55.2',
      title: 'Shadow Weald',
      sourcePage: 'Section Book p. 55',
      scenarioNumber: 52,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 52',
      narrative: [
        'The headless rider screams as black wisps of smoke seep through its broken armor. The jet-black warhorse ages rapidly as it gallops through the clearing—its mane turns a sickly gray and its muscles wither. Even before it reaches the treeline, the horse falls over as its brittle bones give way, and with it, an empty set of rusted armor. Within seconds, the horse and its rider are reduced to dust.',
        'Redthorn appears out of the thinning fog. “I can already feel the forest lighten. The deathly shroud that corrupted this place has gone with the mist.”',
        'He closes his eyes and a breeze flows through the clearing. “It will take a long time to heal. But now, thanks to you, the heart of the forest will one day be restored.”',
        'He manages a smile. “Come, let me lead you back to the road.”'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'Achievement', label: 'Gain one “End of Corruption” global achievement. If this is your third “End of Corruption” global achievement, read § 79.2.' }
      ],
      choices: [
        { label: 'If this is your third “End of Corruption” global achievement', targetSection: '79.2' }
      ]
    },

    '55.3': {
      code: '55.3',
      title: 'Finding the Cure',
      sourcePage: 'Section Book p. 55',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Finding the Cure',
      narrative: [
        'You’ve worn through several pairs of boots hiking all over the western continent, looking for the ingredients the ancient scroll you found in the University Library called for. It seems like the only place you didn’t have to go was Frosthaven—thank the Oak!',
        'Unfortunately, the scroll dates all the way back to the War of the Grove. Some plants that were prolific back then are a bit harder to find these days. A few were even extinct. You had to make a few substitutions—hopefully that’ll be okay.',
        'With all your ingredients in hand, you head to the Alchemy wing of the University, where a researcher promised to help you make the cure.'
      ],
      unlocks: [
        { type: 'scenario', number: 61, label: 'Dangerous Grove (61)' }
      ]
    },

    '55.4': {
      code: '55.4',
      title: 'The Void',
      sourcePage: 'Section Book p. 55',
      scenarioNumber: 54,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 54',
      narrative: [
        'Your bodies fail. Your minds slip. Your weapons fall and your legs give out, dropping your skulls with a crack onto the ancient stone floor. You feel no pain—only a deep, all-consuming sadness—and you weep. For your failure, for your weakness, for the lives now lost of those who put their faith in you. Your tears glow as the Gloom overwhelms you, and you drop hopeless into bottomless sleep.”',
        'You dream of a prisoner, not so far from you, screaming for release. But there’s no way to get to him from where you are, and you let him drift away.',
        'And you hear another scream, too—an echoing wave of color. This one is closer, within reach, and you swim toward it through the soupy mist and back to the chamber where your bodies lie.',
        'You pry your eyes open to see the face of the Gloom. Or, no—not the Gloom, but another just like it...',
        'Hail.',
        'The Aesther enchanter smiles weakly as you regain your consciousness. As you spring to her side, your body is suddenly responsive, like you’ve had a full night’s rest. “I thought maybe you’d...need my help,” Hail’s speech slurs with exhaustion as she holds up the Eye of the Elements. “Tore that pompous wretch a new one.”',
        'She points behind you at the other side of the chamber, which has been utterly blasted apart.',
        'She passes out, fully spent from the all-out burst of magic that saved you from becoming thralls of the Gloom.',
        'But you’re not safe yet. The Gloom is nowhere to be seen, but its minions still clamber toward you over the destroyed stonework. You take up defensive positions around Hail. She saved your lives—now it’s time to save hers.'
      ],
      rules: [
        'The scenario is complete.'
      ],
      unlocks: [
        { type: 'scenario', number: 55, label: 'The Last Stand (55) [Linked]' }
      ]
    },

    '56.1': {
      code: '56.1',
      title: 'Puzzle Book Page 10 Solve',
      sourcePage: 'Section Book p. 56',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Puzzle Book Page 10 (Lantern of Black Metal)',
      narrative: [
        'The lantern oozes darkness as you set it on Dominic’s desk. He looks at it with scientific interest.',
        '“Well, yes, it would seem you were able to relight the lamp. Marvelous!” He picks it up and carefully rolls it over in his hands.',
        '“The Plane of Night, you say? Well, yes, human understanding of other planes of existence is pretty limited, but it is certainly clear that there are other planes of existence, at least. There is some evidence to suggest that the number of planes could even be infinite, so it stands to reason that there would be a plane dedicated to the element of darkness.',
        '“How and why you were there is certainly something I’d like to hear about later, but either way, you’ve achieved your goal and brought us one step closer to the solution!”'
      ],
      rewards: [
        { type: 'Achievement', label: 'Gain one “Activating the Device” Global achievement. If this is your sixth “Activating the Device” global achievement, read § 97.1.' }
      ],
      choices: [
        { label: 'If this is your sixth “Activating the Device” global achievement', targetSection: '97.1' }
      ]
    },

    '56.2': {
      code: '56.2',
      title: 'Bandit’s Wood',
      sourcePage: 'Section Book p. 56',
      scenarioNumber: 60,
      category: 'scenario',
      unlockedBy: 'Scenario 60 (When door ② is opened)',
      narrative: [
        'The commotion from your encounter ruined any element of surprise, so you charge into camp ready for a fight. Looking beyond the formidable troop of enemies assembling before you, you see a group of ragged Orchids—more victims of these monsters.',
        'With the camp rapidly descending into chaos, the captive Orchids realize this is their chance. They overwhelm several of their distracted captors, taking them out of commission and stealing their weapons.',
        'The bandits look back and forth between you and the revolting captives in a panic. One of the guards hefts his sword and charges. “Kill them all! Let no one escape!”'
      ],
      rules: [
        'The captive Orchids a, represented by numbered tokens, have 4+(2xL) hit points. They are allies to you and enemies to all monsters. They act at initiative 50 each round, performing Move 3; Attack 3. If all three captive Orchids are killed, the scenario is lost.',
        'Map tile 15-B revealed beyond door ② with three captive Orchid locations a and treasure tile 68 (see Section Book p. 56 map layout).'
      ]
    },

    '56.3': {
      code: '56.3',
      title: 'Back Alley Brawl',
      sourcePage: 'Section Book p. 56',
      scenarioNumber: 96,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 96',
      narrative: [
        'With the final thug on the ground and bleeding, you approach Bonecruncher’s barely conscious Savvas bodyguard. You tell it to inform its boss your debt is paid. You grab its coin purse as additional compensation for your trouble.',
        'The thunderous stomping of boots reverberates through the alley as the City Guard approaches, and you drop your weapons and raise your hands in a non-threatening pose. They surround you, confiscate your gear, and hustle you through a nondescript door, where their commanding officer waits in an empty room. It’s Argeise, a Quatryl spymaster for the City Guard you’ve worked with before.',
        'Argeise sighs and eyes you with disappointment. “And what? I suppose they started it and you were just defending yourself?”',
        'You open your mouth to speak when one of the guards approaches her, shows her some papers he pulled from one of the goons, and whispers in her ear.',
        '“These guys were Bonecruncher’s!?” Argeise looks at you and whistles. “Looks like you took out at least half of his enforcers here. You really made my job easy—we’ve been trying to nail that guy for years. I even secretly hired pirates to put the brakes on his smuggling operation, but he outplayed us by hiring some particularly talented mercenaries to kill them and steal their ship.”',
        'You force yourself to gasp and look shocked.',
        '“Well, I have way too many guards out here to pretend nothing happened...but I can let you off with a warning.” She scribbles into her notebook and tears off a page, handing it to you. It reads “Obey the law, don’t cause trouble again. Please?”',
        'As you’re escorted back out, Argeise leans over to you and whispers, “But seriously: thank you for keeping the streets a little safer for everyone.”'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 10 gold and loses the INDEBTED note.' },
        { type: 'Reputation', label: 'Gain 1 The Merchant’s Guild and 1 The Military reputation.' },
        { type: 'Events', label: 'Remove events C-05, C-23, C-44, and C-45 from the city deck.' }
      ],
      eventsRemoved: [
        { deck: 'city', number: 5 },
        { deck: 'city', number: 23 },
        { deck: 'city', number: 44 },
        { deck: 'city', number: 45 }
      ]
    },

    '57.1': {
      code: '57.1',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 57',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 28',
      narrative: [
        'Apollon is sitting in the foyer as his wounds are tended to by Councilman Greymare. His hand hangs limply to his side, and a ragged cough suggests a few ribs may also have snapped in the scuffle.',
        'Councilman Greymare alternates between concern for Apollon and frustration at the intrusion by the Green Carapace. “Why did you put up a fight!? The Green Carapace was trained in combat, supposedly under the tutelage of the Immortal Sentinel of Gall, and you’re... well... you’re my valet!”',
        'Mild-mannered Apollon shrinks under the admonition, hiding behind his brown hair. “Sorry, sir. I heard a commotion and went to see what was the matter. The Green Carapace was carrying the chest of star iron, and I know that it’s intended for Gloomhaven, so I stepped in to stop him—” Apollon coughs a painful grunt. “I can’t remember much, but I must have been knocked in the head. I woke up in the closet when I heard you trying to open it.”',
        'Greymare frowns. “I don’t see any evidence of blows to the head, but that wrist is certainly broken. Once the star iron is found, you’ll be confined to bed rest. Bah! You know, until today, I was a Green Carapace fan—they frequently protected my merchant constituents. But this...” Greymare turns to you. “Find that star iron!”'
      ],
      choices: [
        { label: 'Option A: Interview Caddmia, Buzar’s Orchid assistant', targetSection: '87.4' },
        { label: 'Option B: Search the grounds with Councilman Greymare', targetSection: '3.1' }
      ]
    },

    '57.2': {
      code: '57.2',
      title: 'Oozing Grove',
      sourcePage: 'Section Book p. 57',
      scenarioNumber: 76,
      category: 'scenario',
      unlockedBy: 'Scenario 76 (When door ① is opened)',
      rules: [
        'Set the round tracker to 1.',
        'Map tile 13-E revealed beyond door ① (see Section Book p. 57 map layout).'
      ]
    },

    '57.3': {
      code: '57.3',
      title: 'Gloomhaven Square A',
      sourcePage: 'Section Book p. 57',
      scenarioNumber: 23,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 23 (Demons Path)',
      narrative: [
        'You finish the fight, ending the nightmarish shrieks of combat between demons and undead. Jekserah’s red cloak spreads across the cobblestones beneath her body—one more corpse amid her horde of de-animated minions.',
        '“Then Gloomhaven is truly mine,” Ka’athrash gloats when you return to the Void. His hooves stamp charcoal on the cobblestones as he looks down at you. “I’ve heard your peoples’ legends, champions,” the demon says. “And I know the reputation my kind holds in your tales: liars, tricksters, and traitors. But you will have what was promised—the truly powerful have no need for deceit, for all is theirs by right.',
        '“And besides,” he thunders, “your services are still required. The spirit of resistance still burns in this city, and you will ensure that its flame is snuffed out.”',
        'You retire to a bathhouse to wash the stench of death from your bodies. There, you find Nilba soaking its stony body in a boiling tub. “The day is won, siblings,” the Savvas says with a nod. Nilba’s clothing hangs nearby, the fine gray cloak stained brown with blood.',
        'You ask the leader of the Sect what it will do now that its plan is complete. Nilba pauses, surprised at the question. “Our work is far from over, I think,” it says finally. “Today, we have delivered Gloomhaven from annihilation, and fulfilled our master’s destiny as conqueror. But he is not content with simple rule of this city... His plan is greater still.',
        '“Now that our city has embraced its salvation, we will spread his glory to the rest of Casskia,” Nilba clacks with excitement. “Gloomhaven is the perfect place for our master’s throne...but now he must establish his kingdom.”',
        'That’s more than you had bargained for—you agreed to help the Prime Demon win Gloomhaven, but he never said anything about conquering all of Casskia.',
        'Nilba nods with a frown. “I urge you to keep your faith, siblings. Our master’s design has led us thus far to glory. There is great wisdom in serving one so mighty... and great folly in resisting him.”',
        'The Savvas smiles contentedly. “No, our work is not yet complete. We are destined for great things, siblings. And if you continue alongside me, you, too, will find greatness through his rule.”'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 30 XP.' },
        { type: 'Reputation', label: 'The Sect reputation can now be increased above 12. Gain 2 The Sect reputation.' },
        { type: 'Reputation', label: 'Lose 10 The Merchant’s Guild and 10 The Military reputation.' },
        { type: 'Achievement', label: 'Gain “Peace Through Bloodshed” and “City Rule: Demons” global achievements.' },
        { type: 'Envelope', label: 'Open envelope The Sect.' },
        { type: 'Campaign', label: 'Lock the The Merchant’s Guild and The Military 6- and 12-reputation sections on the campaign sheet by filling in their boxes without reading the corresponding sections.' },
        { type: 'Campaign', label: 'Lock Scenarios: 7, 8, 12, 16, 17, 18, 21, and 22.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 36 },
        { deck: 'city', number: 55 },
        { deck: 'city', number: 56 },
        { deck: 'road', number: 36 }
      ],
      unlocks: [
        { type: 'scenario', number: 36, label: 'Abandoned Sewers (36)' }
      ]
    },

    '58.1': {
      code: '58.1',
      title: 'Timeworn Tomb',
      sourcePage: 'Section Book p. 58',
      scenarioNumber: 34,
      category: 'scenario',
      unlockedBy: 'Scenario 34 (When door ② is opened)',
      narrative: [
        'You push through the unlocked door and arrive back at the tomb entrance. The ladder back up to safety is depressingly narrow—you’ll have to escape this hall of death one at a time.'
      ],
      rules: [
        'a is an escape hex. No more than one character may escape each round.',
        'Map tile 05-A revealed beyond door ② with escape hex a and treasure tile 60 (see Section Book p. 58 map layout).'
      ]
    },

    '58.2': {
      code: '58.2',
      title: 'Nightmare Peak',
      sourcePage: 'Section Book p. 58',
      scenarioNumber: 50,
      category: 'scenario',
      unlockedBy: 'Scenario 50 (When door ① is opened)',
      rules: [
        'Until it is opened, at initiative 73 each round, door ② performs Push 2 (Target all characters, Range 4). You may use the boss initiative order token as a reminder.',
        'Map tile 12-C revealed beyond door ① leading to door ② with location a (see Section Book p. 58 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '101.1' }
      ]
    },

    '58.3': {
      code: '58.3',
      title: 'Shadows Within',
      sourcePage: 'Section Book p. 58',
      scenarioNumber: 91,
      category: 'scenario',
      unlockedBy: 'Scenario 91 (When door ② is opened)',
      narrative: [
        'If evil has a face, it is that of the cultist at the back of this room. At your entrance, he erupts in a full-body laugh that twists his mustachioed visage into a parody of flesh.',
        'His shrill voice pierces the air: “You dare disrupt the plans of the Sin-Ra Syndicate? You are weak. It makes you supple for slaughter by your betters. I AM YOUR BETTER! I offer this city at the altar of destruction. Let it feast on you, that I may draw strength! And when it has fileted the flesh from your bones, I will unleash it on all of Gloomhaven!” He cackles, content he has already won.',
        'The Green Carapace’s voice echoes from the rafters. “Villain! You have been judged irredeemable by the light of the scarab. This day, you meet your end—govern yourself accordingly!”',
        'The battle has garnered attention from people outside the building, and you can see a few curious faces trying to peek through the windows to get a look. You’ll need to ratchet up your Green Carapace impersonation to maintain the charade.',
        'THE SIN-RA SYNDICATE? WHAT OTHER VILLAINY COULD BE BEHIND THIS?'
      ],
      rules: [
        'Any character may forgo their top or bottom action (discarding the card instead) to shout dramatic statements against evil. Keep a tally of the number of times each character does so.',
        'At the start of their turns, each character and character summon within two hexes of altar a suffers 1 damage. At the start of their turns, each monster within two hexes of altar a performs Heal 1 (self).'
      ],
      choices: [
        { label: 'When all revealed enemies are dead', targetSection: '128.1' }
      ]
    }
  });
})();
