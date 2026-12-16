/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 01: Pages 2–8, §§ 2.1–8.3)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 2–8.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '2.1': {
      code: '2.1',
      title: 'R-02 Secret Resolution',
      sourcePage: 'Section Book p. 2',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 02',
      narrative: [
        'LURKER: You approach the terrified Lurker, its exhaustion clear as it struggles against the trap. You project thoughts of calm waters, of the corals that numb pain, of a mother’s protective embrace. It responds with flashes of claustrophobic caves, of porcelain fish-barbs in swirling current, of a beast’s gnashing jaws. You force your images down into its mind, and slowly, slowly approach it.',
        'It’s a simple matter to remove the trap, and the Lurker bows its head in thanks. It sends a final image: a family, swimming together in peace, then it departs into the river.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Bless, Bless.' }
      ]
    },

    '2.2': {
      code: '2.2',
      title: 'Sulfur Mine',
      sourcePage: 'Section Book p. 2',
      scenarioNumber: 87,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 87',
      narrative: [
        'You don’t even bother reading all the scraps of paper you find lying around the mine, simply stuffing them into your pack as you kill the creatures that stand in your way. Once you’ve thoroughly looted the area, you return to Pinter’s workshop to show him what you found.',
        '“Ah, you’re back! Did you fi—” upon inhaling the scent of the sulfur that has saturated your clothes, Pinter gags and collapses in a coughing fit. “Could you... maybe wait outside while I look at this?”',
        'You’ve been sitting on a bench behind Pinter’s workshop for hours, contemplating the new wardrobe you’ll need, when he throws open his door and rushes out.',
        '“I’m still working my way through the formulas and translating the text—it’s written in an ancient dialect—but these schematics you brought back are incredible! It uses the third harmonic current to rotate the drill bit at precisely the resonant frequency that...” you stop paying attention and start daydreaming about a bath.',
        'You tune back in as he says “And with a bit of money to buy the right tools, I should be able to recreate this drill!”'
      ],
      rewards: [
        { type: 'Item', label: 'Gain “Ancient Drill” (Item 109).' },
        { type: 'Achievement', label: 'Gain one “Ancient Technology” global achievement. If this is your fifth “Ancient Technology” global achievement, read § 109.3.' }
      ],
      choices: [
        { label: 'If this is your fifth “Ancient Technology” global achievement', targetSection: '109.3' }
      ]
    },

    '2.3': {
      code: '2.3',
      title: 'The Last Stand',
      sourcePage: 'Section Book p. 2',
      scenarioNumber: 55,
      category: 'scenario',
      unlockedBy: 'Scenario 55 (Start of round 6)',
      narrative: [
        'You feel sick as the Gloom’s curse flows through the Eye of the Elements and into your bodies. Hail is still barely conscious, but you see one of her arms vanish into the air and reappear holding a mechanical censer—the same one she used to break the Gloom’s connection to its master.',
        '“I...can cleanse the Eye.” Her limbs shake with effort. “But it might...take a while.” She grabs the cursed orb out of the air and rolls it into the elemental censer. Instantly, a cloud of revolting purple-black smoke pours onto the floor, spreading like water over the melted flagstones.'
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

    '2.4': {
      code: '2.4',
      title: 'Windswept Highlands',
      sourcePage: 'Section Book p. 2',
      scenarioNumber: 74,
      category: 'scenario',
      unlockedBy: 'Scenario 74 (When door ③ is opened)',
      rules: [
        'Map tile 07-C revealed beyond door ③ with four spawn locations marked a, a, a, a (see Section Book p. 2 map layout).'
      ]
    },

    '2.5': {
      code: '2.5',
      title: 'Imbuement 50',
      sourcePage: 'Section Book p. 2',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Imbuement 50',
      narrative: [
        '“My experiments have been going well, I think I’ll have enough essence for something exciting soon!”'
      ],
      rewards: [
        { type: 'Campaign', label: 'Add a note to each character sheet: when the character retires, the next character created gains 100g that must be immediately spent on enhancements.' }
      ]
    },

    '3.1': {
      code: '3.1',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 3',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 28',
      narrative: [
        'You retrace the steps of the Green Carapace as best you can through the estate grounds. Councilman Greymare walks you through the timeline of events as you go. His valet, Apollon, still unsteady on his feet following the attack, trails a few steps behind, unlocking doors with a master key to facilitate the search.',
        'The councilman has a determination about him as he marches. “The vigilante entered the secured guest suite by firing a hook gun—what the Green Carapace calls a ‘Harrow-Hook,’ if the Haven Herald’s sensationalized reporting is to be believed.” He produces a metallic hook that shimmers green in his hands, a long steel cable running off of it. Notably, it appears tooled by human hands rather than the meticulously fine carving found in Harrower design. “This was pried out of the side of my manor. Perhaps you can discern some clues from it.”',
        'Greymare continues: “They entered through the window, as the door to the guest quarters was securely locked. As a diplomatic courtesy, even my own staff didn’t have the keys.” Greymare snaps his fingers, and Apollon demonstrates by fitting the master key into the guest quarters lock, which fails to turn.',
        'The councilman continues: “The delegation unlocked their room following breakfast and found the Green Carapace already inside. Caddmia entered combat with the thief, but before she could subdue the vigilante, they detonated a noxious vial, flooding the room with some kind of gas. The Green Carapace slipped out in the commotion, fleeing into the hall where they fought Apollon here, knocking him unconscious and stuffing him into this closet.”',
        'He pulls at the handle for the closet and is again thwarted. Apollon rushes up with the key. “Sorry, sir. This one latches when you close it.” He clicks the lock and tries the handle. “Err, and it takes a bit of finesse. The frame sticks, so there’s a trick to it. My apologies, I’ll have it oiled.”'
      ],
      choices: [
        { label: 'Option A: You’re not far from the University. Bring the Harrow Hook there for analysis', targetSection: '108.2' },
        { label: 'Option B: Ask Jekserah for guidance (Requires City Rule: Merchants)', targetSection: '53.3' },
        { label: 'Option C: Ask First Shield Harmon for police reports (Requires City Rule: Military)', targetSection: '4.3' },
        { label: 'Option D: Ask Nilba for rumors from the streets (Requires City Rule: Demons)', targetSection: '94.3' }
      ]
    },

    '3.2': {
      code: '3.2',
      title: 'Wild Melee',
      sourcePage: 'Section Book p. 3',
      scenarioNumber: 84,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 84',
      narrative: [
        'The forest falls silent as the last of the loggers are killed and the spirits dissipate. No wailing, no chopping, just silence.',
        'The Wildfury walks out of the underbrush with a satisfied look, wiping oil off their fur with a large leaf. “Those machines won’t be cutting down any more trees for a very long time.” They look around the clearing and admire your handiwork. “I guess the loggers won’t be, either.”',
        '“I hope one day these trees can grow back and this grove can heal. But, now that the spirits have been put to rest, there’s no one left to protect it.” The Wildfury’s face turns from sadness to resolution. “No one but me. I’ll stay and protect this place as best I can. I thank you for your help. I don’t want to think about what might have happened if it weren’t for you.”',
        'As they turn and shuffle away, a menagerie of animals emerge from the forest to gather around them. “Know that you have my support whenever you need it.”'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'XP', label: 'Each character gains 15 XP and 1 ✓.' }
      ]
    },

    '3.3': {
      code: '3.3',
      title: 'Gloomhaven Square A',
      sourcePage: 'Section Book p. 3',
      scenarioNumber: 23,
      category: 'scenario',
      unlockedBy: 'Scenario 23 (Door ① — Demons Path)',
      rules: [
        'Door ② is locked and will unlock when all revealed enemies are dead.',
        'Map tiles 13-A and 08-D revealed beyond door ① leading to door ② (see Section Book p. 3 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '60.4' }
      ]
    },

    '4.1': {
      code: '4.1',
      title: 'The Void',
      sourcePage: 'Section Book p. 4',
      scenarioNumber: 54,
      category: 'scenario',
      unlockedBy: 'Scenario 54 (When door ① is opened)',
      narrative: [
        'Wracking sobs greet you as you burst into the next chamber. A green light spills from behind the door on the opposite wall. The Gloom is back there—you’re sure of it—but first you’ll have to pass the swarming insects and screeching imps that skitter along the walls.'
      ],
      rules: [
        'Depending on which of the following global achievements you have, spawn the appropriate monsters at the listed locations. These monsters are allies to you and your allies and enemies to all other monsters.',
        'An Uneasy Peace — Spawn one elite Vermling Scout at c and d.',
        'City Rule: Demons — Spawn one normal Frost Demon at c and d.',
        'City Rule: Merchants — Spawn one normal Living Corpse at c and d.',
        'City Rule: Military — Spawn one normal City Guard at c and one normal City Archer at d.',
        'At the start of the next round, open the other door ①.'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '109.1' }
      ]
    },

    '4.2': {
      code: '4.2',
      title: 'Plane of Elemental Power',
      sourcePage: 'Section Book p. 4',
      scenarioNumber: 15,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 15',
      narrative: [
        'The rebel demon growls hateful threats as her wounds mount. “I’ll bind your bodies in stone and fire,” she cries, “and keep you alive to watch your families burn!” She lashes out with a flailing beam of energy as the last of her fading light finally gives out. Her corpse crumbles into ash before your eyes, and a gust of elemental wind sweeps what is left of the usurper out into the nether.',
        'And then the world disappears. You are back in the University laboratory. Nilba smiles as it closes the portal behind you.',
        '“You have served our master well, my siblings,” the Savvas smiles, “And now he can fulfill Gloomhaven’s destiny without threat.”',
        'A bell rings and Nilba’s prosthetic legs lower to the ground. “Here, hand me those,” the Savvas says. “There is more to do yet before our cause can advance. When that time comes, I will find you.”'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 20 XP and 2 ✓.' },
        { type: 'Reputation', label: 'Gain 1 The Sect reputation.' }
      ]
    },

    '4.3': {
      code: '4.3',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 4',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 28 (via § 3.1 Option C)',
      narrative: [
        '“You want my files? Oh, I’ve got files.” First Shield Harmon looks instantly annoyed when you inquire about the Green Carapace. They start dragging out reports and folders from around their office, ultimately building an unhealthy pile of paper atop their desk. “I hate this jerk. Makes my good—actually law-abiding—guards look incompetent just because they can’t go knock around every suspect until stolen property falls out. This vigilante has been spotted no less than three hundred times over the last year.” You look at a report on top stamped “INVESTIGATED: JUST NORMAL BUGS.” Harmon rolls their eyes. “We get a lot of those, too.”',
        'You spend the next hour poring through everything the town guard has on the Green Carapace—sightings, movements, typical escape patterns. They’ve been seen swinging from rooftops, vanishing in a puff of smoke and darkness, even grabbing criminals from across a dark alley. Amidst it all, though, the thing that catches your eye is a description of a door that was knocked down... why would a Harrower need to kick in a door when it could just slip underneath?',
        'First Shield Harmon pulls out a handful of specimen jars. “You found that too, huh? Kept bugging me. Pun intended. Look at these.” They place the jars onto the table. Each dated container holds an iridescent green scarab. “These are the bugs supposedly left behind by that Harrower. Some of those I recovered from the scenes myself. But not one of them was alive. In fact, they all were dead the second I found them. Dried up.”',
        'They hold one of the jars up to the light. “You know what I think? I think someone left dead bugs because they wanted someone to find them... I don’t think these fell off the Green Carapace at all.”',
        'The presentation ceremony starts momentarily. It’s time to return to Greymare estate, accuse the thief, and recover the star iron.'
      ],
      choices: [
        { label: 'Option A: Accuse Apollon, Councilman Greymare’s valet', targetSection: '122.2' },
        { label: 'Option B: Accuse Buzar, the visiting Harrower diplomat', targetSection: '120.1' },
        { label: 'Option C: Accuse Caddmia, the diplomat’s Orchid assistant', targetSection: '117.2' }
      ]
    },

    '5.1': {
      code: '5.1',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 5',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 53',
      rules: [
        'Remove the 2x and Null cards from the Ally attack modifier deck. Add a total of four cards from the characters’ attack modifier decks, excluding 2x and Null. These represent the characters’ contributions to the battle. Use 6 of these 22 cards to make a pile for the Northern Gate, 6 for the Western Gate, and create a Reserves pile with the remaining 10 cards. Shuffle each pile.',
        'In the next section, you will draw 4 cards for each gate and sum the results, attempting to exceed 6 at the Northern Gate and 4 at the Western Gate. Each gate only needs to be successfully defended once.'
      ],
      choices: [
        { label: 'When you have completed distributing your forces', targetSection: '135.4' }
      ]
    },

    '5.2': {
      code: '5.2',
      title: 'Training Course',
      sourcePage: 'Section Book p. 5',
      scenarioNumber: null,
      category: 'scenario',
      unlockedBy: 'Training Course',
      narrative: [
        'You give the dummy one final slash to the neck. You’ve killed it enough for now, so you open the door to the sparring room and grab some training weapons. Duelists have paired off around the room for some light fencing practice.',
        'But you’re not here for one-on-one dancing lessons—you want a real challenge. You interrupt the fencers’ exercises and flip a few coins their way. They shrug, pocket the gold, and turn as one, brandishing their weapons at your group.',
        'That’s more like it.'
      ],
      rules: [
        'The City Guards in this room are training partners. They do not use their ability card deck but will instead perform Move 2; Attack 2 at initiative 50 each round.',
        'Door ② is locked and will unlock when all City Guards in this room are dead (incapacitated).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '7.1' }
      ]
    },

    '5.3': {
      code: '5.3',
      title: 'Frozen Hollow',
      sourcePage: 'Section Book p. 5',
      scenarioNumber: 3,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 3',
      narrative: [
        'With the last of your adversaries dead, you approach the back of the cavern, where a small blue sphere floats above the floor. It’s unbearably cold to the touch, and you have to wrap it in a cloak just to get it back to the Crooked Bone.',
        'Hail marvels at the orb. “This...This is an extremely powerful artifact,” she says. “A rift in our plane, somehow contained within a spherical barrier. This would be disastrous if it fell into the wrong hands—”',
        'She looks up at you. “My hands are the right hands, just so we’re clear.”',
        'She gazes at the artifact again, deep in thought. “I have an idea. And, since you’re here,” Hail’s eyes brighten, “I’m going to perform an experiment on you!”',
        'You stumble back and trip over a decrepit barstool. “Oh, don’t be babies about it,” she chides. “I’m pretty sure this will end well.” The enchanter holds the orb to your heads and you feel power rushing into you—raw strength from far-distant planes. Hail gives a satisfied grunt.',
        '“See? It worked exactly as expected.” This is followed immediately by a frown and you feel the power rushing out just as quickly as it came in.',
        'She gazes again into the artifact, talking to herself. “Exactly as expected...hmm. You know, given enough gold as a containment medium, I bet I could create an effect that was a little more permanent, if you were interested in that sort of thing.”',
        'Hail yawns and pushes the orb back to you. “Until then, hang onto it yourselves—it should keep you out of trouble if you run into any more of those portals. (5) Just be careful with it or, you know.” Hail smiles while pantomiming the universal gesture for a head exploding.',
        '“And remember the thing I said about the hands!” she shouts as you leave the Crooked Bone.',
        'When you return to the Sleeping Lion that night, you find a note on your pillow. The paper bears no signature—only a time, a place, and a crude drawing of a trident rising through a spiral. You’re not sure what the symbol signifies, but you understand the message just fine: an invitation to a secret meeting. (4)'
      ],
      rewards: [
        { type: 'Reputation', label: 'Gain 1 The Military reputation and 1 Prosperity.' },
        { type: 'Achievement', label: 'Gain “The Power of Enhancement” global achievement.' }
      ],
      unlocks: [
        { type: 'scenario', number: 4, label: 'Crypt of the Damned (4)' },
        { type: 'scenario', number: 5, label: 'Forgotten Crypt (5)' }
      ]
    },

    '6.1': {
      code: '6.1',
      title: 'The Gloom',
      sourcePage: 'Section Book p. 6',
      scenarioNumber: 56,
      category: 'scenario',
      unlockedBy: 'Scenario 56 (The Candle Kept — optional)',
      narrative: [
        'Strobes of light and flame burst through the crumbling stone behind you and a blistering-hot wind rushes in from behind. A host of soldiers flows into the chamber as a familiar voice calls out.',
        '“Hello, warriors.” Candlekeeper Olenna Trice, leader of the Vigil, steps into the Gloom’s sanctum, tossing aside the scorched remains of a magical scroll.',
        '“I promised to kill the Enemy once you fell,” the Candlekeeper says. “Now I’ve come to keep my word. You may assist me, since you’re still alive...but know that this victory belongs to the Vigil.”',
        'The Gloom’s tears drip to the ground. “Arrogance,” it sneers. “It will bring your doom.”',
        '“We’ve prepared for your return for hundreds of years,” Olenna says. “Nothing can stop your demise today.”',
        '“A beautiful irony...” The Gloom’s face cracks into a wretched grin. “To keep watch for centuries, only to fall at the end. You came to slay me, keeper of the flame, but all you’ve done is deliver me another servant—when you fall, you shall be the crown jewel of my army.”',
        'The Vigil commander’s voice shakes, but still she raises her sword, her other hand hovering over her case of scrolls. “We will see.”',
        '“Yes...” the Gloom smiles sadly, “We will.” With that, the Aesther’s blades light with a silvery flame as it flies at you with a tortured shriek.'
      ],
      rules: [
        'Spawn two normal City Guards at b. Spawn Candlekeeper Trice at a, but do not set up her boss sheet. She has 6+3xL hit points, Shield 1, and does not flip an ability card but instead acts at initiative 01 each round, performing: Move 3; Attack 3 (advantage, Wound) [3-hex line AoE adjacent to self]; infuse Fire and Light.',
        'She will never choose the Gloom as her primary focus.',
        'Candlekeeper Trice and the City Guards are allies to you and your allies and enemies to all other monsters.'
      ]
    },

    '6.2': {
      code: '6.2',
      title: 'A Friend in Need',
      sourcePage: 'Section Book p. 6',
      scenarioNumber: 66,
      category: 'scenario',
      unlockedBy: 'Scenario 66 (When the character with “Adoptive Parent” ends their turn adjacent to the bear while holding the key)',
      narrative: [
        'You free the bear from its cage and it looks very, very irritated. You turn to the cave entrance to high tail it out of there, but the bandits seem to have shaken off whatever the Vermling did to them and have returned.',
        'They’re going to wish they hadn’t come back.'
      ],
      rules: [
        'Treat the bear as if it had just spawned. It is an ally to you and an enemy to all monsters. The character with the “Adoptive Parent” personal quest may lose one card from their hand or two from their discard pile to negate one source of damage to the bear. If the bear dies, the scenario is lost.',
        'Spawn one Bandit Scout at a and one Bandit Scout at any starting hex. They are both normal for two characters, the Bandit Scout at a is elite and the other Bandit Scout is normal for three characters, and they are both elite for four characters.',
        'Door ① is now unlocked.'
      ],
      choices: [
        { label: 'When door ① is opened', targetSection: '124.1' }
      ]
    },

    '6.3': {
      code: '6.3',
      title: 'R-43 Resolution',
      sourcePage: 'Section Book p. 6',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 43',
      narrative: [
        'Well, that explains the impossible stream: it’s a Savvas. Their mastery of the elements can have a profound impact on their environment, intentional or not. They have no need to breathe, so who knows how long it’s been lurking down there?',
        'You tap lightly on the Savvas’ forehead, rousing it from slumber. It opens its eyes and cocks an eyebrow at your presence. It nods, lost in solemn thought, then finally speaks.',
        '“And to think, it would be to the likes of you mercenaries. I’d like a few last words before you execute me, if I may.”',
        'It’s your turn to cock an eyebrow, and, after a bit of explanation, you’ve set the Savvas at ease that you’re not about to kill it.',
        '“Interesting... curious. I presumed my twin sent you to find me. I have been here in quiet solitude for a good many years. I believe the cover of water made me more difficult to find, and I was content to merely wait out my murderous other half’s demise. But perhaps...”',
        'It sees you’re not following any of this. It takes a moment and starts at the beginning.',
        '“Savvas are born under the Casskia mountain range. It gives us life—a precious gift. We are imparted with all the energy we will ever have the day we are born, and we will cease to be when that finite supply is exhausted. We have the energy to last one hundred and fifty years, nearly to the hour. The source of life does not make mistakes, and it is wrong to question its wishes, but for me... I must admit my creation was an error. I was born entangled.”',
        'It sees your confusion. “My twin and I... rather than the true, full life of a Savvas—we were each provided but half. Seventy five years. This fact is clear: the only means for one to retrieve the remainder of its life is for the other half to die. It hunts me, and I hunt it.”',
        'It draws back its tunic to reveal the glassy, translucent chest cavity common to all Savvas. Where there is normally a wide window displaying the colorful elemental cores a Savvas has mastered, instead there is a perfect half-circle of shattered glass.',
        '“So, if you are not here to end me, I will instead give you a task. Kill my twin. Bring me evidence, and I will reward you for granting me half my stolen life.”'
      ],
      unlocks: [
        { type: 'scenario', number: 98, label: 'Metamorphic Fault (98)' }
      ]
    },

    '7.1': {
      code: '7.1',
      title: 'Training Course',
      sourcePage: 'Section Book p. 7',
      scenarioNumber: null,
      category: 'scenario',
      unlockedBy: 'Training Course (via § 5.2, when door ② is opened)',
      narrative: [
        'You swing your weapon a bit too hard and knock one of the fencers out cold. You mumble an apology and step into the advanced sparring room.',
        'The final room is pure chaos as guards and mercenaries grapple, kick, and stab at each other with blunted weapons. These opponents need no incentive to come after you—they want the challenge as much as you do.'
      ],
      rules: [
        'The City Guards in this room are advanced training partners and will use everything in their arsenal to beat you. They will now use their ability card deck as normal (draw their first card now).',
        'Remember that enemies will not move on their turns if they do not have a move ability (p22) listed on their ability card. Likewise, monsters without an attack ability (p23) listed on their ability card will not attack on their turns.'
      ]
    },

    '7.2': {
      code: '7.2',
      title: 'Realm of the Voice',
      sourcePage: 'Section Book p. 7',
      scenarioNumber: 35,
      category: 'scenario',
      unlockedBy: 'Scenario 35',
      rules: [
        'Vocal Chords c and d each have LxC+2 hit points, are enemies to you and allies to all monsters. While c is alive, all characters add -1 Attack to all their attacks. While d is alive, all monsters add +1 Attack to all their attacks.'
      ]
    },

    '7.3': {
      code: '7.3',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 7',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 10',
      narrative: [
        'The voice rings out in your head. “The orange crystal is pressed before any other crystal!”',
        'A klaxon begins to blare. The system rumbles with a grinding crunch, and, without warning, you feel a surge of energy rip through your arms, leaving them useless and limp at your sides. When you get your senses back about you, there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rewards: [
        { type: 'Condition', label: 'Each character starts the next scenario with Suffer 2 damage and Disarm.' },
        { type: 'Event', label: 'Return the event to the road deck.' }
      ]
    },

    '7.4': {
      code: '7.4',
      title: 'Crypt of the Damned',
      sourcePage: 'Section Book p. 7',
      scenarioNumber: 4,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 4',
      narrative: [
        'You stand victorious over the dead cultists. You consider burying them out of respect, but what’s the point? They’re already in a crypt.',
        'Back in the dingy apartment, Nilba offers your reward. “Demons aren’t simply ‘evil,’ like most believe,” the Savvas says, “They are mere forces of nature—wild beings made of pure elemental energy. And like any element, they can be bent to serve many purposes, including vast destruction.”',
        'Its face turns grim. “These black-robed cultists gather in crypts all over the region, summoning corrupted demons to build an army to destroy Gloomhaven... and if they succeed, nothing on the continent of Casskia will stop them.”',
        'A dark smile crosses Nilba’s face. “Nothing, that is, except our master. I have told you that we in the Sect serve a mighty lord. In truth, he is an ancient and mighty demon—the Prime Demon, who rules over all other demons in the elemental plane. And, through him, we have a plan to save Gloomhaven from its terrible fate.”',
        '“Of course, our efforts have earned us no love with the Gloomhaven Council.” Nilba’s voice clacks. “They panic at the very mention of demons, ordering their precious hound Harmon to hunt us down. The Council fears us, the merchants revile us, the military chases us into the shadows.',
        '“But, in the end, only our master can prevent the looming calamity,” Nilba says, “and only you, siblings, can travel unimpeded through the city gates and into the crypts where the cultists summon our doom.”',
        'The leader of the Sect sits and places its cane to the side. “For now, I ask that you continue to do as you have done. Pretend to bow to the powers of this city (7) and kill these cultists before they complete their plan. (6) And then you can help us complete ours.”'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 10 XP.' },
        { type: 'Reputation', label: 'Gain 1 The Sect reputation.' }
      ],
      unlocks: [
        { type: 'scenario', number: 6, label: 'Decaying Crypt (6)' },
        { type: 'scenario', number: 7, label: 'Black Barrow (7)' }
      ]
    },

    '8.1': {
      code: '8.1',
      title: 'Barrow Lair',
      sourcePage: 'Section Book p. 8',
      scenarioNumber: 8,
      category: 'scenario',
      unlockedBy: 'Scenario 8 (When door ④ is opened)',
      choices: [
        { label: 'Return to § 22.3 to reference its special rules and section links, if necessary', targetSection: '22.3' }
      ]
    },

    '8.2': {
      code: '8.2',
      title: 'Lurker Assault',
      sourcePage: 'Section Book p. 8',
      scenarioNumber: 79,
      category: 'scenario',
      unlockedBy: 'Scenario 79 (When door ① is opened)',
      narrative: [
        'Well, you’ve definitely found the right place. You enter a large cavern, Lurkers scurrying about as far as the eye can see. In the center of it all, you’re surprised to see a Savvas. Its chest glows white, but there’s the silhouette of something else embedded in its chest cavity. It appears to be in a trance.',
        'As you move in to get a better look, your boot splashes in a puddle of seawater. The noise echoes throughout the chamber, and the Savvas’ eyes jolt open and quickly locate you. All the Lurkers stop moving and fall silent. With a gesture from the Savvas’s hand, they turn towards you and begin to advance, claws snapping threateningly.',
        'Looks like you found the one in charge. But how is it controlling the Lurkers? There’ll be time to figure that out later. You’ve got bigger problems now.'
      ],
      rules: [
        'Open both doors ①.',
        'The elite Savvas Icestorm is the Tyrant of the Tides. They have HxC hit points. They are immune to Disarm and Stun.',
        'Whenever The Tyrant of the Tides performs the “Call to the Frost” ability card, instead of summoning a Frost Demon, they spawn one Lurker Soldier at b. This spawn is normal for two characters and elite for three or four characters.',
        'Set the round tracker to 1. At the start of each listed round, spawn the following monsters at the listed locations based on character count:',
        'Round 6, 9, 12, etc. — 2 Characters: a and b: One normal Lurker Soldier; 3 Characters: a: One normal Lurker Soldier, b: One elite Lurker Soldier; 4 Characters: a and b: One elite Lurker Soldier.'
      ]
    },

    '8.3': {
      code: '8.3',
      title: 'The Perfect Poison',
      sourcePage: 'Section Book p. 8',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: The Perfect Poison',
      narrative: [
        'Little toxic vials, each carefully labeled. You’d kept track of the results from the moment of infusion to the moment the subject succumbed to the potent concoctions, marking each in a little book.',
        'What you hadn’t prepared for, though, was just how much stabbing would be required. The dozens of puncture wounds sure seem more numerous when laid out, page after page, in your notes. In the right light, you even believe your arm shows a striking musculature that wasn’t present when you began.',
        'No matter. The science is complete, and it’s clear which of your mixtures could stop a garralev in its tracks. In the right circles, this could be very lucrative. Your mercenary days are behind you.'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Plagueherald.' },
        { type: 'Retirement', label: 'During the next city phase, the character with “The Perfect Poison” personal quest retires and the character who replaces them may gain one Poison enhancement at no cost.' }
      ]
    }
  });
})();
