/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 03: Pages 19–28, §§ 19.1–28.6)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 19–28.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '19.1': {
      code: '19.1',
      title: 'Gloomhaven Square B',
      sourcePage: 'Section Book p. 19',
      scenarioNumber: 24,
      category: 'scenario',
      unlockedBy: 'Scenario 24 (When door ① is opened)',
      rules: [
        'Door ② is locked and will unlock when all revealed enemies are dead.',
        'Map tiles 08-D and 13-A revealed beyond door ① leading to door ② with spawn location a (see Section Book p. 19 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '9.2' }
      ]
    },

    '19.2': {
      code: '19.2',
      title: 'R-56 Resolution',
      sourcePage: 'Section Book p. 19',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'Road Event 56',
      narrative: [
        'You drop off the high-tech negativity pump on your return to Gloomhaven, and the Quatryl looks mortified at its condition.',
        '“This is in shambles! How well did it perform?”',
        'You give the Quatryl an earful.',
        'The Quatryl continues running down a checklist, barely acknowledging your concerns. “And... would you agree the primary issue with the current version is the color?”',
        'No, you would not, and you take the opportunity to leave. Your old friend the Bruiser is nowhere to be found, so you hope they’ve found better employment elsewhere.'
      ],
      rewards: [
        { type: 'XP', label: 'Each character who performed the testing gains 15 XP.' }
      ]
    },

    '19.3': {
      code: '19.3',
      title: 'Barrow Lair',
      sourcePage: 'Section Book p. 19',
      scenarioNumber: 8,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 8',
      narrative: [
        'The bandit’s eyes clear as he drops to one knee, blood flowing freely from under his arm. He grabs a torch and tries to heave it into a nearby crate of scrolls, but he can’t manage the feat. You kick the torch away and he collapses onto his back, growing pale among the pooling blood.',
        '“Heh, figures,” he wheezes. “I knew she’d send her thugs... I just thought you’d die easier.”',
        'Something doesn’t add up. Bandits like this don’t often pull heists inside Gloomhaven—it’s much safer to attack merchants’ caravans on the road, well away from the blades of the city guard. And they’re usually after gems and gold, not scrolls. If this bandit took that kind of risk, someone hired him...and you want to know who. You encourage him to talk with a gentle boot to the chest.',
        'The dying man coughs in pain. “A Valrath merchant in the city paid me to take the scrolls from a Vigil safehouse. Once I got my hands on ’em, well, you know how it is,” he looks around at his fallen minions. “I couldn’t resist a taste.” He hacks out a laugh and his one good eye threatens to close, but he forces himself back awake.',
        '“Listen...the documents should have stayed locked away in that vault.” The thief’s head trembles as he wills himself to meet your eye. “You can’t bring them back to her. What I’ve done here, these undead... It’s nothing compared to her power.”',
        'His strength gives out and his head drops back. “I don’t know...her plan,” he gasps, “But if she has ’em...she’ll...use ’em.” He dies with the warning on his lips.',
        'The job was to bring back the scrolls, and a dying thief’s words don’t pay for your dinner. Besides, you have a professional reputation to uphold. You meet Jekserah back at the Coin District apartment and hand the scrolls to her huge Inox bodyguards.',
        '“Ah, nicely done! And I’m overjoyed to hear that the thief got his due. Pay them.” Jekserah’s black eyes glimmer as her guard hands you a blood-red pouch of coin.',
        '“A pleasure as always, mercenaries,” she says as music floats in from a distant room. “It would be a pleasure to do business with you again. Some Inox won’t leave our caravans alone, (12) and I need help procuring a particularly large diamond. (16) We’ll talk soon.”',
        'She raises her hand and her enormous armored guards take a step forward. They don’t frighten you at all, of course, but you suddenly remember another place you need to be and decide to leave on your own.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 15 gold.' },
        { type: 'Reputation', label: 'Gain 2 The Merchant’s Guild reputation.' }
      ],
      unlocks: [
        { type: 'scenario', number: 12, label: 'Inox Encampment (12)' },
        { type: 'scenario', number: 16, label: 'Diamond Mine (16)' }
      ]
    },

    '20.1': {
      code: '20.1',
      title: 'Merchant Reputation 20',
      sourcePage: 'Section Book p. 20',
      scenarioNumber: null,
      category: 'reputation',
      unlockedBy: 'The Merchant’s Guild Reputation 20',
      narrative: [
        'As word of your latest deeds spread through Merchant’s Guild, you’re summoned for a meeting with Jekserah. “Of everyone on my payroll, you are consistently my best return on investment. Your efficiency and dependability is greatly appreciated. That’s why I’ve called you for a very sensitive mission.”',
        '“One of my spies intercepted a message from a remnant brigade of the military. They’ve found the location of an ancient weapon powerful enough to destroy an entire army in an instant. We wouldn’t want something like that falling into the wrong hands—unless they’ve paid my weight in gold first, that is.” She laughs.',
        'Jekserah gestures to a guard by the door who ushers in a human. “I’d like to introduce you to Chereth, the spy responsible for bringing me this intelligence. I’m sending him to escort you. Secure the weapon and bring it to me.”'
      ],
      unlocks: [
        { type: 'scenario', number: 80, label: 'Lost Temple (80)' }
      ]
    },

    '20.2': {
      code: '20.2',
      title: 'Infernal Throne',
      sourcePage: 'Section Book p. 20',
      scenarioNumber: 27,
      category: 'scenario',
      unlockedBy: 'Scenario 27 (When door ② is opened)',
      rules: [
        'Set the round tracker to 1. At the start of each odd round (beginning with round 3), relocate the altar to the other hex in the room containing a letter token, destroying any overlay tiles in that hex and relocate any figure in that hex to the closest empty hex, then spawn one demon adjacent to the altar. If the altar is at c, spawn one Earth Demon. If the altar is at d, spawn one Flame Demon. These spawns are normal for two characters, elite each second spawn (continued from the previous room) for three characters, and all elite for four characters.',
        'Door ③ is locked.'
      ],
      choices: [
        { label: 'When the Prime Demon is reduced to at most one third of his maximum hit point value (rounded up)', targetSection: '61.4' }
      ]
    },

    '20.3': {
      code: '20.3',
      title: 'The Ghost Fortress',
      sourcePage: 'Section Book p. 20',
      scenarioNumber: 21,
      category: 'scenario',
      unlockedBy: 'Scenario 21 (When door ① is opened)',
      rules: [
        'Map tile 13-A revealed beyond door ① leading to door ② with three Goal hexes (see Section Book p. 20 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '64.2' }
      ]
    },

    '20.4': {
      code: '20.4',
      title: 'Ruinous Crypt',
      sourcePage: 'Section Book p. 20',
      scenarioNumber: 2,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 2',
      narrative: [
        'The cultists are dead, and their demonic minions have dispersed into elemental dust.',
        'You’ve never seen anything like the shuddering black void floating above the altar. Out of pure curiosity, you grab a rock and toss it into the darkness. As it disappears, carved runes glow from the floor around the altar, ancient symbols of the six elements. You are stooping to investigate when a cough hacks from the other side of the altar. “You...have done...nothing.”',
        'An Orchid cultist slumps against the wall, fighting to stay awake as viscous blood soaks through her robe.',
        '“It comes,” she whispers, shaking, “Kill us, but...still it comes. The Gloom is ever patient, and ever...vengeful. It...will...It will c-consume this world.” She gasps as her lungs fill. “My soul...goes to my...master. And yours...will follow.” Her prophecy pronounced, she coughs, shudders, and falls still.',
        'A curse with a final breath—If you were superstitious, that might worry you.',
        'You’re ready to be rid of this place. Before you leave, you inspect the rift once more, as well as the elemental runes that still glow around it. If you want to find out more about whatever these cultists of the “Gloom” were trying to do here, you’ll need to find an expert in elemental magic.',
        'Luckily, rumors are cheap in Gloomhaven. You spend a few coins on informants until a drunken arms merchant hiccups out a lead: some sort of “magic ghost” who knows all about “that elemmenal stuff.” It sounds like you have a ghost to find.'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 10 XP.' },
        { type: 'Reputation', label: 'Gain 1 The Sect and 1 The Military reputation.' }
      ],
      unlocks: [
        { type: 'scenario', number: 3, label: 'Frozen Hollow (3)' }
      ]
    },

    '21.1': {
      code: '21.1',
      title: 'Trophy Hunt',
      sourcePage: 'Section Book p. 21',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Trophy Hunt',
      narrative: [
        'You drag the severed head of your final kill triumphantly into the Sleeping Lion, recklessly tossing it across the table to the barkeep.',
        'A grin cracks across his face. “That’s the last one, isn’t it? A full set.”',
        'With a nod, you slump down into your well-worn seat, soaking up the look of amazement on the rest of the faces in the bar. You look to the only remaining spot on the wall, high above the mead barrels. The barkeep holds up the severed head, sizing it against your other trophies already lining the walls. This new addition will be the perfect centerpiece, closing out this chapter of your life with style.',
        '“A round of drinks on the house, for our friend who bested every beast their weapon ever touched!”'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Wildfury.' },
        { type: 'Retirement', label: 'The character with the “Trophy Hunt” personal quest retires during the next city phase.' }
      ]
    },

    '21.2': {
      code: '21.2',
      title: 'Mountain Pass',
      sourcePage: 'Section Book p. 21',
      scenarioNumber: 10,
      category: 'scenario',
      unlockedBy: 'Scenario 10 (When door ① is opened)',
      narrative: [
        'With the pass blocked by the avalanche, you enter the cave to face your aggressors. Unfortunately, it’s not so much a “cave” as it is yet another narrow passage open to the air above. War cries echo from above you as teams of Inox prepare to drop more stones on your heads—you’ve been led into a trap.'
      ],
      rules: [
        'At the end of the 12th round and each round after that, each character occupying tile 12-C suffers hazardous terrain damage.'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '44.1' }
      ]
    },

    '21.3': {
      code: '21.3',
      title: 'Gloomhaven Warehouse',
      sourcePage: 'Section Book p. 21',
      scenarioNumber: 20,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 20',
      narrative: [
        '“Ah, hello, mercenaries!” Jekserah waves merrily from her usual table in the Sleeping Lion Inn. She has a pitcher on the table and a mug for each of you. You politely refuse, claiming you already drank your fill—given the merchant’s reputation for vengeance, you’re absolutely not going to drink anything she gives you.',
        'You sit, trying to appear friendly. Jekserah pours herself a glass of wine—from a different pitcher, you notice—and sighs. “I don’t usually discuss business outside of the Guild,” she says, “but I feel I can trust you after all we’ve been through.”',
        'The Valrath gazes sadly into her glass. “A bit of a setback tonight, I’m afraid. Some brigands attacked in the middle of a very important transaction—I lost a vital shipment of goods, and my friends...” she gestures with remorse to the empty spots where her tattooed guards used to stand.',
        'Another sip of wine, a steady gaze at each of you. “So inconvenient that you were out drinking tonight,” she laments. “I could have used additional protection. It was no doubt those Sect maniacs at play—who else has reason to sabotage an innocent merchant?—but I’m certain your strength would have matched theirs perfectly.” Her tail whips behind her.',
        '“Ah well, things are what they are!” A resigned chuckle. “It’s an embarrassment, but the Guild insures me against this kind of thing.” She puts down her wine and leans forward with a conspiratorial whisper. “But, because we’re friends, I’ll tell you first, before I put this bounty out to every other mercenary in Gloomhaven: whoever finds these criminals—and everyone will be hunting them—will be absolutely showered in gold.”',
        'She winks, then stands and throws her blood-red hood over her horns. “Now, if you’ll excuse me, I have some staff to replace.”',
        'The Prime Demon had intended this assassination to weaken the Merchant’s Guild...but you wonder whether you only managed to whip them into a rage.'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 25 XP.' },
        { type: 'Reputation', label: 'Gain 2 The Sect reputation.' },
        { type: 'Reputation', label: 'Lose 1 The Merchant’s Guild reputation.' }
      ]
    },

    '22.1': {
      code: '22.1',
      title: 'C-27 Resolution',
      sourcePage: 'Section Book p. 22',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 27',
      narrative: [
        '“So, you thought you’d just get away with it forever, did you?” A town guard places an unfriendly hand on your shoulder. “We’ve finally caught you thieves!”',
        'Oh no—you try to explain you were just helping a stranger sell some personal belongings, but they’re having none of it. It doesn’t help that the mysterious stranger is nowhere to be found.',
        '“You’ve been pilfering out of shops across Gloomhaven, but that ends today.” After a few hours being booked into the system, you’re released with a court date. Hopefully you can convince the arbiters of your innocence.'
      ],
      rewards: [
        { type: 'Reputation', label: 'Lose 1 The Military reputation and 1 The Merchant’s Guild reputation.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 40 }
      ]
    },

    '22.2': {
      code: '22.2',
      title: 'Temple of the Seer',
      sourcePage: 'Section Book p. 22',
      scenarioNumber: 28,
      category: 'scenario',
      unlockedBy: 'Scenario 28 (When door ① is opened)',
      narrative: [
        'You open the door to the inner chamber, and more enemies materialize before your eyes: Flying lizards, wailing spirits, and great, terrifying bears that don’t seem at all happy to have been suddenly transported here.'
      ],
      rules: [
        'Map tile 16-B revealed beyond door ① with treasure tile 65 (see Section Book p. 22 map layout).'
      ]
    },

    '22.3': {
      code: '22.3',
      title: 'Barrow Lair',
      sourcePage: 'Section Book p. 22',
      scenarioNumber: 8,
      category: 'scenario',
      unlockedBy: 'Scenario 8 (When door ① is opened)',
      narrative: [
        'You open the door to a large crypt littered with coffins. At the back stands the bandit leader you were sent to find. Now that you’re closer, you see something in his face you didn’t notice before: a dark, otherworldly force burns behind his eyes.',
        '“Puppets!” His voice reverberates unnaturally. “Merchant puppets dancing for coin! Well, I have puppets too.” You hear chilling moans from behind the chamber’s many doors—it doesn’t seem like he’s bluffing.'
      ],
      rules: [
        'Set the round tracker to 1. At the end of his turn on the third round, the Bandit Commander performs Move 20, Jump to end on door ②, opening it.',
        'At the end of his turn on the sixth round, the Bandit Commander performs Move 20, Jump to end on door ③, opening it.',
        'At the end of his turn on the ninth round, the Bandit Commander performs Move 20, Jump to end on door ④, opening it.',
        'At the end of his turn on the twelfth round, the Bandit Commander performs Move 20, Jump to end on door ⑤, opening it.'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '15.2' },
        { label: 'When door ③ is opened', targetSection: '62.1' },
        { label: 'When door ④ is opened', targetSection: '8.1' },
        { label: 'When door ⑤ is opened', targetSection: '49.3' }
      ]
    },

    '23.1': {
      code: '23.1',
      title: 'Frozen Hollow',
      sourcePage: 'Section Book p. 23',
      scenarioNumber: 3,
      category: 'scenario',
      unlockedBy: 'Scenario 3 (When door ① is opened)',
      rules: [
        'Map tile 12-C revealed beyond door ① leading to door ② (see Section Book p. 23 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '25.1' }
      ]
    },

    '23.2': {
      code: '23.2',
      title: 'Infernal Throne',
      sourcePage: 'Section Book p. 23',
      scenarioNumber: 27,
      category: 'scenario',
      unlockedBy: 'Scenario 27',
      narrative: [
        'The Prime Demon roars and swipes away your blades. “I thought to make quick work of you,” he says, “but you’ve yet to feel my true wrath.” He steps back into another swirling portal and his voice bellows through your heads once more. “Follow me, and I will grant you death.”'
      ],
      rules: [
        'Remove all conditions from the Prime Demon and set his current hit point value to two thirds his maximum (rounded up). Remove the Prime Demon and the altar from the map. Demons no longer spawn. Door ② is now unlocked.'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '20.2' }
      ]
    },

    '23.3': {
      code: '23.3',
      title: 'Battle Legend',
      sourcePage: 'Section Book p. 23',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Personal Quest: Battle Legend',
      narrative: [
        'At the start, it was just boisterousness. You bought a few more rounds than were strictly necessary to keep people listening just a bit longer to your stories in the tavern. Eventually, though, something changed, and the audience was hanging on your every word. You won’t forget the first time someone bought you a drink just to hear the conclusion to your tale. From then on, it’s been one success after the other: a landslide of interest, and it wasn’t long before the bards caught wind of your exploits. Occasionally, you even overhear new tales attributed to you that you assuredly didn’t participate in—but why let the truth stand in the way of a good story? A Quatryl bard, stars in their eyes, steps up to your table at the Sleeping Lion. They’re looking for work, and they’ve been inspired by your adventures—do you have any openings in your party?'
      ],
      rewards: [
        { type: 'Personal Quest', label: 'Add a random personal quest to the personal quest deck.' },
        { type: 'Envelope', label: 'Open envelope Soothsinger.' },
        { type: 'Retirement', label: 'The character with the “Battle Legend” personal quest retires during the next city phase.' }
      ]
    },

    '23.4': {
      code: '23.4',
      title: 'Demonic Rift',
      sourcePage: 'Section Book p. 23',
      scenarioNumber: 17,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 17',
      narrative: [
        'The rift shatters and begins to close. Together, you jump through the rift, barely making it in time to avoid leaving your limbs floating in the Elemental Plane.',
        'After a dazzling flash, all that’s left in the clearing are the mangled corpses of the demons who failed to stop you. You pack up and head home.',
        'As you return to the street, a subtle whistle catches your ear—a brown-furred Vermling beggar slumps against an alley wall, gesturing you over.',
        '“You’re being had,” he begins. “The military has everyone focusing on the wrong thing. Ask yourself this,” the beggar raises a finger. “Why would demons from another plane want to invade Gloomhaven?” He gives a knowing smile.',
        '“No,” the Vermling says, “The demons aren’t planning a war...Harmon is.” His voice quickens. “The First Shield shouts ‘Demons!’ at the top of their lungs, keeping the Council’s money flowing to buy new weapons, which—oh, wouldn’t you know—their friends on the Council happen to sell.” He sneers and lowers his voice again. “But the peace has gone on too long, and now the military needs some new enemy to terrify the city and keep the taxes flowing their way.”',
        '“They say war is coming to Gloomhaven? It’s already here,” the Vermling points to the West Barracks. “Right in there. They’ll do anything to keep control, even if it means getting their people killed. And, if you keep helping them, that blood is on your hands too.” The beggar reaches beneath his cloak and flashes a bronze necklace. It’s the shape of a trident piercing a spiral—the symbol of the Sect. “If you really want to help Gloomhaven, find us.”',
        'Suddenly, the Vermling glances over your shoulder and throws his hood up, scrambling away into the alley. You look behind you and see Spymaster Argeise watching your conversation from a balcony. She waves thoughtfully before turning back inside.'
      ],
      rewards: [
        { type: 'Reputation', label: 'Gain 2 The Military reputation and 1 Prosperity.' },
        { type: 'Reputation', label: 'Lose 1 The Sect reputation.' }
      ]
    },

    '24.1': {
      code: '24.1',
      title: 'Inox Encampment',
      sourcePage: 'Section Book p. 24',
      scenarioNumber: 12,
      category: 'scenario',
      unlockedBy: 'Scenario 12 (When door ③ is opened)',
      rules: [
        'Map tile 02-C revealed beyond door ③ (see Section Book p. 24 map layout).'
      ]
    },

    '24.2': {
      code: '24.2',
      title: 'Investigation',
      sourcePage: 'Section Book p. 24',
      scenarioNumber: 18,
      category: 'scenario',
      unlockedBy: 'Scenario 18 (When door ③ is opened)',
      narrative: [
        'You carefully creak open the vault door, taking care to move quietly. That plan is dashed, though, when an alarm screeches through the building. Commotion erupts from the chamber down the hall and you drop into a battle stance.'
      ],
      rules: [
        'Open door ④.',
        'Map tile 03-C revealed beyond door ③ with treasure tiles 63 and 10 (see Section Book p. 24 map layout).'
      ]
    },

    '24.3': {
      code: '24.3',
      title: 'C-53 Resolution',
      sourcePage: 'Section Book p. 24',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 53',
      narrative: [
        'The elated guards shout down obscenities from the battlements. “What now, you short-horned bastards?! Can’t even make it through the doors, huh? Come back when you smell better than those filthy garralevs you’re riding!” It’s a day of celebration in Gloomhaven, and the populace couldn’t be happier with you.'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 2 Prosperity. Gain 2 The Military reputation.' }
      ]
    },

    '24.4': {
      code: '24.4',
      title: 'Slave Pens',
      sourcePage: 'Section Book p. 24',
      scenarioNumber: 47,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 47',
      narrative: [
        'With the last of the Inox and their stone constructs dead, the Orchid drops his sword and his eyes focus inward.',
        '“They killed my family.” His voice is numb. “They said my children weren’t strong enough to work.” The Orchid dips his finger in a pool of slaver blood, then paints it onto his face—a ritual of vengeance. “I thought killing them would help...but still I feel hollow.”',
        'He falls silent and you survey the battlefield. The brutality of the slavers’ attack—a whole town scorched, enslaved, or slaughtered—was far crueler than a typical raid. Combine that with their plans to escalate from raids to open war, and your suspicions grow clearer: Something deep within the Dagger Forest is amplifying the wrath of the forest peoples, urging them to murder...and you suspect you know what it is.',
        '“I owe you a debt for what you’ve done,” the Orchid’s voice shakes, then sharpens. “I will lead you into the forest. On the way, however, I must check on a neighboring Orchid village... These were not the last of the Inox slavers.”',
        'He stands and turns to you, his face a bloody mask of death. “I am called Redthorn. Follow me.”'
      ],
      unlocks: [
        { type: 'scenario', number: 49, label: 'Tribal Assault (49) [Linked]' }
      ]
    },

    '24.5': {
      code: '24.5',
      title: 'Forgotten Crypt',
      sourcePage: 'Section Book p. 24',
      scenarioNumber: 5,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 5',
      narrative: [
        'Hail slams the elemental orb onto the altar, shouting in an unknown language. The rift above her shatters, releasing a burst of elemental flame that reduces the remaining undead to ash. The smoke clears and Hail can’t suppress her delight. “Well, this thing,” she tosses the orb in the air, “is very fun, though it might be prudent to find out more about it.” (28)',
        'Back in Argeise’s West Barracks office, the Spymaster releases a frustrated sigh. “I asked you to bring me prisoners,” she groans. You explain that, technically, most of the enemies were already dead before you got there, and it’s hardly your fault that the rest of them burned to ash in the elemental fire you started.',
        '“Okay, well, thanks to you, all our leads are dead,” the Quatryl huffs and leans back in her chair. You ask about the ancient map that had guided you to the Gloom’s cultists. Argeise pauses. “I...received orders to return that to the Vigil.”',
        '“I do have something different for you to investigate, though.” Her feet find the floor. “A few settlements in the Copperneck Mountains have lost entire herds of livestock, and they’re blaming a dragon,” she rolls her eyes.',
        '“We don’t want to thin our guard patrols just to chase a child’s myth.” The Spymaster shrugs as she lights a glowing blue pipe. “So, I’m sending you to do it!” (10)',
        '“Oh, one more thing,” Argeise says, leaning back once again, “Harmon ordered me to order you: If you really can close those demon rifts like you said, go back to that first one you found and do it.” (9)',
        '“Okay, that’s it! Dress warm!” The Spymaster smiles, waving you off, “And stay away from the Merchant’s Guild!” (7)'
      ],
      rewards: [
        { type: 'Reputation', label: 'Gain 1 The Military reputation and 1 Prosperity.' }
      ],
      unlocks: [
        { type: 'scenario', number: 7, label: 'Black Barrow (7)' },
        { type: 'scenario', number: 9, label: 'Ruinous Rift (9)' },
        { type: 'scenario', number: 10, label: 'Mountain Pass (10)' },
        { type: 'scenario', number: 28, label: 'Temple of the Seer (28)' }
      ]
    },

    '25.1': {
      code: '25.1',
      title: 'Frozen Hollow',
      sourcePage: 'Section Book p. 25',
      scenarioNumber: 3,
      category: 'scenario',
      unlockedBy: 'Scenario 3 (When door ② is opened)',
      rules: [
        'Map tile 10-C revealed beyond door ② with treasure tile 04 (see Section Book p. 25 map layout).'
      ]
    },

    '25.2': {
      code: '25.2',
      title: 'Elementalist Retires',
      sourcePage: 'Section Book p. 25',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Elementalist Retirement',
      narrative: [
        'The Elementalist spends some time giving goodbyes to the party, then packs its bags. It has learned in the adventures with you, but it is time to master other aspects of life. There are rumors that the way to the eastern continent carries new, untold challenges, and the promise of more to experience draws the Elementalist onto a vessel departing the next morning.'
      ],
      eventsAdded: [
        { deck: 'road', number: 67 },
        { deck: 'road', number: 68 }
      ]
    },

    '25.3': {
      code: '25.3',
      title: 'Puzzle Book Page 5 Solve',
      sourcePage: 'Section Book p. 25',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Puzzle Book Page 5',
      narrative: [
        'You slot the items into the box with a satisfying click. Not knowing what to expect, you’re still a little disappointed when a small drawer on the side of the box pops open, containing a piece of parchment with yet another cryptic inscription.',
        '“Hmm, we’re really in the thick of it now,” Dominic muses as he unfurls the parchment. His eyes move back and forth, quickly taking it all in. “Well, now that certainly is something.”',
        'Dominic scratches his head nervously. “Truth be told, I started you off with this box because it was the most curious, but I have plenty of other artifacts with this cryptic writing, and I’m beginning to suspect this might involve them, as well.”',
        'Dominic rushes back to the dimly lit cabinet on the far wall, narrowly avoiding getting his feet caught up in his robes as he does so. As he begins sifting through more items, another history lesson begins to pour from his mouth.',
        '“You see, humans took their divine right and began expanding across the continent, so I’ve spent years trying to recover these artifacts from all over the place. The Great Grove, the Copperneck Mountains, the Stormbrew Plains – there wasn’t a single place humans didn’t think they belonged in because they had the protection of the Oak.',
        '“Of course, they encountered resistance. They aren’t the only people on this continent, of course. The main resistance came from the clans of Inox and Vermlings that inhabited the space they moved into. There was a brutal war with the Inox over the Great Grove – a huge forest to the east of White Oak. Dealing with that saw the rise of the military class in White Oak, that, until very recently, maintained power over the human lands.',
        '“But, that’s neither here nor there,” Dominic says, lifting an armful of strange objects out of the cabinet. “What’s important to us now is figuring out which of these is related to our little conundrum.”',
        'He dumps the armful of objects on the desk and haphazardly arranges them so they’re all in easy view. “The parchment mentions six objects in total. The sword you have is definitely one of them, and I’m hoping four are on this table.',
        '“The sixth, however, is another matter. I believe I know what that refers to, but I don’t have it.” Dominic rubs his face with one hand, smearing on a bit of ink.',
        '“It’s an intricate amulet with an inlaid ruby. I had it sent here from Demonsgate, but the caravan was attacked by Inox on the way to Gloomhaven. I’ve located the clan that took it up in the Watcher Mountains, but I’m in no condition to go retrieving it myself. Perhaps you could help?”'
      ],
      rewards: [
        { type: 'Puzzle Book', label: 'Turn to pages 6 and 7 of the puzzle book.' }
      ],
      unlocks: [
        { type: 'scenario', number: 75, label: 'Rockslide Ridge (75)' }
      ]
    },

    '25.4': {
      code: '25.4',
      title: 'Mountain Pass',
      sourcePage: 'Section Book p. 25',
      scenarioNumber: 10,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 10',
      narrative: [
        'The rain of stone finally stops and you climb up to the Inox’s hidden camp, this time inside an actual cave with passages winding deeper into the mountain.',
        'You rifle through the raiders’ belongings, but find nothing of interest there—except a notebook full of mad scratchings referencing a “Voice”. You cock your heads and gaze farther down the winding tunnels...a voice? Yes, that sounds familiar. You can almost hear it yourselves...',
        'You’re just about to light a torch and delve into the tunnels when a booming roar echoes through the skies. You run out and see an enormous winged lizard flying toward Icecrag Peak, a dead garralev drooping from its claws.',
        'The mountain shakes with the mighty screech and you leap back inside, dodging the small avalanche of snow-covered boulders bouncing down the cliffs.',
        'You clamber out and see the thing land near the top of the peak. It seems the dragon wasn’t a figment of local imagination after all. And, since you’ve already made it through the most dangerous part of the trek, you might as well investigate.'
      ],
      unlocks: [
        { type: 'scenario', number: 13, label: 'Icecrag Ascent (13)' },
        { type: 'scenario', number: 14, label: 'Echo Chamber (14)' }
      ]
    },

    '26.1': {
      code: '26.1',
      title: 'Crypt of the Damned',
      sourcePage: 'Section Book p. 26',
      scenarioNumber: 4,
      category: 'scenario',
      unlockedBy: 'Scenario 4 (When door ① is opened)',
      rules: [
        'Map tile 07-B revealed beyond door ① leading to doors ② and ③ (see Section Book p. 26 map layout).'
      ]
    },

    '26.2': {
      code: '26.2',
      title: 'Crossroads Station',
      sourcePage: 'Section Book p. 26',
      scenarioNumber: 85,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 85',
      narrative: [
        'With a final blow, Crossroads Station falls silent. The evil that had overtaken this place to feed on innocent travelers was no more.',
        'You cut your friend loose as they laugh.',
        '“What a show. I’d forgotten how much fun it is to watch you work.” Seeing the hopeful look on your face, they gesture to their bruised and battered face. “I’m not interested in returning to mercenary life. I’m happy running my inn.”',
        'They look around at the rest stop you just trashed and their face brightens up. “Besides...looks like this place might need some new management. I’ve always dreamed of expansion!”'
      ],
      rewards: [
        { type: 'Prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'Perks', label: 'Each character gains 1 ✓.' }
      ]
    },

    '26.3': {
      code: '26.3',
      title: 'Inox Encampment',
      sourcePage: 'Section Book p. 26',
      scenarioNumber: 12,
      category: 'scenario',
      unlockedBy: 'Scenario 12 (When door ④ is opened)',
      rules: [
        'Map tile 02-C revealed beyond door ④ (see Section Book p. 26 map layout).'
      ]
    },

    '26.4': {
      code: '26.4',
      title: 'Soothsinger Retires',
      sourcePage: 'Section Book p. 26',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Soothsinger Retirement',
      narrative: [
        'The Soothsinger packs their instruments with care, carrying as many as they can on their back and leaving a number around the room you shared. You find yourself humming the tunes they played most often when your mind wanders, notes forever carved in your memory.'
      ],
      eventsAdded: [
        { deck: 'city', number: 94 },
        { deck: 'road', number: 74 }
      ]
    },

    '26.5': {
      code: '26.5',
      title: 'Puzzle Book Page 11 Solve',
      sourcePage: 'Section Book p. 26',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Puzzle Book Page 11',
      narrative: [
        'Dominic touches the crude weapon made of monster limbs and shudders. “Ugh, to think such things live out in the wilderness, just waiting to rip you limb from limb. I’ll happily stay inside Gloomhaven’s walls, thank you.',
        '“Though it is funny,” Dominic continues with a little smirk, preparing to go into another history lecture, “that the danger around Gloomhaven is what kept it out of the Merchant’s Revolution.',
        '“You see, the military held firm control over the human nation for around 1800 years. There was danger everywhere, and the military kept the people safe. But, eventually, the wilds and other threats to survival were pacified. Things became less and less dangerous, and it became harder and harder for the military to justify their high taxes and authoritarian rule.',
        '“So, the merchants fought back. The military was so complacent at that point, they barely put up a fight. White Oak was overthrown in a matter of days, and everywhere else quickly fell after that.',
        '“Everywhere but Gloomhaven, because this city was still so dangerous. The military maintained control, and the merchants were dismayed, because the harbor is so important for trade with the eastern continent. The struggle for control continues to this day, even though the revolution ended over twenty years ago.',
        '“I hear you’ve gotten quite embroiled in all that, so you probably don’t need more of a lecture from me. Let’s get back to this puzzle before us. One more piece just fell into place.”'
      ],
      rewards: [
        { type: 'Achievement', label: 'Gain one “Activating the Device” Global achievement. If this is your sixth “Activating the Device” global achievement, read § 97.1.' }
      ],
      choices: [
        { label: 'If this is your sixth “Activating the Device” global achievement', targetSection: '97.1' }
      ]
    },

    '26.6': {
      code: '26.6',
      title: 'Decrepit Wood',
      sourcePage: 'Section Book p. 26',
      scenarioNumber: 31,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 31 (via § 18.4, if Savvas Armory 32 is complete)',
      narrative: [
        'As soon as you touch the vessel, the Voice fills your heads. “Good! Yes, excellent! These infesters were but one set of guardians employed to block my escape.”',
        'It pauses in surprise. “I would give you the location of my next vessel...but I sense that you have managed to recover it on your own.”',
        '“There is but one vessel left, my liberators,” the Voice whispers. “We are so very close. Please, bring the vessels back to me, and your reward will be great indeed.”',
        'Another vision flashes through your thoughts: your next destination.'
      ],
      unlocks: [
        { type: 'scenario', number: 33, label: 'Ancient Defense Network (33)' }
      ]
    },

    '27.1': {
      code: '27.1',
      title: 'C-04 Resolution',
      sourcePage: 'Section Book p. 27',
      scenarioNumber: null,
      category: 'event',
      unlockedBy: 'City Event 04',
      narrative: [
        'It’s two weeks before you’re back on your feet. The caretakers at the Temple of the Great Oak send you off with a stern warning to take it easy for the next few months. The nobleman, to his credit, sings your praises at every opportunity. You’ve become something of a local celebrity.',
        'The assassin managed to slip away in the commotion, but it’s not long before you’re invited to a private audience with Councilman Willem Greymare—he believes he knows where to find the attackers, and he’s willing to pay to protect Gloomhaven’s reputation as a safe city for travelers.'
      ],
      rewards: [
        { type: 'Gold', label: 'Each character gains 10 gold. The character with the HERO note gains 10 additional gold. Gain 1 reputation with any one faction of your choice.' }
      ],
      eventsAdded: [
        { deck: 'city', number: 43 }
      ],
      unlocks: [
        { type: 'scenario', number: 86, label: 'Magma Pit (86)' }
      ]
    },

    '27.2': {
      code: '27.2',
      title: 'Doom Trench',
      sourcePage: 'Section Book p. 27',
      scenarioNumber: 46,
      category: 'scenario',
      unlockedBy: 'Scenario 46 (When door ① is opened)',
      narrative: [
        'You pick your way forward over the slime-slick floor, dodging the gigantic snapping claws the whole time, but you soon realize you can’t afford to stay on the defensive—more Lurkers emerge from behind you and scuttle forward. You’re not sure where this cave leads, but you need to get out of this Lurker nest before more of the clawed monstrosities come back home.'
      ],
      rules: [
        'At the start of each round, spawn one Lurker Soldier in a starting hex. These spawns are normal for two characters, elite each second spawn for three characters, and all elite for four characters.',
        'Map tile 09-C revealed beyond door ① leading to door ② with treasure tile 06 (see Section Book p. 27 map layout).'
      ],
      choices: [
        { label: 'When door ② is opened', targetSection: '113.5' }
      ]
    },

    '27.3': {
      code: '27.3',
      title: 'Ritual Chamber',
      sourcePage: 'Section Book p. 27',
      scenarioNumber: 11,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 11',
      narrative: [
        'The stream of black robes finally stops flowing from the shadows. The dead return to rest, and you return to Gloomhaven.',
        'You find Nilba in its new hiding spot, and this time you aren’t leaving until you get answers. Is the Sect truly sending you to “save the city,” or are they just using you for a secret plot against Gloomhaven?',
        'The Sect leader smiles without apology. “It is both, of course.”',
        '“The cultists were indeed building an army of demons, corrupting and enslaving them with dark rituals. If we allowed them to succeed, their minions would tear across the land, consuming all life on Casskia.',
        '“But the cause of the Sect is higher still,” Nilba’s icy core glows with excitement, “And while you delayed our enemies, our master advanced his plans. He will soon deliver Gloomhaven from the tyranny of the military and merchants alike.”',
        'You don’t need much encouragement to rid yourselves of Gloomhaven’s pompous merchants and thick-headed guards, but a mercenary has professional standards to uphold. What’s in it for you?',
        'The Savvas chuckles. “Why, every reward you might expect from loyal service to a mighty lord. Gold is as nothing to him, siblings, and you’ll learn that his gratitude comes with all that and more.”',
        'Satisfied, you take your leave and return to the Sleeping Lion, where you see an unusual clientele: First Shield Harmon rests in a corner booth.',
        'They beckon you to sit and meet your eyes with a frown. “Mercenaries,” they begin, “I’ve heard a rumor that you’re working with the Sect.”',
        'You play dumb, but the First Shield holds up a hand. “I thought we had an understanding, mercenaries. Good allies are rare in these wilds, and I counted you among them. But now you’re seen with these demon-obsessed lunatics...”',
        'They take a calming breath. “Listen to me. The Sect is a cult. Those monsters they worship—the demons? They kill people. Real people. My friends.”',
        'Harmon’s face softens in disappointment as they stand to leave. “If you’re in league with the Sect, it’s possible you don’t know what they are. I’ll choose to believe that. You’ve proven friends of Gloomhaven thus far, so I won’t arrest you for now. But if you continue down this path,” they warn, “I’ll have no choice.”'
      ],
      rewards: [
        { type: 'XP', label: 'Each character gains 10 XP and 1 ✓.' },
        { type: 'Reputation', label: 'Gain 1 The Sect reputation.' }
      ],
      unlocks: [
        { type: 'scenario', number: 15, label: 'Plane of Elemental Power (15)' }
      ]
    },

    '28.1': {
      code: '28.1',
      title: 'Crypt of the Damned',
      sourcePage: 'Section Book p. 28',
      scenarioNumber: 4,
      category: 'scenario',
      unlockedBy: 'Scenario 4 (When door ③ is opened)',
      narrative: [
        'As you enter the next chamber, cultists spin toward you from the altar on the far wall. You’ve clearly disrupted a ritual here. Elemental demons swarm from the portals and leap at you with a cacophony of screeches.'
      ],
      rules: [
        'All characters and character summons on the 15-A tile gain disadvantage on all their attacks.',
        'Map tile 15-A revealed beyond door ③ with treasure tile 25 (see Section Book p. 28 map layout).'
      ]
    },

    '28.2': {
      code: '28.2',
      title: 'Political Intrigue',
      sourcePage: 'Section Book p. 28',
      scenarioNumber: null,
      category: 'other',
      unlockedBy: 'Personal Quest: Political Intrigue (Unsuccessful Council Run)',
      narrative: [
        'The votes are tallied, and Gloomhaven stubbornly refuses to change. Once the news breaks, you find that even your biggest supporters are making themselves scarce lest they be seen with you. But you’ll show them—you’ve been dreaming of making a real difference from the rotunda of the City Council, and you will see it through.',
        'Next time, they’ll be printing your name as the headline—and until then, you’ll put in the work to command the votes.'
      ],
      rewards: [
        { type: 'Reputation', label: 'Lose 1 reputation with any one faction of your choice. Do not add any votes tallied through polling to your existing vote total. You may run for City Council again during any future city phase.' }
      ]
    },

    '28.3': {
      code: '28.3',
      title: 'Military Outpost',
      sourcePage: 'Section Book p. 28',
      scenarioNumber: 19,
      category: 'scenario',
      unlockedBy: 'Scenario 19 (When door ①, ②, or ③ is opened)',
      rules: [
        'Map tile 15-B revealed with doors ①, ②, and ③ (see Section Book p. 28 map layout).'
      ]
    },

    '28.4': {
      code: '28.4',
      title: 'Treacherous Divide',
      sourcePage: 'Section Book p. 28',
      scenarioNumber: 48,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 48',
      narrative: [
        'You’re not sure how to save this poor snow-creature, so you fall back to what you do best: break things. The vortex of ice shudders with each blow, until finally the altar’s stonework gives way completely and the tortured creature bounds away in a cloud of icy shards.',
        'As it does, the shrieking wind outside the cave calms to a faint whistle. You exit to see clear skies all around—except for the mountain’s peak, which is still shrouded in a dark, ominous cloud.',
        'At this altitude, you find yourself looking out over the horizon, admiring the forests and plains that stretch out beneath the Copperneck Mountains. You can even see the faint outline of Gloomhaven.',
        'As you continue toward the peak, you look off to the west, where you notice a lake high up in the mountains, and a small stone structure sitting on its shore. You make a note of the location—it might be worth investigating in the future.'
      ],
      unlocks: [
        { type: 'scenario', number: 50, label: 'Nightmare Peak (50) [Linked]' },
        { type: 'scenario', number: 53, label: 'Shrine of Strength (53)' }
      ]
    },

    '28.5': {
      code: '28.5',
      title: 'Drake Nest',
      sourcePage: 'Section Book p. 28',
      scenarioNumber: 38,
      category: 'scenario',
      unlockedBy: 'Scenario 38 (When door ④ is opened)',
      rules: [
        'Map tile 01-D revealed beyond door ④ (see Section Book p. 28 map layout).'
      ]
    },

    '28.6': {
      code: '28.6',
      title: 'Bruiser Retires',
      sourcePage: 'Section Book p. 28',
      scenarioNumber: null,
      category: 'retirement',
      unlockedBy: 'Bruiser Retirement',
      narrative: [
        'Having achieved the milestones they set, the Bruiser thanks you for your time together and leaves to pursue other, less aggressive means of earning a living.'
      ],
      eventsAdded: [
        { deck: 'city', number: 82 },
        { deck: 'road', number: 56 }
      ]
    }
  });
})();
