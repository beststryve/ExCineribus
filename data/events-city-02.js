/**
 * Ex Cineribus — Gloomhaven 2nd Edition City Event Cards — Batch 02 (CE-21 to CE-40)
 *
 * Source: Merged & verified from Lurkars/gloomhavensecretariat
 *         (data/gh2e/events.json + data/gh2e/label/events/en.json)
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerCityEvents !== 'function') return;
  window.ExCineribusBooks.registerCityEvents({
  "21": {
    "number": 21,
    "code": "CE-21",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The citizenry know to never cross the painted orange line that circles the Void, a black sand field in the north of Gloomhaven. Anything that crosses the line turns to a coarse black dust in a shower of sparkling lights.",
      "Despite the danger, it's the central component of a celebration unique to the city. Today is the holiday known as the Spectral Jubilee-an evening for the populace to pack shoulder-to-shoulder to sing carols and toss their burdens into the Void. Supposedly, the more meaningful an object you sacrifice, the larger the spectacle of sparkling lights it produces.",
      "Tonight is the Spectral Jubilee. If you have something to contribute to the unending darkness, you can do so, but if you came unprepared, there are plenty of vendors ready to make some coin by selling meaningful possessions."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Select an item of yours now to throw in (you will lose the item).",
        "outcomes": [
          {
            "condition": "LOST ITEM COST > 25",
            "narrative": [
              "You cast your item as hard as you can into the Void. It tears your item to coarse black powder, producing a swirl of indigo light that catches your eye before vanishing. You feel a weight lifted and are excited for what the next year brings."
            ],
            "effects": [
              "Draw 2 extra battle goal(s) next scenario",
              "Start next scenario with Ward"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You toe just over the orange safety line and throw your item into the Void. As it disintegrates, it produces a lightshow that can't be seen anywhere else. You smile, excited for the coming year."
            ],
            "effects": [
              "Start next scenario with Ward"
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
        "prompt": "Pay a vendor for a meaningful item of theirs to throw in (requires 15 gold).",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You purchase a velvet dress from a vendor who assures you it belonged to a woman very dear to him. Sure enough, it produces a fantastic shower of sparks as the Void consumes it, and a cheer rises up from the crowd."
            ],
            "effects": [
              "Lose 15 collective gold",
              "Each character gains 5 experience",
              "Start next scenario with Bless"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "Enjoy the event but do not participate yourself.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You don't resonate with anything for sale, so you instead watch the offerings of others."
            ],
            "effects": [
              "Each character gains 2 experience"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Select an item of yours now to throw in (you will lose the item).",
      "outcomes": [
        {
          "condition": "LOST ITEM COST > 25",
          "narrative": [
            "You cast your item as hard as you can into the Void. It tears your item to coarse black powder, producing a swirl of indigo light that catches your eye before vanishing. You feel a weight lifted and are excited for what the next year brings."
          ],
          "effects": [
            "Draw 2 extra battle goal(s) next scenario",
            "Start next scenario with Ward"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You toe just over the orange safety line and throw your item into the Void. As it disintegrates, it produces a lightshow that can't be seen anywhere else. You smile, excited for the coming year."
          ],
          "effects": [
            "Start next scenario with Ward"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Pay a vendor for a meaningful item of theirs to throw in (requires 15 gold).",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You purchase a velvet dress from a vendor who assures you it belonged to a woman very dear to him. Sure enough, it produces a fantastic shower of sparks as the Void consumes it, and a cheer rises up from the crowd."
          ],
          "effects": [
            "Lose 15 collective gold",
            "Each character gains 5 experience",
            "Start next scenario with Bless"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionC": {
      "prompt": "Enjoy the event but do not participate yourself.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You don't resonate with anything for sale, so you instead watch the offerings of others."
          ],
          "effects": [
            "Each character gains 2 experience"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "22": {
    "number": 22,
    "code": "CE-22",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You were supposed to help guard a spice delivery, but a more enticing (and frankly, lucrative) scenario presented itself, and you won't have time. There are plenty of mercenaries looking for coin. Why not hire them to do your work while you take a cut?",
      "There's the Jaws of the Lion, the best-known mercenary company in Gloomhaven. They also operate out of the Sleeping Lion, but they established their footing before you and can command high prices.",
      "There's the Sin-Ra Syndicate, a shadowy organization whose calling card is a skull on a spike. They typically run their own nefarious operations, but have been known to accept jobs to keep their coffers full.",
      "Or you could employ the Four Crosses, a crass mercenary company whose leader sports a red mohawk. They're rough around the edges, but it's a simple enough job, even for them."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Hire the Jaws of the Lion.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The Jaws of the Lion are consummate professionals-your employer even sends a thank-you note for employing such sharply-dressed mercenaries (he particularly liked one of their fancy hats). They're the best of the best. Your employer even kicks in a hefty bonus, but there isn't much left after giving the Jaws their cut."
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
        "label": "B",
        "prompt": "Hire the Sin-Ra Syndicate.",
        "outcomes": [
          {
            "condition": "IF YOU HAVE \"Black Card\" 113",
            "narrative": [],
            "effects": [
              "Read § 72.4."
            ],
            "sectionLinks": [
              "72.4"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You hear word the next day that the delivery was ambushed by thieves in transit. The Sin-Ra operated with ruthless efficiency, and while the robbers were killed, so were any witnesses, including the delivery driver. Your employer isn't pleased, but still pays for protecting the cargo. It's decent money, even after giving the Sin-Ra their cut."
            ],
            "effects": [
              "Gain 20 collective gold",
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
        "prompt": "Hire the Four Crosses.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Boring security work doesn't need good manners. The delivery gets ambushed in transit by thieves, and the Four Crosses take a serious beating before being able to drive them off. Better them than you: it couldn't have happened to a more deserving group."
            ],
            "effects": [
              "Gain 25 collective gold"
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
      "prompt": "Hire the Jaws of the Lion.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The Jaws of the Lion are consummate professionals-your employer even sends a thank-you note for employing such sharply-dressed mercenaries (he particularly liked one of their fancy hats). They're the best of the best. Your employer even kicks in a hefty bonus, but there isn't much left after giving the Jaws their cut."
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
    "optionB": {
      "prompt": "Hire the Sin-Ra Syndicate.",
      "outcomes": [
        {
          "condition": "IF YOU HAVE \"Black Card\" 113",
          "narrative": [],
          "effects": [
            "Read § 72.4."
          ],
          "sectionLinks": [
            "72.4"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You hear word the next day that the delivery was ambushed by thieves in transit. The Sin-Ra operated with ruthless efficiency, and while the robbers were killed, so were any witnesses, including the delivery driver. Your employer isn't pleased, but still pays for protecting the cargo. It's decent money, even after giving the Sin-Ra their cut."
          ],
          "effects": [
            "Gain 20 collective gold",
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
      "prompt": "Hire the Four Crosses.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Boring security work doesn't need good manners. The delivery gets ambushed in transit by thieves, and the Four Crosses take a serious beating before being able to drive them off. Better them than you: it couldn't have happened to a more deserving group."
          ],
          "effects": [
            "Gain 25 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "23": {
    "number": 23,
    "code": "CE-23",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Someone's coming, juice it!\" You round the corner of the alley and hear footsteps escaping in the distance.",
      "Heavy rain has turned this backstreet into a series of pockmarked muddy puddles. At your feet is a slumped figure discarded unceremoniously between old crates. You've seen enough dead bodies to recognize the motionless heap in front of you as a recently-deceased Orchid man, a trickle of blood winding its way between the cobblestones beneath him.",
      "The attackers are long gone, and tracking them in the rain doesn't look promising."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Loot the body.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "In the man's clothes, you find a whopping forty gold, which you grab before the guards arrive. The next morning you're greeted at your door by the largest Savvas you've ever seen-a true walking mountain.",
              "\"You took Bonecruncher's money.\" The notorious loan shark known as \"Bonecruncher\" has made a name for himself around town, and you certainly don't want to be on his bad side. \"Don't worry, he doesn't want it back right now. Seems like he's taken an interest in you, so I'll be taking interest from you from now on.\" It turns to leave, ominously concluding with, \"see you soon.\""
            ],
            "effects": [
              "Gain 40 collective gold",
              "Add City Event C-44 to the deck",
              "Gain 'Indebted' trait"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-44"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Alert the authorities.",
        "outcomes": [
          {
            "condition": "Reputation with The Military is greater than 2",
            "narrative": [
              "The guards thank you for reporting it promptly, and after they take a statement, you're free to go. You hope they're able to find whoever did this and bring them to justice."
            ],
            "effects": [
              "No effect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "Two days into the interrogation, the guards are even more convinced you're the killer. They even found blood on your boots, which you tried to explain was from an unrelated scenario. Eventually they release you with a court date. Hopefully you'll have better luck with the judges."
            ],
            "effects": [
              "Add City Event C-40 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-40"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Loot the body.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "In the man's clothes, you find a whopping forty gold, which you grab before the guards arrive. The next morning you're greeted at your door by the largest Savvas you've ever seen-a true walking mountain.",
            "\"You took Bonecruncher's money.\" The notorious loan shark known as \"Bonecruncher\" has made a name for himself around town, and you certainly don't want to be on his bad side. \"Don't worry, he doesn't want it back right now. Seems like he's taken an interest in you, so I'll be taking interest from you from now on.\" It turns to leave, ominously concluding with, \"see you soon.\""
          ],
          "effects": [
            "Gain 40 collective gold",
            "Add City Event C-44 to the deck",
            "Gain 'Indebted' trait"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-44"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Alert the authorities.",
      "outcomes": [
        {
          "condition": "Reputation with The Military is greater than 2",
          "narrative": [
            "The guards thank you for reporting it promptly, and after they take a statement, you're free to go. You hope they're able to find whoever did this and bring them to justice."
          ],
          "effects": [
            "No effect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "Two days into the interrogation, the guards are even more convinced you're the killer. They even found blood on your boots, which you tried to explain was from an unrelated scenario. Eventually they release you with a court date. Hopefully you'll have better luck with the judges."
          ],
          "effects": [
            "Add City Event C-40 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-40"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "24": {
    "number": 24,
    "code": "CE-24",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "A reporter for the Haven Herald has been buying drinks at the Sleeping Lion for a few nights now, clearly hunting for a story. He's well-known for twisting interviews to paint his subjects in a negative light, and the regulars are wary enough to give him nothing.",
      "You managed to avoid him yesterday, but he's back again this evening and is even more persistent. He sits down at your table.",
      "\"Listen, I know you know who I am. But all I'm looking for is an interview about what the life of a mercenary is really like. You talk with me for ten minutes, and I'll buy your time. That's your job, right? People pay you for your time. How's ten gold sound? Think of it like any other job-but instead of stomping spines I just want you to tell me about the work you do day-to-day. Sound fair?\"",
      "He pulls out a notebook without waiting for an answer. \"So... who do you work for most of the time?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Tell him you usually work for the Merchants.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "He takes copious notes, but you come out of it feeling like you avoided any hot-button issues. Well, at least until you read the morning paper, which paints the Merchant's Guild in a miserable light. They're not pleased with the attention."
            ],
            "effects": [
              "Gain 10 collective gold",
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
        "label": "B",
        "prompt": "Tell him you usually work for the Military.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "He takes copious notes, but you come out of it feeling like you avoided any hot-button issues. Well, at least until you read the morning paper, which paints the town guard in a miserable light. They're not pleased with the attention."
            ],
            "effects": [
              "Gain 10 collective gold",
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
        "label": "C",
        "prompt": "Tell him you usually work for the Demons.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "He takes copious notes, but you come out of it feeling like you avoided any hot-button issues. Well, at least until you read the morning paper, which paints the demons in an accurate but miserable light. They're not pleased with the attention."
            ],
            "effects": [
              "Gain 10 collective gold",
              "Lose 1 Reputation with The Sect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "D",
        "prompt": "Tell him you're not interested in talking, even for ten gold.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Some mercenaries. I guess if it doesn't involve cutting someone open, you're not interested, huh? Jerks.\""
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
      "prompt": "Tell him you usually work for the Merchants.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "He takes copious notes, but you come out of it feeling like you avoided any hot-button issues. Well, at least until you read the morning paper, which paints the Merchant's Guild in a miserable light. They're not pleased with the attention."
          ],
          "effects": [
            "Gain 10 collective gold",
            "Lose 1 Reputation with The Merchant's Guild"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Tell him you usually work for the Military.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "He takes copious notes, but you come out of it feeling like you avoided any hot-button issues. Well, at least until you read the morning paper, which paints the town guard in a miserable light. They're not pleased with the attention."
          ],
          "effects": [
            "Gain 10 collective gold",
            "Lose 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Tell him you usually work for the Demons.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "He takes copious notes, but you come out of it feeling like you avoided any hot-button issues. Well, at least until you read the morning paper, which paints the demons in an accurate but miserable light. They're not pleased with the attention."
          ],
          "effects": [
            "Gain 10 collective gold",
            "Lose 1 Reputation with The Sect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionD": {
      "prompt": "Tell him you're not interested in talking, even for ten gold.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Some mercenaries. I guess if it doesn't involve cutting someone open, you're not interested, huh? Jerks.\""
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
  "25": {
    "number": 25,
    "code": "CE-25",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "It's the lavish birthday party of Bonecruncher, a local loan shark. Suddenly, an explosion rocks the venue.",
      "You find Bonecruncher, blood running from a gash on his forehead, shouting at Aerin, Brint, and Cade, his three grown children. The source of the explosion is a smoldering pile of detritus that used to be the gift table. \"One of you brats just tried to kill me! This is why I didn't have more of you runts! Which of you... who...\" He promptly collapses to the floor from the blood loss. An enormous Savvas starts administering medical attention. In the chaos, you pick up the following information:",
      "Neither Aerin nor Cade brought a red gift, and both have a younger sibling.",
      "The eldest brought a yellow gift.",
      "Cade is not the oldest.",
      "Before you can make sense of it, an Aesther in an unusual hat steps out from behind you. \"Hello, something of a whodunnit. Gripping. The important bit is that each child brought just one gift-a green one, a red one, or a yellow one. The green detonated: find out who brought that, and you have your culprit.\""
    ],
    "options": [
      {
        "label": "Flip",
        "prompt": "Determine who attempted to kill their father, then flip this card. (Say the name aloud now.)",
        "outcomes": [
          {
            "condition": "If you said Cade",
            "narrative": [
              "The Aesther in the unusual hat cracks a smile. \"Delightful, very good. Cade brought the green gift, loaded with not-quite-enough explosives. A costly mistake for what could've been a clean patricide.\"",
              "Bonecruncher begins to stir. \"Is that true?\" Cade turns a shade of green that matches his gift, and Bonecruncher turns to you. \"We'll handle this within the family.\" In thanks, he hands you a mostly-not-burned gift, and that's the last you see of Cade.",
              "The Aesther tips his hat. \"The name's Detective Elsewhere. Good to make your acquaintance!\" With that, he steps into a portal and is gone."
            ],
            "effects": [
              "Gain 1 Random Item Design"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "\"No, I told you it was the green gift-a gift given by Cade, the middle child. Aerin is the eldest with the yellow gift, and Brint the youngest with red. Cade went to so much trouble loading that gift with explosives, he certainly deserves the credit for attempted patricide.\"",
              "Bonecruncher begins to stir. \"Did you try to make this my last birthday?\" Cade turns a shade of green that matches his gift, and the muscle-bound Savvas bodyguard leads the family away.",
              "The Aesther shrugs. \"Better luck next time, I suppose. Be seeing you.\" And with that, he steps into a portal and is gone."
            ],
            "effects": [
              "Start next scenario with Muddle"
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
      "prompt": "Determine who attempted to kill their father, then flip this card. (Say the name aloud now.)",
      "outcomes": [
        {
          "condition": "If you said Cade",
          "narrative": [
            "The Aesther in the unusual hat cracks a smile. \"Delightful, very good. Cade brought the green gift, loaded with not-quite-enough explosives. A costly mistake for what could've been a clean patricide.\"",
            "Bonecruncher begins to stir. \"Is that true?\" Cade turns a shade of green that matches his gift, and Bonecruncher turns to you. \"We'll handle this within the family.\" In thanks, he hands you a mostly-not-burned gift, and that's the last you see of Cade.",
            "The Aesther tips his hat. \"The name's Detective Elsewhere. Good to make your acquaintance!\" With that, he steps into a portal and is gone."
          ],
          "effects": [
            "Gain 1 Random Item Design"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "\"No, I told you it was the green gift-a gift given by Cade, the middle child. Aerin is the eldest with the yellow gift, and Brint the youngest with red. Cade went to so much trouble loading that gift with explosives, he certainly deserves the credit for attempted patricide.\"",
            "Bonecruncher begins to stir. \"Did you try to make this my last birthday?\" Cade turns a shade of green that matches his gift, and the muscle-bound Savvas bodyguard leads the family away.",
            "The Aesther shrugs. \"Better luck next time, I suppose. Be seeing you.\" And with that, he steps into a portal and is gone."
          ],
          "effects": [
            "Start next scenario with Muddle"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "26": {
    "number": 26,
    "code": "CE-26",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "A Quatryl mail carrier is stopped just inside the gates to Gloomhaven, arguing with the town guard. \"I don't have the mail stamp. I've been on the road for weeks-I had to fight a polar bear to bring this here. Nothing else is going through that pass until the thaw, months from now.\" You step up and ask what the problem is.",
      "The guard turns to you and explains, if only to reduce the crowd watching the scene unfold. \"She lost her mail's certificate of passage. Without the documentation, she'll need to pay an import tariff equal to the value of the goods in transit.\"",
      "\"You're not going to find some other idiot to make the trek up to Frosthaven to collect the missing paperwork-it's a miracle I made it back at all. It's mail! Look at it! I'm not smuggling thistle!\"",
      "\"I'm sorry, but we'll need to open each of the packages and confirm the value. I'll issue you a receipt, and you can retrieve your belongings at the town hall after the tariff is paid.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Intercede on her behalf.",
        "outcomes": [
          {
            "condition": "Reputation with The Military is greater than 8",
            "narrative": [
              "You pull the guardsman aside and explain that interference with the mail system impacts everyone in the city. You vouch for this carrier and strongly recommend he lets her through, even without the required documentation. He sheepishly nods and waves her past.",
              "\"Finally! Now, where can I get a drink around here?\""
            ],
            "effects": [
              "Gain 1 Prosperity"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You pull the new guardsman aside and attempt to explain he's giving the town guard a bad name. \"She's welcome to take it up with the council members. What's next? A warband claims they forgot their diplomatic sigil and I allow them to set up camp in the town square?\" You roll your eyes and leave them to work it out."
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
        "prompt": "Support the guard in following protocol.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You keep the gathering crowd back and let the guard do his work. It takes nearly until dark, but he opens every package and records a complete manifest of the contents. Crude weapons, exotic pelts, and many, many satchels of assorted herbs.",
              "\"If she doesn't come up with the paperwork in forty eight hours, the entire lot will be impounded and put towards the city. I'm sure it won't come to that, though.\""
            ],
            "effects": [
              "Gain 1 Reputation with The Military",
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
      "prompt": "Intercede on her behalf.",
      "outcomes": [
        {
          "condition": "Reputation with The Military is greater than 8",
          "narrative": [
            "You pull the guardsman aside and explain that interference with the mail system impacts everyone in the city. You vouch for this carrier and strongly recommend he lets her through, even without the required documentation. He sheepishly nods and waves her past.",
            "\"Finally! Now, where can I get a drink around here?\""
          ],
          "effects": [
            "Gain 1 Prosperity"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You pull the new guardsman aside and attempt to explain he's giving the town guard a bad name. \"She's welcome to take it up with the council members. What's next? A warband claims they forgot their diplomatic sigil and I allow them to set up camp in the town square?\" You roll your eyes and leave them to work it out."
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
      "prompt": "Support the guard in following protocol.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You keep the gathering crowd back and let the guard do his work. It takes nearly until dark, but he opens every package and records a complete manifest of the contents. Crude weapons, exotic pelts, and many, many satchels of assorted herbs.",
            "\"If she doesn't come up with the paperwork in forty eight hours, the entire lot will be impounded and put towards the city. I'm sure it won't come to that, though.\""
          ],
          "effects": [
            "Gain 1 Reputation with The Military",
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
  "27": {
    "number": 27,
    "code": "CE-27",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Hey, you want to make some easy cash?\" A man with scarred hands and a weathered look approaches you, casting a cautious look back over his shoulder.",
      "\"I'm new in town, came in from White Oak a few hours ago. My wagon broke down and I just need to get enough money for repairs to get back. I've got some personal belongings I'm looking to offload, but my reputation with the shops around here isn't as good as back home, so they're lowballing me. Could you sell this stuff for me? I'll give you a cut.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Sell the man's goods for him.",
        "outcomes": [
          {
            "condition": "Reputation with The Merchant's Guild is greater than 10",
            "narrative": [
              "His belongings turn out to be an odd mismatch of items: three new pairs of leather boots in different sizes, a set of copper mugs, an antique vase, and other sundry objects.",
              "The shops are used to you dragging in piles of stuff from your adventures, and they don't bat an eye. You split the proceeds with him and he gives a gruff nod in thanks."
            ],
            "effects": [
              "Gain 15 collective gold",
              "Check 3 box(es) on card"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "His belongings turn out to be an odd mismatch of items: three new pairs of leather boots in different sizes, a set of copper mugs, an antique vase, and other sundry objects.",
              "It takes the better part of the afternoon to get everything sold, as many shopkeeps refuse to purchase what they perceive as stolen goods. By the time he takes his cut, there isn't much left."
            ],
            "effects": [
              "Gain 5 collective gold",
              "Check 3 box(es) on card"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          },
          {
            "condition": "When all boxes are checked",
            "narrative": [],
            "effects": [
              "Read § 22.1.",
              "Remove City Event C-27 from the game"
            ],
            "sectionLinks": [
              "22.1"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Report him to the authorities.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You flag down the nearest guard. When you turn to point the man out, he's already fled. The guard confirms they've seen an uptick in criminals trying to find unsuspecting people to fence their goods for them. He thanks you for the report."
            ],
            "effects": [
              "Gain 1 Reputation with The Military",
              "Check 3 box(es) on card"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          },
          {
            "condition": "When all boxes are checked",
            "narrative": [],
            "effects": [
              "Read § 93.2.",
              "Remove City Event C-27 from the game"
            ],
            "sectionLinks": [
              "93.2"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Sell the man's goods for him.",
      "outcomes": [
        {
          "condition": "Reputation with The Merchant's Guild is greater than 10",
          "narrative": [
            "His belongings turn out to be an odd mismatch of items: three new pairs of leather boots in different sizes, a set of copper mugs, an antique vase, and other sundry objects.",
            "The shops are used to you dragging in piles of stuff from your adventures, and they don't bat an eye. You split the proceeds with him and he gives a gruff nod in thanks."
          ],
          "effects": [
            "Gain 15 collective gold",
            "Check 3 box(es) on card"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "His belongings turn out to be an odd mismatch of items: three new pairs of leather boots in different sizes, a set of copper mugs, an antique vase, and other sundry objects.",
            "It takes the better part of the afternoon to get everything sold, as many shopkeeps refuse to purchase what they perceive as stolen goods. By the time he takes his cut, there isn't much left."
          ],
          "effects": [
            "Gain 5 collective gold",
            "Check 3 box(es) on card"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        },
        {
          "condition": "When all boxes are checked",
          "narrative": [],
          "effects": [
            "Read § 22.1.",
            "Remove City Event C-27 from the game"
          ],
          "sectionLinks": [
            "22.1"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Report him to the authorities.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You flag down the nearest guard. When you turn to point the man out, he's already fled. The guard confirms they've seen an uptick in criminals trying to find unsuspecting people to fence their goods for them. He thanks you for the report."
          ],
          "effects": [
            "Gain 1 Reputation with The Military",
            "Check 3 box(es) on card"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        },
        {
          "condition": "When all boxes are checked",
          "narrative": [],
          "effects": [
            "Read § 93.2.",
            "Remove City Event C-27 from the game"
          ],
          "sectionLinks": [
            "93.2"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "28": {
    "number": 28,
    "code": "CE-28",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Pacing the floor of his estate before you is Councilman Greymare. The urgent invitation you received didn't have any details, but you're not one to turn down a chance to visit Gloomhaven leadership. He beckons you over.",
      "\"Hurry, everything is falling apart!\" As if to punctuate his statement, you hear the shout of a woman from the room behind him, followed by a thunderous crash. The councilman gives a sigh before continuing.",
      "\"I have an emissary here from the Eastern Continent. Their delegation has been staying under my roof, in my care. This afternoon was supposed to be the presentation of a gift of rare star iron.\" He wrings his hands as another loud crash can be heard from the room.",
      "\"Perhaps you are familiar with Gloomhaven's very own Harrower vigilante, the Green Carapace?\" You've heard the name. \"A half hour ago, they broke into my parlor and stole the chest of star iron! And in the process, they attacked the esteemed delegate, reducing them to...\" The councilman spots something crawling out from under the door and instinctively goes to smash it, stopping himself at the last moment. He ushers it carefully back inside.",
      "\"Well, the vigilante dissolved the delegate into a sea of bugs.\"",
      "\"Perhaps that's a bit dramatic. The esteemed delegate Buzar is a Harrower, so they're normally made of bugs. They're just normally bugs that can... talk.\" Councilman Greymare cracks the door open to give you a look inside at the horrifying sight: thousands of bugs crawl across every visible surface. A fainting couch features most of a Harrower, a sentient hive-creature made of insects, but it's clear they're not in control of most of their body. Buzzing through the air and draped all over the cushions is a black carpet of undulating legs and mandibles. An Orchid woman in the traditional garb of the Eastern Continent rushes about, trying to corral the insects.",
      "He closes the door, visibly disturbed by the sight. \"Where is my valet? We need more containers.\" He tugs on a nearby closet door but is thwarted by the lock. \"Blast it. Where is Apollon!?\" He starts down the hall when the closet door clicks open from the inside, and a slim, olive-skinned man stumbles out and falls to the ground.",
      "\"Ugh... the Green... Carapace, they attacked me. I tried to stop them...\" Apollon gives a ragged cough, and from the way his wrist is hanging, it looks broken.",
      "The councilman looks mortified. \"Not you too! The chest of star iron is set to be presented in two hours' time-that gift will secure our trade route for the next decade! I've got the house cordoned off, the chest can't have left the grounds. Find it before then, or this will be a diplomatic nightmare!\""
    ],
    "options": [
      {
        "label": "Option 1",
        "prompt": "Interview Apollon, the battered valet.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [],
            "effects": [
              "Read § 57.1."
            ],
            "sectionLinks": [
              "57.1"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "Option 2",
        "prompt": "Interview Buzar, the incapacitated diplomat.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [],
            "effects": [
              "Read § 77.5."
            ],
            "sectionLinks": [
              "77.5"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Interview Apollon, the battered valet.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [],
          "effects": [
            "Read § 57.1."
          ],
          "sectionLinks": [
            "57.1"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "29": {
    "number": 29,
    "code": "CE-29",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Fill the gauntlet! Fill the gauntlet!\" A guardsman is approaching passersby and asking for donations to build upgrades on the eastern barracks. He holds out an old iron gauntlet and generous (or perhaps, sufficiently irritated) citizens drop a few coins in as they pass.",
      "\"You there! Would you care to help fill the gauntlet? A proper barracks is an important part of protecting the city!\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Donate a few coins.",
        "outcomes": [
          {
            "condition": "Pay 10 collective gold",
            "narrative": [
              "You drop a handful of coins into the gauntlet and the plink of metal against metal brings a smile to the guard's face. \"Thank you, friend! We'll see to it it's put to good use protecting fine citizens like you!\""
            ],
            "effects": [
              "Gain 1 Prosperity",
              "Gain 1 Reputation with The Military"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          },
          {
            "condition": "Otherwise",
            "narrative": [],
            "effects": [
              "Resolve Outcome B"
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
        "prompt": "Politely refuse to support the town guard.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You shake your head and walk past, and the guard quickly turns to other targets."
            ],
            "effects": [
              "No effect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "Aggressively and loudly refuse to support the town guard.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You take several minutes to deride the panhandling of the military, the effect on morale, and several exceptionally unkind things about the guards' presence in the city. You make clear in boisterous terms that the military presence begging for help from common citizens is a perfect metaphor for how they handle every problem, unable to do even something as simple as manage their own finances. The guard's friendly demeanor turns to absolute mortification by the time you wrap up ten minutes of dressing him down. A small group has gathered to watch the spectacle, and you finish with a few short words about why your preferred faction should be in charge."
            ],
            "effects": [
              "Lose 1 Reputation with The Military",
              "Gain 1 reputation with Merchants Guild or Sect."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Donate a few coins.",
      "outcomes": [
        {
          "condition": "Pay 10 collective gold",
          "narrative": [
            "You drop a handful of coins into the gauntlet and the plink of metal against metal brings a smile to the guard's face. \"Thank you, friend! We'll see to it it's put to good use protecting fine citizens like you!\""
          ],
          "effects": [
            "Gain 1 Prosperity",
            "Gain 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        },
        {
          "condition": "Otherwise",
          "narrative": [],
          "effects": [
            "Resolve Outcome B"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Politely refuse to support the town guard.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You shake your head and walk past, and the guard quickly turns to other targets."
          ],
          "effects": [
            "No effect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionC": {
      "prompt": "Aggressively and loudly refuse to support the town guard.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You take several minutes to deride the panhandling of the military, the effect on morale, and several exceptionally unkind things about the guards' presence in the city. You make clear in boisterous terms that the military presence begging for help from common citizens is a perfect metaphor for how they handle every problem, unable to do even something as simple as manage their own finances. The guard's friendly demeanor turns to absolute mortification by the time you wrap up ten minutes of dressing him down. A small group has gathered to watch the spectacle, and you finish with a few short words about why your preferred faction should be in charge."
          ],
          "effects": [
            "Lose 1 Reputation with The Military",
            "Gain 1 reputation with Merchants Guild or Sect."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "30": {
    "number": 30,
    "code": "CE-30",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "It's well past midnight as you finally make your way home from your last adventure. On the way to a warm bed, you hear whimpering emanating from a side street and go closer to investigate.",
      "\"Two of us, one of you! That's two counts of resisting arrest! Whaddoyou think that adds up to?\" A pair of guards have cornered an unfortunate Vermling in an alley. With a chuckle, the guard continues, \"I'd guess fifteen years in the Ghost Fortress, were we to turn you in. So, instead, why don't you just give us what's on you, and we'll forget all about this.\"",
      "The Vermling tries to squeak out a reply. \"I didn't take anything!\"",
      "\"You took this alley tonight, that's enough,\" the guard replies with a laugh. It's cut short as they suddenly realize you're standing there. He instantly softens. \"Hey, listen, let this one slide, and we'll put in a good word with the boss.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "These two are a disgrace to the military. Turn them in to their commanding officer.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The next morning, you make a full report to the watch captain, who in turn escalates it up the chain. The dirty looks of the two guards as they're forced to turn in their badges during the investigation is payment enough, but the appreciation of the higher-ups doesn't hurt, either."
            ],
            "effects": [
              "Gain 2 Reputation with The Military"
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
        "prompt": "No sense in tarnishing the guards' good names over a momentary mistake. Turn a blind eye.",
        "outcomes": [
          {
            "condition": "Party has trait: Persuasive or Intimidating",
            "narrative": [
              "You agree to keep quiet on what you saw, but insist the guards put in a good word for you with the military brass. They're clearly appreciative of your good sense.",
              "You do wonder what will happen to that Vermling, though.",
              "You take a page out of the guards' book and demand they sweeten the deal for your silence."
            ],
            "effects": [
              "Gain 1 Reputation with The Military",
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
              "You agree to keep quiet on what you saw, but insist the guards put in a good word for you with the military brass. They're clearly appreciative of your good sense.",
              "You do wonder what will happen to that Vermling, though."
            ],
            "effects": [
              "Gain 1 Reputation with The Military"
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
      "prompt": "These two are a disgrace to the military. Turn them in to their commanding officer.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The next morning, you make a full report to the watch captain, who in turn escalates it up the chain. The dirty looks of the two guards as they're forced to turn in their badges during the investigation is payment enough, but the appreciation of the higher-ups doesn't hurt, either."
          ],
          "effects": [
            "Gain 2 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "No sense in tarnishing the guards' good names over a momentary mistake. Turn a blind eye.",
      "outcomes": [
        {
          "condition": "Party has trait: Persuasive or Intimidating",
          "narrative": [
            "You agree to keep quiet on what you saw, but insist the guards put in a good word for you with the military brass. They're clearly appreciative of your good sense.",
            "You do wonder what will happen to that Vermling, though.",
            "You take a page out of the guards' book and demand they sweeten the deal for your silence."
          ],
          "effects": [
            "Gain 1 Reputation with The Military",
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
            "You agree to keep quiet on what you saw, but insist the guards put in a good word for you with the military brass. They're clearly appreciative of your good sense.",
            "You do wonder what will happen to that Vermling, though."
          ],
          "effects": [
            "Gain 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "31": {
    "number": 31,
    "code": "CE-31",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The Void is a troubling area in Gloomhaven-a vast, barren expanse of black sand amid the bustling streets of the city. No one enters the painted safety outline around its perimeter.",
      "On a trip to the University, however, you see a young girl playing past the warning line near the edge of the Void. Before you can warn her, she trips and falls onto the sand.",
      "She immediately emits a blood-curdling scream and begins to tear at her skin."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Run to the girl and attempt to pull her out of the Void.",
        "outcomes": [
          {
            "condition": "Party has trait: Aesther",
            "narrative": [
              "You grab the child and lift her clear of the haunting area. She is still screaming madly when the Aesther in your group lays a hand upon the child in deep concentration. Slowly, the crying subsides, and the child gets up and runs off."
            ],
            "effects": [
              "Gain 1 reputation with any one faction of your choice."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You get the child off the sand as quickly as you can, but it doesn't do much good. The girl screams and screams, no matter what aid is administered, half of her face having taken on the sand-like texture of the Void itself. Eventually, a schoolteacher scoops her up and you continue on your way."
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
        "prompt": "Watch and make note of the Void's effects on a living creature.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You watch to see what happens to the girl, making mental note for future reference. Her skin turns ashen and begins to flake away. She tries to stand, frantically brushing a thick black dust from her clothes as they fall away. Onlookers quickly rush to her aid, but it's clear half her body has been permanently scorched by the Void's corruption. You know some friends that would find this research helpful."
            ],
            "effects": [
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
      "prompt": "Run to the girl and attempt to pull her out of the Void.",
      "outcomes": [
        {
          "condition": "Party has trait: Aesther",
          "narrative": [
            "You grab the child and lift her clear of the haunting area. She is still screaming madly when the Aesther in your group lays a hand upon the child in deep concentration. Slowly, the crying subsides, and the child gets up and runs off."
          ],
          "effects": [
            "Gain 1 reputation with any one faction of your choice."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You get the child off the sand as quickly as you can, but it doesn't do much good. The girl screams and screams, no matter what aid is administered, half of her face having taken on the sand-like texture of the Void itself. Eventually, a schoolteacher scoops her up and you continue on your way."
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
      "prompt": "Watch and make note of the Void's effects on a living creature.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You watch to see what happens to the girl, making mental note for future reference. Her skin turns ashen and begins to flake away. She tries to stand, frantically brushing a thick black dust from her clothes as they fall away. Onlookers quickly rush to her aid, but it's clear half her body has been permanently scorched by the Void's corruption. You know some friends that would find this research helpful."
          ],
          "effects": [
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
  "32": {
    "number": 32,
    "code": "CE-32",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You decide to spend your evening slumming it at the Brown Door, a dive bar in the Old Docks. Sitting at the back of the room, you see an old man hunched over a set of glass beads. He somberly invites you to sit at his table, eager for the company. He pours some beads into his fist, placing the rest carefully into his breast pocket.",
      "\"Care to guess how many beads I have in this hand here? Get it right and I'll make it worth your while. It's tougher than it looks!\"",
      "He laughs, nodding to himself as though he's said something funny. \"It used to be simpler. Simpler, yes.\""
    ],
    "options": [
      {
        "label": "Flip",
        "prompt": "Collectively guess a number between one and five. (Say the number aloud now.)",
        "outcomes": [
          {
            "condition": "If you said 3",
            "narrative": [
              "The old man opens his hand with a weary flair and a smile. \"Tell me, was it a lucky guess, or did you hear them? No one has heard them in a long while, since before Roland tore apart this city. Tell me you heard them! It's been so long!\""
            ],
            "effects": [],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": null,
            "narrative": [
              "Choose one:"
            ],
            "effects": [],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": null,
            "narrative": [],
            "effects": [
              "Tell him you heard them - Read § 15.5."
            ],
            "sectionLinks": [
              "15.5"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": null,
            "narrative": [],
            "effects": [
              "Tell him it was a random guess - Read § 40.5.\n\n"
            ],
            "sectionLinks": [
              "40.5"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "The old man pops open his hand to show three gleaming glass beads. He snickers, as though it was a joke you should've seen coming. \"The voices really are gone.\" He looks despondent enough, you pick up his tab for the evening."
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
      "prompt": "Collectively guess a number between one and five. (Say the number aloud now.)",
      "outcomes": [
        {
          "condition": "If you said 3",
          "narrative": [
            "The old man opens his hand with a weary flair and a smile. \"Tell me, was it a lucky guess, or did you hear them? No one has heard them in a long while, since before Roland tore apart this city. Tell me you heard them! It's been so long!\""
          ],
          "effects": [],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": null,
          "narrative": [
            "Choose one:"
          ],
          "effects": [],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": null,
          "narrative": [],
          "effects": [
            "Tell him you heard them - Read § 15.5."
          ],
          "sectionLinks": [
            "15.5"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": null,
          "narrative": [],
          "effects": [
            "Tell him it was a random guess - Read § 40.5.\n\n"
          ],
          "sectionLinks": [
            "40.5"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "The old man pops open his hand to show three gleaming glass beads. He snickers, as though it was a joke you should've seen coming. \"The voices really are gone.\" He looks despondent enough, you pick up his tab for the evening."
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
  "33": {
    "number": 33,
    "code": "CE-33",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Do not allow anyone else to see this card.",
      "[Card Illustration]"
    ],
    "options": [
      {
        "label": "Flip",
        "prompt": "Read § 50.1.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [],
            "effects": [
              "When you have determined the face of the purse-snatcher, read § 81.3.\n\n[Card Illustration]"
            ],
            "sectionLinks": [
              "81.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Read § 50.1.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [],
          "effects": [
            "When you have determined the face of the purse-snatcher, read § 81.3.\n\n[Card Illustration]"
          ],
          "sectionLinks": [
            "81.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "34": {
    "number": 34,
    "code": "CE-34",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You spot a young man just outside the Temple of the Great Oak carrying a small parcel under his arm. He approaches a few nearby groups and walks off dejected. He catches your gaze and moves your way.",
      "\"Excuse me, I'm supposed to deliver this to someone affiliated with the Merchant's Guild. The directions weren't ideal... or, really, directions at all. You wouldn't happen to know where to find them, would you?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Why yes, that's us!",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You proudly state you work with the Merchant's Guild, and would be happy to accept delivery.",
              "The smile disappears from his face as he draws a thin blade from his package. In a flash and with expert precision, he thrusts it at you. He manages a few good hits before he runs off."
            ],
            "effects": [
              "Start next scenario with Wound"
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
        "prompt": "Admit you're not in good favor with the Merchant's Guild.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You politely explain that you're not in good favor with the Merchant's Guild, and wouldn't be able to direct him to anyone pertinent. The young man smiles a grin through a set of too-white teeth.",
              "\"Not a problem, I'll assure you you're better for it... I'm sure someone around here can accept delivery.\""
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
      "prompt": "Why yes, that's us!",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You proudly state you work with the Merchant's Guild, and would be happy to accept delivery.",
            "The smile disappears from his face as he draws a thin blade from his package. In a flash and with expert precision, he thrusts it at you. He manages a few good hits before he runs off."
          ],
          "effects": [
            "Start next scenario with Wound"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Admit you're not in good favor with the Merchant's Guild.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You politely explain that you're not in good favor with the Merchant's Guild, and wouldn't be able to direct him to anyone pertinent. The young man smiles a grin through a set of too-white teeth.",
            "\"Not a problem, I'll assure you you're better for it... I'm sure someone around here can accept delivery.\""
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
  "35": {
    "number": 35,
    "code": "CE-35",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "One of the local barflies stumbles over to your table, a semi-drunk stupor over her face. Words tumble thoughtlessly out of her mouth.",
      "\"Did you know that I have a glass eye?\" She loudly exclaims to no one in particular. She leans down to give you a better look, and sure enough, her right eye has a clear glassy sheen. Now that you've noticed it, you can't unsee it.",
      "\"It's a really good one. You don't even know which one it is, huh?\" If you weren't sure before, her bloodshot real left eye gives a bit of a twitch and removes all doubt. She grabs your arm, helping you to extend a finger and dragging it closer to her face. \"Poke it. Poke which one you think it is! You'll never get it right.\" She stares directly at your fingertip."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Poke her in the left eye.",
        "outcomes": [
          {
            "condition": "Party has trait: Outcast",
            "narrative": [],
            "effects": [
              "Resolve Outcome B"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "So as to not damage her confidence in her prosthetic, you reach out and touch her squishy, warm, left eye. You give it a couple of moist taps to confirm. A smile creeps across her face until she can't hold it in anymore.",
              "\"Hah! That's my real one!\" She pops out her glass eye, expertly rolling it across her knuckles-a feat even for someone sober, but she does it with practiced effortlessness. \"Best glass eye in Gloomhaven! You pop two of these in a Harrower, and it could pass for human, no question!\""
            ],
            "effects": [
              "Start next scenario with Bless"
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
        "prompt": "Poke her in the right eye.",
        "outcomes": [
          {
            "condition": "Party has trait: Chaotic",
            "narrative": [
              "There's only one way to get this right for certain. You extend two fingers and poke her in both eyes at once. \"Owww! What'd you do that for!?\" Some upset onlookers make clear you need to make it right, so you buy her a drink. It's enough to let everyone get on with the evening."
            ],
            "effects": [
              "Lose 2 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "It's pretty clear which eye is fake, and you're not one to take a dive on a direct challenge. You extend your finger and poke her right in the glass. \"Pfft. Lucky guess, that's all! I know you can't tell, no one can.\""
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
      "prompt": "Poke her in the left eye.",
      "outcomes": [
        {
          "condition": "Party has trait: Outcast",
          "narrative": [],
          "effects": [
            "Resolve Outcome B"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "So as to not damage her confidence in her prosthetic, you reach out and touch her squishy, warm, left eye. You give it a couple of moist taps to confirm. A smile creeps across her face until she can't hold it in anymore.",
            "\"Hah! That's my real one!\" She pops out her glass eye, expertly rolling it across her knuckles-a feat even for someone sober, but she does it with practiced effortlessness. \"Best glass eye in Gloomhaven! You pop two of these in a Harrower, and it could pass for human, no question!\""
          ],
          "effects": [
            "Start next scenario with Bless"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Poke her in the right eye.",
      "outcomes": [
        {
          "condition": "Party has trait: Chaotic",
          "narrative": [
            "There's only one way to get this right for certain. You extend two fingers and poke her in both eyes at once. \"Owww! What'd you do that for!?\" Some upset onlookers make clear you need to make it right, so you buy her a drink. It's enough to let everyone get on with the evening."
          ],
          "effects": [
            "Lose 2 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "It's pretty clear which eye is fake, and you're not one to take a dive on a direct challenge. You extend your finger and poke her right in the glass. \"Pfft. Lucky guess, that's all! I know you can't tell, no one can.\""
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
  "36": {
    "number": 36,
    "code": "CE-36",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Sometimes people pay a mercenary for their strength, and sometimes they pay for their discretion. You've picked up a simple job to ferry a sealed envelope from the Boiler District to the Sinking Market, and you asked exactly the right number of questions: none.",
      "They said if you prove yourself here, there's more work in the future. Fifteen gold for an hour's work? Easy."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Deliver the envelope to the address as agreed.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You hand off the envelope to a hooded man in the Sinking Market. With a nod, he drops a sack of coins in your hand, and he doesn't seem in any rush as you take the time to count it. He thanks you for your help and says they'll call again if they need you in the future."
            ],
            "effects": [
              "Gain 15 collective gold"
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
        "prompt": "People don't pay like this to deliver love letters. Open the envelope.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You tear open the envelope and find detailed logs of guard movements throughout the Boiler District. The notes detail hours where security is lightest, and the shifts most likely to allow activities to go unnoticed. The records are weeks of work, and you can only imagine the value they'd have in the right hands. You could alert the guards or earn yourself a favor from a faction of your choosing."
            ],
            "effects": [
              "Gain either 2 reputation with the ruling faction or 1 reputation with any one other faction."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Deliver the envelope to the address as agreed.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You hand off the envelope to a hooded man in the Sinking Market. With a nod, he drops a sack of coins in your hand, and he doesn't seem in any rush as you take the time to count it. He thanks you for your help and says they'll call again if they need you in the future."
          ],
          "effects": [
            "Gain 15 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "People don't pay like this to deliver love letters. Open the envelope.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You tear open the envelope and find detailed logs of guard movements throughout the Boiler District. The notes detail hours where security is lightest, and the shifts most likely to allow activities to go unnoticed. The records are weeks of work, and you can only imagine the value they'd have in the right hands. You could alert the guards or earn yourself a favor from a faction of your choosing."
          ],
          "effects": [
            "Gain either 2 reputation with the ruling faction or 1 reputation with any one other faction."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "37": {
    "number": 37,
    "code": "CE-37",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You meet with a group of Quatryls, Inox, and Vermlings at the University researching the power core you recovered from the arcane library's construct. Probes run across the shiny object, leaded lamps flickering various indicators as they run one experiment after another.",
      "\"We're close to a breakthrough, I can feel it.\" The lead researcher looks like they believe it. \"We'll just need a little more time, or a little more... investment.\" A loud POP sounds from the device nearest the power core, followed by a stream of soot-laden smoke. You see the researcher is getting antsy. \"We've gone through considerable resources trying to power it on again, and resupply has been difficult.\"",
      "The researcher shakes her head, walking back over to the testing. \"Good news, though: have I told you that Councilwoman Vale has agreed to let you test the weapon once it's complete?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Encourage Councilwoman Vale to increase the researchers' funding.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You visit Councilwoman Vale's office to plead for more funding. Her valet shoos you away with the assurance that it's a very important matter to the councilwoman, and you can be confident she'll look into it right away."
            ],
            "effects": [
              "Check one box below. If all boxes are checked, read § 131.2 and remove this card from the city deck.",
              "Check 6 box(es) on card"
            ],
            "sectionLinks": [
              "131.2"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Pay for the needed parts yourself.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You ask how much it would take to accelerate the analysis. \"Oh, we need some additional radiance crystals, cabling certainly, and some additional protective equipment.\" A small fire starts at the back of the lab, and a Vermling casually dumps a pot of water on it-it's clear this isn't the first time."
            ],
            "effects": [
              "The party may lose 10 collective gold per box to check any number of boxes above in Outcome A. If all boxes in Outcome A are checked, read § 131.2 and remove this card from the city deck."
            ],
            "sectionLinks": [
              "131.2"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Encourage Councilwoman Vale to increase the researchers' funding.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You visit Councilwoman Vale's office to plead for more funding. Her valet shoos you away with the assurance that it's a very important matter to the councilwoman, and you can be confident she'll look into it right away."
          ],
          "effects": [
            "Check one box below. If all boxes are checked, read § 131.2 and remove this card from the city deck.",
            "Check 6 box(es) on card"
          ],
          "sectionLinks": [
            "131.2"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Pay for the needed parts yourself.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You ask how much it would take to accelerate the analysis. \"Oh, we need some additional radiance crystals, cabling certainly, and some additional protective equipment.\" A small fire starts at the back of the lab, and a Vermling casually dumps a pot of water on it-it's clear this isn't the first time."
          ],
          "effects": [
            "The party may lose 10 collective gold per box to check any number of boxes above in Outcome A. If all boxes in Outcome A are checked, read § 131.2 and remove this card from the city deck."
          ],
          "sectionLinks": [
            "131.2"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "38": {
    "number": 38,
    "code": "CE-38",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Bonecruncher, the local loan shark, doesn't offer much in the way of hospitality when you visit him in a ramshackle building in the Boiler District. Occupying the only remaining chair in the room is a massive Savvas bodyguard that feels so unthreatened by your presence, it's reading a newspaper. Bonecruncher rips a mouthful of meat off a bone, throwing the remainder to a pair of vicious-looking dogs.",
      "\"I recently got a cargo ship from someone who won't be using it anymore.\" Bonecruncher doesn't elaborate, picking a hunk of meat from between his teeth with a long fingernail. \"But I have a problem: my shipments keep getting raided by enterprising pirates. So, I have a proposition for you. Get on board. Keep my next delivery safe. Do this for me, and I'll give you 150 gold, each.\"",
      "You're surprised at Bonecruncher's sudden generosity until he continues, \"...in the form of forgiving you and that Sawbones friend of yours' debt to me.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Accept Bonecruncher's offer to clear the debt.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You swallow your pride and accept Bonecruncher's \"generous\" offer. If it really does get you off the hook for repayment, it's worth the time."
            ],
            "effects": [
              "Unlock Scenario 95"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              95
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Demand he pay for your services in gold, same as anyone else.",
        "outcomes": [
          {
            "condition": "Party has trait: Chaotic",
            "narrative": [
              "You tear the newspaper out of the bodyguard's hands, shredding it with a scream. The Savvas guard looks surprised-even the dogs look confused, shying away behind the desk. You grab a half-finished drumstick off Bonecruncher's plate and lock gaze with him, biting it in half and swallowing, bone and all. A stillness falls across the room.",
              "Just when the silence becomes unbearable, Bonecruncher breaks out in a belly laugh. \"Hah, you're crazy! Anyone ever tell you that? I like crazy. Alright, I guess I can throw in a few coins for your effort. Don't let anybody ever tell you Bonecruncher isn't kind.\""
            ],
            "effects": [
              "Gain 10 collective gold",
              "Unlock Scenario 95"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              95
            ],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You attempt to bargain for payment, but Bonecruncher rolls his eyes, and the bodyguard finally gets off its chair to escort you out. The massive Savvas isn't rough about it, but you can't help but feel it's just because it doesn't consider you a threat."
            ],
            "effects": [
              "Unlock Scenario 95"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              95
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Accept Bonecruncher's offer to clear the debt.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You swallow your pride and accept Bonecruncher's \"generous\" offer. If it really does get you off the hook for repayment, it's worth the time."
          ],
          "effects": [
            "Unlock Scenario 95"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            95
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Demand he pay for your services in gold, same as anyone else.",
      "outcomes": [
        {
          "condition": "Party has trait: Chaotic",
          "narrative": [
            "You tear the newspaper out of the bodyguard's hands, shredding it with a scream. The Savvas guard looks surprised-even the dogs look confused, shying away behind the desk. You grab a half-finished drumstick off Bonecruncher's plate and lock gaze with him, biting it in half and swallowing, bone and all. A stillness falls across the room.",
            "Just when the silence becomes unbearable, Bonecruncher breaks out in a belly laugh. \"Hah, you're crazy! Anyone ever tell you that? I like crazy. Alright, I guess I can throw in a few coins for your effort. Don't let anybody ever tell you Bonecruncher isn't kind.\""
          ],
          "effects": [
            "Gain 10 collective gold",
            "Unlock Scenario 95"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            95
          ],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You attempt to bargain for payment, but Bonecruncher rolls his eyes, and the bodyguard finally gets off its chair to escort you out. The massive Savvas isn't rough about it, but you can't help but feel it's just because it doesn't consider you a threat."
          ],
          "effects": [
            "Unlock Scenario 95"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            95
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "39": {
    "number": 39,
    "code": "CE-39",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The shrill screams of the populace were a bad sign. The giant drake perched on top of the library was confirmation this was going to be a rough afternoon.",
      "\"I have not killed a human in many hours now, you have nothing to fear!\" Those who can run break into a dead sprint, others take cover behind whatever buildings they can find. \"I am looking for a group of polite mercenaries, perhaps you can-oh please, stop that incessant screaming! I said QUIEEEET!\" A gout of flame bursts from his mouth for emphasis, although you note it wasn't directed at anyone intentionally.",
      "He spots you amidst the commotion. \"Ah, there you are! I thought I might find you in the perceived safety of your walled city. Obviously not much good against, well...\" he raises his wings and gives a light shrug. \"In any case, I am calling in that favor. I have come to request a meal, at your expense.\" Someone screams in horror.",
      "\"No, I don't mean you.\" The drake narrows his eyes then raises a brow, suddenly unsure. \"Unless...? Is that a customary meal in this place?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Bring the drake to a meal in the Traveler's District.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The drake follows you as you wind through the city, until you reach the central courtyard of the Traveler's District. While its initial approach left the populace terrified, its presence now commands a good deal of curiosity. You offhandedly note that the drake is seeking a meal.",
              "An hour later, a queue has formed: quality vendors each waiting their turn to offer the drake a sample of their dishes. \"The seasoning is impeccable... mmmMm... is that arrowvine? And these tiny radishes!\" For weeks afterward, visitors come in the hopes of a repeat performance-one which you're thankful you don't need to orchestrate."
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
        "prompt": "Bring the drake to the Sleeping Lion.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "His torso blocks the entirety of the side-street, and only his head fits through the doorway, but the drake turns out to be a fun drinking companion. The bartender rolls out a fine barrel of juniper ale, and the meat pies are fresh this afternoon.",
              "Hours later, the usual crowd is swapping stories with their newest, largest friend, who is responding with boisterous advice. \"No, you cannot be serious. He-hic!-did not say that to you. You could do so much better than him! Burn his house and move on, Janet.\" As the sun begins to crest the hilltops, the drake finally passes out, blocking the door. The patrons are happy to climb out the windows so as to not disturb him."
            ],
            "effects": [
              "Lose 10 collective gold",
              "Draw 2 extra battle goal(s) next scenario"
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
      "prompt": "Bring the drake to a meal in the Traveler's District.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The drake follows you as you wind through the city, until you reach the central courtyard of the Traveler's District. While its initial approach left the populace terrified, its presence now commands a good deal of curiosity. You offhandedly note that the drake is seeking a meal.",
            "An hour later, a queue has formed: quality vendors each waiting their turn to offer the drake a sample of their dishes. \"The seasoning is impeccable... mmmMm... is that arrowvine? And these tiny radishes!\" For weeks afterward, visitors come in the hopes of a repeat performance-one which you're thankful you don't need to orchestrate."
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
      "prompt": "Bring the drake to the Sleeping Lion.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "His torso blocks the entirety of the side-street, and only his head fits through the doorway, but the drake turns out to be a fun drinking companion. The bartender rolls out a fine barrel of juniper ale, and the meat pies are fresh this afternoon.",
            "Hours later, the usual crowd is swapping stories with their newest, largest friend, who is responding with boisterous advice. \"No, you cannot be serious. He-hic!-did not say that to you. You could do so much better than him! Burn his house and move on, Janet.\" As the sun begins to crest the hilltops, the drake finally passes out, blocking the door. The patrons are happy to climb out the windows so as to not disturb him."
          ],
          "effects": [
            "Lose 10 collective gold",
            "Draw 2 extra battle goal(s) next scenario"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "40": {
    "number": 40,
    "code": "CE-40",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"All rise!\"",
      "The chamber door opens, and in funnel three ivory-masked arbiters. Their identities are well-known-they're borderline celebrities in the public sphere-but tradition dictates their faces are hidden while meting out justice. It's the day of your hearing, and you've arrived early in the hope of getting in the arbiters' good graces to talk your way out of your criminal accusations. It doesn't work well.",
      "\"I recognize you...\" the central arbiter leans over the podium. Their demeanor suggests they don't mean it in a good way.",
      "The bailiff shouts over the din of the crowd: \"Justice will commence momentarily. Please be seated. If you are among the accused, prepare yourselves accordingly. May your truth fear no open flame.\"",
      "PRIOR OFFENSE: [ ] If this box is checked, read § 120.2.",
      "OTHERWISE: Choose an option as normal."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Hire a representative to act as your counsel before the arbiters (requires 10 collective gold).",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You hire local counsel, a doting old Orchid who speaks with a slow drawl."
            ],
            "effects": [
              "[REPUTATION WITH RULING FACTION > 15] The arbiters let you off with just a stern warning. Check box \"Prior Offense\" on the front of this event. Lose 10 collective gold",
              "[Otherwise] The arbiters aren't swayed. Check box \"Prior Offense\" on the front of this event. Lose 10 collective gold Read § 120.2."
            ],
            "sectionLinks": [
              "120.2"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Represent yourself before the arbiters.",
        "outcomes": [
          {
            "condition": "Party has trait: Chaotic",
            "narrative": [
              "You demand trial by combat, challenging the central arbiter. The bailiff is forced to restrain you."
            ],
            "effects": [
              "Lose 1 reputation with any faction of your choice."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Party has trait: Persuasive or Educated",
            "narrative": [
              "You explain as best you can and throw yourself on the mercy of the court. They let you off with just a fine and a stern warning."
            ],
            "effects": [
              "Check box \"Prior Offense\" on the front of this event.",
              "Lose 10 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You use plenty of fancy-sounding words like \"criminal\" and \"accused\" and \"no guilt.\" You finish with a long, dramatic bow to allow for any applause, but silence hangs in the room."
            ],
            "effects": [
              "Check box \"Prior Offense\" on the front of this event.",
              "Lose 10 collective gold",
              "Read § 120.2."
            ],
            "sectionLinks": [
              "120.2"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Hire a representative to act as your counsel before the arbiters (requires 10 collective gold).",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You hire local counsel, a doting old Orchid who speaks with a slow drawl."
          ],
          "effects": [
            "[REPUTATION WITH RULING FACTION > 15] The arbiters let you off with just a stern warning. Check box \"Prior Offense\" on the front of this event. Lose 10 collective gold",
            "[Otherwise] The arbiters aren't swayed. Check box \"Prior Offense\" on the front of this event. Lose 10 collective gold Read § 120.2."
          ],
          "sectionLinks": [
            "120.2"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Represent yourself before the arbiters.",
      "outcomes": [
        {
          "condition": "Party has trait: Chaotic",
          "narrative": [
            "You demand trial by combat, challenging the central arbiter. The bailiff is forced to restrain you."
          ],
          "effects": [
            "Lose 1 reputation with any faction of your choice."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Party has trait: Persuasive or Educated",
          "narrative": [
            "You explain as best you can and throw yourself on the mercy of the court. They let you off with just a fine and a stern warning."
          ],
          "effects": [
            "Check box \"Prior Offense\" on the front of this event.",
            "Lose 10 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You use plenty of fancy-sounding words like \"criminal\" and \"accused\" and \"no guilt.\" You finish with a long, dramatic bow to allow for any applause, but silence hangs in the room."
          ],
          "effects": [
            "Check box \"Prior Offense\" on the front of this event.",
            "Lose 10 collective gold",
            "Read § 120.2."
          ],
          "sectionLinks": [
            "120.2"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  }
});
})();
