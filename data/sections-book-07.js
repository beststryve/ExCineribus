/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 07: Pages 59–68, §§ 59.1–68.4)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 59–68.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '59.1': {
      code: '59.1',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 59',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 08',
      narrative: [
        '“An Orchid, huh? Fancy good-for-nothings. I heard you—hic!—I heard your people know everything. But you won’t tell anybody nothin’. That true? Your fancy High Council has somebody for every single thing, perfect experts. And you won’t share nothing with nobody! Someday you’ll get yours.”',
        'His friend intervenes, grabbing him by the back of his head. “Please ignore my friend here—”',
        'The drunk Quatryl continues. “Yeah, meditate on that! I heard you sleep more than my in-laws! A hundred years is a nap to you, out in the woods, isn’t it?! Sleep this off!”',
        'The Quatryl gives you a punch to the knee and an all-out brawl erupts in the Sleeping Lion. By the time the dust settles, you’ve all been kicked out for the night.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Immobilize.' }
      ]
    },

    '59.2': {
      code: '59.2',
      title: 'Palace of Ice',
      sourcePage: 'Section Book p. 59',
      scenarioNumber: 58,
      category: 'scenario',
      unlockedBy: 'Scenario 58 (When door ① is opened)',
      narrative: [
        'In the main room, a large altar sits near the far wall, but many creatures have gathered here to protect it. Foremost among them are several hooded creatures, floating just above the ground. Upon closer inspection, you realize these aren’t creatures—they’re swarms of creatures. Masses of insects buzzing and moving as one, with grotesque blades, claws, and spines sticking out from under their cloaks. These are Harrower warriors.',
        'The scepter pulses stronger the closer you get to them. It seems to hunger for their energy—to consume them and take their power for itself.'
      ],
      rules: [
        'Scenario Goals: The scenario is complete when the Seeker of Xorn ends their turn adjacent to altar a after the scepter is fully charged. At the end of that round, read § 121.2.',
        'Only the character equipped with the Scepter of Xorn and that character’s summons can cause the Harrower Infesters to suffer damage. They may only be damaged by traps if moved into that trap with forced movement from the character with the Scepter.',
        'The Scepter of Xorn is fully charged when both Harrower Infesters are dead. If the Seeker of Xorn becomes exhausted, the scenario is lost.',
        'Set the round tracker to 1. At the start of round 5, spawn the following monsters at the listed locations based on character count:',
        '2 Characters — b: One normal Cave Bear; c: One normal Living Spirit.',
        '3 Characters — b: One elite Cave Bear; c: Two normal Living Spirits.',
        '4 Characters — b: One normal and one elite Cave Bear; c: One normal and one elite Living Spirit.',
        'Map tile 16-D revealed beyond door ① with altar a, locations b, c, and treasure tile 69 (see Section Book p. 59 map layout).'
      ],
      choices: [
        { label: 'At the end of the round when the Seeker of Xorn ends their turn adjacent to altar a after the scepter is fully charged', targetSection: '121.2' }
      ]
    },

    '59.3': {
      code: '59.3',
      title: 'Chasing Secrets',
      sourcePage: 'Section Book p. 59',
      scenarioNumber: 43,
      category: 'scenario',
      unlockedBy: 'Scenario 43',
      narrative: [
        'Olenna stumbles back and falls. “Stop!” she drops her sword, “I yield. Your strength is proven—you’ll have what you seek.”',
        '“The Vigil is a tick on Gloomhaven’s belly,” Argeise fumes by your side. “Killing her would be a boon to the city.”',
        '“Know this, then, you treacherous pup,” the Candlekeeper snarls. “If I die, the soldiers behind me will set those books aflame before allowing them to fall into your hands.”',
        'You take a look around and see that Trice isn’t bluffing. A few Vigil torchbearers inch toward the wagon—but you might be able to stop them if you’re quick enough. The Candlekeeper pants in the mud at your feet, her eyes fixed squarely on yours.'
      ],
      choices: [
        { label: 'If you accept Candlekeeper Trice’s surrender', targetSection: '41.2' },
        { label: 'If you choose to kill her', targetSection: '77.1' }
      ]
    },

    '60.1': {
      code: '60.1',
      title: 'Sulfur Mine',
      sourcePage: 'Section Book p. 60',
      scenarioNumber: 87,
      category: 'scenario',
      unlockedBy: 'Scenario 87 (When door ① is opened)',
      rules: [
        'Map tile 02-A revealed beyond door ① with a Goal hex (see Section Book p. 60 map layout).'
      ]
    },

    '60.2': {
      code: '60.2',
      title: 'Military Outpost',
      sourcePage: 'Section Book p. 60',
      scenarioNumber: 19,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 19',
      narrative: [
        'First Shield Harmon, Guard Commander of Gloomhaven’s military, slumps in defeat as you enter their office in the West Barracks.',
        '“War comes to Gloomhaven, mercenaries.” They don’t meet your eye. “That’s not a guess, that’s a fact.',
        '“We had one chance—one—to ensure the safety of this city. And now we must fight a war on two fronts, both outside the walls and within.” Tears of rage well in their eyes. “The war ended before it began.',
        '“It was a demon, you know,” they finally square their gaze to yours, “and a group of sellswords, if the report is to be believed.” The accusation hangs silently in the air. “They destroyed our city’s only chance at survival.”',
        'They look like they’re about to strike you. “Do you see now what those demons can do? Those friends of yours in the Sect? My guards lie slaughtered in the mud, our city exposed, and the Council...” The First Shield clears their throat and looks, unblinking, out the window, “Well, we must hope the war comes soon, before I run out of coin to feed my soldiers. Otherwise, there will be nothing but an unguarded stone wall between us and disaster.”',
        'You remain silent as the First Shield rises to their full height. “I would ask you to investigate, mercenaries, as you have in the past,” they shake their head in disgust, “but I don’t trust you. Dismissed.”'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 25 XP.' },
        { type: 'Reputation', label: 'Gain 2 The Sect reputation.' },
        { type: 'Reputation', label: 'Lose 1 The Military reputation.' }
      ]
    },

    '60.3': {
      code: '60.3',
      title: 'Wetlands Ambush',
      sourcePage: 'Section Book p. 60',
      scenarioNumber: 40,
      category: 'scenario',
      unlockedBy: 'Scenario 40',
      rules: [
        'Open all doors ①. Door ② is locked.'
      ],
      choices: [
        { label: 'When all revealed enemies are dead', targetSection: '103.3' }
      ]
    },

    '60.4': {
      code: '60.4',
      title: 'Gloomhaven Square A',
      sourcePage: 'Section Book p. 60',
      scenarioNumber: 23,
      category: 'scenario',
      unlockedBy: 'Scenario 23 (When door ② is opened — Demons Path)',
      narrative: [
        'Jekserah sighs as you kick through the door to her hiding spot. “You must understand that an occupying army of demons is bad for Gloomhaven, yes?” She holds a dagger loosely by her side, apparently unconcerned by your progress through her ranks.',
        '“What do you think those demons will do once they grow bored playing at government, hm?” The merchant’s condescending smile spreads. “They’ll rampage through the streets, slaughtering every parent and child crying in their homes. Our city is doomed, mercenaries, unless you and I stop them! Gloomhaven’s guards may bleed and cower, but my army won’t, and they’re the only ones who can defeat these monsters.',
        '“Here, I’ll demonstrate...” she says calmly—then suddenly flings her dagger at you, leaping behind another group of shambling corpses as she draws her dueling swords.'
      ],
      rules: [
        'At the start of each of Jekserah’s turns, spawn one monster in the empty hex closest to her. This spawned monster does not take a turn during the round in which it is spawned. If the initiative value of Jekserah’s ability card for the round is less than 50, spawn one Living Bones. If it is greater than 50, spawn one Living Corpse. These spawns are all normal for two characters, elite each second spawn for three characters, and all elite for four characters.'
      ]
    },

    '60.5': {
      code: '60.5',
      title: 'The Gloom',
      sourcePage: 'Section Book p. 60',
      scenarioNumber: 56,
      category: 'scenario',
      unlockedBy: 'Scenario 56 (At the start of round 4)',
      narrative: [
        'A slice on the shoulder. A stab through the hip. A gash across the ribs...The Gloom is bloody, its solid body stumbling as its mind continues to spin. It spasms for a brief moment, and you take the chance to knock its blades aside and finally run it through—but your weapon hits nothing but air.',
        '“Too slow,” a miserable voice drips—you see that the Gloom’s corporeal form has faded back to a ghostly blue, and you are pushed back by its deadly power.',
        'The corrupted Aesther burns with anger. “I am the master here, puppet.” The ghoulish voice returns, and its shout is not directed at you. Then the Gloom shrieks and lunges at you once again, a purple hurricane of death and madness.'
      ],
      rules: [
        'The Gloom gains Regenerate. Whenever the Gloom loses Regenerate, he gains Regenerate.',
        'At the start of rounds 6, 9, 12, etc., for that round, the Gloom loses Regenerate and cannot gain Regenerate. On each round except for those, the Gloom gains Regenerate and whenever he loses Regenerate, he gains Regenerate.'
      ]
    },

    '61.1': {
      code: '61.1',
      title: 'R-61 Secret Resolution',
      sourcePage: 'Section Book p. 61',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 61',
      narrative: [
        'UNFETTERED: “Wow! It’s a real one!”',
        '“It can’t be, mom said they can’t move anymore!”',
        '“This one can!”',
        '“Nuh-uh, it’s probably got Vermlings inside. Come on out!”',
        'The Vermlings do not come out from your Unfettered, which seems to be evidence enough for the group of Vermling children to jump in delight. “We pledge fealty to you, the real Automatic King!” One of them rushes up and crowns you with a bone necklace. It doesn’t fit all the way around your neck, but makes a suitable crown.',
        '“Uhm, would you like to meet the old Automatic King?”',
        'You approach the hulking robot, larger than any you’ve seen. As you step forward, it reacts to the energy coming from your power core, the faintest flicker of light returning to its eyes. A compartment in its rusted hand opens with the hiss of a vacuum being breached. Something is inside, and you get the unmistakable feeling it’s meant for you.'
      ],
      rewards: [
        { type: 'Item', label: 'Gain “Necklace of Teeth” (Item 107).' }
      ]
    },

    '61.2': {
      code: '61.2',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 61',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 08',
      narrative: [
        '“A Harrower, huh? A big old pile of bugs. Which one of you is in charge? Hah! I bet you don’t even know! You’re all just a creepy crawly mess strung up in a cloak. I heard when you meet another Harrower you don’t even say hello, you just pass bugs back and forth--hic!--can’t even talk to each other like a... a normal person, you just brain swap. That true?”',
        'Before you can respond, he grabs a clump of bugs from your chest and starts stomping on it. “Remember crawling into my bed while I was sleeping? I bet you’re sorry now!”',
        'With horrified eyes, a friend of the Quatryl rushes up, pushing his friend to the ground. “I am—he is so, so so sorry. Please—” He picks up what’s left of the bugs pulled from inside you, attempting to hand them back in a half-hearted gesture. “I... some of them are probably okay?”',
        'Your drunken Quatryl challenger shouts from the floor. “One ov ’em got in my mouf!”',
        'His friend turns to you with a weak smile. “We are going to make this up to you, everything your table drinks is on us—please don’t murder my friend?”'
      ],
      rewards: [
        { type: 'Gold', label: 'Gain collective 15 gold.' }
      ]
    },

    '61.3': {
      code: '61.3',
      title: 'Deep Ruins',
      sourcePage: 'Section Book p. 61',
      scenarioNumber: 37,
      category: 'scenario',
      unlockedBy: 'Scenario 37 (When door ③ is opened)',
      rules: [
        'Map tile 04-B revealed beyond door ③ with locations a and c (see Section Book p. 61 map layout).'
      ]
    },

    '61.4': {
      code: '61.4',
      title: 'Infernal Throne',
      sourcePage: 'Section Book p. 61',
      scenarioNumber: 27,
      category: 'scenario',
      unlockedBy: 'Scenario 27 (When the Prime Demon is reduced to at most 1/3 HP)',
      rules: [
        'Remove all conditions from the Prime Demon and set his current hit point value to one third his maximum (rounded up). Remove the Prime Demon and the altar from the map. Demons no longer spawn. Door ③ is now unlocked.'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '39.1' }
      ]
    },

    '61.5': {
      code: '61.5',
      title: 'Gloomhaven Battlements A',
      sourcePage: 'Section Book p. 61',
      scenarioNumber: 25,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 25 (Military Path)',
      narrative: [
        'Human war cries mix with demonic wails as your enemies continue to assault the city. Soldiers fall back as wave after wave of elemental demons threaten to overwhelm the exhausted defenders.',
        'Just as you’re about to collapse, the Prime Demon roars in pain and leaps back. All at once the tide of invading demons retreats, rushing to their exhausted monarch as he gallops back toward the enormous elemental rift, his body bristling with arrows.',
        'Before he enters the rift, the Prime Demon turns back with a final threat: “Your time will come, guardians of Gloomhaven,” his voice thunders across the battlefield. “Time and battle wither your bones...but not ours. You have won today,” he admits, “but your walls will crumble, and soon.” With that, he disappears back through the interplanar rift, along with what remains of his assault force.',
        'You look around the battlements and realize the demon is right. Gloomhaven’s defenses are weakened—there’s little chance the city could recover in time to defend against a second assault. There’s only one option, then: if you can’t defend the city, you must stop the demons from coming back—with an attack of your own. You’ll have to enter the rift and destroy the Prime Demon before he can muster the strength for another assault.',
        'The surviving soldiers are bloody and beaten—they would just be a liability inside the rift. So, as usual, it’s up to you. After catching your breath, you heave your weapons over your shoulders and approach the rift. Your bodies are ragged after these two brutal battles, but you know this is Gloomhaven’s only chance for survival. If you don’t win now, you and the whole city are doomed.'
      ],
      unlocks: [
        { type: 'scenario', number: 27, label: 'Infernal Throne (27) [Linked]' }
      ]
    },

    '62.1': {
      code: '62.1',
      title: 'Barrow Lair',
      sourcePage: 'Section Book p. 62',
      scenarioNumber: 8,
      category: 'scenario',
      unlockedBy: 'Scenario 8 (When door ③ is opened)',
      rules: [
        'Map tile 02-B revealed beyond door ③ with treasure tile 36 (see Section Book p. 62 map layout).'
      ],
      choices: [
        { label: 'Return to § 22.3 to reference its special rules and section links, if necessary', targetSection: '22.3' }
      ]
    },

    '62.2': {
      code: '62.2',
      title: 'Plane of Elemental Power',
      sourcePage: 'Section Book p. 62',
      scenarioNumber: 15,
      category: 'scenario',
      unlockedBy: 'Scenario 15 (When door ① is opened)',
      narrative: [
        'The clouds of earth and dust settle behind you as you push farther through the elemental currents. The wall of energy parts and you’re immediately overwhelmed by waves of sweltering heat and blistering cold—a simultaneous combination that defies worldly logic.'
      ],
      rules: [
        'Until door ② is opened, at the start of each round, infuse Fire and Ice.',
        'Map tiles 15-B and 11-E revealed beyond door ① leading to door ② with treasure tile 26 (see Section Book p. 62 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '10.3' }
      ]
    },

    '62.3': {
      code: '62.3',
      title: 'Prosperity 6',
      sourcePage: 'Section Book p. 62',
      scenarioNumber: null,
      category: 'town',
      unlockedBy: 'Prosperity Level 6',
      rewards: [
        { type: 'Events', label: 'Add events C-29 through C-35 to the city deck and events R-26 through R-29 to the road deck.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 29 },
        { deck: 'city', number: 30 },
        { deck: 'city', number: 31 },
        { deck: 'city', number: 32 },
        { deck: 'city', number: 33 },
        { deck: 'city', number: 34 },
        { deck: 'city', number: 35 },
        { deck: 'road', number: 26 },
        { deck: 'road', number: 27 },
        { deck: 'road', number: 28 },
        { deck: 'road', number: 29 }
      ]
    },

    '62.4': {
      code: '62.4',
      title: 'Puzzle Book Page 8 Solve',
      sourcePage: 'Section Book p. 62',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Puzzle Book Page 8 (Sword)',
      narrative: [
        'You unfurl your map of the wilds surrounding Gloomhaven and track a finger from the Frozen Hollow, through various points of interest toward the Red Desert, off the map to the southwest. As you do, the sword surges with power and Dominic jumps in his seat.',
        '“I think that did it!” He moves to inspect the sword closely.',
        '“You know, the Valraths from the Red Desert were the one opponent the humans couldn’t quite defeat. When humans tried to expand to the south across the Stormbrew Plains, they ran afoul of the Valraths, who were interested in their own expansion to the north.',
        '“This began the six-year-long Demon War, which saw countless lives lost on both sides. There were times when both the Storm and the Silence Rivers literally ran red with blood. Some thought the war would never end and the two peoples would end up destroying each other.',
        '“And then, suddenly, the war *did* end. On the eve of what was bound to be one of the bloodiest battles of the war, the commanders of the two armies announced a truce. Humans and Valraths became allies, and the Stormbrew Plains became a neutral zone between the two nations.”',
        'Dominic scratches his beard idly. “I’m still trying to get to the bottom of what caused the truce. Human records are very vague on the subject, but I’d like to try to get my hands on some Valrath historic texts...',
        '“Anyway, the sword. Yes. That is one more piece accounted for. Good work!”'
      ],
      rewards: [
        { type: 'Achievement', label: 'Gain one “Activating the Device” Global achievement. If this is your sixth “Activating the Device” global achievement, read § 97.1.' }
      ],
      choices: [
        { label: 'If this is your sixth “Activating the Device” global achievement', targetSection: '97.1' }
      ]
    },

    '62.5': {
      code: '62.5',
      title: 'Savvas Armory',
      sourcePage: 'Section Book p. 62',
      scenarioNumber: 32,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 32',
      narrative: [
        'You round the corner just as a ball of fire flies in your direction. It explodes against the far wall and collapses the tunnel behind you, cutting off your pursuers. You break into a full sprint, and, within minutes, you emerge from beneath the city, speeding to the safety of the surrounding foothills. You congratulate yourselves on a well-executed heist, then get up and continue your quest with the treasure in hand.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 15 gold.' }
      ],
      choices: [
        { label: 'If Echo Chamber (14) is complete', targetSection: '81.5' },
        { label: 'If Icecrag Ascent (13) is complete and Scorched Summit (29) is incomplete (If both are true, read both sections)', targetSection: '16.3' }
      ]
    },

    '63.1': {
      code: '63.1',
      title: 'Infernal Throne',
      sourcePage: 'Section Book p. 63',
      scenarioNumber: 27,
      category: 'scenario',
      unlockedBy: 'Scenario 27 (When door ① is opened)',
      narrative: [
        'You follow the Prime Demon’s voice through another portal into the main room of the palace. Ka’athrash laughs. “I warned you, mortals,” he thunders. “In this place, I am master—and I cannot be destroyed!”',
        'He places his gigantic hand on a pedestal in front of him, which shimmers with chromatic energy. “And before you die, I tell you this,” the Prime Demon hisses. “As punishment for your arrogance, when I do return to Gloomhaven, I will personally skin and slaughter every last mortal that cowers in its filthy streets.”',
        'With that, prismatic beams of light explode forth from the pedestal, enveloping the Prime Demon in a rippling aura of protection.',
        'You’ve already fought through two brutal battles today, and you can barely stand as the elemental heat saps your strength. But Ka’athrash has spoken truth—no matter your fatigue or the power of your foe, you have no choice. Your only hope is to win this fight, right now.',
        'So, win it you shall.'
      ],
      rules: [
        'Set the round tracker to 1. At the start of each odd round (beginning with round 3), relocate the altar to the other hex in the room containing a letter token, destroying any overlay tiles in that hex and relocate any figure in that hex to the closest empty hex, then spawn one demon adjacent to the altar. If the altar is at a, spawn one Wind Demon. If the altar is at b, spawn one Night Demon. These spawns are normal for two characters, elite each second spawn for three characters, and all elite for four characters.',
        'Door ② is locked.'
      ],
      choices: [
        { label: 'When the Prime Demon is reduced to at most two thirds of his maximum hit point value (rounded up)', targetSection: '23.2' }
      ]
    },

    '63.2': {
      code: '63.2',
      title: 'C-03 Resolution',
      sourcePage: 'Section Book p. 63',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 03',
      narrative: [
        'SELECTED CHARACTER IS QUATRYL, VERMLING, AESTHER, OR HARROWER: “Sorry, it seems like instructions aren’t your strong suit. I’m looking for someone else.” (Rewards: Read Outcome B.)',
        'OTHERWISE: She picks you out of the crowd and invites cheering as you approach the box. Under cover of the applause, she whispers to you without moving her smiling lips: “Follow the instructions inside and you’ll be fine.”',
        'Back to full volume, she addresses the crowd again. “Our brave volunteer is ready to enter the IRON MAELSTROM!”',
        'She loads you in, shutting the door behind you. As you hear the padlocks snapping shut, a panel dislodges, revealing a difficult-but-possible body position for you in lines on the wall. “And now, we will begin to insert the sharpened swords!”',
        'SELECTED CHARACTER IS CHAOTIC: This can’t be right, and there’s certainly a better way to do this. You strike a modified pose as the first of the blades slips past you. At the third, you realize there’s a problem, and, by the sixth, you cry out as a sword goes straight through your belly. The box is opened and the audience looks on in horror as the magician apologizes profusely.',
        'OTHERWISE: You easily strike the position indicated on the side of the wall, and watch with a smile as each blade comes close to your body without piercing you. From the outside, it undoubtedly looks impossible. After all twelve are in, the magician removes them and re-opens the crate, showing you unharmed. You take a bow and leave the stage, where eager audience members rush up and ask what it was like in there. The Magician gives you a wink and a smile and you decide to keep her secret.'
      ],
      rewards: [
        { type: 'Condition', label: 'If Quatryl, Vermling, Aesther, or Harrower: Read Outcome B.' },
        { type: 'Condition', label: 'If Chaotic: This character starts the next scenario with Wound.' },
        { type: 'Reputation', label: 'Otherwise: Gain 1 reputation with any one faction of your choice.' }
      ]
    },

    '64.1': {
      code: '64.1',
      title: 'Oozing Grove',
      sourcePage: 'Section Book p. 64',
      scenarioNumber: 76,
      category: 'scenario',
      unlockedBy: 'Scenario 76 (When door ② is opened)',
      rules: [
        'Set the round tracker to 1.',
        'Map tile 13-B revealed beyond door ② (see Section Book p. 64 map layout).'
      ]
    },

    '64.2': {
      code: '64.2',
      title: 'The Ghost Fortress',
      sourcePage: 'Section Book p. 64',
      scenarioNumber: 21,
      category: 'scenario',
      unlockedBy: 'Scenario 21 (When door ② is opened)',
      narrative: [
        'Fully equipped and ready to go, you swing open the dungeon door and are greeted by sunlight and fresh air. Unfortunately, you’re also greeted by a number of troops massing on the road in front of you, intent on blocking your escape.'
      ],
      rules: [
        'Map tile 11-A revealed beyond door ② leading to door ③ (see Section Book p. 64 map layout).'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '38.4' }
      ]
    },

    '64.3': {
      code: '64.3',
      title: 'Take Back the Trees',
      sourcePage: 'Section Book p. 64',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Take Back the Trees',
      narrative: [
        'You haven’t forgotten. How could you? The screams of your friends and family echo through your nightmares every night. The images of the bandits who destroyed your village are seared into your memory.',
        'The only way you’ve found to cope is by looking for clues to the location of their camp. You’ve searched far and wide, even joining up with some mercenaries to help you cover more ground, but the trail had gone cold.',
        'Until today. While traveling through the wilderness, you saw it. Caught on a tree branch just off the road. A torn piece of purple fabric, flapping in the wind. Heart pounding, vision narrowing, you rush over to investigate. It’s faded, but there’s no doubt. It’s from a cloak, the same kind worn by the bandits who slaughtered your village.',
        'Gazing into the forest, you can just make out an old kivak path through the woods. A calm washes over you. It’s time to get some revenge.'
      ],
      unlocks: [
        { type: 'scenario', number: 59, label: 'Foggy Thicket (59)' }
      ]
    },

    '64.4': {
      code: '64.4',
      title: 'Ancient Cistern',
      sourcePage: 'Section Book p. 64',
      scenarioNumber: 41,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 41',
      narrative: [
        'Hazel emerges from hiding, her braided horsetail necklace swinging softly as she approaches. You know it would be petty to thank the priest for her “help,” but you do it anyway.',
        '“You killed my friends,” the Vermling reminds you. “So, maybe I let the oozes chew on you a bit.”',
        'Now that the monsters are dead, you’re free to examine the chamber. The massive pumps still run black with poisonous water, and the walls glisten beneath a thick coat of sludge. But, as you turn your light, you notice etchings shining faintly through the slime in the center of the far wall.',
        'Hazel moves to investigate. “This is...a ritual of cleansing,” she says. She traces the runes with her finger, mouthing words like a child learning to read. She stares at the pictograms, then back to the text, and finally over to you. “I think I know what to do.”',
        'The priest kneels reverently in the center of the chamber, stuttering through the ancient incantation. The walls begin to glow with a cleansing light, and Hazel heaves a disbelieving laugh as the vile liquid flowing through the pumps transforms first to brown, then to white, and finally to pure, clear water.',
        '“We did it!” the Vermling cackles. “Our city no longer drinks the poison of war.”',
        'Hazel examines the carvings on the wall. “This ritual holds great power,” she says. “I used it to achieve something marvelous, but my own magical talent is limited. If performed by someone more powerful—an Aesther, perhaps—this ritual could cleanse all of Gloomhaven of the Thing beneath the city.”',
        'You know just the Aesther for the job. You take a charcoal rubbing of the wall, and, once the enchantment on the drakescale belts has recharged, you swim back to Gloomhaven to find Hail. And buy new boots.'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 2 Prosperity.' },
        { type: 'Achievement', label: 'Gain “Hallowed Waters” global achievement.' }
      ],
      unlocks: [
        { type: 'scenario', number: 45, label: 'Plane of Night (45)' }
      ]
    },

    '65.1': {
      code: '65.1',
      title: 'Hero’s Mausoleum',
      sourcePage: 'Section Book p. 65',
      scenarioNumber: 65,
      category: 'scenario',
      unlockedBy: 'Scenario 65 (Once the goal treasure has been looted)',
      narrative: [
        'After fighting your way to the shield and vanquishing the last of the dead, you reach up to grab it. The moment you pull the ancient relic from the air, the ground begins to tremble. Smoky wisps of darkness snake out from the walls, darting all over the room. As they touch the piles of dusty remains scattered about the room, the bones come to life, joined by the wailing of tortured spirits.',
        'It looks like the shield wasn’t just floating here on display... it was doing a job: holding back the rest of the army of undead!'
      ],
      rules: [
        'Remove all rubble overlay tiles and spawn the depicted monsters as though the map tiles had just been revealed. If a monster would be placed in an occupied hex, place it in the closest empty hex instead. These spawned monsters do not act this round, they will take their first turns next round.'
      ]
    },

    '65.2': {
      code: '65.2',
      title: 'Savvas Armory',
      sourcePage: 'Section Book p. 65',
      scenarioNumber: 32,
      category: 'scenario',
      unlockedBy: 'Scenario 32 (When door ① is opened)',
      rules: [
        'Map tile 03-D revealed beyond door ① leading to door ② with location c (see Section Book p. 65 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '71.4' }
      ]
    },

    '65.3': {
      code: '65.3',
      title: 'Shrine of the Depths',
      sourcePage: 'Section Book p. 65',
      scenarioNumber: 30,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 30',
      narrative: [
        'You grab hold of the scepter and the building shudders violently. The remaining creatures flee in terror and you consider joining them, but then the shaking stops and a sharp pain pierces your skulls.',
        '“You’ve been misled,” the Voice echoes in your minds, “Do not bring that scepter to my chamber! It wasn’t created to seal my prison—I made it myself, to bind a being far greater and more dangerous than I. But it has been corrupted...I know you must sense that!',
        '“If you free me, I will leave your realm and bring you no harm. But I can’t say the same if you approach with that scepter. Whatever you think you’re doing, you are wrong!”',
        'As quickly as it came, the pain stops. you tighten your grip on the scepter and race out of the shrine. For the first time, the Voice sounded afraid, desperate...which must mean your plan will work. All that’s left to do is to return to the Echo Chamber and silence the Voice for good.'
      ],
      unlocks: [
        { type: 'scenario', number: 35, label: 'Realm of the Voice (35)' }
      ]
    },

    '66.1': {
      code: '66.1',
      title: 'R-04 Resolution',
      sourcePage: 'Section Book p. 66',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 04',
      narrative: [
        'You hand over the gold and the old Vermling hands you a cloudy crystal back. It’s light for a rock, and looking deeply into it is like staring at shifting clouds. A tap with your finger sends it ringing as though it were a clear bell. Strange.',
        '“Fell off the back of a fancy wagon driven by some fancy Savvas. Guess they forgot to lock it. Should’ve used a fancier lock, heh? Yours now.” The merchant roots around in his satchel, finally discovering some old meat. He takes a bite, chewing it thoughtfully.',
        '“I hear Savvas eat rocks. Disgusting.”'
      ],
      rewards: [
        { type: 'Item', label: 'Gain “Resonant Crystal” (Item 135).' }
      ]
    },

    '66.2': {
      code: '66.2',
      title: 'Savvas Armory',
      sourcePage: 'Section Book p. 66',
      scenarioNumber: 32,
      category: 'scenario',
      unlockedBy: 'Scenario 32 (When door ③ is opened)',
      narrative: [
        'You hear the alarm ringing clearly in the distance. You’ve kicked over a hornets’ nest, and it’s only a matter of time before you are swarmed. You enter the inner vault and scan the room. There’s a lot of treasure here, best to just grab it all.'
      ],
      rules: [
        'Spawn one Savvas Lavaflow at c. It is normal for two characters and elite for three or four characters.',
        'Map tile 15-A revealed beyond door ③ with four Goal treasure tiles (see Section Book p. 66 map layout).'
      ],
      choices: [
        { label: 'When the last treasure tile is looted', targetSection: '69.5' }
      ]
    },

    '66.3': {
      code: '66.3',
      title: 'Fading Lighthouse',
      sourcePage: 'Section Book p. 66',
      scenarioNumber: 63,
      category: 'scenario',
      unlockedBy: 'Scenario 63 (When door ② is opened)',
      rules: [
        'Map tile 04-A revealed beyond door ② leading to door ③ with a Goal treasure tile (see Section Book p. 66 map layout).'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '107.2' }
      ]
    },

    '66.4': {
      code: '66.4',
      title: 'Drake Nest',
      sourcePage: 'Section Book p. 66',
      scenarioNumber: 38,
      category: 'scenario',
      unlockedBy: 'Scenario 38 (When door ① or ② is opened)',
      rules: [
        'Map tile 16-A revealed connecting doors ①, ②, ③, ④, and ⑤ (see Section Book p. 66 map layout).'
      ]
    },

    '66.5': {
      code: '66.5',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 66',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 10',
      narrative: [
        'The voice rings out in your head. “The red crystal is pressed fifth, and is the last crystal pressed!”',
        'A klaxon begins to blare. The system rumbles with a grinding crunch, and, without warning, it feels as though someone pressed a heavy boot on your spine, knocking you painfully to the floor.',
        'When you get your senses back about you, there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Suffer 2 damage and Immobilize.' },
        { type: 'Event', label: 'Return the event to the road deck.' }
      ]
    },

    '66.6': {
      code: '66.6',
      title: 'Soultether Retires',
      sourcePage: 'Section Book p. 66',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Soultether Retirement',
      narrative: [
        'The Soultether has completed their lifelong goal and decides to go their separate way. They make their final preparations, unzip the fabric of reality, and step through the rift to new experiences outside the life of a mercenary.'
      ],
      eventsAdded: [
        { deck: 'road', number: 70 }
      ]
    },

    '67.1': {
      code: '67.1',
      title: 'The Last Stand',
      sourcePage: 'Section Book p. 67',
      scenarioNumber: 55,
      category: 'scenario',
      unlockedBy: 'Scenario 55 (At the start of round 15)',
      narrative: [
        '“Do I need to explain what ‘Cover me’ means?” Hail shouts over the monstrous wails of battle.',
        'You explain to her that’s all you’ve been doing.',
        '“Well, cover me better,” she snaps, continuing to pour energy into the Eye of the Elements, “because this is the difference between ‘We’re definitely going to die’ and ‘We’re almost definitely going to die.’”'
      ],
      rules: [
        'At the start of each listed round, spawn the following monsters at the listed locations based on character count:',
        'Round 15, 18, 21, 24, etc. — 2 Characters: c: One normal Deep Terror; e: One normal Chaos Demon; f: One normal and one elite Black Imp; g: One normal Chaos Demon.',
        'Round 15, 18, 21, 24, etc. — 3 Characters: c: One elite Deep Terror; e: One elite Black Imp and one normal Chaos Demon; f: One normal Black Imp and one normal Harrower Infester; g: One normal Chaos Demon.',
        'Round 15, 18, 21, 24, etc. — 4 Characters: c: One elite Deep Terror; e: One elite Chaos Demon; f: Two normal Black Imps and one elite Harrower Infester; g: One normal Chaos Demon.'
      ]
    },

    '67.2': {
      code: '67.2',
      title: 'Martial Study',
      sourcePage: 'Section Book p. 67',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Martial Study',
      narrative: [
        'After so many tries with so many inferior weapons, holding the object you’ve been seeking just feels so right. The balance, the heft... it’s perfect.',
        'Perhaps, someday, you will return to the world of being muscle for hire. But, for now, your path is clear: commune with your chosen weapon, learn its secrets, master it like no other has ever done. For as long as you spent finding it, it will take the rest of your life to hone your craft. You bid your former companions safe hunting, and retreat to the forest to begin your study. with this idyllic instrument. This is where your life really begins.'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Berserker.' },
        { type: 'Retirement', label: 'The character with the “Martial Study” personal quest retires during the next city phase.' }
      ]
    },

    '67.3': {
      code: '67.3',
      title: 'Temple of the Seer',
      sourcePage: 'Section Book p. 67',
      scenarioNumber: 28,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 28',
      narrative: [
        'The seer’s voice rings like a gong. “Well, I think that is just about enough of that.” The walls reverberate, and the corpses of your enemies evaporate into mist.',
        'A great sigh ripples through the temple—the granite floor heaves beneath you as a stale wind rushes past. You realize with a start that the temple isn’t the home of the seer...It is the seer.',
        'In the brief silence of that realization, you step quietly toward an altar at the back of the grand hall. You see a circular indentation in its side with glowing conduits in the bottom, right, and top of the depression.',
        '“Let’s get to it then, shall we?” the voice echoes, “I know why you’ve come. The land is in peril—forces moving in the shadows and all that.',
        '“Travelers who approach my sanctum are normally allowed one question, but I like you lot, and it’s been such a long time since I’ve seen anyone, I’ll give you this one for free. You don’t even have to ask.” The walls of living stone shift once more—you feel as though you might be swallowed into some sort of mountainous stomach.',
        '“The orb you carry—the Eye of the Elements—contains a great power that has only just begun to emerge. It is but one half of a whole, and not until those halves are reunited may your Aesther enemy be killed.',
        '“Yes,” the seer continues, “The Gloom is like your new friend Hail: split across the planes to places I cannot see. But powerful tethers of darkness reach to the Gloom from beyond that veil...and the Eye of the Elements is the bridge that connects them. Until you have truly mastered the Eye’s power—and broken its connection to the Gloom—your victory is impossible.” (39)',
        'The seer pauses. “I hope that’s helpful, but if you need more, I’m not the only one with these answers. Your Aesther friend knows more than she’s saying, though I suppose that’s true for everybody, isn’t it? Others guard knowledge you’ll need to reach your goal, as well.” (42)',
        'The Seer coughs and the room spasms, knocking you off your feet. “Oh my, sorry about that,” the seer apologizes. “It’s just been so long since I’ve spoken this much to anyone. I suppose we’ll need to wrap this up soon.',
        '“So, now I offer your single answer, my intrepid heroes. What do you seek? Great wealth? Great power? Or the thrill of an adventure you may never find without my guidance?”'
      ],
      unlocks: [
        { type: 'scenario', number: 39, label: 'Vibrant Grotto (39)' },
        { type: 'scenario', number: 42, label: 'Secluded Valley (42)' }
      ],
      choices: [
        { label: 'If you choose wealth', targetSection: '72.3' },
        { label: 'If you choose power', targetSection: '75.3' },
        { label: 'If you choose adventure', targetSection: '76.4' }
      ]
    },

    '68.1': {
      code: '68.1',
      title: 'Wetlands Ambush',
      sourcePage: 'Section Book p. 68',
      scenarioNumber: 40,
      category: 'scenario',
      unlockedBy: 'Scenario 40 (When door ② is opened)',
      rules: [
        'All enemies without flying on tile 03-C suffer trap damage and gain Wound.',
        'Map tile 03-C revealed beyond door ② (see Section Book p. 68 map layout).'
      ]
    },

    '68.2': {
      code: '68.2',
      title: 'Arcane Library',
      sourcePage: 'Section Book p. 68',
      scenarioNumber: 88,
      category: 'scenario',
      unlockedBy: 'Scenario 88 (When door ① is opened)',
      rules: [
        'Map tiles 01-C and 07-A revealed beyond door ① leading to door ② (see Section Book p. 68 map layout).'
      ]
    },

    '68.3': {
      code: '68.3',
      title: 'Underwater Lagoon',
      sourcePage: 'Section Book p. 68',
      scenarioNumber: 70,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 70',
      narrative: [
        'Finally, a peace falls over the cavern and you take a moment to savor the calm. You’d love to spend hours here, so far removed from the rigors and annoyances of everyday life. But the captain won’t wait forever, and getting stranded here would certainly not be ideal. You take one last moment to breathe it all in, then head back through the cave and jump into the underwater tunnel.',
        'Luckily, the ship is still right where you left it. You row over to its side and get hoisted back on board. The captain is clearly unhappy with how little you’re carrying – it seems she was expecting a much larger haul of treasure.',
        'You eventually convince her you aren’t hiding any loot. Clearly grumpy, she orders the anchor raised and a course set for Gloomhaven, then retires to her cabin for the rest of the voyage. On the way back, you do note an interesting island in the distance that may be worth exploring at some point.'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 10 XP.' },
        { type: 'Gold', label: 'Gain 10 collective gold.' }
      ],
      unlocks: [
        { type: 'scenario', number: 83, label: 'Lost Island (83)' }
      ]
    },

    '68.4': {
      code: '68.4',
      title: 'Puzzle Book',
      sourcePage: 'Section Book p. 68',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'First Retirement (Puzzle Book Intro)',
      narrative: [
        'It seems everyone wants your help. You woke up this morning to find a note slipped under your door to meet a man in the small auxiliary library of the university. When you enter, however, you find an irritated Valrath woman as well as a man with a look of surprise and confusion on his face. He looks from you to the ornate sword laying on his desk and back again. Eventually, he just shrugs.',
        '“I guess it wasn’t a dream after all,” he says, standing from the desk. “A ghostly woman appeared to me last night saying some mercenaries would come by to help me with a conundrum. I suppose it could have been an Aesther, but that’s even more unlikely than a ghostly apparition...',
        '“Nevermind, come!” The man motions you forward, and you notice he wears a scholar’s robe much too big for him. “Eddica, may we have the room?”',
        'You move forward with apprehension as the Valrath leaves in a huff. If they didn’t send you the note, who did?',
        '“The name’s Dominic Scrim, by the way,” he says. “And Eddica’s my assistant. I’ve been relegated to this obscure corner of the city to watch over the town’s records, but the location has been convenient for research into the complicated history of Gloomhaven.',
        '“But, enough about me!” He gestures towards his desk, on which you notice not only rests the eye-catching sword, but also a small wooden box attached to a scroll. On the scroll are markings in a language you’ve never seen.',
        '“This box was found in the Mouth of Antiquity, the birthplace of human civilization, so they say,” Dominic says, scratching his head. “You see, the first recorded history we have talks about how humans used to live underground in the dark, deep in this cave—the Mouth—and it wasn’t until they emerged from the cave and started building out in the open air that a written language was developed to preserve their knowledge.”',
        'Dominic looks up and sees you are far more interested in the sword than this history lesson. “And, yes, the sword, too. Found in the Red Desert, the birthplace of the Valrath, but it has some of the same markings! There must be some significance to it, but I’ve had no luck in deciphering the writing.”',
        'Dominic shifts his feet nervously. “Since you’re here, just like the woman said you’d be, maybe you could help? I believe the previous owner’s name—Fennec Baggle—is right on the side of the box, if that’s of any help. If you can help decipher it, I’ll even let you keep the sword!”'
      ],
      rewards: [
        { type: 'Puzzle Book', label: 'Open the puzzle book to the first spread.' }
      ]
    }
  });
})();
