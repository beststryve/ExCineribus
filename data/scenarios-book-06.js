/**
 * Ex Cineribus — Modular Scenario Book Batch 06 (Pages 30–33: Scenarios 25–26)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (25.webp, 25-1.webp, 25-2.webp, 26.webp) and cross-checked
 * against XHAVEN_GH2 combat rosters (including 25A/25B faction variants).
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '25': {
      number: 25,
      title: 'Gloomhaven Battlements A',
      mapCoord: 'P1',
      location: 'Gloomhaven',
      complexity: '3/3',
      designer: 'Isaac Childres',
      sourcePage: 'Pages 30–32',
      unlockedBy: '45.3 or 54.1',
      xhavenVariantKeys: ['25A', '25B'],
      goals: 'Sided with Merchants: Prime Demon defeated → read 49.2. Sided with Military: Prime Demon defeated → read 61.5.',
      specialRules: [
        'If you sided with the Merchants, read Scenario Goals 1, Introduction 1, and Special Rules 1 (Page 30). If you sided with the Military, read Scenario Goals 2, Introduction 2, and Special Rules 2 (Pages 31–32).'
      ],
      mapLayout: ['13-E', '13-B', '10-B', '02-D'],
      scenarioKey: {
        monsters: ['The Prime Demon (Boss)', 'City Archer (Military)', 'City Guard (Military)', 'Cultist (Merchants)', 'Living Bones (Merchants)', 'Earth Demon', 'Flame Demon', 'Frost Demon', 'Wind Demon'],
        overlays: [
          { name: 'Large Corridor (Forest)', count: 4 },
          { name: 'Large Corridor (Stone)', count: 2 },
          { name: 'Corridor (Forest)', count: 3 },
          { name: 'Corridor (Stone)', count: 1 },
          { name: 'Damage and Stun Trap', count: 5 },
          { name: 'Stairs', count: 2 },
          { name: 'Stone Pillar', count: 6 },
          { name: 'Wall Section', count: 4 },
          { name: 'Stone Door', count: 1 }
        ]
      },
      variants: [
        {
          id: 'merchants',
          label: 'Path 1 — Sided with the Merchants (Page 30)',
          goals: 'The scenario is complete when the Prime Demon is defeated. At the end of that round, read 49.2.',
          introduction: [
            '"Hear me, mortals of Gloomhaven!" An enormous demon calls with a voice like wretched thunder. The creature\'s four legs end in sharp hooves and it carries a wicked trident in its hand. Most terrifying of all, though, are the hundreds of elemental demons that swarm over each other, hungrily awaiting the command to attack.',
            '"You need not die this day," the creature rumbles. "Surrender, open your gates, and you may yet live."',
            'You glance at Jekserah\'s undead soldiers, which line the battlements. They\'re not likely to submit to the demon\'s threats, but some of the human mercenaries shake with fear.',
            'Jekserah produces an enchanted bullhorn. "And I\'m meant to take the word of a demon?"',
            'The monster\'s terrible voice needs no bullhorn. "Out of mercy, I give you one last chance before you embrace your own deaths," it calls. "We will not kill any who drop their weapons now. Yet we will breach your walls—the number of mortal lives that costs is yours to choose."',
            'Jekserah winks at you and gestures to her undead army. "I don\'t think it will cost many mortal lives at all." She raises the bullhorn. "Come and prove it, then," Jekserah cries to the demons, her hands glowing bright with necromantic energy.',
            'Even from this distance, you see the demon\'s evil smile. "Very well, then. Your fate is cast."',
            'With a single gesture, the monster lets loose his demonic army, and the torrential wave of fire, ice, and claws crashes toward Gloomhaven.'
          ],
          specialRules: [
            'At the start of the scenario, spawn the following monsters at the listed locations based on character count — Two Characters: ⓔ and ⓕ One normal Living Bones, ⓖ One elite Cultist | Three Characters: ⓔ and ⓕ One normal Living Bones, ⓖ One elite Cultist, ⓗ One normal Living Bones | Four Characters: ⓔ and ⓕ One normal Living Bones, ⓖ One elite Cultist, ⓗ One elite Living Bones.',
            'All Living Bones and Cultists are allies to you and your allies and enemies to all other monsters. Do not set up the Cultist monster ability card deck as normal but instead remove all the cards other than the two 63 initiative "Dark Ritual" cards for the scenario. Whenever an elite Cultist summons a Living Bones, that Living Bones is also elite.',
            'Door ① is locked and opens when it is destroyed. It has 10+(2×L) hit points. It is an ally to you and your allies and an enemy to all other monsters. You may not target it with any abilities and it does not affect line-of-sight. As long as door ① is not destroyed, all hexes adjacent to it are linked hexes for all characters, character summons, and allies.',
            'Characters occupying any hex ⓘ add +5 Range to all their ranged attack abilities.',
            'The Prime Demon will not take a turn as normal but instead will spawn one Demon at initiative 01 each round. He will spawn them in order at ⓐ, ⓑ, ⓒ, ⓓ, and then back to ⓐ. ⓐ spawns Flame Demons, ⓑ spawns Earth Demons, ⓒ spawns Frost Demons, and ⓓ spawns Wind Demons. All spawns are normal for two characters, elite each second spawn for three characters, and all elite for four characters.',
            'Whenever a demon dies, place its standee next to the map. Standees placed next to the map cannot be used again in the scenario. Until there is one standee of each of the four demon types in the scenario next to the map, the Prime Demon cannot suffer damage and will not be focused. If there are ever 20 demon standees next to the map, the Prime Demon is defeated (you may also defeat the Prime Demon by reducing his hit point value to 0).'
          ]
        },
        {
          id: 'military',
          label: 'Path 2 — Sided with the Military (Pages 31–32)',
          goals: 'The scenario is complete when the Prime Demon is defeated. At the end of that round, read 61.5.',
          introduction: [
            '"Hear me, mortals of Gloomhaven!" A monstrous demon calls with a voice like wretched thunder. The terrifying creature\'s four legs end in sharp hooves and its gigantic clawed hand carries a cruel trident. Most terrifying of all, though, are the hundreds of elemental demons that swarm over each other, hungrily awaiting the command to attack.',
            '"You need not die this day," the Prime Demon rumbles. "Surrender, drop your weapons, open your gates, and you may yet live."',
            'You glance at the soldiers lining the battlements. Some shake with fear, but not one of them breaks rank—these are the Shields of Gloomhaven, and even in the face of terror, they stand ready to die in defense of their city.',
            'First Shield Harmon steps forward and raises an enchanted bullhorn.',
            '"Take your demons and go, monster," they command. "The walls of Gloomhaven have repelled your kind for centuries, and they will do so again today." The dirt field boils beneath the restless army of demons.',
            '"Out of mercy, I give you one final chance before you embrace your own deaths," the Prime Demon\'s terrible voice needs no bullhorn. "Those who submit to me will meet no harm. Yet I will breach your walls—the number of mortal lives that costs is yours to choose."',
            '"Come and prove it, then," Harmon mutters, then shouts to the defenders on the wall. "Archers, READY!"',
            'Even from this distance, you see the Prime Demon\'s smile. "Very well, then. Your fate is cast."',
            'With a single gesture, the monster lets loose his demonic army, and a torrential wave of fire, claws, and ice crashes toward Gloomhaven\'s walls.'
          ],
          specialRules: [
            'At the start of the scenario, spawn the following monsters at the listed locations based on character count — Two Characters: ⓓ One normal Frost Demon, ⓕ One normal City Guard, ⓖ One elite City Guard, Any one ⓘ One normal City Archer | Three Characters: ⓓ One normal Frost Demon, ⓔ and ⓕ One normal City Guard, ⓖ One elite City Guard, ⓗ One normal City Guard, Any one ⓘ One normal City Archer | Four Characters: ⓐ One normal Flame Demon, ⓑ One normal Earth Demon, ⓔ and ⓕ One normal City Guard, ⓖ One elite City Guard, Any two ⓘ One normal City Archer.',
            'All City Archers and City Guards are allies to you and your allies and enemies to all other monsters.',
            'Door ① is locked and opens when it is destroyed. It has 10+(2×L) hit points. It is an ally to you and your allies and an enemy to all other monsters. You may not target it with any abilities and it does not affect line-of-sight. As long as door ① is not destroyed, all hexes adjacent to it are linked hexes for all characters, character summons, and allies.',
            'Characters and City Archers occupying any hex ⓘ add +5 Range to all their ranged attack abilities.',
            'The Prime Demon will not take a turn as normal but instead will spawn one Demon at initiative 01 each round. He will spawn them in order at ⓐ, ⓑ, ⓒ, ⓓ, and then back to ⓐ. ⓐ spawns Flame Demons, ⓑ spawns Earth Demons, ⓒ spawns Frost Demons and ⓓ spawns Wind Demons. All spawns are normal for two characters, elite each second spawn for three characters, and all elite for four characters.',
            'Whenever a demon dies, place its standee next to the map. Standees placed next to the map cannot be used again in the scenario. Until there is one standee of each of the four demon types in the scenario next to the map, the Prime Demon cannot suffer damage and will not be focused. If there are ever 20 demon standees next to the map, the Prime Demon is defeated (you may also defeat the Prime Demon by reducing his hit point value to 0).'
          ]
        }
      ],
      initialLinks: []
    },

    '26': {
      number: 26,
      title: 'Gloomhaven Battlements B',
      mapCoord: 'P1',
      location: 'Gloomhaven',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 33',
      unlockedBy: '133.5',
      goals: 'The scenario is complete when First Shield Harmon is defeated. At the end of that round, read 12.4.',
      conclusionSection: '12.4',
      specialRules: [
        'All Frost Demons and Wind Demons are allies to you and your allies and enemies to all other monsters.',
        'Door ① is locked and opens when it is destroyed. It has (6+L)×C hit points. It is an enemy to you and your allies and an ally to all other monsters.'
      ],
      mapLayout: ['13-E', '13-B', '10-B', '02-D'],
      scenarioKey: {
        monsters: ['First Shield Harmon (Boss)', 'Ancient Artillery', 'City Archer', 'City Guard', 'Frost Demon', 'Wind Demon'],
        overlays: [
          { name: 'Large Corridor (Forest)', count: 4 },
          { name: 'Large Corridor (Stone)', count: 2 },
          { name: 'Corridor (Forest)', count: 3 },
          { name: 'Corridor (Stone)', count: 1 },
          { name: 'Damage and Stun Trap', count: 5 },
          { name: 'Stairs', count: 2 },
          { name: 'Wall Section', count: 4 },
          { name: 'Stone Pillar', count: 6 },
          { name: 'Stone Door', count: 1 }
        ]
      },
      introduction: [
        '"Hear me, mortals of Gloomhaven!" The Prime Demon thunders. The echo rushes back from Gloomhaven\'s mighty wall. You stand outside the Old River Gate amidst thousands of elemental demons, awaiting Ka\'athrash\'s command.',
        '"You need not die this day," the Prime Demon pronounces. "Drop your weapons, open your gates, and you shall be spared."',
        'First Shield Harmon steps forward to the top of the battlements and raises an enchanted bullhorn.',
        '"Take your demons and go, monster," Harmon\'s voice rings like a morning bell. "The walls of Gloomhaven have repelled your kind for centuries, and they will do so again today." The soldiers lining the battlements stand, unflinching.',
        '"Out of mercy, I give you one last chance before you embrace your own deaths." The Prime Demon\'s terrible voice needs no bullhorn. "Those who submit to me will meet no harm. Yet I will breach your walls—the number of mortal lives that costs is yours to choose."',
        'The demon\'s echoes die out in the long silence that follows. Even from this distance, you feel the First Shield\'s eyes bore into you as they give the order: "Archers, READY!"',
        'Ka\'athrash nods gravely. "Very well, then. Your fate is cast."',
        'With a single gesture, the Prime Demon lets loose his army, and a cresting wave of fire, claws, and ice crashes toward Gloomhaven.'
      ],
      initialLinks: [
        { section: '32.4', label: 'When door 1 is destroyed or a character/summon moves onto 02-D, 10-B, or connecting corridor' }
      ]
    }
  });
})();
