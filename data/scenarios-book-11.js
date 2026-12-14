/**
 * Ex Cineribus — Modular Scenario Book Batch 11 (Pages 54–59: Scenarios 45–49)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (45.webp, 46.webp, 47.webp, 47-1.webp, 48.webp,
 * 48-1.webp, 49.webp) and cross-checked against XHAVEN_GH2 combat rosters and
 * room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '45': {
      number: 45,
      title: 'Plane of Night',
      mapCoord: 'P3',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 54',
      unlockedBy: '64.4 or 90.1',
      goals: 'The scenario is complete when the Rock Column ⓐ has been destroyed. At the end of that round, read 84.2.',
      conclusionSection: '84.2',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      specialRules: [
        'At the start of each round, infuse Dark.'
      ],
      mapLayout: ['07-C', '11-B', '13-C'],
      scenarioKey: {
        monsters: ['Black Imp', 'Deep Terror', 'Night Demon'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Damage and Curse Trap', count: 6 },
          { name: 'Stalagmites', count: 5 },
          { name: 'Rock Column (Objective)', count: 1 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The Eye of the Elements sits on a rickety workbench in the Crooked Bone, its multicolored smoke swirling in a hypnotic pattern.',
        'Hail rubs her hands together. "There was a time when I thought really hard about turning you inside out. Now I can honestly say that I\'m glad I didn\'t."',
        'You suppose that\'s the closest thing to a compliment that Hail can give.',
        'The Aesther begins pacing, clearly excited to share the results of her research. "So, we know that this," she continues, pointing to the Eye, "is connected to the Gloom." "Or, actually, as we discovered, it connects the Gloom to its master through a self-contained interplanar rift, so all we need to do is cut the chain!"',
        'Her hand disappears above her head, then re-emerges holding an enchanted censer made of a dull orange metal. The Eye of the Elements glows brighter in response. "I had this built as a vessel for the Eye," she says with pride.',
        '"With this, we can break the Eye\'s attunement to the Plane of Night, severing the connection that empowers the Gloom. And, thanks to your insatiable appetite for violence, we know how to perform the ritual that will do it."',
        'Another compliment—you almost blush.',
        '"But here\'s the bad news," Hail says, "We can\'t cut the link from here. We have to go to the source of the connection itself, which means...you\'re going into the Eye."',
        'She picks up the Eye of the Elements and eases it into the enchanted censer. Dark purple smoke pours from the censer and surrounds your bodies. "I\'m so jealous," Hail\'s voice fades. "But I need to stay here to keep the portal open. You do NOT want this to be a one-way trip."',
        'The darkness overtakes you, and suddenly you\'re somewhere else, completely blind in the intense shadows of this new plane. Your vision slowly adjusts to the darkness, and you make out features in your surroundings one by one: You\'re in a cave. Thick black slime covers the walls. And there are demons—so many demons.'
      ],
      initialLinks: [
        { section: '93.3', label: 'When door 1 is opened' }
      ]
    },

    '46': {
      number: 46,
      title: 'Doom Trench',
      mapCoord: 'G18',
      location: 'Misty Sea',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 55',
      unlockedBy: '84.2',
      requirements: [
        'Into the Depths (Global).'
      ],
      goals: 'The scenario is complete when all characters have escaped. At the end of that round, read 33.2.',
      conclusionSection: '33.2',
      scenarioEffects: [
        'Each character gains Curse and adds one -1 card to their attack modifier deck.'
      ],
      specialRules: [
        'If any character becomes exhausted, the scenario is lost.',
        'At the start of the scenario, if you have one of the following global achievements, spawn the appropriate monster in an empty starting hex. This monster is an ally to you and an enemy to all other monsters.',
        'City Rule: Demons - Spawn one normal Frost Demon.',
        'City Rule: Merchants - Spawn one normal Living Corpse.',
        'City Rule: Military - Spawn one normal City Archer.',
        'At the start of each allied monster\'s turn, if there are no enemies on the map and there is a closed door, you may have that monster perform Move +0 toward any hex adjacent to the closed door instead of its normal turn.'
      ],
      mapLayout: ['12-C', '11-B', '09-C'],
      scenarioKey: {
        monsters: ['City Archer (Military Ally)', 'Frost Demon (Demons Ally)', 'Living Corpse (Merchants Ally)', 'Deep Terror', 'Harrower Infester', 'Lurker Soldier'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Damage and Wound Trap', count: 5 },
          { name: 'Stalagmites', count: 5 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'Hail\'s map leads you out to the middle of the Misty Sea on a rickety sailboat under the command of a sea-wizened Inox captain. When you arrive at the coordinates, the captain ties a weight to a rope and drops it overboard. You watch as the sounding line\'s coils shrink faster and faster, disappearing almost entirely before the weight finally hits bottom and the line goes slack.',
        '"It\'s deep," the Inox says, flatly. "Best take the bell." She gestures toward the back of the boat, where a rusty diving bell hangs from an equally corroded reel of chain.',
        'You clamber to the back, and the captain releases the chain with a loud KER-CHUNK, plunging the bell into the water. Before long, you see it hit the bottom and prepare the belts made for you by Tilway, an inventor at the University. They are built to let you see and move through water as if through air, but the enchantments are limited. "Short swims only," the artificer had warned, "or you\'ll get stuck."',
        'You take one last breath and dive into the cold water. Luckily, Hail\'s calculations were precise—you immediately sense a dark energy flowing from a nearby fissure in the rock. You zoom through the opening, which leads up into a dark cavern full of stagnant air.',
        'You\'re impressed with the belts, but as you haul yourselves out of the water, you realize you don\'t have time to admire Tilway\'s craftsmanship. Clawed figures emerge from behind mold-covered boulders, and it\'s all you can do to scramble to your feet as they attack.'
      ],
      initialLinks: [
        { section: '27.2', label: 'When door 1 is opened' }
      ]
    },

    '47': {
      number: 47,
      title: 'Slave Pens',
      mapCoord: 'G2',
      location: 'Dagger Forest',
      complexity: '2/3',
      designer: 'Isaac Childres',
      sourcePage: 'Pages 56–57',
      unlockedBy: '84.2',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 24.4.',
      conclusionSection: '24.4',
      scenarioEffects: [
        'Each character adds one -1 card to their attack modifier deck.'
      ],
      specialRules: [
        'The Orchid ⓐ, represented by a numbered token, has 6+3×L hit points and is an ally to you and your allies and an enemy to all other monsters. Any character can lose one card from their hand or two from their discard pile to negate one source of damage to the Orchid. He acts at initiative 40 each round and performs Move 3; Attack 3 following normal monster focus rules. If he cannot find a focus, he will instead move towards and attempt to open the next closed door. If the Orchid dies, the scenario is lost.',
        'At the start of the scenario, if you have one of the following global achievements, spawn the appropriate monster in an empty starting hex. This monster is an ally to you and your allies and an enemy to all other monsters.',
        'City Rule: Demons - Spawn one normal Earth Demon.',
        'City Rule: Merchants - Spawn one normal Living Corpse.',
        'City Rule: Military - Spawn one normal City Archer.',
        'At the start of each allied monster\'s turn, if there are no enemies on the map and there is a closed door, you may have that monster perform Move +0 toward any hex adjacent to the closed door instead of its normal turn.'
      ],
      mapLayout: ['03-C', '01-B', '15-B', '09-D', '04-B'],
      scenarioKey: {
        monsters: ['City Archer (Military Ally)', 'Earth Demon (Demons Ally)', 'Living Corpse (Merchants Ally)', 'Inox Archer', 'Inox Guard', 'Inox Priest', 'Stone Construct'],
        overlays: [
          { name: 'Light Fog', count: 3 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Trap', count: 5 },
          { name: 'Stump', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        '"This section of the Dagger Forest is a maze of thorns and angry spirits," Hail says, pointing on the map to one of the places where you pinpointed the Gloom\'s corruption. "You\'ll never make it there without a guide—someone who knows every bramble in the woods. One of the nearby Orchid villages might be able to help."',
        'When you arrive at the settlement, however, you realize the Orchids won\'t be able to help at all. The village is a scene of massacre and devastation: burnt-out cottages smolder alongside Orchid corpses, their crystalline bodies shattered in the mud.',
        'Spymaster Argeise had heard reports of increased Inox aggression in the region, and this confirms the rumor—there\'s no doubt that an Inox raiding party is responsible for this destruction.',
        'Luckily, Inox don\'t feel a particular need to cover their tracks. You follow their trail deeper into the woods, where you find a labor camp. Groups of ragged slaves hammer weapons and armor under the command of Inox guards. Others heave logs through a sawmill, constructing catapults and other machines of destruction. It seems like the slaughter in the Orchid village was just the beginning of a larger campaign—the Inox are going to war.',
        'The camp isn\'t well guarded from intruders, and after eliminating a few key lookouts, you\'re able to slip into the slave pens and free one of the Orchids.',
        '"Thank you," he whispers. "Now it\'s my turn to spill blood." The Orchid sneaks over to a guard\'s corpse and picks up a blade. You try to hold him back—attacking the Inox head-on is suicide—but he throws your arm off.',
        '"You can help me if you want. Either way, I must bring death to these murderers. And then, if we survive," the slave says grimly, "I\'ll lead you into the forest." With that, he gives a howl of rage and rushes toward a group of slavers. If you want a guide, you\'re going to have to keep him alive.'
      ],
      initialLinks: [
        { section: '55.1', label: 'When door 1 is opened' }
      ]
    },

    '48': {
      number: 48,
      title: 'Treacherous Divide',
      mapCoord: 'B11',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres, Drew Penn',
      sourcePage: 'Pages 57–58',
      unlockedBy: '84.2',
      goals: 'The scenario is complete when all enemies in it are dead and altar ⓒ has been destroyed. At the end of that round, read 28.4.',
      conclusionSection: '28.4',
      scenarioEffects: [
        'Each character gains Muddle and adds one -1 card to their attack modifier deck.'
      ],
      specialRules: [
        'At the start of each round, if altar ⓒ has not been destroyed, infuse Ice.',
        'At the start of the scenario, if you have one of the following global achievements, spawn the appropriate monster in an empty starting hex. This monster is an ally to you and an enemy to all other monsters.',
        'City Rule: Demons - Spawn one normal Wind Demon.',
        'City Rule: Merchants - Spawn one normal Living Corpse.',
        'City Rule: Military - Spawn one normal City Guard.',
        'At the start of each allied monster\'s turn, if there are no enemies on the map and there is a closed door, you may have that monster perform Move +0 toward any hex adjacent to the closed door instead of its normal turn.'
      ],
      mapLayout: ['04-D', '09-A', '09-C'],
      scenarioKey: {
        monsters: ['City Guard (Military Ally)', 'Wind Demon (Demons Ally)', 'Living Corpse (Merchants Ally)', 'Cave Bear', 'Cultist', 'Frost Demon', 'Living Bones', 'Spitting Drake'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Corridor', count: 1 },
          { name: 'Damage and Immobilize Trap', count: 3 },
          { name: 'Boulder', count: 4 },
          { name: 'Altar (Objective)', count: 1 },
          { name: 'Dark Pit', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You climb the frozen passes of the Copperneck Mountains, lamenting that every location to which Hail has sent you is the most unforgiving, inhospitable place imaginable. As you near the base of the mountain you seek, you look up at the larger of its two peaks.',
        'The spire is hopelessly daunting; there\'s no way to scale it directly. Luckily, the mountain\'s secondary peak has a much more gradual incline. You begin your ascent, hoping to find a route over to the main peak once you get higher.',
        'As you near the mountain\'s shoulder, a blizzard suddenly whips around you. Your vision doesn\'t fully succumb to the snow, but it\'s close. You shield your eyes and see a narrow bridge joining the two peaks. It swings ominously in the wind, each side threatening a sheer drop to an icy death. Still, it\'s better than trying to jump across.',
        'As you approach, though, you find that you\'re not alone up here. Figures in dark robes and demons made of ice appear on the other side of the divide.',
        '"You are not welcome here," a wicked human voice booms over the driving snow. "All that awaits you is the embrace of death."',
        'You curse and get ready to take the bridge by force—you\'re determined to make sure death embraces someone else.'
      ],
      initialLinks: [
        { section: '75.2', label: 'When the first character enters tile 09-A' }
      ]
    },

    '49': {
      number: 49,
      title: 'Tribal Assault',
      mapCoord: 'F3',
      location: 'Dagger Forest',
      complexity: '3/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 59',
      unlockedBy: '24.4',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 69.2.',
      conclusionSection: '69.2',
      scenarioEffects: [
        'Each character adds one -1 card to their attack modifier deck.'
      ],
      specialRules: [
        'Redthorn ⓒ, represented by a numbered token, has 6+(3×L) hit points. He is an ally to you and your allies and an enemy to all monsters. He acts at initiative 40 each round, performing Move 3; Attack 3 (Range 3).',
        'The captive Orchids ⓐ have 4+(2×L) hit points. They are allies to you and your allies and enemies to all monsters. They take their turns at initiative 99 each round but perform no actions. Any character may lose one card from their hand or two from their discard pile to negate one source of damage to Redthorn or a captive Orchid. If Redthorn or a captive Orchid is killed, the scenario is lost.',
        'Whenever a character ends their turn adjacent to Redthorn or a captive Orchid, that character may discard a card from their hand to remove Wound from that ally. During their turns, any character adjacent to a captive Orchid may forgo an action (discarding the card instead) to free the captive, immediately removing them from the map. For each captive freed, Redthorn adds +1 Attack to all his attacks. If you would place a captive Orchid but have no ⓐ tokens remaining, use ⓑ tokens instead.'
      ],
      mapLayout: ['02-G', '02-E', '13-B', '15-B', '02-B'],
      scenarioKey: {
        monsters: ['Hound', 'Inox Archer', 'Inox Guard', 'Inox Priest'],
        overlays: [
          { name: 'Light Fog', count: 1 },
          { name: 'Wooden Door', count: 2 },
          { name: 'Large Corridor', count: 1 },
          { name: 'Corridor', count: 1 },
          { name: 'Damage and Wound Trap', count: 4 },
          { name: 'Tree', count: 1 },
          { name: 'Table', count: 1 },
          { name: 'Bush', count: 3 },
          { name: 'Cabinet', count: 2 }
        ]
      },
      introduction: [
        'Redthorn guides you from the ruined slaver camp into the dense thicket of the Dagger Forest. He\'s weary from battle and forced labor, but his fury drives him onward.',
        '"Once my people were locked in cages, the Inox chieftain led more raiders into the forest. There\'s another Orchid village not too far from here. It\'s well hidden, but I fear the worst."',
        'He moves through the underbrush with effortless speed, his face painted with the blood of his captors. "The Inox and Orchids used to live in relative harmony here. We weren\'t friendly, but we left each other alone.',
        '"But then the Inox attempted to claim the entire forest, driving out our hunters and murdering Orchids in our own settlements. I don\'t know what caused the change, but when their chieftain killed my family..." He chokes with rage. "They\'ve become monsters. Our only course is to exterminate them."',
        'Redthorn falls silent and points through the trees. You see the buildings hidden in the foliage... as well as the horned figures rushing toward them. The Inox have already begun their raid. An unarmed villager falls to his knees as the Inox chieftain raises her sword—but she cries out in pain as Redthorn\'s arrow buries itself in her shoulder.',
        'You burst from the bushes as the raiders change direction and charge toward you. "Come, then," Redthorn cries, drawing a blade, "and embrace your doom."'
      ],
      initialLinks: [
        { section: '78.1', label: 'When door 1 is opened' },
        { section: '13.3', label: 'When door 2 is opened' },
        { section: '103.2', label: 'When door 3 is opened' }
      ]
    }
  });
})();
