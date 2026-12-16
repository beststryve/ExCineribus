/* ============================================================================
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 12: Pages 109–118, §§ 109.1–118.5)
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 * ============================================================================ */

(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    // ── Page 109 ─────────────────────────────────────────────────────────────
    '109.1': {
      code: '109.1',
      title: 'The Void',
      sourcePage: 'Section Book p. 109',
      scenarioNumber: 54,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You’ve hardly stopped swinging your weapons since you arrived in this cavern of death. You’re drenched with sweat, blood, and the glowing tears of these wretched cultists. Still, you force yourselves forward into yet another room full of claws and curses, and your hearts sink. The Gloom isn’t here, and your strength is flagging already—If you don’t find your enemy soon, you’ll be too tired to fight…and all of Gloomhaven will be doomed.'
      ],
      rules: [
        'Special Rules: Depending on which of the following global achievements you have, spawn the appropriate monsters at the listed locations. These monsters are allies to you and your allies and enemies to all other monsters.',
        'An Uneasy Peace - Spawn one elite Vermling Scout at e and f.',
        'City Rule: Demons - Spawn one normal Night Demon at e and one normal Frost Demon at f.',
        'City Rule: Merchants - Spawn one normal Living Bones at e and one normal Living Corpse f.',
        'City Rule: Military - Spawn one normal City Archer at e and one normal City Guard at f.',
        'Section Links: When all revealed enemies are dead, read 112.3.',
        'Map reveal: Tiles 15-B and 05-B (door 2; tokens e, f, and g; treasure 03).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When all revealed enemies are dead', targetSection: '112.3' }
      ]
    },
    '109.2': {
      code: '109.2',
      title: 'Lurker Assault',
      sourcePage: 'Section Book p. 109',
      scenarioNumber: 79,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You dodge a blow from the Savvas, leaving it off balance for your counter-attack. It stumbles backwards, trips on the outstretched leg of a dead lurker and falls to the ground, colliding with a stalagmite. The force of impact with the rock formation knocks the strange object, a pink shard of coral, embedded in its chest cavity loose. It bounces across the cave floor.',
        'Immediately, the Lurkers moving towards you stop advancing. They shudder and shake, struggling to stay standing. As quickly as their strange behavior starts, it stops, and they resume their march. You close ranks and raise your weapons… as they stomp past you.',
        'They circle the Savvas, jaws gnashing and claws opening and closing menacingly. It screams as they move in. Their carapaces block your vision of what’s happening, but, based on the sounds, you’re glad you can’t see.',
        'During the frenzy, you notice one Lurker approaching the coral shard. It moves delicately, carefully. Almost with a reverence and respect you’ve never seen from animals like this. It clasps it with a claw gingerly, then scampers into the underground river and disappears.',
        'Seeing the threat to Gloomhaven is neutralized, you quietly make your escape back to the beach, careful not to give the Lurkers any reason to remember you exist.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'reputation', label: 'Gain 1 reputation with the ruling faction.' },
        { type: 'item', label: 'Each character may choose one item sold by the ruling faction and immediately gain that item for free.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '109.3': {
      code: '109.3',
      title: 'Ancient Technology',
      sourcePage: 'Section Book p. 109',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        '[Runic cipher — 3 lines of ancient script printed in the Section Book.]'
      ],
      rules: [],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '109.4': {
      code: '109.4',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 109',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-53',
      narrative: [
        'Exhausted, bloodied, and at the limits of your resolve, you finally drive off the last of the rampaging Inox. The city is elated with your performance, and the guards can’t thank you enough for your help. At nightfall, First Shield Harmon arrives back at Gloomhaven on horseback.',
        '“What did I miss?”'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 2 Prosperity.' },
        { type: 'reputation', label: 'Gain 1 Military reputation.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 110 ─────────────────────────────────────────────────────────────
    '110.1': {
      code: '110.1',
      title: 'Harrower Hive',
      sourcePage: 'Section Book p. 110',
      scenarioNumber: 77,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 05-B (tokens a [x6]).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '110.2': {
      code: '110.2',
      title: 'The Gloom',
      sourcePage: 'Section Book p. 110',
      scenarioNumber: 56,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'Smoke mixes with the stench of rotting flesh as a host of animated corpses marches into the room. The undead army moans as a familiar voice lilts above the chaos.',
        '“Hello, mercenaries,” Jekserah steps into the Gloom’s sanctum, her golden armor glittering beneath her red cloak. A moment of horror seizes her as she lays eyes on the Gloom, but she quickly regains her composure.',
        '“I had planned to let you handle this yourselves,” she says with a smile, “but then I realized that many of your friends would die on the way here, and I might help you recover your losses.”',
        'You realize then that many of the newly arrived undead still wear the makeshift armor of the Gloomhaven civilians who had volunteered to join you—Jekserah followed behind your advance, “recruiting” your fallen allies to fight once more.',
        'The Gloom’s tears drip to the ground. “Ah, a necromancer.” It spreads a broken grin. “You will raise my armies, and then raise their victims to serve as well. Today you will fall—and tomorrow death will blacken the world.”',
        'Jekserah’s voice shakes with fear, but she holds her ground. “We’ll see,” she says as a purple glow envelops her hands.',
        '“Yes…” the Gloom smiles sadly, “we will.” With that, the Aesther’s blades light with silver flame as it flies at you with a tortured shriek.'
      ],
      rules: [
        'Special Rules: Spawn one normal Living Bones and one normal Living Corpse at b. Spawn Jekserah at a, but do not set up her boss sheet. She has 4+3xL hit points and does not flip an ability card but instead acts at initiative 01 each round. On each odd round except the first, she performs “Summon one normal Living Bones.” On each even round, she performs Attack 2 (Target 2, Range 3).',
        'Special Rules: Jekserah, all Living Bones, and the Living Corpse are allies to you and your allies and enemies to all other monsters.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '110.3': {
      code: '110.3',
      title: 'Syndicate Hideout',
      sourcePage: 'Section Book p. 110',
      scenarioNumber: 82,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-B (door 2; treasure 23).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '110.4': {
      code: '110.4',
      title: 'Secluded Valley',
      sourcePage: 'Section Book p. 110',
      scenarioNumber: 42,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The rear guard lies defeated behind you, but the fleeing wagon draws farther ahead. Just as it turns a corner out of sight, though, you hear a panicked shout and a crash. The wagon sits overturned on the road, and its draft animals sprint off into the foothills, dragging their splintered yokes.',
        'Before you can sift through the texts, however, a group of Vigil soldiers approach from the other side of the wagon. A pair of soldiers help the wagon driver to his feet as their leader steps forward—a human woman whose necklace glows with a small magical flame that casts a flickering reflection on her armor.',
        '“I am Olenna Trice,” she proclaims, “Candlekeeper of the Vigil.” She stands with confident ease, but the guards behind her bristle with tension. She casts a cool gaze over your group and spots Argeise. “Ah, Gloomhaven’s bloodhound. Tell me, Quatryl,” she sneers, “Are these agents of the Enemy, or simply buffoons who’ve chosen to die today?”',
        'Argeise swallows her boiling anger. “We want the same thing, Olenna,” she fumes, but the Candlekeeper cuts her off.',
        '“Oh, I doubt that. For example, I want to kill you all.” The leader of the Vigil draws her blade and addresses you. “Now, mutts, come kneel to your betters, and I’ll make your deaths swift.”'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Chasing Secrets (43) (linked).' }
      ],
      unlocks: [
        { type: 'scenario', number: 43, label: 'Chasing Secrets (linked)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '110.5': {
      code: '110.5',
      title: 'R-68 Resolution',
      sourcePage: 'Section Book p. 110',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-68',
      narrative: [
        '“Is that Grump? Grump, what are you doing way out here?” A shepherd rushes up to you, concerned to see his kivak so far off the beaten path. You explain how you came across the creature and the shepherd gives you his thanks.',
        '“We wander out around these parts, far and wide. You can take one of them along with you if we meet again. I’ll knock down the usual fee. Not Grump, obviously, he’ll need some time to heal up. But they’re good for carrying your belongings, and not bad in a scrap, either, as you could see.”',
        'Grump gives you a small bump with its horn, then rejoins the rest of the kivaks pacing quietly behind the shepherd.'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add event R-69 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'road', number: 69 }
      ],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 111 ─────────────────────────────────────────────────────────────
    '111.1': {
      code: '111.1',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 111',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-28',
      narrative: [
        'Councilman Willem Greymare paces back and forth in the hallway, rushing up to you as you return. “Have you found the evidence? Buzar is nearly reformed.” He casts a sidelong glance through the doorway at the Harrower and Orchid waiting for news in his parlor.',
        'You admit that you have, and point towards Apollon, his valet. Willem frowns, confused. “No, you’re looking for a Harrower! You—”',
        'Apollon steps forward. “They’re telling the truth. I am the Green Carapace. I—I’m sorry, sir.”',
        'Willem furiously stammers. “What? Why! I took you in, I gave you work… this is how you repay me?”',
        '“I’m sorry, sir. I just… I could see what was happening to this city. I needed to do what I could—”',
        '“Get out of my sight.” It’s barely above a whisper, but Willem’s words land harder than any physical blow could have. Apollon draws in a breath to mount a final defense, then thinks better of it, and walks out without another word.',
        'In the closet Apollon was found in, you find a hidden latch that reveals the Green Carapace’s accoutrements. Bug grenades, sticky wall-climbers, and the prized gauntlet that allowed him to close the gap to his enemies. At the foot of the compartment is the missing chest of star iron.',
        'You return the chest, but the gauntlet glimmers at you. Surely no one would miss it…'
      ],
      rules: [],
      rewards: [
        { type: 'reputation', label: 'Gain 2 Merchant’s Guild reputation.' },
        { type: 'gold', label: 'Gain 30 collective gold.' },
        { type: 'item', label: 'Gain 1 collective “Harrow-Hook” (145).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '111.2': {
      code: '111.2',
      title: 'Lair of the Unseeing Eye',
      sourcePage: 'Section Book p. 111',
      scenarioNumber: 51,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The giant eye lurches and falls limp, and its minions wither away, dead. The grip of despair loosens from your hearts as you make a quick escape from the cavern and begin the long journey back to Gloomhaven. When your defeat seemed certain, you found the smallest shred of hope, and that kept you alive—for now. But even though it bore only a fraction of the Gloom’s power, this creature nearly drove you to madness. Hope will be your only ally against the Gloom—and you’ll need more than a shred of it if you want to survive.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'achievement', label: 'Gain one “End of Corruption” global achievement. If this is your third “End of Corruption” global achievement, read 79.2.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If this is your third “End of Corruption” global achievement', targetSection: '79.2' }
      ]
    },
    '111.3': {
      code: '111.3',
      title: 'Chained Isle',
      sourcePage: 'Section Book p. 111',
      scenarioNumber: 73,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: When door 2 is opened, read 113.6.',
        'Map reveal: Tile 01-E (doors 1 and 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 2 is opened', targetSection: '113.6' }
      ]
    },
    '111.4': {
      code: '111.4',
      title: 'Back Alley Brawl',
      sourcePage: 'Section Book p. 111',
      scenarioNumber: 96,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You round the corner of the alley and see Bonecruncher’s bodyguard—a Savvas the size of a small mountain—directing more enforcers towards you. By the amount of backup it brought, it looks like it suspected you wouldn’t accept their job willingly.',
        'And if that wasn’t enough, you hear the shouts of guards rallying behind you—they’ve arrived to break up the party. No… these debt collectors have insulted you one too many times. This party’s not over until you say it’s over.'
      ],
      rules: [
        'Special Rules: Spawn one City Archer and one City Guard at a. They are both normal for two characters, the City Archer is elite and the City Guard is normal for three characters, and they are both elite for four characters.',
        'Special Rules: The City Archer and City Guard are enemies to you and all other monsters. If a City Archer or City Guard dies, the scenario is lost.',
        'Map reveal: Tile 06-A (door 1).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '111.5': {
      code: '111.5',
      title: 'Spellweaver Retires',
      sourcePage: 'Section Book p. 111',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'The old adage is that an Orchid may live hundreds of years, but each time their interests change, they are born anew. You will cherish your time with your friend, and hope they will carry you with them.'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add event C-95 to the city deck and event R-62 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 95 },
        { deck: 'road', number: 62 }
      ],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 112 ─────────────────────────────────────────────────────────────
    '112.1': {
      code: '112.1',
      title: 'Syndicate Hideout',
      sourcePage: 'Section Book p. 112',
      scenarioNumber: 82,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-C (door 1; treasure 41).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '112.2': {
      code: '112.2',
      title: 'Bladeswarm Retires',
      sourcePage: 'Section Book p. 112',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'With its purpose fulfilled, you expect the Bladeswarm to return to the earth in the same way it once rose. Instead, it bids you goodbye, ready to explore the changes to the world while it last slept.'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add events R-76 and R-77 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'road', number: 76 },
        { deck: 'road', number: 77 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '112.3': {
      code: '112.3',
      title: 'The Void',
      sourcePage: 'Section Book p. 112',
      scenarioNumber: 54,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You’ve never felt so broken—your muscles threaten mutiny with every step. Your allies’ screams echo behind you as you push together into what you pray is the Gloom’s lair.',
        'To your horror, your prayer is answered. An Aesther floats before you, just above the stone floor, purple flames outlining its twisted body. Glowing tears stream down its face, and its jaw gnashes a mouth full of broken teeth.',
        '“Yes…” Now that you’re closer, you hear a faint scream echo behind the Gloom’s melancholic voice. “Sleep, now” it soothes even as it draws its blades, “and when you wake, we will be one.”',
        'It’s all you want to do. But your will overcomes your bodies once again, and you stagger forward to bear arms against your ultimate foe.',
        'You may not win, weary as you are—but if you are doomed to die here, you’re damn well going to make the Gloom earn its victory.'
      ],
      rules: [
        'Special Rules: Set up and spawn the Gloom (boss) at g. The Gloom gains Regenerate. Whenever the Gloom loses Regenerate, he gains Regenerate. The Gloom considers all Null modifier cards he draws to be Null [printed as two identical Null icons in book] instead. The Gloom may target enemies that have Invisible as if they did not have Invisible.',
        'Section Links: Set the round tracker to 1. At the start of the third round, read 55.4.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'At the start of the third round', targetSection: '55.4' }
      ]
    },
    '112.4': {
      code: '112.4',
      title: 'Ancient Cistern',
      sourcePage: 'Section Book p. 112',
      scenarioNumber: 41,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Only set up numbered tiles (Water Pumps) with a number equal to or less than the character count.',
        'Special Rules: Set the round tracker to 1. At the start of each even round, spawn one normal Black Imp at each even-numbered Water Pump. At the start of each odd round, spawn one normal Black Imp at each odd-numbered Water Pump (there are no spawns in the current round).',
        'Special Rules: Any character adjacent to a Water Pump during their turn may forgo a bottom action (discarding the card instead) to cleanse that Water Pump, removing the tile from the map. Black Imps no longer spawn at any Water Pumps that have been cleansed.',
        'Map reveal: Tiles 03-B and 13-A (door 6; Water Pumps 1, 2, 3, and 4).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '112.5': {
      code: '112.5',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 112',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-08',
      narrative: [
        '“A Quatryl, huh? You’re like me, lemme tell you a see… a secret. You know what my mom told me? She said that I’m lazy. But not like that, she said it like it was a good thing—that I’m always looking for clever ways to avoid doing work. Building robots and making machines do everything for you, like you’re some kinda… some kinda smarty.”',
        'He loses the thread of his own thought, suddenly aggressive. “You think you’re better at making stuff than me? I make all kinds of stuff! I made this scar on my face with nothing but a rock!”',
        'His friend intervenes, grabbing him by the scruff of the collar. “Please ignore my friend here. He’s really brilliant when he’s not drinking, just comes off as a moron when he is.”',
        'The drunken Quatryl suddenly sees you, as though for the first time. “You’re a Quatryl! You should be my best friend!”'
      ],
      rules: [],
      rewards: [
        { type: 'other', label: 'The selected Quatryl character starts the next scenario with Regenerate.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 113 ─────────────────────────────────────────────────────────────
    '113.1': {
      code: '113.1',
      title: 'Vermling Camp',
      sourcePage: 'Section Book p. 113',
      scenarioNumber: 97,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 01-F (doors 2 and 3; Goal tile).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '113.2': {
      code: '113.2',
      title: 'R-26 Resolution',
      sourcePage: 'Section Book p. 113',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-26',
      narrative: [
        'Sure enough, as you step out of the guildhall, a group of reporters is waiting for your statement for the Haven Herald. You expertly dodge their questions, revealing nothing of import regarding the corpse of a simple wanted criminal you carried back from the wilderness for the bounty. The Merchant’s Guild is delighted by your performance.'
      ],
      rules: [],
      rewards: [
        { type: 'reputation', label: 'Gain 1 Merchant’s Guild reputation.' },
        { type: 'gold', label: 'Gain 35 collective gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '113.3': {
      code: '113.3',
      title: 'Burning Mountain',
      sourcePage: 'Section Book p. 113',
      scenarioNumber: 90,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 03-A (doors 1, 3, and 5).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '113.4': {
      code: '113.4',
      title: 'Roots of Chaos',
      sourcePage: 'Section Book p. 113',
      scenarioNumber: 64,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'You strike down the Convergence and are immediately blown backwards by an exploding vortex of elemental energy. You pick yourself off the ground to face the remaining demons, only to see them turn… and run? Their movements are frantic, panicked. You’ve slain many demons, but you’ve never seen them act like this. They almost seem… afraid.',
        'In a moment of hubris you think they fear you – until a blue-white beam of frost shoots out of the vortex left behind by the chaos demon. It strikes one of the fleeing demons, instantly freezing it. The demon-turned-ice-statue topples over, shattering to pieces on the floor. Before you can react, a jet of flame narrowly misses you. Maybe the demons have the right idea.',
        'You turn and run, scrambling up a mountain of fallen debris and barely making it out of the cavern before the elemental chaos causes the entire cave to collapse. Safely outside, you sit quietly on a rock, focusing your mind and listening inward. You sense… nothing. Silence. Stillness. For the first time in as long as you can remember, you are at peace.'
      ],
      rules: [],
      rewards: [
        { type: 'retirement', label: 'The character with the “Aberrant Slayer” personal quest retires during the next city phase.' },
        { type: 'other', label: 'Add personal quest 22 to the personal quest deck.' },
        { type: 'unlock', label: 'Open envelope Elementalist (Triangles).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '113.5': {
      code: '113.5',
      title: 'Doom Trench',
      sourcePage: 'Section Book p. 113',
      scenarioNumber: 46,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Special Rules: Each a is an escape hex.',
        'Map reveal: Tile 12-C (door 2; escape hexes a [x6]).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '113.6': {
      code: '113.6',
      title: 'Chained Isle',
      sourcePage: 'Section Book p. 113',
      scenarioNumber: 73,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: When door 3 is opened, read 116.2.',
        'Map reveal: Tile 02-D (doors 2 and 3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 3 is opened', targetSection: '116.2' }
      ]
    },

    // ── Page 114 ─────────────────────────────────────────────────────────────
    '114.1': {
      code: '114.1',
      title: 'Puzzle Book Ending',
      sourcePage: 'Section Book p. 114',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        '“Well, I thought it was plausible that you might find more information on the Gloom, but I certainly didn’t expect you to find the very thing itself and destroy it!” Dominic smiles as you enter his library. “Always with the extreme solutions, am I right?',
        '“Anyway, I was able to study some of the writings on the walls of the chamber you found beneath the Void, and was able to get far more information about the Gloom.”',
        'Dominic sets his book on the desk in front of you. “If you’ll permit me, I have one final entry in my history of Gloomhaven for you to read.”',
        'The study of interplanar travel was really the brainchild of a single man: Bastian the Seeker. During his studies of what was beyond this world, an unimaginably powerful being called out to Bastian from across the infinite planes, invading and corrupting his dreams. The being promised him knowledge and power beyond what any single plane could hold. Bastian began his work to open a rift between his own plane and that of the corruptive being. He was so consumed by his desire for power, that, when the rift was finally opened and the Upheaval began, the unnameable evil was able to merge fully with Bastian’s form, birthing what came to be known as the Gloom.',
        'It is conjectured that this corruption has no form of its own, but simply travels from plane to plane, inhabiting a vessel and using it to sow death and destruction for its own amusement. By all accounts, this being is immortal and eternal. If its vessel is destroyed, it will simply find a new one, on this plane or the next.',
        '“Not a particularly happy ending.” Dominic shrugs. “But you seem to have stopped this corruption for now. The Gloom is certainly no more, and that is to be celebrated.”',
        'Dominic looks at you with one last twinkle in his eye. “Remember the rule, though. Answers just beget more questions.” He holds up a scrap of paper. “I found some writing in the Void that I simply cannot decipher. It’s vaguely familiar to a runic language I once encountered up north, but the exact structure is unfamiliar.”',
        'He hands the paper to you. “Maybe you can figure it out one day. I’m officially retiring from this whole puzzling business.”',
        '[Runic cipher — 2 lines of ancient script printed in the Section Book.]'
      ],
      rules: [],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '114.2': {
      code: '114.2',
      title: 'Random Scenario: Well of the Unfortunate',
      sourcePage: 'Section Book p. 114',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You unfurl the faded parchment scroll you found, spreading it across the table. It seems to document an old Inox legend. The Inox believe there is a shared life force that sprouts from the earth and permeates all things. They call the source of this life force the “Great Life.”',
        'The legend continues: aeons ago, an eddy in the Great Life caused an unusual concentration of life force in the plains south of the Copperneck Mountains. The Inox considered it a holy site and dug a well there to allow direct access to the Great Life. It’s said if you drop something of value into the well, it will grant any wish.',
        'Intrigued, you make a note to go in search of this well someday.'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Well of the Unfortunate (72).' }
      ],
      unlocks: [
        { type: 'scenario', number: 72, label: 'Well of the Unfortunate' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '114.3': {
      code: '114.3',
      title: 'Vermling Camp',
      sourcePage: 'Section Book p. 114',
      scenarioNumber: 97,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'As the last Vermling goes quiet, you sit down to rest and clean your wounds. The Inox you rescued climbs out of her cage and limps to a nearby pile of bones. She kneels, wincing as her bloodied legs sink into the gravel.',
        'You watch as she slowly raises her hands to grasp her horns, beginning a traditional Inox mourning ritual. She bows her head to the ground, pressing her center horn into the dirt. The silence is broken by a deep rumble emanating from the Inox’s throat. As the sound reverberates through her body, her head, and into the ground, a cloud of dust and dirt rises into the air.',
        'After a few moments, she falls silent, completing the ceremony. She rises to her feet and glances at you. You lower your head respectfully, and she nods in silent thanks. You both go your separate ways, sorrowful for those who couldn’t be saved, but glad these Vermlings won’t be ambushing anyone else.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'xp', label: 'Each character gains 5 XP.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '114.4': {
      code: '114.4',
      title: 'Sunken Vessel',
      sourcePage: 'Section Book p. 114',
      scenarioNumber: 68,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: When door 3 is opened, read 86.4.',
        'Map reveal: Tile 10-B (doors 2 and 3).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 3 is opened', targetSection: '86.4' }
      ]
    },

    // ── Page 115 ─────────────────────────────────────────────────────────────
    '115.1': {
      code: '115.1',
      title: 'Vault of Secrets',
      sourcePage: 'Section Book p. 115',
      scenarioNumber: 78,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 16-B (doors 1, 2, and 3; tokens a [x2]).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '115.2': {
      code: '115.2',
      title: 'Fall of Man',
      sourcePage: 'Section Book p. 115',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'What others dismissed as the mundane, your spyglass revealed to be clues. Clues that led you to the Lingering Swamp, one of the oldest regions this side of White Oak. If there was going to be evidence of what came before, of course it would be here.',
        'In your travels through the swamp, you’ve found a few strange artifacts: stones with mysterious runes chiseled into them, a rusted metal helm that fits the head of no creature you’ve ever encountered, and an impossibly large bone with equally impossibly large bite marks. But nothing that provides any answers. Truthfully, all you’ve found are more questions.',
        'Exhausted from the day’s fight, and frustrated at the ever deepening mystery of what came before, you spot a weathered, comfortable-enough looking boulder and decide to take a rest before heading back to Gloomhaven.',
        'And then it’s gone.',
        'And then it’s back.',
        'Gone again.',
        'As you approach to get a better look, it fades back into existence. Looking beyond it, you see another stone fading in and out. And in the distance, you can just make out a third. All three are aligned, as if they were hurled here from the direction of the Misty Sea.',
        'Maybe if you follow these fading stones, you’ll find more. Maybe they’ll lead you to the answers you seek.'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Fading Lighthouse (63).' }
      ],
      unlocks: [
        { type: 'scenario', number: 63, label: 'Fading Lighthouse' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '115.3': {
      code: '115.3',
      title: 'Crypt Basement',
      sourcePage: 'Section Book p. 115',
      scenarioNumber: 57,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 15-A (doors 1, 2, and 3; treasure 66).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '115.4': {
      code: '115.4',
      title: 'Wildfury Retires',
      sourcePage: 'Section Book p. 115',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'With the Wildfury now gone, you will miss the unusual pair that fought by your side. However, you are looking forward to being able to get a table at Gloomhaven’s restaurants again.'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add event C-100 to the city deck and event R-75 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 100 },
        { deck: 'road', number: 75 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '115.5': {
      code: '115.5',
      title: 'Shadows Within',
      sourcePage: 'Section Book p. 115',
      scenarioNumber: 91,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The next morning, the Haven Herald has an in-depth writeup from a reporter on the scene. The headline is “GREEN CARAPACE RETURNS” and it features multiple eyewitness accounts of the masked vigilante smashing a cult operation, then bursting into a swarm of bugs and flying into the night. Judging by the hyperbolic retelling, you gave a very convincing performance!'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'A HERO’S REWARD! Gain 2 Prosperity.' },
        { type: 'other', label: 'Each character starts the next scenario with Ward.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 116 ─────────────────────────────────────────────────────────────
    '116.1': {
      code: '116.1',
      title: 'Alchemy Lab',
      sourcePage: 'Section Book p. 116',
      scenarioNumber: 62,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tiles 01-B and 02-C (doors 2 and 5; Goal tile).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '116.2': {
      code: '116.2',
      title: 'Chained Isle',
      sourcePage: 'Section Book p. 116',
      scenarioNumber: 73,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Section Links: When door 4 is opened, read 128.3.',
        'Map reveal: Tile 01-D (doors 3 and 4).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 4 is opened', targetSection: '128.3' }
      ]
    },
    '116.3': {
      code: '116.3',
      title: 'Syndicate Hideout',
      sourcePage: 'Section Book p. 116',
      scenarioNumber: 82,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-E (door 4; treasure 79).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '116.4': {
      code: '116.4',
      title: 'C-40 Resolution',
      sourcePage: 'Section Book p. 116',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-40',
      narrative: [
        'OTHERWISE: The central arbiter looks down on you coldly. “I know you mercenaries. I know your exploits, I know that even community service is insufficient to correct the negative reputation you have earned in our just city. You have so much potential to make a positive impact in our world, and yet you stoop to a life of crime.”',
        'The crowd is silent, watching with awe. It is rare to see such passion from the arbiters in all but the most egregious of cases.',
        '“If you cannot rehabilitate yourself, our just city will assume your rehabilitation. I hereby sentence you to two months in the Ghost Fortress.” The crowd gasps.',
        'Your sentence passes in the turn of a page, and soon the meticulous cogs of justice deem you ready for release and reintegration into society. Some of your skills have atrophied with time, but you have learned new ones to survive.'
      ],
      rules: [
        'If you have completed Community Service (89): read 117.4.'
      ],
      rewards: [
        { type: 'other', label: 'Each character loses half of their gold (rounded up) and must swap one card from their card pool for a different card of the same level not in their card pool (if able).' },
        { type: 'reputation', label: 'Lose 1 Merchant’s Guild, Military, and Demonic reputation.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If you have completed Community Service (89)', targetSection: '117.4' }
      ]
    },
    '116.5': {
      code: '116.5',
      title: 'Metamorphic Fault',
      sourcePage: 'Section Book p. 116',
      scenarioNumber: 98,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You examine the keys you’ve collected. Each has a unique, ornate crest on the bow, with an elaborate imprint. The symbols are identical to the ones on the locks. You insert the key representing fire into the matching lock, and it turns with a satisfying clank.',
        '“Brains and brawn, I see,” the Savvas crows. “I look forward to crushing your organic bones to dust. And, with your last breath, you’ll tell me where to find my sibling. Your deaths will lead to the rest of my life.”',
        'You insert the rest of the keys, turn them, and push the gate open.'
      ],
      rules: [
        'Special Rules: The Elite Savvas Lavaflow is the Disjointed Twin. It has HxC hit points.',
        'Map reveal: Tile 05-A (door 7).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '116.6': {
      code: '116.6',
      title: 'Shadows Within',
      sourcePage: 'Section Book p. 116',
      scenarioNumber: 91,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'The next morning the Haven Herald has an in-depth writeup from a reporter on the scene. The headline is “CLUMSY CARAPACE BURNS BUILDING” and it features multiple eyewitness accounts of the masked vigilante stumbling through a cult takedown. It seems the smoke obscured enough to prevent revealing it was you, but there’s some concerning chatter about just how many forms the Green Carapace appeared to take. Hopefully it’s enough to keep criminals on the back foot until Apollon can fully recover.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'A HERO’S REWARD? Gain 1 Prosperity.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },

    // ── Page 117 ─────────────────────────────────────────────────────────────
    '117.1': {
      code: '117.1',
      title: 'Burning Mountain',
      sourcePage: 'Section Book p. 117',
      scenarioNumber: 90,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 03-B (doors 2, 4, and 6).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '117.2': {
      code: '117.2',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 117',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-28',
      narrative: [
        'You push past Apollon, Councilman Greymare’s valet, and barge into the parlor where Buzar is in the last stages of reforming themself. Caddmia, the diplomat’s Orchid assistant, jumps out of her chair.',
        '“What is the meaning of this intrusion? The esteemed diplomat Buzar could have been in a state of undress!”',
        'The Harrower swirls to full height, draped in an ornate cloak. A tendril composed of sturdy ants draws a porcelain mask from the couch, trailing it up their body and into place where their face would be.',
        '“I trust you have located my star iron.” They speak with the accent befitting a noble of the Eastern Continent, and you can’t help but smile knowing that you’re going to put these smug visitors in their place. With a flourish you accuse the diplomat’s own assistant of posing as the Green Carapace!',
        'Caddmia’s eyes widen. “WHAT?! I arrived in Gloomhaven for the first time a week ago. Esteemed delegate Buzar can confirm that I’ve been by its side every minute of the day. There’s no way I could have been a vigilante in your city for the past year!”',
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
    '117.3': {
      code: '117.3',
      title: 'Temple of the Eclipse',
      sourcePage: 'Section Book p. 117',
      scenarioNumber: 67,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With all your strength, you drive your weapon deep into the Savvas’s chest, shattering its cores. It cries out in anguish, and the room starts spinning as the unnatural mixture of light and darkness is pulled towards the wound. The energy swirls and churns inside the Savvas, and the intensity builds until it bursts out into the room and dissipates. That which held the twisted Savvas’s form fades, leaving nothing but ash and charred stone.',
        'The twilight around you returns to normal as you gather your loot and leave the temple. You return to Gloomhaven to claim your reward.'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'Each character gains 10 XP.' },
        { type: 'gold', label: 'Gain 15 collective gold.' },
        { type: 'item', label: 'Gain “Helix Ring” (136).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '117.4': {
      code: '117.4',
      title: 'C-40 Resolution',
      sourcePage: 'Section Book p. 117',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'C-40',
      narrative: [
        'The central arbiter looks down on you coldly. “I know you mercenaries. I know your exploits, I know that even community service is insufficient to correct the negative reputation you have earned in our just city. You have so much potential to make a positive impact in our world, and yet you stoop to a life of crime.”',
        'The crowd is silent, watching with genuine awe. It is rare to see such passion from the arbiters in all but the most egregious of cases.',
        '“Bailiff, have they completed their community service?” The bailiff flips through a calendar at his desk, finally finding the log. “Yes, Arbiter. They have served the city.”',
        '“I see. In that case, it is clear you require additional encouragement to give up your life of crime. I will mete out justice in the only way mercenaries like you understand: your pocketbooks.”'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'Each character loses half of their gold (rounded up).' },
        { type: 'reputation', label: 'Lose 1 reputation with any one faction of your choice.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '117.5': {
      code: '117.5',
      title: 'Clockwork Factory',
      sourcePage: 'Section Book p. 117',
      scenarioNumber: 71,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-F (door 4; token e).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '117.6': {
      code: '117.6',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 117',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'R-10',
      narrative: [
        'The voice rings out in your head. “The sequence requires six presses, and the first is pressing the center button!”',
        'What do you touch next?'
      ],
      rules: [
        'Section Links: Blue diamond crystal, read 97.3. Red circular crystal, read 82.5. Orange hex crystal, read 122.1. Green diamond crystal, read 135.5. Center button, read 135.3.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Blue diamond crystal', targetSection: '97.3' },
        { label: 'Red circular crystal', targetSection: '82.5' },
        { label: 'Orange hex crystal', targetSection: '122.1' },
        { label: 'Green diamond crystal', targetSection: '135.5' },
        { label: 'Center button', targetSection: '135.3' }
      ]
    },

    // ── Page 118 ─────────────────────────────────────────────────────────────
    '118.1': {
      code: '118.1',
      title: 'Temple of the Elements',
      sourcePage: 'Section Book p. 118',
      scenarioNumber: 44,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [],
      rules: [
        'Map reveal: Tile 02-C (door 2; token a).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '118.2': {
      code: '118.2',
      title: 'Crossroads Station',
      sourcePage: 'Section Book p. 118',
      scenarioNumber: 85,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'You were successful in covertly disposing of the guards. Bursting through the wooden door, you startle the creatures inside. A Harrower in the center of the room spins in surprise, dropping an ornate dagger covered in red, glowing glyphs. Behind the bipedal swarm of insects, you see your former comrade-in-arms tied to a chair in the center of the room. You went through a lot together, but you’ve never seen them in such rough shape. Good thing they retired from fighting life, because they certainly won’t be in any condition to lift a sword for a while.',
        'Lifting their head, your friend sees you and cackles. They glance over their shoulder at a black imp and snicker “Oh, you’re all in trouble now.”',
        'As you raise your weapon and prepare for a fight, your friend gestures to the dagger the Harrower dropped and mouths at you, “Grab that.”'
      ],
      rules: [
        'Special Rules: At the start of the next round, open the other door 1.',
        'Special Rules: Place the goal treasure tile on the character mat of the character who loots it.',
        'Section Links: When door 2 is opened, read 72.5.',
        'Map reveal: Tile 07-D (doors 1 [x2] and 2; Goal tile).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'When door 2 is opened', targetSection: '72.5' }
      ]
    },
    '118.3': {
      code: '118.3',
      title: 'Mindthief Retires',
      sourcePage: 'Section Book p. 118',
      scenarioNumber: null,
      category: 'retirement',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        'Vermlings live shorter lives than all other common ancestries, and it’s no surprise to have them pursue other interests before their time is up. You hope their life remains fulfilling.'
      ],
      rules: [],
      rewards: [
        { type: 'event', label: 'Add events C-86 and C-87 to the city deck and event R-61 to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 86 },
        { deck: 'city', number: 87 },
        { deck: 'road', number: 61 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '118.4': {
      code: '118.4',
      title: 'The Gloom',
      sourcePage: 'Section Book p. 118',
      scenarioNumber: 56,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: null,
      narrative: [
        '“Hey, mercenaries,” Spymaster Argeise steps into the Gloom’s sanctum. A moment of horror seizes her as she lays eyes on the Gloom, but she quickly regains her composure.',
        '“You’re still alive, good,” Argeise says. “I came to keep you that way—and I brought presents.” The Quatryl tosses her cloak aside and reveals a bandolier of brass grenades. She grabs one and pulls the pin, and the grenade begins glowing with a crackling blue smoke. “Best to stand clear.”',
        'The Gloom’s tears drip to the ground. “Devices and inventions…” It spreads a broken grin. “None of it will matter once you accept my embrace.',
        '“You’ll join my blessed servants as they march up to your city, and you’ll need only your bare hands to rip the throats from every last mortal in Gloomhaven.”',
        'The smoke grenade crackles brighter in Argeise’s hand. Her voice shakes, but her eyes gleam with defiance. “We’ll see.”',
        '“Yes…” the Gloom smiles sadly, “…We will.” With that, the Aesther’s blades ignite with silver flame as it flies at you with a tortured shriek.'
      ],
      rules: [
        'Special Rules: Spawn two elite Vermling Scouts at b. Place a numbered token at a, this is Argeise. She has 4+3xL hit points and acts at initiative 01 each round, performing: Move 3; Attack 2 (Range 3, 3-hex triangle AoE).',
        'Special Rules: She will never choose the Gloom as her primary focus.',
        'Special Rules: Argeise and the Vermling Scouts are allies to you and your allies and enemies to all other monsters.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '118.5': {
      code: '118.5',
      title: 'Dangerous Grove',
      sourcePage: 'Section Book p. 118',
      scenarioNumber: 61,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: null,
      narrative: [
        'With steely determination, you fight your way through the wild animals that attacked with an unusual rage. You’ve battled bears and hounds before, but they seemed particularly deranged this time.',
        'Once the threats have been neutralized, you find the passionivy plant you seek at the back of the grove. There are tracks all around the ivy, and much of the fruit has already been eaten. Maybe the fruit is what drove these animals to be so violent?',
        'You find a few uneaten plants, delicately harvest the fruit, and rush back to Gloomhaven, anxious to deliver the last ingredient necessary to stabilize the potion and create a cure.'
      ],
      rules: [],
      rewards: [
        { type: 'scenario', label: 'New Scenario: Alchemy Lab (62).' }
      ],
      unlocks: [
        { type: 'scenario', number: 62, label: 'Alchemy Lab' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    }
  });
})();
