/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 02: Pages 9–18, §§ 9.1–18.5)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 9–18.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '9.1': {
      code: '9.1',
      title: 'Training Course',
      sourcePage: 'Section Book p. 9',
      scenarioNumber: null,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Training Course',
      narrative: [
        'You smile through the grit on your face. You’ve still got it. Some of the challengers were tough, but none were as hungry as you.',
        'You swing your weapon through the air one last time, testing its balance. Yeah, you’re ready for some real work.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 2 gold. This reward is in addition to: (1) the gold you gain from converting money tokens to gold based on the scenario level (2 gold for each money token at scenario level 1); (2) the experience you gained from your ability cards during the scenario; (3) the experience you gain from successfully completing a scenario (6 experience at scenario level 1).' }
      ]
    },

    '9.2': {
      code: '9.2',
      title: 'Gloomhaven Square B',
      sourcePage: 'Section Book p. 9',
      scenarioNumber: 24,
      category: 'scenario',
      unlockedBy: 'Scenario 24',
      narrative: [
        'The massacre in the square is horrifying—but war always is. You hear officers cowering in a squat building just behind you, the door barred from the inside. You know from experience that the best way to end a battle is to scatter its commanders. But, just as you approach the door to break it down, an explosion erupts from beyond the threshold, knocking you off your feet and showering you with burning splinters. The gathered officers spring forth with blades in hand, and you see First Shield Harmon whipping the troops into a frenzy. You’re so close to toppling Gloomhaven’s useless military rule, and it’s time to finish the job—there’s really only one thing left to do.',
        'You have to kill Nithran Harmon.'
      ],
      rules: [
        'Set the round tracker to 1. At the start of each even round, spawn one City Guard at a. At the start of each odd round, spawn one City Archer at b (there are no spawns in the current round). These spawns are all normal for two characters, all City Guards are elite and all City Archers are normal for three characters, and all spawns are elite for four characters.'
      ]
    },

    '9.3': {
      code: '9.3',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 9',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 08',
      narrative: [
        '“A Valrath, huh? Demons, the lot of you. Same demons that burn up crops and... Wind. Whatever wind demons do. Wait, no--they suck! That’s... Hic! That’s what they do. You’re not human, you’re a bunch of experiments gone wrong. Monsters. Shouldn’t let you into polite society.”',
        'His friend steps forward, grabbing him by his collar. “Please ignore my friend here, he’s just a little into the drink tonight.”',
        '“No, you don’t get it. These are demons! Go on, do a trick. Make fire shoot out your eyeballs.”',
        'His friend looks mortified. “That’s not a thing they do! They’re just people.” He smacks his Quatryl friend then turns to you with a weak smile. “Please uh, leave the fire in your eyeballs. Again, he’s really sorry.”'
      ],
      rewards: [
        { type: 'Effect', label: 'No effect.' }
      ]
    },

    '9.4': {
      code: '9.4',
      title: 'Temple of the Eclipse',
      sourcePage: 'Section Book p. 9',
      scenarioNumber: 67,
      category: 'scenario',
      unlockedBy: 'Scenario 67',
      narrative: [
        'Finally reaching the entrance to the sanctum, you prepare for the last challenge. You open the door to find a realm stuck between eternal darkness and blinding light. Two huge demons flank a Savvas whose chest pulses with black and golden lights.',
        'You recall the warning on the Wanted poster: it is taboo in Savvas culture to attempt to master both light and dark elements. It’s said the paradox is so strong, the contradictions can tear the mind apart. By the look of sheer insanity on the face of the Savvas in front of you, you can see why this Savvas needs to be put to rest.'
      ],
      rules: [
        'If any character is adjacent to altar a at the end of their turn, they may discard the Crystal of Zenith to move Dark to the inert column and cause the Colorless to suffer LxC damage or discard the Sphere of Midnight to move Light to the inert column and cause the Colorless to suffer LxC damage.',
        'At the end of each of the Colorless’s turns, if Light is strong, they summon one Sun Demon and if Dark is strong, they summon one Night Demon. Then, if they summoned a demon, move the corresponding element to the inert column. These summons are all normal for two characters, elite each second summon for three characters, and all elite for four characters.'
      ]
    },

    '10.1': {
      code: '10.1',
      title: 'Infernal Throne',
      sourcePage: 'Section Book p. 10',
      scenarioNumber: 27,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 27',
      narrative: [
        '“Twenty years I’ve waited for this day,” Demitri Cass gushes in the Gloomhaven Council chamber. “The Merchant’s Revolution is complete. From coast to coast, the Guild now governs every human city on the continent.”',
        'The leader of the Gloomhaven Merchant’s Guild closes his eyes and releases a deep sigh, as if delighting in the finale of a beautiful opera. “You’ll see now, my friends,” he spreads his arms and spins, “This is the beginning of the modern age of Gloomhaven. No more cowardly isolation behind our walls. No more bumbling soldiers playing at government...”',
        'Jekserah limps into the room, her ribs braced with a wide bandage.',
        '“Oh, dear, you look terrible!”',
        'Jekserah laughs with a wince. “Yes, well, at least we made those demons pay,” she turns to you. “And now that you’ve killed that monster, we can root out those Sect vermin who worshiped it.”',
        '“Not only that,” sings Cass, “We can put those guards to proper use as well, clearing the wilds of bandits, and the troublesome Inox too—you shake enough swords at anything, and it’ll get the point!”',
        'Jekserah sits and smiles. “Finally, the road will be safe for caravans to travel,” she says, “And we’ll connect Gloomhaven to the civilized world.”',
        '“And it’s thanks to you, my friends!” Cass beams and nearly shakes your hands, but stops short when he notices the filth of battle still covering your bodies. “Yes, well,” Cass recovers with a smile, “why don’t you all freshen up, have a bath... maybe buy new clothing?” He pinches a pouch of gold between two fingers and extends his arm, maintaining his distance as he deposits the bag into your outstretched hands.',
        '“There, very good. Then come join our celebration in the Guild penthouse this evening,” Cass’s boyish glee returns. “But don’t drink too much, my friends... tomorrow, the real work begins!”'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 25 gold.' },
        { type: 'Reputation', label: 'The Merchant’s Guild reputation can now be increased above 12. Gain 2 The Merchant’s Guild reputation.' },
        { type: 'Reputation', label: 'Lose 10 The Sect and 10 The Military reputation.' },
        { type: 'Achievement', label: 'Gain “Peace Through Bloodshed” and “City Rule: Merchants” global achievements.' },
        { type: 'Envelope', label: 'Open envelope The Merchant’s Guild.' },
        { type: 'Campaign', label: 'Lock the The Sect and The Military 6- and 12-reputation sections on the campaign sheet by filling in their boxes without reading the corresponding sections.' },
        { type: 'Campaign', label: 'Lock Scenarios: 4, 6, 11, 15, 17, 18, 19, and 20.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 36 },
        { deck: 'city', number: 54 },
        { deck: 'city', number: 55 },
        { deck: 'road', number: 38 }
      ],
      unlocks: [
        { type: 'scenario', number: 36, label: 'Abandoned Sewers (36)' }
      ]
    },

    '10.2': {
      code: '10.2',
      title: 'Merchant Reputation 16',
      sourcePage: 'Section Book p. 10',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Merchant’s Guild Reputation 16',
      narrative: [
        '“I’m trying to run a city here! I don’t have time to fight off an invasion.” You enter the room to see Jekserah, looking even redder than normal, surrounded by advisers. She sees you and whips her tail back and forth in frustration. “Can you believe this? After all I’ve done for this city!”',
        'She gestures at a table in front of her, covered in maps of the coast. “Someone has figured out how to control Lurkers. They’ve put together quite the army on the shores east of Gloomhaven. We’re massing the mercenaries and soldiers we have on payroll to defend the city walls, but I want you to get out there and figure out who’s behind this. And when you do?” She smiles. “Then go do what I pay you for.”'
      ],
      unlocks: [
        { type: 'scenario', number: 79, label: 'Lurker Assault (79)' }
      ]
    },

    '10.3': {
      code: '10.3',
      title: 'Plane of Elemental Power',
      sourcePage: 'Section Book p. 10',
      scenarioNumber: 15,
      category: 'scenario',
      unlockedBy: 'Scenario 15',
      narrative: [
        'The assault of the elements slowed you down, but it could not stop you. At last you stand before the rebel demon.',
        '“He sends mortal servants to kill me?” the creature laughs in disbelief. “Then the rumors are true—Ka’athrash really has abandoned this plane to coddle his little pets. Well, then I will show him how fragile you mortals really are.”',
        'She summons a ball of pure, blinding light just as a wave of demons swarm toward you.'
      ],
      rules: [
        'At the start of each round, infuse Light.',
        'a is the Orb of Light. At the start of each round, it moves one hex toward the closest character. Its movement is not affected by overlay tiles and it may occupy the same hex as a figure. If Light is strong or waning, characters and character summons gain disadvantage on all their attacks while within Range 1 of the Orb of Light and monsters gain advantage on all their attacks while within Range 1 of the Orb of Light.',
        'The elite Sun Demon is the Usurper. It has HxC hit points.'
      ]
    },

    '11.1': {
      code: '11.1',
      title: 'Bandit Camp',
      sourcePage: 'Section Book p. 11',
      scenarioNumber: 1,
      category: 'scenario',
      unlockedBy: 'Scenario 1 (When door ① is opened)',
      rules: [
        'Map tile 02-A revealed beyond door ① leading to door ② (see Section Book p. 11 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '43.2' }
      ]
    },

    '11.2': {
      code: '11.2',
      title: 'Decaying Crypt',
      sourcePage: 'Section Book p. 11',
      scenarioNumber: 6,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 6',
      narrative: [
        'The horrible shrieks and moans of the undead still ring in your ears, but it’s a different noise that makes you jump in alarm: the sound of someone clapping. A hooded figure stands at the entrance to the crypt, silhouetted against the daylight.',
        '“Well done, mercenaries, well done,” the figure says, “You do have a way about you.” A man’s voice—you can somehow hear his snake-like grin. “Though I must say, I’m disappointed. I had hoped this honey pot would catch the mama bear, not her little cubs.',
        '“And look what you’ve done to our lovely minions!” he sighs, stepping down to the edge of the torchlight. “We go to the trouble of setting a trap for the Sect, and now all that hard work lies chopped to bits on the floor.”',
        'You draw your weapons, but the figure backs away. “Ah-ah-ah,” he scolds. “I’m here merely to deliver a message: you’ve been deceived.',
        '“You do know what they are, yes? The Savvas and its demon-loving friends?” He chuckles. “They’re cultists. Fanatics. Traitors to Gloomhaven itself.',
        '“Do you imagine the Sect is sending you to assassinate those black-robed maniacs out of a sense of nobility?” A disappointed sigh. “No, my gullible cubs—they’re taking out the competition.”',
        'The glib smile creeps back into his voice. “You’re out here slaughtering their foes, while back in their treasonous little ratholes, those demon-worshipers plot to overthrow the Council, the military—every semblance of order in Gloomhaven. No doubt to sacrifice our people to the latest demon or blood god or whatever-it-is they’re worshiping this week.” The figure waves his hand dismissively.',
        '“Still, though,” he muses. “Still, you’re a useful bunch. Perhaps you’d consider being useful to me, instead. Mercenaries follow coin, yes? I’ll certainly pay you more than whatever coppers those gutter-dwellers have managed to scrounge.',
        '“Think about it.” The man climbs to the doorway, once again a shadow against the cloudy sky. “I presume you know where to find us.” He tosses something down the stairwell and disappears.',
        'A small bag bounces down the steps and opens, spilling gold coins across the floor. And, from the blood-red color of the pouch, you know whose it is. It seems the Merchant’s Guild wants to meet.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 5 gold and 10 XP.' },
        { type: 'Reputation', label: 'Gain 1 The Sect reputation.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 51 }
      ],
      unlocks: [
        { type: 'scenario', number: 11, label: 'Ritual Chamber (11)' }
      ]
    },

    '11.3': {
      code: '11.3',
      title: 'R-26 Resolution',
      sourcePage: 'Section Book p. 11',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 26',
      narrative: [
        'Sure enough, as you step out of the guildhall, a group of reporters is waiting for your statement for the Haven Herald. You give a full account of the body you found in the woods, the guild’s uncaring attitude at its member’s return, and their request that you keep it secret. The whole matter is splashed across the next morning’s paper. At least you were paid for the corpse’s return.'
      ],
      rewards: [
        { type: 'Reputation', label: 'Lose 1 The Merchant’s Guild reputation. Gain 20 collective gold.' }
      ]
    },

    '11.4': {
      code: '11.4',
      title: 'Cargo Ship',
      sourcePage: 'Section Book p. 11',
      scenarioNumber: 95,
      category: 'scenario',
      unlockedBy: 'Scenario 95',
      narrative: [
        'There’s a loud crash and you hear an awful grinding of metal on wood. A door on the opposite side of the hold is blown to splinters as more pirates, monsters, and water streams through.'
      ],
      rules: [
        'Immediately open door ①.',
        'Spawn the following monsters at the listed locations based on character count:',
        '2 Characters — a: One normal Deep Terror.',
        '3 Characters — a: One elite Deep Terror.',
        '4 Characters — b: One normal Deep Terror at each.'
      ]
    },

    '12.1': {
      code: '12.1',
      title: 'Random Scenario: Sunken Vessel',
      sourcePage: 'Section Book p. 12',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Random Scenario Card',
      narrative: [
        'It’s in tatters when you find it, but you manage to fit the fragments of the map back together. You’re missing one of the pieces, but you should be able to fill in the gaps. The map seems to document the location of a forgotten shipwreck off the coast of an island near the Lingering Swamp.',
        'It’ll be a tough journey, and you’ll have to rent a boat, but who knows what treasures await at your destination!'
      ],
      unlocks: [
        { type: 'scenario', number: 68, label: 'Sunken Vessel (68)' }
      ]
    },

    '12.2': {
      code: '12.2',
      title: 'Gloomhaven Warehouse',
      sourcePage: 'Section Book p. 12',
      scenarioNumber: 20,
      category: 'scenario',
      unlockedBy: 'Scenario 20 (When door ① is opened)',
      narrative: [
        'You crash through the door, remembering only too late about Jekserah’s special talent: raising undead minions. As the corpses’ moans rise, you hear the necromancer’s voice through the door at the back of the warehouse, “Kill them, whoever they are, and meet me after!”',
        'You need to get to that back room...but first you’ll need to get past this mob of undead.'
      ],
      rules: [
        'Open all doors ①.'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '18.5' }
      ]
    },

    '12.3': {
      code: '12.3',
      title: 'A Tale to Tell',
      sourcePage: 'Section Book p. 12',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: A Tale to Tell',
      narrative: [
        'Inevitably, some number of people will fail to recover their valuables before they die, or forget, or move on.',
        'You’ve made a name for yourself as something of treasure hound, always able to sniff out where unattended value is hidden. It’s truly unconscionable how often that’s just a wooden chest with a flimsy padlock, but recently you’ve been spotting secret drawers, camouflaged alcoves, and even the occasional trap door filled with gold.',
        'Sitting across the table in the Sleeping Lion, you sort through the baubles you’ve acquired. There’s more danger out there, undoubtedly, but you’ve had your fill of adventure and you have the proof to show for it.',
        'Before you go, you split some of the finery among your team of mercenaries. After all, they’ve earned it for all the times you raced to the chest first.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 20 gold.' },
        { type: 'Personal Quest', label: 'Add personal quest 19 to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Soothsinger.' },
        { type: 'Retirement', label: 'The character with the “A Tale to Tell” personal quest retires during the next city phase.' }
      ]
    },

    '12.4': {
      code: '12.4',
      title: 'Gloomhaven Battlements B',
      sourcePage: 'Section Book p. 12',
      scenarioNumber: 26,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 26',
      narrative: [
        'The First Shield attacks with abandon, their sword swinging wildly as they try to fight you off. But the exhaustion of battle soon catches up to them, and, for an instant, their sword arm droops just low enough to miss a parry. That’s all you needed—your pommel slams into Harmon’s nose and they crumple to their knees.',
        'You kick their blade away and close in for the kill, but the dazed officer isn’t looking at you. Instead, they gaze around the pitched battle in the courtyard. Civilians flee as demons flood over the walls like a rising tide, cutting down any soldier still holding a blade.',
        'You raise your weapon one final time as Harmon pushes up onto all fours, blood dripping from their broken face. It’s a moment that will be immortalized in the coming weeks—in carvings, paintings, sculptures, and songs: First Shield Nithran Harmon, Guard Commander of Gloomhaven’s military, gives the order nobody within the walls thought possible:',
        '“We yield.”',
        'You check your strike.',
        '“We yield,” Harmon coughs. “Stop. We surrender.”',
        'They fall back to their knees and raise empty hands. Blades clang against the courtyard stone as the surviving soldiers follow suit.',
        'The Prime Demon Ka’athrash stalks into the courtyard and meets the officer’s eye. “You promised mercy for those who surrender,” Harmon shakes. “Now honor your word and spare the lives of Gloomhaven’s citizens. You’ll meet no resistance... The city of Gloomhaven is yours.”',
        'Ka’athrash’s smile is unnaturally wide. “Yes, little guard, it is. And I have no interest in my city’s slaughter.” Indeed, you see the demons who only moments ago had been rending armor and flesh have disengaged from combat and now flow calmly eastward through the streets.',
        '“You may keep your petty rituals,” Ka’athrash mocks. “Trade your coin, punish your thieves, worship your tree...” the Prime Demon’s dark eyes glow, “but raise your blades against me again, and I will personally skin and slaughter every mortal who cowers within your delicate walls.”',
        'The Prime Demon beckons you. “Come. We have much to do.” With that, it joins its column of minions moving to the east.',
        'Harmon’s body trembles—whether from exhaustion, blood loss, or terror, you can’t tell—as they meet your eyes and sneer. “Go then, traitors. Your master calls.”'
      ],
      unlocks: [
        { type: 'scenario', number: 23, label: 'Gloomhaven Square A (23) [Linked]' }
      ]
    },

    '13.1': {
      code: '13.1',
      title: 'C-13 Secret Resolution',
      sourcePage: 'Section Book p. 13',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 13',
      narrative: [
        'LURKER: The crowd parts as you move toward the dock, skittering on the same legs that terrify the populace. The Lurkers notice your approach and begin to clack in your direction.',
        'You press your mind out to them: seaweed bending to the will of the tides, moving in harmony. A minnow approaching with curiosity. Warm sand tumbling in the water like a comfortable blanket.',
        'Despite your entreaties, all you get in response is a change in tempo of their clacking. It’s clear these agitated Lurkers aren’t in full control of their faculties. Why aren’t they communicating their thoughts back to you? Despite your efforts, they finally clack one last time in frustration before scuttling back into the ocean. The crowd is very impressed that you managed to ward off the creatures without using force.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Muddle and Regenerate.' },
        { type: 'Reputation', label: 'Gain 2 reputation with any one faction of your choice.' }
      ]
    },

    '13.2': {
      code: '13.2',
      title: 'Inox Encampment',
      sourcePage: 'Section Book p. 13',
      scenarioNumber: 12,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 12',
      narrative: [
        'You complete your grim task. The survivors flee, dragging their wounded comrades into the forest, but that’s for the best—they’ll spread news of their defeat here, breaking the morale of the other thieving clans.',
        'It felt a little dishonorable to attack an unprepared village that seemed mostly at peace, but Jekserah’s heavy bag of coins helps soothe your guilty conscience. “They were murderers and thieves,” she says flatly. “You’ve made the East Road safer for travelers.” Muffled laughter chimes from elsewhere in the apartment.',
        '“I’m pleased with our partnership so far, mercenaries,” Jekserah muses. “I think there may be an even more profitable use for your services.” Her eyes narrow at you, like a jeweler looking for imperfections in her stock. “I’ll think on it.” She signals for her bodyguards to see you out.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 20 gold.' },
        { type: 'Reputation', label: 'Gain 1 The Merchant’s Guild reputation.' }
      ]
    },

    '13.3': {
      code: '13.3',
      title: 'Tribal Assault',
      sourcePage: 'Section Book p. 13',
      scenarioNumber: 49,
      category: 'scenario',
      unlockedBy: 'Scenario 49',
      narrative: [
        'Redthorn carves through the raiders’ ranks, leaving a trail of dead Inox as he rushes toward the chieftain. She meets the Orchid’s eyes and snaps the arrow shaft from her shoulder.',
        '“Do you even remember them?” Redthorn’s weapon trembles in his hand. “Or have you lost count of the lives you’ve taken?” The chieftain smirks but doesn’t answer—vengeful fathers are nothing new in her line of work.'
      ]
    },

    '13.4': {
      code: '13.4',
      title: 'Investigation',
      sourcePage: 'Section Book p. 13',
      scenarioNumber: 18,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 18',
      narrative: [
        'You wipe the blood from your weapons and report your success to First Shield Harmon, then retire to the Sleeping Lion.',
        'You’ve barely begun your meal when an Orchid from the Merchant’s Guild leans over from a nearby table. “Do you think yourselves noble?” he asks. You sigh and crack your knuckles—you had really just planned to grab dinner and a drink, but if this overfed lush wants to pick a fight, you’re more than willing.',
        '“Don’t misunderstand,” the merchant raises his hands. “I ask sincerely. Do you stand against bribery and corruption in all places, or only where your master lets out the leash?” You stand up, you understood him fine the first time.',
        'His smile doesn’t falter. “Alright, one final question, as my last words before you grind me into the floorboards with your signature brutality.” He blinks innocently. “Do you truly think the Merchant’s Guild is the only group bribing Gloomhaven’s soldiers?”',
        'You pause. “Ah, haven’t asked yourselves that, then?” The Orchid’s smile broadens. “Yes, the Guild greases palms where we may,” he admits, “but if we didn’t, someone else would...And those people don’t share our interest in Gloomhaven’s continued prosperity.”',
        'You narrow your eyes and the merchant shrugs. “Well, I’ll just add this—again, before you kill me. If I were working for a military leader, and I discovered their troops were willing to take a few meager coins to abandon that leader, I would wonder whether those troops ever believed in that leader in the first place.”',
        'He removes a blood-red pouch from his belt. “So, as my final act before my unceremonious demise, at least allow me to pay for your drinks...and the next round as well.” He drops a generous amount of gold on your table and your fists drop slightly.',
        '“Do you see?” the Orchid chuckles. “People think coin changes minds, but that’s not so. It merely reveals the truth about those who accept it. And the truth is that neither Gloomhaven’s soldiers—nor, I suspect, yourselves—honestly believe that Nithran Harmon’s corrupt police state is the best future for Gloomhaven.”',
        'The merchant winks, dons his cloak, and walks away unharmed.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 15 gold.' },
        { type: 'Reputation', label: 'Gain 2 The Military reputation and 1 Prosperity.' },
        { type: 'Reputation', label: 'Lose 1 The Merchant’s Guild reputation.' }
      ]
    },

    '14.1': {
      code: '14.1',
      title: 'Icecrag Ascent',
      sourcePage: 'Section Book p. 14',
      scenarioNumber: 13,
      category: 'scenario',
      unlockedBy: 'Scenario 13 (When door ① is opened)',
      narrative: [
        'You hack your way through the hunting pack, but you hear more wolves barking from close behind—you’d better run before they catch up. You wade through the falling powder as quickly as you can, but then that screeching sound begins again, much closer this time. You squint through the storm and see red shapes scurrying toward you.'
      ],
      rules: [
        'At the start of each round, spawn one Hound in any starting hex. These spawns are normal for two characters, elite each second spawning for three characters, and all elite for four characters.'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '35.3' }
      ]
    },

    '14.2': {
      code: '14.2',
      title: 'Wetlands Ambush',
      sourcePage: 'Section Book p. 14',
      scenarioNumber: 40,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 40',
      narrative: [
        'You step back onto the road, leaving your enemies to sink into the swamp. You wanted to push through to the end of your journey today, but now you’ll need to make camp to bandage up after that unexpected fight. “Okay, are you ready?” Hail asks. “We’ve found the place, but I need some idea of what to do once we get there. If we don’t have what we need now, maybe someone back in Gloomhaven can help us.”',
        'You nod and gaze over the ridge to the ancient temple, where something catches your eye: a handful of dark figures climb the slope toward the base of the tower. Maybe they were already there, you think—or maybe they slipped by while the guards were distracted with you.'
      ],
      rewards: [
        { type: 'Scenario', label: 'If Chasing Secrets (43) is complete: New Scenario: Temple of the Elements (44).' }
      ],
      unlocks: [
        { type: 'scenario', number: 44, label: 'Temple of the Elements (44) [If Chasing Secrets (43) is complete]' }
      ]
    },

    '14.3': {
      code: '14.3',
      title: 'Aberrant Slayer',
      sourcePage: 'Section Book p. 14',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Aberrant Slayer',
      narrative: [
        'The visions and blackouts have become waking nightmares and wild rages. The demon haunts you. It fills your head with images of violence and mayhem, tempting and corrupting you.',
        'Mercenary work provides a healthy outlet—and a convenient cover—but it won’t be long now. Over five thousand years ago, demons invaded this world and ravaged it. Today, this demon is invading your mind and is close to destroying it completely. But, as it burrows deeper into your thoughts, you catch glimpses of its own: a chaotic vortex of flames and frost, swirls of light mixed with darkness, tornados of earth and wind.',
        'Through research and trials, you’ve learned much about the intersection of elements and demons. It’s common knowledge that each demon is formed from the essence of its own elemental plane. But what many don’t know is that, in rare circumstances, the energy from several planes can mix to form something truly terrible—a chaos demon.',
        'And, even more rarely, a chaos demon can assume a greater intelligence, take on unique powers and properties, and further upset the natural balance by corrupting and controlling other demons. You have a sinking feeling your inner demon is no typical chaos demon.',
        'While experimenting with ways to observe and harness different types of elemental energy, you’ve developed a ritual that might provide the physical location of your tormentor.',
        'It’s early evening, and you chose this spot on the way to the Highlands north of the Watcher Mountains carefully. Time to begin the ceremony. You kneel and place your carefully selected materials in front of you. An enchanted canteen of frozen water—ice. A mound of dirt—earth. A lit candle—flame. The candle flickers briefly as you feel the breeze against your face—wind.',
        'Muttering ancient, near-forgotten words, all that’s left is to wait for twilight. In the instant, the sun crosses the horizon, light and darkness balanced, all six elements represented equally. For just that moment, your spirit reaches out to touch the larger multiverse. You feel elements working in unison, the rivers and eddies of the various planes mixing together. You can perceive where the flow of energies is smooth and tranquil and where they violently crash into each other.',
        'Then, the moment is gone. The sun continues to set, the balance is disrupted. But it was long enough—you sensed the turmoil caused by the chaos demon, and you know where to find it.',
        'It’s time to put an end to this.'
      ],
      unlocks: [
        { type: 'scenario', number: 64, label: 'Roots of Chaos (64)' }
      ]
    },

    '15.1': {
      code: '15.1',
      title: 'Forgotten Crypt',
      sourcePage: 'Section Book p. 15',
      scenarioNumber: 5,
      category: 'scenario',
      unlockedBy: 'Scenario 5 (When door ① is opened)',
      rules: [
        'Map tile 04-A revealed beyond door ① leading to door ② with location d (see Section Book p. 15 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '37.1' }
      ]
    },

    '15.2': {
      code: '15.2',
      title: 'Barrow Lair',
      sourcePage: 'Section Book p. 15',
      scenarioNumber: 8,
      category: 'scenario',
      unlockedBy: 'Scenario 8 (When door ② is opened)',
      choices: [
        { label: 'Return to § 22.3 to reference its special rules and section links, if necessary', targetSection: '22.3' }
      ]
    },

    '15.3': {
      code: '15.3',
      title: 'Berserker Retires',
      sourcePage: 'Section Book p. 15',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Berserker Retirement',
      narrative: [
        'With two sharp axes and the pack on their back, the Berserker walks out of their quarters for the last time. You’ve been a grounding force in their life, and you can’t help but be concerned with where they’ll go from here.'
      ],
      eventsAdded: [
        { deck: 'road', number: 63 },
        { deck: 'road', number: 64 }
      ]
    },

    '15.4': {
      code: '15.4',
      title: 'Lost Island',
      sourcePage: 'Section Book p. 15',
      scenarioNumber: 83,
      category: 'scenario',
      unlockedBy: 'Scenario 83 (When door ③ is opened)',
      rules: [
        'Map tile 01-B revealed beyond door ③ with treasure tile 57 (see Section Book p. 15 map layout).'
      ]
    },

    '15.5': {
      code: '15.5',
      title: 'C-32 Resolution',
      sourcePage: 'Section Book p. 15',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 32',
      narrative: [
        '“I knew it! They’re still out there, somewhere!” His entire demeanor changes, suddenly looking alert and alive. “They were watching me, I could hear them, but then, one day, they went quiet. But knowing they’re out there, still... it’s a good feeling. Drinks are on me!”'
      ],
      rewards: [
        { type: 'Gold', label: 'Gain 10 collective gold.' }
      ]
    },

    '15.6': {
      code: '15.6',
      title: 'Puzzle Book Page 7 Solve',
      sourcePage: 'Section Book p. 15',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Puzzle Book Page 7',
      narrative: [
        'You stand next to Dominic, staring down at his desk. On it are six disparate objects, somehow connected by the strange box.',
        '“I agree that these are what the parchment references, but I don’t...” Dominic trails off as he handles the objects.',
        '“What if...” He begins mumbling to himself while he moves the objects around, pressing them against each other. “Hmm... no... oh, but maybe...”',
        'You watch as he carefully fits each piece together to form a larger contraption. His eyes light up when it’s finished, but nothing else happens. The collection of monster parts acts as a sort of pump handle, but priming it has no effect.',
        '“I believe each of these six items are currently dormant—lacking power. But, if we were to activate each of them and then reassemble the device, that could be the solution.”',
        'He lays them all back out on the table in a line and points at them one by one:',
        '“That one,” he points to your sword, “came from the Red Desert, far to the southwest. “You may want to trace back its journey, returning it to its source. It was found in the mountains north of here.” Turn to page 8 of the puzzle book.',
        '“That one,” he points to the wooden flute, “makes an almost otherworldly sound. You’ll need to find a very special voice in the mountains where the winged beasts fly to fill it with the proper music.” (Also on page 8 of the puzzle book.)',
        '“That one,” he points to the canister inlaid with emeralds, “came from the Corpsewood, stuck in an ooze nest. I believe filling it with ooze again may do the trick, and I know just the way to get that done.” Turn to page 9 of the puzzle book.',
        '“That one,” he points to the intricate talisman with the ruby, “supposedly belonged to some ancient seer around here, in some temple high up in the Watcher Mountains. If you were to return it, you might just be able to discover its secrets.” (Also on page 9 of the puzzle book.)',
        '“That one,” he points to the lantern of black metal, “came from some place very dark. It is a lamp that projects darkness, and I think you’ll need to return it to the heart of night to relight it.” Turn to page 10 of the puzzle book.',
        '“That one,” he points to the crude collection of monster limbs, “is just a bunch of gross monster parts. Perhaps by facing the type of monsters the parts came from in battle, the piece will become activated.” Turn to page 11 of the puzzle book.'
      ],
      unlocks: [
        { type: 'scenario', number: 76, label: 'Oozing Grove (76)' }
      ]
    },

    '16.1': {
      code: '16.1',
      title: 'Ruinous Crypt',
      sourcePage: 'Section Book p. 16',
      scenarioNumber: 2,
      category: 'scenario',
      unlockedBy: 'Scenario 2 (When door ① is opened)',
      rules: [
        'Map tile 12-A revealed beyond door ① with treasure tile 17 (see Section Book p. 16 map layout).'
      ]
    },

    '16.2': {
      code: '16.2',
      title: 'Sawbones Retires',
      sourcePage: 'Section Book p. 16',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Sawbones Retirement',
      narrative: [
        'Having achieved what they set out to do, the Sawbones is ready to let the mercenary life go.'
      ],
      rewards: [
        { type: 'Retirement', label: 'The player retiring the Sawbones may select from the following retirement options: The Sawbones will go to work at the Temple of the Great Oak (Add event C-93 to the city deck) OR The Sawbones will strike out on their own in pursuit of adventure (Add event C-92 to the city deck).' }
      ],
      eventsAdded: [
        { deck: 'city', number: 92 },
        { deck: 'city', number: 93 }
      ]
    },

    '16.3': {
      code: '16.3',
      title: 'Savvas Armory',
      sourcePage: 'Section Book p. 16',
      scenarioNumber: 32,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 32',
      narrative: [
        'Your escape was a blur, but you did manage to grab the specimen jar containing the drake’s stolen fire gland.',
        'You could bring the trophy back to the drake...but if you want to kill the monster later, there would be no point in helping him now.'
      ],
      choices: [
        { label: 'If you want to return the drake’s stolen fire gland (this will be your only chance to do so)', targetSection: '78.6' }
      ]
    },

    '16.4': {
      code: '16.4',
      title: 'Echo Chamber',
      sourcePage: 'Section Book p. 16',
      scenarioNumber: 14,
      category: 'scenario',
      unlockedBy: 'Scenario 14 (When door ① or ② is opened)',
      rules: [
        'Map tiles 01-D and 07-C revealed beyond doors ① and ② (see Section Book p. 16 map layout).'
      ]
    },

    '16.5': {
      code: '16.5',
      title: 'Prosperity 5',
      sourcePage: 'Section Book p. 16',
      scenarioNumber: null,
      category: 'town',
      unlockedBy: 'Prosperity Level 5',
      narrative: [
        'You stop by to visit Hail, who has an update for you regarding the essence-gathering experiment. “I’ve figured out a way to pull more essence from your enemies. This may have some unforeseen consequences though, which could make them more dangerous. I assume that won’t be a problem for you?”'
      ],
      rewards: [
        { type: 'Campaign', label: 'You can now optionally use Advanced Monster Imbuement. Read the second part of Appendix F.' }
      ]
    },

    '16.6': {
      code: '16.6',
      title: 'Investigation',
      sourcePage: 'Section Book p. 16',
      scenarioNumber: 18,
      category: 'scenario',
      unlockedBy: 'Scenario 18 (When door ② is opened)',
      narrative: [
        'You open the door to the hideout, surprising a bunch of guards in the middle of a card game. They’re quick to their feet, and they don’t look like they plan to let you play.'
      ],
      rules: [
        'Door ⑤ is locked. It unlocks when all revealed enemies are dead.'
      ],
      choices: [
        { label: 'When door ⑤ is opened', targetSection: '69.3' }
      ]
    },

    '17.1': {
      code: '17.1',
      title: 'Gloomhaven Warehouse',
      sourcePage: 'Section Book p. 17',
      scenarioNumber: 20,
      category: 'scenario',
      unlockedBy: 'Scenario 20 (When door ③ is opened)',
      narrative: [
        'Barreling through the gauntlet of storage shelves, traps, and undead, you finally make it to the back room of the warehouse, coming face-to-face with Jekserah’s two Inox bodyguards. The Valrath merchant has already made her escape, which is fine with you—she wasn’t your target anyway.',
        'You wipe the sweat from your face as the mountainous Inox guards advance, determined to destroy you once and for all.'
      ],
      rules: [
        'The Inox Bodyguards treat all hexes containing obstacles as empty unless occupied by another figure. If they enter a hex containing an obstacle, destroy that obstacle and all characters and character summons adjacent to the hex or hexes the obstacle occupied suffer hazardous terrain damage.'
      ]
    },

    '17.2': {
      code: '17.2',
      title: 'Pursuit of Proficiency',
      sourcePage: 'Section Book p. 17',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Pursuit of Proficiency',
      narrative: [
        '“Mastery.”',
        'You’ve known others who have dedicated their lives to singular study. Fools.',
        'They can wield a knife and slice wings from an imp before it finishes chattering its nonsense curses. A waste.',
        'You’ve known the chef who can concoct a delicacy from the rarest of tin-berries, just turned green and ripe that very morning. But if you need a scrambled egg, they’re as helpless as a child.',
        'Not you. You’ve lived the breadth of the world. You needn’t hone a specific skill into the ground—you have learned from all reaches, all disciplines. Every event, every scenario is a source of learning, growing, expanding your mind and your capabilities.',
        'You will never truly stop learning, but it is time to take a new path, away from the life of these mercenaries. This has been a lengthy chapter, but it will not define you... there is so much more to discover.'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Elementalist.' },
        { type: 'Retirement', label: 'The character with the “Pursuit of Proficiency” personal quest retires during the next city phase.' }
      ]
    },

    '17.3': {
      code: '17.3',
      title: 'R-03 Resolution',
      sourcePage: 'Section Book p. 17',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 03',
      narrative: [
        '“I bought all kinds of stuff to try to stop the curse from spreading. Some things worked, some stuff didn’t. Like a hat made of smoke. That blew away, waste of fifty gold, frankly. Or this glass eye. This one worked okay. Sometimes it blinks at me, weirds me out. Hey—come to think of it, you should have it for helping share the burden!”'
      ],
      rewards: [
        { type: 'Item', label: 'Gain “Lucky Eye” (Item 105).' }
      ]
    },

    '17.4': {
      code: '17.4',
      title: 'Inox Encampment',
      sourcePage: 'Section Book p. 17',
      scenarioNumber: 12,
      category: 'scenario',
      unlockedBy: 'Scenario 12 (When door ① is opened)',
      rules: [
        'Map tile 02-D revealed beyond door ① (see Section Book p. 17 map layout).'
      ]
    },

    '17.5': {
      code: '17.5',
      title: 'Bandit Camp',
      sourcePage: 'Section Book p. 17',
      scenarioNumber: 1,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 1',
      narrative: [
        'The bandits’ loot lies scattered among their bodies, the luxurious fabrics ruined with dirt and blood. You leave the carnage behind and enter the main tent, looking for any riches to salvage. Nothing of value remains—just your luck—but you do find a rusty lockbox containing some empty red coin pouches and a ledger. It appears the bandits had moved beyond simple raids on unsuspecting caravans, securing more reliable sources of income: one from inside Gloomhaven, and another from a group just north of the city. Both clients appeared to be paying for regular updates on the comings and goings of Gloomhaven’s military.',
        '“Do one job, get paid twice.” These bandits would have made decent mercenaries. You shake off the thought as you grab the thieves’ ledger and head back to Gloomhaven.',
        'You collect your reward from the military, then find Jekserah back at the Sleeping Lion Inn. “It’s always nice to see thieves get their due.” She counts out coins as she speaks, her bracelets jingling softly. “We’ll work together again soon, I’m sure.” She scoops the gold into a blood-red pouch and slides it across the table.',
        '“It’s so difficult to find associates you can trust.”'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 10 gold.' },
        { type: 'Reputation', label: 'Gain 1 The Merchant’s Guild and 1 The Military reputation.' }
      ],
      unlocks: [
        { type: 'scenario', number: 2, label: 'Ruinous Crypt (2)' }
      ]
    },

    '18.1': {
      code: '18.1',
      title: 'R-63 Resolution',
      sourcePage: 'Section Book p. 18',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 63',
      narrative: [
        'You know that leaving a witness will have an impact on your reputation around town, so it’s cleaner for everyone to tie up that loose end. Well, almost everyone.',
        'As you survey the carnage and confirm there are no more survivors, you find the Berserker’s axe discarded in the tall grass. Could come in handy, assuming you can get the bloodstains off.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Suffer 3 damage.' },
        { type: 'Item', label: 'Gain Item “Bloody Axe” (138).' }
      ]
    },

    '18.2': {
      code: '18.2',
      title: 'Ruinous Crypt',
      sourcePage: 'Section Book p. 18',
      scenarioNumber: 2,
      category: 'scenario',
      unlockedBy: 'Scenario 2 (When door ② is opened)',
      rules: [
        'Map tile 12-D revealed beyond door ② with treasure tile 49 (see Section Book p. 18 map layout).'
      ]
    },

    '18.3': {
      code: '18.3',
      title: 'Icecrag Ascent',
      sourcePage: 'Section Book p. 18',
      scenarioNumber: 13,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 13',
      narrative: [
        'The wind calms as you approach the shoulder of Icecrag Peak. You’re above the clouds now, and the air is thin and clear...which makes it very easy to see the enormous winged lizard watching you from atop a jagged boulder.',
        '“Welcome to my mountain, trespassers.” The creature’s voice booms with surprising eloquence. “Fortunately for you, I’ve just eaten, so I could be convinced to let you live—if you agree to help me with a small matter of vengeance.”',
        'He raises his head in indignation. “A group of Savvas subdued me in my sleep and removed one of my flame glands, presumably to study,” the gargantuan drake snarls. “I can’t allow them to go unpunished. Therefore, kindly travel to their city of Allikia, kill as many as you can, and retrieve my stolen fire gland.” His wicked claws clack against its stone perch.',
        '“Or, if you wish to be cliché,” the monster sighs, “you could climb to my lair and try to kill me. Slay the dragon, save the princess, and all that storybook nonsense.',
        '“Except I have no princess,” he says, “and I’m not a dragon—just a drake who has lived a long time and ended the lives of many would-be ‘dragon slayers’ dreaming of glory and gold.”',
        'The mighty drake unfolds his wings and prepares to take off. “So, off you go to Allikia, then. Or, if you prefer, to my nest, where you will most assuredly die.”',
        '“...It’s so difficult to find associates you can trust.”'
      ],
      choices: [
        { label: 'If Scenario 32 is complete', targetSection: '51.1' }
      ],
      unlocks: [
        { type: 'scenario', number: 29, label: 'Scorched Summit (29) [Otherwise]' },
        { type: 'scenario', number: 32, label: 'Savvas Armory (32) [Otherwise]' }
      ]
    },

    '18.4': {
      code: '18.4',
      title: 'Decrepit Wood',
      sourcePage: 'Section Book p. 18',
      scenarioNumber: 31,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 31',
      narrative: [
        'The Harrowers put up a vicious fight, but, in the end, they fall just like any other foe. Feeling the rot of this place seeping into your bones, you hurriedly ransack the dwelling, locating the small, unassuming earthenware pot the Voice sent you for.'
      ],
      choices: [
        { label: 'If Savvas Armory (32) is complete', targetSection: '26.6' },
        { label: 'Otherwise', targetSection: '76.1' }
      ]
    },

    '18.5': {
      code: '18.5',
      title: 'Gloomhaven Warehouse',
      sourcePage: 'Section Book p. 18',
      scenarioNumber: 20,
      category: 'scenario',
      unlockedBy: 'Scenario 20 (When door ② is opened)',
      rules: [
        'Map tile 10-D revealed beyond door ② leading to door ③ with treasure tile 52 (see Section Book p. 18 map layout).'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '17.1' }
      ]
    }
  });
})();
