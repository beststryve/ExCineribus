/**
 * Ex Cineribus — Modular Scenario Book Batch 01 (Pages 3–7: Intro & Scenarios 1–4)
 *
 * Verbatim Gloomhaven 2nd Edition Scenario Book pages extracted directly from
 * user-uploaded pages (0.webp, 1.webp, 2.webp, 3.jpg, 4.webp) and cross-checked
 * against XHAVEN_GH2 combat rosters and room section triggers.
 */
(function () {
  if (!window.ScenarioDB || typeof window.ScenarioDB.registerScenarios !== 'function') return;

  window.ScenarioDB.registerScenarios({
    '0': {
      number: 0,
      title: 'Welcome to Gloomhaven',
      category: 'Introduction',
      sourcePage: 'Page 3',
      unlockedBy: 'Campaign Start',
      introduction: [
        'The Sleeping Lion Inn isn\'t in a "nice" part of Gloomhaven. Or a "good" part of Gloomhaven. And definitely not a "safe" part of Gloomhaven. It\'s a rough-hewn pub—a favorite of low-life merchants, brigands, and mercenaries like yourselves. Still, it\'s your favorite haunt; the staff there don\'t mind the sweat and filth that comes with your lifestyle, and it\'s a good place to meet clients looking to hire some muscle.',
        'So, when Jekserah, a Valrath woman wearing a red cloak and enough gold jewelry to keep you fed for a decade, approaches you in the Sleeping Lion and offers to pay you to track down a group of thieves outside of town...Well, it seems like as good an excuse as any to sober up and start paying off your tab.',
        '"They\'re pests on the road," says the sharp-toothed merchant, her tail whipping about in agitation. "I like the road, it\'s where my money comes from." She drops her smile. "Exterminate the pests on my road."',
        'You head out to the dank alleys of the Boiler\'s District, prepared to crack some lowlife skulls until someone gives up the location of the thieves\' hideout. Surprisingly, though, your tip comes from a human wearing a crisp yellow uniform that identifies them as a high-ranking member of Gloomhaven\'s military.',
        '"First Shield Nithran Harmon, Guard Commander," they say. "Listen—we\'ve been tracking that gang of bandits for some time. I didn\'t consider them a problem before, but they\'re growing bolder, and I have to do something.',
        '"I can\'t spare any soldiers to hunt them, but I can tell you where they are. If you put those thieves down, the city of Gloomhaven will pay you for the trouble."',
        'You clasp the Guard Commander\'s hand and make the deal. It\'s the first rule of mercenary work: Do the job and get paid...but if you can, get paid twice. After all, everyone needs to eat.'
      ],
      rewards: [
        { type: 'New Scenario', scenarioNumber: 1, label: 'New Scenario: Bandit Camp (1)' }
      ]
    },

    '1': {
      number: 1,
      title: 'Bandit Camp',
      mapCoord: 'H5',
      location: 'Dagger Forest',
      complexity: '1/3',
      designer: 'Drew Penn',
      sourcePage: 'Page 4',
      unlockedBy: 'Scenario Book introduction',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 17.5.',
      conclusionSection: '17.5',
      mapLayout: ['07-A', '04-B', '03-C'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'Bandit Scout'],
        overlays: [
          { name: 'Light Fog', count: 2 },
          { name: 'Trap', count: 3 },
          { name: 'Tree', count: 2 },
          { name: 'Bush', count: 4 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'The bandits weren\'t hard to track. Thieves with money become careless.',
        'Loud shouts and drinking songs echo through the woods as you approach the site that First Shield Harmon showed you on the map. Peering over a ridge, you see a drunken celebration in a makeshift camp. The bandits laugh together as they dig through chests of finery; they\'ve clearly just returned from a raid on a merchant\'s caravan.',
        'One bandit giggles as he throws a silk robe over his shoulders, sashaying theatrically around the campfire. "Ooh, please don\'t kill us," he mewls in a high-pitched mockery of a White Oak accent.',
        '"You can take anything you want, please just—AAAGGHH!" He pretends to stab himself with his dagger, falling to the ground as the gathered thieves erupt in laughter.',
        'As you watch the ghoulish performance, a bandit steps out from behind a tree right next to you and shouts in surprise. "Hey! INTRUDERS!" There goes your ambush.',
        'The other brigands drop their loot and rush to your hiding spot. One of the older bandits draws a knife and laughs. "Well, well. It ain\'t every day we get people stupid enough to hand-deliver their valuables to us."',
        'Joke\'s on them. If you had any valuables, you wouldn\'t be here in the first place.'
      ],
      initialLinks: [
        { section: '11.1', label: 'When door 1 is opened' }
      ]
    },

    '2': {
      number: 2,
      title: 'Ruinous Crypt',
      mapCoord: 'G7',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 5',
      unlockedBy: '17.5',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 20.4.',
      conclusionSection: '20.4',
      specialRules: [
        'Do not set up the Cultist monster ability card deck as normal but instead remove all the cards other than the two 63 initiative "Dark Ritual" cards for the scenario.'
      ],
      mapLayout: ['02-F', '12-A', '15-A', '12-D'],
      scenarioKey: {
        monsters: ['Cultist', 'Earth Demon', 'Frost Demon', 'Living Bones', 'Night Demon'],
        overlays: [
          { name: 'Stone Door', count: 2 },
          { name: 'Large Corridor', count: 2 },
          { name: 'Corridor', count: 1 },
          { name: 'Trap', count: 4 },
          { name: 'Rubble', count: 6 },
          { name: 'Altar', count: 1 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        '"I don\'t like this," First Shield Harmon growls as they examine the ledger you retrieved from the bandits\' camp. "I thought these thieves were just harassing merchants...but it looks like there\'s more at play."',
        'Harmon looks up as a Quatryl wearing a dark-blue cloak enters the room. "Ah, perfect. Mercenaries, this is Argeise Gantry, Spymaster for Gloomhaven\'s military."',
        '"Hey there," Argeise waves casually, then addresses the First Shield. "Guard Commander, my network has confirmed one group paying for information on the military from within the city, and a second group from outside the walls—but we don\'t know much about either yet. If we have the resources, I recommend we investigate both at the same time."',
        '"Agreed," Harmon says. "Mercenaries, look into the group outside the city. Argeise and I will follow up here. Dismissed."',
        'Following intelligence from Argeise\'s spies, you travel north along the Still River and eventually stumble onto an ancient crypt.',
        'You push through the rotten door, and the sight before you is both wondrous and horrifying: cultists in hooded robes are performing ritual incantations in front of a black, gaping hole in reality. They continue their eerie chant as they turn toward you.',
        'The one closest to the door draws a dagger. "Who are you to disrupt the work of the Gloom?" he shrieks as the other cultists raise their arms, "Our master will devour your souls!" With that, an inky fog spills forth from the void and coalesces into nightmarish creatures full of teeth and claws.',
        'You\'re paralyzed with fear, but, somehow, your hands still find your weapons. You don\'t know what this "Gloom" is, but you don\'t plan to let it eat your soul today.'
      ],
      initialLinks: [
        { section: '16.1', label: 'When door 1 is opened' },
        { section: '18.2', label: 'When door 2 is opened' }
      ]
    },

    '3': {
      number: 3,
      title: 'Frozen Hollow',
      mapCoord: 'D11',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 6',
      unlockedBy: '20.4',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 5.3.',
      conclusionSection: '5.3',
      mapLayout: ['12-B', '12-C', '10-C'],
      scenarioKey: {
        monsters: ['Frost Demon', 'Hound', 'Living Spirit'],
        overlays: [
          { name: 'Dark Fog', count: 2 },
          { name: 'Trap', count: 2 },
          { name: 'Large Boulder', count: 2 },
          { name: 'Rock Column', count: 6 },
          { name: 'Stalagmites', count: 2 },
          { name: 'Treasure', count: 1 }
        ]
      },
      introduction: [
        'You stand before the Crooked Bone—a derelict tavern on the edge of the Sinking Market—where you were told a "magic ghost" lived who might be able to help you learn more about the strange elemental rift you discovered in the cultists\' lair.',
        'As the door creaks open, you see that the tavern has been converted into a messy library full of rickety shelves and stacks of notebooks. You step in to get a closer look, but a sharp voice stops you. "The tavern\'s closed, in case you can\'t tell."',
        'A translucent figure descends a ladder near the back of the room. You realize this isn\'t a ghost, as you\'d been told, but an Aesther—an exceedingly rare but very-much-alive being whose body and mind are split across multiple planes of existence.',
        '"My name is Hail," she says. "I\'m a researcher, not a barkeep. If you want ale, I suggest you go elsewhere. In fact, I suggest that either way."',
        'You stand there in awkward silence. Hail looks confused. "Did you...need something else?"',
        'You share your tale of horror, explaining your discovery of the rift created by cultists in the name of the "Gloom."',
        'The Aesther freezes for a moment...then bursts into a mocking laugh. "OOH, please save us from the Gloom, oh great, all-knowing Aesther," she cries, throwing her hands in the air, "Then from the Malaise, and after that, help us with the Doldrums and the Guilt of Not Visiting Our Mothers as Often as We Should!"',
        'She waves you away. "Bah, leave me in peace."',
        'You turn to go, grumbling about your wasted time, but she shouts after you as you reach the door. "Ugh, fine. I\'ll help you." When you look back, Hail is already rifling through stacks of books. "It sounds like that portal you found could be corrupted, which means you shouldn\'t even get close without...without...Ah-HAH!" She produces a scroll and spreads it on a table.',
        '"Okay, here. This text mentions an orb that can amplify its bearers\' elemental abilities," she says, "so it should at least stop you from getting sucked into a corrupted rift."',
        '"Go get it, bring it back here," the Aesther calls, already turning away, "and then I\'ll see what I can do about your \'Gloom\' problem." She laughs again, but you could swear you heard a tremor in her voice.',
        'Her directions aren\'t easy to follow through the piling snow drifts of the Copperneck Mountains, but you eventually find the opening to a dark, narrow stonework tunnel—someone carved this, you\'re certain, though clearly it was long ago. You duck in to take shelter from the snow, and notice wolf tracks leading deeper in. It\'s not a good sign, but you\'re definitely not going back out into that blizzard. You light your torches and enter.'
      ],
      initialLinks: [
        { section: '23.1', label: 'When door 1 is opened' }
      ]
    },

    '4': {
      number: 4,
      title: 'Crypt of the Damned',
      mapCoord: 'E11',
      location: 'Copperneck Mountains',
      complexity: '1/3',
      designer: 'Isaac Childres',
      sourcePage: 'Page 7',
      unlockedBy: '5.3',
      goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 7.4.',
      conclusionSection: '7.4',
      mapLayout: ['05-A', '07-B', '03-A', '15-A'],
      scenarioKey: {
        monsters: ['Bandit Archer', 'Cultist', 'Earth Demon', 'Living Bones', 'Wind Demon'],
        overlays: [
          { name: 'Stone Door', count: 3 },
          { name: 'Trap', count: 5 },
          { name: 'Stone Pillar', count: 3 },
          { name: 'Treasure', count: 2 }
        ]
      },
      introduction: [
        'You follow the invitation to a secret meeting in Gloomhaven\'s Mixed District, where a Savvas wearing a fine gray cloak greets you at the door to a dingy apartment. You see that both of its stony legs have been broken off, replaced with prosthetics made of a strange orange metal.',
        '"Thank you for coming," the Savvas\'s voice glides like smooth stones. "My name is Nilba. I represent a group known as The Sect." Nilba sits, an icy white core glowing in its chest. "We serve a powerful individual who, like you, is concerned about the black-robed cultists summoning demons in the wilderness."',
        'The Savvas nods with respect. "We know you killed the Gloom\'s cultists at the Still River," it says, "and we need your help.',
        '"I will be brief. More cultists gather in a crypt outside the city. They grow in power with every demon they summon. If you destroy them, you will have our gratitude."',
        'You tell the Savvas that you don\'t work for gratitude. "Of course," Nilba says with a nod. "When your task is complete, you will have both our gratitude and our gold."',
        'That\'s more like it. You make the deal and head to the coordinates Nilba provided, where you find an ancient crypt half-covered in moss and ivy. As promised, robed cultists spring an attack as soon as the rotten wooden door creaks open. This time, though, they have backup: a group of hired bandits and animated corpses.',
        '"You made a mistake coming here," a cultist snarls. You disagree...you\'re right where you want to be.'
      ],
      initialLinks: [
        { section: '26.1', label: 'When door 1 is opened' },
        { section: '30.1', label: 'When door 2 is opened' },
        { section: '28.1', label: 'When door 3 is opened' }
      ]
    }
  });
})();
