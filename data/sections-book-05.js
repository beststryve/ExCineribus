/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 05: Pages 39–48, §§ 39.1–48.5)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 39–48.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '39.1': {
      code: '39.1',
      title: 'Infernal Throne',
      sourcePage: 'Section Book p. 39',
      scenarioNumber: 27,
      category: 'scenario',
      unlockedBy: 'Scenario 27 (When door ③ is opened)',
      rules: [
        'Set the round tracker to 1. At the start of each odd round (beginning with round 3), relocate the altar to the other hex in the room containing a letter token, destroying any overlay tiles in that hex and relocate any figure in that hex to the closest empty hex, then spawn one demon adjacent to the altar. If the altar is at e, spawn one Frost Demon. If the altar is at f, spawn one Sun Demon. These spawns are normal for two characters, elite each second spawn (continued from the previous room) for three characters, and all elite for four characters.',
        'Map tiles 01-C and 03-B revealed beyond door ③ with locations e, f and treasure tile 05 (see Section Book p. 39 map layout).'
      ]
    },

    '39.2': {
      code: '39.2',
      title: 'Vibrant Grotto',
      sourcePage: 'Section Book p. 39',
      scenarioNumber: 39,
      category: 'scenario',
      unlockedBy: 'Scenario 39 (When door ② or ③ is opened)',
      rules: [
        'Map tile 06-B revealed beyond doors ② and ③ with a Goal hex (see Section Book p. 39 map layout).'
      ]
    },

    '39.3': {
      code: '39.3',
      title: 'Military Reputation 12',
      sourcePage: 'Section Book p. 39',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Military Reputation 12',
      narrative: [
        '“They’re coming,” Argeise says, “My agent in the Sect reports that an army of demons will approach Gloomhaven from the north. They don’t know when, but they believe it will be soon.”',
        'First Shield Harmon absorbs the news with a veteran’s resolve. “And the Merchant’s Guild?”',
        'The Spymaster’s neck tightens. “Our spies in the Guild have gone dark. They may have been discovered and killed, or maybe they just can’t safely contact us to report,”',
        'Argeise smiles, though she knows better than to hope. “Either way, if the merchants are preparing something, we don’t know about it.”',
        'Harmon strokes their beard in thought. “Then we plan for what we know and prepare for what we don’t.” They begin to pace. “The roads are too wild for the Guild to bring an army over land...so that leaves the port...”',
        'Suddenly, they make a decision: “Minimum presence on the walls and the docks. Lookouts and customs security only.”',
        'You’re confused—if an attack is on the way, shouldn’t the First Shield be increasing the military presence on the borders? Argeise echoes your thought. “Commander?”',
        '“But keep them ready, Argeise,” Harmon continues. “Everyone—everyone—stands prepared for battle. They bathe with their swords and sleep in their boots. If you see anyone in the mess without their weapon, demote them.” The First Shield sits down and sighs. “But give them half shifts and double rations. I need them fresh, fed, and ready to fight.”',
        'They look at you as well. “That goes for you, too, Valor Shields. We may have time before these battles...but we may not. I can’t command you the way I command my troops, but I hope you’ll stand with us when the time comes.”',
        'The First Shield’s eyes sharpen. “The battle for Gloomhaven is upon us,” they say. “When it comes, we’ll be ready...and we will win.”'
      ],
      unlocks: [
        { type: 'scenario', number: 23, label: 'Gloomhaven Square A (23)' }
      ]
    },

    '39.4': {
      code: '39.4',
      title: 'The Gloom',
      sourcePage: 'Section Book p. 39',
      scenarioNumber: 56,
      category: 'scenario',
      unlockedBy: 'Scenario 56 (At the start of round 3)',
      narrative: [
        'You fight like cornered lions, but your strikes are hardly effective against the Gloom’s ghostly flesh as its blades spin a deadly storm. You contemplate fleeing when the Gloom suddenly cries out in surprise and collapses to the ground.',
        'Its form wavers, fluctuating between truly invisible and completely solid as it roars in anger, struggling against something within itself. Finally the Gloom’s body stabilizes into a fully corporeal form and rises up to all fours, its eyes rolling wildly as a human scream erupts from its distended mouth: “Kill it. Kill it! KILL IT NOW!”',
        'The Gloom rises to standing, jerking its swords to bear. The battle continues within, though. Even as its arms swing their deadly blades, the Gloom’s jaw and head writhe in turmoil, wrenching against each other with unnatural fury.',
        '“Kill it! Kill it! KIIIIILLLL IIIIIT!!”'
      ],
      rules: [
        'The Gloom loses Regenerate and cannot gain Regenerate.'
      ]
    },

    '40.1': {
      code: '40.1',
      title: 'Decaying Crypt',
      sourcePage: 'Section Book p. 40',
      scenarioNumber: 6,
      category: 'scenario',
      unlockedBy: 'Scenario 6 (When door ④ is opened)',
      rules: [
        'Lock door ③.',
        'Map tile 15-A revealed beyond door ④ with treasure tile 07 (see Section Book p. 40 map layout).'
      ]
    },

    '40.2': {
      code: '40.2',
      title: 'Shadows Within',
      sourcePage: 'Section Book p. 40',
      scenarioNumber: 91,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 91',
      narrative: [
        'You fall to your knees, exhaustion dragging ragged breaths from deep inside you. Hope is lost. This is where you die.',
        'And then, a light. From the rafters, you see the glimmer of metallic green. Into the fray leaps the Green Carapace, the sharpened Harrow Hook dragging him to a cultist in the blink of an eye. POW! CRACK! A powerful kick rings out as your consciousness fades. POW! BAM!',
        '“By the light of the scarab, today justice claims victory!”',
        'You wake up on the rooftop of a neighboring building. The cultists’ hideout is in flames, billowing black mouthfuls of smoke into the air. Apollon stands over you in the armor of the Green Carapace.',
        '“Thought I’d lost you. But the Green Carapace doesn’t have many allies, so I wouldn’t let you fall so easily.” He helps you upright, wincing from the pain in his broken hand. “It will heal, but tonight’s activity will set me back for some time. I’ll ask that you do what you can while the Green Carapace cannot. Until we meet again...”',
        'Apollon dons his mask and disappears into the night, leaving you to figure out how to get down from here.'
      ],
      rules: [
        'The scenario is complete. Gain bonus experience for completing the scenario, but do not gain any ✓ from battle goals. Lock this scenario.'
      ]
    },

    '40.3': {
      code: '40.3',
      title: 'Demonic Rift',
      sourcePage: 'Section Book p. 40',
      scenarioNumber: 17,
      category: 'scenario',
      unlockedBy: 'Scenario 17',
      rules: [
        'Scenario Goals: From the next round onwards, the scenario is complete when all enemies in it are dead. At the end of that round, read § 23.4.',
        'At the start of the next round, spawn one Night Demon at each c and d and one Wind Demon at e. These spawns are all normal for two characters, two Night Demons and the Wind Demon are elite and two Night Demons are normal for three characters, and the spawns are all elite for four characters.'
      ],
      choices: [
        { label: 'At the end of the round when all enemies are dead', targetSection: '23.4' }
      ]
    },

    '40.4': {
      code: '40.4',
      title: 'C-42 Resolution',
      sourcePage: 'Section Book p. 40',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 42',
      narrative: [
        'You were hired to keep this wedding private, and you’re loyal to your employers. “Great, it’s not like I can return the dress—you could just show a little leniency, you know!” She heads back down the stairs in her impractical heels. “And—and your gloves are too small!”',
        'Really? You thought the gloves suited you. Despite the admonishment, you’re paid for keeping the event clear of undesirables.'
      ],
      rewards: [
        { type: 'Gold', label: 'Gain 20 collective gold. Gain 1 The Merchant’s Guild or The Military reputation.' }
      ]
    },

    '40.5': {
      code: '40.5',
      title: 'C-32 Resolution',
      sourcePage: 'Section Book p. 40',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 32',
      narrative: [
        '“Right, of course. Of course. Ever since that monster messed with the water, they’ve been gone. The voices, they’ve left me...”',
        'He hands you your lucky winnings, but shoos you away thereafter, leaving him to his drink.'
      ],
      rewards: [
        { type: 'Gold', label: 'Gain 10 collective gold.' }
      ]
    },

    '40.6': {
      code: '40.6',
      title: 'Realm of the Voice',
      sourcePage: 'Section Book p. 40',
      scenarioNumber: 35,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 35',
      narrative: [
        'A mighty dissonance resonates through your bones as you snap the final chord. And then, finally, silence.',
        'Your vision fades again, and you find yourselves back in the Echo Chamber, now empty and still. You search the caverns for signs of the Voice, but find nothing. It’s truly gone, you can feel, and you can only hope that, whatever that thing in the strange, dark realm was, it is gone as well.'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 30 XP.' },
        { type: 'Achievement', label: 'Gain “The Voice Silenced” global achievement.' },
        { type: 'Campaign', label: 'Lock Scenarios: Ancient Defense Network (33), Timeworn Tomb (34).' }
      ]
    },

    '41.1': {
      code: '41.1',
      title: 'Decrepit Wood',
      sourcePage: 'Section Book p. 41',
      scenarioNumber: 31,
      category: 'scenario',
      unlockedBy: 'Scenario 31 (When door ① is opened)',
      rules: [
        'Lock door ②.',
        'Map tiles 13-B and 01-C revealed beyond door ① leading to door ④ (see Section Book p. 41 map layout).'
      ],
      choices: [
        { label: 'When door ④ is opened', targetSection: '70.1' }
      ]
    },

    '41.2': {
      code: '41.2',
      title: 'Chasing Secrets',
      sourcePage: 'Section Book p. 41',
      scenarioNumber: 43,
      category: 'scenario',
      unlockedBy: 'Scenario 43',
      narrative: [
        'You sheathe your weapons. You won’t execute a surrendering foe—even one as dangerous as the leader of the Vigil.',
        'Trice releases what she’d thought was her last breath. “Well fought, warriors.” She nods with respect as a soldier helps her to her feet and unstraps the shield from her broken arm.',
        'She picks up a dusty black tome. “If there are humans among you,” she says, “they may join in our Sharing of Knowledge tonight. The rest of you may remain here in peace, and at dawn you will have the answers you seek.”',
        'Argeise spits and walks back to your mounts. “Happier to camp with these animals than those,” she shoots you a dirty glare as she pulls supplies from her saddlebag.'
      ],
      choices: [
        { label: 'If you have the HUMAN note', targetSection: '80.3' },
        { label: 'Otherwise', targetSection: '106.1' }
      ]
    },

    '41.3': {
      code: '41.3',
      title: 'Merchant Reputation 12',
      sourcePage: 'Section Book p. 41',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Merchant’s Guild Reputation 12',
      narrative: [
        'You answer another summons from the Merchant’s Guild, but Jekserah’s Inox bodyguards block the door to the Coin District building where the Guild’s penthouse resides. They escort you instead around the corner to a hidden door that opens onto a dark stairway.',
        'The stench of death hits you as you descend, and you hear distinctive moans from below—undead, and a lot of them.',
        'You reach a small workshop full of open books and magical gems. A woman’s voice hums pleasantly from another room, floating over the groans of the dead. Jekserah enters from the far door and jumps with surprise. “Oh! You startled me,” she smiles.',
        '“Well, I’m glad you’re here. I want to show you something!” The merchant beckons you back the way she came, down another flight of stairs awash with horrifying sounds.',
        '“When the Merchant’s Revolution began, we knew we could never lay siege to Gloomhaven—even if there weren’t so many trees, Inox, demons, everything...” she sighs. “The city is annoyingly well fortified. It pains me to say, but the military is actually good at defending those walls. So, I pursued a less traditional means of invasion.”',
        'You reach a landing and Jekserah opens the door with a flourish, leading you onto a small balcony. A legion of undead corpses mills about in the sprawling chamber below.',
        '“I made them myself,” Jekserah beams with pride. “Watch this.” She raises her hand and shouts something in a forgotten tongue. The undead soldiers stop their aimless wandering and turn as one, standing at attention for the necromancer’s next command.',
        'Jekserah laughs from her belly and claps her hands. “The perfect army! No deserters, no disobedience, no loss of life, and...” she shrugs innocently, “no wages!” Her tail whips with satisfaction.',
        'She glances back at you with a devilish grin. “The battle for Gloomhaven is nearly upon us, my dear mercenaries. Soon, the city will be under the rule of the Merchant’s Guild, and you will be at the top of our list of allies!”',
        'You stand speechless, looking out at the undead army under Jekserah’s control. The idea of a horde of monsters conquering Gloomhaven makes you nauseated, but then, Jekserah’s methods have always been effective, if unconventional.',
        'You knew that overthrowing Gloomhaven’s government would be difficult—nothing about war is easy. And you suppose that commanding an army of soldiers that can’t die is better than sending living warriors to their deaths. It’s a strange—even horrible—way to conduct battle, but if the battle must come, at least you’ll be on the side WITH the undead horde.'
      ],
      unlocks: [
        { type: 'scenario', number: 24, label: 'Gloomhaven Square B (24)' }
      ]
    },

    '42.1': {
      code: '42.1',
      title: 'Black Barrow',
      sourcePage: 'Section Book p. 42',
      scenarioNumber: 7,
      category: 'scenario',
      unlockedBy: 'Scenario 7 (When door ① is opened)',
      rules: [
        'Map tile 07-B revealed beyond door ① leading to door ② (see Section Book p. 42 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '45.2' }
      ]
    },

    '42.2': {
      code: '42.2',
      title: 'Clockwork Factory',
      sourcePage: 'Section Book p. 42',
      scenarioNumber: 71,
      category: 'scenario',
      unlockedBy: 'Scenario 71 (When door ②, ③, or ⑤ is opened)',
      rules: [
        'Map tile 04-A revealed connecting doors ②, ③, and ⑤ with location c (see Section Book p. 42 map layout).'
      ]
    },

    '42.3': {
      code: '42.3',
      title: 'Arcane Library',
      sourcePage: 'Section Book p. 42',
      scenarioNumber: 88,
      category: 'scenario',
      unlockedBy: 'Scenario 88 (When door ② is opened)',
      narrative: [
        'The door swings open, and you’re astonished to see a pristine library with a massive stone statue in the center. Despite the debris, rubble, and ruins outside, the library is immaculate. Rows and rows of shelves are filled with books. They’re clearly old, but they’re in perfect condition, without even a layer of dust.',
        'You browse the books nearest to you. Several of the spines are covered in strange glyphs, a language you don’t recognize. You reach out to take a tome from the shelf, but the moment your hand touches it, a loud whirring noise startles you.',
        'The statue in the center of the room—it’s moving! It slowly rotates its head, scanning the room. When it spots you, it brings a massive arm to its chest. The construct’s hand digs into its own torso, tearing off a rocky piece of itself. With a grunt, it hurls the small boulder through a wall of the library. As the dust clears, forest imps flood in from the hole in the wall.'
      ],
      rules: [
        'The elite Stone Construct is the Arcane Construct. It has HxC hit points. It is additionally immune to Disarm and Stun. It may not exit the 15-A tile under any circumstances. The Arcane Construct may only be affected by abilities from characters or character summons occupying the 15-A tile or a corridor tile connected to the 15-A tile. At the end of each round, if no characters are occupying the 15-A tile, the Arcane Construct performs Heal Cx2 (self).',
        'Set the round tracker to 1. During each even round, the Arcane Construct doubles the value of its move and attack abilities but reduces its shield value to 0.',
        'Map tile 15-A revealed beyond doors ② with treasure tile 51 (see Section Book p. 42 map layout).'
      ]
    },

    '42.4': {
      code: '42.4',
      title: 'Quartermaster Retires',
      sourcePage: 'Section Book p. 42',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Quartermaster Retirement',
      narrative: [
        'Packing their belongings takes hours, but when it’s all cinched up into a heavy backpack, you know you’ll miss having the Quartermaster’s equipment on your hip. They assure you they won’t be going far—and you hope they’ll be willing to give you a discount when you next meet.'
      ],
      eventsAdded: [
        { deck: 'city', number: 91 },
        { deck: 'road', number: 73 }
      ]
    },

    '42.5': {
      code: '42.5',
      title: 'Investigation',
      sourcePage: 'Section Book p. 42',
      scenarioNumber: 18,
      category: 'scenario',
      unlockedBy: 'Scenario 18 (When door ① is opened)',
      narrative: [
        'As you open the door, something flies at your face. You instinctively snatch it out of the air, but realize with bemusement that it’s not a grenade or arrow—it looks like some sort of raw meat. It’s only a momentary confusion, though: It turns out that this is a kennel for military attack hounds, and you seem to be holding their lunch.'
      ],
      choices: [
        { label: 'The elite Bandit Scout is the Informant. When she is defeated', targetSection: '47.5' }
      ]
    },

    '43.1': {
      code: '43.1',
      title: 'R-43 Secret Resolution',
      sourcePage: 'Section Book p. 43',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 43',
      narrative: [
        'LURKER OR UNFETTERED: Without the concern of needing to breathe, the jaunt down to the bottom of the pool is a refreshing moment of calm. At the bottom, you find what looks to be a meditating Savvas. You grab hold and drag it to the surface.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Ward. Read § 6.3.' }
      ],
      choices: [
        { label: 'Continue', targetSection: '6.3' }
      ]
    },

    '43.2': {
      code: '43.2',
      title: 'Bandit Camp',
      sourcePage: 'Section Book p. 43',
      scenarioNumber: 1,
      category: 'scenario',
      unlockedBy: 'Scenario 1 (When door ② is opened)',
      rules: [
        'Map tile 03-C revealed beyond door ② with treasure tile 53 (see Section Book p. 43 map layout).'
      ]
    },

    '43.3': {
      code: '43.3',
      title: 'Temple of the Elements',
      sourcePage: 'Section Book p. 43',
      scenarioNumber: 44,
      category: 'scenario',
      unlockedBy: 'Scenario 44 (When door ④ is opened)',
      rules: [
        'Map tile 03-D revealed beyond door ④ with location c (see Section Book p. 43 map layout).'
      ]
    },

    '43.4': {
      code: '43.4',
      title: 'Fading Lighthouse',
      sourcePage: 'Section Book p. 43',
      scenarioNumber: 63,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 63',
      narrative: [
        'After grabbing the last book, you spin around and smash the orb. It shatters, but instead of the glass shards falling to the floor, they fall into the darkness housed within the sphere. You peer through the tear in reality, watching as they fall further and further. An ethereal wind whips around the room, dragging the monsters into the rift. As the last of them disappear into the remains of the orb, the room fills with a flash of unbearably bright light. And then: silence. A stillness falls upon the lighthouse—it’s stopped phasing.',
        'As your eyes recover, you see the room is empty. Well, except for an unconscious Aesther sprawled out on the floor. You search them cautiously, but find no clues. Their identity is as much a mystery as their appearance.',
        'While waiting for your strange new friend to awaken, you begin to study the books you collected. They appear to be journals belonging to a group of researchers. The text is old and the pages crumble, but you can make out enough details.',
        'One talks of an ancient city called Eastport. It was a magnificent city, where travelers came from all over the world to trade knowledge and goods. The author talks of science and magic you don’t understand, devices you’ve never heard of. It describes a building—Seeker’s Tower—on the north end of the city that was so tall it seemed to touch the sky. There’s a crude map of the region, marking Eastport as being just north of the swamp, where a river meets the bay.',
        'Then, the handwriting becomes messy and frantic. It references an accident. There’s no detail about what happened, but there’s plenty of detail about what happened next. Demons poured into the streets of Eastport, tearing apart everything and everyone in their way. Wave after wave of demons ravaged the city until only rubble remained.',
        'The next page is just names. Caedric. Naaret. Sabar. Bastian. Evelyn. The list goes on and on. The page is dotted with small discolorations like small droplets of water—or tears?—had fallen on them.',
        'Another journal details efforts to gather survivors, flee the city, and hide in this lighthouse. Unfortunately, demons found and quickly surrounded them. The last few pages look like notes preparing for some sort of inter-planar ritual. You close the journal. They tried to escape the demons by transporting the entire lighthouse to another plane. You look at the hole in the side of the lighthouse. Clearly, something went horribly wrong.',
        'You hear stirring behind you, followed by a soft moan. You turn to check on the Aesther, only to stumble back in horror. The Aesther is fading away, as if still stuck between planes.'
      ],
      rewards: [
        { type: 'Retirement', label: 'The character with the “Fall of Man” personal quest retires during the next city phase.' },
        { type: 'Personal Quest', label: 'Add personal quest 13 to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Nightshroud.' }
      ]
    },

    '43.5': {
      code: '43.5',
      title: 'The Last Stand',
      sourcePage: 'Section Book p. 43',
      scenarioNumber: 55,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 55',
      narrative: [
        'Hail finishes her spell and rises, the Eye of the Elements glowing in her hand. “BASTIAN!” she cries as she hurls the orb with her last bit of strength.',
        'The Eye flies toward the Gloom with unnatural speed and a chromatic wave of force slams you to the ground as the artifact shatters against the corrupted Aesther’s chest. The Gloom hangs frozen in the air as arcs of brilliant color surge into its body through the interplanar rift that had been contained within the Eye.',
        'Finally, the rift vanishes in a burst of light and the Gloom drops to the ground. It climbs to its feet, eyes vicious behind its long, stringy hair.',
        'The difference is subtle, but it’s there: the Gloom stands heavier on the ground now, and its ethereal body has become almost solid—you can hardly see through it at all.',
        'Hatred and horror collide on the Gloom’s face. “What...have you done?”',
        'Hail’s eyes burn with defiance. “An Aesther’s body is split, scattered across hundreds of planes,” she croaks. “I collapsed yours. Now you’re just...here. Nowhere to hide—no way to escape.',
        '“You say you took this form?” Hail coughs. “Well...I took it back.”'
      ],
      unlocks: [
        { type: 'scenario', number: 56, label: 'The Gloom (56) [Linked]' }
      ]
    },

    '44.1': {
      code: '44.1',
      title: 'Mountain Pass',
      sourcePage: 'Section Book p. 44',
      scenarioNumber: 10,
      category: 'scenario',
      unlockedBy: 'Scenario 10 (When door ② is opened)',
      rules: [
        'Map tile 10-C revealed beyond door ② (see Section Book p. 44 map layout).'
      ]
    },

    '44.2': {
      code: '44.2',
      title: 'Echo Chamber',
      sourcePage: 'Section Book p. 44',
      scenarioNumber: 14,
      category: 'scenario',
      unlockedBy: 'Scenario 14 (When door ③ or ④ is opened)',
      rules: [
        'Map tile 04-D revealed connecting doors ③ and ④ (see Section Book p. 44 map layout).'
      ]
    },

    '44.3': {
      code: '44.3',
      title: 'Icecrag Ascent',
      sourcePage: 'Section Book p. 44',
      scenarioNumber: 13,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 13 (Returning the drake’s fire gland)',
      narrative: [
        '“An offering?” The drake tilts his head like a bird as you produce the specimen jar containing the mighty lizard’s stolen fire gland.',
        '“My, this is a surprise,” he growls, examining the jar. “Clever, little warriors—very clever. It was wise of you to approach my nest bearing such a gift. I reward you not only with your lives, but also with treasure that I’ve taken from the remains of less humble trespassers.',
        '“You may leave unharmed,” the drake says, “though know this: now that your strength is proven, there may come a day when I ask another favor of you.”',
        'You hike back to Gloomhaven and toast your victory, but First Shield Harmon catches you mid-celebration. “May I speak with you?”',
        'The officer sits. “I understand Spymaster Argeise sent you to investigate a lead,” they begin. “Looking for a...dragon? Is that correct?” You shrug.',
        '“She did. And she did tell you about the disappearance of the local livestock herds?” You shrug.',
        '“She did. So, you encountered an enormous dragon, preying on livestock, in a region where livestock had been disappearing...” Harmon’s face reddens, “And, instead of destroying the threat, you helped it instead?!”',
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
    },

    '44.4': {
      code: '44.4',
      title: 'Silent Knife Retires',
      sourcePage: 'Section Book p. 44',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Silent Knife Retirement',
      narrative: [
        'When you wake up in the morning, you find that the Silent Knife’s bed is empty. True to their name, they left in the middle of the night without a sound. It’s just their own way of saying goodbye.'
      ],
      rewards: [
        { type: 'Campaign', label: 'Each character gains the FRIEND OF THE SILENT KNIFE note.' }
      ],
      eventsAdded: [
        { deck: 'road', number: 58 },
        { deck: 'road', number: 59 }
      ]
    },

    '44.5': {
      code: '44.5',
      title: 'Clockwork Factory',
      sourcePage: 'Section Book p. 44',
      scenarioNumber: 71,
      category: 'scenario',
      unlockedBy: 'Scenario 71 (When door ① is opened)',
      narrative: [
        'After traversing the hidden tunnel you found, you open a heavy metal door, unleashing a cacophony of whirling gears and moving machinery. The entirety of the ancient cavern is part of some huge, intricate mechanical system that is still alive and operating deep beneath the earth.',
        'Unfortunately, its guardians are still alive as well, and it will take more than brute force to navigate through this chaos.'
      ],
      rules: [
        'Map tile 03-A revealed beyond door ① leading to door ② with location b (see Section Book p. 44 map layout).'
      ]
    },

    '45.1': {
      code: '45.1',
      title: 'Military Outpost',
      sourcePage: 'Section Book p. 45',
      scenarioNumber: 19,
      category: 'scenario',
      unlockedBy: 'Scenario 19 (When door ② is opened)',
      rules: [
        'Map tile 04-A revealed beyond door ② (see Section Book p. 45 map layout).'
      ]
    },

    '45.2': {
      code: '45.2',
      title: 'Black Barrow',
      sourcePage: 'Section Book p. 45',
      scenarioNumber: 7,
      category: 'scenario',
      unlockedBy: 'Scenario 7 (When door ② is opened)',
      narrative: [
        'You kick through the door and come face-to-face with the reason these bandits chose this particular hole to nest in: animated bones—unholy abominations of necromantic power—sway toward you with unseeing eyes. Nothing to do but lay them to rest, along with the remainder of this troublesome rabble.'
      ],
      rules: [
        'Map tile 10-B revealed beyond door ② with treasure tile 02 (see Section Book p. 45 map layout).'
      ]
    },

    '45.3': {
      code: '45.3',
      title: 'Gloomhaven Square A',
      sourcePage: 'Section Book p. 45',
      scenarioNumber: 23,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 23 (Military Path)',
      narrative: [
        'You finish the fight, ending the nightmarish shrieks of undead. Jekserah’s red cloak spreads across the cobblestones beneath her body—one more corpse amid her horde of de-animated minions.',
        'Suddenly, an ominous clanging sound echoes through the square. “That’s the alarm from the wall,” a nearby guard cries. “The demons are attacking—right now!”',
        'The surviving soldiers rush north to answer the call, and you quickly weigh your options: on the one hand, you should probably go defend Gloomhaven from certain destruction. On the other hand, you’ve done a lot already today, and this might be your last chance to grab some pints at the Sleeping Lion Inn before it’s razed to the ground.',
        'You sigh and hoist your weapons once more as you head toward the Old River Gate. It’s early in the day, anyway—the pub in the Sleeping Lion isn’t even open yet.'
      ],
      unlocks: [
        { type: 'scenario', number: 25, label: 'Gloomhaven Battlements A (25) [Linked]' }
      ]
    },

    '45.4': {
      code: '45.4',
      title: 'R-04 Resolution',
      sourcePage: 'Section Book p. 45',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 04',
      narrative: [
        'You hand over the gold and the old Vermling gestures to the leather tube. “People only keep stuff for a limited time. You’re just holding what you have until the next owner takes it. Remember that.”',
        'Inside the tube, you find the plans for something that may come in handy.',
        'The Vermling laughs to himself. “Everything rots eventually. Take a fruit for the road, can’t eat all of them.”'
      ],
      rewards: [
        { type: 'Item', label: 'Gain 1 random item design. Gain “Amberhollow” (Item 146).' }
      ]
    },

    '45.5': {
      code: '45.5',
      title: 'The Gloom',
      sourcePage: 'Section Book p. 45',
      scenarioNumber: 56,
      category: 'scenario',
      unlockedBy: 'Scenario 56 (City Rule: Military — immediately)',
      narrative: [
        'Smoke billows from behind you as a fresh host of Gloomhaven soldiers charge into the room. A familiar voice barks orders over the battle cries:',
        '“Weapons up! Hold formation!” First Shield Nithran Harmon steps into the Gloom’s sanctum.',
        'Horror ripples through the assembled guards as they lay eyes on the Gloom—even Harmon’s voice cracks in terror, but still the First Shield’s orders come fast and strong. “Stand together, Shields of Gloomhaven!”',
        'The Gloom’s tears drip to the ground. “Ah, soldiers...” Its mouth spreads into a broken grin. “Noble and brave. And so eager to die.',
        '“I’ll tell you what will happen to you today,” the twisted Aesther croons to the gathered troops. “I will grant you death, and welcome you as my blessed servants. And then,” it cries, “your brave commander will lead you back to your city...where you will slaughter your friends and your families in my name.”',
        'The soldiers’ blades tremble in their hands, but the First Shield’s voice pierces the grip of despair. “Follow my voice, True Shields! Stand together and hold fast! Courage brings victory—to fear is to die!”',
        '“Yes...” the Gloom smiles, “...It is.” With that, the Aesther’s blades ignite with silver flame as it flies at you with a tortured shriek.'
      ],
      rules: [
        'Spawn one normal City Archer and one normal City Guard at b. Spawn First Shield Harmon at a, but do not set up their boss sheet. They have 6+2xL hit points, Shield 1, and do not flip an ability card but instead act at initiative 01 each round. On each odd round, they perform “Grant all allies: Shield 1.” On each even round, they perform “Grant all allies: Retaliate 1.”',
        'First Shield Harmon, the City Archer, and the City Guard are allies to you and your allies and enemies to all other monsters.'
      ]
    },

    '46.1': {
      code: '46.1',
      title: 'Wild Melee',
      sourcePage: 'Section Book p. 46',
      scenarioNumber: 84,
      category: 'scenario',
      unlockedBy: 'Scenario 84 (When door ① is opened)',
      rules: [
        'Map tile 13-B revealed beyond door ① leading to door ② (see Section Book p. 46 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '89.1' }
      ]
    },

    '46.2': {
      code: '46.2',
      title: 'The Gloom',
      sourcePage: 'Section Book p. 46',
      scenarioNumber: 56,
      category: 'scenario',
      unlockedBy: 'Scenario 56 (City Rule: Demons — immediately)',
      narrative: [
        'The stone floor cracks and a blistering-hot wind rolls over you from behind. Demons flow into the chamber as a familiar voice booms:',
        '“Hello, champions.”',
        'The Prime Demon Ka’athrash steps into the Gloom’s sanctum, his enormous trident aglow with elemental power.',
        '“You helped me seize this city,” he says, “and I’ve come to see its tormentor die.”',
        'The Gloom’s tears drip to the ground. “You don’t understand, demon,” it mourns. “Your kind serves my purpose too—just as they did when I first brought death to this plane so long ago.” It spreads a broken grin. “You came to slay me, but all you’ve done is deliver me another beautiful servant—when you fall, you shall be the crown jewel of my army.”',
        'The Prime Demon’s hooves stamp bloody fire as it points its trident at the Gloom. “We will see.”',
        '“Yes...” the Gloom smiles sadly, “we will.” With that, the Aesther’s blades light with silver flame as it flies at you with a tortured shriek.'
      ],
      rules: [
        'Spawn one normal Flame Demon and one normal Sun Demon at b.',
        'Spawn the Prime Demon at a, but do not set up his boss sheet. He has 8+3xL hit points and does not flip an ability card but instead acts at initiative 01 each round, performing: Move 4; Attack 3 [4-hex straight line AoE from self].',
        'He will never choose the Gloom as his primary focus.',
        'The Demons are allies to you and your allies and enemies to all other monsters.'
      ]
    },

    '46.3': {
      code: '46.3',
      title: 'Military Reputation 6',
      sourcePage: 'Section Book p. 46',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Military Reputation 6',
      narrative: [
        '“Because they’re demons, Argeise!” The leader of Gloomhaven’s military is audible from down the hallway. “What do you think they want—a tour of the port?!”',
        'A door slams and Spymaster Argeise rounds the corner—the Quatryl’s jaw is tight, but she manages a respectful nod as you pass toward First Shield Harmon’s office.',
        'The Guard Commander breathes deeply as you enter, pulling at their beard in agitation. “Mercenaries,” they acknowledge your presence, but they’re still distracted.',
        'They shake their head as they realize who you are. “Oh! Mercenaries!” They stand. “Thank you for coming.”',
        'They stand and pull a thin box from under their desk. “These honors are reserved for outstanding service by members of the military,” the Guard Commander says, “but, in light of your contributions to Gloomhaven’s security, I have decided to offer them to you as well.” They open the box, revealing blue-and-yellow patches meant to attach to a uniform: stripes of valor.',
        'You each accept the honor with grace, though you know you’re not going to start wearing them—it would be bad for business.',
        'The award ritual complete, Harmon collapses back on their chair. “Rebellion festers in Gloomhaven,” they say despondently. “Most days, it’s all we can do to hold the monsters outside of the city at bay...but now, enemies rise from within as well.”',
        'Harmon leans forward onto their desk, thinking aloud. “The Merchant’s Guild would love to see the military fall, and march in to overthrow the Council as ‘saviors’ of the city.”',
        '“And that demon-cult—the Sect... We don’t know what they’re planning, but our spies—” Harmon glances at the door that Argeise just slammed. “Our spies say the Sect is preparing something big. A major attack of some kind.”',
        'They look up at you. “We’re backed into a corner.” Their lips fold into a grim smile. “We can handle one battle or the other—but not both at once.”',
        'The First Shield shakes off their melancholy and stands tall. “Valor Shields,” they say—apparently you have a title now—“Enemies threaten our city, and we must strike before they can overwhelm our defenses. The people of Gloomhaven depend on us to keep them safe.”',
        'Their voice strengthens. “We all need to work as one: beat back the aggression of the Sect, and steel our forces against the Merchant’s Guild’s plots to undermine the military, the Council, and the peace within Gloomhaven.”',
        'They finish their speech, and their face softens as they look out after Argeise once more. “Excuse me, now, Valor Shields. I have a wall to repair.”'
      ],
      unlocks: [
        { type: 'scenario', number: 17, label: 'Demonic Rift (17)' },
        { type: 'scenario', number: 18, label: 'Investigation (18)' }
      ]
    },

    '47.1': {
      code: '47.1',
      title: 'Black Barrow',
      sourcePage: 'Section Book p. 47',
      scenarioNumber: 7,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 7',
      narrative: [
        'The last bandit falls dead, and you take a moment to catch your breath and steel yourself against the visions of living remains ripping at your flesh. Your target is not among the dead—he must have run down the stairway on the far side of the room. You have no choice but to follow, though you can hardly fathom what other horrors might await in the catacombs below.'
      ],
      unlocks: [
        { type: 'scenario', number: 8, label: 'Barrow Lair (8) [Linked]' }
      ]
    },

    '47.2': {
      code: '47.2',
      title: 'Ancient Cistern',
      sourcePage: 'Section Book p. 47',
      scenarioNumber: 41,
      category: 'scenario',
      unlockedBy: 'Scenario 41 (When door ⑤ is opened)',
      rules: [
        'Map tile 12-B revealed beyond door ⑤ leading to door ⑥ with treasure tile 47 (see Section Book p. 47 map layout).'
      ],
      choices: [
        { label: 'When door ⑥ is opened', targetSection: '112.4' }
      ]
    },

    '47.3': {
      code: '47.3',
      title: 'Burning Mountain',
      sourcePage: 'Section Book p. 47',
      scenarioNumber: 90,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 90',
      narrative: [
        'You burst through the stone doors, heat and ash licking at your backs. The shaking of the mountain reaches a crescendo as you careen down the trail, now splitting with fissures. The sky has turned black and massive boulders come rumbling down the slopes. You barely escape back to Gloomhaven, but the volcano’s devastation is felt even there.',
        'Days later, when the air is clean enough to go outside again, you retrace your steps back to where you met the Inox procession. All you find are the remains of a village – it has collapsed into a crevasse and is scorched almost beyond recognition.'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Lose 2 Prosperity.' }
      ]
    },

    '47.4': {
      code: '47.4',
      title: 'Living on the Edge',
      sourcePage: 'Section Book p. 47',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Living on the Edge',
      narrative: [
        'As agreed, you find the Quatryl who gave you this armor sitting on a stump just outside Gloomhaven.',
        '“Oh my, the condition of it! You’ve truly put the armor through its paces. I’m impressed it’s held up, you clearly haven’t been following the maintenance regimen in the instruction manual—” The Quatryl pulls a leaflet out of one of his numerous pockets. “—ah, it appears I forgot to give this to you.”',
        'He nods to himself, chuckling. “That probably means you didn’t turn on the damage dampener... oh my, did you make that harder on yourself! Remarkable you survived, just remarkable.”',
        'You remove the armor for the last time, leaving it in a crumpled heap at the feet of the Quatryl.',
        '“Your payment, then. Thank you for your service! Hopefully this will cover healing some of those nasty scrapes.”'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Doomstalker.' },
        { type: 'Retirement', label: 'The character with the “Living on the Edge” personal quest retires during the next city phase.' }
      ]
    },

    '47.5': {
      code: '47.5',
      title: 'Investigation',
      sourcePage: 'Section Book p. 47',
      scenarioNumber: 18,
      category: 'scenario',
      unlockedBy: 'Scenario 18 (When the Informant is defeated)',
      narrative: [
        '“Stop, STOP!” The guard cries, holding up her hands in surrender. “Stop. I can help you.”',
        'You lower your weapons, and she takes the opportunity to dash over to the nearby window overlooking Merchant’s Bay. It’s too small for her to jump through, but she holds both her arms out over the edge of the cliff.',
        '“Alright, alright, calm down,” she says, and you realize that, from each of her hands, a key dangles over the crashing waves.',
        '“Yeah, we took some coin, okay?” the guard admits. “I didn’t like it, but it was either join my squad or get eaten by Lurkers, if you get my drift.” She nods down at the tide-soaked rocks below. You get her drift.',
        '“So, listen,” she says, “I’ve got two keys here. You can have one—the other’s my collateral. Harmon wants both. If you try to kill me, they both go in the bay, okay?” She edges toward the door. “One key opens the basement where the rest of the squad is hiding. The other opens the vault where our bribe is stashed. Lots of coin, but it’s well guarded, you won’t get it without a fight.',
        '“So, which one do you want?” Her muscles twitch, ready to toss a key and run.'
      ],
      rules: [
        'If you take the hideout key, unlock door ②.',
        'If you take the vault key, unlock door ③ (this will result in a significantly more rewarding and challenging scenario).'
      ]
    },

    '48.1': {
      code: '48.1',
      title: 'Echo Chamber',
      sourcePage: 'Section Book p. 48',
      scenarioNumber: 14,
      category: 'scenario',
      unlockedBy: 'Scenario 14 (When door ② is opened)',
      rules: [
        'Map tile 11-B revealed beyond doors ② leading to doors ③ and ④ with treasure tile 54 (see Section Book p. 48 map layout).'
      ]
    },

    '48.2': {
      code: '48.2',
      title: 'Prosperity 3',
      sourcePage: 'Section Book p. 48',
      scenarioNumber: null,
      category: 'town',
      unlockedBy: 'Prosperity Level 3',
      narrative: [
        'The air in front of you distorts as reality twists in on itself. It tears open, forming a rift in front of you. A parchment scroll tumbles through, landing at your feet. It’s from Hail—she’s summoning you. There are no additional details. The portal remains open expectantly. You shrug and step through.',
        '“I have an idea I think you’d be interested in. When you defeat enemies, some of their essence is released.” She pulls a small metallic urn from a closet and shows it to you. “To an Aesther, it looks like an ethereal fireworks show, but I’m guessing you haven’t noticed.”',
        'It shouldn’t feel like an insult, but it somehow does. She goes on, her attention already half turning to other matters. “Typically, it just dissipates, but I enchanted this to collect the essence in its vicinity—I need the material for some experiments. You don’t have to do anything—just carry it with you and it’ll handle the rest.” She waves you off.',
        'As you reach the door, Hail calls out, “Oh, just so you know: the urn’s presence may heighten aggression; the monsters could be a bit more dangerous than usual. Give it a try. I’m sure you’ll be fine. But if things get out of hand, just leave the urn with me.”'
      ],
      rewards: [
        { type: 'Campaign', label: 'You can now optionally use Monster Imbuement. Read the first part of Appendix F.' }
      ]
    },

    '48.3': {
      code: '48.3',
      title: 'Decrepit Wood',
      sourcePage: 'Section Book p. 48',
      scenarioNumber: 31,
      category: 'scenario',
      unlockedBy: 'Scenario 31 (When door ② is opened)',
      rules: [
        'Lock door ①.',
        'Map tile 10-D revealed beyond door ② leading to door ③ (see Section Book p. 48 map layout).'
      ],
      choices: [
        { label: 'When door ③ is opened', targetSection: '70.1' }
      ]
    },

    '48.4': {
      code: '48.4',
      title: 'Temple of the Elements',
      sourcePage: 'Section Book p. 48',
      scenarioNumber: 44,
      category: 'scenario',
      unlockedBy: 'Scenario 44 (When door ③ is opened)',
      rules: [
        'Map tile 04-D revealed beyond door ③ with location b (see Section Book p. 48 map layout).'
      ]
    },

    '48.5': {
      code: '48.5',
      title: 'Drake Nest',
      sourcePage: 'Section Book p. 48',
      scenarioNumber: 38,
      category: 'scenario',
      unlockedBy: 'Scenario 38 (When door ③ is opened)',
      rules: [
        'Open both doors ③.',
        'Map tile 07-C revealed beyond both doors ③ (see Section Book p. 48 map layout).'
      ]
    }
  });
})();
