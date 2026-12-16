/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 09: Pages 79–88, §§ 79.1–88.1)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 79–88.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '79.1': {
      code: '79.1',
      title: 'Secluded Valley',
      sourcePage: 'Section Book p. 79',
      scenarioNumber: 42,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 42 (Secluded Valley) — when the first wheel is destroyed (§ 83.4)',
      narrative: [],
      rules: [
        'Spawn one Stone Construct and two City Guards at (a). They are all normal for two characters, the Guards are elite and the Construct is normal for three characters, and they are all elite for four characters.',
        'Section Links: Return to § 83.4 to reference its special rules, if necessary.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Return to reference special rules, if necessary', targetSection: '83.4' }
      ]
    },

    '79.2': {
      code: '79.2',
      title: 'Void Unlock',
      sourcePage: 'Section Book p. 79',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: 'Campaign progression (Void Unlock)',
      narrative: [
        'It’s time. You cleansed the Eye of the Elements, cutting the Gloom off from its source of power. You rid the world of the creatures that spread the Gloom’s corruption, destroying its grip on this plane. The web has been broken, and now the spider is backed into its only remaining shelter: the Void.',
        'The deadly field of corrupted sand has been a scar on Gloomhaven since before the city’s founding, but now in the Gloom’s final hour, the silent, placid field has risen into a violent storm—an impassable pillar of swirling corruption that reaches into the sky, threatening obliteration to any who approach. Even still, you’re nearly prepared to enter the vicious tornado and finally bring an end to the Gloom.',
        'You gather with leaders of the various factions within Gloomhaven to finalize your plans. “Are you ready?” Hail asks. “You’re going to need all the allies you can get on this little adventure.”',
        '“Well, if necessary, our darling First Shield is quite adept at encouraging Gloomhaven’s poor to ‘volunteer’ for duty,” Demitri Cass, leader of the Merchant’s Guild, smirks at Harmon.',
        '“Many have volunteered on their own, Cass,” Harmon growls, then addresses the rest of you, “The initial strike will be the most difficult—and the most costly,” they say with grim resolve.',
        '“The Gloom will not hold back, and neither can we,” a Savvas approaches and throws back its hood. Nilba, the leader of the Sect, shares a respectful nod with Harmon—an alliance of necessity. “The Gloom is trapped, for now, within the Void. If there is anything more you must do in order to prepare yourselves, do it now, as I doubt there will be an opportunity to retreat.',
        '“When you’re ready, give the signal, and let the final battle for Gloomhaven commence.”'
      ],
      rules: [],
      rewards: [
        { type: 'Scenario', label: 'New Scenario: The Void (54)' }
      ],
      unlocks: [
        { type: 'scenario', number: 54, label: 'The Void (54)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '79.3': {
      code: '79.3',
      title: 'R-55 Resolution',
      sourcePage: 'Section Book p. 79',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'Road Event R-55',
      narrative: [
        'The earth parts, and out flows a stream of exoskeletons—thousands of insects seeing the light of the sun for the first time. Their slumber has ended. An impossible number of chittering bugs flow around you, inspecting you, touching and confirming your presence. Satisfied, the hive parts and disappears into the undergrowth. They have left you knowledge of something, formerly forgotten, from the invisible world underfoot...'
      ],
      rules: [],
      rewards: [
        { type: 'Item Design', label: 'Gain 1 random item design.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '79.4': {
      code: '79.4',
      title: 'Alchemy Lab',
      sourcePage: 'Section Book p. 79',
      scenarioNumber: 62,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 62 (Alchemy Lab)',
      narrative: [],
      rules: [
        'Map layout only — place the revealed Goal room tile (3-20) and monsters/overlays as shown on Section Book p. 79.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '79.5': {
      code: '79.5',
      title: 'Puzzle Book Page 8 Solve',
      sourcePage: 'Section Book p. 79',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: 'Puzzle Book Page 8',
      narrative: [
        'The wooden flute hums quietly with vibrations as you carefully place it in front of Dominic. His eyes go wide with wonder.',
        '“I can hear it,” he says. “This instrument echoes the voice of something powerful and divine...” Dominic for once seems to be at a loss for words as he listens intently to the hum.',
        '“The divine is such a strange thing,” he eventually whispers. “Take the Oak, for instance. Most people think that it protected the humans, and that protection brought belief and worship, but I think the opposite. I think it started as just a big tree, but because people believed in it and worshipped it, all that energy directed into it is what gave it power in the first place.',
        '“Belief creates power, not the other way around. And you say the voice that inhabits this has been lying dormant under the Copperneck Mountains for thousands of years? To be forgotten for so long and still hold this power... it must have been quite something in its day...”',
        'Dominic shakes his head, as if waking from a trance. “Well, either way, it still had the power to activate the instrument, so that’s one more problem solved.”'
      ],
      rules: [],
      rewards: [
        { type: 'Achievement', label: 'Gain one “Activating the Device” Global achievement. If this is your sixth “Activating the Device” global achievement, read § 97.1.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If this is your sixth “Activating the Device” global achievement', targetSection: '97.1' }
      ]
    },

    '80.1': {
      code: '80.1',
      title: 'Deep Ruins',
      sourcePage: 'Section Book p. 80',
      scenarioNumber: 37,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 37 (Deep Ruins)',
      narrative: [
        'You smash your way through the room and find corridors heading off to your left and right. You hear the alarm ringing from both directions—if you want to shut it off, you’ll have to split up.'
      ],
      rules: [
        'Place the revealed room tile (12-D) and monsters/overlays as shown on Section Book p. 80.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '80.2': {
      code: '80.2',
      title: 'Underwater Lagoon',
      sourcePage: 'Section Book p. 80',
      scenarioNumber: 70,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 70 (Underwater Lagoon)',
      narrative: [],
      rules: [
        'Map layout only — place the revealed room tile (15-B) and monsters/overlays as shown on Section Book p. 80 (contains treasure chest 31).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '80.3': {
      code: '80.3',
      title: 'Chasing Secrets — Conclusion',
      sourcePage: 'Section Book p. 80',
      scenarioNumber: 43,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 43 (Chasing Secrets) completion',
      narrative: [
        'That evening at the Vigil stronghold, Candlekeeper Olenna Trice gathers her troops around a large fire and raises her hand, beginning the ritual called the Sharing of Knowledge.',
        '“The Vigil guards the knowledge of the Enemy. But humans are mortal, and the lore we keep must never be lost. Tonight, we ensure that knowledge survives our deaths. While light still burns, we keep our watch—.”',
        'The congregation completes the oath: “—The smallest flame defeats the dark.”',
        'One by one, the Vigil troops rise and relate to each other the knowledge the Vigil has hoarded for centuries:',
        '“The Enemy is chained to its master. It cannot be killed until its chain is unmade.”',
        '“The Enemy anchored the chain to our realm with the power it bound in the Eye.”',
        '“The binding will break if the Eye is reattuned with a ritual performed at a shrine. We’ve looked, but we don’t know where that temple lies—though we have found the Rite to Unbind.”',
        '“Hold,” Olenna interrupts the proceedings. “That’s enough. Warriors, you have your answers. To release the Eye’s true power, you must perform this ritual. We will give you the incantation, but we cannot show you the way to the temple. Now go—our duty is done.',
        '“And this does not make us allies,” the Candlekeeper says. “When you fall before the Enemy, the Vigil will claim our destiny as purifiers of the world.”',
        'As you leave, you catch sight of a map stuffed into a pile of books, bearing a handwritten note that reads “Place of power?”. You slip the map into your pack. While you search for that temple, you might as well take a look at this other place too.'
      ],
      rules: [],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'Side Scenario', label: 'Draw one random side scenario.' },
        { type: 'Achievement', label: 'Gain “The Candle Kept” global achievement.' },
        { type: 'Scenario', label: 'If Wetlands Ambush (40) is complete: New Scenario: Temple of the Elements (44)' }
      ],
      unlocks: [
        { type: 'scenario', number: 44, label: 'Temple of the Elements (44) — if Wetlands Ambush (40) is complete' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '80.4': {
      code: '80.4',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 80',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'Road Event R-10',
      narrative: [
        'At the touch of the center button, you see flashes of images in the pulsing light of the console: every person who has ever touched these controls and felt the sting of failure flipping past, one after another across time. You see your past selves, your own injuries, then the images coalesce faster and faster into a single form, leaving you staring at yourself in the reflection of the metal display.',
        '“Time synchronization complete. Welcome, Qualco.”',
        'The cache gives a depressurizing hiss as the metal cover slowly rises. As it approaches halfway open, it starts to make a low rumble before finally coming to an abrupt stop with a terrible grinding noise. Peering beyond the entryway, which is just shy of comfortably-sized, you can make out a tunnel cutting through the mountainside.',
        'You toss a torch into the shaft, only to see the edges of the light lapping at nothingness. The tunnel stretches much deeper into the mountainside than should be possible.',
        'One more mystery to explore.'
      ],
      rules: [],
      rewards: [
        { type: 'Scenario', label: 'New Scenario: Chronal Anchor (92)' }
      ],
      unlocks: [
        { type: 'scenario', number: 92, label: 'Chronal Anchor (92)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '81.1': {
      code: '81.1',
      title: 'Vibrant Grotto',
      sourcePage: 'Section Book p. 81',
      scenarioNumber: 39,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 39 (Vibrant Grotto)',
      narrative: [],
      rules: [
        'Map layout only — place the revealed Goal room tile and monsters/overlays as shown on Section Book p. 81.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '81.2': {
      code: '81.2',
      title: 'C-99 Solo Resolution',
      sourcePage: 'Section Book p. 81',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event C-99 (Solo Resolution)',
      narrative: [],
      rules: [
        'Select C+2 of your ability cards for one of your characters—this will be the character you are playing directly. Shuffle any other characters’ ability card decks and create a pile of C+2 ability cards for each of them. Start a pile in the center of the table by playing the lowest initiative ability card from the character you are playing directly. You may choose to continue playing initiative cards in ascending order from the character you are playing directly, or you may choose to add the top card of the other characters’ shuffled ability decks to the pile in the center of the table. If the card added is lower than the initiative of the ability card on the top of the stack, discard it. Otherwise, continue adding cards from the character you are directly controlling or the shuffled decks until you have either discarded or successfully added all cards in the center pile. Then, flip the event card.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '81.3': {
      code: '81.3',
      title: 'C-33 Resolution',
      sourcePage: 'Section Book p. 81',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event C-33',
      narrative: [
        'If you selected the man with the beard: You call for the guards and they quickly apprehend the bearded man. The woman who was robbed is ecstatic that you were able to recover her purse and gives you a handsome tip for your observation skills. It’s off to the Ghost Fortress for the thief.',
        'OTHERWISE: You call out for the guards to grab who you believe stole the purse, but a thorough and embarrassing search reveals the purse is nowhere to be found. The real culprit must have slipped away in the commotion. You apologize to both the town guard and the woman who was robbed.'
      ],
      rules: [],
      rewards: [
        { type: 'Gold', label: 'If you selected the man with the beard: Gain 15 collective gold.' },
        { type: 'Reputation', label: 'OTHERWISE: Lose 1 reputation.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '81.4': {
      code: '81.4',
      title: 'Shadows Within — Conclusion',
      sourcePage: 'Section Book p. 81',
      scenarioNumber: 91,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 91 (Shadows Within) completion',
      narrative: [
        'With the last of them downed, you make a hasty exit. The demon explodes in a gout of brimstone, igniting the fat dripping off the altar. Black smoke chokes the air but gives you excellent cover to get away as the building burns. A crowd has gathered outside—they must have seen some of your handiwork from the windows...but hopefully not too clearly.',
        'A few onlookers are beginning to take notice of you when the headline story appears: the Green Carapace, heroically standing atop the roof, lit only by flames of the burning building. It addresses the crowd:',
        '“Citizens! The Green Carapace has not abandoned you. When evil engulfs the hearts of our populace, I will be there to banish its wayward ways. When the foes of honor dig their daggers into the wavering wretched, I will be the bulwark of valiance.” The fire licks at the vigilante’s armor, casting dramatic shadows that reach as far as the eye can see.',
        '“And, to those who would do harm to Gloomhaven or its people, hear me: I will find you. You will nevermore sleep a peaceful night, for someday soon, you will not greet the morning... instead, you will be roused by the verdant light of the scarab...',
        'AND. YOU. WILL. BURN.”',
        'With that, the Green Carapace fires its Harrow Hook into the darkness and is gone.'
      ],
      rules: [
        'A HERO’S REWARD! The character or characters who shouted at villainy the most gain 1 checkmark.',
        'Tally a number of points according to the following:',
        '• If someone brought “Harrow Hook” [145] into the scenario: +3 points',
        '• If you shouted at villainy: +1 point for every 3 times you collectively shouted',
        '• If you have trait HARROWER: +1 point',
        '• If you have trait NIMBLE: +1 point',
        '• If you have trait OUTCAST: +1 point',
        '• If you have trait INTIMIDATING: +1 point',
        '• If you have trait CARAPACE COMBAT: +2 points',
        '• If you have trait CHAOTIC: -1 point',
        '• If you have trait HERO: -1 point (you’re too recognizable)',
        '• If one or more characters exhausted during the scenario: -1 point',
        'If you collectively have five or more points, read § 115.5. Otherwise, read § 116.6.'
      ],
      rewards: [
        { type: 'Checkmark', label: 'The character or characters who shouted at villainy the most gain 1 checkmark.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If you collectively have five or more points', targetSection: '115.5' },
        { label: 'Otherwise', targetSection: '116.6' }
      ]
    },

    '81.5': {
      code: '81.5',
      title: 'Savvas Armory — Conclusion',
      sourcePage: 'Section Book p. 81',
      scenarioNumber: 32,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 32 (Savvas Armory) completion',
      narrative: [
        '“Well done, my liberators,” the Voice whispers, “There is but one vessel left... we are so very close.” Another vision flashes through your thoughts—your next destination.'
      ],
      rules: [],
      rewards: [
        { type: 'Scenario', label: 'New Scenario: Ancient Defense Network (33)' }
      ],
      unlocks: [
        { type: 'scenario', number: 33, label: 'Ancient Defense Network (33)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '82.1': {
      code: '82.1',
      title: 'Implement of Light',
      sourcePage: 'Section Book p. 82',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Personal Quest — Implement of Light',
      narrative: [
        'Darkness is just the absence of light, and when you fill every corner of the world with your radiance, only then will there be nothing left to fight. You’ve done admirable work here in Gloomhaven, but other light-deprived corners of the world need your shining guidance as well. It is time to travel on and continue spreading the light where it is needed.'
      ],
      rules: [],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Sunkeeper.' },
        { type: 'Retirement', label: 'The character with the “Implement of Light” personal quest retires during the next city phase.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '82.2': {
      code: '82.2',
      title: 'The Gloom — Conclusion',
      sourcePage: 'Section Book p. 82',
      scenarioNumber: 56,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 56 (The Gloom) completion',
      narrative: [
        'Two swords fall to the ground with a sharp ring. The din of battle ceases as the Gloom’s minions collapse.',
        '“You...did it,” the Gloom’s broken body crumples onto its back, unmoving and unseeing, but still its bloody lips move with a battered human voice—Bastian’s voice. “Finally, after so long...we can die.” A sputtering sob. “I am...so...sorry.” The Gloom’s mouth goes slack, its last vestige of consciousness dispersing into the infinite planes.',
        'All is quiet—only the moans of the wounded pierce the silence.',
        'And then the Gloom rises again. Its savaged body still hangs limp in death, but it floats up from the ground as if held by invisible strings.',
        'A new voice emits from the dangling corpse, though its corrupted lips and jaw remain slack. You cannot comprehend the words, but you understand the intent. The corruptive influence at the heart of the Gloom is laughing. And promising its return. The horrible voice quickly fades, and as it does, the tortured body of the Gloom spasms, breaks, and slams into the ground like a discarded toy.',
        'The cavern falls still. You lead a column of your allies back up the long staircase, carrying those who can’t walk. You resolve to return and retrieve the dead as well—no mortal deserves to rest forever in that cursed place.',
        'Daylight spills through the top of the stairwell, and you emerge to see a bright, clear sky. The swirling black vortex above the Void has dispersed. The scar will live forever on Gloomhaven’s face, but in defeating the Gloom, you’ve healed the wound.',
        'The medical tents in the town square are overwhelmed with survivors, but still you pick your way back to a thin bedroll where a barely conscious Hail rests.',
        '“He’s gone,” she says, smiling weakly. “Thank you.',
        '“And don’t lose sleep over the corruption’s empty threats,” Hail reassures you. “We’ve cut its connection to this plane, so let it go bother some place else for once.”',
        'When you emerge from the tent, a heroes’ welcome greets you. Cheers ring like bells throughout Gloomhaven—a new age for the city, finally free of the creeping influence of the Gloom.',
        'You feel a deep post-battle weariness sink in, so you push your way through the crowds, leading an impromptu parade back to the Boiler’s District and the warm comfort of your favorite haunt: the Sleeping Lion Inn.',
        'The heavy door swings shut behind you, muting the songs of celebration as you collapse into a corner booth and order heaps of food to fill your bellies. After all, even though Gloomhaven is changed forever, one thing remains true:',
        'Everyone needs to eat.'
      ],
      rules: [],
      rewards: [
        { type: 'Achievement', label: 'Gain “End of Gloom” global achievement.' },
        { type: 'Prosperity', label: 'Gain 5 Prosperity.' },
        { type: 'XP', label: 'Each character gains 50 experience.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '82.3': {
      code: '82.3',
      title: 'Ancient Defense Network',
      sourcePage: 'Section Book p. 82',
      scenarioNumber: 33,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 33 (Ancient Defense Network)',
      narrative: [],
      rules: [
        'Map layout only — place the revealed room tile (13-A) and monsters/overlays as shown on Section Book p. 82.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '82.4': {
      code: '82.4',
      title: 'Windswept Highlands',
      sourcePage: 'Section Book p. 82',
      scenarioNumber: 74,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 74 (Windswept Highlands)',
      narrative: [],
      rules: [
        'Map layout only — place the revealed room tile (01-D) and monsters/overlays as shown on Section Book p. 82.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '82.5': {
      code: '82.5',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 82',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'Road Event R-10',
      narrative: [
        'The voice rings out in your head. “The red crystal is pressed fifth, and is the last crystal pressed!”',
        'A klaxon begins to blare. The system rumbles with a grinding crunch, and, without warning, it feels as though someone pressed a heavy boot on your spine, knocking you painfully to the floor. When you get your senses back about you, there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rules: [],
      rewards: [
        { type: 'Scenario Effect', label: 'Each character starts the next scenario with Suffer 2 damage and Wound.' },
        { type: 'Event', label: 'Return the event to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '83.1': {
      code: '83.1',
      title: 'Fading Lighthouse',
      sourcePage: 'Section Book p. 83',
      scenarioNumber: 63,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 63 (Fading Lighthouse)',
      narrative: [],
      rules: [
        'Place the revealed Goal room tile (3-10) and monsters/overlays as shown on Section Book p. 83.',
        'Section Links: When door (2) is opened, read § 66.3.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door (2) is opened', targetSection: '66.3' }
      ]
    },

    '83.2': {
      code: '83.2',
      title: 'Vibrant Grotto',
      sourcePage: 'Section Book p. 83',
      scenarioNumber: 39,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 39 (Vibrant Grotto)',
      narrative: [],
      rules: [
        'Map layout only — place the revealed Goal room tiles (07-C, H-20) and monsters/overlays as shown on Section Book p. 83.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '83.3': {
      code: '83.3',
      title: 'Military Reputation 9',
      sourcePage: 'Section Book p. 83',
      scenarioNumber: null,
      category: 'reputation',
      isConclusion: false,
      unlockedBy: 'Military Reputation reaches 9',
      narrative: [],
      rules: [],
      rewards: [
        { type: 'Event', label: 'Add event C-47 to the city deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 47 }
      ],
      eventsRemoved: [],
      choices: []
    },

    '83.4': {
      code: '83.4',
      title: 'Secluded Valley',
      sourcePage: 'Section Book p. 83',
      scenarioNumber: 42,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 42 (Secluded Valley)',
      narrative: [],
      rules: [
        'The wagon (a) is represented by the bookshelf obstacle and the two wheel objectives. Each wheel has (4+L)xC hit points, is an enemy to you and an ally to all monsters. At the start of each round, the wagon moves X hexes to the right, where X is the number of remaining wheels. If a wheel moves off of the map, the scenario is lost. If the wagon enters a hex containing a figure, the figure suffers hazardous terrain damage and is relocated to the closest empty hex. If the wagon enters a hex containing a non-corridor overlay tile, destroy that overlay tile.',
        'Set the round tracker to 1. At the start of the sixth round, spawn one Stone Construct and two Hounds at (b). They are all normal for two characters, the Construct is elite and the Hounds are normal for three characters, and they are all elite for four characters.',
        'Section Links: When the first wheel is destroyed, read § 79.1.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When the first wheel is destroyed', targetSection: '79.1' }
      ]
    },

    '84.1': {
      code: '84.1',
      title: 'Vibrant Grotto',
      sourcePage: 'Section Book p. 84',
      scenarioNumber: 39,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 39 (Vibrant Grotto)',
      narrative: [],
      rules: [
        'Map layout only — place the revealed Goal room tile (01-D) and monsters/overlays as shown on Section Book p. 84.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '84.2': {
      code: '84.2',
      title: 'Plane of Night — Conclusion',
      sourcePage: 'Section Book p. 84',
      scenarioNumber: 45,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 45 (Plane of Night) completion',
      narrative: [
        'As you sever the last of the writhing cords, the chain of darkness retreats violently into the sky, whipping around like a snapped rope.',
        'The cave shudders and begins to collapse around you, but just as panic sets in, you’re yanked through a portal and back into the Crooked Bone. Hail stands wide-eyed before you as the last of the purple-black smoke dissipates. “Wow, that connection receded much more quickly than I anticipated,” she says. “Lucky for you, I’m quick with portals.”',
        'The enchanter rolls the Eye of the Elements out of the censer. “Well, the attunement has certainly been severed, so...good work.”',
        'Her brow furrows. “But let me tell you the interesting part. When you broke the connection to the Plane of Night, the link through the Eye was cut...but it didn’t disappear.',
        '“Do you know anything about stars and gravitational forces?” Hail looks at you expectantly, but you just blink.',
        '“Ugh, fine,” she sighs. “There’s a network of corrupted energy on this plane, and I guess it’s kind of like a spider web. We cut it free from its anchor, but it’s still floating around, being bad news. At the center of this web is the Gloom. If we want to weaken it further, we’ve gotta keep cutting the strands.”',
        'Hail spreads a map on a table. “When the connection was severed, I felt a powerful tug toward three other points,” she says, marking three locations outside of Gloomhaven. “One in the Coppernecks, (48) another in the Dagger Forest, (47) and this one, deep beneath the surface of the Misty Sea.” (46) She draws lines between each point. “These places aren’t connected to the Plane of Night anymore, but it seems they’re still connected to each other—and to the Gloom.”',
        'The enchanter stares at the map briefly in silence. “I think, if we want to catch the spider...” she sighs, clearly regretting having to retreat back to this metaphor, “we have to break its web.”'
      ],
      rules: [],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'Achievement', label: 'Gain “The Darkness Retreats” global achievement.' },
        { type: 'Envelope', label: 'Open envelope Lamp.' },
        { type: 'Scenario', label: 'New Scenarios: Drake Nest (38), Doom Trench (46), Slave Pens (47), Treacherous Divide (48)' }
      ],
      unlocks: [
        { type: 'scenario', number: 38, label: 'Drake Nest (38)' },
        { type: 'scenario', number: 46, label: 'Doom Trench (46)' },
        { type: 'scenario', number: 47, label: 'Slave Pens (47)' },
        { type: 'scenario', number: 48, label: 'Treacherous Divide (48)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '84.3': {
      code: '84.3',
      title: 'C-42 Resolution',
      sourcePage: 'Section Book p. 84',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event C-42',
      narrative: [
        'She pulls every last coin out of her purse, thanking you profusely. The rest of the evening goes quietly, and you finally head home well after the wedding bells ring.',
        'The next morning you read a very detailed account of the goings-on in the wedding in the gossip section of the Haven Herald. Seems like someone had a first-hand view of what should have been a very exclusive event. Probably just a coincidence.'
      ],
      rules: [],
      rewards: [
        { type: 'Gold', label: 'Gain 30 collective gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '84.4': {
      code: '84.4',
      title: 'Well of the Unfortunate',
      sourcePage: 'Section Book p. 84',
      scenarioNumber: 72,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 72 (Well of the Unfortunate)',
      narrative: [],
      rules: [
        'Place the revealed room tile (02-B) and monsters/overlays as shown on Section Book p. 84.',
        'Section Links: Whenever a character ends their turn occupying pressure plate (b), read § 78.4.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Whenever a character ends their turn occupying pressure plate (b)', targetSection: '78.4' }
      ]
    },

    '84.5': {
      code: '84.5',
      title: 'Timeworn Tomb',
      sourcePage: 'Section Book p. 84',
      scenarioNumber: 34,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 34 (Timeworn Tomb)',
      narrative: [
        'You break out of the main room into an antechamber teeming with the reanimated corpses of those entombed here long ago. The door back to the surface slams shut behind you—you’re cut off. You look around to hide from the guns and the grasping undead. There’s no other way out; you need to find a way to re-open that door.'
      ],
      rules: [
        'Door (2) is locked.',
        'Place the revealed room tile (13-B) and monsters/overlays as shown on Section Book p. 84.',
        'Section Links: When any character ends their turn occupying pressure plate (b), read § 35.4.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When any character ends their turn occupying pressure plate (b)', targetSection: '35.4' }
      ]
    },

    '85.1': {
      code: '85.1',
      title: 'Bandit’s Wood',
      sourcePage: 'Section Book p. 85',
      scenarioNumber: 60,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 60 (Bandit’s Wood)',
      narrative: [],
      rules: [
        'Place the revealed room tiles (05-C, 3-20) and monsters/overlays as shown on Section Book p. 85.',
        'Section Links: When door (2) is opened, read § 56.2.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door (2) is opened', targetSection: '56.2' }
      ]
    },

    '85.2': {
      code: '85.2',
      title: 'Wetlands Ambush',
      sourcePage: 'Section Book p. 85',
      scenarioNumber: 40,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 40 (Wetlands Ambush)',
      narrative: [
        'You feel a sudden rush of heat as a nearby tree is abruptly engulfed in flames. The remaining Savvas must be close by, trying to burn you out.'
      ],
      rules: [
        'Replace tree (e) with three 1-hex hot coals tiles (hazardous terrain).',
        'Remove all water tiles on tile 13-B.',
        'Unlock door (2).',
        'Section Links: When door (2) is opened, read § 68.1.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door (2) is opened', targetSection: '68.1' }
      ]
    },

    '85.3': {
      code: '85.3',
      title: 'Puzzle Book',
      sourcePage: 'Section Book p. 85',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: 'Puzzle Book Page 15 Solve (§ 87.2)',
      narrative: [
        'You once again find Dominic at a loss for words as you explain the appearance of the Bladeswarm, your new ally in the battle.',
        '“Just marvelous!” He smiles. “I’m so glad I could help you get to the bottom of those markings on your sword. To think! It belonged to some long-dormant Harrower resting deep underground.”',
        'He takes a few more seconds to marvel at how things turned out, then his face reverts to normal and he’s on to the next problem, pulling out a thick tome of red leather.',
        '“Do you remember how I was telling you about the Demon War and wanting to find a Valrath account of it?” He frowns when you don’t respond. “Well, no matter, because here it is!” He slaps the book.',
        '“It’s just fascinating,” Dominic begins, launching into another lecture. “The two largest armies the war had yet seen were preparing to destroy each other, and then, suddenly, a peace treaty!',
        '“Well, it turns out, according to the Valrath, that an Aesther appeared before the two commanders and convinced them to stop fighting. An Aesther! Can you believe it?”',
        'You can believe it, but you let him continue the story. “The Aesther took the commanders on a journey far to the northeast, over the Watcher Mountains, to the ruins of an ancient city. There, he told them a story of the Upheaval and how both nations were being manipulated by a great evil. When the story was finished, the two commanders made peace on the spot.',
        '“The Valraths renounced their warring, expansionist heritage and worked with the humans to build a relationship of trust and commerce. And many generations after the war was over, the descendants of those commanders began work constructing a new city as a monument to the treaty—a city built on the very spot where the Aesther told his tale: Gloomhaven.”',
        'Dominic ends with a flourish, and you have to admit it is a pretty compelling story.',
        '“But you see where my problem lies, right?” He continues. “What was the Upheaval? And what is this great evil manipulating them? Is it still around, trying to bring about other wars? I try to find answers to one question, and ten more questions pop up!”',
        'Dominic sighs with exasperation and slumps into his chair. “And I haven’t even told you the worst part. There’s only one place where I’m going to find my answers, and it’s just impossible...”',
        'After a little coaxing, you finally get it out of him.',
        '“The Vigil,” he pouts. “Those jackbooted thugs apparently have their hands on the only copy in the region of something called “The Codex of Directives”.',
        'Dominic rubs his temples and takes a deep breath. “You see, the Codex of Directives is something issued to the highest official in all major cities and contains all sorts of information that those higher ups don’t want us common folk knowing about, including information on this “Upheaval”.',
        '“Well, the Vigil took the book from the military while they were in power for ‘safekeeping’ and never gave it back. Sure, the powers that be would like it back—that’s how I heard about it—but the book is hidden inside the main Vigil compound in the city—the Vault of Secrets—and is virtually impenetrable...”',
        'Dominic shakes his head. “To think, all the answers are right in this very city, but we can’t reach them...” The library is silent for a long while, until another word quietly escapes Dominic’s lips: “...unless.”',
        'He jumps up from his chair. “You lot can handle anything, right? I mean, you figured out what all that ancient text meant and summoned an ancient bug warrior! What is a little old vault to you? What do you think? You want to raid the Vigil stronghold and get me that book?”'
      ],
      rules: [],
      rewards: [
        { type: 'Scenario', label: 'New Scenario: Vault of Secrets (78)' }
      ],
      unlocks: [
        { type: 'scenario', number: 78, label: 'Vault of Secrets (78)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '86.1': {
      code: '86.1',
      title: 'Vibrant Grotto — Conclusion',
      sourcePage: 'Section Book p. 86',
      scenarioNumber: 39,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 39 (Vibrant Grotto) completion',
      narrative: [
        'You pull up another bush and hack away at its root. The grotto still isn’t safe, but with your packs now full of biteroot, you retreat to the Stone Road and back to the Crooked Bone.',
        'A grumpy shout greets you from the back of the pub. “The tavern’s closed, in case you can’t tell,” Hail emerges from between two bookshelves. “Oh, it’s you,” she states flatly, then brightens. “Oh, right! Scrying. Okay, hand over the root...It’s time to find this orb’s partner.”',
        'You give her the packs full of biteroot, and she disappears up the stairs to her workshop. You hear a faint clanging sound coming from the floor above you, punctuated by explosions.',
        'After a while, Hail appears before you holding a parchment map covered in thick, gooey biteroot paste. “Here we go!” she says, “But just so you know: elemental attunements usually require specific rituals. Even once we find this place, I won’t know what to do there unless we can also find instructions for a ritual to unlock the Eye’s power.',
        '“When you’re ready, I’ll come with you. And...” she nods nervously, “...and on the way, I’ll tell you what I can about the Gloom.”'
      ],
      rules: [],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'Scenario', label: 'New Scenario: Wetlands Ambush (40)' }
      ],
      unlocks: [
        { type: 'scenario', number: 40, label: 'Wetlands Ambush (40)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '86.2': {
      code: '86.2',
      title: 'Chasing Secrets',
      sourcePage: 'Section Book p. 86',
      scenarioNumber: 43,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 43 (Chasing Secrets)',
      narrative: [],
      rules: [
        'Shuffle numbered tokens (1)–(6) face-down. These represent Candlekeeper Trice’s scrolls. At the start of each round, flip over two of these tokens. If you ever need to flip a token and there are none face-down, first flip over all face-up tokens and shuffle them face-down. Candlekeeper Trice then performs the two abilities from the following list corresponding to the tokens flipped:',
        '(1) Regenerate, Ward, Strengthen, Bless (self)',
        '(2) Whenever a character is attacked this round, they must discard one card from their hand, if able. Muddle (Target all).',
        '(3) Teleport the furthest character to the hex occupied by the nearest character and simultaneously teleport the nearest character to the hex occupied by the furthest character.',
        '(4) Shield 2 (self) [Round Bonus]',
        '(5) Whenever Candlekeeper Trice is attacked this round, the attacker gains Brittle. If the attacker already has Brittle, they suffer hazardous terrain damage instead.',
        '(6) All monsters except Candlekeeper Trice add +2 Move to their move abilities this round.',
        'Place the revealed room tiles (13-D, 13-E) and monsters/overlays as shown on Section Book p. 86.',
        'Section Links: When Candlekeeper Trice is defeated, read § 59.3.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When Candlekeeper Trice is defeated', targetSection: '59.3' }
      ]
    },

    '86.3': {
      code: '86.3',
      title: 'Chronal Anchor',
      sourcePage: 'Section Book p. 86',
      scenarioNumber: 92,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 92 (Chronal Anchor)',
      narrative: [],
      rules: [
        'Place one corridor tile in the (a) hexes.',
        'Place the revealed room tile (01-C) and monsters/overlays as shown on Section Book p. 86.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '86.4': {
      code: '86.4',
      title: 'Sunken Vessel',
      sourcePage: 'Section Book p. 86',
      scenarioNumber: 68,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 68 (Sunken Vessel)',
      narrative: [],
      rules: [
        'Map layout only — place the revealed room tile (3-20) and monsters/overlays as shown on Section Book p. 86 (contains treasure chest 67).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '86.5': {
      code: '86.5',
      title: 'Tinkerer Retires',
      sourcePage: 'Section Book p. 86',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Tinkerer retires',
      narrative: [
        'Your Quatryl friend has long had inventions rattling around in their mind, and with their objectives complete, it’s finally time to put them to practice. Perhaps you will be able to test their efficacy on the battlefield someday!'
      ],
      rules: [],
      rewards: [
        { type: 'Event', label: 'Add events C-98 and C-99 to the city deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 98 },
        { deck: 'city', number: 99 }
      ],
      eventsRemoved: [],
      choices: []
    },

    '87.1': {
      code: '87.1',
      title: 'A Friend in Need',
      sourcePage: 'Section Book p. 87',
      scenarioNumber: 66,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 66 (A Friend in Need)',
      narrative: [],
      rules: [
        'Spawn one Bandit Scout and one Hound at (a). They are both normal for two characters, the Hound is elite and the Scout is normal for three characters, and they are both elite for four characters.',
        'Place the revealed room tile (02-E) and monsters/overlays as shown on Section Book p. 87 (contains treasure chest 48).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '87.2': {
      code: '87.2',
      title: 'Puzzle Book Page 15 Solve',
      sourcePage: 'Section Book p. 87',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: 'Puzzle Book Page 15',
      narrative: [
        'You hold up the Sword of Sands and speak the word. Immediately, the ground trembles. You feel something deep within the earth awaken. And then, before you, a massive cloud of sand and insects swirls in a chaotic cyclone. Bits of armor and strange blades materialize, and everything comes together to form the imposing figure of a Harrower, ancient and terrifying.',
        'It takes the sword from your hand and bows its eerie amorphous form. You can only hope that this creature is on your side and here to help.'
      ],
      rules: [],
      rewards: [
        { type: 'Envelope', label: 'Open envelope Bladeswarm.' },
        { type: 'Section', label: 'Read § 85.3.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Continue', targetSection: '85.3' }
      ]
    },

    '87.3': {
      code: '87.3',
      title: 'Lost Temple — Conclusion',
      sourcePage: 'Section Book p. 87',
      scenarioNumber: 80,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 80 (Lost Temple) completion',
      narrative: [
        'Shaking off the Savvas’ influence, you manage to momentarily weaken it enough to bring it to its knees. “My power wanes, but it will grow strong yet again. Corruption... is... inevitable!”',
        'Thinking about how Savvas channel their power through their cores, it’s clear there’s only one way to defeat this monster permanently.',
        'Steadying yourself, you thrust your hand into its chest, grasp, and yank the bloodied heart out of the Savvas. It screams in agony as it crumples to the floor. Red mist gushes from its wounds and dissipates into the air. Soon, all that’s left is a pile of lifeless rock.',
        'The glowing crimson heart in your hand stops beating and dims. You watch in fascination as it petrifies into cold, dead obsidian.',
        'You return to Gloomhaven to debrief Ka’athrash about their lieutenant’s betrayal.',
        'Ka’athrash’s horned head looks to the ceiling as he sighs. “Foolish mortals will be the end of me. Well, I suppose you’ve done me yet another favor—you culled the weak from my ranks and eliminated a new existential threat to my seat of power at the same time.”',
        'The Prime Demon stomps in satisfaction. “Once again, you’ve proven yourself amongst the more invaluable inhabitants of this plane, and that deserves significant recognition.”'
      ],
      rules: [],
      rewards: [
        { type: 'Prosperity', label: 'Gain 2 Prosperity.' },
        { type: 'Item', label: 'Gain “Heart of the Betrayer” [133].' },
        { type: 'Enhancement', label: 'Each character gains 100 gold that must be immediately spent on enhancements (any of this gold not spent on enhancements is lost). Enhancements purchased with this gold may only be those discounted by the Demon ruling bonus.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    '87.4': {
      code: '87.4',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 87',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event C-28',
      narrative: [
        '“Yes, fine! Just be careful where you step!” Caddmia, Buzar’s personal secretary, is attempting to wrangle some remaining disparate parts of Buzar into an ornate vase. She exasperatedly recalls her encounter with the Green Carapace as she rushes about the room.',
        '“The first time I set foot in your city was two weeks ago, and one of the few customs we have come to appreciate is breakfast. That vigilante was already in the room when Buzar and I returned from our meal. To the extent a Harrower could show surprise, they looked alarmed that we’d entered the room. I saw them carrying the chest of star iron, and I adopted a defensive posture.” She speaks matter-of-factly, her Orchid memory bordering on eidetic.',
        '“I trained for nearly a century in Ba’on-reed—while I will not claim to be an expert in physical combat as some other Orchids are, I can be formidable in my own right. The Green Carapace is skilled, but it was clear they were not familiar with the arts of the Eastern Continent. I got in two body blows, then landed a hit against their gauntlet that shattered the armor.” She points to a cracked armored glove discarded by the window. “After that hit, they ignited some kind of noxious gas and fled with the star iron. It is likely an axenut derivative, as Buzar fell to pieces. To be frank, I’m not sure how the Green Carapace avoided the effects—in small doses, axenut can be enticing to Harrowers, but in any large quantity, they wind up like... this.” She gestures to the room at large, still crawling with the bits and pieces of the diplomat Buzar.',
        'You pick up the discarded gauntlet, and it shimmers metallic green in your hands. Sure enough, a crack runs the length—the impact must have been significant. Strangely, though, there’s a cavity inside the glove large enough for a full humanoid hand—what would a Harrower like the Green Carapace need with such a design?'
      ],
      rules: [
        'Section Links: Option A: You’re not far from the University. Bring the gauntlet there for analysis, read § 108.2. Option B: Ask Jekserah for guidance, read § 53.3. (Requires City Rule: Merchants) Option C: Ask First Shield Harmon for police reports, read § 4.3. (Requires City Rule: Military) Option D: Ask Nilba for rumors from the streets, read § 94.3. (Requires City Rule: Demons)'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Option A: Bring the gauntlet to the University for analysis', targetSection: '108.2' },
        { label: 'Option B: Ask Jekserah for guidance (Requires City Rule: Merchants)', targetSection: '53.3' },
        { label: 'Option C: Ask First Shield Harmon for police reports (Requires City Rule: Military)', targetSection: '4.3' },
        { label: 'Option D: Ask Nilba for rumors from the streets (Requires City Rule: Demons)', targetSection: '94.3' }
      ]
    },

    '88.1': {
      code: '88.1',
      title: 'Lost Temple',
      sourcePage: 'Section Book p. 88',
      scenarioNumber: 80,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 80 (Lost Temple)',
      narrative: [
        'The door slides away to reveal a stone mausoleum with a large sarcophagus in the center. Chereth pushes past you, knocking you to the ground with an unnatural strength.',
        '“This is it!” he cackles. “You know, I used to admire the Sect? I dedicated my life to their cause. But then the whispers. Yes. The whispers. They showed me the truth. The Sect are oppressors! Destroyers! They must be stopped, and there’s only one way.” Chereth’s voice trembles, revealing a madness lurking just below the surface.',
        '“It promised to liberate Gloomhaven from these tyrants. But, I needed someone strong to get me here safely.” With a shove, the lid of the tomb clatters to the ground. “You served your first purpose well. Now, come serve your second purpose.”',
        'A red mist emerges with a hiss, enveloping Chereth. He howls in pain as it starts to eat away at his flesh. “What!? No—you were supposed to take them! You promised!” Chereth’s muffled screams die as the mist consumes him, then coalesces into a Savvas wearing tattered robes. Its chest glows, but there’s no traditional Savvas power core. Instead, there is a bloodied, beating heart. Is that... is that Chereth’s heart?',
        '“After aeons of imprisonment... I am released. It’s nice to know mortals are as weak and corruptible as ever.” The Savvas smirks. “Willing to betray all they love with just a whisper in their mind.” It looks at you. “Are you strong enough to resist me? Or are your hearts as easily manipulated?”'
      ],
      rules: [
        'Scenario Goals: The scenario is complete when the Betrayer is dead. At the end of that round, read § 87.3.',
        'Remove Chereth from the map. At the start of each round, spawn Giant Vipers at the listed locations based on character count (there are no spawns in the current round): Two Characters: (d): One elite Giant Viper. Three Characters: (d): One elite Giant Viper; (e): One normal Giant Viper. Four Characters: (d) and (e): One elite Giant Viper.',
        'Whenever a normal Giant Viper dies, draw the top card from the shared pile (see boss stat card) and return it to that character’s hand. Whenever an elite Giant Viper dies, draw the top two cards from the shared pile and return them to that character’s hand or those characters’ hands. Whenever a character exhausts, remove all of their cards from the shared pile.',
        'Boss Special 2: The character nearest the Betrayer (earliest in initiative order in case of a tie) places a character token in the hex they are occupying and they are placed in hex (f) on tile 01-F. If any character is already on tile 01-F, return them to the hex containing their character token (or the closest unoccupied hex) and remove their character token. Shuffle numbered tokens (1) and (2) and place them face-down in hexes (g) and (h) (do this even if they are already placed on the map). These tokens may be the target of attack abilities as if they were enemies. After a character performs an attack ability targeting one of these tokens, flip that token face-up. If the token is (1), the attack targets the Betrayer, ignoring range and line-of-sight, and its damage is doubled. If the token is (2), the attack targets the character’s ally closest to their character token, ignoring range and line-of-sight. In either case, after the attack ability, return the attacking character to the hex containing their character token (or closest empty hex) and remove their character token. If a character ends their turn adjacent to a face-down numbered token, flip that token face-up (it may still be attacked during that character’s next turn).',
        'Place the revealed room tiles (02-B, 15-A, 01-F) and monsters/overlays as shown on Section Book p. 88 (contains treasure chest 14).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When the Betrayer is dead (at the end of that round)', targetSection: '87.3' }
      ]
    }
  });
})();
