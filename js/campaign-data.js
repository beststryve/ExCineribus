// Grounded campaign data: only facts directly observed in user-uploaded scenario images.
    const SCENARIO_DATABASE = {
  "12": {
    "id": "scenario-12",
    "number": 12,
    "mapCoord": "G3",
    "title": "Inox Encampment",
    "category": "Scenario",
    "unlockedBy": "Section 19.3",
    "complexity": "2/3",
    "designer": "Isaac Childres",
    "sourcePage": "Page 16 & Section 13.2",
    "locations": [
      "Merchant's Guild Penthouse (Gloomhaven)",
      "Inox Encampment (Dagger Forest)"
    ],
    "goals": "The scenario is complete when 5xC enemies have been killed. At the end of that round, read 13.2.",
    "figures": [
      {
        "name": "Jekserah",
        "affiliation": "The Merchant's Guild",
        "details": "Lounges on an elegant fainting couch in her Merchant's Guild penthouse, hires the party to make an example of an Inox clan in the Dagger Forest that has been ransacking Guild caravans, pays them a heavy bag of coins afterward, and hints at an even more profitable use for their services."
      }
    ],
    "summary": [
      "From an elegant fainting couch in her Merchant's Guild penthouse, Jekserah complains that Inox in the Dagger Forest have ransacked several Guild caravans over the past year while the city guards remain too busy taking bribes at the port.",
      "She singles out one especially bold clan that has gained a reputation among other Inox as heroes of the forest, and hires the party to \"cut her losses\" and make an example of them.",
      "Following Jekserah's directions into the Dagger Forest and slipping past patrols, the party finds a dense cluster of huts where heavily armed Inox\u2014wearing jade and copper flourishes\u2014work in a relaxed, chatty camp that looks more like a band of friends than typical raiders.",
      "Reminding themselves of the innocent merchant lives lost to these marauders, the party prepares to attack."
    ],
    "conclusion": {
      "section": "13.2",
      "events": [
        "The party completes its grim task as the surviving Inox flee into the forest dragging their wounded, breaking the morale of other thieving clans.",
        "Though attacking a seemingly peaceful, unprepared village feels dishonorable, Jekserah's heavy bag of coins helps ease the party's conscience; she flatly insists they were murderers and thieves and that the East Road is now safer, while muffled laughter chimes from elsewhere in her apartment.",
        "Pleased with the partnership, Jekserah muses that there may be an even more profitable use for the party's services\u2014eyeing them like a jeweler inspecting stock\u2014before signaling her bodyguards to see them out."
      ]
    },
    "rewards": [
      {
        "type": "Gold",
        "label": "Each character gains 20 gold."
      },
      {
        "type": "Reputation",
        "label": "Gain 1 The Merchant's Guild reputation.",
        "reputationChanges": [
          {
            "faction": "The Merchant's Guild",
            "delta": 1
          }
        ]
      }
    ]
  },
  "13": {
    "id": "scenario-13",
    "number": 13,
    "mapCoord": "B5",
    "title": "Icecrag Ascent",
    "category": "Scenario",
    "unlockedBy": "Section 25.4",
    "complexity": "1/3",
    "designer": "Isaac Childres",
    "sourcePage": "Page 17 & Section 18.3",
    "locations": [
      "Copperneck Mountains",
      "Icecrag Peak",
      "Allikia"
    ],
    "goals": "The scenario is complete when all characters have escaped. At the end of that round, read 18.3.",
    "figures": [
      {
        "name": "Gargantuan Drake",
        "affiliation": "Icecrag Peak (Copperneck Mountains)",
        "details": "Enormous winged drake perched atop a jagged boulder on the shoulder of Icecrag Peak. Offers to spare the party if they travel to the Savvas city of Allikia to retrieve his stolen flame gland, or dares them to climb to his lair and try to kill him."
      }
    ],
    "summary": [
      "Climbing northward into the Copperneck Mountains, the party battles worsening weather, heavy packs, and bone-chilling cold as they ascend the Icecrag\u2014wondering whether slaying a dragon is worth freezing to death.",
      "Hearing a faint screeching sound on the wind, they creep forward through flurries of snow to keep a low profile.",
      "Suddenly, growls erupt from the snowbanks ahead, and white-coated wolves are upon them before they can react."
    ],
    "conclusion": {
      "section": "18.3",
      "events": [
        "Reaching the shoulder of Icecrag Peak above the clouds, the party is confronted by an enormous winged drake perched atop a jagged boulder.",
        "Saying he has just eaten, the drake offers to spare them if they avenge him against a group of Savvas who subdued him in his sleep and removed one of his flame glands\u2014ordering them to travel to Allikia, kill as many as they can, and retrieve his stolen fire gland.",
        "He dismisses 'storybook nonsense' about dragons and princesses, daring them instead to climb to his lair where they will most assuredly die before unfolding his wings to take off."
      ]
    },
    "rewards": [
      {
        "type": "New Scenario",
        "label": "Scorched Summit (if Scenario 32 is not complete; otherwise read 51.1)",
        "scenarioNumber": 29
      },
      {
        "type": "New Scenario",
        "label": "Savvas Armory (if Scenario 32 is not complete; otherwise read 51.1)",
        "scenarioNumber": 32
      }
    ]
  }
};

    let CAMPAIGN_SCENARIOS = [
      {
        id: 'scenario-0',
        number: 0,
        title: 'Welcome to Gloomhaven',
        category: 'Introduction',
        sourcePage: 'Page 3',
        locations: [
          'The Sleeping Lion Inn (Gloomhaven)',
          "Boiler's District (Gloomhaven)"
        ],
        figures: [
          {
            name: 'Jekserah',
            affiliation: 'Merchant',
            details: 'Valrath woman wearing a red cloak and gold jewelry. Approaches the party at The Sleeping Lion Inn and offers to pay them to track down and exterminate a group of thieves ("pests on my road") outside of town.'
          },
          {
            name: 'First Shield Nithran Harmon',
            affiliation: 'Guard Commander, Gloomhaven Military',
            details: "Human wearing a crisp yellow uniform identifying them as a high-ranking member of Gloomhaven's military. Reveals the thieves' hideout location in the Boiler's District and offers payment from the city of Gloomhaven if the party puts the bandits down."
          }
        ],
        summary: [
          'At The Sleeping Lion Inn, Jekserah offers to pay the party to track down and exterminate thieves disrupting her trade on the road outside town.',
          "Heading to the alleys of the Boiler's District for leads, the party is approached by First Shield Nithran Harmon, Guard Commander, who cannot spare soldiers to hunt the bandits.",
          'Harmon reveals the bandits\' location and offers a city bounty to put them down, leaving the party contracted by two separate employers for the same job.'
        ],
        rewards: [
          {
            type: 'New Scenario',
            label: 'Bandit Camp',
            scenarioNumber: 1
          }
        ],
        conclusion: null
      },
      {
        id: 'scenario-1',
        number: 1,
        mapCoord: 'H5',
        title: 'Bandit Camp',
        category: 'Scenario',
        unlockedBy: 'Scenario Book introduction',
        complexity: '1/3',
        designer: 'Drew Penn',
        sourcePage: 'Page 4 & Page 17 (17.5)',
        locations: [
          'Dagger Forest',
          'The Sleeping Lion Inn (Gloomhaven)'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 17.5.',
        figures: [
          {
            name: 'First Shield Nithran Harmon',
            affiliation: 'Guard Commander, Gloomhaven Military',
            details: 'Showed the makeshift bandit camp site on the map; the military pays out the city reward upon the party returning to Gloomhaven.'
          },
          {
            name: 'Jekserah',
            affiliation: 'Merchant',
            details: 'Found back at The Sleeping Lion Inn. Counts out gold into a blood-red pouch and slides it across the table, remarking: "We\'ll work together again soon, I\'m sure" and "It\'s so difficult to find associates you can trust."'
          }
        ],
        summary: [
          'Following the map from First Shield Harmon into the Dagger Forest, the party finds a makeshift camp where bandits are holding a drunken celebration around chests of finery from a raided merchant\'s caravan.',
          'A lookout spots the party hiding behind a tree ("Hey! INTRUDERS!"), ruining the ambush as the brigands rush them.'
        ],
        conclusion: {
          section: '17.5',
          events: [
            'In the main tent, no valuables remain, but the party finds a rusty lockbox containing empty red coin pouches and a thieves\' ledger.',
            'The ledger reveals two clients paying the bandits for regular updates on the comings and goings of Gloomhaven\'s military: one inside Gloomhaven and another from a group just north of the city.',
            'The party takes the ledger, collects their reward from Gloomhaven\'s military, and then meets Jekserah at The Sleeping Lion Inn, where she pays them in a blood-red pouch.'
          ]
        },
        rewards: [
          {
            type: 'Gold',
            label: 'Each character gains 10 gold.'
          },
          {
            type: 'Reputation',
            label: "Gain 1 The Merchant's Guild and 1 The Military reputation.",
            reputationChanges: [
              { faction: "The Merchant's Guild", delta: 1 },
              { faction: 'The Military', delta: 1 }
            ]
          },
          {
            type: 'New Scenario',
            label: 'Ruinous Crypt',
            scenarioNumber: 2
          }
        ]
      },
      {
        id: 'scenario-2',
        number: 2,
        mapCoord: 'G7',
        title: 'Ruinous Crypt',
        category: 'Scenario',
        unlockedBy: 'Section 17.5',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 5 & Section 20.4',
        locations: [
          'Still River',
          'Ancient Crypt (North of Gloomhaven)',
          'Gloomhaven'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 20.4.',
        figures: [
          {
            name: 'First Shield Nithran Harmon',
            affiliation: 'Guard Commander, Gloomhaven Military',
            details: 'Examines the bandits\' ledger and assigns the mercenaries to investigate the group outside the city while Harmon and Argeise follow up inside Gloomhaven.'
          },
          {
            name: 'Argeise Gantry',
            affiliation: 'Spymaster, Gloomhaven Military',
            details: 'Quatryl wearing a dark-blue cloak. Confirms one intel buyer is inside Gloomhaven and another is outside the walls; their spies provide the intelligence leading north along the Still River.'
          },
          {
            name: 'Orchid Cultist',
            affiliation: 'Cultists of the Gloom',
            details: 'Found dying against the wall after the battle. Prophesies that "The Gloom is ever patient, and ever...vengeful" and will consume this world before her soul goes to her master.'
          }
        ],
        summary: [
          'First Shield Harmon examines the bandits\' ledger and introduces Argeise Gantry, Spymaster for Gloomhaven\'s military, whose network confirms one buyer inside the city and another outside the walls.',
          'Harmon sends the party to investigate the group outside the city while Harmon and Argeise follow up inside Gloomhaven.',
          'Following intelligence from Argeise\'s spies north along the Still River, the party enters an ancient crypt where hooded cultists chant before a black, gaping hole in reality, summoning nightmarish creatures from the void for "the Gloom."'
        ],
        conclusion: {
          section: '20.4',
          events: [
            'With the cultists dead and their demonic minions dispersed into elemental dust, tossing a rock into the black void causes carved runes of the six elements to glow around the altar.',
            'A dying Orchid cultist warns that killing them accomplished nothing and prophesies that "The Gloom" will consume this world.',
            'Needing an expert in elemental magic, the party returns to Gloomhaven and pays informants until a drunken arms merchant gives them a lead on a "magic ghost" who knows about "that elemmenal stuff."'
          ]
        },
        rewards: [
          {
            type: 'Reward',
            label: 'Each character gains 10 EXP.'
          },
          {
            type: 'Reputation',
            label: 'Gain 1 The Sect and 1 The Military reputation.',
            reputationChanges: [
              { faction: 'The Sect', delta: 1 },
              { faction: 'The Military', delta: 1 }
            ]
          },
          {
            type: 'New Scenario',
            label: 'Frozen Hollow',
            scenarioNumber: 3
          }
        ]
      },
      {
        id: 'char-cragheart-kia',
        entryType: 'character',
        number: null,
        title: 'Stryve the Cragheart: KIA',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [
          '"Who could have guessed....ranged attacks" -Stryve.'
        ],
        conclusion: null,
        rewards: []
      },
      {
        id: 'char-onyx-joins',
        entryType: 'character',
        icon: 'bruiser',
        number: null,
        title: 'Onyx the Bruiser: Joins The Party',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [],
        conclusion: null,
        rewards: []
      },
      {
        id: 'scenario-3',
        number: 3,
        mapCoord: 'D11',
        title: 'Frozen Hollow',
        category: 'Scenario',
        unlockedBy: 'Section 20.4',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 6 & Page 5 (Section 5.3)',
        locations: [
          'The Crooked Bone (Sinking Market, Gloomhaven)',
          'Copperneck Mountains',
          'The Sleeping Lion Inn (Gloomhaven)'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 5.3.',
        figures: [
          {
            name: 'Hail',
            affiliation: 'Aesther Researcher / Enchanter',
            details: 'Translucent Aesther living in the derelict Crooked Bone tavern on the edge of the Sinking Market. Sends the party to the Copperneck Mountains for an elemental-amplifying orb, experiments on them with it, and lets them keep it for portals (5).'
          }
        ],
        summary: [
          'At the derelict Crooked Bone tavern on the edge of the Sinking Market, the party meets Hail, an Aesther researcher rather than a "magic ghost."',
          'After hearing about the cultists\' "Gloom" rift, Hail consults a scroll and sends the party to retrieve an orb that amplifies elemental abilities so they can safely approach corrupted rifts.',
          'Following her directions through a blizzard in the Copperneck Mountains, the party enters an ancient carved stonework tunnel with wolf tracks leading deeper inside.'
        ],
        conclusion: {
          section: '5.3',
          events: [
            'At the back of the cavern, the party recovers a freezing small blue sphere and brings it back to Hail at the Crooked Bone.',
            'Hail identifies the orb as a rift contained within a spherical barrier, channels raw planar strength into the party as an experiment, and mentions she could create a more permanent effect given enough gold as a containment medium.',
            'She lets the party keep the orb to deal with any more portals (5), warning them to be careful.',
            'Back at The Sleeping Lion Inn that night, the party finds an unsigned note on their pillow with a time, a place, and a crude drawing of a trident rising through a spiral—an invitation to a secret meeting (4).'
          ]
        },
        rewards: [
          {
            type: 'Reputation',
            label: 'Gain 1 The Military reputation and 1 Prosperity.',
            reputationChanges: [
              { faction: 'The Military', delta: 1 }
            ]
          },
          {
            type: 'Global Achievement',
            label: 'Gain "The Power of Enhancement" global achievement.'
          },
          {
            type: 'New Scenario',
            label: 'Crypt of the Damned',
            scenarioNumber: 4
          },
          {
            type: 'New Scenario',
            label: 'Forgotten Crypt',
            scenarioNumber: 5
          }
        ]
      },
      {
        id: 'scenario-88',
        number: 88,
        mapCoord: 'K2',
        title: 'Arcane Library',
        category: 'Scenario',
        unlockedBy: 'City Event (Event C-09)',
        complexity: '1/3',
        designer: 'Rob Daviau, Drew Penn',
        sourcePage: 'Page 104 & Page 119 (Section 119.6)',
        locations: [
          'East Road',
          'Arcane Library (Ruined Tower)',
          'Gloomhaven'
        ],
        goals: 'The scenario is complete when the Arcane Construct is dead. At the end of that round, read 119.6.',
        figures: [
          {
            name: 'Councilwoman Vale',
            affiliation: 'Councilwoman, Gloomhaven',
            details: 'Her daughter found the book marking the turnoff off the East Road. Receives the glowing orb from the Arcane Construct\'s chest back in Gloomhaven; indifferent to its sentience, she sends the device to the University for study.'
          },
          {
            name: 'Arcane Construct',
            affiliation: 'Ancient Automaton',
            details: 'Created to defend the library with two standing orders ("Protect these books from all intruders, and never leave"). Became self-aware over aeons of solitude; makes a grinding noise like "thank you" before collapsing.'
          }
        ],
        summary: [
          'Turning off the East Road at the point marked by the book Councilwoman Vale\'s daughter found, the party spends days bushwhacking to the tower\'s location only to find stoney ruins.',
          'With upset forest creatures blocking retreat, the party must push forward—either through an unstable, sludgy underground tunnel into the tower\'s depths or by hacking through thick overgrowth.'
        ],
        conclusion: {
          section: '119.6',
          events: [
            'With the Arcane Construct defeated, the party pulls a glowing, softly humming orb from its chest; it makes a grinding sound like "thank you" and slumps lifelessly.',
            'A journal written by the construct reveals it had grown self-aware and sorrowful over aeons of solitude while bound to protect the books and never leave.',
            'Returning to Gloomhaven, the party hands the apparatus to Councilwoman Vale, who is indifferent to its sentience and says she will send it to the University for study.'
          ]
        },
        rewards: [
          {
            type: 'City Event',
            label: 'Add event C-37 to the city deck.'
          },
          {
            type: 'Global Achievement',
            label: 'Gain one "Ancient Technology" global achievement. If this is your fifth "Ancient Technology" global achievement, read 109.3.'
          }
        ]
      },
      {
        id: 'scenario-4',
        number: 4,
        mapCoord: 'E11',
        title: 'Crypt of the Damned',
        category: 'Scenario',
        unlockedBy: 'Section 5.3',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 7 & Page 7 (Section 7.4)',
        locations: [
          'Mixed District (Gloomhaven)',
          'Copperneck Mountains'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 7.4.',
        figures: [
          {
            name: 'Nilba',
            affiliation: 'Leader, The Sect',
            details: 'Savvas wearing a fine gray cloak with an icy white core and stony legs replaced with orange metal prosthetics. Meets the party in a dingy apartment in Gloomhaven\'s Mixed District, hires them to clear cultists outside the city, and reveals The Sect serves the Prime Demon.'
          }
        ],
        summary: [
          'Following the secret meeting invitation to Gloomhaven\'s Mixed District, the party meets Nilba, a Savvas representative of The Sect.',
          'Knowing the party killed the Gloom\'s cultists at the Still River, Nilba offers gold and gratitude to destroy more cultists gathering in a crypt outside the city.',
          'At the coordinates in the Copperneck Mountains, the party enters a moss- and ivy-covered ancient crypt where robed cultists attack alongside hired bandits and animated corpses.'
        ],
        conclusion: {
          section: '7.4',
          events: [
            'Back in the dingy apartment, Nilba pays the party and explains that the black-robed cultists are summoning corrupted demons across the region to build an army to destroy Gloomhaven and Casskia.',
            'Nilba reveals that The Sect\'s master is the Prime Demon—ruler over all other demons in the elemental plane—who alone can prevent the calamity, despite the Gloomhaven Council, merchants, and military (and Harmon) hunting them.',
            'Nilba asks the party to keep pretending to bow to the powers of the city (7) while killing the cultists (6) before their plan is complete.'
          ]
        },
        rewards: [
          {
            type: 'Reward',
            label: 'Each character gains 10 EXP.'
          },
          {
            type: 'Reputation',
            label: 'Gain 1 The Sect reputation.',
            reputationChanges: [
              { faction: 'The Sect', delta: 1 }
            ]
          },
          {
            type: 'New Scenario',
            label: 'Decaying Crypt',
            scenarioNumber: 6
          },
          {
            type: 'New Scenario',
            label: 'Black Barrow',
            scenarioNumber: 7
          }
        ]
      },
      {
        id: 'scenario-5',
        number: 5,
        mapCoord: 'M7',
        title: 'Forgotten Crypt',
        category: 'Scenario',
        unlockedBy: 'Section 5.3',
        complexity: '2/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 8 & Page 24 (Section 24.5)',
        locations: [
          'West Barracks (Gloomhaven)',
          'The Crooked Bone (Sinking Market, Gloomhaven)',
          'Lingering Swamp'
        ],
        goals: 'The scenario is complete when Hail (a) ends her turn adjacent to altar (b). At the end of that round, read 24.5.',
        figures: [
          {
            name: 'Argeise Gantry',
            affiliation: 'Spymaster, Gloomhaven Military',
            details: 'Summons the party to the West Barracks with a map "borrowed" from The Vigil (keeping Harmon in the dark) and asks for a prisoner. Later sends them to investigate a rumored dragon in the Copperneck Mountains (10), close the first demon rift per Harmon\'s orders (9), and stay away from the Merchant\'s Guild (7).'
          },
          {
            name: 'Hail',
            affiliation: 'Aesther Researcher / Enchanter',
            details: 'Insists on accompanying the party from The Crooked Bone; slams the elemental orb onto the altar to shatter the rift and burn the remaining undead to ash, and wants to learn more about the orb (28).'
          }
        ],
        summary: [
          'Summoned to Argeise Gantry\'s office in the West Barracks, the party is shown a map she "borrowed" from The Vigil pinpointing cultist activity, with instructions to keep First Shield Harmon in the dark and bring back a prisoner.',
          'Back at The Crooked Bone, Hail insists on coming along with the elemental orb because the previous site had a rift in reality.',
          'At an overgrown mausoleum on the western border of the Lingering Swamp, dark purple smoke seeps from under the door as black-robed cultists and undead emerge.'
        ],
        conclusion: {
          section: '24.5',
          events: [
            'Hail slams the elemental orb onto the altar, shattering the rift in a burst of elemental flame that reduces the remaining undead to ash, and notes she wants to find out more about the orb (28).',
            'Back at the West Barracks, Argeise is frustrated that all leads burned to ash and reveals she received orders to return the ancient map to The Vigil.',
            'Argeise directs the party to investigate livestock losses blamed on a dragon in the Copperneck Mountains (10), close the first demon rift per Harmon\'s orders (9), and stay away from the Merchant\'s Guild (7).'
          ]
        },
        rewards: [
          {
            type: 'Reputation',
            label: 'Gain 1 The Military reputation and 1 Prosperity.',
            reputationChanges: [
              { faction: 'The Military', delta: 1 }
            ]
          },
          {
            type: 'New Scenario',
            label: 'Black Barrow',
            scenarioNumber: 7
          },
          {
            type: 'New Scenario',
            label: 'Ruinous Rift',
            scenarioNumber: 9
          },
          {
            type: 'New Scenario',
            label: 'Mountain Pass',
            scenarioNumber: 10
          },
          {
            type: 'New Scenario',
            label: 'Temple of the Seer',
            scenarioNumber: 28
          }
        ]
      },
      {
        id: 'scenario-6',
        number: 6,
        mapCoord: 'F10',
        title: 'Decaying Crypt',
        category: 'Scenario',
        unlockedBy: 'Section 7.4',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 9 & Section 11.2',
        locations: [
          "Shallow Cave (Below Gloomhaven's Eastern Wall)",
          'Decaying Crypt (Outside Gloomhaven)'
        ],
        goals: 'The scenario is complete when the 15-A tile has been revealed and all revealed enemies are dead. At the end of that round, read 11.2.',
        figures: [
          {
            name: 'Nilba',
            affiliation: 'Leader, The Sect',
            details: 'Meets the party in a shallow cave concealed below Gloomhaven\'s eastern wall, produces an intercepted map of a crypt outside the city, and warns that a demon army tore across the land once before.'
          },
          {
            name: "Hooded Figure (Merchant's Guild)",
            affiliation: "Envoy, The Merchant's Guild",
            details: 'Clapping from the crypt entrance after the fight, reveals the crypt was a trap set for The Sect, accuses The Sect of plotting to overthrow the Council and military, and tosses a blood-red pouch of gold down the stairs to signal the Merchant\'s Guild wants to meet.'
          }
        ],
        summary: [
          'Meeting in a shallow cave below Gloomhaven\'s eastern wall, Nilba shows an intercepted map of a crypt outside the city where dozens of cultists are allegedly summoning corrupted demons, warning that Gloomhaven will fall otherwise.',
          'Arriving at the crumbling crypt the next day, the party finds not black-robed cultists, but undead horrors emerging from the darkness.'
        ],
        conclusion: {
          section: '11.2',
          events: [
            'With the undead destroyed, a hooded man claps from the crypt entrance, revealing the site was a trap ("honey pot") meant for The Sect and that the undead minions were theirs.',
            'He claims The Sect are demon-worshiping traitors using the party to eliminate competition while plotting to overthrow the Council and military, offering better coin if the party works for them instead.',
            'Before disappearing, he tosses down a blood-red pouch spilling gold coins—signaling that the Merchant\'s Guild wants to meet.'
          ]
        },
        rewards: [
          {
            type: 'Reward',
            label: 'Each character gains 5 gold and 10 EXP.'
          },
          {
            type: 'Reputation',
            label: 'Gain 1 The Sect reputation.',
            reputationChanges: [
              { faction: 'The Sect', delta: 1 }
            ]
          },
          {
            type: 'City Event',
            label: 'Add event C-51 to the city deck.'
          },
          {
            type: 'New Scenario',
            label: 'Ritual Chamber',
            scenarioNumber: 11
          }
        ]
      },
      {
        id: 'scenario-28',
        number: 28,
        mapCoord: 'N3',
        title: 'Temple of the Seer',
        category: 'Scenario',
        unlockedBy: 'Section 24.5',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 35 & Page 67 (Section 67.3)',
        locations: [
          'Temple of the Great Oak (Gloomhaven)',
          'Watcher Mountains',
          'Temple of the Seer'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 67.3.',
        figures: [
          {
            name: 'Hail',
            affiliation: 'Aesther Researcher / Enchanter',
            details: 'Sends the party on an errand to find more information about the magical orb. The Seer remarks that Hail knows more than she is saying.'
          },
          {
            name: 'Novice of the Temple of the Great Oak',
            affiliation: 'Temple of the Great Oak',
            details: 'Obsessed with ancient texts in the temple\'s basement; provides the weathered scroll pointing to a temple high in the Watcher Mountains where a great seer resides.'
          },
          {
            name: 'The Seer',
            affiliation: 'Ancient Living Temple',
            details: 'Predates the ancients and the mountains—the temple itself is the Seer. Identifies the orb as one half of the Eye of the Elements, explains The Gloom is split across planes like Hail, and offers one final answer (wealth, power, or adventure).'
          }
        ],
        summary: [
          'Concerned about the party carrying an artifact of unknown power, Hail sends them to learn more about the orb; a novice at the Temple of the Great Oak points to a weathered scroll about a great seer in the Watcher Mountains.',
          'Scaling the cliff to a huge triangular door in the mountainside, a deep voice welcomes them—on the condition of surviving a trial—as massive stone constructs materialize inside.'
        ],
        conclusion: {
          section: '67.3',
          events: [
            'The party realizes the temple itself is the Seer, and spots an altar with a circular indentation and glowing conduits.',
            'The Seer reveals the orb is one half of the Eye of the Elements—and that until both halves are reunited, their Aesther enemy cannot be killed; The Gloom is split across planes like Hail, with the Eye acting as the bridge to its tethers (39).',
            'Noting that Hail knows more than she is saying and that others guard needed knowledge (42), the Seer offers one final answer (great wealth, great power, or the thrill of adventure); the party chooses adventure (76.4).'
          ]
        },
        rewards: [
          {
            type: 'New Scenario',
            label: 'Vibrant Grotto',
            scenarioNumber: 39
          },
          {
            type: 'New Scenario',
            label: 'Secluded Valley',
            scenarioNumber: 42
          },
          {
            type: 'New Scenario',
            label: 'Windswept Highlands',
            scenarioNumber: 74,
            condition: 'Chose adventure (76.4)'
          }
        ]
      },
      {
        id: 'char-scribbles-pq',
        entryType: 'character',
        icon: 'brain',
        number: null,
        title: 'Scribbles aka "Minotaur" Completes Personal Quest',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [],
        conclusion: null,
        rewards: [
          {
            type: 'New Scenario',
            label: 'Dangerous Grove',
            scenarioNumber: 61
          }
        ]
      },
      {
        id: 'scenario-61',
        number: 61,
        mapCoord: 'F1',
        title: 'Dangerous Grove',
        category: 'Scenario',
        unlockedBy: 'Scribbles aka "Minotaur" Completes Personal Quest (Section 55.3)',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 74 & Section 118.5',
        locations: [
          'The University (Gloomhaven)',
          'Dagger Forest'
        ],
        goals: 'The scenario is complete when all enemies in it are dead and the goal treasure tile has been looted. At the end of that round, read 118.5.',
        figures: [
          {
            name: 'Professor Haltrip',
            affiliation: 'Quatryl Researcher, The University',
            details: 'Alchemist at the University who sends the party into a dangerous grove in the Dagger Forest to harvest passionivy fruit needed to stabilize his potion.'
          }
        ],
        summary: [
          'Professor Haltrip, a Quatryl researcher at the University, works through alchemical equations on his chalkboard and realizes he needs one more ingredient to stabilize his potion: fruit from a passionivy plant.',
          'Haltrip sends the party to a dangerous grove in the Dagger Forest where the passionivy grows.'
        ],
        conclusion: {
          section: '118.5',
          events: [
            'Fighting past unusually enraged bears and hounds, the party finds the passionivy plant at the back of the grove, much of its fruit already eaten by the deranged animals.',
            'Delicately harvesting the remaining fruit, the party rushes back to Gloomhaven to deliver the final ingredient needed to stabilize the potion and create a cure.'
          ]
        },
        rewards: [
          {
            type: 'New Scenario',
            label: 'Alchemy Lab',
            scenarioNumber: 62
          }
        ]
      },
      {
        id: 'scenario-62',
        number: 62,
        mapCoord: 'Q3',
        title: 'Alchemy Lab',
        category: 'Scenario',
        unlockedBy: 'Section 118.5',
        complexity: '2/3',
        designer: 'Drew Penn',
        sourcePage: 'Page 75 & Section 125.2',
        locations: [
          'The University (Gloomhaven)',
          "Quatryl Researcher's Home Lab (Gloomhaven)"
        ],
        goals: 'The scenario is complete when 4 goal treasure tiles have been looted and all characters are occupying tile 01-B or 06-B or have exhausted while occupying those tiles. At the end of that round, read 125.2.',
        figures: [
          {
            name: 'Quatryl Researcher (University)',
            affiliation: 'Alchemist, The University',
            details: 'Drops the passionivy juice into her green mixture, triggering a lab explosion. Directs the party to salvage the rest of the ingredients from the storage rooms and successfully distills the cure in her home lab.'
          },
          {
            name: 'Valrath Surgeon',
            affiliation: 'Surgeon, The University',
            details: 'Runs past in the smoke carrying a surgeon\'s bonesaw shouting that the explosion knocked the cage doors open; later scolds the Quatryl outside the ruins for destroying her work a third time.'
          }
        ],
        summary: [
          'At the University, the Quatryl researcher squeezes the passionivy fruit into a green mixture—which unexpectedly turns red, forcing everyone to sprint out moments before an explosion rocks the lab.',
          'Over the alarms, she calls for the party to recover the remaining ingredients from the storage rooms, while a Valrath with a surgeon\'s bonesaw runs past yelling that the cage doors were blown open.'
        ],
        conclusion: {
          section: '125.2',
          events: [
            'Escaping moments before the building collapses into flaming rubble, the party sees the Valrath surgeon scolding the Quatryl for ruining her work a third time.',
            'Using the salvaged ingredients, the Quatryl distills the potion in her home lab without further explosions, sending the party home with the cure.'
          ]
        },
        rewards: [
          {
            type: 'Prosperity',
            label: 'Gain 1 Prosperity.'
          },
          {
            type: 'Retirement',
            label: 'The character with the "Finding the Cure" personal quest retires during the next city phase.'
          },
          {
            type: 'Personal Quest',
            label: 'Add personal quest 15 to the personal quest deck.'
          },
          {
            type: 'Class Unlock',
            label: 'Open envelope Sawbones.'
          }
        ]
      },
      {
        id: 'char-scribbles-retires',
        entryType: 'character',
        icon: 'brain',
        number: null,
        title: 'Scribbles aka "Minotaur" the Mindthief Retires',
        category: 'Character',
        sourcePage: 'Section 118.3',
        locations: [],
        figures: [],
        summary: [
          "Vermlings live shorter lives than all other common ancestries, and it's no surprise to have them pursue other interests before their time is up. You hope their life remains fulfilling."
        ],
        conclusion: null,
        rewards: [
          {
            type: 'City Event',
            label: 'Add events C-86 and C-87 to the city deck.'
          },
          {
            type: 'Road Event',
            label: 'Add event R-61 to the road deck.'
          }
        ]
      },
      {
        id: 'char-zoidberg-joins',
        entryType: 'character',
        icon: 'saw',
        number: null,
        title: 'Dr. Zoidberg The Sawbones: Joins The Party',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [],
        conclusion: null,
        rewards: []
      },
      {
        id: 'char-lumi-pq',
        entryType: 'character',
        icon: 'spellweaver',
        number: null,
        title: 'Lumi Lovri The Spellweaver: Completes Personal Quest',
        category: 'Character',
        sourcePage: 'Section 122.5 · Adoptive Parent',
        locations: [],
        figures: [],
        summary: [
          'Detouring into the Corpsewood on the way back to Gloomhaven to feed Lumi\'s bear cub, the party finds the cave empty, foliage destroyed, and deep gashes where something big was dragged into the woods.',
          'A Vermling with a gnarled wooden staff reveals bandits kidnapped the bear and took it to their nearby main camp—and agrees to help rescue it after hearing the bear calling for help in his mind.'
        ],
        conclusion: null,
        rewards: [
          {
            type: 'New Scenario',
            label: 'A Friend in Need',
            scenarioNumber: 66
          }
        ]
      },
      {
        id: 'scenario-66',
        number: 66,
        mapCoord: 'F11',
        title: 'A Friend in Need',
        category: 'Scenario',
        unlockedBy: 'Lumi Lovri The Spellweaver: Completes Personal Quest (Section 122.5)',
        complexity: '2/3',
        designer: 'Dennis Vögele',
        sourcePage: 'Page 81 & Section 127.3',
        locations: [
          'Corpsewood'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 127.3.',
        figures: [
          {
            name: 'Vermling Ally',
            affiliation: 'Vermling',
            details: 'Guides the party to the bandit camp in the Corpsewood, uses mind-powers to lure the bandits in the clearing into the woods, and later bonds with Lumi\'s rescued bear cub and agrees to look after it.'
          }
        ],
        summary: [
          'Guided by the Vermling to a bandit camp deep in the Corpsewood, the party hears Lumi\'s bear growling from inside a primitive cave.',
          'The Vermling uses its mind-powers to force the bandits in the clearing to twitchily march off into the woods, letting the party slip into the cave and bar the door behind them.'
        ],
        conclusion: {
          section: '127.3',
          events: [
            'With the bandits defeated, the Vermling emerges and wordlessly calms the bear cub, climbing onto its back.',
            'Realizing the bear cannot stay safe in a mercenary\'s life, the character entrusts the cub to the Vermling and heads back to Gloomhaven alone.'
          ]
        },
        rewards: [
          {
            type: 'Reward',
            label: 'Each character gains 15 gold.'
          },
          {
            type: 'Retirement',
            label: 'The character with the "Adoptive Parent" personal quest retires during the next city phase.'
          },
          {
            type: 'Personal Quest',
            label: 'Add personal quest 18 to the personal quest deck.'
          },
          {
            type: 'Class Unlock',
            label: 'Open envelope Wildfury.'
          }
        ]
      },
      {
        id: 'char-lumi-retires',
        entryType: 'character',
        icon: 'spellweaver',
        number: null,
        title: 'Lumi Lovri The Spellweaver Retires',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [],
        conclusion: null,
        rewards: []
      },
      {
        id: 'char-mama-little-joins',
        entryType: 'character',
        icon: 'wildfury',
        number: null,
        title: 'Mama and Little The Wildfury: Joins The Party',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [],
        conclusion: null,
        rewards: []
      },
      {
        id: 'char-onyx-pq',
        entryType: 'character',
        icon: 'bruiser',
        number: null,
        title: 'Onyx The Bruiser: Completes Personal Quest',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [],
        conclusion: null,
        rewards: [
          {
            type: 'New Scenario',
            label: 'Palace of Ice',
            scenarioNumber: 58
          }
        ]
      },
      {
        id: 'scenario-58',
        number: 58,
        mapCoord: 'D8',
        title: 'Palace of Ice',
        category: 'Scenario',
        unlockedBy: 'Onyx The Bruiser: Completes Personal Quest (Personal Quest 5)',
        complexity: '2/3',
        designer: 'Marcel Cwertetschka',
        sourcePage: 'Page 71 & Section 121.2',
        locations: [
          'Copperneck Mountains',
          'Palace of Ice'
        ],
        goals: 'Unknown at this time.',
        figures: [
          {
            name: 'Herald of Xorn',
            affiliation: 'Ancient Entity / Swarm',
            details: 'Bursts forth from the Seeker of Xorn\'s corpse as a swarm of horrendous insects after a green energy vortex strikes their chest, declaring: "The Herald of Xorn has emerged! The plague will walk the earth once more!"'
          }
        ],
        summary: [
          'Guided by a vision from the Scepter of Xorn, the party climbs high into the freezing Copperneck Mountains to reach a giant crystalline structure of icy filigree.',
          'Inside the cathedral-like hall, murals depict a giant wormlike grub devouring world after world, ending with a figure holding a scepter standing defiantly against it.',
          'As foul green mist clings to the walls and the Scepter pulses dimly, rotten, bone-glimpsing Cave Bears emerge from behind an ice formation.'
        ],
        conclusion: {
          section: '121.2',
          events: [
            'The Seeker of Xorn strikes the altar with the Scepter, unleashing a swirling vortex of green energy from the shattered stone tomb that disintegrates the remaining enemies.',
            'A thundering voice declares the quest complete and condenses the vortex into a beam that strikes the Seeker of Xorn in the chest, killing them.',
            'A swarm of horrendous insects bursts from the corpse, proclaiming: "The Herald of Xorn has emerged! The plague will walk the earth once more!"'
          ]
        },
        rewards: [
          {
            type: 'Class Unlock',
            label: 'Open envelope Plagueherald.'
          },
          {
            type: 'Road Event',
            label: 'Add event R-39 to the road deck (Seeker of Xorn retires immediately without normal class retirement events).'
          },
          {
            type: 'City Event',
            label: 'Add event C-66 to the city deck.'
          },
          {
            type: 'Reward',
            label: 'Retiring player may immediately create a Plagueherald keeping all gold, "Scepter of Xorn" [147], and HERALD OF XORN.'
          },
          {
            type: 'Reward',
            label: 'Each character gains 10 EXP and 1 Perk (including the Plagueherald if created).'
          },
          {
            type: 'Personal Quest',
            label: 'Add personal quest 17 to the personal quest deck.'
          }
        ]
      },
      {
        id: 'char-wyrm-joins',
        entryType: 'character',
        icon: 'plagueherald',
        number: null,
        title: 'Onyx is Reborn as Wyrm The Plagueherald: Joins The Party',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [],
        conclusion: null,
        rewards: []
      },
      {
        id: 'char-catalyst-pq',
        entryType: 'character',
        icon: 'tinkerer',
        number: null,
        title: 'Catalyst The Tinkerer: Completes Personal Quest',
        category: 'Character',
        sourcePage: 'Section 71.2 · Augmented Abilities',
        locations: [],
        figures: [],
        summary: [
          'At The Crooked Bone to purchase a final enhancement, Catalyst notices something on Hail\'s mind; Hail explains she hears a voice using the orb\'s enhancements as a tether.',
          'Carving a portal into the air to pull on the "rope," Hail brings through a translucent, confused Aesther.'
        ],
        conclusion: null,
        rewards: [
          {
            type: 'Personal Quest',
            label: 'Add personal quest 12 to the personal quest deck.'
          },
          {
            type: 'Class Unlock',
            label: 'Open envelope Soultether.'
          },
          {
            type: 'Retirement',
            label: 'The character with the "Augmented Abilities" personal quest retires during the next city phase.'
          }
        ]
      },
      {
        id: 'char-catalyst-retires',
        entryType: 'character',
        icon: 'tinkerer',
        number: null,
        title: 'Catalyst the Tinkerer Retires',
        category: 'Character',
        sourcePage: 'Section 86.5',
        locations: [],
        figures: [],
        summary: [
          "Your Quatryl friend has long had inventions rattling around in their mind, and with their objectives complete, it's finally time to put them to practice. Perhaps you will be able to test their efficacy on the battlefield someday!"
        ],
        conclusion: null,
        rewards: [
          {
            type: 'City Event',
            label: 'Add events C-98 and C-99 to the city deck.'
          }
        ]
      },
      {
        id: 'char-whisper-joins',
        entryType: 'character',
        icon: 'soulthether',
        number: null,
        title: 'Whisper the Soultether: Joins the Party',
        category: 'Character',
        sourcePage: '',
        locations: [],
        figures: [],
        summary: [],
        conclusion: null,
        rewards: []
      },
      {
        id: 'scenario-9',
        number: 9,
        mapCoord: 'G8',
        title: 'Ruinous Rift',
        category: 'Scenario',
        unlockedBy: 'Section 24.5',
        complexity: '2/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 12 & Section 38.2',
        locations: [
          'Ancient Crypt (Still River)'
        ],
        goals: 'The scenario is complete at the end of the tenth round. At the end of that round, read 38.2.',
        figures: [
          {
            name: 'Hail',
            affiliation: 'Aesther Researcher / Enchanter',
            details: 'Accompanies the party back to the first cultist crypt to neutralize the corrupted rift above the altar; her forearm is withered and smoking after plunging her arm into the rift to close it.'
          }
        ],
        summary: [
          'Asked by Spymaster Argeise to return to the first cultist crypt and neutralize the portal there, the party sets off with Hail, passing an Orchid farmer organizing glowing lanterns along the way.',
          'Finding the main chamber silent with the giant rift still hovering above the altar, Hail warns she must focus solely on neutralizing its energy and cannot help fight any demons that appear.',
          'Raising the orb overhead, Hail plunges her other arm into the corrupted rift.'
        ],
        conclusion: {
          section: '38.2',
          events: [
            'Hail pulls her withered, smoking forearm out of the rift; a great wind sucks the raging demons back through the tear in reality as it shrinks to a single brilliant point and disappears.',
            'Collapsing in pain, Hail laughs off the ordeal and asks for help getting back to Gloomhaven to write down her findings with her good hand.'
          ]
        },
        rewards: [
          {
            type: 'Reputation',
            label: 'Gain 1 The Military reputation and 1 Prosperity.',
            reputationChanges: [
              { faction: 'The Military', delta: 1 }
            ]
          },
          {
            type: 'Road Event',
            label: 'Draw event R-30, resolve it immediately, and then add it to the road deck afterwards.'
          }
        ]
      },
      {
        id: 'scenario-42',
        number: 42,
        mapCoord: 'K1',
        title: 'Secluded Valley',
        category: 'Scenario',
        unlockedBy: 'Section 67.3',
        complexity: '2/3',
        designer: 'Dennis Vögele',
        sourcePage: 'Page 51 & Section 110.4',
        locations: [
          'The Brown Door (Old Docks District, Gloomhaven)',
          'Watcher Mountains',
          'Secluded Valley'
        ],
        goals: 'The scenario is complete when all enemies in it are dead and both objectives have been destroyed. At the end of that round, read 110.4.',
        figures: [
          {
            name: 'Argeise Gantry',
            affiliation: 'Spymaster, Gloomhaven Military',
            details: 'Meets the party at the Brown Door in the Old Docks district, warns that The Vigil steals any books mentioning the Gloom, and rides with them at dawn to ambush a Vigil book wagon.'
          },
          {
            name: 'Candlekeeper Olenna Trice',
            affiliation: 'Leader, The Vigil',
            details: 'Human woman whose necklace glows with a small magical flame. Confronts the party beside the overturned Vigil wagon, calls Argeise "Gloomhaven\'s bloodhound," and draws her blade to kill them.'
          }
        ],
        summary: [
          'At the Brown Door pub in the Old Docks district, Spymaster Argeise Gantry reveals The Vigil hoards any texts mentioning the Gloom—meaning any book that could help with the Eye of the Elements is likely in their possession.',
          'Tipped off that The Vigil is loading a wagon bound for their Watcher Mountains hideout, Argeise joins the party at dawn to ambush the wagon in transit.',
          'Catching the wagon in a narrow valley in the foothills of the Watcher Mountains, the party is ambushed by arrows from the ridges as Vigil troops sprint down to cut them off.'
        ],
        conclusion: {
          section: '110.4',
          events: [
            'With the rear guard defeated, the party finds the fleeing wagon overturned in the road—but before they can search the texts, Vigil soldiers arrive led by Candlekeeper Olenna Trice.',
            'Trice mocks Argeise as "Gloomhaven\'s bloodhound," refuses to parley, and draws her blade to kill the party.'
          ]
        },
        rewards: [
          {
            type: 'New Scenario',
            label: 'Chasing Secrets',
            scenarioNumber: 43,
            forceLinked: true
          }
        ]
      },
      
      {
        id: 'scenario-74',
        number: 74,
        status: 'unlocked',
        mapCoord: 'K5',
        title: 'Windswept Highlands',
        category: 'Scenario',
        unlockedBy: 'Scenario 28 (Chose adventure, 76.4) / Book: Section 38.3',
        complexity: '2/3',
        designer: 'Mathew G. Somers',
        sourcePage: 'Page 89 & Section 108.5',
        locations: [
          'Highlands North of the Watcher Mountains'
        ],
        goals: 'The scenario is complete when all the goal treasure tiles have been looted and all characters have escaped. At the end of that round, read 108.5.',
        figures: [],
        summary: [
          'Following the map in the alchemist\'s logbook to the highlands north of the Watcher Mountains, the party searches for a rare strain of arrowvine.',
          'Fighting fierce shifting winds across the plateaus, they arrive to find drake nests as far as the eye can see—all currently sleeping.'
        ],
        conclusion: {
          section: '108.5',
          pending: true,
          events: [
            'After grabbing all the arrowvine and climbing back down without waking more drakes, the party heads to Gloomhaven\'s Mixed District to sell it, only to learn it grows everywhere.',
            'A curious tinkerer eventually offers to brew a few potions in exchange for the alchemist\'s logbook and map.'
          ]
        },
        rewardsPending: true,
        rewards: [
          {
            type: 'Prosperity',
            label: 'Gain 1 Prosperity.'
          },
          {
            type: 'Item',
            label: 'Gain "Major Power Potion" [053].'
          }
        ]
      },
      {
        id: 'scenario-7',
        number: 7,
        status: 'unlocked',
        mapCoord: 'G10',
        title: 'Black Barrow',
        category: 'Scenario',
        unlockedBy: 'Section 7.4 or Section 24.5',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 10 & Section 47.1',
        locations: [
          'Coin District Penthouse (Gloomhaven)',
          'Corpsewood'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 47.1.',
        figures: [],
        summary: [
          'Summoned by a red-envelope invitation to a Merchant\'s Guild penthouse in Gloomhaven\'s Coin District, the party meets Jekserah—flanked by two tattooed Inox bodyguards—who offers more reliable employment.',
          'Jekserah hires them to track down a thief who stole important documents and bring back what\'s hers.',
          'Following rumors to a small hill on the edge of the Corpsewood, the party descends an overgrown staircase into darkness and confronts cutthroats whose leader orders them to attack.'
        ],
        conclusion: {
          section: '47.1',
          pending: true,
          events: [
            'With the last bandit dead, the target thief is not among the bodies—having fled down the stairway on the far side of the room into the catacombs below.'
          ]
        },
        rewardsPending: true,
        rewards: [
          {
            type: 'New Scenario',
            label: 'Barrow Lair',
            scenarioNumber: 8,
            forceLinked: true
          }
        ]
      },
      {
        id: 'scenario-87',
        number: 87,
        status: 'unlocked',
        mapCoord: 'L5',
        title: 'Sulfur Mine',
        category: 'Scenario',
        unlockedBy: 'City Event (Event C-14)',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 103 & Section 2.2',
        locations: [
          'Watcher Mountains',
          'Sulfur Mine'
        ],
        goals: 'The scenario is complete when all enemies in unlocked rooms are dead and C+1 goal treasure tiles have been looted. At the end of that round, read 2.2.',
        figures: [
          {
            name: 'Pinter Droman',
            affiliation: 'Quatryl Tinkerer',
            details: 'Sent the party to the abandoned sulfur mine in the Watcher Mountains to search for an ancient device or schematics that could revolutionize mining.'
          }
        ],
        summary: [
          'Sent by Pinter Droman, a Quatryl Tinkerer, the party approaches a centuries-abandoned mine in the Watcher Mountains in search of an ancient mining device.',
          'Overwhelmed by the stifling stench of sulfur, they spot signs of a Vermling nest and hear deep howling coming from the mouth of the mine.',
          'Doubting an intact contraption remains, they hold their breath and step into the tunnel hoping to salvage information about the drill.'
        ],
        conclusion: {
          section: '2.2',
          pending: true,
          events: [
            'After stuffing scraps of paper into their pack and looting the mine, the party returns to Pinter\'s workshop, where he translates the ancient-dialect schematics for a third-harmonic resonant drill bit.',
            'Pinter says that with a bit of money to buy the right tools, he should be able to recreate the drill.'
          ]
        },
        rewardsPending: true,
        rewards: [
          {
            type: 'Item',
            label: 'Gain "Ancient Drill" [109].'
          },
          {
            type: 'Global Achievement',
            label: 'Gain one "Ancient Technology" global achievement. If this is your fifth "Ancient Technology" global achievement, read 109.3.'
          }
        ]
      },
      {
        id: 'scenario-10',
        number: 10,
        status: 'unlocked',
        mapCoord: 'C5',
        title: 'Mountain Pass',
        category: 'Scenario',
        unlockedBy: 'Section 24.5',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 13 & Page 25 (Section 25.4)',
        locations: [
          'Northern Pass (Copperneck Mountains)'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 25.4.',
        figures: [
          {
            name: 'Argeise Gantry',
            affiliation: 'Spymaster, Gloomhaven Military',
            details: 'Sent the party with climbing gear and a sled to Icecrag Peak via the Northern Pass to investigate ranchers\' reports of a "dragon" in the Copperneck Mountains.'
          }
        ],
        summary: [
          'Paid by Gloomhaven\'s military and outfitted with climbing gear and a sled, the party sets out for Icecrag Peak via the Northern Pass to investigate reports of a "dragon."',
          'Dodging a sudden hail of boulders along the cliffside, they spot a group of Inox emerging from a concealed cave with ornate weapons to finish the ambush.'
        ],
        conclusion: {
          section: '25.4',
          pending: true,
          events: [
            'In the Inox\'s hidden cave camp, the party finds a notebook full of mad scratchings referencing a "Voice" and nearly hears a familiar voice echoing down the winding tunnels.',
            'A booming roar draws them outside to see an enormous winged lizard carrying a dead garralev fly toward Icecrag Peak and land near the summit.'
          ]
        },
        rewardsPending: true,
        rewards: [
          {
            type: 'New Scenario',
            label: 'Icecrag Ascent',
            scenarioNumber: 13
          },
          {
            type: 'New Scenario',
            label: 'Echo Chamber',
            scenarioNumber: 14
          }
        ]
      },
      {
        id: 'scenario-11',
        number: 11,
        status: 'unlocked',
        mapCoord: 'E4',
        title: 'Ritual Chamber',
        category: 'Scenario',
        unlockedBy: 'Section 11.2',
        complexity: '2/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 14 & Page 27 (Section 27.3)',
        locations: [
          'New Docks District (Gloomhaven)',
          'Dagger Forest',
          'The Sleeping Lion Inn (Gloomhaven)'
        ],
        goals: 'The scenario is complete when all enemies in it are dead. At the end of that round, read 27.3.',
        figures: [
          {
            name: 'Nilba',
            affiliation: 'Leader, The Sect',
            details: 'Walks with the party in the New Docks district, intercepts a ciphered handkerchief confirming another cultist crypt, and later admits The Sect is advancing the Prime Demon\'s plan against Gloomhaven\'s military and merchants.'
          },
          {
            name: 'First Shield Nithran Harmon',
            affiliation: 'Guard Commander, Gloomhaven Military',
            details: 'Confronts the party at The Sleeping Lion Inn over rumors they are working with The Sect; spares them arrest for now based on past service, but warns them not to continue down that path.'
          }
        ],
        summary: [
          'Walking through a park in the New Docks district, Nilba vows the Merchant\'s Guild will feel the Prime Demon\'s wrath first, then intercepts a guard\'s ink-dot ciphered handkerchief pointing to another cultist crypt.',
          'Departing from the West Gate into the Dagger Forest, the party descends into the crypt where black-robed cultists chant around a planar rift as bloated corpses emerge.'
        ],
        conclusion: {
          section: '27.3',
          pending: true,
          events: [
            'Cornered back in Gloomhaven, Nilba openly admits The Sect is both stopping the cultists\' demon army and using the delay so the Prime Demon can deliver Gloomhaven from the military and merchants.',
            'At The Sleeping Lion Inn, First Shield Harmon confronts the party over rumors of their ties to The Sect, sparing them arrest for now while warning there will be no choice if they continue.'
          ]
        },
        rewardsPending: true,
        rewards: [
          {
            type: 'Reward',
            label: 'Each character gains 10 EXP and 1 Perk.'
          },
          {
            type: 'Reputation',
            label: 'Gain 1 The Sect reputation.',
            reputationChanges: [
              { faction: 'The Sect', delta: 1 }
            ]
          },
          {
            type: 'New Scenario',
            label: 'Plane of Elemental Power',
            scenarioNumber: 15
          }
        ]
      },
      {
        id: 'scenario-39',
        number: 39,
        status: 'unlocked',
        mapCoord: 'C12',
        title: 'Vibrant Grotto',
        category: 'Scenario',
        unlockedBy: 'Section 67.3',
        complexity: '1/3',
        designer: 'Isaac Childres',
        sourcePage: 'Page 47 & Section 86.1',
        locations: [
          'Copperneck Mountains',
          'Northern Reaches of the Dagger Forest',
          'The Crooked Bone (Sinking Market, Gloomhaven)'
        ],
        goals: 'The scenario is complete when all goal treasure tiles have been looted. At the end of that round, read 86.1.',
        figures: [
          {
            name: 'Hail',
            affiliation: 'Aesther Researcher / Enchanter',
            details: 'Admits she knew about the Gloom and refuses to let "him" do this again. Sends the party for biteroot to scry the Eye of the Elements\' counterpart, then produces a biteroot-paste map and promises to tell them what she can about the Gloom on the way.'
          }
        ],
        summary: [
          'Recognizing the Eye of the Elements as a direct link to the Gloom, Hail admits she knew more than she let on and vows to help stop "him" from attuning to another plane.',
          'To scry for the Eye\'s counterpart, Hail sends the party to a clearing in the northern reaches of the Dagger Forest to gather biteroot, where hostile animals charge through the lush foliage.'
        ],
        conclusion: {
          section: '86.1',
          pending: true,
          events: [
            'Retreating to the Stone Road and back to The Crooked Bone with packs full of biteroot, the party hands the roots over to Hail.',
            'After clanging and explosions from her upstairs workshop, Hail presents a parchment map covered in biteroot paste, noting they also need ritual instructions to unlock the Eye\'s power and promising to explain what she can about the Gloom on the way.'
          ]
        },
        rewardsPending: true,
        rewards: [
          {
            type: 'Prosperity',
            label: 'Gain 1 Prosperity.'
          },
          {
            type: 'New Scenario',
            label: 'Wetlands Ambush',
            scenarioNumber: 40
          }
        ]
      },
      {
        id: 'scenario-90',
        number: 90,
        status: 'unlocked',
        mapCoord: 'M6',
        title: 'Burning Mountain',
        category: 'Scenario',
        unlockedBy: 'Road Event (Event R-06)',
        complexity: '2/3',
        designer: 'Jeremy Kaemmer',
        sourcePage: 'Page 106, Page 126 (Section 126.5) & Section 47.3',
        locations: [
          'Watcher Mountains',
          'Burning Mountain'
        ],
        goals: 'Unknown at this time.',
        figures: [
          {
            name: 'Inox Guide',
            affiliation: 'Inox',
            details: 'Guides the party to a trail at the base of the burning mountain to perform a ritual ("Retrieve the artifacts and cast the greater into the flame") to save their village.'
          }
        ],
        summary: [
          'An Inox guide leads the party to a trail at the base of the quaking, smoking mountain to perform a ritual to save their village: "Retrieve the artifacts and cast the greater into the flame."',
          'Hours up the scorched terrain, the party enters a pair of warm, intricately carved stone doors to find pools of liquid flame glowing red—and demons crawling out of the lava pits.'
        ],
        conclusion: {
          section: '126.5',
          pending: true,
          events: [
            'The party casts the artifact into the pool of liquid flame; the rumbling dissipates, constructs stop, demons vanish, and the soot begins to clear.',
            'On the way back to Gloomhaven, the party passes an encampment of Inox and Savvas celebrating as the mountain sleeps.'
          ],
          rewardNote: 'Gain 1 Prosperity.'
        },
        alternateConclusion: {
          section: '47.3',
          pending: true,
          events: [
            'Bursting back through the stone doors as the shaking reaches a crescendo, the party barely escapes to Gloomhaven amid black skies and falling boulders.',
            'Days later, retracing their steps, they find the Inox village collapsed into a crevasse and scorched almost beyond recognition.'
          ],
          rewardNote: 'Lose 2 Prosperity.'
        },
        rewardsPending: true,
        rewards: [
          {
            type: 'Prosperity',
            label: 'Section 126.5: Gain 1 Prosperity | Alternate (Section 47.3): Lose 2 Prosperity.'
          }
        ]
      },
      {
        id: 'scenario-75',
        number: 75,
        status: 'unlocked',
        mapCoord: 'N5',
        title: 'Rockslide Ridge',
        category: 'Scenario',
        unlockedBy: 'Puzzle Book Page 5 Solve (Section 25.3)',
        complexity: '2/3',
        designer: 'Mathew G. Somers',
        sourcePage: 'Page 91 & Section 126.1',
        locations: [
          'Watcher Mountains',
          'Rockslide Ridge'
        ],
        goals: 'The scenario is complete when all enemies in it are dead and all goal treasure tiles have been looted. At the end of that round, read 126.1.',
        figures: [
          {
            name: 'Dominic Scrim',
            affiliation: 'Researcher, The University',
            details: 'Sent the party to retrieve an inlaid-ruby amulet stolen by Inox from a Demonsgate caravan in the Watcher Mountains.'
          }
        ],
        summary: [
          'Following the map from Dominic Scrim (after solving Puzzle Book Page 5), the party climbs a remote region of the Watcher Mountains to recover a stolen inlaid-ruby talisman from an Inox clan.',
          'Traversing sheer cliffs and constant rock-slide tremors, they brace for a hard climb up to the Inox camp as more falling boulders rumble overhead.'
        ],
        conclusion: {
          section: '126.1',
          pending: true,
          events: [
            'With the Inox defeated, the party searches the cave and finds the scuffed inlaid-ruby amulet among the heaps of belongings.',
            'Returning to Gloomhaven, they hand the talisman to Dominic, who jumps for joy and begins studying it immediately.'
          ]
        },
        rewardsPending: true,
        rewards: [
          {
            type: 'Item',
            label: 'Gain "Ruby Talisman" [152].'
          }
        ]
      },
      {
        id: 'scenario-43',
        number: 43,
        status: 'complete',
        mapCoord: 'L1',
        title: 'Chasing Secrets',
        category: 'Scenario',
        unlockedBy: 'Section 110.4',
        complexity: '2/3',
        designer: 'Dennis Vögele',
        sourcePage: 'Page 52',
        locations: [
          'Watcher Mountains'
        ],
        goals: 'Unknown at this time.',
        figures: [
          {
            name: 'Candlekeeper Olenna Trice',
            affiliation: 'Leader, The Vigil',
            details: 'Blocks the path to the overturned wagon of stolen books, refuses to work with Argeise, and channels a burning scroll into her glowing shield and flaming sword.'
          },
          {
            name: 'Argeise Gantry',
            affiliation: 'Spymaster, Gloomhaven Military',
            details: 'Attempts one last plea to work together for the books before declaring the party will kill the Vigil and take them.'
          }
        ],
        summary: [
          'Standing between the party and the overturned wagon of stolen books, Candlekeeper Olenna Trice refuses Spymaster Argeise\'s plea to cooperate, branding them "Servants of the Enemy."',
          'As Argeise vows to take the books by force, Trice turns a scroll to ash in her hand—infusing her shield with glowing light and her sword with flame—and challenges them: "Convince me."'
        ],
        conclusion: {
          section: '80.3',
          events: [
            'After sparing Candlekeeper Olenna Trice, human party members attend the Vigil\'s Sharing of Knowledge ritual around the fire at the Vigil stronghold.',
            'The Vigil reveals that the Enemy is chained to its master and anchored to this realm by power bound in the Eye of the Elements; breaking that binding requires performing the Rite to Unbind at an unknown temple.',
            'Olenna grants the incantation while declaring the Vigil are not allies. On the way out, the party pockets a map tucked into a pile of books labeled "Place of power?" (draw one random side scenario).'
          ]
        },
        rewards: [
          {
            type: 'Prosperity',
            label: 'Gain 1 Prosperity'
          },
          {
            type: 'Note',
            label: 'Draw one random side scenario'
          },
          {
            type: 'Global Achievement',
            label: 'The Candle Kept'
          },
          {
            type: 'New Scenario',
            label: 'Corrupted Cove',
            scenarioNumber: 69,
            condition: 'Random side scenario (80.3)'
          }
        ]
      },
      {
        id: 'scenario-69',
        number: 69,
        status: 'unlocked',
        mapCoord: 'I9',
        title: 'Corrupted Cove',
        category: 'Scenario',
        unlockedBy: 'Scenario 43 (Random side scenario, 80.3) / Book: Section 132.1',
        complexity: '2/3',
        designer: 'Adam Sadler, Brady Sadler, Drew Penn',
        sourcePage: 'Page 84',
        locations: [
          'Misty Sea',
          'Hook Coast'
        ],
        goals: 'The scenario is complete when the Giant Ooze is dead. At the end of that round, read 36.2.',
        figures: [],
        summary: [
          'Following a crudely drawn map and a letter to a cluster of run-down shanties along the Hook Coast, the party investigates the source of an impurity poisoning the water.',
          'Learning the cove is surrounded by tall cliffs and inaccessible by land, they borrow a small boat from an old Valrath fisherwoman and set out into the Misty Sea.',
          'Guided by a putrid stench and viscous green-and-black water oozing into the sea, they moor inside a dark cliffside cavern—only to find Lurkers blocking their way.'
        ],
        conclusion: null,
        rewards: []
      }
    ];

    let ORGANIZATIONS = [
      {
        name: "The Merchant's Guild",
        hasIcon: true,
        iconSvg: '<svg viewBox="0 0 24 24" class="w-5 h-5 fill-current" aria-hidden="true"><path d="M12 2l2.2 4.2L22 5l-3.5 5.5L21 12l-5 2-2 5-2-2-2 2-2-5-5-2 2.5-1.5L2 5l7.8 1.2L12 2z"/></svg>',
        description: "The Merchant's Guild controls most of the governments that make up human civilization, but Gloomhaven is still ruled by the military. For now..."
      },
      {
        name: 'The Military',
        hasIcon: true,
        iconSvg: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3z"/><path d="M12 3v18" stroke-width="1.4"/><circle cx="12" cy="11" r="2.2" fill="currentColor"/></svg>',
        description: 'Gloomhaven is on the frontier of civilization, and the frontier is a dangerous place. The Military runs Gloomhaven and strives to keep it safe, although some are unhappy about the harsh rules they employ to make that happen.'
      },
      {
        name: 'The Sect',
        hasIcon: true,
        iconSvg: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v13"/><path d="M8 6l4-3 4 3"/><path d="M7 9v2a5 5 0 0010 0V9"/><ellipse cx="12" cy="18" rx="6" ry="2.2"/></svg>',
        description: 'A mysterious organization who serves a powerful individual concerned about the rise in cultists summoning demons. The Sect wants to save Gloomhaven, but can be a little vague on what exactly that means...'
      },
      {
        name: 'Sin-Ra Syndicate',
        hasIcon: false,
        iconSvg: '',
        description: 'A criminal organization comprised of many independent sleeper cells. Members can identify each other by revealing a Black Card. The Sin-Ra keeps a low profile, but their thieves and assassins operate with ruthless efficiency.'
      },
      {
        name: 'Temple of the Great Oak',
        hasIcon: false,
        iconSvg: '',
        description: 'A religious order dedicated to serving all those who need protection. Practitioners believe in the blessings bestowed by the Great Oak they worship.'
      },
      {
        name: 'The Vigil',
        hasIcon: false,
        iconSvg: '',
        description: 'A secret society of human-supremacists who believe they alone are capable of stopping the return of a great evil. They are popular within the military.'
      }
    ];

    let PARTY_MEMBERS = {
      current: [
        {
          id: "party-zoidberg",
          name: "Dr. Zoidberg",
          charClass: "Sawbones",
          level: 4,
          icon: "saw",
          status: "Active",
          profileImage: "./assets/zoidberg_portrait.jpg",
          bio: "A Sawbones in the tradition of the Great Oak's battlefield surgeons, Dr. Zoidberg joined the company in the wake of the Gloomhaven University explosion (Scenario 62: Alchemy Lab) and Scribbles' retirement. Serving as the party's senior veteran, he has patched the company through the Corpsewood bandit raid (Scenario 66), the frozen cathedral of the Palace of Ice (Scenario 58), the collapse of the Ruinous Rift (Scenario 9), and The Vigil's ambush in the Secluded Valley (Scenario 42)—proving that whatever mystique surrounds a Sawbones' methods, they keep the company standing.",
          notes: "Joined the party following Scenario 62: Alchemy Lab."
        },
        {
          id: "party-wyrm",
          name: "Wyrm",
          charClass: "Plagueherald",
          level: 4,
          icon: "plagueherald",
          status: "Active",
          profileImage: "./assets/wyrm_portrait.jpg",
          bio: "A Harrower hive-mind of thousands of insects shaped into a vaguely Human silhouette, Wyrm was born in the crystalline cathedral of the Palace of Ice (Scenario 58). When Onyx struck the altar with the Scepter of Xorn and fell to the condensed green vortex, a swarm burst from the corpse proclaiming: \"The Herald of Xorn has emerged! The plague will walk the earth once more!\" Marching with the company since, Wyrm has brought Xorn's decay to the demons of the Ruinous Rift (Scenario 9) and The Vigil's ambush in the Secluded Valley (Scenario 42).",
          notes: "Onyx reborn as Wyrm the Plagueherald following Scenario 58: Palace of Ice."
        },
        {
          id: "party-mama-little",
          name: "Mama & Little",
          charClass: "Wildfury",
          level: 4,
          icon: "wildfury",
          status: "Active",
          profileImage: "./assets/mama_little_portrait.jpg",
          bio: "A Vermling Wildfury attuned to the wrath of the wilds, Mama & Little joined the company following the Corpsewood rescue (Scenario 66: A Friend in Need) and Lumi Lovri's retirement—where a staff-wielding Vermling calmed Lumi's bear cub and took it into the wilds. Stepping onto the frontline alongside Dr. Zoidberg, they have fought through the frozen Palace of Ice (Scenario 58), held the line while Hail collapsed the Ruinous Rift (Scenario 9), and battled through The Vigil's ambush in the Secluded Valley (Scenario 42).",
          notes: "Joined the party following Scenario 66: A Friend in Need and Lumi Lovri's retirement."
        },
        {
          id: "party-whisper",
          name: "Whisper",
          charClass: "Soultether",
          level: 4,
          icon: "soulthether",
          status: "Active",
          profileImage: "./assets/whisper_portrait.jpg",
          bio: "A translucent Aesther Soultether pulled across the planar veil at The Crooked Bone when Catalyst's final enhancement gave Hail a tether to grab—carving a portal into the air to tug on the \"rope\" and draw a bewildered Whisper into the world. Stepping in as Catalyst retired (Section 86.5), Whisper quickly proved their command over planar connections, fighting beside Hail to seal the Ruinous Rift (Scenario 9) and facing down The Vigil's ambush in the Secluded Valley (Scenario 42).",
          notes: "Joined the party following Catalyst the Tinkerer's retirement."
        }
      ],
      previous: [
        {
          id: "party-stryve",
          name: "Stryve",
          charClass: "Cragheart",
          icon: "skull",
          status: "KIA",
          profileImage: "./assets/stryve_portrait.jpg",
          bio: "A founding Savvas Cragheart of the company, Stryve answered Jekserah's summons at The Sleeping Lion and helped carve the party's first path through the Black Barrow and the Barrow Lair. His run ended abruptly in action between Scenario 2 and Scenario 3—leaving behind one unforgettable epitaph: \"Who could have guessed....ranged attacks\" -Stryve.",
          notes: "Killed in action between Scenario 2 and Scenario 3. \"Who could have guessed....ranged attacks\" -Stryve."
        },
        {
          id: "party-onyx",
          name: "Onyx",
          charClass: "Bruiser",
          icon: "bruiser",
          status: "Reborn as Wyrm",
          profileImage: "./assets/onyx_portrait.jpg",
          bio: "An Inox Bruiser who stepped into the company's frontline after Stryve fell in action. Driven by a vision from the Scepter of Xorn, Onyx led the party high into the freezing Copperneck Mountains to the crystalline cathedral of the Palace of Ice (Scenario 58). When he struck the altar with the Scepter, the shattered tomb unleashed a swirling green vortex that disintegrated their foes—then condensed into a beam that pierced his chest, killing him on the ice as a swarm of insects burst forth and Onyx was reborn as Wyrm the Plagueherald.",
          notes: "Joined after Stryve was KIA; completed Personal Quest (Scenario 58: Palace of Ice) and was reborn as Wyrm the Plagueherald."
        },
        {
          id: "party-scribbles",
          name: "Scribbles aka \"Minotaur\"",
          charClass: "Mindthief",
          icon: "brain",
          status: "Retired",
          profileImage: "./assets/scribbles_portrait.jpg",
          bio: "A founding Vermling Mindthief who helped Professor Haltrip at Gloomhaven University gather the final ingredients needed to stabilize his alchemical cure—braving enraged beasts in Dagger Forest to harvest passionivy fruit (Scenario 61: Dangerous Grove) and surviving the university lab's fallout (Scenario 62). With his personal quest fulfilled, Scribbles retired in Section 118.3 to pursue other interests before his time was up, leaving the company hoping his life remains fulfilling.",
          notes: "Completed Personal Quest (unlocked Scenario 61: Dangerous Grove) and retired in Section 118.3."
        },
        {
          id: "party-lumi",
          name: "Lumi Lovri",
          charClass: "Spellweaver",
          icon: "spellweaver",
          status: "Retired",
          profileImage: "./assets/lumi_portrait.jpg",
          bio: "A founding Orchid Spellweaver whose personal quest (Section 122.5 · Adoptive Parent) turned a detour into the Corpsewood into a desperate rescue after bandits kidnapped her bear cub. Fighting alongside a Vermling wielding a gnarled wooden staff to clear the bandit cave (Scenario 66: A Friend in Need), Lumi realized the cub could never stay safe in a mercenary's life, entrusted it to the Vermling, and retired from the company back in Gloomhaven.",
          notes: "Completed Personal Quest (Section 122.5 · Adoptive Parent, unlocked Scenario 66: A Friend in Need) and retired."
        },
        {
          id: "party-catalyst",
          name: "Catalyst",
          charClass: "Tinkerer",
          icon: "tinkerer",
          status: "Retired",
          profileImage: "./assets/catalyst_portrait.jpg",
          bio: "A founding Quatryl Tinkerer whose pursuit of Augmented Abilities (Section 71.2) brought the party to The Crooked Bone for a final enhancement. There, Catalyst noticed something weighing on Hail's mind—leading Hail to trace a voice tugging on the orb's enhancements, carve a portal into the air, and pull the Aesther Whisper into the world. With his objectives complete, Catalyst retired in Section 86.5 to finally put the inventions rattling around in his mind into practice.",
          notes: "Completed Personal Quest (Section 71.2 · Augmented Abilities) and retired in Section 86.5."
        }
      ]
    };

    let FIGURE_BIOS = {
      'Jekserah': {
        displayName: 'Jekserah',
        bio: "The Valrath merchant who first sought your mercenary services. She could be a mighty ally, but be careful. She's only interested in what's best for her—and her purse."
      },
      'First Shield Nithran Harmon': {
        displayName: 'First Shield Nithran Harmon',
        bio: 'First Shield of the City Guard, a high-ranking human commander of the Gloomhaven military. They believe in the importance of the military in keeping Gloomhaven safe, but are constantly under-resourced and under-staffed—which is why they often hire you to help.'
      },
      'Argeise Gantry': {
        displayName: 'Spymaster Argeise Gantry',
        bio: "A Quatryl spymaster for Gloomhaven's military. She reports to Nithran Harmon, and frequently supplies you with critical information as to the whereabouts of troublemakers the military needs you to deal with."
      },
      'Hail': {
        displayName: 'Hail',
        bio: "A powerful but aloof Aesther who has made her home in a derelict tavern called The Crooked Bone. If you come across interplanar portals, powerful artifacts, or anything else beyond your understanding, she's your expert... if you can pique her interest."
      },
      'Councilwoman Vale': {
        displayName: 'Councilwoman Victoria Vale',
        bio: 'A no-nonsense Valrath who drives toward military might through her actions on the City Council. She is in frequent opposition to Councilman Greymare.'
      },
      'Nilba': {
        displayName: 'Nilba',
        bio: 'A Savvas who represents the mysterious organization known as The Sect. Nilba knows a suspicious amount about demons and routinely offers information in exchange for assistance with unpleasant tasks.'
      },
      'Candlekeeper Olenna Trice': {
        displayName: 'Candlekeeper Olenna Trice',
        bio: 'As the de facto spiritual and militaristic leader of The Vigil, she holds the title "Candlekeeper." Trice looks down on non-humans with great disdain.'
      },
      'Dominic Scrim': {
        displayName: 'Dominic Scrim',
        bio: "A small, bearded human who officially watches over the town's records in an auxiliary library at the University. He is passionate about researching the complicated history of Gloomhaven and discovering its many secrets."
      }
    };

    let CAMPAIGN_SHEET = {
  "partyName": "Ex Cineribus",
  "inspiration": 0,
  "reputationAdjustments": {
    "The Sect": 2,
    "The Merchant's Guild": 0,
    "The Military": 4
  },
  "reputationPeaks": {
    "The Sect": 5,
    "The Merchant's Guild": 2,
    "The Military": 9
  },
  "reputationLocksUnlocked": {
    "The Sect": false,
    "The Merchant's Guild": false,
    "The Military": false
  },
  "reputationMilestonesTriggered": {
    "The Sect": [],
    "The Merchant's Guild": [],
    "The Military": [
      "9 (Section 83.3)"
    ]
  },
  "additionalReputationSections": [
    {
      "faction": "Any",
      "section": "C-57",
      "requirement": "≥13 rep with one faction (Add C-57 to City Events)",
      "checked": false
    },
    {
      "faction": "The Sect",
      "section": "29.1",
      "requirement": "≥6 rep & Scenario 11",
      "checked": false
    },
    {
      "faction": "The Sect",
      "section": "133.5",
      "requirement": "12 rep & Scenarios 19 & 20",
      "checked": false
    },
    {
      "faction": "The Merchant's Guild",
      "section": "49.1",
      "requirement": "≥6 rep & Scenario 8",
      "checked": false
    },
    {
      "faction": "The Merchant's Guild",
      "section": "41.3",
      "requirement": "12 rep & Scenarios 21 & 22",
      "checked": false
    },
    {
      "faction": "The Military",
      "section": "46.3",
      "requirement": "≥6 rep & Scenario 10",
      "checked": false
    },
    {
      "faction": "The Military",
      "section": "39.3",
      "requirement": "12 rep & Scenarios 17 & 18",
      "checked": false
    }
  ],
  "prosperity": {
    "level": 3,
    "checksInCurrentTier": 8,
    "checksNeededForNext": 9,
    "nextLevel": 4,
    "nextSection": "54.2",
    "triggeredSections": [
      "48.2 (Prosperity 3)"
    ]
  },
  "greatOakSanctuary": {
    "donations": 25,
    "goldDonated": 250,
    "prosperityMilestonesClaimed": 6,
    "checksTowardNext": 1,
    "checksPerMilestone": 4
  },
  "imbuement": {
    "checks": 2,
    "checksTowardNext": 2,
    "checksPerMilestone": 4,
    "nextMilestone": "+1 Prosperity (at 4 checks)",
    "nextSection": "133.2 (at 8 checks)"
  },
  "firstRetirementTriggered": true,
  "firstRetirementSection": "68.4",
  "classesUnlocked": [
    "Soultether",
    "Plagueherald",
    "Sawbones",
    "Wildfury"
  ],
  "notes": "15 gold"
};

    let CAMPAIGN_VERSION = 5;
    let CAMPAIGN_UPDATED_AT = '';
