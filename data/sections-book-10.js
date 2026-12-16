/**
 * Ex Cineribus — Gloomhaven 2nd Edition Section Book (Batch 10: Pages 89–98, §§ 89.1–98.5)
 *
 * Verbatim transcription from official Gloomhaven 2nd Edition Section Book pages 89–98.
 * GM-ONLY: Loaded in index.html only; strictly excluded from player.html.
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerSections !== 'function') return;

  window.ExCineribusBooks.registerSections({
    '89.1': {
      code: '89.1',
      title: 'Wild Melee',
      sourcePage: 'Section Book p. 89',
      scenarioNumber: 84,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 84 (Wild Melee)',
      narrative: [
        'More loggers wait ahead of you, but your attention turns to a disembodied, high-pitched wailing. “Prepare yourselves, boys,” you hear someone yell. “Here comes another one!”',
        'You think he is talking about you until a ghostly form materializes before your eyes, all chains and volatile anger. It screams and thrashes around with a blind hatred for everything nearby. It doesn’t seem to realize—or care—that you’re on the same side. Recalling the Wildfury’s instructions, you prepare to put these spirits to rest, along with everyone else.'
      ],
      rules: [
        'Special Rules: All Living Spirits are enemies to you and all other monsters.',
        'Map reveal: Tiles 13-E and 02-B (Door 2, Treasure Tile 72).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '89.2': {
      code: '89.2',
      title: 'Timeworn Tomb — Conclusion',
      sourcePage: 'Section Book p. 89',
      scenarioNumber: 34,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 34 (Timeworn Tomb) — § 91.2 choice',
      narrative: [
        'With all three vessels in hand, you make your way back to the mountain cave and into the Echo Chamber. You place the small earthen pots in the center of the cavern and wait.',
        'A faint tremor begins in the floor and walls…it’s subtle at first, but it gradually intensifies until you can barely keep your footing upon the heaving crystalline floor.',
        'Suddenly a burst of green light illuminates the chamber and the earthquake stops. Before you floats a mass of long, intertwined tentacles made of swirling green mist.',
        '“I had forgotten how it felt to be free.” This time you hear the Voice not from inside your heads, but directly from the figure in front of you. Its tendrils writhe, testing its restored form. “It’s wondrous… My power is slow to return, but, before long, I’ll recover my true might.” It laughs, a warm melody.',
        '“As I promised when first we met, I won’t remain in your realm,” the Voice says. “I have much to remedy from my prolonged absence—It’s time for me to leave this plane.”',
        'The Voice grows fainter, like leaves in a fading wind. “But first I must thank you properly, my liberators.”',
        'The tendrils reach toward you and green mist envelops your bodies, washing you with a wonderful feeling of warmth. Then the mist recedes, and the chamber falls silent once more.'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'Each character gains 30 experience and 2 checkmarks.' },
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'achievement', label: 'Gain “The Voice Freed” global achievement.' },
        { type: 'lock', label: 'Lock Scenarios: Shrine of the Depths (30), Realm of the Voice (35).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '89.3': {
      code: '89.3',
      title: 'C-75 Resolution',
      sourcePage: 'Section Book p. 89',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event 75 (C-75)',
      narrative: [
        'The morning of the competition proceeds as you’d expect: even the most skilled archers can barely make it through half the axe-heads. Eventually, someone questions the organizers’ ability to align the heads, and the whole thing devolves into a yelling match. The spectacle is marvelously delightful.'
      ],
      rules: [],
      rewards: [
        { type: 'trait', label: 'Each character with CHAOTIC gains 20 experience. Each character without CHAOTIC gains CHAOTIC (write it on your character sheet).' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '89.4': {
      code: '89.4',
      title: 'Fading Lighthouse',
      sourcePage: 'Section Book p. 89',
      scenarioNumber: 63,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 63 (Fading Lighthouse)',
      narrative: [
        'You reach the top of the lighthouse with all the old, leather-bound books you’ve collected under your arm. Scanning the room, you notice an otherworldly orb floating above a pedestal in the center of the room. Just beyond it, you see one more book lying precariously close to the ruins of the lighthouse wall.',
        'The orb slowly rotates and pulses with an odd energy, and you realize every time its glow fades, the building shifts between planes. Perhaps, if you destroy it, you could ground the lighthouse in this plane and learn its secrets.'
      ],
      rules: [
        'Map reveal: Tile 01-B (Door 4, Goal).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '90.1': {
      code: '90.1',
      title: 'Temple of the Elements — Conclusion',
      sourcePage: 'Section Book p. 90',
      scenarioNumber: 44,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 44 (Temple of the Elements) — Completion',
      narrative: [
        'With the pillars smashed, the demons vanish and the barrier of light dissipates, casting the room once again in shadowy torchlight. You approach the floating artifact: a stone sculpture of a massive, one-eyed humanoid skull with a hollow socket where its eye should be. You feel a powerful darkness emanating from the thing, and behind that, an unimaginable sadness.',
        'Hail brings the Eye of the Elements into the chamber and the skull begins to weep, a cascade of purple-black smoke pouring from its empty eye socket. “Well, here we go.” The enchanter raises the orb as the smoke ripples over her feet. “Let’s find out if the Vigil knew what they were talking about.”',
        'She gazes into the Eye of the Elements, speaking softly to something within. The orb responds with a steady glow, floating up from the Aesther’s hands and over to the skull, where it fits itself perfectly into the eye socket.',
        'All at once, the inky smoke reverses its flow and surges back into the orb, which turns a deep, endless black. It somehow seems to be glowing darkness, sucking the very light from the torches on the wall.',
        'Hail looks frightened. She raises her hands as if pressing against a wall, her body glowing bright to beat back the darkness. Gradually, the corruption succumbs to Hail’s chants and recedes back into the Eye of the Elements, which releases an explosion of color that washes you in blinding rainbow beams. It stops as suddenly as it began, and the skull floats harmlessly to the floor, where the Eye of the Elements drops from the socket and rolls back to your feet.',
        '“Well, that was entertaining.” Hail smiles weakly.',
        'You blink the light from your eyes and realize you can sense a much deeper kinship to the Eye—you can feel the elemental energies awaiting your command.',
        'Hail marvels at the sensation. “Incredible. I thought this orb was powerful before, but this…',
        '“I could have some seriously good times with this, but the corruption we saw still lives inside the Eye.” She examines the two artifacts. “If it can absorb that corruption, I could reverse the process and cleanse it with the same ritual.”',
        'Hail laughs as though holding a coveted secret. “Time to outsmart this bastard at his own game. I think I can build a vessel that can tap into the Eye’s power. I have a, um… colleague at the University who can help.”',
        'With that, she picks up the Eye of the Elements and walks out of the temple with a spring in her step. Still reeling from the overwhelming power that flowed into you, you return home to Gloomhaven in a decidedly less jaunty mood.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'achievement', label: 'Gain “Elements Mastered” global achievement.' },
        { type: 'gold', label: 'Each character gains 100 gold that must be immediately spent on enhancements (any of this gold not spent on enhancements is lost).' }
      ],
      unlocks: [
        { type: 'scenario', number: 45, label: 'Plane of Night (45)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '90.2': {
      code: '90.2',
      title: 'R-63 Resolution',
      sourcePage: 'Section Book p. 90',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'Road Event 63 (R-63)',
      narrative: [
        '“Please! I’m so sorry. I should never had insulted that Inox’s horns! I had no idea they’d get so angry…” You can’t help but feel a bit sorry for the guard. Looking through the nearby grass, you find the Berserker’s discarded axe and stash it in your pack for safekeeping.',
        'After some bandages and a few sips of water, you send the guard on their way back to Gloomhaven. They’re certainly in a state of shock, and, with any luck, they won’t even recall your involvement by the time they get back.'
      ],
      rules: [],
      rewards: [
        { type: 'reputation', label: 'Lose 2 The Military reputation.' },
        { type: 'penalty', label: 'Each character starts the next scenario with 3 damage.' },
        { type: 'item', label: 'Gain Item “Bloody Axe” [138].' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '90.3': {
      code: '90.3',
      title: 'Sunken Vessel',
      sourcePage: 'Section Book p. 90',
      scenarioNumber: 68,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 68 (Sunken Vessel)',
      narrative: [],
      rules: [
        'Section Links: When door 2 is opened, read § 114.4.',
        'Map reveal: Tile 12-C (Doors 1 and 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '91.1': {
      code: '91.1',
      title: 'Abandoned Sewers',
      sourcePage: 'Section Book p. 91',
      scenarioNumber: 36,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 36 (Abandoned Sewers)',
      narrative: [],
      rules: [
        'Section Links: When door 2 is opened, read § 31.4.',
        'Map reveal: Tile 09-B (Doors 1 and 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '91.2': {
      code: '91.2',
      title: 'Timeworn Tomb — Conclusion',
      sourcePage: 'Section Book p. 91',
      scenarioNumber: 34,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 34 (Timeworn Tomb) — Completion',
      narrative: [
        'The grinding of stone constructs echoes from below as the last of your party quickly climbs out of the ruin. Only then does the Voice return to your minds.',
        '“My captors were devious and powerful—even more than I had realized. They betrayed me, shattered my power, and bound me here out of fear and spite. I’m grateful that you found my prison, and still more that you chose to become the agents of my release. After all this time…I’ll finally be free.',
        '“Return to my chamber now, free me from these bindings, and you will be rewarded in kind.”',
        'You consider the earthen jars you risked so much to collect—now that you have them, you can finally free the Voice. You consider everything the creature has told you, about its captors, its unjust imprisonment, and—most importantly—your reward. Its motives have seemed pure.',
        'But you also remember the sweet, soothing melodies it used to lure you to its prison in the first place, as well as the immense power it displayed, even while imprisoned—surely it would be even more powerful once freed. Could it be that you’ve been deceived this whole time?',
        '“Return, now, my liberators,” the Voice begs. “End my torture—free me.”'
      ],
      rules: [
        'Section Links: If you return the jars to the Voice, read § 89.2. If you destroy the jars instead, read § 36.4.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'If you return the jars to the Voice', targetSection: '89.2' },
        { label: 'If you destroy the jars instead', targetSection: '36.4' }
      ]
    },
    '91.3': {
      code: '91.3',
      title: 'Underwater Lagoon',
      sourcePage: 'Section Book p. 91',
      scenarioNumber: 70,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 70 (Underwater Lagoon)',
      narrative: [],
      rules: [
        'Section Links: When door 2 is opened, read § 80.2.',
        'Map reveal: Tile 12-B (Doors 1 and 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '91.4': {
      code: '91.4',
      title: 'C-08 Resolution',
      sourcePage: 'Section Book p. 91',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event 08 (C-08)',
      narrative: [
        '“Human, huh? No surprise, so many of you. You used to control everything, you remember that? The good ol’ days for you, I’m sure. Before everybody else started cropping up. Watch your back, human—gotta be—hic!—careful, right?”',
        'His friend intervenes, grabbing him by the scruff of the collar. “Please ignore my friend here, he’s just a little into the drink tonight. Doesn’t mean any harm, really sorry.” He fishes out the drunk’s coin purse. “In fact, he’s so sorry he’s going to pick up your next round.”',
        'Your drunken Quatryl challenger speaks up. “Wait, what?”',
        'His friend grabs him by the ear, continuing. “Yep, you’re getting the next round, so you don’t get beaten to a pulp by some of the strongest mercenaries in here.” He turns to you with a weak smile. “Again, he’s really sorry.”'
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
    '92.1': {
      code: '92.1',
      title: 'Lost Temple',
      sourcePage: 'Section Book p. 92',
      scenarioNumber: 80,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 80 (Lost Temple)',
      narrative: [
        'The door slides away to reveal a stone mausoleum with a large sarcophagus in the center. Chereth pushes past you, knocking you to the ground with an unnatural strength.',
        '“This is it!” he cackles. “You know I used to admire the Merchant’s Guild? I dedicated my life to their cause. But then the whispers. Yes. The whispers. They showed me the truth. The Merchant’s Guild are oppressors! Destroyers! They must be stopped, and there’s only one way.” Chereth’s voice trembles, revealing a madness lurking just below the surface.',
        '“It promised to liberate Gloomhaven from these tyrants. But I needed someone strong to get me here safely.” With a shove, the lid of the tomb clatters to the ground. “You served your first purpose well. Now, come serve your second purpose.”',
        'A red mist emerges with a hiss, enveloping Chereth. He howls in pain as it starts to eat away at his flesh. “What!? No—you were supposed to take them! You promised!” Chereth’s muffled screams die as the mist consumes him, then coalesces into a Savvas wearing tattered robes. Its chest glows, but there’s no traditional Savvas power core. Instead, there is a bloodied, beating heart. Is that… is that Chereth’s heart?',
        '“After aeons of imprisonment… I am released. It’s nice to know mortals are as weak and corruptible as ever.” The Savvas smirks. “Willing to betray all they love with just a whisper in their mind.” It looks at you. “Are you strong enough to resist me? Or are your hearts as easily manipulated?”'
      ],
      rules: [
        'Scenario Goals: The scenario is complete when the Betrayer is dead. At the end of that round, read § 130.1.',
        'Special Rules: Remove Chereth from the map. At the start of each round, spawn Giant Vipers at the listed locations based on character count (there are no spawns in the current round): Two Characters — (d): One elite Giant Viper. Three Characters — (d): One elite Giant Viper; (e): One normal Giant Viper. Four Characters — (d) and (e): One elite Giant Viper.',
        'Whenever a normal Giant Viper dies, draw the top card from the shared pile (see boss stat card) and return it to that character’s hand. Whenever an elite Giant Viper dies, draw the top two cards from the shared pile and return them to that character’s hand or those characters’ hands. Whenever a character exhausts, remove all of their cards from the shared pile.',
        'Boss Special 2: The character nearest the Betrayer (earliest in initiative order in case of a tie) places a character token in the hex they are occupying and they are placed in hex (f) on tile 01-F. If any character is already on tile 01-F, return them to the hex containing their character token (or the closest unoccupied hex) and remove their character token. Shuffle numbered tokens (1) and (2) and place them face-down in hexes (g) and (h) (do this even if they are already placed on the map). These tokens may be the target of attack abilities as if they were enemies. After a character performs an attack ability targeting one of these tokens, flip that token face-up. If the token is (1), the attack targets the Betrayer, ignoring range and line-of-sight, and its damage is doubled. If the token is (2), the attack targets the character’s ally closest to their character token, ignoring range and line-of-sight. In either case, after the attack ability, return the attacking character to the hex containing their character token (or closest empty hex) and remove their character token. If a character ends their turn adjacent to a face-down numbered token, flip that token face-up (it may still be attacked during that character’s next turn).',
        'Map reveal: Tiles 15-A, 02-D, and 01-F (Door 1, Treasure Tile 14, hexes (d), (e), (f), (g), (h)).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '93.1': {
      code: '93.1',
      title: 'C-48 Resolution',
      sourcePage: 'Section Book p. 93',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event 48 (C-48)',
      narrative: [],
      rules: [],
      rewards: [
        { type: 'trait', label: 'PERSUASIVE, INTIMIDATING, OR OUTCAST: You know how to stick to the shadows, lose a tail, and convince anyone too curious that it’s not worth their attention. You wind up in the Boiler District and stash the body behind some discarded crates. If anyone ever did find it, they certainly didn’t trace it back to you. Gain 10 collective gold.' },
        { type: 'trait', label: 'OTHERWISE: You catch the attention of a group of concerned citizens who trail you for a few blocks. It is difficult to keep the body inconspicuous, but eventually, you convince them to lose interest with a few coins. You leave the corpse in an alley and, if anyone found it thereafter, it certainly wasn’t your problem. Gain 5 collective gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '93.2': {
      code: '93.2',
      title: 'C-27 Resolution',
      sourcePage: 'Section Book p. 93',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event 27 (C-27)',
      narrative: [
        '“We got him!” The triumphant guards parade the thief past you on their way to the barracks. “This guy has been stealing from shops across Gloomhaven, been an absolute nightmare to track. But your tip helped us catch him in the act! Enjoy the bounty.” The criminal grunts in frustration.'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'Gain 20 collective gold.' },
        { type: 'reputation', label: 'Gain 1 The Sect reputation.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '93.3': {
      code: '93.3',
      title: 'Plane of Night',
      sourcePage: 'Section Book p. 93',
      scenarioNumber: 45,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 45 (Plane of Night)',
      narrative: [],
      rules: [
        'Section Links: When door 2 is opened, read § 95.1.',
        'Map reveal: Tile 11-B (Doors 1 and 2).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '93.4': {
      code: '93.4',
      title: 'Deep Ruins',
      sourcePage: 'Section Book p. 93',
      scenarioNumber: 37,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 37 (Deep Ruins)',
      narrative: [],
      rules: [
        'Map reveal: Tile 15-A (Door 2, hexes (a) and (b)).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '93.5': {
      code: '93.5',
      title: 'The Last Stand',
      sourcePage: 'Section Book p. 93',
      scenarioNumber: 55,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 55 (The Last Stand)',
      narrative: [
        'The purple smoke begins to clear, and you see the Gloom’s form jerk in response. “I didn’t mean to.” For a moment, its voice changes. “I didn’t know. It lied. It lied. IT LIED!” You recognize the agonized screams of the prisoner from your dream—it sounds almost human.',
        'Hail’s head snaps up. “That voice—he’s in there,” Hail says through gritted teeth. “It’s not just the Gloom… He’s in there!',
        '“I’m going to try something,” she shouts. “Cover me!” Her hair stands on end as she reaches into one final reserve of power, channeling a chaotic, pulsing energy into the orb.'
      ],
      rules: [
        'Special Rules: Enhancements return to normal. Spawn the following monsters at the listed locations based on character count: Two Characters — (e): One normal Chaos Demon; (f): One elite Black Imp and one normal Harrower Infester; (g): One elite Harrower Infester. Three Characters — (e): One elite Black Imp and one normal Chaos Demon; (f): One normal Black Imp and one normal Harrower Infester; (g): One elite Chaos Demon. Four Characters — (e): One elite Chaos Demon; (f): Two normal Black Imps and one elite Harrower Infester; (g): Two normal Black Imps and one elite Harrower Infester.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '94.1': {
      code: '94.1',
      title: 'Puzzle Book Page 13 Solve',
      sourcePage: 'Section Book p. 94',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: 'Puzzle Book Page 13',
      narrative: [
        'The medallion slots into the top of the canister like a filter, which is then screwed into the wide end of the flute. The narrow end is inserted into the bottom of the lantern, and they are all stabilized by the sword, whose many points slot into divots in the other objects. The monster weapon is inserted on the side opposite the sword and acts, once again, as a pump handle. When you lever it back and forth, something happens this time.',
        'The ooze in the canister is siphoned up into the body of the flute, which hums with activity. The ooze continues to move up through the device, and eventually, a black, viscous fog roils out of the top of the lantern. The fog hangs in the air for a second and then coalesces into a straight black line that slowly creeps to the southwest before dissipating against the wall of the library.',
        'Dominic, who has been sitting in his chair dumbfounded, suddenly jumps up. “Let’s take it outside!” He doesn’t make it very far before tripping on his robes in the excitement, but once you help him up, you make your way outside and pump out more of the fog. It takes a few more attempts, but, eventually, you follow the floating black line of fog across the great stone bridge and watch it dissipate against the southwest wall of Gloomhaven.',
        '“Well, looks like you’re going to have to make another journey to see wherever this thing wants to take you,” Dominic says, clearly disappointed. “Please come and see me as soon as you get back. I want to hear all about it!”'
      ],
      rules: [],
      rewards: [],
      unlocks: [
        { type: 'scenario', number: 77, label: 'Harrower Hive (77)' }
      ],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '94.2': {
      code: '94.2',
      title: 'Metamorphic Fault — Conclusion',
      sourcePage: 'Section Book p. 94',
      scenarioNumber: 98,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 98 (Metamorphic Fault) — Completion',
      narrative: [
        'The Savvas is on its knees. It’s weakened, but still a danger. As you cautiously approach to deal the final blow, it whispers, “Ever since my rocks were first imbued with half the life intended, I knew I would die too soon. I just never thought it would be this soon.” With that, you swiftly reduce it to a heap of lifeless stone.',
        'The Savvas is too big for any one of you to carry, but you’re able to break its remains into a few pieces to split the load. Burdened by the weight, the journey back to the basin where you found the meditating Savvas takes twice as long. You dump the remains of its sibling on the ground in front of it.',
        '“I need not its head, merely its heart.” The Savvas reaches into the torso of its twin, removes the dark red glowing core, and inserts it into its own chest cavity. “…Ahhh…. with that I am whole, in a way I have never been. Thank you for this gift.”',
        'It looks forlornly at its sibling. “It was always going to be one of us, or both of us. Typically, I would return the remains to the source, and many new Savvas would be born from what was once my kin… but my twin carries nothing worth passing to the next generation.”',
        'It pauses and thinks. “Some good may still come from this, though.” It reaches down and tosses you the petrified head. “May it strike fear into your enemies.”'
      ],
      rules: [],
      rewards: [
        { type: 'xp', label: 'Each character gains 10 experience.' },
        { type: 'item', label: 'Gain “Skull of Hatred” [111].' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '94.3': {
      code: '94.3',
      title: 'C-28 Resolution',
      sourcePage: 'Section Book p. 94',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'City Event 28 (C-28)',
      narrative: [
        'You’ve been standing in an alley marked with Sect graffiti for nearly ten minutes, wasting precious time. Just when you’re about to give up, a flash of light catches your eye from a nearby rooftop—it’s Nilba with a signal mirror. You hastily make your way to the top of the building to meet with the Savvas.',
        '“Interesting. Very interesting indeed.” You’ve given a rapid rundown of the predicament you’re in, and the leader of the Sect is hanging on every word. “Our organization has eyes where others do not. Demons can detect and track most creatures even at a distance, although I will admit a Harrower, by its nature, can be lost to even a demon’s delicate senses.” This is increasingly looking like a dead end, until Nilba gives a subtle smile.',
        '“…but, my sources tell me they have noticed this Green Carapace. Few things escape our attention with the city under our protection. If the demons are correct, the occurrences over the last year have been no Harrower at all—merely a man, playing pretend. Perhaps that is useful to you.”',
        'The presentation ceremony starts momentarily. It’s time to return to Greymare estate, accuse the thief, and recover the star iron.'
      ],
      rules: [
        'Section Links: Option A: Accuse Apollon, Councilman Greymare’s valet, read § 122.2. Option B: Accuse Buzar, the visiting Harrower diplomat, read § 120.1. Option C: Accuse Caddmia, the diplomat’s Orchid assistant, read § 117.2.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Option A: Accuse Apollon, Councilman Greymare’s valet', targetSection: '122.2' },
        { label: 'Option B: Accuse Buzar, the visiting Harrower diplomat', targetSection: '120.1' },
        { label: 'Option C: Accuse Caddmia, the diplomat’s Orchid assistant', targetSection: '117.2' }
      ]
    },
    '94.4': {
      code: '94.4',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 94',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'Road Event 10 (R-10)',
      narrative: [
        'The voice rings out in your head. “The red crystal is pressed fifth, and is the last crystal pressed!”',
        'What do you touch next?'
      ],
      rules: [
        'Section Links: Blue diamond crystal, read § 76.5. Red circular crystal, read § 66.5. Orange hex crystal, read § 122.1. Green diamond crystal, read § 135.5. Center button, read § 80.4.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Blue diamond crystal', targetSection: '76.5' },
        { label: 'Red circular crystal', targetSection: '66.5' },
        { label: 'Orange hex crystal', targetSection: '122.1' },
        { label: 'Green diamond crystal', targetSection: '135.5' },
        { label: 'Center button', targetSection: '80.4' }
      ]
    },
    '94.5': {
      code: '94.5',
      title: 'Harrower Hive',
      sourcePage: 'Section Book p. 94',
      scenarioNumber: 77,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 77 (Harrower Hive)',
      narrative: [],
      rules: [
        'Map reveal: Tile 01-E (Goal, hexes (a)).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '95.1': {
      code: '95.1',
      title: 'Plane of Night',
      sourcePage: 'Section Book p. 95',
      scenarioNumber: 45,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 45 (Plane of Night) — § 93.3 door 2',
      narrative: [
        'Just as you begin to think Hail sent you to the wrong plane, you finally see your target: living ropes of darkness weave in and out of a writhing, shadowy column, which rises through the cavern’s ceiling and reaches infinitely into the sky. This must be the chain you’re here to break—time to get chopping.'
      ],
      rules: [
        'Special Rules: The Rock Column (a) has (8+L)xC hit points and is an enemy to you and an ally to all monsters. It has an initiative of 01 for the purpose of focusing. Set the round tracker to 1. At the start of each listed round, spawn the following monsters at the listed locations based on character count: Round 2, 4, 6, 8, etc. — Two Characters: (b) One normal Night Demon; Three Characters: (b) One elite Night Demon; Four Characters: (b) One elite Night Demon. Round 3, 5, 7, 9, etc. — Two Characters: (c) One normal Night Demon; Three Characters: (c) One normal Night Demon; Four Characters: (c) One elite Night Demon.',
        'Map reveal: Tile 12-C (Door 2, Treasure Tile 55, hexes (a), (b), (c)).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '95.2': {
      code: '95.2',
      title: 'Bandit’s Wood — Conclusion',
      sourcePage: 'Section Book p. 95',
      scenarioNumber: 60,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 60 (Bandit’s Wood) — Completion',
      narrative: [
        'With the last of the bandits dead, one of the surviving Orchids approaches your group. “Thank you for rescuing us,” he says quietly. “We will tell our tribe of your bravery, and you can forever count on us as allies.”',
        'As he gathers his companions and heads off into the forest to return home, you survey the carnage around you. The bandits who ravaged your town are dead. You finally delivered the justice your village deserved for so long.',
        'A calm washes over you as it feels like a great weight has been lifted from your shoulders. You’ve been so focused on revenge for so long, you aren’t quite sure what to do now. But you suspect tonight, for the first time in a long time, you’ll finally be able to sleep soundly.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'gold', label: 'Each character gains 10 gold.' },
        { type: 'retirement', label: 'The character with the “Take Back the Trees” personal quest retires during the next city phase.' },
        { type: 'quest', label: 'Add personal quest 20 to the personal quest deck.' },
        { type: 'envelope', label: 'Open envelope Wildfury.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '95.3': {
      code: '95.3',
      title: 'Sunken Vessel — Conclusion',
      sourcePage: 'Section Book p. 95',
      scenarioNumber: 68,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 68 (Sunken Vessel) — Completion',
      narrative: [
        'The remaining Lurkers retreat into the ocean as a silence falls upon the derelict shipwreck. You have looted what you can from the ship’s carcass, and are very eager to sail back to Gloomhaven to get your feet onto warm, dry land.',
        'You take one last look at the strange island, then do exactly that.'
      ],
      rules: [],
      rewards: [
        { type: 'gold', label: 'Each character gains 10 gold.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '95.4': {
      code: '95.4',
      title: 'Clockwork Factory',
      sourcePage: 'Section Book p. 95',
      scenarioNumber: 71,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 71 (Clockwork Factory)',
      narrative: [],
      rules: [
        'Map reveal: Tile 03-C (Door 6, Treasure Tile 29).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '95.5': {
      code: '95.5',
      title: 'Drake Nest',
      sourcePage: 'Section Book p. 95',
      scenarioNumber: 38,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 38 (Drake Nest)',
      narrative: [],
      rules: [
        'Map reveal: Tile 05-B (Door 2, Treasure Tile 34).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '96.1': {
      code: '96.1',
      title: 'Lost Temple',
      sourcePage: 'Section Book p. 96',
      scenarioNumber: 80,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 80 (Lost Temple)',
      narrative: [
        'The door slides away to reveal a stone mausoleum with a large sarcophagus in the center. Chereth pushes past you, knocking you to the ground with an unnatural strength.',
        '“This is it!” he cackles. “You know I used to admire the military? I dedicated my life to their cause. But then the whispers. Yes. The whispers. They showed me the truth. The military are oppressors!” Destroyers! They must be stopped, and there’s only one way.” Chereth’s voice trembles, revealing a madness lurking just below the surface.',
        '“It promised to liberate Gloomhaven from these tyrants. But I needed someone strong to get me here safely.” With a shove, the lid of the tomb clatters to the ground. “You served your first purpose well. Now, come serve your second purpose.”',
        'A red mist emerges with a hiss, enveloping Chereth. He howls in pain as it starts to eat away at his flesh. “What!? No—you were supposed to take them! You promised!” Chereth’s muffled screams die as the mist consumes him, then coalesces into a Savvas wearing tattered robes. Its chest glows, but there’s no traditional Savvas power core. Instead, there is a bloodied, beating heart. Is that… is that Chereth’s heart?',
        '“After aeons of imprisonment… I am released. It’s nice to know mortals are as weak and corruptible as ever.” The Savvas smirks. “Willing to betray all they love with just a whisper in their mind.” It looks at you. “Are you strong enough to resist me? Or are your hearts as easily manipulated?”'
      ],
      rules: [
        'Scenario Goals: The scenario is complete when the Betrayer is dead. At the end of that round, read § 70.3.',
        'Special Rules: Remove Chereth from the map. At the start of each round, spawn Giant Vipers at the listed locations based on character count (there are no spawns in the current round): Two Characters — (d): One elite Giant Viper. Three Characters — (d): One elite Giant Viper; (e): One normal Giant Viper. Four Characters — (d) and (e): One elite Giant Viper.',
        'Whenever a normal Giant Viper dies, draw the top card from the shared pile (see boss stat card) and return it to that character’s hand. Whenever an elite Giant Viper dies, draw the top two cards from the shared pile and return them to that character’s hand or those characters’ hands. Whenever a character exhausts, remove all of their cards from the shared pile.',
        'Boss Special 2: The character nearest the Betrayer (earliest in initiative order in case of a tie) places a character token in the hex they are occupying and they are placed in hex (f) on tile 01-F. If any character is already on tile 01-F, return them to the hex containing their character token (or the closest unoccupied hex) and remove their character token. Shuffle numbered tokens (1) and (2) and place them face-down in hexes (g) and (h) (do this even if they are already placed on the map). These tokens may be the target of attack abilities as if they were enemies. After a character performs an attack ability targeting one of these tokens, flip that token face-up. If the token is (1), the attack targets the Betrayer, ignoring range and line-of-sight, and its damage is doubled. If the token is (2), the attack targets the character’s ally closest to their character token, ignoring range and line-of-sight. In either case, after the attack ability, return the attacking character to the hex containing their character token (or closest empty hex) and remove their character token. If a character ends their turn adjacent to a face-down numbered token, flip that token face-up (it may still be attacked during that character’s next turn).',
        'Map reveal: Tiles 15-A, 02-D, and 01-F (Door 1, Treasure Tile 14, hexes (d), (e), (f), (g), (h)).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '97.1': {
      code: '97.1',
      title: 'Puzzle Book',
      sourcePage: 'Section Book p. 97',
      scenarioNumber: null,
      category: 'other',
      isConclusion: false,
      unlockedBy: 'Puzzle Book',
      narrative: [
        'The six pieces of the artifact puzzle all sit on Dominic’s desk, each glowing faintly with power.',
        '“Well, what are you waiting for?” Dominic says. “You did all the work, so why don’t you do the honors and get this crazy thing assembled and working properly?” Dominic must be too nervous to do it himself or he already would have jumped all over it.'
      ],
      rules: [],
      rewards: [
        { type: 'puzzle', label: 'Turn to pages 12 and 13 of the puzzle book.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '97.2': {
      code: '97.2',
      title: 'Burning Mountain',
      sourcePage: 'Section Book p. 97',
      scenarioNumber: 90,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 90 (Burning Mountain)',
      narrative: [
        'Inside the chamber, you find more mounds of stones. Based on the positioning, you realize these are Savvas corpses, and they must have used this room to make their last stand. A throne occupies the room’s center, and, atop the heap of lifeless rocks, sits a hammer and a helmet. Carved into the wall behind it are the words: “The Beast awakes. Impossible to control. Return them and it shall sleep again.”'
      ],
      rules: [
        'Scenario Goals: The scenario is complete when the character holding the looted items ends their turn at (a) (through door 5 or 6) and permanently removes one of the items from the game. At the end of that round, read § 126.5.',
        'Alternately, the scenario is complete when all characters have escaped. At the end of that round, read § 47.3.',
        'Special Rules: Once the treasure tile is looted, all starting hexes become escape hexes. If the scenario is lost, reset the treasure tile, returning the items.',
        'Map reveal: Tiles 02-D and 10-B (Doors 3 and 4, Treasure Tile 22).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '97.3': {
      code: '97.3',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 97',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'Road Event 10 (R-10)',
      narrative: [
        'The voice rings out in your head. “The blue crystal is pressed after the green crystal!”',
        'What do you touch next?'
      ],
      rules: [
        'Section Links: Blue diamond crystal, read § 70.4. Red circular crystal, read § 94.4. Orange hex crystal, read § 7.3. Green diamond crystal, read § 98.5. Center button, read § 135.3.'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: [
        { label: 'Blue diamond crystal', targetSection: '70.4' },
        { label: 'Red circular crystal', targetSection: '94.4' },
        { label: 'Orange hex crystal', targetSection: '7.3' },
        { label: 'Green diamond crystal', targetSection: '98.5' },
        { label: 'Center button', targetSection: '135.3' }
      ]
    },
    '97.4': {
      code: '97.4',
      title: 'Ancient Defense Network',
      sourcePage: 'Section Book p. 97',
      scenarioNumber: 33,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 33 (Ancient Defense Network)',
      narrative: [],
      rules: [
        'Map reveal: Tile 04-A (Doors 4 and 6).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '97.5': {
      code: '97.5',
      title: 'Temple of the Elements',
      sourcePage: 'Section Book p. 97',
      scenarioNumber: 44,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 44 (Temple of the Elements)',
      narrative: [
        'You move on from the entrance and find a large central room with many exits. In the center stands another group of cultists preparing incantations around a stone sculpture that floats in the air. Elemental runes glow in spirals around the ornate stone pillars in the room, pulsing in time with the zealous chants.',
        'A black-robed Inox grins maniacally. “The tower is ours, and it empowers our minions more than ever before. You can’t hope to stop the Gloom now.” The rhythmic chants grow in intensity, and streams of light erupt from the stone pillars, forming a barrier around the artifact. “Even if you strike us down, our master will bring forth your end.”'
      ],
      rules: [
        'Map reveal: Tile 15-A (Doors 1, 2, 3, 4, and 5, Treasure Tile 08, hex (e)).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '98.1': {
      code: '98.1',
      title: 'Ancient Defense Network',
      sourcePage: 'Section Book p. 98',
      scenarioNumber: 33,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 33 (Ancient Defense Network)',
      narrative: [],
      rules: [
        'Map reveal: Tile 03-A (Doors 3 and 5).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '98.2': {
      code: '98.2',
      title: 'Temple of the Eclipse',
      sourcePage: 'Section Book p. 98',
      scenarioNumber: 67,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 67 (Temple of the Eclipse)',
      narrative: [],
      rules: [
        'Section Links: When door 2 is opened, read § 9.4.',
        'Map reveal: Tile 11-A (Doors 1 and 2, Goal).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '98.3': {
      code: '98.3',
      title: 'Shrine of Strength',
      sourcePage: 'Section Book p. 98',
      scenarioNumber: 53,
      category: 'scenario',
      isConclusion: false,
      unlockedBy: 'Scenario 53 (Shrine of Strength)',
      narrative: [],
      rules: [
        'Special Rules: Doors 2 and 3 are locked.',
        'Section Links: When any character ends their turn occupying pressure plate (a), read § 103.6.',
        'Map reveal: Tile 15-A (Doors 1, 2, and 3, pressure plate (a)).'
      ],
      rewards: [],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    },
    '98.4': {
      code: '98.4',
      title: 'Syndicate Hideout — Conclusion',
      sourcePage: 'Section Book p. 98',
      scenarioNumber: 82,
      category: 'conclusion',
      isConclusion: true,
      unlockedBy: 'Scenario 82 (Syndicate Hideout) — Completion',
      narrative: [
        'You look around at the blood-soaked floors of the assassins’ den, scanning for any more Sin-Ra cultists, when you hear a commotion upstairs. Glass shattering, wood splintering, and a yell abruptly cut short. You are rushing toward the second floor when the body of an Orchid tumbles down the stairs. Well, most of a body, at least. It appears to be missing a head.',
        'A few moments later, your friend descends. Stepping over the body without a second look, they close their eyes and sigh peacefully. “I feel… free.” Even against their dark hooded cloak, you can see the iron-red stains of blood. “There will be others, I’m sure. And many cells may never realize their master is dead. But tonight? Tonight is a victory against evil.”',
        'They pull out the Black Card that started this, turning it over in their hands. With the smile of a changed person, they hand it to you. “You take it. Perhaps it will bring you luck where it brought so many others sorrow.” Before you can respond, they’re gone.'
      ],
      rules: [],
      rewards: [
        { type: 'prosperity', label: 'Gain 1 Prosperity.' },
        { type: 'item', label: 'Gain “Black Card” [113].' }
      ],
      unlocks: [],
      eventsAdded: [
        { deck: 'city', number: 72 }
      ],
      eventsRemoved: [],
      choices: []
    },
    '98.5': {
      code: '98.5',
      title: 'R-10 Resolution',
      sourcePage: 'Section Book p. 98',
      scenarioNumber: null,
      category: 'event',
      isConclusion: false,
      unlockedBy: 'Road Event 10 (R-10)',
      narrative: [
        'The voice rings out in your head. “The sequence requires six presses, and the first is pressing the center button!”',
        'A klaxon begins to blare. The system rumbles with a grinding crunch, and, without warning, it feels as though your mind is being ripped out through your eyes, a sensation that drops you to your knees in pain. When you get your senses back about you, there’s nothing but a smoldering hole in the rock where the device used to be.'
      ],
      rules: [],
      rewards: [
        { type: 'penalty', label: 'Each character starts the next scenario with 2 damage and discarding 1 card.' },
        { type: 'event', label: 'Return the event to the road deck.' }
      ],
      unlocks: [],
      eventsAdded: [],
      eventsRemoved: [],
      choices: []
    }
  });
})();
