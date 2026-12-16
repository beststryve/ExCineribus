/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 04: Pages 29–38, §§ 29.1–38.5)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 29–38.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '29.1': {
      code: '29.1',
      title: 'Demon Reputation 6',
      sourcePage: 'Section Book p. 29',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Sect Reputation 6',
      narrative: [
        'You rest on a bench near the Void: the desolate field of black sand that sits in northern Gloomhaven. Anything—or anyone—that enters the Void is quickly obliterated into fine dust. This makes the area fairly unpopular, which is why Nilba feels comfortable meeting you in public. “You have done well, siblings, and it is time you met the one who will finally free our city.”',
        'The Savvas opens a glowing portal and invites you through. On the other side, you come face-to-face with a huge, monstrous creature. Wicked, flaming horns curl back from his head and his four hooved feet stamp in a terrifying rhythm. A vicious trident, twice as tall as an Inox, rests in his clawed hand.',
        'Thunder echoes as the demon speaks. “Welcome, champions. I am Ka’athrash, Prime Demon of the Elemental Plane of Power.”',
        'You find yourselves speechless with fear.',
        '“Yes,” the Prime Demon rumbles. “Your kind often takes some time to adjust. Listen, then, until you find your tongues.”',
        'Flames surge around Ka’athrash’s body. “The cultists you killed stole demons from my plane. But now that you’ve stopped them from building their army, I am free to build my own...and bring the city of Gloomhaven under my rule.”',
        'You ask why you should help an army of demons invade Gloomhaven, and the Prime Demon laughs. “What can I not offer you, champions? Wealth beyond imagining. Power beyond your dreams. Glory as Heroes of Casskia.”',
        'The Prime Demon’s eyes burn with pride. “My sword will fall, so your choice is simple: Will you hold the hilt...or feel the blade?”',
        'You weigh your options. You quite like the sound of “Power”, and “Glory”, and especially “Wealth”. And if the only alternative is destruction at the hands of endless waves of demons, that makes the choice all the easier.',
        'The Prime Demon waves his hand and you feel yourself fading from his realm. “Go, then, and prepare the city for my rule. When the moment is right...we will bring Gloomhaven to its knees.”'
      ],
      unlocks: [
        { type: 'scenario', number: 19, label: 'Military Outpost (19)' },
        { type: 'scenario', number: 20, label: 'Gloomhaven Warehouse (20)' }
      ]
    },

    '29.2': {
      code: '29.2',
      title: 'Deep Ruins',
      sourcePage: 'Section Book p. 29',
      scenarioNumber: 37,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 37',
      narrative: [
        'The alarm subsides, and the cannons’ lights dim and fall dormant. You breathe a sigh of relief and walk with Hazel down a narrow passage, which soon descends into a pool of brackish liquid—the tunnel has flooded.',
        'Hazel turns and walks along the path into the stagnant, fetid water. “This will lead you there,” she says. “I’ll wait for you.”',
        'Her eyes flash blue and your senses dull. You shake it off only a moment later, but she’s already gone.',
        'You gaze into the ancient tunnel full of who-knows-what. You do want to save the city, but you’re not sure you want to save the city that much. In either case, you couldn’t make it through there on your own—you’ll need something to help you navigate the murky water.'
      ],
      rewards: [
        { type: 'Achievement', label: 'Gain one “Ancient Technology” global achievement. If this is your fifth “Ancient Technology” global achievement, read § 109.3.' }
      ],
      choices: [
        { label: 'If this is your fifth “Ancient Technology” global achievement', targetSection: '109.3' }
      ],
      unlocks: [
        { type: 'scenario', number: 41, label: 'Ancient Cistern (41)' }
      ]
    },

    '29.3': {
      code: '29.3',
      title: 'Gloomhaven Square A',
      sourcePage: 'Section Book p. 29',
      scenarioNumber: 23,
      category: 'scenario',
      unlockedBy: 'Scenario 23 (Door ① — Military Path)',
      rules: [
        'Door ② is locked and will unlock when all revealed enemies are dead.',
        'Map tiles 13-A and 08-D revealed beyond door ① leading to door ② (see Section Book p. 29 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '53.4' }
      ]
    },

    '30.1': {
      code: '30.1',
      title: 'Crypt of the Damned',
      sourcePage: 'Section Book p. 30',
      scenarioNumber: 4,
      category: 'scenario',
      unlockedBy: 'Scenario 4 (When door ② is opened)',
      narrative: [
        'You bash in the door and rush headlong into an enormous creature composed entirely of grinding rocks. You step back in surprise, and the earth demon takes advantage of your hesitation and charges—it’s all you can do to dodge out of the way.'
      ],
      rules: [
        'Map tile 03-A revealed beyond door ② with treasure tile 24 (see Section Book p. 30 map layout).'
      ]
    },

    '30.2': {
      code: '30.2',
      title: 'Diamond Mine',
      sourcePage: 'Section Book p. 30',
      scenarioNumber: 16,
      category: 'scenario',
      unlockedBy: 'Scenario 16 (When door ① is opened)',
      narrative: [
        'You pass into a large cavern full of rubble and the sounds of picks ringing against stone. A dark-clad human at the back of the room shrieks orders at a large team of Vermlings, who turn their pickaxes away from the rocks and toward you.'
      ],
      rules: [
        'Open all doors ①. Set the round tracker to 1. At the start of each listed round, spawn the following monsters at the listed location based on character count:',
        'Round 4, 7, 10, 13, etc. — 2 Characters: b: One normal Hound and one normal Bandit Scout; 3 Characters: b: One normal Hound and one elite Bandit Scout; 4 Characters: b: One elite Hound and one elite Bandit Scout.',
        'Set up the 02-H tile now. The Vermling Scouts on that tile do not use their ability card deck and are neither allies nor enemies to you. They use the Ally attack modifier deck.',
        'Figures may not teleport to the 02-H tile. When the Vermling Scouts perform an ability from Boss Special 1, they are considered to have range and line-of-sight to all hexes.',
        'a represents the Vermling Scouts’ shackles. It is an enemy to you and an ally to all monsters. It may suffer any amount of damage. It has an initiative of 50 for the purpose of focusing.',
        'The Merciless Taskmaster does not act on the first round in which he is revealed.',
        'Boss Special 1: For every L+2 damage on a, one Vermling Scout performs Attack +1 targeting the Merciless Taskmaster. Afterwards, each Vermling Scout who did not perform an attack targeting the Merciless Taskmaster performs Attack +1 targeting the closest character or character summon, using earliest in initiative order to break ties. Then remove L+2 damage from a.',
        'Boss Special 2: Advance the round tracker by one round. If this causes the round tracker to move to a round where enemies would spawn, spawn those enemies immediately and they act this round.'
      ]
    },

    '30.3': {
      code: '30.3',
      title: 'Lost Island',
      sourcePage: 'Section Book p. 30',
      scenarioNumber: 83,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 83',
      narrative: [
        'With the distractions of flashing swords and swiping claws put to rest, you investigate the ship and find even more gold buried below the deck. It takes you a few trips to pile all the treasure you found into wooden chests and haul them back to your sailboat. You don’t know what the Vermlings were using all this gold for—but you have a good idea what you’ll use it for.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 15 gold.' }
      ]
    },

    '30.4': {
      code: '30.4',
      title: 'Ritual Chamber',
      sourcePage: 'Section Book p. 30',
      scenarioNumber: 11,
      category: 'scenario',
      unlockedBy: 'Scenario 11 (When door ② is opened)',
      rules: [
        'Map tile 03-A revealed beyond door ② (see Section Book p. 30 map layout).'
      ]
    },

    '31.1': {
      code: '31.1',
      title: 'Military Outpost',
      sourcePage: 'Section Book p. 31',
      scenarioNumber: 19,
      category: 'scenario',
      unlockedBy: 'Scenario 19 (When door ③ is opened)',
      rules: [
        'Map tile 06-B revealed beyond door ③ with treasure tile 64 (see Section Book p. 31 map layout).'
      ]
    },

    '31.2': {
      code: '31.2',
      title: 'Puzzle Book Page 9 Solve',
      sourcePage: 'Section Book p. 31',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Puzzle Book Page 9 (Canister)',
      narrative: [
        'You’re still finding crevices of your clothing sticky with ooze when you return to Dominic with a full canister. He’s conferring with Eddica when they both look up and see it in your eyes: you never want to hear the word “ooze” again.',
        '“I... uh, have somewhere to be,” Eddica says, rushing by you with a look of horror.',
        '“Umm, right...” Dominic haphazardly starts, gagging a little. “That’s that sorted. You know, the Corpsewood wasn’t always full of oo- ah- those things.”',
        'Dominic chuckles nervously as he inspects the container and launches into history lesson. “In fact, it’s one of the major pieces of evidence we have for the existence of ancient humans—a people that lived long before we came out of those caves.',
        '“There was Gloomhaven itself, too, which was built on top of the ruins of an ancient city, and the Corpsewood functioned largely as a giant graveyard. There are plenty of ancient crypts and barrows, but dig pretty much anywhere and you’ll probably find the crumbling bones of some ancient human. Careful, though, because they may not always stay dead.”',
        'Dominic looks up, finished with his inspection. “But, anyway, the gross stuff came later. Human industry combined with all that death and decay spawned new terrible things in its wake. The good news is that this thing works, so we’re one step closer to solving this mystery.”'
      ],
      rewards: [
        { type: 'Achievement', label: 'Gain one “Activating the Device” Global achievement. If this is your sixth “Activating the Device” global achievement, read § 97.1.' }
      ],
      choices: [
        { label: 'If this is your sixth “Activating the Device” global achievement', targetSection: '97.1' }
      ]
    },

    '31.3': {
      code: '31.3',
      title: 'Forgotten Crypt',
      sourcePage: 'Section Book p. 31',
      scenarioNumber: 5,
      category: 'scenario',
      unlockedBy: 'Scenario 5 (When door ③ is opened)',
      rules: [
        'Spawn one normal Living Spirit for two or three characters or two normal Living Spirits for four characters at d.'
      ],
      choices: [
        { label: 'When door ④ is opened', targetSection: '32.1' }
      ]
    },

    '31.4': {
      code: '31.4',
      title: 'Abandoned Sewers',
      sourcePage: 'Section Book p. 31',
      scenarioNumber: 36,
      category: 'scenario',
      unlockedBy: 'Scenario 36 (When door ② is opened)',
      narrative: [
        'You navigate through the passageways and find yourself in a large, open room with water pipes rising from the center, roaring like a heartbeat as poisoned water pumps to the surface.',
        'A group of Vermlings gathers near the pipes—these must be the poisoners. Before you can even speak, they yowl and scramble toward you, yanking rusty blades from their belts.'
      ],
      rules: [
        'Map tile 15-A revealed beyond door ② with treasure tile 44 (see Section Book p. 31 map layout).'
      ]
    },

    '31.5': {
      code: '31.5',
      title: 'Military Reputation 20',
      sourcePage: 'Section Book p. 31',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Military Reputation 20',
      narrative: [
        'As word of your latest deeds spread through the military, you’re summoned for a meeting with First Shield Harmon. “Your dedication to the cause is unparalleled, and your contributions have been greatly appreciated. That’s why I’ve called you in for a very sensitive mission.”',
        '“We’ve intercepted a message from the remnants of that demon-loving cult, the Sect. They’ve discovered the location of a powerful ancient weapon. It’s said whoever controls this weapon could destroy Gloomhaven’s enemies in a moment... or they could destroy Gloomhaven itself.”',
        'Harmon gestures to a guard by the door who ushers in a human. “I’d like to introduce you to a rising star in our ranks, Chereth. He’s responsible for bringing me this intelligence. I’m sending him to escort you. Go secure this weapon and bring it back here.”'
      ],
      unlocks: [
        { type: 'scenario', number: 80, label: 'Lost Temple (80)' }
      ]
    },

    '32.1': {
      code: '32.1',
      title: 'Forgotten Crypt',
      sourcePage: 'Section Book p. 32',
      scenarioNumber: 5,
      category: 'scenario',
      unlockedBy: 'Scenario 5 (When door ④ is opened)',
      narrative: [
        'More undead loom in the distance. Beyond them, cultists chant over an altar at the far end of the room, summoning the beginnings of another rift. You’ve already got undead to deal with, a portal full of demons is the last thing you need.',
        '“Okay!” Hail yells over the corpses’ moans. “I think I can stop them, but I need to get this—” she raises the orb and points to the altar, “—over there. Make a path!”'
      ],
      rules: [
        'Spawn one normal Living Bones for two characters or two normal Living Bones for three or four characters at e.',
        'Map tile 13-A revealed beyond door ④ with location b and treasure tile 32 (see Section Book p. 32 map layout).'
      ]
    },

    '32.2': {
      code: '32.2',
      title: 'Lost Island',
      sourcePage: 'Section Book p. 32',
      scenarioNumber: 83,
      category: 'scenario',
      unlockedBy: 'Scenario 83 (When door ② is opened)',
      rules: [
        'Map tile 02-C revealed beyond door ② leading to door ③ (see Section Book p. 32 map layout).'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '15.4' }
      ]
    },

    '32.3': {
      code: '32.3',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 32',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 08',
      narrative: [
        '“An Inox, huh? Fuzzy-faced freaks. Look at those three big dumb horns coming out of your head—yeah, I said that about your horns. I said it! You think you’re so great just because you’re stronger than I am? And taller. And--hic!--stronger. Lots of people are stronger than me, but I make up for it in...in not having hair all over my body.”',
        'His friend steps up, a bright shade of red. “Sorry, my friend didn’t mean anything about your horns—they’re really very, uh, nice!”',
        'The drunk Quatryl looks personally affronted. “What? No, they’re dumb. I just said that.”',
        'His diplomatic friend continues, “Nope, he means nice. And attached to such a strong, muscle-y person, much larger than my Quatryl friend here. Please ignore him. He’s really sorry. And uh, he’s going to buy your table’s tab, just for not pounding him into the dirt like he really deserves.”',
        'He gives a weak smile and suddenly realizes the drunken Quatryl has moved on to accosting another table. “Hey, get back here!”'
      ],
      rewards: [
        { type: 'Gold', label: 'Gain collective 10 gold.' }
      ]
    },

    '32.4': {
      code: '32.4',
      title: 'Gloomhaven Battlements B',
      sourcePage: 'Section Book p. 32',
      scenarioNumber: 26,
      category: 'scenario',
      unlockedBy: 'Scenario 26 (When door ① is opened)',
      narrative: [
        'As you hack away at the wooden door atop the battlements, an explosion erupts from behind the threshold, blowing you off your feet and choking you with billowing smoke. Guards spring from the chamber and you hear First Shield Harmon shouting orders, whipping the troops into a frenzy. With Harmon leading the way, you realize, these guards will fight to the death. There’s only one thing to do, then.',
        'You have to kill Nithran Harmon.'
      ],
      rules: [
        'Set up all monsters on tiles 02-D and 10-B as depicted. Set the round tracker to 1. At the start of each listed round, spawn the following monsters at the listed locations based on character count:',
        'Round 5, 7, 9, 11, etc. — 2 Characters: c: One normal City Archer; 3 Characters: c: One normal City Archer; 4 Characters: c: One elite City Archer.',
        'Round 6, 8, 10, 12, etc. — 2 Characters: b: One normal City Guard; 3 Characters: b: One elite City Guard; 4 Characters: b: One elite City Guard.'
      ]
    },

    '33.1': {
      code: '33.1',
      title: 'Ancient Defense Network',
      sourcePage: 'Section Book p. 33',
      scenarioNumber: 33,
      category: 'scenario',
      unlockedBy: 'Scenario 33 (When door ① or ③ is opened)',
      rules: [
        'Map tile 12-C revealed connecting doors ① and ③ (see Section Book p. 33 map layout).'
      ]
    },

    '33.2': {
      code: '33.2',
      title: 'Doom Trench',
      sourcePage: 'Section Book p. 33',
      scenarioNumber: 46,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 46',
      narrative: [
        'Your lights reflect off the black, oozing walls of the tunnel as you escape the Lurker nest. You hear their angry chittering in the shadows behind you, but they don’t pursue—perhaps they’re afraid of what lies ahead.',
        'You squeeze through a narrow crack in the rock and into an expansive cavern housing a massive stone structure corroded by centuries of algae growth. You don’t know who could have built something here, but as a foreboding dread assaults your minds from beyond the threshold, one thing is clear—this is where you’re meant to go.'
      ],
      unlocks: [
        { type: 'scenario', number: 51, label: 'Lair of the Unseeing Eye (51) [Linked]' }
      ]
    },

    '33.3': {
      code: '33.3',
      title: 'The Ghost Fortress',
      sourcePage: 'Section Book p. 33',
      scenarioNumber: 21,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 21',
      narrative: [
        'Your escape complete, you glance through the letters you found as you hand them over to Demitri Cass. The papers do show a relationship between the Vigil and Gloomhaven’s military leadership—some of the letters were even written by First Shield Harmon—but they don’t prove a plot to overthrow the government.',
        '“Oh, who cares what the letters say?” Cass laughs, “I need only wave them around in the Council chamber during my speech. Ah, to have a painter there to capture the look on Vale’s face...” He closes his eyes, reveling in his own exquisite symphony.',
        '“Well done, my friends, and I congratulate you on your clever escape.” He sips from a deep glass of red wine and stretches, catlike, over a luxurious chaise, “Farewell for now,” he says. “I’ll be in touch soon with your next assignment.”',
        'The next morning, First Shield Harmon summons you to their command office.',
        '“Do you know what I have here, mercenaries?” The officer looks like a schoolmaster preparing to swat a naughty child. “It’s an order for your release...from prison. I received it from the Gloomhaven Council late last night.” They scowl. “It seems you have influential friends.',
        '“And yet,” they sigh, “orders are orders. So, imagine my surprise,” Harmon’s voice rises, “when I arrive at the Ghost Fortress to release you and YOU AREN’T THERE!”',
        'They stand and pound their desk. “Do you understand how it looks when the First Shield of Gloomhaven shows up with an order to release prisoners and there are no prisoners to release!?” Their face turns red. “We look like Oak-Sapped FOOLS! I look like a fool!” Harmon draws a deep breath and leans forward over the desk. “And do you know what else?”',
        'You don’t know what else, but you don’t think it will be good.',
        '“They won’t tell me why you were arrested.” Harmon’s anger boils quietly. “Apparently, the Council is performing a ‘classified investigation’ into your crimes.',
        '“I run the investigations in this city. ME!” The First Shield explodes again. “You get arrested, receive a pardon, escape yourselves—wounding a dozen of my guards in the process—AND I DON’T EVEN KNOW WHAT YOU DID!”',
        'Harmon looks like they’re about to throw their chair out the window, but they swallow their rage once again. “Tell me: do you know the difference between mercenaries and bandits?”',
        'You shake your heads.',
        '“Which side of the law they’re on,” Harmon snaps.',
        '“So, the next time you get arrested, I advise that you stay arrested,” they say, “or I’ll deal with you the way I deal with bandits. And no matter how many letters I receive from your mysterious friends about forgiving your mysterious crimes...” their face darkens, “you’ll never find your way out of the cells I put you into.”'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 15 gold.' },
        { type: 'Reputation', label: 'Gain 2 The Merchant’s Guild reputation.' },
        { type: 'Reputation', label: 'Lose 1 The Military reputation.' }
      ]
    },

    '34.1': {
      code: '34.1',
      title: 'Echo Chamber',
      sourcePage: 'Section Book p. 34',
      scenarioNumber: 14,
      category: 'scenario',
      unlockedBy: 'Scenario 14 (When door ③ or ④ is opened)',
      rules: [
        'Map tile 02-B revealed connecting doors ③ and ④ (see Section Book p. 34 map layout).'
      ]
    },

    '34.2': {
      code: '34.2',
      title: 'Diamond Mine',
      sourcePage: 'Section Book p. 34',
      scenarioNumber: 16,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 16',
      narrative: [
        'With the Vermlings and their taskmaster dead, you sift through the minecarts until you find a large diamond, then head back to Jekserah’s office.',
        '“Oh, yes...” Jekserah holds the gem up to the light, “This is perfect. The possibilities with an incanting focus like this...” Her black eyes sparkle. “I need this cut. Go.” One of her bodyguards places the gem in a small chest and walks out of the apartment.',
        '“That’s all, mercenaries, for now,” Jekserah says. “I must attend to other business. Don’t get too busy, though,” her sharp teeth shine in the firelight. “I’ll soon have need of bold warriors like yourselves, warriors who know how to choose their friends wisely.”',
        'As you head back to the Sleeping Lion Inn that evening, a familiar voice calls from an alley.',
        '“She’s not after profit, you know.” Argeise Gantry, Spymaster of Gloomhaven’s military, emerges from the shadows.',
        'She pulls her hood tighter around her face. “There was a revolution in the capital, years ago. The Merchant’s Guild overthrew the military and seized control of White Oak, then Keyport, Ironpass, Demonsgate...every city on the continent, except Gloomhaven. Only we held out.',
        '“That’s why they’re here. Jekserah and her friends aren’t trying to hawk their wares—they want to complete their revolution. And they’re nearly ready to make their move.',
        '“You know they’re up to no good,” Argeise shakes her head bitterly. “But by all means, keep taking their gold. I’m sure you won’t be the only mercenaries with Guild coin in your pockets and Gloomhaven’s blood on your hands.”',
        'With that, she fades back into the shadows, and you walk in silence back to the inn.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 20 gold.' },
        { type: 'Reputation', label: 'Gain 1 The Merchant’s Guild reputation.' }
      ]
    },

    '34.3': {
      code: '34.3',
      title: 'Imbuement 20',
      sourcePage: 'Section Book p. 34',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Imbuement 20',
      narrative: [
        '“I’ve been building elementally-reinforced canisters for more stable long-term storage of the essence. That should help us store larger quantities for future experiments. Go collect some fresh samples!”'
      ],
      rewards: [
        { type: 'Enhancement', label: 'Each character may immediately gain one free Muddle enhancement on one single-target ability (following normal enhancement restrictions).' }
      ]
    },

    '34.4': {
      code: '34.4',
      title: 'R-03 Resolution',
      sourcePage: 'Section Book p. 34',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 03',
      narrative: [
        '“Can you feel that? Grab that rock. Throw it at me!” You do so, and he effortlessly dodges out of the way. “I’m free! That’s the last of the curse, you did it! I can go back to living my life as a productive member of society without fear that I’m going to burn down a building while making salad or kill a horse trying to pick up the mail. This is fantastic! I could kiss you, but I won’t for fear of the curse passing back to me.”',
        'He strips out of his pillow-armor, supposedly-lucky trinkets rattling to the ground all around him. He grabs something off the ground, handing it to you. “Here, you should have this, as a token of my gratitude.”'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'Item', label: 'Gain 1 random item design.' },
        { type: 'Event', label: 'Remove event R-03 from the road deck.' }
      ],
      eventsRemoved: [
        { deck: 'road', number: 3 }
      ]
    },

    '34.5': {
      code: '34.5',
      title: 'Decaying Crypt',
      sourcePage: 'Section Book p. 34',
      scenarioNumber: 6,
      category: 'scenario',
      unlockedBy: 'Scenario 6 (When door ① is opened)',
      rules: [
        'Lock door ②.',
        'Map tile 12-D revealed beyond door ① leading to door ③ (see Section Book p. 34 map layout).'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '38.1' }
      ]
    },

    '35.1': {
      code: '35.1',
      title: 'R-35 Secret Resolution',
      sourcePage: 'Section Book p. 35',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 35',
      narrative: [
        'ALGOX: “Wait a second, you’re pretty big for an Inox. And furry. You’re an Algox, aren’t you?” You give a nod.',
        'Xain gives an excited clap of his hands. “Wow, running into you is just another example of my perfect luck. It’s never failed me, not even once, EVER... the majority of the time. Alright, you’ve gotta tell me everything. Who you know. Good drinking spots. Eligible Algox ladies. Everything. Lay it on me!”',
        'You agree to give Xain the lay of the land in exchange for information about where he got the blueprint for the Dawnblade you forged.',
        '“That weird thing? Nothing to it: I bought the plans off an old Vermling. Apparently he’d nabbed it off some dead mercenaries, said they came from way out east. Came in a fancy wooden box and everything, a buncha scrolls and prophecy stuff. Real mysterious. Tossed most of it, kept the blueprint and the box. Good for storing shoes.” He shrugs. “That’s all I know.”',
        'He leans in. “Now, your part of the bargain. Say, I’m even willing to tip you if you’d send word about me to your old friends up there...”'
      ],
      rewards: [
        { type: 'Gold', label: 'Gain 20 collective gold. Each character starts the next scenario with Ward.' }
      ]
    },

    '35.2': {
      code: '35.2',
      title: 'Doomcannon Demolition',
      sourcePage: 'Section Book p. 35',
      scenarioNumber: 22,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 22',
      narrative: [
        'The cannon lies ruined at your feet, its demonic energy exhausted. You return, victorious, to Cass in the Merchant’s Guild’s penthouse.',
        '“I almost don’t believe it,” he laughs. “But then, when have you given me reason to doubt?”',
        'Jekserah walks in from an adjoining room, fresh from a training session. Her bodyguard offers her a towel, accepting her dueling armor and sword in trade.',
        '“Mercenaries,” she greets you pleasantly and wipes her sweat-slicked brow. “Your victory today has removed one of the final barriers to installing a competent government in Gloomhaven.”',
        '“The time approaches,” agrees Cass. “The weaker our foes, the stronger we become. We need some time to muster our forces,” he shares a glance with Jekserah, “but we will be honored to have you at our side at the final victory of the Merchant’s Revolution.”'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 15 gold.' },
        { type: 'Reputation', label: 'Gain 2 The Merchant’s Guild reputation.' },
        { type: 'Reputation', label: 'Lose 1 The Sect reputation.' }
      ]
    },

    '35.3': {
      code: '35.3',
      title: 'Icecrag Ascent',
      sourcePage: 'Section Book p. 35',
      scenarioNumber: 13,
      category: 'scenario',
      unlockedBy: 'Scenario 13 (When door ② is opened)',
      rules: [
        'Each a is an escape hex. Hound spawning continues (refer to § 14.1).',
        'Map tile 07-C revealed beyond door ② with five escape hexes marked a (see Section Book p. 35 map layout).'
      ]
    },

    '35.4': {
      code: '35.4',
      title: 'Timeworn Tomb',
      sourcePage: 'Section Book p. 35',
      scenarioNumber: 34,
      category: 'scenario',
      unlockedBy: 'Scenario 34 (When door ① is opened)',
      rules: [
        'Spawn monsters as depicted as if setting up a newly revealed room. Door ② will unlock when all revealed monsters are dead.',
        'Map tile 13-A revealed beyond door ① leading to door ② with location b (see Section Book p. 35 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '58.1' }
      ]
    },

    '35.5': {
      code: '35.5',
      title: 'R-74 Resolution',
      sourcePage: 'Section Book p. 35',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 74',
      narrative: [
        '“The drama! The adventure! The harrowing escapes! The world has again demonstrated no challenge matches the ensharpened tongue of the greatest bard in the world, Basseloff! I will include your contributions in the credits to my newest ode.”',
        'Before you can even get a word in, the Quatryl skips off in joy. At least he left the loot.'
      ],
      rewards: [
        { type: 'Reputation', label: 'Gain 1 reputation with any two factions of your choice. Each character gains 5 gold.' }
      ]
    },

    '36.1': {
      code: '36.1',
      title: 'Decaying Crypt',
      sourcePage: 'Section Book p. 36',
      scenarioNumber: 6,
      category: 'scenario',
      unlockedBy: 'Scenario 6 (When door ② is opened)',
      rules: [
        'Lock door ①.',
        'Map tile 12-B revealed beyond door ② leading to door ④ (see Section Book p. 36 map layout).'
      ],
      choices: [
        { label: 'When door ④ is opened', targetSection: '40.1' }
      ]
    },

    '36.2': {
      code: '36.2',
      title: 'Corrupted Cove',
      sourcePage: 'Section Book p. 36',
      scenarioNumber: 69,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 69',
      narrative: [
        'Unable to sustain itself any longer, the giant mass quivers, then loses its form, its gelatinous goo spreading all over the slimy floor. The other creatures around you dissolve into the muck, as well. You wipe the ooze from your weapons and your body, thankful this malignant evil has now been destroyed. It will take time for this creature’s vile poison to dissipate from the ocean outside, but at least it won’t get any worse.',
        'You head back to the village to report your success to the fishermen.'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'XP', label: 'Each character gains 15 XP.' }
      ]
    },

    '36.3': {
      code: '36.3',
      title: 'C-75 Resolution',
      sourcePage: 'Section Book p. 36',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 75',
      narrative: [
        'It’s the day of the competition. After watching several unsuccessful attempts at the challenge, it’s finally your turn. You step up on the stage and notch an arrow.'
      ],
      rules: [
        'The party collectively chooses one character to make one attempt at firing through the twelve axe heads. That character may select up to one card with a ranged attack ability from their card pool. They add a number of successful axe heads equal to the attack value of that ability.',
        'They then draw a card from their attack modifier deck for each of the remaining axe heads. They succeed on an axe head if they draw anything but a negative value or Null. The party gains rewards according to the number of successful axe heads:',
        '12: Gain 1 Prosperity and 1 reputation with any one faction of your choice. Each character gains 2 ✓.',
        '9-11: Gain 1 Prosperity and 1 reputation with any one faction of your choice.',
        '5-8: Each character gains Bless.',
        '4 or less: No effect.'
      ]
    },

    '36.4': {
      code: '36.4',
      title: 'Timeworn Tomb',
      sourcePage: 'Section Book p. 36',
      scenarioNumber: 34,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 34',
      narrative: [
        'This creature has been manipulating you from the start. Whoever bound the Voice must have realized the danger of its honeyed words, and shattered the monster’s power before it could cause true devastation. Now that you hold its fate in your hands, you understand that it can’t be trusted.',
        'It’s too late to return the jars to their original hiding places—you killed all their guardians, anyway—but you figure that destroying the jars would keep the Voice bound forever.',
        'Out of caution, you don’t simply smash the earthen vessels. Instead, you find a human artificer named Tilway, who runs a University laboratory specializing in experimental technology. “Oh, my,” he says, analyzing the ancient jars, “These are...incredible sources of power...and are extremely dangerous! You were right to bring them to me. I’ll drain them of their power and neutralize them.”',
        'Tilway thanks you and turns back to his work. You cough.',
        '“Oh. I suppose you wouldn’t give them away for free, eh? I do have a limited budget for acquisitions. Wait right there!” The artificer crosses the room and opens a large lockbox full of gold. He counts out a few coins and smiles.',
        'You cough.',
        '“Oh, Bark o’ the Oak, fine—what’s your price?” You take a look at the chest containing Tilway’s acquisitions budget.',
        'That’ll do.',
        'In the following weeks, you occasionally hear the distant cries of the Voice echoing through your minds, but they grow fainter and fainter as Tilway’s lab slowly drains the treacherous creature’s power from the clay jars. Eventually the wails fade entirely... except for a soft, tortured whisper that sometimes visits you in your sleep.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 30 gold.' },
        { type: 'Achievement', label: 'Gain “The Voice Silenced” global achievement.' },
        { type: 'Campaign', label: 'Lock Scenarios: Shrine of the Depths (30), Realm of the Voice (35).' }
      ]
    },

    '37.1': {
      code: '37.1',
      title: 'Forgotten Crypt',
      sourcePage: 'Section Book p. 37',
      scenarioNumber: 5,
      category: 'scenario',
      unlockedBy: 'Scenario 5 (When door ② is opened)',
      narrative: [
        'You expected cultists; you didn’t expect undead. As you kick open the door to the next chamber, the tomb’s rightful occupants flood toward you. At the same time, you hear commotion from the entrance. “More of them behind us!” Hail yells.'
      ],
      rules: [
        'Spawn one normal Cultist for two characters or two normal Cultists for three or four characters at c.',
        'Map tile 01-D revealed beyond door ② leading to door ③ with location e (see Section Book p. 37 map layout).'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '31.3' }
      ]
    },

    '37.2': {
      code: '37.2',
      title: 'Doomcannon Demolition',
      sourcePage: 'Section Book p. 37',
      scenarioNumber: 22,
      category: 'scenario',
      unlockedBy: 'Scenario 22 (When door ① is opened)',
      narrative: [
        'You fight through the demons and arrive at a clearing. More demons swarm around a fearsome mechanical cannon. You see a group of masked humans behind the weapon, clearly putting the finishing touches on their creation. They see you and panic, dropping their tools and scattering into the forest. Only one figure stays behind long enough to throw a few switches and activate the machine.',
        '“The walls will crumble before the power of our master,” he taunts as he follows his companions into the treeline. “This weapon will break the chains that bind Gloomhaven...but it will destroy you Guild lackeys just as easily!”',
        'You watch as the cannon roars to life. A rift opens within the gun’s enchanted chamber, gathering a swirling ball of pure elemental color as the barrel grows hot.'
      ],
      rules: [
        'All three elite Ancient Artillery are a single monster, the Doomcannon. They share the same hit point value and conditions. They have a combined 2xCxH hit points. They are additionally immune to Poison, Disarm, Stun, and all forced movement. They do not take a normal turn but have initiative of 99 for the purpose of focusing. Each round, draw an Ancient Artillery ability card (including the round in which it’s revealed).',
        'If the ability card’s initiative value is less than 50, the Doomcannon performs Attack +1 at initiative 99, targeting all characters, character summons, and the Living Bomb in the a rows (in the a hexes and any hexes to the left of them in the scenario). If the ability card’s initiative value is greater than 50, the Doomcannon instead targets all characters, character summons, and the Living Bomb in the b rows (in the b hexes and any hexes to the left of them in the scenario) except on the 07-A tile.',
        'If the Living Bomb ends its turn adjacent to the Doomcannon, it dies, and the Doomcannon suffers 3xCxL damage and gains Poison, ignoring immunity.',
        'Set the round tracker to 1. At the start of each listed round, spawn the following monsters at the listed locations based on character count:',
        'Round 6, 9, 12, 15, etc. — 2 Characters: c: One normal Sun Demon, d: One normal Frost Demon; 3 Characters: c: One normal Sun Demon and one normal Flame Demon, d: One normal Frost Demon; 4 Characters: c: One normal Sun Demon and one normal Flame Demon, d: One elite Frost Demon.'
      ]
    },

    '37.3': {
      code: '37.3',
      title: 'R-22 Resolution',
      sourcePage: 'Section Book p. 37',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 22',
      narrative: [
        'You walk into a discarded bear trap concealed in the underbrush.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Wound.' }
      ]
    },

    '37.4': {
      code: '37.4',
      title: 'Inox Encampment',
      sourcePage: 'Section Book p. 37',
      scenarioNumber: 12,
      category: 'scenario',
      unlockedBy: 'Scenario 12 (When door ② is opened)',
      rules: [
        'Map tile 02-A revealed beyond door ② (see Section Book p. 37 map layout).'
      ]
    },

    '38.1': {
      code: '38.1',
      title: 'Decaying Crypt',
      sourcePage: 'Section Book p. 38',
      scenarioNumber: 6,
      category: 'scenario',
      unlockedBy: 'Scenario 6 (When door ③ is opened)',
      rules: [
        'Lock door ④.',
        'Map tile 15-A revealed beyond door ③ with treasure tile 07 (see Section Book p. 38 map layout).'
      ]
    },

    '38.2': {
      code: '38.2',
      title: 'Ruinous Rift',
      sourcePage: 'Section Book p. 38',
      scenarioNumber: 9,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 9',
      narrative: [
        'Hail screams with hair-raising intensity. You look to her, afraid that more demons somehow got past you. Instead, you see her pulling her hand back out of the rift, her forearm withered and smoking.',
        'As her fingers escape from the rift, a great wind picks up and the raging demons around you are sucked back through the tear in reality, which shrinks to a single brilliant point and disappears.',
        'Hail collapses in pain and you run to her side. “Oh, don’t worry,” she says with a wince. “This old body has seen far worse.”',
        'She lets out a groan that soon turns into laughter. “That really was something though, right? If there’s one thing I can depend on you lot for, it’s a challenge.”',
        '“Here, help me up. I need to get back to Gloomhaven and write some of this down with my good hand.”'
      ],
      rewards: [
        { type: 'Reputation', label: 'Gain 1 The Military reputation and 1 Prosperity.' },
        { type: 'Event', label: 'Draw event R-30, resolve it immediately, and then add it to the road deck afterwards.' }
      ],
      eventsAdded: [
        { deck: 'road', number: 30 }
      ]
    },

    '38.3': {
      code: '38.3',
      title: 'Random Scenario: Windswept Highlands',
      sourcePage: 'Section Book p. 38',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Random Scenario Card',
      narrative: [
        'You have found what looks like some long forgotten alchemist’s log book. Most of it is faded and illegible, but you can make out one section about brewing potions. The alchemist claims his work is such high quality because of the rare strain of extra potent arrowvine.',
        'The next page features a map that leads you to the highlands where it grows. If this plant is as powerful as it sounds, surely you can sell it for a tidy profit if you can harvest enough.'
      ],
      unlocks: [
        { type: 'scenario', number: 74, label: 'Windswept Highlands (74)' }
      ]
    },

    '38.4': {
      code: '38.4',
      title: 'The Ghost Fortress',
      sourcePage: 'Section Book p. 38',
      scenarioNumber: 21,
      category: 'scenario',
      unlockedBy: 'Scenario 21 (When door ③ is opened)',
      rules: [
        'Map tile 04-B revealed beyond door ③ leading to door ④ (see Section Book p. 38 map layout).'
      ],
      choices: [
        { label: 'When door ④ is opened', targetSection: '50.3' }
      ]
    },

    '38.5': {
      code: '38.5',
      title: 'Puzzle Book Page 9 Solve',
      sourcePage: 'Section Book p. 38',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Puzzle Book Page 9 (Ruby Amulet)',
      narrative: [
        '“An ancient sentient temple,” Dominic muses when you bring the ruby amulet back to him, now full of clairvoyant energy. “I almost don’t believe you, but I have heard of stranger things originating in ancient times.',
        '“It’s kinda funny, if you think about it,” Dominic continues. “All the different types of life we see around us. So many different types of people, stuck in the same place, trying to do the best they can. How did we all come together like this? That’s the real question.”',
        'Dominic peers into the ruby of the talisman with a small magnifying lens. “And we all harness the energies of the world in different ways, too. Some people can tap into the elemental energies around us, others focus on the powers of the divine, and many of us rely on more mundane tools: weapons, machines, or even just plain old knowledge. We all have a part to play, though, and who can say if one approach is better than another?”',
        'A silence sits in the chamber for a good while before Dominic lets out a nervous cough. “Sorry, I didn’t mean to bore you. Thank you for returning this. We’re one step closer!”'
      ],
      rewards: [
        { type: 'Achievement', label: 'Gain one “Activating the Device” Global achievement. If this is your sixth “Activating the Device” global achievement, read § 97.1.' }
      ],
      choices: [
        { label: 'If this is your sixth “Activating the Device” global achievement', targetSection: '97.1' }
      ]
    }
  });
})();
