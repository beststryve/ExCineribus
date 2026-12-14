/**
 * Ex Cineribus — Gloomhaven 2nd Edition City Event Cards — Batch 04 (CE-61 to CE-80)
 *
 * Source: Merged & verified from Lurkars/gloomhavensecretariat
 *         (data/gh2e/events.json + data/gh2e/label/events/en.json)
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerCityEvents !== 'function') return;
  window.ExCineribusBooks.registerCityEvents({
  "61": {
    "number": 61,
    "code": "CE-61",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"That's close enough.\" At just past midnight, you find yourself in an alley behind the Sleeping Lion. A hooded figure is several paces away, conveniently standing in shadow despite the moonlight. An unsigned note inexplicably appeared at your table an hour ago, addressed to \"Valiant Heroes,\" and leading you here.",
      "\"Councilman Myte. He thinks he's above the law.\" The voice sounds strained, as though he's trying to mask his speech with a veil of baritone. Still, it sounds oddly familiar. \"But there is evidence, if you know where to look. If you know the right questions.\" The figure points to a twine-wrapped package leaning against the wall, which you gingerly pick up.",
      "\"He uses them, then they disappear. You've done well for this city. There are things I know. Things I see. But I cannot be in all places. Read the package. Wield this, and govern him accordingly. I will try to get you more when I can.\" With that, he recedes into the shadows, heels clicking away against the cobblestones."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Let the mysterious informant depart.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You rip open the package and find a logbook. The pages detail eight young interns working for Councilman Myte, each of which never made it to their two-month review. Clear records detail dates and times for payments, but the ledger shows the final payments were never made. You stow the book in your satchel and consider the best time to use this information."
            ],
            "effects": [
              "Gain 'Blackmailer' trait",
              "Add City Event C-62 to the deck",
              "Add City Event C-63 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-62"
              },
              {
                "deck": "city",
                "code": "C-63"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Pursue and unmask the mysterious informant.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "If someone wants to use your services, you want to know why. He has a head start, but you close the gap to the hooded figure. You grasp at his cloak and attempt to tackle him to the ground, but he deftly twists and rolls, leaving you holding nothing but fabric. Whoever this is, they're well-trained. He smashes a vial of something into the wall beside you and a choking gas leaves you panting. When it clears, he's gone.",
              "Waiting to regain your breath, you tear open the package he left. Inside is a logbook of records which details Councilman Myte hiring interns, then their subsequent disappearance just before they reach their third month of employment. Curious."
            ],
            "effects": [
              "Start next scenario with Muddle",
              "Gain 'Blackmailer' trait",
              "Add City Event C-62 to the deck",
              "Add City Event C-63 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-62"
              },
              {
                "deck": "city",
                "code": "C-63"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Let the mysterious informant depart.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You rip open the package and find a logbook. The pages detail eight young interns working for Councilman Myte, each of which never made it to their two-month review. Clear records detail dates and times for payments, but the ledger shows the final payments were never made. You stow the book in your satchel and consider the best time to use this information."
          ],
          "effects": [
            "Gain 'Blackmailer' trait",
            "Add City Event C-62 to the deck",
            "Add City Event C-63 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-62"
            },
            {
              "deck": "city",
              "code": "C-63"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Pursue and unmask the mysterious informant.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "If someone wants to use your services, you want to know why. He has a head start, but you close the gap to the hooded figure. You grasp at his cloak and attempt to tackle him to the ground, but he deftly twists and rolls, leaving you holding nothing but fabric. Whoever this is, they're well-trained. He smashes a vial of something into the wall beside you and a choking gas leaves you panting. When it clears, he's gone.",
            "Waiting to regain your breath, you tear open the package he left. Inside is a logbook of records which details Councilman Myte hiring interns, then their subsequent disappearance just before they reach their third month of employment. Curious."
          ],
          "effects": [
            "Start next scenario with Muddle",
            "Gain 'Blackmailer' trait",
            "Add City Event C-62 to the deck",
            "Add City Event C-63 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-62"
            },
            {
              "deck": "city",
              "code": "C-63"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "62": {
    "number": 62,
    "code": "CE-62",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "After an hour of waiting in a well-appointed, overly perfumed lobby, you are invited into the working quarters of Councilman Myte. You draw the doors closed behind you as you enter, sinking into the soft kivak-leather seats. The office is warm, a pleasant fire roaring in a too-large fireplace at the side of the room.",
      "\"Please excuse the delay, my intern is new and failed to alert me. To what do I owe the pleasure of such company today? I am always willing to meet with my constituents.\" The plump Orchid smiles a charming smile that sends a shiver through you.",
      "You spread the logbook showcasing the disappearances of his interns on his desk, thumbing through the pages. The color drains from his face. \"Where did you get this?\" He sneers, hate bubbling through him. \"No-never mind. What do you want? I'll pay anything for it.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Sell it to him for 30 gold.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"This is the original, but if you have made any copies, I will assure you it is the last mistake of your lives. You will find me a pugnacious adversary.\" He opens a desk drawer and aggressively tosses a coin purse towards you. You take the time to count it, slowly. When all is confirmed, he snatches the logbook and casts it immediately into the fire. \"Now get out of my sight!\""
            ],
            "effects": [
              "Gain 30 collective gold",
              "Lose 'Blackmailer' trait",
              "Remove City Event C-63 from the game"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Sell it to him for a favor for your preferred faction.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Yes, fine. Fine! I will see to it that your requests are effected. Now, the book-and this had best be the only copy, or you will find my reach, and my anger, knows no bounds.\" He snatches the logbook and casts it immediately into the fire. \"Now get out of here.\""
            ],
            "effects": [
              "Gain 2 reputation with any one faction of your choice.",
              "Lose 'Blackmailer' trait",
              "Remove City Event C-63 from the game"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "Refuse to sell it to him-you merely want him to know you have it.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "A week later, you return to your lodging to find the room has been overturned-your belongings are scattered everywhere, and a sticky black sludge has been poured over your bedsheets. There's nothing to confirm who you owe the visit to, but you have a decent hunch. Still worth it."
            ],
            "effects": [
              "Lose 10 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Sell it to him for 30 gold.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"This is the original, but if you have made any copies, I will assure you it is the last mistake of your lives. You will find me a pugnacious adversary.\" He opens a desk drawer and aggressively tosses a coin purse towards you. You take the time to count it, slowly. When all is confirmed, he snatches the logbook and casts it immediately into the fire. \"Now get out of my sight!\""
          ],
          "effects": [
            "Gain 30 collective gold",
            "Lose 'Blackmailer' trait",
            "Remove City Event C-63 from the game"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Sell it to him for a favor for your preferred faction.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Yes, fine. Fine! I will see to it that your requests are effected. Now, the book-and this had best be the only copy, or you will find my reach, and my anger, knows no bounds.\" He snatches the logbook and casts it immediately into the fire. \"Now get out of here.\""
          ],
          "effects": [
            "Gain 2 reputation with any one faction of your choice.",
            "Lose 'Blackmailer' trait",
            "Remove City Event C-63 from the game"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Refuse to sell it to him-you merely want him to know you have it.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "A week later, you return to your lodging to find the room has been overturned-your belongings are scattered everywhere, and a sticky black sludge has been poured over your bedsheets. There's nothing to confirm who you owe the visit to, but you have a decent hunch. Still worth it."
          ],
          "effects": [
            "Lose 10 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "63": {
    "number": 63,
    "code": "CE-63",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You've just come through the city gates from your latest excursion when a cautious figure starts walking in lockstep with you.",
      "\"Psst! Hey! I hear you've got something of interest on Councilman Myte. I'm a reporter for the Haven Herald.\"",
      "You feign not having heard her and continue on your way-no point in leaking something to the press before you can get to the bottom of it yourself.",
      "\"Hey. Hey!\" She jogs alongside you to keep up with your brisk pace. \"The people have a right to know who is representing them. I've been tracking this story for weeks and all I need is the smallest bit of evidence-heck, even anonymously-so I can break this wide open. I think he's been killing his interns. Don't they deserve justice? It'll never be traced back to you.\"",
      "She stops, letting you get a few feet away, then follows up with her best and final argument: \"I can pay.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Accept 25 gold in exchange for the logbook of evidence.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You open the paper the next day to read the explosive piece about Councilman Myte, but can't find it anywhere. You do find an obituary mourning the loss of a young reporter found dead in her apartment, though."
            ],
            "effects": [
              "Gain 25 collective gold",
              "Lose 'Blackmailer' trait",
              "Remove City Event C-62 from the game"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Refuse the reporter.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You brush the young woman off, refusing to give up your intel in pursuit of some splashy story. You'll find justice for those interns your own way."
            ],
            "effects": [
              "No effect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Accept 25 gold in exchange for the logbook of evidence.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You open the paper the next day to read the explosive piece about Councilman Myte, but can't find it anywhere. You do find an obituary mourning the loss of a young reporter found dead in her apartment, though."
          ],
          "effects": [
            "Gain 25 collective gold",
            "Lose 'Blackmailer' trait",
            "Remove City Event C-62 from the game"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Refuse the reporter.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You brush the young woman off, refusing to give up your intel in pursuit of some splashy story. You'll find justice for those interns your own way."
          ],
          "effects": [
            "No effect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "64": {
    "number": 64,
    "code": "CE-64",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Come in, friends! It's time.\" Your old friend-turned-councilmember invites you into their office. The room is well-appointed in a style befitting the former mercenary. \"Help yourselves to anything in the cabinet, the imported Darkwater is quite nice.\"",
      "You find your way over to a set of chairs, and your old friend leans in close.",
      "\"I've been doing some digging on my fellow Councilman Myte. He is scum-murderous scum, I'd wager. I've had evidence, but I haven't been able to definitively prove any of it in a way he couldn't flex his political power to get out of... until now. I've spent hundreds in gold tracking his movement, bribing anyone who ever interacted with the man. I think I know where the bodies are buried. Quite literally.\" You can't help but feel this sort of skullduggery truly suits the new councilmember.",
      "\"Political power is useful, but I've reached the point where I need the strength of a mercenary to finish this. I can't get my hands dirty anymore, but I could think of no one I trust more than you.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to help your old friend take down Councilman Myte.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"If my source is correct-and they'd better be, for what I paid-there's an unmarked graveyard not far from here, in the Corpsewood. Councilman Myte makes a trip that direction every other month, which coincides directly with when he gets a new intern... and his old one goes missing. The last one was a young woman, excited for the opportunity to work for a council member. Her mother said she wore a necklace with a feather on it.\"",
              "Your old friend looks away for a moment, then steels their resolve. \"It's distasteful, but I need you to find her.\" The council member grits their teeth. \"Bring a shovel.\""
            ],
            "effects": [
              "Unlock Scenario 81"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              81
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "It's been a while, so remind the esteemed councilmember that mercenaries don't work for free.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Right, of course. I wouldn't dream of sending you off without an advance.\" You're not totally convinced the newly minted politician wasn't angling for a favor. \"If my source is correct-and they'd better be, for what I paid-there's an unmarked graveyard not far from here, in the Corpsewood. Councilman Myte makes the trip that direction every other month, which coincides directly with when he gets a new intern... and his old one goes missing. The last one was a young woman, excited for the opportunity to work for a council member. Her mother said she wore a necklace with a feather on it.\"",
              "Your old friend looks away for a moment, then steels their resolve. \"It's distasteful, but I need you to find her.\" The council member grits their teeth. \"Bring a shovel.\""
            ],
            "effects": [
              "Gain 20 collective gold",
              "Unlock Scenario 81"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              81
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Agree to help your old friend take down Councilman Myte.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"If my source is correct-and they'd better be, for what I paid-there's an unmarked graveyard not far from here, in the Corpsewood. Councilman Myte makes a trip that direction every other month, which coincides directly with when he gets a new intern... and his old one goes missing. The last one was a young woman, excited for the opportunity to work for a council member. Her mother said she wore a necklace with a feather on it.\"",
            "Your old friend looks away for a moment, then steels their resolve. \"It's distasteful, but I need you to find her.\" The council member grits their teeth. \"Bring a shovel.\""
          ],
          "effects": [
            "Unlock Scenario 81"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            81
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "It's been a while, so remind the esteemed councilmember that mercenaries don't work for free.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Right, of course. I wouldn't dream of sending you off without an advance.\" You're not totally convinced the newly minted politician wasn't angling for a favor. \"If my source is correct-and they'd better be, for what I paid-there's an unmarked graveyard not far from here, in the Corpsewood. Councilman Myte makes the trip that direction every other month, which coincides directly with when he gets a new intern... and his old one goes missing. The last one was a young woman, excited for the opportunity to work for a council member. Her mother said she wore a necklace with a feather on it.\"",
            "Your old friend looks away for a moment, then steels their resolve. \"It's distasteful, but I need you to find her.\" The council member grits their teeth. \"Bring a shovel.\""
          ],
          "effects": [
            "Gain 20 collective gold",
            "Unlock Scenario 81"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            81
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "65": {
    "number": 65,
    "code": "CE-65",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You're heading out the city gates when you're pushed aside by some gruff-looking guards. They're cordoning off a pathway for some returning high-ranking official coming into town, and for security reasons, they won't be able to let you through until the VIP passes.",
      "After a few minutes delay, you finally catch a glimpse: to your great surprise, it's none other than your old mercenary-friend-turned-politician. You wave and after security confirms the connection, you're granted an in-person audience.",
      "\"Friends! How is mercenary life treating you?\" You recount a few quick anecdotes as aides and citizens stream past, each earning a nod or a handshake from the new councilmember. After a few moments, they drop the political veneer and it's like you're talking to your old friend again. \"Tell me-I've had some difficulty really getting a handle on how Gloomhaven is faring. What's the word from the streets?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Tell the councilmember that life for the average citizen is hard.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You give a list of grievances. Your old mercenary friend takes copious notes, and it seems like they sincerely want to help. \"Thank you-that grounded perspective is what I've been missing. I'll do everything I can to help.\"",
              "When you finally part ways, you can't help feeling like you encountered a celebrity-one that can actually make a difference."
            ],
            "effects": [
              "Gain 1 Prosperity"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Tell the councilmember that taxes are too high, and it's stifling shop sales.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You explain that the taxation of the merchants has prevented them from making enough profit to bring new goods into town, and everything for sale has grown stale. The council member takes copious notes, and it seems like they sincerely want to help. \"Thank you-that grounded perspective is what I've been missing. I'll do everything I can to help.\"",
              "When you finally part ways, you can't help feeling like you encountered a celebrity-one that can actually make a difference. You've just started on your journey when a mousy council aide catches up to you, panting. \"Excuse me! The council member asked that I get this your way immediately!\" It's a wrapped box with a note from your old friend.",
              "It reads: \"Let's each make Gloomhaven better our own way.\""
            ],
            "effects": [
              "Gain 1 Random Item Design"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Tell the councilmember that life for the average citizen is hard.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You give a list of grievances. Your old mercenary friend takes copious notes, and it seems like they sincerely want to help. \"Thank you-that grounded perspective is what I've been missing. I'll do everything I can to help.\"",
            "When you finally part ways, you can't help feeling like you encountered a celebrity-one that can actually make a difference."
          ],
          "effects": [
            "Gain 1 Prosperity"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Tell the councilmember that taxes are too high, and it's stifling shop sales.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You explain that the taxation of the merchants has prevented them from making enough profit to bring new goods into town, and everything for sale has grown stale. The council member takes copious notes, and it seems like they sincerely want to help. \"Thank you-that grounded perspective is what I've been missing. I'll do everything I can to help.\"",
            "When you finally part ways, you can't help feeling like you encountered a celebrity-one that can actually make a difference. You've just started on your journey when a mousy council aide catches up to you, panting. \"Excuse me! The council member asked that I get this your way immediately!\" It's a wrapped box with a note from your old friend.",
            "It reads: \"Let's each make Gloomhaven better our own way.\""
          ],
          "effects": [
            "Gain 1 Random Item Design"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "66": {
    "number": 66,
    "code": "CE-66",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You head to the Sinking Market, hoping to find some cheap supplies, when you are surprised to see a crowd gathered in the distance. You push your way through and see a host of dead bodies in the street, covered in insects and strange pustules on their skin.",
      "Nearby, a woman screams in terror and runs away. Other more curious onlookers inch closer, trying to get a better view of the grotesque scene."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Help dispose of the corpses as quickly as possible.",
        "outcomes": [
          {
            "condition": "Party has trait: Immunity",
            "narrative": [
              "You ward everyone away while you load the bodies onto a cart, take them outside the city, and burn them. You return to a group of guards who don't appreciate disposing of dead bodies before they can investigate them.",
              "You wash and manage to pass for clean. Well, at least as clean as normal."
            ],
            "effects": [
              "Lose 1 Reputation with The Military"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You ward everyone away while you load the bodies onto a cart, take them outside the city, and burn them. You return to a group of guards who don't appreciate disposing of dead bodies before they can investigate them.",
              "Hours later, you find an odd growth on your arm. Lancing the pustule produces a murky liquid that reeks of sewage. It passes, but not soon enough."
            ],
            "effects": [
              "Start next scenario with Poison",
              "Lose 1 Reputation with The Military"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Investigate the corpses.",
        "outcomes": [
          {
            "condition": "Party has trait: Herald Of Xorn",
            "narrative": [
              "You approach the corpses with morbid fascination. The number of insects is alarming, as are the diseased sores.",
              "You call out an invitation to the skittering creatures covering the corpses. The assembled crowd watches in horror as they skitter up your cloak and into your being. Consumption never felt so good."
            ],
            "effects": [
              "Draw 1 extra battle goal(s) next scenario"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You approach the corpses with morbid fascination. The number of insects is alarming, as are the diseased sores.",
              "The disease spreads throughout the Sinking Market, killing many more people. Supplies grow scarce."
            ],
            "effects": [
              "Until you successfully complete a scenario, the cost of purchasing all items is increased by 5 gold."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Help dispose of the corpses as quickly as possible.",
      "outcomes": [
        {
          "condition": "Party has trait: Immunity",
          "narrative": [
            "You ward everyone away while you load the bodies onto a cart, take them outside the city, and burn them. You return to a group of guards who don't appreciate disposing of dead bodies before they can investigate them.",
            "You wash and manage to pass for clean. Well, at least as clean as normal."
          ],
          "effects": [
            "Lose 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You ward everyone away while you load the bodies onto a cart, take them outside the city, and burn them. You return to a group of guards who don't appreciate disposing of dead bodies before they can investigate them.",
            "Hours later, you find an odd growth on your arm. Lancing the pustule produces a murky liquid that reeks of sewage. It passes, but not soon enough."
          ],
          "effects": [
            "Start next scenario with Poison",
            "Lose 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Investigate the corpses.",
      "outcomes": [
        {
          "condition": "Party has trait: Herald Of Xorn",
          "narrative": [
            "You approach the corpses with morbid fascination. The number of insects is alarming, as are the diseased sores.",
            "You call out an invitation to the skittering creatures covering the corpses. The assembled crowd watches in horror as they skitter up your cloak and into your being. Consumption never felt so good."
          ],
          "effects": [
            "Draw 1 extra battle goal(s) next scenario"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You approach the corpses with morbid fascination. The number of insects is alarming, as are the diseased sores.",
            "The disease spreads throughout the Sinking Market, killing many more people. Supplies grow scarce."
          ],
          "effects": [
            "Until you successfully complete a scenario, the cost of purchasing all items is increased by 5 gold."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "67": {
    "number": 67,
    "code": "CE-67",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You enter the grand foyer of the § 125.4 to visit your old friend-turned-Innkeeper, but are met with an unfamiliar face at the reception desk. A well-dressed Vermling sits cross-legged, a pen in hand as she completes some paperwork. She greets you with a smile as you approach.",
      "\"Oh, hello! Welcome to the newest-and finest-establishment in Gloomhaven. Do you have a reservation?\" You explain that you're just there to visit the innkeeper, who you used to adventure with.",
      "\"Oh! You must be the mercenaries! Boss hasn't been around the last few days. Went to go convince the people at Crossroads Station to send people our way instead of to those big, established inns.\" With a snap of her fingers, she pulls a sealed envelope from under the desk. \"Boss did say to give you this if you came around.\" You tear open the envelope.",
      "\"Went to Crossroads Station. Something's wrong out there. If you're reading this, it went bad. Come find me.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Tell the Vermling concierge what's going on.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Oh, so it's a rescue op?\" The Vermling swivels around in her chair. \"Probably want the mission room, then.\" She pulls a lever under the reception desk, and the wall to your right slides open, revealing a veritable armory of weapons and equipment hidden behind an ordinary-looking wall. \"Boss is a little... cautious. Still keeps some weird hobbies. Guess you can't take the mercenary out of a person, really.\"",
              "Across the wall is a blueprint for something you haven't seen before. The Vermling concierge sees your interest. \"Boss was working on that, says it'll be pretty great when it's finished. You're welcome to it if you think it'll help. Just bring Boss back safely, yeah?\""
            ],
            "effects": [
              "Gain 1 Random Item Design",
              "Unlock Scenario 85"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              85
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Don't alarm the Vermling concierge with your concerns.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You thank the Vermling concierge for her time and avoid hinting that anything is amiss. \"Thanks for stopping in. I'll let Boss know you stopped by.\"",
              "If your old friend needs help, you'll answer the call."
            ],
            "effects": [
              "Unlock Scenario 85"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              85
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Tell the Vermling concierge what's going on.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Oh, so it's a rescue op?\" The Vermling swivels around in her chair. \"Probably want the mission room, then.\" She pulls a lever under the reception desk, and the wall to your right slides open, revealing a veritable armory of weapons and equipment hidden behind an ordinary-looking wall. \"Boss is a little... cautious. Still keeps some weird hobbies. Guess you can't take the mercenary out of a person, really.\"",
            "Across the wall is a blueprint for something you haven't seen before. The Vermling concierge sees your interest. \"Boss was working on that, says it'll be pretty great when it's finished. You're welcome to it if you think it'll help. Just bring Boss back safely, yeah?\""
          ],
          "effects": [
            "Gain 1 Random Item Design",
            "Unlock Scenario 85"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            85
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Don't alarm the Vermling concierge with your concerns.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You thank the Vermling concierge for her time and avoid hinting that anything is amiss. \"Thanks for stopping in. I'll let Boss know you stopped by.\"",
            "If your old friend needs help, you'll answer the call."
          ],
          "effects": [
            "Unlock Scenario 85"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            85
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "68": {
    "number": 68,
    "code": "CE-68",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "In the middle of an intersection stands an older gentleman, frantically pawing through maps of the area, a heavy canvas bag on his hip. He finally decides on a direction, only to stop a few steps in to re-evaluate. He's getting nowhere, and none of the passersby seem interested in getting tangled up with whatever is troubling him.",
      "He makes eye contact with you and tries again. \"Excuse me, my delegation is arriving soon and I am supposed to secure housing. I was told to go to the Wayward Inn in the Traveler's District, but I can't find it for the life of me. Could you give me directions?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Direct him to the Wayward Inn.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The Wayward Inn, owned by none other than the Greymare family, isn't hard to find, even for someone who hasn't visited Gloomhaven before. It's the most prominent structure in the Traveler's District, with a purple roof that crests high over other buildings to ensure a guest's view by a wide margin. You direct the old man northward and he gives a thankful sigh of relief, handing over a few coins for the trouble."
            ],
            "effects": [
              "Gain 10 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Encourage him to go to a new inn run by an old friend of yours instead.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "It's an opportunity to support your friend's new business, so you'll take time out of your day to help make a sale. You walk the gentleman over to your old adventuring partner's inn, assuring him it'll be a much better-and more cost effective-alternative for him and his guests.",
              "\"Thank you, truly. I've seen so many neer-do-wells in my time, I felt I was surely going to be accosted any moment. I appreciate the kindness-and you said you knew the proprietor of this establishment? They're trustworthy? I have a delegation of twelve coming in from Keyport, so we'll need a number of rooms...\""
            ],
            "effects": [
              "Gain 1 Prosperity"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Direct him to the Wayward Inn.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The Wayward Inn, owned by none other than the Greymare family, isn't hard to find, even for someone who hasn't visited Gloomhaven before. It's the most prominent structure in the Traveler's District, with a purple roof that crests high over other buildings to ensure a guest's view by a wide margin. You direct the old man northward and he gives a thankful sigh of relief, handing over a few coins for the trouble."
          ],
          "effects": [
            "Gain 10 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Encourage him to go to a new inn run by an old friend of yours instead.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "It's an opportunity to support your friend's new business, so you'll take time out of your day to help make a sale. You walk the gentleman over to your old adventuring partner's inn, assuring him it'll be a much better-and more cost effective-alternative for him and his guests.",
            "\"Thank you, truly. I've seen so many neer-do-wells in my time, I felt I was surely going to be accosted any moment. I appreciate the kindness-and you said you knew the proprietor of this establishment? They're trustworthy? I have a delegation of twelve coming in from Keyport, so we'll need a number of rooms...\""
          ],
          "effects": [
            "Gain 1 Prosperity"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "69": {
    "number": 69,
    "code": "CE-69",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "A sickly looking Valrath with a long scar along his neck sits down at your table at the Sleeping Lion, uninvited. His hands are calloused and you can see the hilt of a dagger up his sleeve.",
      "\"Hm, hello. I am looking for an associate of mine. Word is that they were seen in this bar. Perhaps you know them? They would be carrying a card. A black card. Hm?\" You don't like where this is going.",
      "\"If you have seen my associate, I would be very thankful. Very thankful, hm? We have been looking for this associate for some time, and I will be finding them soon. My friendship can be lucrative. You know this, hm?\"",
      "If they're this close, it won't be long before the Sin-Ra Syndicate discovers the holder of the Black Card, and the penalty for betrayal is death.",
      "The holder of the Black Card decides:"
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Kill the Sin-Ra Syndicate member.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You invite the Sin-Ra Syndicate member outside for a more clandestine discussion. As soon as you've stepped into the alley, you spring the attack, ending him quickly. You find a note with instructions laying out your worst fears:",
              "\"Traitor has been traced to the Sleeping Lion. Likely posing as a mercenary to avoid detection. Find and execute. The Sin-Ra leaves no survivors.\""
            ],
            "effects": [
              "Gain 10 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Reveal yourself to the Sin-Ra Syndicate member.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You look to the other members of your party, drawing the Black Card out and setting it on the table. For such a simple object, it feels so very heavy. There is a moment of calm before the Valrath lunges at you with his dagger.",
              "The technique is familiar, though, and the ambush unsurprising. You deflect and smash his head against the tabletop. With a hiss he tries to grasp at you, but a kick under the table sends him backwards into a passing patron. Never the locale to turn down a bar fight, the Sleeping Lion erupts into chaos, and in the ensuing commotion, your Valrath attacker conveniently finds a dagger in his belly. There won't be anyone to report back to his masters in the Sin-Ra, but the cover is clumsy, and word will still travel. You'll need to go deeper underground."
            ],
            "effects": [
              "Increase the number of side scenarios you need to complete for your personal quest to 7 (note it on your character sheet)."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Kill the Sin-Ra Syndicate member.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You invite the Sin-Ra Syndicate member outside for a more clandestine discussion. As soon as you've stepped into the alley, you spring the attack, ending him quickly. You find a note with instructions laying out your worst fears:",
            "\"Traitor has been traced to the Sleeping Lion. Likely posing as a mercenary to avoid detection. Find and execute. The Sin-Ra leaves no survivors.\""
          ],
          "effects": [
            "Gain 10 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Reveal yourself to the Sin-Ra Syndicate member.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You look to the other members of your party, drawing the Black Card out and setting it on the table. For such a simple object, it feels so very heavy. There is a moment of calm before the Valrath lunges at you with his dagger.",
            "The technique is familiar, though, and the ambush unsurprising. You deflect and smash his head against the tabletop. With a hiss he tries to grasp at you, but a kick under the table sends him backwards into a passing patron. Never the locale to turn down a bar fight, the Sleeping Lion erupts into chaos, and in the ensuing commotion, your Valrath attacker conveniently finds a dagger in his belly. There won't be anyone to report back to his masters in the Sin-Ra, but the cover is clumsy, and word will still travel. You'll need to go deeper underground."
          ],
          "effects": [
            "Increase the number of side scenarios you need to complete for your personal quest to 7 (note it on your character sheet)."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "70": {
    "number": 70,
    "code": "CE-70",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Most of the time, staying under the notice of the city's populace is the best course of action, but a little bit of information can go a long way to putting your mind at ease. You decide to take the risk of visiting a Sin-Ra gathering to gather intelligence. Sleeper cells are disconnected, so it's unlikely anyone would recognize another member on sight, and your Black Card should be all the proof necessary for admittance.",
      "You knock at the door of a disused butcher shop in the Boiler's District. A suspicious eye appears at the peephole, and you flash your Black Card. Satisfied, the old iron door swings open to let you into a room filled with a variety of individuals from all walks of life, each agents of the Sin-Ra awaiting activation.",
      "Conversation is easy, and it seems everyone's guard is down. Eventually, the topic shifts to rumors. \"I heard a cell was murdered, their Black Card stolen,\" one loose-tongued woman says. \"Sounds like a bounty will be set soon.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Keep your cover and shift the topic to other matters.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You deftly steer the conversation to other topics, including any aspects of matters outside the city. Some loose lips give a great lead, and you slip back out with the Sin-Ra none the wiser."
            ],
            "effects": [
              "Unlock a random side scenario."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Attempt to throw them off your trail.",
        "outcomes": [
          {
            "condition": "Party has trait: Persuasive",
            "narrative": [
              "You share that you heard the imposter was a red-headed brawler with a mohawk, and everyone agrees to keep an eye out for them. That should keep them nicely off your trail."
            ],
            "effects": [
              "Start next scenario with Wound"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You try to explain that you heard the imposter was traveling with a group of mercenaries, mercenaries that look very unlike the ones you're here with tonight. The explanation results in some raised eyebrows, and you make your way out of the meeting shortly thereafter."
            ],
            "effects": [
              "No effect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Keep your cover and shift the topic to other matters.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You deftly steer the conversation to other topics, including any aspects of matters outside the city. Some loose lips give a great lead, and you slip back out with the Sin-Ra none the wiser."
          ],
          "effects": [
            "Unlock a random side scenario."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Attempt to throw them off your trail.",
      "outcomes": [
        {
          "condition": "Party has trait: Persuasive",
          "narrative": [
            "You share that you heard the imposter was a red-headed brawler with a mohawk, and everyone agrees to keep an eye out for them. That should keep them nicely off your trail."
          ],
          "effects": [
            "Start next scenario with Wound"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You try to explain that you heard the imposter was traveling with a group of mercenaries, mercenaries that look very unlike the ones you're here with tonight. The explanation results in some raised eyebrows, and you make your way out of the meeting shortly thereafter."
          ],
          "effects": [
            "No effect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "71": {
    "number": 71,
    "code": "CE-71",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "It's midnight. A knock on your door rouses you from sleep.",
      "You open it to find a familiar face you'd assumed long dead: your old friend, who is working to take down the Sin-Ra Syndicate. They touch a finger to their lips, letting out a slight, \"Shh.\" You invite them inside and shut the door behind them.",
      "They pull down a black hood and give a half-smile at the sight of you. Rather than relish the moment, though, they return to the task at hand. \"It's time-we have to strike tonight. The Grand Vizier of the Sin-Ra Syndicate is coming to Gloomhaven this very evening. We won't have another chance. Will you help me cut off the snake's head?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to help your friend.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"The Sin-Ra works as a series of sleeper cells, each isolated from the others. It's how this Black Card let me access so many places-each unit is blind to the workings of the others. But even a network as dispersed as this requires leadership... and that is the Grand Vizier. This very night, he will arrive from White Oak, and I will end his life. It is our last chance.\""
            ],
            "effects": [
              "Unlock Scenario 82"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              82
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Agree, then betray your friend to the Sin-Ra.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You agree to help your old friend, setting a time to meet later that night. You let them get well out of sight, then take the opportunity to knock on the door of the secret hideout and alert them. A few words is all it takes to give them warning of the impending attack.",
              "The next morning, a beggar woman shows up at your door. She wordlessly licks her lips and sets a heavy bag of coin in your palm. You can't help but notice the pouch is stained with blood."
            ],
            "effects": [
              "Gain 30 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Agree to help your friend.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"The Sin-Ra works as a series of sleeper cells, each isolated from the others. It's how this Black Card let me access so many places-each unit is blind to the workings of the others. But even a network as dispersed as this requires leadership... and that is the Grand Vizier. This very night, he will arrive from White Oak, and I will end his life. It is our last chance.\""
          ],
          "effects": [
            "Unlock Scenario 82"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            82
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Agree, then betray your friend to the Sin-Ra.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You agree to help your old friend, setting a time to meet later that night. You let them get well out of sight, then take the opportunity to knock on the door of the secret hideout and alert them. A few words is all it takes to give them warning of the impending attack.",
            "The next morning, a beggar woman shows up at your door. She wordlessly licks her lips and sets a heavy bag of coin in your palm. You can't help but notice the pouch is stained with blood."
          ],
          "effects": [
            "Gain 30 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "72": {
    "number": 72,
    "code": "CE-72",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Yes, well then. There is the small matter of the tontine.\" An actuary sits across the table from you, shuffling through paperwork and looking truly out of place in the Sleeping Lion's back booth. \"Your... ahem, your 'friend' in the Sin-Ra insisted that you be listed as the beneficiary. And as best as I can determine, they were the final surviving member, having outlasted all other participants in their little... club.\" He raises an eyebrow.",
      "\"You are familiar with tontines, yes? All participants pay in towards a common annuity, and the final proceeds are awarded to the surviving member. It is in my best interests to not question how the final result is made, merely to report its veracity.\"",
      "He folds his hands. \"The tontine proceeds are 50 gold, one for each ahem... exhausted member.\" He sets a rather large leather sack on the table."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Take the money.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You thank the actuary for bringing you such good fortune. It's not often that losing a friend is so lucrative. \"Be well, and please keep my card. I also offer exemplary mortician services.\" He tips his hat and leaves you to count your prize."
            ],
            "effects": [
              "Gain 50 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Refuse the money.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "He packs his paperwork into a leather briefcase. \"Yes, well, I understand the subject matter may be distasteful. You are not the first next-of-kin to refuse, of course. In such instances, I will see to it that the funds are put towards the common good.\" He stands, tipping his hat. \"Good day to you, and my apologies for the intrusion.\""
            ],
            "effects": [
              "Gain 1 Prosperity"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "Ask to establish a tontine between your current party.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"You want to set up a tontine between just the people at this table? I would be honored to assist. Here are the funds you've earned, and I'll draw up the new paperwork.\""
            ],
            "effects": [
              "Gain 50 collective gold",
              "Collectively choose an amount of gold. Each character that wants to participate in the tontine pays that amount. Mark your participation and total amount paid on your character sheet. When all other participating characters have retired, the last remaining participating character receives the combined total of gold paid by all participating characters."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Take the money.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You thank the actuary for bringing you such good fortune. It's not often that losing a friend is so lucrative. \"Be well, and please keep my card. I also offer exemplary mortician services.\" He tips his hat and leaves you to count your prize."
          ],
          "effects": [
            "Gain 50 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Refuse the money.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "He packs his paperwork into a leather briefcase. \"Yes, well, I understand the subject matter may be distasteful. You are not the first next-of-kin to refuse, of course. In such instances, I will see to it that the funds are put towards the common good.\" He stands, tipping his hat. \"Good day to you, and my apologies for the intrusion.\""
          ],
          "effects": [
            "Gain 1 Prosperity"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Ask to establish a tontine between your current party.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"You want to set up a tontine between just the people at this table? I would be honored to assist. Here are the funds you've earned, and I'll draw up the new paperwork.\""
          ],
          "effects": [
            "Gain 50 collective gold",
            "Collectively choose an amount of gold. Each character that wants to participate in the tontine pays that amount. Mark your participation and total amount paid on your character sheet. When all other participating characters have retired, the last remaining participating character receives the combined total of gold paid by all participating characters."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "73": {
    "number": 73,
    "code": "CE-73",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You decide to unwind at the Sleeping Lion, but just as you start to relax, a bear of a man crashes into your table, scattering your drinks across the floor.",
      "Towering over him is a massive Inox. \"What did you say about my horns?\" the Inox shouts.",
      "The man stands up and brushes shards of glass from his tunic. \"I just said I mistook you for a Valrath... barely even noticed the third one. Puny, isn't it?\"",
      "The Inox roars and charges headlong into the man, crashing through more tables in the process. At this, the entire tavern erupts into violence. After all, when someone is deep into drink, the last thing you want to do is knock that drink over."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Join the fray!",
        "outcomes": [
          {
            "condition": "Party has trait: Chaotic or Strong",
            "narrative": [
              "You break a chair over a man's back, kick him in the teeth, and then you really get into it. It's a bar brawl that could only be described as \"epic\"."
            ],
            "effects": [
              "Each character gains 5 experience"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You jump into the melee, breaking heads and chairs in equal measure. You've seen worse brawls, but the proprietor still isn't happy when the dust settles."
            ],
            "effects": [
              "No effect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Take the opportunity to lighten some purses.",
        "outcomes": [
          {
            "condition": "Party has trait: Nimble",
            "narrative": [
              "You selectively acquire a handful of coins from some unsuspecting or unconscious people. Even after tipping the proprietor, it was a fruitful night."
            ],
            "effects": [
              "Gain 10 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You try to snatch a coin purse off a drunk merchant, but he grabs your arm."
            ],
            "effects": [
              "Lose 1 Reputation with The Merchant's Guild",
              "Resolve Outcome A"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "Do your best to stop the fighting in this respectable establishment.",
        "outcomes": [
          {
            "condition": "Party has trait: Chaotic",
            "narrative": [
              "You start to calm the patrons, but one clocks you in the jaw. Oh well, you gave peace a chance."
            ],
            "effects": [
              "Resolve Outcome A"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You manage to calm down the Inox and buy off the rest of the room with some extra drinks. The proprietor breathes a sigh of relief."
            ],
            "effects": [
              "Lose 5 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Join the fray!",
      "outcomes": [
        {
          "condition": "Party has trait: Chaotic or Strong",
          "narrative": [
            "You break a chair over a man's back, kick him in the teeth, and then you really get into it. It's a bar brawl that could only be described as \"epic\"."
          ],
          "effects": [
            "Each character gains 5 experience"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You jump into the melee, breaking heads and chairs in equal measure. You've seen worse brawls, but the proprietor still isn't happy when the dust settles."
          ],
          "effects": [
            "No effect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Take the opportunity to lighten some purses.",
      "outcomes": [
        {
          "condition": "Party has trait: Nimble",
          "narrative": [
            "You selectively acquire a handful of coins from some unsuspecting or unconscious people. Even after tipping the proprietor, it was a fruitful night."
          ],
          "effects": [
            "Gain 10 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You try to snatch a coin purse off a drunk merchant, but he grabs your arm."
          ],
          "effects": [
            "Lose 1 Reputation with The Merchant's Guild",
            "Resolve Outcome A"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Do your best to stop the fighting in this respectable establishment.",
      "outcomes": [
        {
          "condition": "Party has trait: Chaotic",
          "narrative": [
            "You start to calm the patrons, but one clocks you in the jaw. Oh well, you gave peace a chance."
          ],
          "effects": [
            "Resolve Outcome A"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You manage to calm down the Inox and buy off the rest of the room with some extra drinks. The proprietor breathes a sigh of relief."
          ],
          "effects": [
            "Lose 5 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "74": {
    "number": 74,
    "code": "CE-74",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Lean in, let me show you how Orchids store memories. You tell me if it's worth a drink.\" An Orchid drags his knuckles across the tabletop in the Sleeping Lion, knocking the grime off a prominent crystal jutting out of the back of his hand. With a calm twist, he snaps it off, rubbing it back and forth between his fingertips. He draws it towards his mouth, exhaling a low, baritone note as he concentrates on the crystal. If the room wasn't dark, you wouldn't notice it, but at the edges of your vision you see an erratic motion of light swirling its way into the crystal like water circling the drain. His eyes snap open, the endowment complete. He drops the crystal on the table between you with a surprising clatter.",
      "\"Memories start ragged, like that. Ruminate on them long enough, and you'll polish your memory to perfect clarity.\" He lays a strand of small spherical pebbles on the table, strung together on a loop of string. \"It's good for reflecting. Orchids call them a 'cobble,' a set of worry-beads made from their own memories of triumphs and failures.\"",
      "He sees your fascination. \"Tell you what. You buy the next round, and you can each have one.\""
    ],
    "options": [
      {
        "label": "Flip",
        "prompt": "Each character may choose individually:\nOption A: Ask for a memory of perseverance.\nOption B: Ask for a memory of serenity.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "He snaps the thin string on his cobble, and the memory crystals roll across the table. He scoops them up gently, sorting them into each of your hands."
            ],
            "effects": [],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "If you indivdially selected A",
            "narrative": [],
            "effects": [
              "Start next scenario with Bless:2"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "If you individually selected B",
            "narrative": [],
            "effects": [
              "Gain 'Memory Of Serenity' trait"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": null,
            "narrative": [
              "\"Hope they're worth as much to you as the next round is to me.\""
            ],
            "effects": [
              "Lose 3 collective gold",
              "Add Road Event R-41 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-41"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Each character may choose individually:\nOption A: Ask for a memory of perseverance.\nOption B: Ask for a memory of serenity.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "He snaps the thin string on his cobble, and the memory crystals roll across the table. He scoops them up gently, sorting them into each of your hands."
          ],
          "effects": [],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "If you indivdially selected A",
          "narrative": [],
          "effects": [
            "Start next scenario with Bless:2"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "If you individually selected B",
          "narrative": [],
          "effects": [
            "Gain 'Memory Of Serenity' trait"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": null,
          "narrative": [
            "\"Hope they're worth as much to you as the next round is to me.\""
          ],
          "effects": [
            "Lose 3 collective gold",
            "Add Road Event R-41 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-41"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "75": {
    "number": 75,
    "code": "CE-75",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The stage in the town square is being prepared for tomorrow's event: an archery contest. The winner will need to fire an arrow through the gaps in twelve lined-up axe heads, with lesser prizes for those unable to make the impossible shot. In the decade the competition has gone on, not a single person has ever managed the feat-but the crowds show up anyway, eager to watch the attempts and enjoy the offerings of the vendors who support the festival. You're looking forward to trying your skill-and your luck-tomorrow.",
      "You walk by after dark as the organizers install the last of the axe heads, ensuring with a long slender pole that there's a true path through. When they're finally satisfied, they throw a canvas sheet over the setup, packing in for the night. Other than your presence, the town square is now quiet for the evening."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Take a test shot in preparation for tomorrow's competition.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You pull back the canvas sheet and notch an arrow-you draw the bow, hold your breath steady, and let loose. The arrow sails through four axes before ricocheting to the ground. Not bad, and the practice gives you a good idea of what to expect tomorrow."
            ],
            "effects": [
              "Read § 36.3 and you succeed on one axe head you'd otherwise fail."
            ],
            "sectionLinks": [
              "36.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Go home to get a good night's rest for the competition.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You hurry to bed and get a good night's sleep, dreaming of a clean shot through the axe heads. You wake up refreshed and ready to win this competition."
            ],
            "effects": [
              "Read § 36.3 and gain advantage on your first draw."
            ],
            "sectionLinks": [
              "36.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "Sabotage the axe setup slightly to ensure no one will win.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Given the precision with which these axes have been installed in the stage, it's a small matter to nudge a few out of position. No one will be able to land a clean shot tomorrow."
            ],
            "effects": [
              "Read § 89.3."
            ],
            "sectionLinks": [
              "89.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Take a test shot in preparation for tomorrow's competition.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You pull back the canvas sheet and notch an arrow-you draw the bow, hold your breath steady, and let loose. The arrow sails through four axes before ricocheting to the ground. Not bad, and the practice gives you a good idea of what to expect tomorrow."
          ],
          "effects": [
            "Read § 36.3 and you succeed on one axe head you'd otherwise fail."
          ],
          "sectionLinks": [
            "36.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Go home to get a good night's rest for the competition.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You hurry to bed and get a good night's sleep, dreaming of a clean shot through the axe heads. You wake up refreshed and ready to win this competition."
          ],
          "effects": [
            "Read § 36.3 and gain advantage on your first draw."
          ],
          "sectionLinks": [
            "36.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Sabotage the axe setup slightly to ensure no one will win.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Given the precision with which these axes have been installed in the stage, it's a small matter to nudge a few out of position. No one will be able to land a clean shot tomorrow."
          ],
          "effects": [
            "Read § 89.3."
          ],
          "sectionLinks": [
            "89.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "76": {
    "number": 76,
    "code": "CE-76",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Harrowers are a rare sight, both outside of Gloomhaven and within. Which explains why you are a bit surprised to see three Harrowers in ornate robes step cautiously off a barge onto the dock. The dockworkers look wary, bordering on concerned.",
      "\"We have come from across the sea for the spices we require,\" one chitters at you. \"Can you direct us to the appropriate merchant? We will pay for your escort.\"",
      "A bit caught off guard, you ask about the specific kind of spice. It extends an arm, a beetle dancing across the cuff of its robe. The movement... is it trying to describe the spice through motion? After a moment, the Harrower sees it is failing to communicate and makes a series of frustrated hisses.",
      "\"It is very important, and difficult to describe. We will know when it is present.\"",
      "You could bring them to the Sinking Market across town, which would have common spices at good prices. Or you could bring them to the New Market for high-end luxury, foreign, and exotic goods."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Escort the Harrowers to the Sinking Market.",
        "outcomes": [
          {
            "condition": "Party has trait: Harrower",
            "narrative": [],
            "effects": [
              "Resolve Outcome C"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "If they've come all this way, it's likely for something uncommon to them but common to you-to the Sinking Market it is. After wandering the stalls for nearly an hour, they spot it: powdered axenuts! They give you a tip for the trouble, and you're happy to move on."
            ],
            "effects": [
              "Gain 5 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Escort the Harrowers to the New Market.",
        "outcomes": [
          {
            "condition": "Party has trait: Harrower",
            "narrative": [],
            "effects": [
              "Resolve Outcome C"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "If there's a place that would have the unique fare they're looking for, it's the exotic offerings of the New Market. Unfortunately, after great effort and a lot of dirty looks, you can't locate the spice they're looking for, and the sight of the Harrowers is driving off legitimate business. Everyone is happy when you direct them to the Sinking Market, and the Harrowers tip you for the trouble."
            ],
            "effects": [
              "Gain 5 collective gold",
              "Lose 1 Reputation with The Merchant's Guild"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "(Cannot be selected)",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "If they've come all this way, it's likely for something uncommon to them but common to you-to the Sinking Market it is. You share a portion of your bugs and commune consciousnesses. With a direct line into their mind, you quickly determine the spice they're looking for is a powdered form of axenuts: simple to find, and a healthy tip for you."
            ],
            "effects": [
              "Gain 20 collective gold",
              "Gain 1 Prosperity"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Escort the Harrowers to the Sinking Market.",
      "outcomes": [
        {
          "condition": "Party has trait: Harrower",
          "narrative": [],
          "effects": [
            "Resolve Outcome C"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "If they've come all this way, it's likely for something uncommon to them but common to you-to the Sinking Market it is. After wandering the stalls for nearly an hour, they spot it: powdered axenuts! They give you a tip for the trouble, and you're happy to move on."
          ],
          "effects": [
            "Gain 5 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Escort the Harrowers to the New Market.",
      "outcomes": [
        {
          "condition": "Party has trait: Harrower",
          "narrative": [],
          "effects": [
            "Resolve Outcome C"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "If there's a place that would have the unique fare they're looking for, it's the exotic offerings of the New Market. Unfortunately, after great effort and a lot of dirty looks, you can't locate the spice they're looking for, and the sight of the Harrowers is driving off legitimate business. Everyone is happy when you direct them to the Sinking Market, and the Harrowers tip you for the trouble."
          ],
          "effects": [
            "Gain 5 collective gold",
            "Lose 1 Reputation with The Merchant's Guild"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "(Cannot be selected)",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "If they've come all this way, it's likely for something uncommon to them but common to you-to the Sinking Market it is. You share a portion of your bugs and commune consciousnesses. With a direct line into their mind, you quickly determine the spice they're looking for is a powdered form of axenuts: simple to find, and a healthy tip for you."
          ],
          "effects": [
            "Gain 20 collective gold",
            "Gain 1 Prosperity"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "77": {
    "number": 77,
    "code": "CE-77",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Some days you're swinging an axe against great evil, and some days you're extracting a bug infestation from a humble home in the Boiler's District. Today is unfortunately the latter.",
      "The smoke bomb wasn't cheap, but with the insects stunned, it makes for easy cleanup. You hold your breath and work in shifts, entering the house and sweeping out the insects. When the job is done, you wind up with a decent pile of them loaded into a wooden crate. The homeowner thanks you for your time and happily pays your fee.",
      "The bugs are starting to stir from their gas-nap, but it'll probably be another hour before they're fully awake. The question is, what to do with a box full of bugs?"
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Release them.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You open the crate and release it just outside the home. You can't help but notice several of the bugs crawling right back inside. No harm in repeat business."
            ],
            "effects": [
              "Each character gains 2 gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Try to convince a bartender it's a sleeping Harrower and stiff it with the tab.",
        "outcomes": [
          {
            "condition": "Party has trait: Persuasive",
            "narrative": [
              "You walk into the Brown Door, a seedy dive bar in the Old Docks. Your \"Harrower\" friend generously orders several rounds for everyone present-it's a phenomenal evening. The last time you see the crate full of bugs, it's being hit on by a very tipsy woman."
            ],
            "effects": [
              "Draw 1 extra battle goal(s) next scenario"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "After a few minutes of unconvincing excuses, you're forced to pay your tab and are thrown out. You leave the crate in the street and wander on your way."
            ],
            "effects": [
              "Lose 2 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "Eat them.",
        "outcomes": [
          {
            "condition": "Party has trait: Harrower or Vermling",
            "narrative": [
              "You select the best of the crate's offerings for consumption. Juicy, fat insects are the perfect way to bulk up. Delicious!"
            ],
            "effects": [
              "Each character gains 2 gold",
              "Each character gains 5 experience"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "The crunch of exoskeleton is deeply unsettling. It's made worse as you suddenly remember the dusty, dirty state of the home you just drove these out of. Disgusting."
            ],
            "effects": [
              "Each character gains 2 gold",
              "Start next scenario with Poison"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Release them.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You open the crate and release it just outside the home. You can't help but notice several of the bugs crawling right back inside. No harm in repeat business."
          ],
          "effects": [
            "Each character gains 2 gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Try to convince a bartender it's a sleeping Harrower and stiff it with the tab.",
      "outcomes": [
        {
          "condition": "Party has trait: Persuasive",
          "narrative": [
            "You walk into the Brown Door, a seedy dive bar in the Old Docks. Your \"Harrower\" friend generously orders several rounds for everyone present-it's a phenomenal evening. The last time you see the crate full of bugs, it's being hit on by a very tipsy woman."
          ],
          "effects": [
            "Draw 1 extra battle goal(s) next scenario"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "After a few minutes of unconvincing excuses, you're forced to pay your tab and are thrown out. You leave the crate in the street and wander on your way."
          ],
          "effects": [
            "Lose 2 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Eat them.",
      "outcomes": [
        {
          "condition": "Party has trait: Harrower or Vermling",
          "narrative": [
            "You select the best of the crate's offerings for consumption. Juicy, fat insects are the perfect way to bulk up. Delicious!"
          ],
          "effects": [
            "Each character gains 2 gold",
            "Each character gains 5 experience"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "The crunch of exoskeleton is deeply unsettling. It's made worse as you suddenly remember the dusty, dirty state of the home you just drove these out of. Disgusting."
          ],
          "effects": [
            "Each character gains 2 gold",
            "Start next scenario with Poison"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "78": {
    "number": 78,
    "code": "CE-78",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "As you return to town after your latest adventure, First Shield Harmon approaches and gestures you to the side of the road.",
      "\"I'm embarrassed to admit this,\" they begin in a low voice, \"but we could really use some help. With all the goings-on recently and very little support from the capital, the city guard is lacking in both equipment and training for the new recruits.\"",
      "In an effort to explain, they go into altogether too much detail about deficiencies in staffing that have led to some particularly weak defenses.",
      "Harmon looks you over. \"Everyone knows you're experienced warriors. Anything you could do to help the situation would be greatly appreciated.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to help the city guard.",
        "outcomes": [
          {
            "condition": "Average character level > 3",
            "narrative": [
              "You spend the afternoon reviewing the city's defense plans, ultimately putting together a new training regimen. The guards go home that night exhausted from the additional drills, but the leadership is very pleased with your contribution."
            ],
            "effects": [
              "Gain 15 collective gold",
              "Gain 1 Reputation with The Military"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You spend the day training the new recruits. By the time the sun goes down, their skills are much improved, and they're grateful to you for the help."
            ],
            "effects": [
              "Gain 5 collective gold",
              "Gain 1 Reputation with The Military"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Decline to help and instead sell this information to the Merchants.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The Merchant's Guild is eager to hear about the problem spots of the city guard. \"Politically, this is valuable. There is also the matter of evading some of the more cumbersome taxes... Thank you for bringing this to us.\""
            ],
            "effects": [
              "Gain 10 collective gold",
              "Gain 1 Reputation with The Merchant's Guild"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "Decline to help and instead sell this information to the Sect.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You secretly contact a known member of the Sect and provide the information. He listens intently, finally turning over a handful of coins in thanks. \"We will use this well, siblings.\""
            ],
            "effects": [
              "Gain 10 collective gold",
              "Gain 1 Reputation with The Sect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Agree to help the city guard.",
      "outcomes": [
        {
          "condition": "Average character level > 3",
          "narrative": [
            "You spend the afternoon reviewing the city's defense plans, ultimately putting together a new training regimen. The guards go home that night exhausted from the additional drills, but the leadership is very pleased with your contribution."
          ],
          "effects": [
            "Gain 15 collective gold",
            "Gain 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You spend the day training the new recruits. By the time the sun goes down, their skills are much improved, and they're grateful to you for the help."
          ],
          "effects": [
            "Gain 5 collective gold",
            "Gain 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Decline to help and instead sell this information to the Merchants.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The Merchant's Guild is eager to hear about the problem spots of the city guard. \"Politically, this is valuable. There is also the matter of evading some of the more cumbersome taxes... Thank you for bringing this to us.\""
          ],
          "effects": [
            "Gain 10 collective gold",
            "Gain 1 Reputation with The Merchant's Guild"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Decline to help and instead sell this information to the Sect.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You secretly contact a known member of the Sect and provide the information. He listens intently, finally turning over a handful of coins in thanks. \"We will use this well, siblings.\""
          ],
          "effects": [
            "Gain 10 collective gold",
            "Gain 1 Reputation with The Sect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "79": {
    "number": 79,
    "code": "CE-79",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Nearly two thousand years ago, humans crawled out of the caves near what is now White Oak and found the Great Oak, a powerful tree that has protected the peoples of the world ever since. A bough of that original tree has been brought to Gloomhaven for a one-of-a-kind reason.",
      "A man barks at the crowd in a White Oak accent. \"Behind me is the Void: the swirling mass of black dust that consumes all who dare enter it.\" To demonstrate the Void's effects, he tosses a metal ball past the orange safety line. It disintegrates on contact, vaporized to sparkles of light.",
      "\"Today, we intend to use this sacred branch, one of the earliest objects on this continent we can definitively date, to perform a test of arcane comparative dating, and in so doing, accurately and definitively measure the origin year of this maelstrom!\"",
      "A man beside you leans in and offers a wager: \"Fifteen gold says the Great Oak's older than the Void.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Refuse the bet: the original Great Oak must be older than the Void.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The lead scientist steps up as close to the Void as good sense dictates, visibly nervous. Two Orchids step beside him and link hands, emitting a high-pitched tone that channels the arcane energies. After a few moments, they seem to settle on an appropriate frequency, at which time a Savvas joins their midst, carrying the sacred branch. With the ritualistic setup complete, a swirl of white light emerges from the Savvas' chest, encircling the group. The Orchids' harmony reaches an ear-piercing crescendo, and the bough of the Sacred Oak tree lifts of its own accord out of the Savvas' hands into the air. It is suspended for just a moment before it fires with impossible speed into the swirling blackness of the Void, disintegrating on contact as all things do.",
              "\"We have the results! To my impossible surprise, the Void and the Great Oak are exactly the same age!\" The crowd gasps. \"More research will be required!\"",
              "The man beside you shrugs. \"Meh, just happy I don't owe you 15 gold.\""
            ],
            "effects": [
              "No effect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Take the bet: the Great Oak can't be that old.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The lead scientist steps up as close to the Void as good sense dictates, visibly nervous. Two Orchids step beside him and link hands, emitting a high-pitched tone that channels the arcane energies. After a few moments, they seem to settle on an appropriate frequency, at which time a Savvas joins their midst, carrying the sacred branch. With the ritualistic setup complete, a swirl of white light emerges from the Savvas' chest, encircling the group. The Orchids' harmony reaches an ear-piercing crescendo, and the bough of the Sacred Oak tree lifts of its own accord out of the Savvas' hands into the air. It is suspended for just a moment before it fires with impossible speed into the swirling blackness of the Void, disintegrating on contact as all things do.",
              "\"We have the results! To my impossible surprise, the Void and the Great Oak are exactly the same age!\" The crowd gasps. \"More research will be required!\"",
              "The man beside you shrugs. \"Well, I suppose I lost, since it isn't technically older. I thought the Oak was the oldest thing there is. Fine, take your money.\""
            ],
            "effects": [
              "Gain 15 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Refuse the bet: the original Great Oak must be older than the Void.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The lead scientist steps up as close to the Void as good sense dictates, visibly nervous. Two Orchids step beside him and link hands, emitting a high-pitched tone that channels the arcane energies. After a few moments, they seem to settle on an appropriate frequency, at which time a Savvas joins their midst, carrying the sacred branch. With the ritualistic setup complete, a swirl of white light emerges from the Savvas' chest, encircling the group. The Orchids' harmony reaches an ear-piercing crescendo, and the bough of the Sacred Oak tree lifts of its own accord out of the Savvas' hands into the air. It is suspended for just a moment before it fires with impossible speed into the swirling blackness of the Void, disintegrating on contact as all things do.",
            "\"We have the results! To my impossible surprise, the Void and the Great Oak are exactly the same age!\" The crowd gasps. \"More research will be required!\"",
            "The man beside you shrugs. \"Meh, just happy I don't owe you 15 gold.\""
          ],
          "effects": [
            "No effect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Take the bet: the Great Oak can't be that old.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The lead scientist steps up as close to the Void as good sense dictates, visibly nervous. Two Orchids step beside him and link hands, emitting a high-pitched tone that channels the arcane energies. After a few moments, they seem to settle on an appropriate frequency, at which time a Savvas joins their midst, carrying the sacred branch. With the ritualistic setup complete, a swirl of white light emerges from the Savvas' chest, encircling the group. The Orchids' harmony reaches an ear-piercing crescendo, and the bough of the Sacred Oak tree lifts of its own accord out of the Savvas' hands into the air. It is suspended for just a moment before it fires with impossible speed into the swirling blackness of the Void, disintegrating on contact as all things do.",
            "\"We have the results! To my impossible surprise, the Void and the Great Oak are exactly the same age!\" The crowd gasps. \"More research will be required!\"",
            "The man beside you shrugs. \"Well, I suppose I lost, since it isn't technically older. I thought the Oak was the oldest thing there is. Fine, take your money.\""
          ],
          "effects": [
            "Gain 15 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "80": {
    "number": 80,
    "code": "CE-80",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You're checking the bounty board in the military barracks for any new prospects when a group of new recruits filter past you, heading into a classroom. Curious, you peek inside and snatch an agenda off the table-it looks like a series of lectures on combat scheduled throughout the day.",
      "Spymaster Argeise sees you thumbing through the paperwork and approaches you. \"Mercenaries, eh? If you want, you can stay for the seminar. Might learn a thing or two.\" She leans in, \"unless you think you're too good for that. Maybe you think you could teach this class yourself?\"",
      "You look at the other lecturers at the front of the room-they look like seasoned veterans, likely masters of their craft.",
      "\"Well?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Stay for the lectures as a student.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The class runs until well past dark. While you're left sore from the spartan wooden seating, your mind is racing with the techniques, methods, and tactics the lecturers presented throughout the day. You make mental note of as much as you can, eager to practice your learnings on your next adventure."
            ],
            "effects": [
              "Each character gains 5 experience",
              "Each character gains 5 experience"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Accept Argeise's challenge and give a lesson of your own.",
        "outcomes": [
          {
            "condition": "C collective masteries completed",
            "narrative": [
              "You deliver a rousing explanation of combat mechanics peppered with real-world examples the other lecturers could only hope to experience. The audience is engrossed, and by the time you cede the floor, you feel a bit sorry for the presenter that has to follow you. Even when the audience erupts in applause, Argeise merely rolls her eyes, refusing to acknowledge your presentation skills.",
              "\"Don't let it go to your head, these soldiers are so green, they'd find the pommel of a sword fascinating. Anyway, here's payment for your presentation.\""
            ],
            "effects": [
              "Gain 15 collective gold",
              "Gain 1 Reputation with The Military"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You attempt to speak to the class about your recent adventures, but they can tell you're about as experienced as they are. After a few minutes of fumbling, you wrap up your presentation and quickly make an exit."
            ],
            "effects": [
              "Lose 1 Reputation with The Military"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Stay for the lectures as a student.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The class runs until well past dark. While you're left sore from the spartan wooden seating, your mind is racing with the techniques, methods, and tactics the lecturers presented throughout the day. You make mental note of as much as you can, eager to practice your learnings on your next adventure."
          ],
          "effects": [
            "Each character gains 5 experience",
            "Each character gains 5 experience"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Accept Argeise's challenge and give a lesson of your own.",
      "outcomes": [
        {
          "condition": "C collective masteries completed",
          "narrative": [
            "You deliver a rousing explanation of combat mechanics peppered with real-world examples the other lecturers could only hope to experience. The audience is engrossed, and by the time you cede the floor, you feel a bit sorry for the presenter that has to follow you. Even when the audience erupts in applause, Argeise merely rolls her eyes, refusing to acknowledge your presentation skills.",
            "\"Don't let it go to your head, these soldiers are so green, they'd find the pommel of a sword fascinating. Anyway, here's payment for your presentation.\""
          ],
          "effects": [
            "Gain 15 collective gold",
            "Gain 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You attempt to speak to the class about your recent adventures, but they can tell you're about as experienced as they are. After a few minutes of fumbling, you wrap up your presentation and quickly make an exit."
          ],
          "effects": [
            "Lose 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  }
});
})();
