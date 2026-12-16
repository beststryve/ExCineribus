/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 08: Pages 69–78, §§ 69.1–78.6)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 69–78.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '69.1': {
      code: '69.1',
      title: 'Infernal Throne',
      sourcePage: 'Section Book p. 69',
      scenarioNumber: 27,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 27',
      narrative: [
        'Ka’athrash, Prime Demon of the Elemental Plane of Power, screams with a thousand voices as his body finally falls. You watch as his terrifying form disintegrates into streams of ice, light, and fire, flowing away to rejoin the mindless chaos of the elemental plane.',
        'Suddenly the walls crack and shatter in a shower of light, and there, floating over the ruined pedestal in the center of the chamber, is your way home: an enormous interplanar rift—the same one Ka’athrash used to bring his army to Gloomhaven.',
        'You step through and fall into the trampled mud on the other side of the portal, which closes behind you with a wave of force. You feel like you could sleep forever, right here in the mucky field, but you force yourself onto your feet and stagger toward Gloomhaven, covered in filth and the blood of your foes.',
        'The gates open as you enter the city to roaring cheers from the citizens in the streets. It’s all you can do to manage a wave and a smile. In your exhaustion you can’t even remember who won control of the city—how many battles ago was that?—and you trudge forward with only two questions on your mind: is the Sleeping Lion still standing, and, if so, how much of a tab can you run up before you fall asleep?'
      ],
      choices: [
        { label: 'If you sided with the Merchants', targetSection: '10.1' },
        { label: 'If you sided with the Military', targetSection: '50.2' }
      ]
    },

    '69.2': {
      code: '69.2',
      title: 'Tribal Assault',
      sourcePage: 'Section Book p. 69',
      scenarioNumber: 49,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 49',
      narrative: [
        'You untie the captive Orchids and help them to their feet. They offer their thanks with subdued nods, but do not meet your eyes.',
        '“We’re a reserved people,” Redthorn steps to your side. “Don’t expect a feast from them. But they know they’d have been slaughtered or worse if we hadn’t come when we did.”',
        'The Orchid’s eyes shimmer. “I still feel it in my stomach.” He tries to take a breath and chokes. “Their faces, their—” He crouches and sobs into his fists, finally overtaken by the agony he’d held back since his family’s death at the slavers’ hands.',
        'When he can breathe again, he looks down at the Inox chieftain’s corpse with clear eyes. “Somehow I thought slaying their killer would make it go away...”',
        'Redthorn’s chest still heaves, but a darkness has lifted from somewhere within. “My journey to peace will be longer yet, I fear.”',
        '“But now I must pay my debt to you.” He kneels by a creek as he speaks. “Something evil lies in the heart of the forest. When you are ready to face it, I will show you the way.”',
        'He scoops the running water with his hands, finally able to wash the blood from his body.'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' }
      ],
      unlocks: [
        { type: 'scenario', number: 52, label: 'Shadow Weald (52)' }
      ]
    },

    '69.3': {
      code: '69.3',
      title: 'Investigation',
      sourcePage: 'Section Book p. 69',
      scenarioNumber: 18,
      category: 'scenario',
      unlockedBy: 'Scenario 18 (When door ⑤ is opened)',
      narrative: [
        'One of the guards yanks open the door and runs into the next room: “Sir, there are—” a solid boot to the back sends him sprawling across the floor, unconscious.',
        'An officer rises from a table in the back of the room. “The jig ain’t up yet, lads,” he roars. “Let’s kill these bastards and toss ’em to the hounds!”',
        'Apparently they haven’t heard about the hounds.'
      ],
      rules: [
        'The elite City Guard is the Corrupt City Guard. He has HxC hit points.',
        'Map tile 04-B revealed beyond door ⑤ (see Section Book p. 69 map layout).'
      ]
    },

    '69.4': {
      code: '69.4',
      title: 'R-55 Resolution',
      sourcePage: 'Section Book p. 69',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 55',
      narrative: [
        'The earth parts, and out flows a stream of exoskeletons—thousands of insects seeing the light of the sun for the first time. Their slumber has ended. An impossible number flow around you, inspecting you, touching and confirming your presence. Satisfied, the hive spreads outwards and dissolves into the ground, a wave of movement that leaves fresh, aerated land behind them as far as the eye can see. You find they’ve left you knowledge of something, formerly forgotten, from the world of the underground.'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 2 Prosperity. Gain 1 random item design.' }
      ]
    },

    '69.5': {
      code: '69.5',
      title: 'Savvas Armory',
      sourcePage: 'Section Book p. 69',
      scenarioNumber: 32,
      category: 'scenario',
      unlockedBy: 'Scenario 32 (When the last treasure tile is looted)',
      rules: [
        'Spawn one Savvas Icestorm at c. It is normal for two or three characters and elite for four characters.',
        'Each a is now an escape hex.'
      ]
    },

    '70.1': {
      code: '70.1',
      title: 'Decrepit Wood',
      sourcePage: 'Section Book p. 70',
      scenarioNumber: 31,
      category: 'scenario',
      unlockedBy: 'Scenario 31 (When door ③ or ④ is opened)',
      rules: [
        'Lock the door that is unopened.',
        'Map tile 07-D revealed connecting doors ③ and ④ with a Goal treasure tile (see Section Book p. 70 map layout).'
      ]
    },

    '70.2': {
      code: '70.2',
      title: 'Scorched Summit',
      sourcePage: 'Section Book p. 70',
      scenarioNumber: 29,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 29',
      narrative: [
        'With one final, blood-chilling screech, the gigantic lizard falls from his perch and crashes to the snowy ground. He’s still alive, but his breath is weak and shallow.',
        '“Bloodthirsty and obtuse. I don’t know why I should have expected more,” the drake gasps. “Congratulations on your stunning success. You’ll be heralded as heroes upon your return, I’m sure... adorned in crowns of gold and cloaks of—” You cut off the drake’s prophecies along with his head. You don’t have time for a dying lizard’s sarcasm; you need to get back down the peak before the weather turns. You take the monster’s head and whatever treasure you can find in his nest, then begin the long journey home.',
        'Needless to say, the drake’s predictions of heroic riches don’t come to pass. The Gloomhaven authorities offer you a hearty thanks but a meager reward, and no wealthy buyers step forward to claim your gruesome trophy. Even the Sleeping Lion Inn is uninterested—they have more of a “big cat” theme, you’re told. In the end, the only customer you can find is the proprietor of the Burnt Onion, a filthy bar in the Old Docks district. You’re not sure whether he intends to mount it as a trophy or sell it as meat, but either way, he doesn’t pay the exquisite price you had hoped for.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 10 gold.' },
        { type: 'Reputation', label: 'Gain 1 The Military reputation and 1 Prosperity.' },
        { type: 'Achievement', label: 'Gain “The Drake Slain” global achievement.' }
      ]
    },

    '70.3': {
      code: '70.3',
      title: 'Lost Temple',
      sourcePage: 'Section Book p. 70',
      scenarioNumber: 80,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 80 (Military Path)',
      narrative: [
        'Shaking off the Savvas’ influence, you manage to momentarily weaken it enough to bring it to its knees. “My power wanes, but it will grow strong yet again. Corruption... is... inevitable!”',
        'Thinking about how Savvas channel their power through their cores, it’s clear there’s only one way to defeat this monster permanently.',
        'Steadying yourself, you thrust your hand into its chest, grasp, and yank the bloodied heart out of the Savvas. It screams in agony as it crumples to the floor. Red mist gushes from its wounds and dissipates into the air. Soon, all that’s left is a pile of lifeless rock.',
        'The glowing crimson heart in your hand stops beating and dims. You watch in fascination as it petrifies into cold, dead obsidian.',
        'You return to Gloomhaven to debrief Harmon about their lieutenant’s betrayal.',
        '“This is...most disturbing. But, I suppose you’ve done the military yet another favor – you neutralized a high-ranking traitor and a new existential threat to Gloomhaven at the same time.”',
        'Harmon straightens up and salutes you. “Once again, you’ve proven yourself invaluable, and that deserves significant recognition.'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 2 Prosperity.' },
        { type: 'Item', label: 'Gain “Heart of the Betrayer” (Item 133).' },
        { type: 'Enhancement', label: 'Each character gains 100 gold that must be immediately spent on enhancements (any of this gold not spent on enhancements is lost). Enhancements purchased with this gold may only be those discounted by the Military ruling bonus.' }
      ]
    },

    '70.4': {
      code: '70.4',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 70',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 10',
      narrative: [
        'The voice rings out in your head. “The blue crystal is pressed after the green crystal!”',
        'A klaxon begins to blare. The system rumbles with a grinding crunch, and, without warning, it feels as though someone snapped a whip across your face, sending you reeling from the sting. When you get your senses back about you, there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Suffer 2 damage and Wound.' },
        { type: 'Event', label: 'Return the event to the road deck.' }
      ]
    },

    '70.5': {
      code: '70.5',
      title: 'Clockwork Factory',
      sourcePage: 'Section Book p. 70',
      scenarioNumber: 71,
      category: 'scenario',
      unlockedBy: 'Scenario 71 (When door ⑤ is opened)',
      rules: [
        'Map tile 01-F revealed beyond door ⑤ with treasure tile 56 (see Section Book p. 70 map layout).'
      ]
    },

    '71.1': {
      code: '71.1',
      title: 'The Last Stand',
      sourcePage: 'Section Book p. 71',
      scenarioNumber: 55,
      category: 'scenario',
      unlockedBy: 'Scenario 55 (At the start of round 3)',
      narrative: [
        'From behind its prowling minions, the Gloom’s corrupted body materializes once again, though only faintly, as though weakened by Hail’s previous blast. “Ah, you return my treasured creation,” it grates, its glowing eyes drifting to the Eye of the Elements. “My gratitude is boundless.”',
        '“Its power is no longer yours,” Hail coughs. “We broke your connection to the Eye.”',
        '“Yes...” the Gloom smiles sadly, “but what of my connection to you?',
        '“How many times have each of you sipped of the Eye’s energy, greedy for power, growing ever more dependent on its influence...and on mine?”',
        'Hatred grows in the Gloom’s face. “But what is gifted...can also be taken away.” Its clawed hand reaches toward the orb, which rises slowly from Hail’s lap as dark, violent energy spasms within.',
        '“Thankless children.” A scream builds in the Gloom’s throat, “I will remind you WHAT YOU ARE WITHOUT ME!” The Eye of the Elements resonates with the ghoulish shriek and its power rips from your bodies, leaving a cold, desperate void in its place.'
      ],
      rules: [
        'Whenever a character performs an action with one or more enhancements, afterwards that character suffers hazardous terrain damage (the enhancements still function as normal and this has no effect on the actions of summons).',
        'Note: remember that special rules from a section only apply until a new section is read unless otherwise specified.',
        'Spawn the following monsters at the listed locations based on character count:',
        '2 Characters — e: One elite Deep Terror; f: One normal Black Imp and one normal Harrower Infester; g: One normal Chaos Demon.',
        '3 Characters — e: One elite and one normal Deep Terror; f: One elite and one normal Black Imp and one normal Harrower Infester; g: One elite Black Imp and one normal Chaos Demon.',
        '4 Characters — e: Two elite Deep Terrors; f: One elite Black Imp and one elite Harrower Infester; g: One elite Chaos Demon.'
      ]
    },

    '71.2': {
      code: '71.2',
      title: 'Augmented Abilities',
      sourcePage: 'Section Book p. 71',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Augmented Abilities',
      narrative: [
        'You’re in the Crooked Bone to purchase your final enhancement: the one last thing that will complete you. You’ve spent enough time around Hail to learn her mannerisms, so when she finishes the incantation, you can tell something’s on her mind.',
        '“That obvious, huh? Each time I open the orb to channel power I can hear a voice—I think something out there is using it as a tether. Following the rope back to here, almost. It’s hard to explain.”',
        'Hail paces a few steps, then rounds back with determination. “I think there’s an Aesther trying to form itself, using these enhancements as an anchor.”',
        'Hail nods to herself, having made up her mind. “I’m going to pull on the rope, drag them here. Be ready.”',
        'With a flick of her wrist, she carves a portal into the air in front of you. Wind howls through it, followed by the light-footed step of an Aesther. Translucent and confused, they look to you.'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add personal quest 12 to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Soultether.' },
        { type: 'Retirement', label: 'The character with the “Augmented Abilities” personal quest retires during the next city phase.' }
      ]
    },

    '71.3': {
      code: '71.3',
      title: 'Cragheart Retires',
      sourcePage: 'Section Book p. 71',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Cragheart Retirement',
      narrative: [
        'The Cragheart has decided it is time to leave mercenary work behind it.'
      ],
      rewards: [
        { type: 'Retirement', label: 'The player retiring the Cragheart may select from the following retirement options: The Cragheart journeys off on its own adventures (Add event C-84 to the city deck) OR The Cragheart stays nearby in Gloomhaven, just in case it’s needed (Add event C-83 to the city deck).' }
      ],
      eventsAdded: [
        { deck: 'city', number: 83 },
        { deck: 'city', number: 84 }
      ]
    },

    '71.4': {
      code: '71.4',
      title: 'Savvas Armory',
      sourcePage: 'Section Book p. 71',
      scenarioNumber: 32,
      category: 'scenario',
      unlockedBy: 'Scenario 32 (When door ② is opened)',
      rules: [
        'Door ③ is locked and will open when all characters are simultaneously occupying pressure plates at the end of a turn.',
        'Map tile 10-B revealed beyond door ② leading to door ③ (see Section Book p. 71 map layout).'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '66.2' }
      ]
    },

    '72.1': {
      code: '72.1',
      title: 'Well of the Unfortunate',
      sourcePage: 'Section Book p. 72',
      scenarioNumber: 72,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 72',
      narrative: [
        'You cast the doll into the well. It falls into the darkness and lands with an unceremonious splash. You wait for a bit, but nothing else happens. Shrugging, you return to the man who thanks you with coin.',
        'A few days later, you run into him again. “She...” he stutters, tearing up. “She didn’t make it. But at least in her final days, she was happy her dolly went on a quest to make her feel better.” He shuffles off to continue grieving.',
        'You’re glad you didn’t throw anything of value down the well yourself. Turns out, some legends can’t be trusted.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 15 gold.' }
      ]
    },

    '72.2': {
      code: '72.2',
      title: 'The Last Stand',
      sourcePage: 'Section Book p. 72',
      scenarioNumber: 55,
      category: 'scenario',
      unlockedBy: 'Scenario 55 (At the start of round 9)',
      narrative: [
        '“Hail...” a faint cry echoes behind the Glooms miserable voice, “Another child finds her way home.”',
        '“I am not your child,” Hail snarls, her strength beginning to return.',
        '“But I made you,” the Gloom gnashes its jaws around the words. “I reached for the night sky, and when I caught it, I made my children shine like the stars. I took this form, and I gifted it to you, my daughter—and now you will return to me forever.”',
        'You smile through its mad rantings as you feel the Gloom’s curse begin to weaken. Whatever Hail is doing is working.'
      ],
      rules: [
        'Ignore all enhancements on all ability cards (they have no effect, this includes summon stat enhancements).',
        'Spawn the following monsters at the listed locations based on character count:',
        '2 Characters — b and c: One normal Deep Terror; e: One elite Deep Terror; g: One normal Chaos Demon.',
        '3 Characters — b: One elite Deep Terror; c: One normal Deep Terror; e: One elite Harrower Infester; f: One elite Black Imp; g: One normal Chaos Demon.',
        '4 Characters — b and c: One elite Deep Terror; e: One elite Black Imp and one elite Harrower Infester; f: Two elite Black Imps; g: One normal Chaos Demon.'
      ]
    },

    '72.3': {
      code: '72.3',
      title: 'Temple of the Seer',
      sourcePage: 'Section Book p. 72',
      scenarioNumber: 28,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 28 (via § 67.3 — Wealth)',
      unlocks: [
        { type: 'scenario', number: 83, label: 'Lost Island (83)' }
      ]
    },

    '72.4': {
      code: '72.4',
      title: 'C-22 Resolution',
      sourcePage: 'Section Book p. 72',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 22',
      narrative: [
        'You find your Sin-Ra contact in a dark alley, and a flash of your Black Card is all it takes to get their unquestioning cooperation. You explain the mission—a clandestine operation for the good of the cause—and make especially clear they shouldn’t expect any payment for themselves. They nod in silent agreement.',
        'The next day, you get word the delivery was ambushed by thieves in transit. The Sin-Ra operated with ruthless efficiency, and while the robbers were killed, so were any witnesses, including the delivery driver. Your employer isn’t pleased, but still pays for protecting the cargo. Thanks to the secrecy they operate under, the Sin-Ra are none the wiser they were just lining your pockets.'
      ],
      rewards: [
        { type: 'Gold', label: 'Gain 30 collective gold. Lose 1 The Merchant’s Guild reputation.' }
      ]
    },

    '72.5': {
      code: '72.5',
      title: 'Crossroads Station',
      sourcePage: 'Section Book p. 72',
      scenarioNumber: 85,
      category: 'scenario',
      unlockedBy: 'Scenario 85 (When door ② is opened)',
      narrative: [
        'Mounds of rotting bones adorned with occult glyphs greet you as you enter the back room. At the center, a malicious human figure sits on a throne of skulls. He stands, gathering necrotic energies from the surrounding bone piles.',
        '“Welcome, weary travelers. Why don’t you join me for a meal?” As he laughs, you get the feeling you might be the special of the day.'
      ],
      rules: [
        'The City Guard is the Harvester. He has H+C+L hit points. Set up bone piles a for two characters, a and b for three characters, and a, b, and c for four characters. The bone piles do not have hit point values but may be the target of characters’ attacks. If an attack would deal one or more damage to a bone pile, place one damage token on that bone pile. The character with the treasure tile instead places C damage tokens on a bone pile when they damage it with an attack. At the end of each of their turns, the character with the treasure tile may give it to any adjacent character.',
        'The Harvester adds +1 Attack, +1 Move, and +1 Shield for each bone pile without a damage token. At the start of each round, remove one damage token from each bone pile.'
      ]
    },

    '73.1': {
      code: '73.1',
      title: 'Shrine of the Depths',
      sourcePage: 'Section Book p. 73',
      scenarioNumber: 30,
      category: 'scenario',
      unlockedBy: 'Scenario 30 (When door ① is opened)',
      rules: [
        'The goal treasure tile cannot be looted until all Deep Terrors are dead.',
        'Set the round tracker to 1. At the start of the sixth round, spawn one Ooze at a and one Ooze at b. They are both normal for two characters, the spawn at a is normal and at b is elite for three characters, and they are both elite for four characters.',
        'Map tiles 11-A and 16-B revealed beyond door ① with locations a, b and Goal treasure tile (see Section Book p. 73 map layout).'
      ]
    },

    '73.2': {
      code: '73.2',
      title: 'Echo Chamber',
      sourcePage: 'Section Book p. 73',
      scenarioNumber: 14,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 14',
      narrative: [
        'The last of the fog dissipates and a wind circulates through the chambers of the prison. Its speed grows rapidly, beginning as a calm breeze and escalating into a howling cyclone in a matter of seconds.',
        'As the storm grows, you hear the Voice resonating within the rooms—a great and powerful cry. It crescendos with a realm-splitting shriek that shatters every monster remaining in the room, disintegrating and scattering their bodies into the storm.',
        '“Thank you. It’s good to be rid of those pests.” The Voice rattles your bones as it speaks—this time in a language you can understand.',
        '“And now that it’s done, I ask you to aid me again. I’m still a prisoner here, trapped in the wind. In order to regain my true form and escape, I require my vessels of power returned to me.”',
        'You sit back, still dizzy. This Voice just destroyed your adversaries as if they were nothing—you can’t imagine what it could do if you gave it even more power.',
        '“Worry not,” the Voice says warmly, “I wish only for freedom, to escape this prison and this plane. I have no desire to bring harm to you or your realm.',
        '“I give you now a vision of where to find the first vessel. My captors thought to hide it...but it is part of me, and I can see it as if it were right here before us.”',
        'The Voice directs you out of the cavern, and its soothing influence clears from your heads as you step back into the sunlight. You now have a decision to make. You can help the Voice gain its freedom, (31) or you can try to find out more about this creature before you meddle with powers you don’t understand. (30)'
      ],
      unlocks: [
        { type: 'scenario', number: 30, label: 'Shrine of the Depths (30)' },
        { type: 'scenario', number: 31, label: 'Decrepit Wood (31)' }
      ]
    },

    '73.3': {
      code: '73.3',
      title: 'Demon Reputation 16',
      sourcePage: 'Section Book p. 73',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Sect Reputation 16',
      narrative: [
        '“I’m trying to conquer this continent, and then the infinite planes of existence. I don’t have time to fight off an invasion.” You enter the room to see the Prime Demon Ka’athrash, looking even redder than normal, surrounded by advisers from the Sect. He bashes his horned head into a bookshelf in frustration. The bookshelf bursts into flames. Glancing over his shoulder, he notices you. “Finally. Some reliable tiny mortals to deal with my tiny mortal distractions.”',
        'He gestures at a table in front of him, covered in maps of the coast. “Some miscreant has figured out how to control Lurkers. They’ve assembled enough of an army off the shores east of Gloomhaven to be a nuisance. My demons will defend the city walls, but I want you to infiltrate, investigate, and—if your fragile bodies are up to the task—stop this invasion before it starts.”'
      ],
      unlocks: [
        { type: 'scenario', number: 79, label: 'Lurker Assault (79)' }
      ]
    },

    '74.1': {
      code: '74.1',
      title: 'Drake Nest',
      sourcePage: 'Section Book p. 74',
      scenarioNumber: 38,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 38',
      narrative: [
        'The waves of red-scaled lizards keep coming—it’s time for you to go. You hope you’ve gathered enough hides as you retreat to the road and back to Tilway’s lab in the University.',
        'The pretentious artificer looks appalled. “Why, these hides are positively hacked to pieces! Normally I’d never consider enchanting this kind of scrap, but for friends of Hail,” he chuckles, “I’ll make an exception. Oh well, wait right there!”',
        'You wait for two hours. Five. Ten. Eventually, the man returns, holding a strange device for each of you. Glowing pipes and brass tubes weave through belts made of red, scaly leather.',
        '“A masterpiece of design, I’d say,” Tilway crows, completely ignoring your wasted time. “These will let you fly through the water as a drake through the air, and keep you nice and dry!” The artificer puffs with pride. “Short swims only, though,” he warns. “The enchantment lasts only a little while before it must recharge in the air, and we wouldn’t want you wet in the water!” Tilway chuckles at his own joke, then stops short.',
        '“Ah, I suppose some of you...need to breathe? Hmm...” He snatches the belts out of your hands. “Well, just in case, give me those. I’ll need a little more time... Wait right there!”'
      ],
      rewards: [
        { type: 'Achievement', label: 'Gain “Into the Depths” global achievement.' }
      ]
    },

    '74.2': {
      code: '74.2',
      title: 'Overgrown Graveyard',
      sourcePage: 'Section Book p. 74',
      scenarioNumber: 81,
      category: 'scenario',
      unlockedBy: 'Scenario 81 (When door ① is opened)',
      rules: [
        'Set the round tracker to 1. At the start of each listed round, spawn the following monsters at the listed locations based on character count:',
        'Round 3, 7, 11, 15, etc. — 2 Characters: a: One normal Living Spirit, b: One normal Living Bones; 3 Characters: a: One normal Living Spirit, b: One elite Living Bones; 4 Characters: a: One elite Living Spirit, b: One elite Living Bones.',
        'Map tiles 02-B, 13-B, and 13-E revealed beyond door ① with treasure tile 61 (see Section Book p. 74 map layout).'
      ]
    },

    '74.3': {
      code: '74.3',
      title: 'Random Scenario: Temple of the Eclipse',
      sourcePage: 'Section Book p. 74',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Random Scenario Card',
      narrative: [
        'The Wanted Poster you found is pretty beat up, but the headline catches your eye. “WANTED: The Colorless.” What sort of name is that?',
        'You read on. “A Savvas outcast. A genius, but arrogant, student of the elements. Despite the warnings of its mentors, the Colorless attempted to master both light and darkness, but wasn’t strong enough. It was driven mad by the paradox. It is a threat to itself, those around it, and the balance of elemental power itself.”',
        'The poster makes it very clear: the reward is for the Savvas dead, not alive.'
      ],
      unlocks: [
        { type: 'scenario', number: 67, label: 'Temple of the Eclipse (67)' }
      ]
    },

    '74.4': {
      code: '74.4',
      title: 'Harrower Hive',
      sourcePage: 'Section Book p. 74',
      scenarioNumber: 77,
      category: 'scenario',
      unlockedBy: 'Scenario 77',
      rules: [
        'Map tile 01-D revealed with eight spawn locations marked a (see Section Book p. 74 map layout).'
      ]
    },

    '75.1': {
      code: '75.1',
      title: 'Investigation',
      sourcePage: 'Section Book p. 75',
      scenarioNumber: 18,
      category: 'scenario',
      unlockedBy: 'Scenario 18 (When door ④ is opened)',
      rules: [
        'Map tile 03-D revealed beyond door ④ (see Section Book p. 75 map layout).'
      ],
      choices: [
        { label: 'When all revealed enemies are dead', targetSection: '54.4' }
      ]
    },

    '75.2': {
      code: '75.2',
      title: 'Treacherous Divide',
      sourcePage: 'Section Book p. 75',
      scenarioNumber: 48,
      category: 'scenario',
      unlockedBy: 'Scenario 48',
      narrative: [
        'The storm shrieks as you cross the bridge, which billows to one side like a ship’s sail. You look behind you and see more demons rushing toward you across the divide. They don’t seem to share your concern about the bridge’s stability.'
      ],
      rules: [
        'Spawn the following monsters at the listed locations based on character count:',
        '2 Characters — a: One elite Cave Bear; b: One normal Frost Demon and one normal Spitting Drake.',
        '3 Characters — a: One normal Cave Bear, one normal Cultist, and one normal Spitting Drake; b: One elite Frost Demon and one elite Spitting Drake.',
        '4 Characters — a: One normal Cave Bear, one elite Cultist, and one elite Spitting Drake; b: One normal Cultist, one elite Frost Demon, and two normal Spitting Drakes.'
      ],
      choices: [
        { label: 'When door ① is opened', targetSection: '52.4' }
      ]
    },

    '75.3': {
      code: '75.3',
      title: 'Temple of the Seer',
      sourcePage: 'Section Book p. 75',
      scenarioNumber: 28,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 28 (via § 67.3 — Power)',
      unlocks: [
        { type: 'scenario', number: 53, label: 'Shrine of Strength (53)' }
      ]
    },

    '75.4': {
      code: '75.4',
      title: 'C-15 Resolution',
      sourcePage: 'Section Book p. 75',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 15',
      rules: [
        'Resolve each of the following based on the characters assigned to each task. The old man counts as STRONG AND CHAOTIC, and the young woman counts as NIMBLE AND RESOURCEFUL.',
        'Herding the crowd: Add up the PERSUASIVE, INTIMIDATING, AND RESOURCEFUL you have. Subtract one for each CHAOTIC you have. SUM > C-1: You lead the scared citizens away from the chaos in an orderly fashion. With the crowd calmed, it’s easier for the rescuers to do their work. (Reward: Add one to the other two checks.) OTHERWISE: You fail to control the citizenry, who make every task more difficult in the frenzy. (Reward: Subtract one from the following rescue check.)',
        'Rescue people from the burning building: Add up the STRONG, NIMBLE, RESOURCEFUL, AND SAVVAS you have. Subtract one for every HARROWER OR ARMORED you have. SUM > C-1: The heat licks at your face as you make your way through the fire. Every object you’re carrying feels ten times as heavy, and the ragged air clutches at your insides. You find a group of people hiding in a closet and direct them out, just in time—the floor collapses just as they make it out. (Reward: Each character present at this task gains 5 XP.) OTHERWISE: You push your way in, but the raging fire is oppressive. You call out into the inferno and a few people stumble down the stairs to the sound of your voice. Eventually, you have to turn back. (Reward: Each character present at this task starts the next scenario with Wound.)',
        'Temper the flames: Add up the ARCANE AND RESOURCEFUL you have. SUM > C-1: You use everything in your power to calm the raging fire. It’s only thanks to you that the neighboring buildings don’t catch light. (Reward: Gain 1 Prosperity.) OTHERWISE: You try everything at your disposal to stop the burning building, but it’s too late: the fire has spread. The town guard finally arrives and puts out the blaze, but not before several buildings on campus are reduced to ash. (Reward: Lose 1 The Merchant’s Guild or The Military reputation.)'
      ]
    },

    '76.1': {
      code: '76.1',
      title: 'Decrepit Wood',
      sourcePage: 'Section Book p. 76',
      scenarioNumber: 31,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 31 (via § 18.4, if Savvas Armory 32 is incomplete)',
      narrative: [
        'As soon as you touch the vessel, the Voice fills your heads. “Good! Yes...Excellent! These infesters were but one set of guardians employed to block my escape. I give you now the location of my second vessel. Please, bring the vessels back to me, and your reward will be great indeed.”'
      ],
      unlocks: [
        { type: 'scenario', number: 32, label: 'Savvas Armory (32)' }
      ]
    },

    '76.2': {
      code: '76.2',
      title: 'Corrupted Cove',
      sourcePage: 'Section Book p. 76',
      scenarioNumber: 69,
      category: 'scenario',
      unlockedBy: 'Scenario 69 (When door ① is opened)',
      narrative: [
        'Battling through the Lurkers, you make your way into the main chamber of the cavern, which is dripping with a thick, repulsive slime. At the center of the room sits a massive lump of sentient ooze, pulsating with malignant bile.',
        'Around you, other dark creatures emerge from the gunge. The mass in the center seems to be controlling them. If you can find some way to destroy it, you may be able to end this corruption.'
      ],
      rules: [
        'The elite Ooze at the center of the room is the Giant Ooze. It has HxC hit points. In addition, place 2xC numbered tokens on the Giant Ooze. The Giant Ooze gains Shield 1 for each token and one is removed whenever an Ooze dies. Any character adjacent to the Giant Ooze may forgo their top action for their turn (discarding the card instead) to remove one token. The Giant Ooze skips all move abilities and is immune to forced movement.',
        'Set the round tracker to 1. At the start of rounds 3, 6, 9, 12, etc. spawn one Ooze in a hex adjacent to a. At the start of rounds 4, 7, 10, 13, etc. spawn one Ooze in a hex adjacent to b. At the start of rounds 5, 8, 11, 14, etc. spawn one Ooze in a hex adjacent to c. These Oozes are all normal for two characters, elite each second spawn for three characters, and all elite for four characters.',
        'If any character ends their turn in any of the hexes a, b, or c, that character may remove that water tile and place it on their mat. Oozes will no longer spawn at that location and whenever a character with a water tile on their mat would gain Poison, prevent the condition. These water tiles may not otherwise be destroyed or relocated.',
        'Map tiles 13-C and 13-F revealed beyond door ① with locations a, b, c and treasure tile 62 (see Section Book p. 76 map layout).'
      ]
    },

    '76.3': {
      code: '76.3',
      title: 'Ancient Defense Network',
      sourcePage: 'Section Book p. 76',
      scenarioNumber: 33,
      category: 'scenario',
      unlockedBy: 'Scenario 33 (When door ② or ④ is opened)',
      rules: [
        'Map tile 04-E revealed connecting doors ② and ④ (see Section Book p. 76 map layout).'
      ]
    },

    '76.4': {
      code: '76.4',
      title: 'Temple of the Seer',
      sourcePage: 'Section Book p. 76',
      scenarioNumber: 28,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 28 (via § 67.3 — Adventure)',
      rewards: [
        { type: 'Scenario', label: 'Draw one random side scenario.' }
      ]
    },

    '76.5': {
      code: '76.5',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 76',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 10',
      narrative: [
        'The voice rings out in your head. “The blue crystal is pressed after the green crystal!”',
        'A klaxon begins to blare. The system rumbles with a grinding crunch, and, without warning, it feels as though someone snapped a whip across your face, sending you reeling from the sting. When you get your senses back about you, there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Suffer 2 damage and Wound.' },
        { type: 'Event', label: 'Return the event to the road deck.' }
      ]
    },

    '76.6': {
      code: '76.6',
      title: 'R-04 Resolution',
      sourcePage: 'Section Book p. 76',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 04',
      narrative: [
        'You hand over the gold and take hold of the metal. It may have been useful at some point, but the thick layer of rust leaves the object nearly crumbling in your hands.',
        '“All sales final!”',
        'If you were crafty, it could probably still be a decent source of raw metal, but you can’t be bothered with the effort.'
      ]
    },

    '77.1': {
      code: '77.1',
      title: 'Chasing Secrets',
      sourcePage: 'Section Book p. 77',
      scenarioNumber: 43,
      category: 'scenario',
      unlockedBy: 'Scenario 43 (via § 59.3 — Kill Candlekeeper Trice)',
      narrative: [
        'Surrender is for those with honor. The Candlekeeper and her Vigil thugs would kill anyone in Gloomhaven for the crime of not being human, and their hoarding of information about the Gloom puts the entire continent at risk. You do need to know how to unlock the power of the Eye...but you also really don’t like the Vigil.',
        'Your weapon falls and Trice gives a surprised grunt. “Traitors,” she struggles out with her last breath, “You...doom us all.” And then it’s done.',
        'The crowd is still. The torches flicker. Then, the moment breaks, and the Vigil soldiers storm forward in a rage. True to Olenna’s word, you see torchbearers running toward the wagon, intent on burning the lore before you can get to it.'
      ],
      rules: [
        'Each character may recover up to four cards from their lost piles.',
        'Bookshelf a has 4+LxC hit points. It is an ally to you and an enemy to all monsters. If it is destroyed, the scenario is lost.',
        'Spawn one Stone Construct and two City Guards at b. They are all normal for two characters, the Guards are elite and the Construct is normal for three characters, and they are all elite for four characters.'
      ],
      choices: [
        { label: 'When all enemies are dead', targetSection: '132.4' }
      ]
    },

    '77.2': {
      code: '77.2',
      title: 'Demon Reputation 20',
      sourcePage: 'Section Book p. 77',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Sect Reputation 20',
      narrative: [
        'As word of your latest deeds spread through the Sect, you’re summoned for a meeting with Ka’athrash, the Prime Demon. “I appreciate when creatures with such short lifespans dedicate so much of them to my cause. Now it’s time to dedicate a bit more.”',
        '“We’ve intercepted a message from remnants of the Merchant’s Guild who have found the location of a powerful ancient weapon. I’ve never heard of it, but they claim whoever controls this weapon could destroy Gloomhaven itself. I didn’t just stage an inter-dimensional invasion to have my foothold in this realm leveled by a bunch of corpse-reanimating salespeople.”',
        'The Prime Demon gestures, and a ring of flames erupts from the floor. Just as quickly as they appeared, the flames subside, and, in their place, stands a human. “I’d like to introduce you to a rising star in the Sect, Chereth. He’s responsible for bringing me this intelligence. I’m sending him to escort you. Go secure this weapon and bring it back here.”'
      ],
      unlocks: [
        { type: 'scenario', number: 80, label: 'Lost Temple (80)' }
      ]
    },

    '77.3': {
      code: '77.3',
      title: 'Merchant Reputation 9',
      sourcePage: 'Section Book p. 77',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Merchant’s Guild Reputation 9',
      rewards: [
        { type: 'Events', label: 'Add events C-49 and C-50 to the city deck.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 49 },
        { deck: 'city', number: 50 }
      ]
    },

    '77.4': {
      code: '77.4',
      title: 'Windswept Highlands',
      sourcePage: 'Section Book p. 77',
      scenarioNumber: 74,
      category: 'scenario',
      unlockedBy: 'Scenario 74 (When door ② is opened)',
      rules: [
        'Map tile 01-E revealed beyond door ② (see Section Book p. 77 map layout).'
      ]
    },

    '77.5': {
      code: '77.5',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 77',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 28',
      narrative: [
        'You knock and push your way into the diplomat Buzar’s quarters. Caddmia, the diplomat’s Orchid assistant, spins on you with fire in her eyes.',
        '“What is the meaning of this intrusion? The esteemed diplomat Buzar is in no state to speak with anyone!”',
        'The Harrower swirls a mass of insects to a seated position on the couch, draped in a silk robe and impressive cowl. Unlike the handful of other sentient swarms you’ve seen, they carry themself with a certain dancer-like elegance. If they are bothered by your entrance, they refuse to show it.',
        '“Quite the welcome to Gloomhaven... I’ve been on your soil for but two weeks and...” They trail off, confused. Buzar speaks with the accent befitting a noble of the Eastern Continent—you know that their voice is all but simulated, the practiced skittering-scrapes of mandibles and exoskeletons producing a sound approaching human speech. A tendril composed of sturdy ants draws a porcelain mask from the couch, trailing it up their body and into place where their face would be.',
        'The door creaks open and Apollon, Councilman Greymare’s personal valet, enters the room balancing a tray of iced water with a shaky hand. He visibly winces as he sets it down on the stand beside Buzar. Before you can inquire about the injury, the Harrower jerks away, fleeing in a swarm to a wall behind Caddmia. “The gas! It lingers on you!”',
        'Apollon looks startled. “Err... yes, your eminence. It must be, err... I was also attacked by the Green Carapace. It must have gotten on me. My... my apologies.” He makes a hasty exit.',
        'It’s clear the stress of the morning is taking its toll on Buzar, and they dismiss you with the polite courtesy of a diplomat. “I have no further information to give, and I must rest in my quarters following my encounter. If you require further details please consult my assistant.”'
      ],
      choices: [
        { label: 'Option A: Interview Caddmia, Buzar’s Orchid assistant', targetSection: '87.4' },
        { label: 'Option B: Search the grounds with Councilman Greymare', targetSection: '3.1' }
      ]
    },

    '78.1': {
      code: '78.1',
      title: 'Tribal Assault',
      sourcePage: 'Section Book p. 78',
      scenarioNumber: 49,
      category: 'scenario',
      unlockedBy: 'Scenario 49 (When door ① is opened)',
      rules: [
        'Map tile 02-E revealed beyond door ① with two locations marked a (see Section Book p. 78 map layout).'
      ]
    },

    '78.2': {
      code: '78.2',
      title: 'Dangerous Grove',
      sourcePage: 'Section Book p. 78',
      scenarioNumber: 61,
      category: 'scenario',
      unlockedBy: 'Scenario 61 (When door ① is opened)',
      rules: [
        'Map tiles 12-B and 01-E revealed beyond door ① leading to door ② (see Section Book p. 78 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '121.4' }
      ]
    },

    '78.3': {
      code: '78.3',
      title: 'Demon Reputation 9',
      sourcePage: 'Section Book p. 78',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Sect Reputation 9',
      rewards: [
        { type: 'Events', label: 'Add events C-48, C-51, and C-52 to the city deck.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 48 },
        { deck: 'city', number: 51 },
        { deck: 'city', number: 52 }
      ]
    },

    '78.4': {
      code: '78.4',
      title: 'Well of the Unfortunate',
      sourcePage: 'Section Book p. 78',
      scenarioNumber: 72,
      category: 'scenario',
      unlockedBy: 'Scenario 72',
      rules: [
        'Unlock door ②. Spawn four Vermling Scouts and one Vermling Priest at c. They are all normal for two characters, the Priest and one Scout are elite and other Scouts are normal for three characters, and they are all elite for four characters. Additionally, create two damage traps at d. If any non-flying figure is occupying one of those hexes, they immediately spring the trap.'
      ]
    },

    '78.5': {
      code: '78.5',
      title: 'R-26 Resolution Failure',
      sourcePage: 'Section Book p. 78',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 26',
      narrative: [
        'Exhausted, you drop the corpse at your feet. Your own feet feel like they’re made of rock from the strain, and the thought of carrying that lifeless body a single step more is unfathomable.'
      ]
    },

    '78.6': {
      code: '78.6',
      title: 'Savvas Armory',
      sourcePage: 'Section Book p. 78',
      scenarioNumber: 32,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 32 (via § 16.3 — Returning the drake’s fire gland)',
      narrative: [
        '“An offering?” The drake tilts his head like a bird as you produce the specimen jar containing the stolen fire gland.',
        '“My, this is a surprise,” the drake growls, examining the jar. “Clever, little warriors—very clever. It was wise of you to approach my nest bearing such a gift. I reward you not only with your lives, but also with treasure that I’ve taken from the remains of less humble trespassers.',
        '“You may leave unharmed,” the drake says, “though know this: Now that your strength is proven, there may come a day when I ask another favor of you.”',
        'You hike back to Gloomhaven and toast your victory, but First Shield Harmon catches you mid-celebration. “May I speak with you?”',
        'The officer sits. “I understand Spymaster Argeise sent you to investigate a lead,” they begin. “Looking for a...dragon? Is that correct?” You shrug.',
        '“She did. And she did tell you about the disappearance of the local livestock herds?” You shrug.',
        '“She did. So, you encountered an enormous dragon, preying on livestock, in a region where livestock had been disappearing...” Harmon’s face reddens, “and, instead of destroying the threat, you helped it?!”',
        'You shrug again. The drake made a compelling offer...a job’s a job.',
        '“Well,” Harmon snaps, “mercenaries who want to stay on the military’s good side would be wise to consider which jobs to take,” the First Shield scowls, “and from whom.”'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 30 gold, 20 XP, and 2 ✓.' },
        { type: 'Reputation', label: 'Lose 1 The Military reputation.' },
        { type: 'Achievement', label: 'Gain “The Drake Aided” global achievement.' },
        { type: 'Campaign', label: 'Lock Scenario: Scorched Summit (29).' }
      ],
      eventsAdded: [
        { deck: 'city', number: 39 },
        { deck: 'road', number: 32 }
      ]
    }
  });
})();
