/* ============================================================================
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 13: Pages 119–137, §§ 119.1–136.5)
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book.
 * Note: Page 137 is intentionally blank in the printed Section Book.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 * ============================================================================ */

(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    // ── Page 119 ─────────────────────────────────────────────────────────────
    '119.1': {
      code: '119.1',
      title: 'Nightshroud Retires',
      sourcePage: 'Section Book p. 119',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'Whatever was holding your companion to this world seems to have dissipated, and, with their purpose lifted, you watch them fade as they depart. Perhaps there will be something new to anchor them, someday.'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add event C-88 to the city deck and event R-71 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 88 },
        { deck: 'road', number: 71 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '119.2': {
      code: '119.2',
      title: 'Chained Isle',
      sourcePage: 'Section Book p. 119',
      scenarioNumber: 73,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With the last of the demons destroyed, an unearthly howling echoes throughout the room as the spirits around you slowly fade from view. You stay on guard, but the wind and anger subsides, and the cave grows peaceful. You can no longer feel the overwhelming sense of dread that hung over you since you first stepped foot on the island.',
        'You emerge from the cave to the chirping of birds and bright rays of sun shining through the tree branches. When you return to the ship, the captain looks incredulous that you are still alive, much less that you claim to have dispelled the spirits. It may take a while for sailors to accept that the island is now safe, but you are certain that, with time, people will accept that sailing the seas is a little safer because of your deeds today.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '119.3': {
      code: '119.3',
      title: 'Imbuement 60',
      sourcePage: 'Section Book p. 119',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'As you approach Hail’s door, a loud bang shakes the building. You rush inside to see Hail standing in the center of the room, staring into the air. A strange rift floats above her.',
        'She speaks without looking at you. “The bad news is, I overfilled one of the essence canisters. It burst and left this behind. The good news is, you’re here to step through and investigate. If I had to guess what’s on the other side… the essence released may have manifested back into echoes of its former creatures. Best to go clean that up.”'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'You’ve unlocked a secret scenario. It can be found in 100.1. The scenario can be played as often as you want, and you do not perform a road event when attempting it. The scenario does not appear in the scenario flow chart or on the map, so make a note of the scenario name and section number on your campaign sheet.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Secret scenario (Challenger’s Rift — § 100.1)', targetSection: 'S' }
      ]
    },
    '119.4': {
      code: '119.4',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 119',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-10',
      narrative: [
        'The voice rings out in your head. “The orange crystal is pressed before any other crystal!”',
        'What do you touch next?'
      ],
      rules: [
        'Section Links: Blue diamond crystal, read 76.5. Red circular crystal, read 66.5. Orange hex crystal, read 7.3. Green diamond crystal, read 117.6. Center button, read 135.3.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Blue diamond crystal', targetSection: '76.5' },
        { label: 'Red circular crystal', targetSection: '66.5' },
        { label: 'Orange hex crystal', targetSection: '7.3' },
        { label: 'Green diamond crystal', targetSection: '117.6' },
        { label: 'Center button', targetSection: '135.3' }
      ]
    },
    '119.5': {
      code: '119.5',
      title: 'Harried Village',
      sourcePage: 'Section Book p. 119',
      scenarioNumber: 93,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-C (door b; tokens i x3; loot x2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '119.6': {
      code: '119.6',
      title: 'Arcane Library',
      sourcePage: 'Section Book p. 119',
      scenarioNumber: 88,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With a final strike, the Arcane Construct collapses to the ground. It twitches and struggles to move, but it’s severely damaged, massive portions of its stoney body chiseled away by your blows. As you examine it, there isn’t much left of this pile of rocks to salvage for Councilwoman Vale. The only interesting part of it is a glowing orb at the center of its chest. You yank it out of the automaton’s torso.',
        'The construct looks at you, makes a grinding noise with its mouth, then slumps over lifelessly. You could swear that gravelly noise sounded like “thank you.” The sphere hums softly in your hand, emitting a gentle and pleasant warmth.',
        'Rummaging through the library, you find a journal that appears to be written by the construct itself! It was created to defend this library and given two standing orders: Protect these books from all intruders, and never leave. Over aeons of solitude, it gradually became self aware, studying the books it lived among. Its intelligence grew, but so did its sorrow. The creature knew so much about a world it could never see, yet was destined to kill anyone who might bring it new knowledge.',
        'You ruminate on the tragedy of the Arcane Construct as you travel back to Gloomhaven. You tell the Councilwoman what you learned and hand over the apparatus you took from its chest.',
        'She examines the device, indifferent to your explanation about the construct’s sentience. “I would hope that our team can remove any such errors of emotion. I’ll send this off to the University for study, and will advise you if anything comes of the research.”'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add event C-37 to the city deck.' },
        { type: 'achievement', label: 'Gain one “Ancient Technology” global achievement. If this is your fifth “Ancient Technology” global achievement, read 109.3.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 37 }
      ],
      eventsRemoved: [],
      choices: [
        { label: 'If this is your fifth “Ancient Technology” global achievement', targetSection: '109.3' }
      ]
    },
    '119.7': {
      code: '119.7',
      title: 'Vault of Secrets',
      sourcePage: 'Section Book p. 119',
      scenarioNumber: 78,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-F (door 3; Goal treasure chest; loot x2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 120 ─────────────────────────────────────────────────────────────
    '120.1': {
      code: '120.1',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 120',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-28',
      narrative: [
        'You push past Apollon, Councilman Greymare’s valet, and barge into the parlor where Buzar is in the last stages of reforming themself. Caddmia, the diplomat’s Orchid assistant, jumps out of her chair.',
        '“What is the meaning of this intrusion? The esteemed diplomat Buzar could have been in a state of undress!”',
        'The Harrower swirls to full height, draped in an ornate cloak. A tendril composed of sturdy ants draws a porcelain mask from the couch, trailing it up their body and into place where their face would be.',
        '“I trust you have located my star iron.” They speak with the accent befitting a noble of the Eastern Continent, and you can’t help but smile as you definitively accuse the smug pile of bugs—Buzar is none other than the Green Carapace in disguise!',
        'It chortles an unsettling laugh. “You believe that I, a Harrower who arrived in port just a week ago from the Eastern Continent, have been present in Gloomhaven for the past year, fighting crime at night and conducting diplomatic relations by day?” Well, when put like that, it doesn’t sound as plausible…',
        'Councilman Greymare bursts in, furious. “Get out! To accuse my esteemed guest of stealing the very payment they were about to present—please understand that these ruffians are not representative of Gloomhaven, and we appreciate your esteemed…”',
        'The councilman’s valet leads you quickly off the estate’s grounds. When he finally latches the gate, you can almost hear a sigh of relief.'
      ],
      rules: [],
      rewards: [
        { type: 'reputation', label: 'Lose 2 Merchant’s Guild reputation.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '120.2': {
      code: '120.2',
      title: 'C-40 Resolution',
      sourcePage: 'Section Book p. 120',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-40',
      narrative: [
        'The arbiters ignore your pleas for mercy. “It is clear that monetary justice is insufficient for crimes such as yours, and criminality as extreme as your conduct. You are mercenaries for hire. Now, you will be performing your profession in the interests of our just city of Gloomhaven. Your sword will swing for law, and your endeavors will be a cautionary example for other malfeasors.”',
        'The central arbiter leans forward, pronouncing the verdict with a dark undercurrent in his voice. “I hereby sentence you… to community service.”',
        'The crowd is alight with excitement—these moments of surprise are what they live for. The bailiff immediately quiets them down, and shuffles you out of the room to complete the paperwork. He flips through a calendar, marking your names down.',
        '“Looks like the next community service opportunity is coming up soon. You’ll be running security for the annual Essence Festival. Enjoy your punishment, if you survive it. The boredom might just kill you.”'
      ],
      rules: [
        'If the following box is unchecked, check the box and continue reading. If the box is already checked, read 116.4 now.'
      ],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Community Service (89)' }
      ],
      unlocks: [
        { type: 'scenario', number: 89, label: 'Community Service' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If the box is already checked', targetSection: '116.4' }
      ]
    },
    '120.3': {
      code: '120.3',
      title: 'Random Scenario: Underwater Lagoon',
      sourcePage: 'Section Book p. 120',
      scenarioNumber: 70,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Random Scenario',
      narrative: [
        'Sailors are a stubborn and superstitious lot. The stories and rumors about the Chained Isle have been passed around for so long, no one wants to take you. But if there’s one thing sailors can’t resist, it’s a good old fashioned treasure map. It’s only a matter of time before you find a captain whose curiosity—and greed—overcomes her fear.',
        '“This map… you’re sure it’s legitimate?” the Orchid ship captain says as she examines the map you found with a magnifying glass. You assure her you acquired it in the most legitimate manner possible from a very reputable source.',
        '“Alright. But I’m not getting too close to shore. And I want a share of the loot.”',
        'You agree, and arrange a time to depart.'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Underwater Lagoon (70)' }
      ],
      unlocks: [
        { type: 'scenario', number: 70, label: 'Underwater Lagoon' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '120.4': {
      code: '120.4',
      title: 'Overgrown Graveyard',
      sourcePage: 'Section Book p. 120',
      scenarioNumber: 81,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'The spirits seemed to have been pacified. You spot one more grave and decide to risk it. This one looks fresher than the others, covered in a mound of loose, dry dirt. Despite the undead chaos around you, you quickly dig it up.',
        'Or, you try to, anyway. Before you can reach the coffin below, the ground begins to churn. You stumble back as a decomposing hand pushes out of the soil. It grasps at a tree root. A giant, grotesquely bloated corpse pulls itself out of the ground. It turns and begins to lumber towards you. Your heart sinks. The monstrosity is wearing a necklace with a feather, the same worn by his most recent intern. At least you found your evidence.'
      ],
      rules: [
        'Special Rules: Spawn one elite Living Corpse at the destroyed grave with HxC hit points. This is the Bloated Victim. It adds +1 Move to all its move abilities and +1 Target to all its attack abilities.',
        'Living Bones and Living Spirits no longer spawn.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '120.5': {
      code: '120.5',
      title: 'Magma Pit',
      sourcePage: 'Section Book p. 120',
      scenarioNumber: 86,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 04-D (door 2; treasure 01; loot x2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 121 ─────────────────────────────────────────────────────────────
    '121.1': {
      code: '121.1',
      title: 'Alchemy Lab',
      sourcePage: 'Section Book p. 121',
      scenarioNumber: 62,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 10-D (door 1; Goal treasure chest).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '121.2': {
      code: '121.2',
      title: 'Palace of Ice',
      sourcePage: 'Section Book p. 121',
      scenarioNumber: 58,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The Seeker of Xorn strikes the altar with the Scepter and stumbles back as a vortex of green energy erupts from the shattered stone tomb in front of you. Your remaining adversaries are lifted off the ground and pulled in, their bodies disintegrating as their essence is consumed by the swirling maelstrom.',
        'Suddenly, a voice thunders through your mind. “YOUR QUEST IS COMPLETE.” You grip your head. “You have found me, released my power, and fulfilled your destiny.” It’s too loud. It hurts so much. “Now this body will birth my herald!” The vortex condenses into a beam, hitting the Seeker of Xorn square in the chest. They fall to the ground, dead.',
        'You rush to the corpse, only to find a swarm of horrendous insects bursting out of its skin. You step back in horror as the grotesque horde speaks. “The Herald of Xorn has emerged! The plague will walk the earth once more!”'
      ],
      rules: [],
      rewards: [
        { type: 'unlock', label: 'Open envelope Plagueherald.' },
        { type: 'event', label: 'The character with the “Seeker of Xorn” personal quest immediately retires (without returning to Gloomhaven), but does not add the normal events for their class’s retirement. Instead, add event R-39 to the road deck and event C-66 to the city deck.' },
        { type: 'item', label: 'The player with the retired character may immediately create a Plagueherald. If they do, the newly-created Plagueherald does not gain starting gold but instead keeps all of the gold of the “Seeker of Xorn”, gains “Scepter of Xorn” (item 147), and gains the HERALD OF XORN party achievement.' },
        { type: 'xp', label: 'Each character gains 10 XP and 1 checkmark (including the Plagueherald if one was created).' },
        { type: 'other', label: 'Add personal quest 17 to the personal quest deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'road', number: 39 },
        { deck: 'city', number: 66 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '121.3': {
      code: '121.3',
      title: 'Well of the Unfortunate',
      sourcePage: 'Section Book p. 121',
      scenarioNumber: 72,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: When door 3 is opened, read 102.5.',
        'Map reveal: Tile 11-A (doors 2 and 3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 3 is opened', targetSection: '102.5' }
      ]
    },
    '121.4': {
      code: '121.4',
      title: 'Dangerous Grove',
      sourcePage: 'Section Book p. 121',
      scenarioNumber: 61,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 13-E (door 2; Goal treasure chest; loot x4).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '121.5': {
      code: '121.5',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 121',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-53',
      narrative: [
        'The Inox forces have pushed through your defenses, storming the streets. Citizenry run in terror, hiding indoors as the invaders begin to pillage. You’ll need to take the fight to them with your remaining soldiers.'
      ],
      rules: [
        'Special Rules: You may move up to 4 cards from any other piles to the Reserve pile, then shuffle it. Draw up to 6 cards from the Reserves pile and sum the results.',
        'Section Links: If the result exceeds 0, read 109.4. Otherwise, read 108.6.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If the result exceeds 0', targetSection: '109.4' },
        { label: 'Otherwise', targetSection: '108.6' }
      ]
    },

    // ── Page 122 ─────────────────────────────────────────────────────────────
    '122.1': {
      code: '122.1',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 122',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-10',
      narrative: [
        'The voice rings out in your head. “The orange crystal is pressed before any other crystal!”',
        'A klaxon begins to flare. The system rumbles with a grinding crunch, and, without warning, you feel a surge of energy rip through your arms, leaving them useless and limp at your sides. When you get your senses back about you, there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Each character starts the next scenario with 2 damage and Disarm.' },
        { type: 'event', label: 'Return the event to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '122.2': {
      code: '122.2',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 122',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-28',
      narrative: [
        'You approach Apollon privately with your findings, and he doesn’t attempt to hide it. He just gives a thoughtful nod.',
        '“You wouldn’t understand. The guards, the council… everyone is looking out for themselves. I just wanted…” You hear a catch in his voice, “I just wanted to be someone for all those powerless people. Simple citizens just trying to get by, abandoned by everyone.”',
        'He sits down on the floor of the hallway, defeated. “There was a legend of a Harrower from long ago. The Green Carapace. A fighter for justice. So, I used it. Crafted armor, weapons, tools. I made something larger than anyone on the council or the factions could control. They called the Green Carapace a vigilante, but they aren’t. They are a symbol. A stubborn showcase that no matter how powerful you get, there will always be something terrifying to stalk you in the night.”',
        'The weight of his statement hangs in the air, but his next words are soft: “The money from the star iron could go to the council. They’ll put it towards their own ends, and Gloomhaven will never see a single coin. Or that money could go missing, distributed to the people.” He looks at you, a pleading intensity. “Help me.”'
      ],
      rules: [
        'Section Links: Option A: Unmask Apollon as the Green Carapace, read 111.1. Option B: Keep the Green Carapace’s secret, read 130.2.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Option A: Unmask Apollon as the Green Carapace', targetSection: '111.1' },
        { label: 'Option B: Keep the Green Carapace’s secret', targetSection: '130.2' }
      ]
    },
    '122.3': {
      code: '122.3',
      title: 'Zealot of the Blood God',
      sourcePage: 'Section Book p. 122',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Personal Quest',
      narrative: [
        'With the last drop spilled, a calmness washes over you. The most personal of libations mixes into the earth beneath your feet, the dirt hungrily drinking your offering.',
        'You wait, past spilled blood disappearing into the ground.',
        'You wait, past the point where your wounds try to close themselves, as there is nothing left to give.',
        'You wait, past the looming fear that every action was pointless, past the tumult in your mind that the Blood God was a myth, past the terrifying nothingness that is the Blood God’s response.',
        'And, then, you wait no more. You see his maw: a smile full of sharp, crooked teeth dripping blood. You feel his gaze, a cold beam that forces your spine to shiver lest it turn to ice. And then it passes, and you know he is pleased.',
        'You rise, having seen the infinite.',
        'And now, it sees you.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Add personal quest 21 to the personal quest deck.' },
        { type: 'unlock', label: 'Open envelope Berserker.' },
        { type: 'other', label: 'The character with the “Zealot of the Blood God” personal quest retires during the next city phase.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '122.4': {
      code: '122.4',
      title: 'Hero’s Mausoleum',
      sourcePage: 'Section Book p. 122',
      scenarioNumber: 65,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With the dead defeated and the shield on your arm, you can finally get on with your quest. This experience has only strengthened your conviction: evil has permeated the land, but like the heroes of legend, you will protect the weak and spread the light far and wide.'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'Each character gains 10 XP and 1 checkmark.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '122.5': {
      code: '122.5',
      title: 'Adoptive Parent',
      sourcePage: 'Section Book p. 122',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Personal Quest',
      narrative: [
        'On your way back to Gloomhaven, you convince your fellow mercenaries to come with you to feed your bear. You detour to the Corpsewood, follow the trails made by wild hristek through the woods you know so well by now, and approach the cave. You growl a friendly greeting… but there’s no response from your furry friend. Odd.',
        'You enter the cave and look around, but the cub is nowhere to be found. This is very strange—it never goes far, especially on feeding day. Rushing out of the cave, you call out in a panic but are met with silence. Frantically looking for clues, you find a patch of destroyed foliage and deep gashes in the dirt. It looks like something was dragged into the woods—something big. Your vision narrows and anger bubbles up inside of you. Where. Is. Your. Bear?',
        '“I saw who did it.” You spin around in surprise to see a Vermling with a gnarled wooden staff peeking out from behind a tree. “Bandits. I follow them and raid their campsites for food scraps after they move on. I saw them kidnap your bear. They have a main camp not far from here, I bet they took your friend there.”',
        'The Vermling looks pained. “I heard your bear calling for help in my mind. I did the best I could to reassure it, but…” the Vermling trails off. “I will help you. I will help you rescue your bear.”'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: A Friend in Need (66)' }
      ],
      unlocks: [
        { type: 'scenario', number: 66, label: 'A Friend in Need' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 123 ─────────────────────────────────────────────────────────────
    '123.1': {
      code: '123.1',
      title: 'Syndicate Hideout',
      sourcePage: 'Section Book p. 123',
      scenarioNumber: 82,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 10-D (doors 3 and 4; loot x4).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '123.2': {
      code: '123.2',
      title: 'Cargo Ship',
      sourcePage: 'Section Book p. 123',
      scenarioNumber: 95,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You keep the ship afloat long enough to transfer the cargo and crew over to the pirate vessel, whose former inhabitants are now all dead. The boat creaks after all the structural damage it sustained from cannon fire and fighting, and just as the last box of cargo makes it over, the boat gives one last shudder, the keel snaps, and the vessel splits in two. You watch as the fragments sink beneath the sea.',
        'When you return to Gloomhaven, you inform Bonecruncher that his future shipments should be safe.',
        '“Well, what a good day for me.” He cracks a suspicious smile as he opens up his leather-bound ledger, scans down the rows, and makes a few scribbles. “Here’s a few extra coins for your trouble—no repayment needed.” You turn to leave, but his hulking Savvas bodyguard wordlessly steps in front of the door.',
        '“Where do you think you’re going? You owe me a lot of money.” Bonecruncher sees your confusion. “You lost my ship. And ships are very expensive.”',
        'You interject, pointing out you brought him a replacement for the one that sank. “The pirate ship? Yeah, thank you. That’s a delightful gift. I have plenty of uses for that—but it doesn’t replace the Misty Mote. Pirate ships are terrible for smuggling. I can’t just sail it into port and expect no one to notice. No, I need a new cargo ship.',
        '“I’ll call on you soon with a new way to repay your debt. I encourage you to answer.” He laughs, and the Savvas bodyguard pushes you out the door.',
        'On the bright side, those pirates won’t be attacking any legitimate merchant vessels anymore. You struggle to convince yourself it was worth it.'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'Each character gains 10 gold.' },
        { type: 'scenario', label: 'New Scenario: Back Alley Brawl (96)' }
      ],
      unlocks: [
        { type: 'scenario', number: 96, label: 'Back Alley Brawl' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '123.3': {
      code: '123.3',
      title: 'Sulfur Mine',
      sourcePage: 'Section Book p. 123',
      scenarioNumber: 87,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-C (door 5; Goal treasure chest).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '123.4': {
      code: '123.4',
      title: 'Harried Village',
      sourcePage: 'Section Book p. 123',
      scenarioNumber: 93,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-E (door c; tokens i x3; loot x2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '123.5': {
      code: '123.5',
      title: 'Challenger’s Rift',
      sourcePage: 'Section Book p. 123',
      scenarioNumber: null,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'As the last of you falls to the ground, Hail pulls you back through the rift. You’ve been bested, but you’re already thinking about a better strategy to use when you next return.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Divide the damage next to the map by the character count (rounded down), then use that number to determine your rewards from the following. When you gain a reward, mark the box next to that reward. You may play this scenario any number of times but each reward may only be gained once.' },
        { type: 'other', label: '8 kills: Gain one random item design and unlock one random side scenario.' },
        { type: 'other', label: '12 kills: Each character may immediately return all ability cards that are not level 1 or level X to their pool, then make a new choice at each level, following the normal rules for leveling up, until they reach their current level. Each character may immediately sell any number of their items for full price.' },
        { type: 'other', label: '16 kills: read 126.4.' },
        { type: 'other', label: '20 kills: Add a note to your character sheet. When you create your next character, they may add one additional ability card of Level 5 or lower to their active pool (add a note to their character sheet as a reminder as well).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: '16 kills', targetSection: '126.4' }
      ]
    },

    // ── Page 124 ─────────────────────────────────────────────────────────────
    '124.1': {
      code: '124.1',
      title: 'A Friend in Need',
      sourcePage: 'Section Book p. 124',
      scenarioNumber: 66,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Set the round tracker to 1. At the start of round 4, if door 2 is closed, open it.',
        'Section Links: When door 2 is opened, read 87.1.',
        'Map reveal: Tile 15-B (doors 1 and 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 2 is opened', targetSection: '87.1' }
      ]
    },
    '124.2': {
      code: '124.2',
      title: 'Overgrown Graveyard',
      sourcePage: 'Section Book p. 124',
      scenarioNumber: 81,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        '“I call this meeting of the Gloomhaven City Council to order.”',
        'You’re standing by the wall of the council chambers, per your friend’s invitation. “As our first order of business, I unfortunately must submit Scrolls of Justice, accusing my fellow Councilman Myte of murder, amongst other crimes. I call for his immediate removal from this council and a subsequent trial.”',
        'The room echoes with murmurs of surprise.',
        '“This is an OUTRAGE!” Councilman Myte leaps to his feet, knocking a stack of papers to the floor. “Accusing a fellow councilmember of murder is an impropriety of the highest degree, and I won’t—”',
        'Your friend on the council interrupts by tossing the necklace you found onto the center of the table, rotten flesh still clinging to it. Myte’s eyes go wide and his skin turns ghastly.',
        'The trial is scheduled quickly, and does not last long. He is found guilty of embezzling council funds, kidnapping, murder in the first degree, and necromancy in the third degree. The arbiters vote unanimously to sentence now-former Councilman Myte to sixty years imprisonment in the Ghost Fortress.',
        'After the trial, your friend on the Council thanks you. “You’ve done great work today, the criminal justice system thanks you for your support. I thank you too, for taking out one of my biggest opponents on the council. Myte was the main resistance to several initiatives I’ve been trying to get approved. With him out of the way, I’m well on my way to cementing my political legacy.”'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'gold', label: 'Each character gains 10 gold.' },
        { type: 'event', label: 'Remove events C-61, C-62, and C-63 from the city deck (some may already have been removed if drawn).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [
        { deck: 'city', number: 61 },
        { deck: 'city', number: 62 },
        { deck: 'city', number: 63 }
      ],
      choices: []
    },
    '124.3': {
      code: '124.3',
      title: 'Harrower Hive',
      sourcePage: 'Section Book p. 124',
      scenarioNumber: 77,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 09-C (tokens a x10).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '124.4': {
      code: '124.4',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 124',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-08',
      narrative: [
        '“An Aesther, huh? Don’t see many of your kind around—you too—hic!—too good for us? Gonna tell us where you come from? How come whenever somebody asks, you get all aloof? You wanna tell us what your big secret is? What are you hiding, you sparkle-skinned monster? None of us are good enough to know?”',
        'His friend intervenes, grabbing him by the collar. He looks totally out of his depth trying to resolve the situation. “We’re going, uh, now. Really sorry about that. Enjoy your… uh, life.”',
        'The friend speaks slowly, making large gestures to demonstrate they’re not a threat. After a moment, he nods and they wander off, mumbling about how he’s not even sure if an Aesther can understand language.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'No effect.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 125 ─────────────────────────────────────────────────────────────
    '125.1': {
      code: '125.1',
      title: 'Community Service',
      sourcePage: 'Section Book p. 125',
      scenarioNumber: 89,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Place the damage tokens next to door 1 on tree a. Continue placing 2 damage on tree a at the end of each round unless there are no Rending Drakes on tile 15-B. Tree a can be healed as if it were an ally, but it cannot be affected by any other abilities.',
        'Map reveal: Tile 15-B (door 1; token a; treasure 33).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '125.2': {
      code: '125.2',
      title: 'Alchemy Lab',
      sourcePage: 'Section Book p. 125',
      scenarioNumber: 62,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You race out of the building, dodging a rain of burning debris. You barely make it through the door and clear the structure before the whole thing collapses into a flaming mountain of rubble.',
        'Coughing violently, you scan the crowd and find the Quatryl being scolded by the surgeon you saw running through the smoke. “This is the THIRD time you’ve done this. Now I’ll have to start my work all over again.” She storms off.',
        'The Quatryl turns toward you, muttering, “The second time wasn’t technically my fault…” She clears her throat. “It’s going to take them a while to uh… clean this up. But good news! I know what went wrong. And since you saved the rest of the ingredients, it should be trivial to finish this up in my home lab.”',
        'Despite your misgivings about trying this again in a residential district, the researcher is right. Even without her lab, she is able to quickly distill the potion—without any more explosions. Your arduous and harried journey is over. You head home with the cure, pleased you’ll be able to stop this disease before it spreads any further.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'other', label: 'The character with the “Finding the Cure” personal quest retires during the next city phase.' },
        { type: 'other', label: 'Add personal quest 15 to the personal quest deck.' },
        { type: 'unlock', label: 'Open envelope Sawbones.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '125.3': {
      code: '125.3',
      title: 'Shadows Within',
      sourcePage: 'Section Book p. 125',
      scenarioNumber: 91,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'The Sin-Ra cultists look at you in surprise. Before they can react, a voice booms from the skylight above, echoing off the building walls. It sounds muffled, as though someone was speaking through a cage of bees—you can only imagine the effect it would have on a scared criminal in the dark.',
        '“Villainy! Lay down your arms or face the verdant light of the scarab!”',
        'The cultists chuckle and sneer in response, incanting a dark rite that draws ethereal beings from the corners of the room. It’s time to remind evil what fists taste like. POW!'
      ],
      rules: [
        'Section Links: When door 2 is opened, read 58.3.',
        'Map reveal: Tile 10-B (doors 1 and 2; loot x4).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 2 is opened', targetSection: '58.3' }
      ]
    },
    '125.4': {
      code: '125.4',
      title: 'Inn to Hospitality',
      sourcePage: 'Section Book p. 125',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Personal Quest',
      narrative: [
        'Your savings, your frugality: it all leads to this. The day your inn opens is the proudest day of your life. The linens are perfect, the location ideal. The Traveler’s District is abuzz with word about how your new establishment could even give the elegant institutions owned by Willem Greymare a run for their money!'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Write the name of your inn on the front of event C-67, then add events C-67 and C-68 to the city deck.' },
        { type: 'other', label: 'Add personal quest 14 to the personal quest deck.' },
        { type: 'unlock', label: 'Open envelope Quartermaster.' },
        { type: 'other', label: 'The character with the “Inn to Hospitality” personal quest retires during the next city phase, but does not add the normal events for their class’s retirement.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 67 },
        { deck: 'city', number: 68 }
      ],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 126 ─────────────────────────────────────────────────────────────
    '126.1': {
      code: '126.1',
      title: 'Rockslide Ridge',
      sourcePage: 'Section Book p. 126',
      scenarioNumber: 75,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With the Inox dead, you take stock of what you found in the cave. It’s mostly junk: clothing, spices, simple weapons, earthen pots with scraps of food, and some bones here and there. But, among the heaps of belongings, you do find an amulet with an inlaid ruby—this must be the talisman Dominic was looking for. It’s a little scuffed up, but nothing some polish won’t clean up. You carefully stow it in your pack and head back to Gloomhaven.',
        '“You found it!” Dominic jumps for joy when you return. “This is everything I could have ever hoped for. I mean, sure, it could be in better shape, but no matter. I will begin studying it immediately.”'
      ],
      rules: [],
      rewards: [
        { type: 'item', label: 'Gain “Ruby Talisman” (item 152).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '126.2': {
      code: '126.2',
      title: 'A Watery Rescue',
      sourcePage: 'Section Book p. 126',
      scenarioNumber: 94,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The moment you struck down the monstrous Lurker, the Soultether’s frozen prison started to melt away. You splash through the choppy water and dive toward them, catching them just before they hit the ground. They land in your arms, and you crash into… a bed?',
        'You stand up, confused. You’re back in your room, still soaking wet. The Soultether gets off the bed, dusting some icy flakes off their shoulder and watching as it falls through their ethereal robes. Your friend takes the scepter from you and gazes at it as if nothing out of the ordinary had just happened.',
        '“I’ve been studying the Lurkers. Many mysteries, and so much pain. Something in this is capable of connecting with them telepathically. I learned what I could in my laboratory, but I needed to run some tests in the field. As you noticed, it didn’t go so well. When I tried to channel myself through the crystals to communicate with them, their psychic abilities were too great and they overpowered me.”',
        'They study it carefully, then shake their head. “I have no further use for this. You take it, as thanks for saving me.” They start to hand it to you, then pause. “Just maybe… don’t try to use it on any Lurkers.” The Aesther gives a rare grin.',
        'You take the scepter, then look up to find yourself alone in your room.'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'Each character gains 10 XP.' },
        { type: 'item', label: 'Gain “Otherworldly Scepter” (item 139).' },
        { type: 'event', label: 'Remove event C-85 from the city deck.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [
        { deck: 'city', number: 85 }
      ],
      choices: []
    },
    '126.3': {
      code: '126.3',
      title: 'Magma Pit',
      sourcePage: 'Section Book p. 126',
      scenarioNumber: 86,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: When door 2 is opened, read 120.5.',
        'Map reveal: Tile 10-C (doors 1 and 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 2 is opened', targetSection: '120.5' }
      ]
    },
    '126.4': {
      code: '126.4',
      title: 'Challenger’s Rift',
      sourcePage: 'Section Book p. 126',
      scenarioNumber: null,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: '123.5',
      narrative: [
        'You realize you haven’t gotten a straight answer from Hail about just why you’re collecting all of this essence from monsters. The Aesther rolls her eyes.',
        '“Isn’t the whole point of paying you mercenaries that you don’t ask questions?” You note that she hasn’t been paying you, either.',
        '“Oh. Well,” her translucent hands have begun rummaging through a drawer full of junk, “it’s not like I’m collecting life-essence from a pocket universe as a fuel source for some terrifying construct.”',
        'She pulls out a cloth doll, a smile crawling across her face. “It’s a really cute construct. Look at those button eyes!” She snuggles it, clearly enamored with the prospect.',
        '“Soon I’ll be able to animate her—she’d be totally harmless, but maybe she could keep the bugs under control around here. I do seem to have a lot of pests.” She gently sets the doll down on her workbench. “So get back to it! What am I not paying you for?”'
      ],
      rules: [],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '126.5': {
      code: '126.5',
      title: 'Burning Mountain',
      sourcePage: 'Section Book p. 126',
      scenarioNumber: 90,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You cast the artifact into the growing pool of liquid flame around you, which sputters and greedily engulfs the item. The rumbling and shaking, constant up until this point, begins to dissipate. The constructs cease their movements, and the demons vanish. The cloud of soot starts to clear in the sky as you trek back home, and the mountain seems to sleep. For now.',
        'On your way back to Gloomhaven, you pass an encampment of Inox and Savvas pointing at the slumbering mountain and celebrating.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 127 ─────────────────────────────────────────────────────────────
    '127.1': {
      code: '127.1',
      title: 'Sulfur Mine',
      sourcePage: 'Section Book p. 127',
      scenarioNumber: 87,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-G (door 6; Goal treasure chest).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '127.2': {
      code: '127.2',
      title: 'R-26 Resolution',
      sourcePage: 'Section Book p. 127',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-26',
      narrative: [
        'You triumphantly march the body into the Merchant’s Guild headquarters, dropping it at the feet of the guild leaders. They are notably unphased by seeing their guildmate dead on the marble floor, and, after a few tight-lipped looks, they retire to confer amongst themselves. When they return, they have a proposition for you:',
        '“Thank you for your discreet retrieval of our former guild member. We hope you endured no hardship to bring it here, but we will, of course, compensate you as though you had.” An attendant hands over a leather pouch which rings with the distinct trill of gold.',
        '“It is inconvenient timing for our former member to be missing, and I wonder if you could assist with a small additional matter. It has come to my attention that some reporters outside have taken an interest in the body you had slung over your shoulder as you walked through town, and they believe they know who it was. If they were to learn that our guild member had passed, it would prove problematic for reasons I am not at liberty to discuss. If, instead, when you left this building, you were to deny it was our dear friend the guild member—perhaps, if it were merely a bounty you were delivering—that would be much more beneficial to our present causes. And such benefits would, by extension, be conferred on you for your assistance.”'
      ],
      rules: [
        'Section Links: Option A: Agree to lie for the Merchant’s Guild. Read 113.2. Option B: Refuse their offer and tell the reporters the truth. Read 11.3.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Option A: Agree to lie for the Merchant’s Guild', targetSection: '113.2' },
        { label: 'Option B: Refuse their offer and tell the reporters the truth', targetSection: '11.3' }
      ]
    },
    '127.3': {
      code: '127.3',
      title: 'A Friend in Need',
      sourcePage: 'Section Book p. 127',
      scenarioNumber: 66,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With the last of the bandits dealt with, the Vermling emerges from the trees and approaches your group. The bear bounces happily in recognition and bows playfully. The Vermling accepts the invitation, climbs on the bear’s back, then pets his head and scratches his neck. You observe as they interact with each other, as if wordlessly communicating. The bear calms, the anxiety of the day melting away.',
        'You sigh. You’ve kept this bear alive, but you cannot keep it safe. You can’t watch over this bear while living a mercenary’s life. But you also know you aren’t ready to settle down. The Vermling glances up, and you see it understands your predicament. “I can look after your bear.”',
        'They’ve already built a strong bond. You’re heartbroken, but you know it’s the right thing to do. You sit with your grief for a moment, and decide you need to work alone for a while.',
        'You nuzzle your friend one last time before packing your things and heading back to Gloomhaven by yourself.'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'Each character gains 15 gold.' },
        { type: 'other', label: 'The character with the “Adoptive Parent” personal quest retires during the next city phase.' },
        { type: 'other', label: 'Add personal quest 18 to the personal quest deck.' },
        { type: 'unlock', label: 'Open envelope Wildfury.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '127.4': {
      code: '127.4',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 127',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-53',
      narrative: [
        '“We’re overrun! Send reinforcements!”'
      ],
      rules: [
        'Special Rules: You may move up to 4 cards of your choice from your Reserves pile to any other piles. You may also swap up to two Northern Gate cards with same number of Western Gate cards.',
        'Draw 5 cards from the Northern Gate pile and sum the results. If the result exceeds 5, you have successfully repelled the attackers at this gate.',
        'Draw 5 cards from the Western Gate pile and sum the results. If the result exceeds 4, you have successfully repelled the attackers at this gate.',
        'Section Links: Success at both gates, read 109.4. Success at the Northern Gate only, read 136.3. Success at the Western Gate only, read 52.3. Otherwise, read 121.5.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Success at both gates', targetSection: '109.4' },
        { label: 'Success at the Northern Gate only', targetSection: '136.3' },
        { label: 'Success at the Western Gate only', targetSection: '52.3' },
        { label: 'Otherwise', targetSection: '121.5' }
      ]
    },
    '127.5': {
      code: '127.5',
      title: 'Doomstalker Retires',
      sourcePage: 'Section Book p. 127',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'With their goal completed, your friend packs their belongings, slings their bow over their shoulder, and walks out for the last time, turning their attention to the excitement of the great outdoors.'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add events R-65 and R-66 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'road', number: 65 },
        { deck: 'road', number: 66 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '127.6': {
      code: '127.6',
      title: 'Shadows Within',
      sourcePage: 'Section Book p. 127',
      scenarioNumber: 91,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You rap on the door of the apothecary with the insistence of someone in a hurry. A peephole slides open and you’re greeted by the furrowed brow of a Sin-Ra operative.',
        '“What?” !',
        'You flash the Black Card and his expression immediately changes, pulling the door wide. “Apologies, we were not expecting a visit—” WHAM! Before he can react, you grab him and throw him to the ground, knocking him out cold.',
        'Membership has its perks.'
      ],
      rules: [
        'Special Rules: Remove one normal Cultist from the map immediately.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 128 ─────────────────────────────────────────────────────────────
    '128.1': {
      code: '128.1',
      title: 'Shadows Within',
      sourcePage: 'Section Book p. 128',
      scenarioNumber: 91,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'Struck with a mortal wound, the final cultist grins from ear to ear. “If I die, at least I know the Green Carapace and its lackeys die with me!” He rushes to the altar, throwing himself across it with the last of his strength. For a moment, nothing happens, then a wave of heat surges around the altar… ZAP!'
      ],
      rules: [
        'Special Rules: Spawn Flame Demons at the listed locations based on character count:',
        'Two Characters — b: One elite Flame Demon.',
        'Three Characters — b: One elite Flame Demon; c: One normal Flame Demon.',
        'Four Characters — b and c: One elite Flame Demon.',
        'At the start of their turns, each character and character summon within two hexes of altar a suffers 2 damage (the previous damage and healing rule no longer exists). At the start of each round, infuse Fire.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '128.2': {
      code: '128.2',
      title: 'Escaping the Sin-Ra',
      sourcePage: 'Section Book p. 128',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Personal Quest',
      narrative: [
        'You knew the risks when you turned on the Sin-Ra Syndicate, but you saw firsthand how they discarded even their most loyal when the situation called for it. Death at the end of a self-inflicted poisoned knife was a fitting finish, but you watched many more expire at the whims of the leadership without a second thought.',
        'In your time in hiding, you’ve grown stronger. You’ve made allies—friends, even. But the only way to end this nightmare is to cut out the black heart from the inside. And, so, you make the most dangerous decision of all: to go back, undercover, with the Sin-Ra.',
        'You pack your belongings, tuck the Black Card into your breast pocket, and are gone before your allies rise in the morning. They would’ve tried to stop you. But if you can align the stars, perhaps someday you can call on their friendship to deal the Sin-Ra a death blow.'
      ],
      rules: [],
      rewards: [
        { type: 'item', label: 'Return “Black Card” (item 113) to the unavailable item supply. Remove events C-69 and C-70 from the city deck and add event C-71 to the city deck.' },
        { type: 'other', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'unlock', label: 'Open envelope Nightshroud.' },
        { type: 'other', label: 'The character with the “Escaping the Sin-Ra” personal quest retires during the next city phase, but does not add the retirement events for their class.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 71 }
      ],
      eventsRemoved: [
        { deck: 'city', number: 69 },
        { deck: 'city', number: 70 }
      ],
      choices: []
    },
    '128.3': {
      code: '128.3',
      title: 'Chained Isle',
      sourcePage: 'Section Book p. 128',
      scenarioNumber: 73,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 05-B (door 4; treasure 37; loot x1).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '128.4': {
      code: '128.4',
      title: 'Foggy Thicket',
      sourcePage: 'Section Book p. 128',
      scenarioNumber: 59,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'After a vicious battle, the forest falls still. The fog is still thick, but you’re confident you’re out of danger – at least for the moment. During the fight you found a backpack of supplies and a shredded purple cloak, partially obscured by the forest underbrush. It must have belonged to a bandit who wasn’t quite skilled enough to make it through these woods alive.',
        'Along with some food, you find a detailed map of the area with precise instructions on navigating through the forest and to their camp. Eager to finally find the bandits responsible for all your pain, you orient yourself and march toward the end of your quest.'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Bandit’s Wood (60) (Linked; no road event)' }
      ],
      unlocks: [
        { type: 'scenario', number: 60, label: 'Bandit’s Wood' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '128.5': {
      code: '128.5',
      title: 'Imbuement 80',
      sourcePage: 'Section Book p. 128',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        '“You’ve done it, my canisters are filled. Given what happened last time, we’d better not overfill them. I’ve found a way to use the essence to overcome some previous limitations on my work. Let’s give it a try!”'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Add a note to the campaign sheet: from now on, element enhancements may be performed on square enhancement marks as if they were circles.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 129 ─────────────────────────────────────────────────────────────
    '129.1': {
      code: '129.1',
      title: 'Merchant Class',
      sourcePage: 'Section Book p. 129',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Personal Quest',
      narrative: [
        'It’s an odd smattering of equipment, that much is true. But it’s enough to set up a healthy display in the Sinking Market. You’re initially discouraged when the passers-by reviewing your wares refuse to buy anything, instead proposing trades with other equipment of theirs. You’re nearly about to call the whole thing a failure when someone attempts to barter their spear for some of your footwear… and it’s a relatively nice spear compared to the footwear you’re peddling. A few hours later, you’ve traded the spear for a handsome breastplate, a minor potion for a major one, and your measly equipment stand suddenly has some compelling wares!',
        'By the time the sun sets, you’re incredulously counting and recounting the gold coins in your purse. The mercenary life paid the bills, but the merchant class will be where you make a life for yourself.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'unlock', label: 'Open envelope Quartermaster.' },
        { type: 'other', label: 'During the next city phase, the character with the “Merchant Class” personal quest retires and the character who replaces them may use their starting gold to purchase any of the previous character’s equipment for half price.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '129.2': {
      code: '129.2',
      title: 'Magma Pit',
      sourcePage: 'Section Book p. 129',
      scenarioNumber: 86,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'As the last of the assassins shrieks and collapses at your feet, you quickly depart the cave and retreat back to the cooler temperatures outside.',
        'The way these Inox fought was disorganized and reckless, but with a passion you don’t typically find in professional, for-hire mercenaries. It’s likely whatever drove them to attempt to assassinate the nobleman was personal. You aren’t surprised. It wouldn’t be the first time a member of the ruling elite had business or social interests that caused conflict with someone just trying to live their life. Unfortunately, there was no one left alive to interrogate, so you’ll never know the exact reasons why.',
        'At least you’ve quelled this threat, and gotten some revenge to boot. You journey back to Gloomhaven to inform Councilman Greymare and the nobleman that these would-be assassins won’t be bothering anyone again, but they might still want to hire some extra security just to watch their back.'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'Each character gains 15 gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '129.3': {
      code: '129.3',
      title: 'Vermling Camp',
      sourcePage: 'Section Book p. 129',
      scenarioNumber: 97,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'Now that you’ve ensured those Vermlings won’t ambush any more weary travelers, you approach the final dwelling. Many more of the creatures stand before you, baring their teeth.',
        'To the right of the nest, you see a wooden cage holding a bloodied Inox. It’s frenzied, throwing itself against the bars and trying to escape, but too weak to break through.',
        'Looks like this just turned from a revenge mission into a rescue mission. But the Inox will survive for a few more minutes. First, you need to focus on the task at hand—stopping the rest of these Vermlings from ambushing anyone else.'
      ],
      rules: [
        'Map reveal: Tile 15-B (doors 1, 2, and 3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '129.4': {
      code: '129.4',
      title: 'Sintering Forge',
      sourcePage: 'Section Book p. 129',
      scenarioNumber: 99,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'Once you secure the platform, you signal to Xain to come aboard. He arrives, carrying an armful of scrolls in tubes. “Wow, love the redecorating. Is that viscera? Nice. Well done with your…” he swings his arm as though clubbing something, then cocks his tongue out to the side. “Y’know…murdering.” He walks up to Sunny and spreads out a blueprint, pointing to it enthusiastically. “Okay, your end of the deal.”',
        'Xain takes the blueprint and feeds it into a nearby machine. The demon climbs back up to the control chair and starts pulling levers and pushing buttons as the whole platform whirrs to life. Conveyer belts carry materials in from hidden repositories, a heavy piston hammers rhythmically, and the forge pulses with hyper-focused sunlight. At the center of it all, a sword takes shape.',
        'You grab the still-hot sword from the metallic flakes surrounding it. It feels light and elegant, and the way it reflects the sun fills you with power.',
        'Xain intervenes. “Hey uh, so…I was kinda hoping that would be mine, for y’know, the organizational trouble I went through to get—” he sees the unamused look on your face. “Y’know what? Nevermind—you keep it. We’ll just say you owe me a favor, huh?”',
        '“Oh, and Sunny,” he turns to the towering sun demon observing the proceedings, “do you think this thing could pump out something that looks like coinage? I’ve got a guy willing to sell me metallic paint, and I think this could be the start of something very lucrative…”'
      ],
      rules: [],
      rewards: [
        { type: 'item', label: 'Gain “Dawnblade” (item 117).' },
        { type: 'event', label: 'Add event R-33 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'road', number: 33 }
      ],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 130 ─────────────────────────────────────────────────────────────
    '130.1': {
      code: '130.1',
      title: 'Lost Temple',
      sourcePage: 'Section Book p. 130',
      scenarioNumber: 80,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'Shaking off the Savvas’ influence, you manage to momentarily weaken it enough to bring it to its knees. “My power wanes, but it will grow strong yet again. Corruption… is… inevitable!”',
        'Thinking about how Savvas channel their power through their cores, it’s clear there’s only one way to defeat this monster permanently.',
        'Steadying yourself, you thrust your hand into its chest, grasp, and yank the bloodied heart out of the Savvas. It screams in agony as it crumples to the floor. Red mist gushes from its wounds and dissipates into the air. Soon, all that’s left is a pile of lifeless rock.',
        'The glowing crimson heart in your hand stops beating and dims. You watch in fascination as it petrifies into cold, dead obsidian.',
        'You return to Gloomhaven to debrief Jekserah about her spy’s betrayal and the monster you slew.',
        '“Fascinating. Although now I’ll have to cancel the auction and disappoint my prospective buyers of the weapon. But, neutralizing a traitor in my midst is an unexpected bonus.” She folds her arms. “Oh well. I suppose you’ve still more than earned your payment.”'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 2 Prosperity.' },
        { type: 'item', label: 'Gain “Heart of the Betrayer” (item 133).' },
        { type: 'gold', label: 'Each character gains 100 gold that must be immediately spent on enhancements (any of this gold not spent on enhancements is lost). Enhancements purchased with this gold may only be those discounted by the Merchant ruling bonus.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '130.2': {
      code: '130.2',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 130',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-28',
      narrative: [
        '“You’d do that?” It may be a decision you regret someday, but somehow, you trust this man to help Gloomhaven more than the Council ever could.',
        'You return to Councilman Greymare and give your final report: you weren’t able to locate the stolen star iron or identify the vigilante.',
        'Greymare slams his fist against his desk. “Frustrating. But unsurprising, given that you were chasing a Harrower. They likely scattered to the winds the moment they exited the estate.” His visage changes, the politician taking control of his emotions with a nod. “I’ll need to smooth things over with the diplomat. Show our appreciation for the Eastern Continent even without their gift, under the circumstances. Perhaps make clear how much more interested in future trade we’d be if they could replace it…”',
        'The money isn’t ever found, but you hear through your contacts on the streets that the poorhouses have been funded for the foreseeable future.',
        'A few days later, Apollon appears at your door. “I have a gift from a mutual friend of ours. Thinks you may find some use out of it.” Before you can thank him for the package, he’s gone.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'item', label: 'Gain 1 collective “Harrow-Hook” (item 145).' },
        { type: 'event', label: 'Add event C-46 to the city deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 46 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '130.3': {
      code: '130.3',
      title: 'Chronal Anchor',
      sourcePage: 'Section Book p. 130',
      scenarioNumber: 92,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'There’s a brief moment of silence before more terrifying noises echo throughout the chamber. You ready yourself for the next wave of attackers when dozens more demons emerge from the shadows.',
        'This is too many for you to handle—Qualco’s security system isn’t going to give up easily and it’s clear the only option is to retreat. You grab the temporal matrix, but the moment it leaves the pedestal, the rhythmic white light emanating from the crystal below it abruptly stops. As you turn to flee back into the tunnel that led you here, the earth trembles. A series of strikes from the earth demons destabilizes the cave—pieces of ceiling crash to the ground around you.',
        'You dive through the archway just as the cave collapses, sealing the demons inside. Dusting yourself off, you take a moment to examine the device in your hand. The temporal matrix is still generating a soft humming noise—it must still work!',
        'You glance back at the pile of rubble that used to be Qualco’s Emergency Temporal Stash. Best to get out of here before Qualco comes back.'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'Each character gains 10 XP.' },
        { type: 'item', label: 'Gain “Temporal Matrix” (item 144).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '130.4': {
      code: '130.4',
      title: 'Oozing Grove',
      sourcePage: 'Section Book p. 130',
      scenarioNumber: 76,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The green mold covering the ground ripples and convulses as the final tree crashes to the earth. Maybe it’s your imagination, but you can almost hear it screaming. The slime stops pulsing and seems to settle.',
        'The ooze slurps and squelches as you pour the sticky goo into a container Dominic gave you, starting at the western tree. You take one last look around the farm before you leave. You aren’t sure this land will ever grow crops again, but maybe Dominic can put in a good word with Greymare for you. You cleaned up his property, after all, and it’s always nice to be owed a favor by someone on the City Council.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 131 ─────────────────────────────────────────────────────────────
    '131.1': {
      code: '131.1',
      title: 'Random Scenario: Clockwork Factory',
      sourcePage: 'Section Book p. 131',
      scenarioNumber: 71,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Random Scenario',
      narrative: [
        'Through sheer luck, you stumbled upon an incredibly well preserved, but quite unusual, letter. It’s written in a strange text unlike any language you’ve seen. Surely some academic would love to study this thing, so you drop it off at the University and forget about it.',
        'Some time later, you’re sitting in the Sleeping Lion, listening to a wisecracking Savvas as it entertains the crowd. “And that’s when I said ‘That’s not a guard—that’s two Vermlings in a suit of armor!’” The room roars in laughter. You order another round, but just as you get drawn into the next story, a bookish Orchid in University robes taps you on the shoulder.',
        '“Ahh, y-y-your presence…” she stutters nervously. “Your presence is requested by Dominic Scrim.” You raise an eyebrow, not expecting to hear from Dominic, the researcher studying the history of Gloomhaven, so soon. “He wanted me to inform you it’s a bit of a.. uhh… side project. It’s about the letter you found.”',
        'You smile, wondering what sort of trouble Dominic is going to get you in this time, and make a mental note to check in with him soon.'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Clockwork Factory (71)' }
      ],
      unlocks: [
        { type: 'scenario', number: 71, label: 'Clockwork Factory' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '131.2': {
      code: '131.2',
      title: 'C-37 Resolution',
      sourcePage: 'Section Book p. 131',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-37',
      narrative: [
        'With a startling hum, the Power Core glows with a warm blue light. “We did it! Yes!” The researchers jump and hug each other, unable to contain their excitement. The lead researcher rushes up to you, a huge grin across her face.',
        '“This power source is unlike anything we’ve seen—it’s incredible, really. And with a power reserve like this, it’s a simple matter to convert some of the energy into solid mass, we just need a form to channel this frequency into…” She starts cross-referencing a set of lights to a scribbled chart in her hand, and her eyes widen.',
        '“We can use this to create any object you can dream of!” A Vermling at the back of the room takes another reading, then frowns and shakes his head at the researcher. She quickly revises her statement. “Any object you can dream of, so long as you’re dreaming of a giant steel automaton!”',
        'The Vermling nods.',
        '“Councilwoman Vale asked that you take it out for testing in the field, and please be sure to report back with any findings. Just incredible!”'
      ],
      rules: [],
      rewards: [
        { type: 'item', label: 'Gain “Power Core” (item 134). Remove event C-37 from the city deck.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [
        { deck: 'city', number: 37 }
      ],
      choices: []
    },
    '131.3': {
      code: '131.3',
      title: 'Sulfur Mine',
      sourcePage: 'Section Book p. 131',
      scenarioNumber: 87,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 10-D (door 4; Goal treasure chest; loot x3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '131.4': {
      code: '131.4',
      title: 'Community Service',
      sourcePage: 'Section Book p. 131',
      scenarioNumber: 89,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With the final creature destroyed, you are finally able to turn your attention to the burning tree. You organize the villagers into a fire brigade, ferrying clean water from a nearby river, and manage to put out the blaze. The tree is heavily charred, but it should survive.',
        '“I cannot thank you enough for what you have done, strangers,” the old Inox says. “Thank the Oak Gloomhaven sent their bravest and most honorable warriors to protect us this year.”',
        'She hands you a couple of potions. “Please take these as a token of my thanks. My clan extracts the healing powers of the tree to make them. You are truly Gloomhaven’s finest.”',
        'You head back to Gloomhaven, confident your debt to society is repaid.'
      ],
      rules: [],
      rewards: [
        { type: 'item', label: 'Gain 2 “Major Healing Potion” (item 037).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '131.5': {
      code: '131.5',
      title: 'R-04 Resolution',
      sourcePage: 'Section Book p. 131',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-04',
      narrative: [
        'You hand over the gold and take hold of the metal. You wipe off the grime and slop to discover a foreign contraption made of large gears and many moving parts. If you can figure out what it is, this device might actually be of some worth.'
      ],
      rules: [],
      rewards: [
        { type: 'item', label: 'Gain “Curious Gear” (item 112). Gain global achievement “Ancient Technology”. If this is your fifth “Ancient Technology” global achievement, read 109.3.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If this is your fifth “Ancient Technology” global achievement', targetSection: '109.3' }
      ]
    },

    // ── Page 132 ─────────────────────────────────────────────────────────────
    '132.1': {
      code: '132.1',
      title: 'Random Scenario: Corrupted Cove',
      sourcePage: 'Section Book p. 132',
      scenarioNumber: 69,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Random Scenario',
      narrative: [
        'You flip over the crudely drawn map of the Hook Coast you found, and reread the final paragraph of the letter on the back: “The sea is poisoned with an inky blackness. Instead of breathing in the refreshing smell of saltwater, we choke on a foul, putrid stench. Your aunt showed me a piranha pig she pulled out of the Misty Sea last week – its fins and flesh were rotting away, despite it still being alive. We can’t fish enough food for ourselves, let alone to sell and make a living. Please, send help.”',
        'Whoever was carrying this letter clearly didn’t make it to their intended destination. You bring it to First Shield Harmon, hoping they’ll send their city guard out to help.',
        '“Yours isn’t the first report of this inexplicable rot we’ve received. I wish we could help, but we’re understaffed and overwhelmed as it is. It kills me, but we just can’t spare anyone to look into issues outside the city walls right now. Maybe someone will get to it one day.”',
        'Sounds like that someone, for better or worse, is you.'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Corrupted Cove (69)' }
      ],
      unlocks: [
        { type: 'scenario', number: 69, label: 'Corrupted Cove' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '132.2': {
      code: '132.2',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 132',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-08',
      narrative: [
        '“A Savvas, huh? You don’t breathe, you don’t got blood, you are barely even--hic!--you’re barely even people! And what’s with those chests of yours? All glowy flashy colors like you’re showing off. I heard you get more colors when you learn more… Colors. Or whatever they’re ca--elements! Elements. And I heard if any one of you tries to learn light and dark you go raving mad. That true? Huh? You all think you’re high and mighty. Where’s the liquid even come out, huh—hic!—where’s your drinks go? You got some hole somewhere in you?!”',
        'His friend intervenes, grabbing him by the scruff of the collar. “Please ignore my friend here, he’s just a little into the drink tonight. Doesn’t mean any harm, really sorry.” He fishes out the drunk’s coin purse. “In fact, he’s so sorry he’s going to pick up your next round.”',
        'Your drunken challenger speaks up. “Wait, what? Let me get my suit and I could crush this pile of rocks.”',
        'His friend grabs him by the ear, continuing. “No, you’re getting the next round, so you don’t get beaten to a pulp by some of the strongest mercenaries in here. You couldn’t read the pressure gauge on your suit right now if you tried.”',
        'He turns to you with a weak smile. “Again, he’s really sorry.”'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'Gain collective 5 gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '132.3': {
      code: '132.3',
      title: 'Clockwork Factory',
      sourcePage: 'Section Book p. 132',
      scenarioNumber: 71,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With the last plate activated, a thunderous boom echoes throughout the chamber as massive gears grind to a halt. Unfortunately, the passage of time has caused some deterioration, and you watch as many of the more rusted teeth break off or disintegrate. Some of the gears stop, but others continue to turn.',
        'The room fills with the sounds of metal straining against metal, steam bursting through pipes, and the clattering of screws, bolts, and bearings falling to the floor. A falling support beam crushes one of the factory’s remaining guardians.',
        'Amidst a raucous turmoil of falling machinery and debris, you race for the exit. The underground tunnel collapses behind you an instant after you make it safely outside. The ground rumbles beneath your feet for a few more moments, and then falls eerily quiet.',
        'Dominic is not going to be happy about this.'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'Each character gains 10 XP and 1 checkmark.' },
        { type: 'achievement', label: 'Gain one “Ancient Technology” global achievement. If this is your fifth “Ancient Technology” global achievement, read 109.3.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If this is your fifth “Ancient Technology” global achievement', targetSection: '109.3' }
      ]
    },
    '132.4': {
      code: '132.4',
      title: 'Chasing Secrets',
      sourcePage: 'Section Book p. 132',
      scenarioNumber: 43,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'Argeise wipes the muck of battle from her face. The Vigil soldiers lie in the dirt around you. “They’re not truly gone, unfortunately. There are still plenty of Vigil sympathizers back in the city, in the military especially. But after living with them—working with them—for so long… it felt good to deal a blow to these snakes. To that one especially.” She jerks her head to the Candlekeeper’s body.',
        'You stamp out the final embers and dig through the books you managed to salvage, looking for something that can help you figure out how to unlock the true power within the Eye of the Elements.',
        'Soon, you find a small tome bound in tattered black leather: Elemental Conduits & Rituals of Attunement. You toss it in a saddlebag and ride with Argeise back to Gloomhaven. That was a lot of work for a tiny little book—it had better hold the answers you need.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'achievement', label: 'Gain “The Candle Extinguished” global achievement.' },
        { type: 'scenario', label: 'If Wetlands Ambush (40) is complete: New Scenario: Temple of the Elements (44)' }
      ],
      unlocks: [
        { type: 'scenario', number: 44, label: 'Temple of the Elements' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 133 ─────────────────────────────────────────────────────────────
    '133.1': {
      code: '133.1',
      title: 'Harrower Hive',
      sourcePage: 'Section Book p. 133',
      scenarioNumber: 77,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You pick a few dead bugs out of your clothes. Very few mercenaries have ever seen a Harrower hive, much less walked out of one alive. This should make for a good story for the Sleeping Lion, at least…',
        'Once you’re back outside in the light, you examine the stone tablet you found. It’s covered in strange glyphs and runes, and it is old. Ancient. You don’t understand how you know, but you can feel it deep inside you.',
        'You gently put it in your pack, knowing Dominic is going to trip over himself when he sees this—probably literally.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Immediately read 99.3.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Immediately read 99.3', targetSection: '99.3' }
      ]
    },
    '133.2': {
      code: '133.2',
      title: 'Imbuement 10',
      sourcePage: 'Section Book p. 133',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You stop by Hail’s to show her your progress in filling the urn. “This is all you retrieved? Well, it’s enough for me to start experimenting. Go get me some more.”'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'At the end of the next completed scenario, double all XP characters gained (both from ability cards during the scenario and the scenario completion bonus).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '133.3': {
      code: '133.3',
      title: 'Sulfur Mine',
      sourcePage: 'Section Book p. 133',
      scenarioNumber: 87,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 09-C (doors 2, 3, 4, and 6).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '133.4': {
      code: '133.4',
      title: 'Political Intrigue',
      sourcePage: 'Section Book p. 133',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Personal Quest',
      narrative: [
        'The last vote has been counted, and Gloomhaven has spoken! You’ve been chosen by the people to help lead the city in this time of trial. It is difficult to pry yourself away from the life you’ve been living, but it’s clear there’s a higher calling for your skills at the Council table. You champion not by sword or deed, but through statute and decree.',
        'It is time to make your first choice as a new Councilmember. You’re the deciding vote on where to apply resources.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'The new Councilmember chooses one of the following: Apply funds to Sinking Market to assist in digging out submerged market stalls: Gain 1 Prosperity. OR Apply funds to local traders to import exotic items from abroad: Unlock one random item design.' },
        { type: 'event', label: 'Then, add events C-64 and C-65 to the city deck.' },
        { type: 'other', label: 'Add personal quest 16 to the personal quest deck.' },
        { type: 'unlock', label: 'Open envelope Sunkeeper.' },
        { type: 'other', label: 'The character with the “Political Intrigue” personal quest must retire at some point during this city phase, but does not add the normal events for their class’s retirement.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 64 },
        { deck: 'city', number: 65 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '133.5': {
      code: '133.5',
      title: 'Demon Reputation 12',
      sourcePage: 'Section Book p. 133',
      scenarioNumber: null,
      category: 'reputation',
      isConclusion: false,
      unlockedBy: 'Demon Reputation 12',
      narrative: [
        '“The time has come for my reign to begin.” The image of the Prime Demon hovers before you through a rift in the planes, “Whatever you have done to soften your city’s defenses, your efforts are now complete. My army will soon begin its assault on Gloomhaven.”',
        '“You have some time to prepare, siblings,” Nilba says, “but don’t take too long… If we let the military and merchants reinforce their resolve, all our efforts will be for naught.”',
        '“A rift large enough for our master’s army is not easy to create. There are no suitable sites within Gloomhaven’s walls,” Nilba says, “so we will have to attack from outside the city.”',
        '“As it should be,” Ka’athrash thunders. “I would not take the city by surprise under cover of night—I’ll break Gloomhaven’s defiance in the open light of day, when all may see and kneel in fear. They will watch as I tear a canyon in reality and command the very elements against them. The people will know the face of their conqueror.',
        '“It will take some time to create the rift,” the Prime Demon says to you, “but once I do, we will begin our advance. And you, my champions, will march by my side to glory.”'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Gloomhaven Battlements B (26)' }
      ],
      unlocks: [
        { type: 'scenario', number: 26, label: 'Gloomhaven Battlements B' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 134 ─────────────────────────────────────────────────────────────
    '134.1': {
      code: '134.1',
      title: 'Realm of the Voice',
      sourcePage: 'Section Book p. 134',
      scenarioNumber: 35,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Vocal Chord b has LxC+4 hit points, is an enemy to you and an ally to all monsters. While it is alive, all characters add -1 Move to all their move abilities and all monsters add +1 Move to all their move abilities (this does not affect the move ability that opened the door to this room).',
        'Section Links: When door 2 is opened, read 7.2.',
        'Map reveal: Tiles 07-C and 12-C (doors 1 and 2; token b; treasures 71 and 21).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 2 is opened', targetSection: '7.2' }
      ]
    },
    '134.2': {
      code: '134.2',
      title: 'Random Scenario: Chained Isle',
      sourcePage: 'Section Book p. 134',
      scenarioNumber: 73,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Random Scenario',
      narrative: [
        'Every sailor has heard the ghost stories whispered in the dark corners of taverns about the Chained Isle. Ships pushed into the sharp rocks by mysterious winds on an otherwise calm day. Pained, otherworldly screams drifting over the waves. Adventurers who set out to explore and are never heard from again.',
        'You’ve found a journal with a first-hand account of the origin of the mysterious island. It belonged to an Orchid from a long-dead civilization that experienced some sort of calamity. As demons ravaged the continent, this group of people fled to the sea. Unfortunately, they did not escape unnoticed. When their ship ran aground on the Chained Isle, the monsters caught up to them near a cave.',
        'The writer of the journal hid in the wreckage and later escaped the island on a makeshift raft, but not before witnessing what happened to his friends. According to his writing, the demons severed the souls from their bodies through some inexplicable and supernatural means. Trapped and tethered to the island, their spirits were driven to madness, watching in horror as the demons consumed their former flesh.',
        'If you could find the cave, maybe you can finally put these souls to rest.'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Chained Isle (73)' }
      ],
      unlocks: [
        { type: 'scenario', number: 73, label: 'Chained Isle' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '134.3': {
      code: '134.3',
      title: 'Chronal Anchor',
      sourcePage: 'Section Book p. 134',
      scenarioNumber: 92,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Place one corridor tile in the c hex.',
        'Map reveal: Tile 05-A (token c; treasure 11).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 135 ─────────────────────────────────────────────────────────────
    '135.1': {
      code: '135.1',
      title: 'Silence Falls',
      sourcePage: 'Section Book p. 135',
      scenarioNumber: 100,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The last of the chaos demon energy detonates, sending stone and mortar ricocheting through the air. There’s a moment of silence, then a slow creaking. Cracks spiderweb across the bridge as small pebbles start to break off and fall. You sprint back to land as the cobblestones tremble and the creaking grows louder.',
        'Finally, it happens. Like a wave starting from the center, the bridge collapses with a thundering roar. Debris plummets into the Still River below, huge stone slabs splashing a mountain of water over the retaining wall and into the streets. The cacophony echoes throughout Gloomhaven, and you can already hear the commotion of people waking up, trying to figure out what just happened.',
        'You grab the chalk and scribble “The silent have spoken” on the wall of a nearby building. You throw the still-unconscious Loop over your shoulder and slip into the night, ready for a new dawn.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'reputation', label: 'Lose 2 reputation with the ruling faction.' },
        { type: 'event', label: 'Add event C-60 to the city deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 60 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '135.2': {
      code: '135.2',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 135',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-08',
      narrative: [
        '“A Vermling, huh? Bottom-feeders. Oh sure, some of y’all got those weird psychic-brains, but what do you use it for? Eating dead bodies. Not like, animal bodies like a proper person, either. Other Vermlings, or humans or… Or anything, really. Monsters. Only good thing good about you—hic!—about you is I never met a Vermling that lived past 35. Good riddance, I say!”',
        'His friend steps up, looking down on you. “Did you just pick a fight with my Quatryl friend? He could take you, even drunk as he is.”',
        'Enough is enough. You accept the challenge.'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'SELECTED VERMLING HAS STRONG: You easily pin the Quatryl to the floor, bending his arm behind his back. The bar erupts in excitement and the challenger begrudgingly buys the next round with a semi-convincing apology. Gain collective 10 gold and the selected Vermling character starts the next scenario with Ward.' },
        { type: 'other', label: 'OTHERWISE: The Quatryl may be short, but he’s a scrappy drunken fighter. It doesn’t get too far before the rest of the bar pulls you apart, but it’s clear you weren’t going to come out on top. The selected Vermling character starts the next scenario with Muddle.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '135.3': {
      code: '135.3',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 135',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-10',
      narrative: [
        'A disembodied voice rings in your head: “Resetting crystal matrix. Resetting stash location. Automatic security system initiated. Have a very safe day.”',
        'A klaxon begins to blare. The system rumbles with a grinding crunch, and, without warning, it feels as though your face is melting into your neck, a sensation that leaves you clawing at your skin in horror. After a moment, you get your senses back about you, but there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Each character starts the next scenario with 2 damage and Brittle.' },
        { type: 'event', label: 'Return the event to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '135.4': {
      code: '135.4',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 135',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-53',
      narrative: [
        '“They’re launching their attack! Fire!”'
      ],
      rules: [
        'Special Rules: Draw 4 cards from the Northern Gate pile and sum up the results. If the result exceeds 6, you have successfully repelled the attackers at this gate.',
        'Draw 4 cards from the Western Gate pile and sum up the results. If the result exceeds 4, you have successfully repelled the attackers at this gate.',
        'Section Links: Success at both gates, read 24.3. Success at the Northern Gate only, read 136.3. Success at the Western Gate only, read 52.3. Otherwise, read 127.4.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Success at both gates', targetSection: '24.3' },
        { label: 'Success at the Northern Gate only', targetSection: '136.3' },
        { label: 'Success at the Western Gate only', targetSection: '52.3' },
        { label: 'Otherwise', targetSection: '127.4' }
      ]
    },
    '135.5': {
      code: '135.5',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 135',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-10',
      narrative: [
        'The voice rings out in your head. “The sequence requires six presses, and the first is pressing the center button!”',
        'A klaxon begins to blare. The system rumbles with a grinding crunch, and, without warning, it feels as though your mind is being ripped out through your eyes, a sensation that drops you to your knees in pain. When you get your senses back about you, there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Each character starts the next scenario with 2 damage and discarding 1 card.' },
        { type: 'event', label: 'Return the event to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '135.6': {
      code: '135.6',
      title: 'Imbuement 70',
      sourcePage: 'Section Book p. 135',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        '“We’re close to filling the last of my essence canisters. I’m getting impatient – can you work a little faster?”'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'Add a note to your character sheets: each character’s next enhancement is half its normal cost, after other discounts.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 136 ─────────────────────────────────────────────────────────────
    '136.1': {
      code: '136.1',
      title: 'Political Intrigue',
      sourcePage: 'Section Book p. 136',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: 'Personal Quest',
      narrative: [
        'You’ve earned the support of the factions by being seen with their sponsorship, you’ve drummed up the signatures—it’s time to call a vote.'
      ],
      rules: [
        'Special Rules: Flip a card from the monster attack modifier deck and multiply it by four to get your results at the polls (redraw if the 2x is drawn). If you have the BLACKMAILER party achievement, add an additional 5 to your polling result. Then, add your polling result to the number of votes you have earned.',
        'Section Links: If the value exceeds 33, read 133.4. Otherwise, read 28.2.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If the value exceeds 33', targetSection: '133.4' },
        { label: 'Otherwise', targetSection: '28.2' }
      ]
    },
    '136.2': {
      code: '136.2',
      title: 'Rockslide Ridge',
      sourcePage: 'Section Book p. 136',
      scenarioNumber: 75,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You enter the mouth of the cave and come face-to-face with an angry Inox priest. “You’re trespassing, city rats! Run back down the mountain, or you’ll find yourself buried under the rocks outside!” The cave is littered with piles of odds and ends – looted from unfortunate travelers, no doubt.',
        'You assume a battle stance – you didn’t climb all the way up here just to go home empty-handed.'
      ],
      rules: [
        'Special Rules: Monsters on tile 05-B will not exit that tile. While there are no characters or character summons on tile 05-B, all Inox add +3 Range to their attack abilities.',
        'Map reveal: Tile 05-B (door 1; Goal treasure chests x3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '136.3': {
      code: '136.3',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 136',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-53',
      narrative: [
        '“Hah! Their main forces have been routed! They’re circling around—if we can hold them at the Western Gate, these ancient walls will notch another victory!”'
      ],
      rules: [
        'Special Rules: You may move up to 4 cards from any other piles to the Western Gate pile, then shuffle it. Draw up to 5 cards from the Western Gate pile and sum the results.',
        'Section Links: If the result exceeds 6, read 109.4. Otherwise, read 121.5.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If the result exceeds 6', targetSection: '109.4' },
        { label: 'Otherwise', targetSection: '121.5' }
      ]
    },
    '136.4': {
      code: '136.4',
      title: 'Sulfur Mine',
      sourcePage: 'Section Book p. 136',
      scenarioNumber: 87,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-E (door 3; Goal treasure chest).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '136.5': {
      code: '136.5',
      title: 'Alchemy Lab',
      sourcePage: 'Section Book p. 136',
      scenarioNumber: 62,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-G (door 5; Goal treasure chest).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    }
  });
})();
