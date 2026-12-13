/**
 * Ex Cineribus — Modular Scenario Book Batch 02 (Pages 8–12: Scenarios 5–9)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (5.webp, 6.webp, 7.webp, 8.webp, 9.webp) and cross-checked
 * against XHAVEN_GH2 combat rosters, escorts, timers, and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '5': {
      number: 5,
      title: 'Forgotten Crypt',
      mapCoord: 'M7',
      location: 'Lingering Swamp',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 8',
      unlockedBy: '5.3',
      goals: 'The scenario is complete when Hail ⓐ ends her turn adjacent to altar ⓑ. At the end of that round, read 24.5.',
      conclusionSection: '24.5',
      scenarioEffects: [
        'Each character gains Curse.'
      ],
      specialRules: [
        'Hail, represented by a numbered token, begins at ⓐ and has 4+(2×L) hit points. She is an ally to you and an enemy to all monsters. Any character can lose one card from their hand or two from their discard pile to negate one source of damage to Hail. She acts at initiative 99 each round, performing Move 2 towards the altar ⓑ (on tile 13-A), opening doors and springing traps if necessary. If Hail dies, the scenario is lost.'
      ],
      mapLayout: ['13-A', '03-A', '03-D', '04-C', '04-A'],
      scenarioKey: {
        monsters: ['Cultist', 'Living Bones', 'Living Corpse', 'Living Spirit'],
        overlays: [
          { name: 'Stone Door', count: 4 },
          { name: 'Trap', count: 3 },
          { name: 'Huge Boulder', count: 1 },
          { name: 'Altar', count: 1 },
          { name: 'Stone Pillar', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You answer a summons from the military, opening the door to an office in the West Barracks.',
        '"Hey, thanks for coming." Argeise Gantry, Spymaster of Gloomhaven\'s military, tilts back on a wooden chair. "You\'re still looking for those creepy black-robed guys who are spying on the military, right? Take a look." The Quatryl spreads a map onto her desk. "I \'borrowed\' this map from a group called the Vigil," Argeise\'s lip curls, "They\'re a bunch of backward, intolerant, self-absorbed idiots, but for some reason they\'re popular with...well, with some people in Gloomhaven\'s military. So, let\'s just keep First Shield Harmon in the dark on this one—y\'know, for deniability."',
        'The map shows incidents in the area around Gloomhaven, with some clear focal points. "Check that one out," the Quatryl says, tapping a cluster of red. "And bring me a prisoner to question!"',
        'Back at the Crooked Bone, Hail slings a small bag over her shoulder. "I\'m coming with you," she insists. "The last place had a rift in reality. Who knows what\'s at this one? You\'ll be lost without me." You protest, but the Aesther simply disappears before your eyes. After a moment, you hear her voice from outside the tavern: "Lock the door behind you!"',
        'A short journey later, you find an overgrown mausoleum on the western border of the Lingering Swamp. Dark purple smoke seeps out from under the door and cascades over the stone steps. The elemental orb thrums in Hail\'s hand. "Well, we\'re in the right place," the Aesther mutters. "Let\'s find out what\'s happening inside."',
        'The smoke is thicker beyond the threshold—it clouds your senses, sapping your strength as figures in black robes emerge from the shadows.',
        '"You shouldn\'t have come here, ghostface," one of them snarls.',
        '"Ugh," Hail sighs in disgust and looks over at you. "Kill that one first, please."'
      ],
      initialLinks: [
        { section: '15.1', label: 'When door 1 is opened' }
      ]
    },

    '6': {
      number: 6,
      title: 'Decaying Crypt',
      mapCoord: 'F10',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 9',
      unlockedBy: '7.4',
      goals: 'The scenario is complete when the 15-A tile has been revealed and all revealed enemies are dead. At the end of that round, read 11.2.',
      conclusionSection: '11.2',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      mapLayout: ['12-D', '13-A', '15-A', '12-A'],
      scenarioKey: {
        monsters: ['Crystal Rot', 'Living Bones', 'Living Corpse', 'Living Spirit'],
        overlays: [
          { name: 'Stone Door', count: 4 },
          { name: 'Damage and Poison Trap', count: 2 },
          { name: 'Rubble', count: 5 },
          { name: 'Stone Pillar', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You meet the Savvas Nilba in a shallow cave concealed below Gloomhaven\'s eastern wall. It seems the leader of the Sect never meets in the same place twice.',
        '"We have discovered another gathering spot for our enemies," Nilba says, producing a rolled-up parchment. "We intercepted a map that reveals the location of their lair in a crypt outside the city. This is a larger operation than any you\'ve faced before—dozens of cultists summoning corrupted demons to build their army."',
        'You ask why the Sect wants these demons killed, if they\'re so friendly with demons in general. The Savvas looks out at the creeping tide. "A demon army has torn across this land once before, if you know your history?"',
        'You don\'t.',
        '"Well, no matter," Nilba says, "simply trust it was as bad as it sounds, and we must never allow it to happen again. Strike where the cultists\' army gathers," the Savvas warns, "or Gloomhaven will fall."',
        'The next day, you grab supplies and ride out to another crumbling crypt. You creep down the stairs, your eyes watering with the stench of death. Nilba told you to expect Gloom cultists and corrupted demons, but as you move down the stairs, you realize why the place reeks of rotting flesh—the shapes lurking in the darkness aren\'t black-robed cultists after all, but undead horrors that stumble toward you, reaching out with bony claws. And, judging by the shuffling and scraping you hear from around the corner, plenty more are on their way.'
      ],
      initialLinks: [
        { section: '34.5', label: 'When door 1 is opened' },
        { section: '36.1', label: 'When door 2 is opened' }
      ]
    },

    '7': {
      number: 7,
      title: 'Black Barrow',
      mapCoord: 'G10',
      location: 'Corpsewood',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 10',
      unlockedBy: '7.4 or 24.5',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 47.1.',
      conclusionSection: '47.1',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      mapLayout: ['10-B', '13-A', '07-B'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'Bandit Scout', 'Living Bones'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Trap', count: 2 },
          { name: 'Table', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'A courier approaches you in the Sleeping Lion with a red envelope containing an invitation to a meeting with the Merchant\'s Guild—not in the Guild headquarters, but in a penthouse owned by the Guild where the "real" business gets done. You travel to Gloomhaven\'s Coin District and enter the sprawling apartment, its fabulous view of Merchant\'s Bay completely blocked by the two mountainous Inox standing in front of the windows.',
        'The bodyguards stare at you, unblinking, as you wait. You study the tattoos on their necks—complex, spiral patterns that spread down their right arms and elsewhere under their scaled armor. After a time, you hear muffled voices from another room, then a door opens and a Valrath dressed in red silks steps into the room. Jekserah, the merchant who gave you the job that kicked off this sprawling adventure, gives a wide smile.',
        '"You\'re late." It\'s an observation, not an accusation. "Welcome, mercenaries."',
        'Her gold bracelets jingle as she pours a glass of wine. "Don\'t bother sitting, you won\'t be here long."',
        '"I\'ve heard that you\'re doing odd jobs around the city, which must be terribly boring," the merchant says, leaning back in a comfortable chair. "And, since you\'ve proven so helpful in the past, I\'d like to offer you more reliable employment. I have no end of interesting—and profitable—opportunities for talented mercenaries like yourselves."',
        'She takes a sip of wine. "To begin, I want you to find a thief. He took some important documents that I\'d like retrieved," Jekserah says, her tail whipping about in agitation. "I don\'t care what you do to him—just bring back what\'s mine."',
        'The merchant waves a hand and her bodyguards take a step toward you. You take the hint and find your way out the door.',
        'Following rumors based on the merchant\'s description, you track the thief to a small hill jutting from the edge of the Corpsewood, looking like a rat under a rug.',
        'You draw closer and find a small, overgrown entrance leading to a worn staircase that descends into darkness. You\'re just wondering who would make their camp in such a horrid place when you reach the bottom of the stairs and find your answer—a rough group of cutthroats who don\'t seem to appreciate your sudden appearance.',
        'Their leader stands at the back of the room—he matches the description of your quarry. "Take care of \'em," he orders, retreating down a hallway.',
        'The other thieves obey, drawing their weapons and closing in.'
      ],
      initialLinks: [
        { section: '42.1', label: 'When door 1 is opened' }
      ]
    },

    '8': {
      number: 8,
      title: 'Barrow Lair',
      mapCoord: 'G11',
      location: 'Corpsewood',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 11',
      unlockedBy: '47.1',
      goals: 'The scenario is complete when all revealed enemies are dead. At the end of that round, read 19.3.',
      conclusionSection: '19.3',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      mapLayout: ['02-F', '01-F', '15-A', '01-C', '03-D', '03-A'],
      scenarioKey: {
        monsters: ['Bandit Commander (Boss)', 'Bandit Archer', 'Living Bones', 'Living Corpse'],
        overlays: [
          { name: 'Stone Door', count: 5 },
          { name: 'Stun Trap', count: 2 },
          { name: 'Sarcophagus', count: 3 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The stench of rotting flesh grows thicker as you kick past the corpses of your foes and head deeper into the underground burial site, chasing after the thief who stole Jekserah\'s documents. Guided by the sounds of hushed conversation, you find your way through the maze of crypts and burst into a small room full of hard-faced bandits with bows at the ready.',
        'They\'re clearly guarding something. You must be in the right place.'
      ],
      initialLinks: [
        { section: '22.3', label: 'When door 1 is opened' }
      ]
    },

    '9': {
      number: 9,
      title: 'Ruinous Rift',
      mapCoord: 'G8',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 12',
      unlockedBy: '24.5',
      goals: 'The scenario is complete at the end of the tenth round. At the end of that round, read 38.2.',
      conclusionSection: '38.2',
      specialRules: [
        'Hail, represented by numbered token ⑧, begins at ⓐ, has 4+(2×L) hit points, and cannot be moved. She is an ally to you and an enemy to all monsters. Any character can lose one card from their hand or two from their discard pile to negate one source of damage to Hail. She acts at initiative 99 each round, performing Strengthen (Target all, Range 2) on each odd round and Muddle (Target all, Range 2) on each even round (positive abilities like Strengthen only target allies by default and negative abilities like Muddle only target enemies by default). If Hail is killed, the scenario is lost.',
        'Shuffle numbered tokens ①–⑦ face-down. At the start of each round, flip over one of these tokens. From the third round onward, flip over two tokens instead of one. These tokens determine which demons are spawned that round. ① spawns a Chaos Demon, ② a Flame Demon, ③ a Frost Demon, ④ a Wind Demon, ⑤ an Earth Demon, ⑥ a Sun Demon, and ⑦ a Night Demon. If you ever need to flip a token and there are none remaining face-down, first flip over all face-up tokens and shuffle them face-down.',
        'The first monster spawned is at ⓑ, then ⓒ, then ⓓ, and then ⓔ. Repeat this cycle in the same order for all spawns afterwards. All spawns are normal for two characters, each second spawn is elite for three characters, and all spawns are elite for four characters.'
      ],
      mapLayout: ['15-A'],
      scenarioKey: {
        monsters: ['Chaos Demon', 'Earth Demon', 'Flame Demon', 'Frost Demon', 'Night Demon', 'Sun Demon', 'Wind Demon'],
        overlays: [
          { name: 'Altar', count: 1 }
        ]
      },
      introduction: [
        'Now that you have the power to close demonic rifts, Spymaster Argeise has asked you to return to the crypt where you first encountered the cultists of the Gloom and neutralize the portal there. You set off with Hail in tow to make the region a safer place.',
        '"I didn\'t realize how much I missed this \'not-being-in-Gloomhaven\' thing," the enchanter says. "The city is necessary for my studies, but it\'s nice to see the world outside those walls again." She smiles at a passing Orchid farmer organizing what look like colorful, glowing lanterns.',
        'Her cheery demeanor remains until you arrive at the crypt. You half expect the place to be infested with more cultists and demons, but the stone halls are as silent as when you left them last. You enter the main chamber, where the giant rift still hovers above the altar to the Gloom.',
        '"Well, you certainly weren\'t kidding," Hail exclaims. "This thing is a beauty!" She tosses a rock through the portal. "That stability—very impressive. And, wow, that\'s a properly corrupted rift..." She shakes her head with professional respect. "Anything that comes through there is going to get seriously messed up. These cultists knew what they were doing!"',
        'She shakes out of it and looks at you with a bit of guilt. "I mean...yeah, let\'s close this thing."',
        '"I\'m pretty sure I know what to do," she says, "but whatever\'s on the other side won\'t be happy about it, and if any demons show up, I can\'t help fight them," Hail warns. "I have to focus on the rift while I neutralize its energy. So, you know, please don\'t let anything kill me." She raises the orb above her head and plunges her other arm into the rift.'
      ],
      initialLinks: []
    }
  });
})();
