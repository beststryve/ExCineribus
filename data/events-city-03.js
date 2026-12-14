/**
 * Ex Cineribus — Gloomhaven 2nd Edition City Event Cards — Batch 03 (CE-41 to CE-60)
 *
 * Source: Merged & verified from Lurkars/gloomhavensecretariat
 *         (data/gh2e/events.json + data/gh2e/label/events/en.json)
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerCityEvents !== 'function') return;
  window.ExCineribusBooks.registerCityEvents({
  "41": {
    "number": 41,
    "code": "CE-41",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You're staffing the high-profile wedding of Nectar Vale to Greggory Greymare. As the children of councilmembers, this is the event of the year. You're here to check invites at the door and keep the undesirables out. They've even provided clean white gloves to wear... fancy.",
      "Basseloff, the pompous Quatryl bard who has somehow garnered a following, shows up and presents his invite. \"The pleasure is all yours, now let me through.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Allow him to enter.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The invitation looks to be in order, so you unclip the leather gate-rope and allow him to step aside. He scoffs a bit. \"I cannot fathom what took you so long. Perhaps literacy isn't a requirement for door-guards!\" He suddenly catches the eye of Councilman Greymare and instantly drops his indignation. \"Willem! It is a pleasure to see you!\" They disappear into the crowd."
            ],
            "effects": [
              "Immediately draw Event C-42",
              "Resolve event C-42 now."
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
        "prompt": "Refuse him entry.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You inform Basseloff that his invitation is counterfeit and that he will not be granted admittance. His eyes widen like two porcelain plates. \"WHAT DID YOU SAY TO I, BASSELOFF, THE GREATEST BARD THAT EVER LIVED?\"",
              "You start to escort him from the premises when Councilwoman Vale rushes over. \"What is the meaning of this? Why have you laid hands on our esteemed guest?\" She is both trying to admonish you and pacify Basseloff, who appears on the verge of a stroke.",
              "\"THESE BRIGANDS REFUSED ME ENTRY! THESE-THESE TONE-DEAF CRITICS MUST BE EXPELLED IMMEDIATELY! I AM BASSELOFF!\"",
              "Ten minutes later you're informed your services are no longer needed."
            ],
            "effects": [
              "Lose 1 Reputation with The Military",
              "Lose 1 Reputation with The Merchant's Guild"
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
      "prompt": "Allow him to enter.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The invitation looks to be in order, so you unclip the leather gate-rope and allow him to step aside. He scoffs a bit. \"I cannot fathom what took you so long. Perhaps literacy isn't a requirement for door-guards!\" He suddenly catches the eye of Councilman Greymare and instantly drops his indignation. \"Willem! It is a pleasure to see you!\" They disappear into the crowd."
          ],
          "effects": [
            "Immediately draw Event C-42",
            "Resolve event C-42 now."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Refuse him entry.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You inform Basseloff that his invitation is counterfeit and that he will not be granted admittance. His eyes widen like two porcelain plates. \"WHAT DID YOU SAY TO I, BASSELOFF, THE GREATEST BARD THAT EVER LIVED?\"",
            "You start to escort him from the premises when Councilwoman Vale rushes over. \"What is the meaning of this? Why have you laid hands on our esteemed guest?\" She is both trying to admonish you and pacify Basseloff, who appears on the verge of a stroke.",
            "\"THESE BRIGANDS REFUSED ME ENTRY! THESE-THESE TONE-DEAF CRITICS MUST BE EXPELLED IMMEDIATELY! I AM BASSELOFF!\"",
            "Ten minutes later you're informed your services are no longer needed."
          ],
          "effects": [
            "Lose 1 Reputation with The Military",
            "Lose 1 Reputation with The Merchant's Guild"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "42": {
    "number": 42,
    "code": "CE-42",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The next guest is a young woman with an elegant, form-fitting velvet dress. She ascends the staircase to the venue and looks to you to remove the leather rope to allow her inside. \"Hi, I'm here for the Vale wedding?\" You ask for her invitation.",
      "\"Oh, sure! Yes, I have it here.\" She thumbs through her purse and produces it.",
      "\"Looks like it'll be a fun evening - you must see all sorts of celebrities coming through here!\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Allow her to enter.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You wave her through and can see the excitement on her face. An hour later, Councilwoman Vale and the wedding planner drag the young woman back to the entrance, fury in their eyes. \"Did you let this reporter through the door? Did you even look at her invitation? It's nonsense. It doesn't even have the groom's name spelled correctly!\" The young lady rushes down the stairs and out of sight. \"You're fired.\""
            ],
            "effects": [
              "Lose 1 Reputation with The Merchant's Guild",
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
        "prompt": "Refuse her entry.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You point out that the invitation is clearly a fake, and you refuse to let her through. She immediately drops the act, desperate.",
              "\"Please-I just want to see, to experience this. I spent a month's salary on this dress, I-I'm begging you, I won't say a word, no one will know I'm there.\" You look unmoved, and she scrambles around the interior of her purse. \"I have coin. I can make it worth your while. Please!\""
            ],
            "effects": [],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Option A",
            "narrative": [],
            "effects": [
              "Accept a bribe to allow her entry.\nRead § 84.3."
            ],
            "sectionLinks": [
              "84.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Option B",
            "narrative": [],
            "effects": [
              "Refuse her entry. Read § 40.4."
            ],
            "sectionLinks": [
              "40.4"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Allow her to enter.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You wave her through and can see the excitement on her face. An hour later, Councilwoman Vale and the wedding planner drag the young woman back to the entrance, fury in their eyes. \"Did you let this reporter through the door? Did you even look at her invitation? It's nonsense. It doesn't even have the groom's name spelled correctly!\" The young lady rushes down the stairs and out of sight. \"You're fired.\""
          ],
          "effects": [
            "Lose 1 Reputation with The Merchant's Guild",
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
      "prompt": "Refuse her entry.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You point out that the invitation is clearly a fake, and you refuse to let her through. She immediately drops the act, desperate.",
            "\"Please-I just want to see, to experience this. I spent a month's salary on this dress, I-I'm begging you, I won't say a word, no one will know I'm there.\" You look unmoved, and she scrambles around the interior of her purse. \"I have coin. I can make it worth your while. Please!\""
          ],
          "effects": [],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Option A",
          "narrative": [],
          "effects": [
            "Accept a bribe to allow her entry.\nRead § 84.3."
          ],
          "sectionLinks": [
            "84.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Option B",
          "narrative": [],
          "effects": [
            "Refuse her entry. Read § 40.4."
          ],
          "sectionLinks": [
            "40.4"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "43": {
    "number": 43,
    "code": "CE-43",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Hey, aren't you the mercenaries who took a crossbow bolt to the chest to protect that nobleman?\"",
      "A dock worker looms over your table in the Sleeping Lion, pointing at you with wonder in his eyes. \"Is it true the doctors said you'd never lift a sword again?\"",
      "More people stop and stare at you. This has become a common occurrence since the nobleman was saved, who has seemingly spent every waking minute telling anyone who will listen about the mercenary that bravely stopped his assassination. You invite the gathering crowd to pull up a chair and hear your retelling of the tale."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Remind the crowd that it was quite a traumatic incident, and a drink would be helpful, if they'd be so kind. (Requires 'Hero' or 'Friend Of The Hero').",
        "outcomes": [
          {
            "condition": "Party has trait: Hero",
            "narrative": [
              "You recount, tastefully, just how incredible your performance was that day. The split-second that changed the fate of the nobleman's life, and your own, intertwining the two forevermore. You explain the fear, the momentary internal debate that gave way to your own grievous injury protecting another. You explain the hardship-again, tastefully-of your recovery, and in no time at all, people are buying you drinks. By the end of the evening, a pile of tips has built up in front of you."
            ],
            "effects": [
              "Gain 10 collective gold",
              "Start next scenario with Bless",
              "Each character without 'Hero' or 'Friend Of The Hero' gains 'Friend Of The Hero'."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You relay the story you've heard a hundred times: the tale of your friend protecting a nobleman in complete disregard for their own safety. It's a good story, but it misses a bit of the punch by being told second-hand, and you can tell the crowd is just being polite by the end. A few folks are appreciative enough of the diversion to tip a few gold your way."
            ],
            "effects": [
              "Gain 5 collective gold"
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
        "prompt": "Explain they must be mistaking you for someone else.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Oh, sorry. Right, yeah... I thought you looked like someone who used to hang out with... never mind.\""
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
      "prompt": "Remind the crowd that it was quite a traumatic incident, and a drink would be helpful, if they'd be so kind. (Requires 'Hero' or 'Friend Of The Hero').",
      "outcomes": [
        {
          "condition": "Party has trait: Hero",
          "narrative": [
            "You recount, tastefully, just how incredible your performance was that day. The split-second that changed the fate of the nobleman's life, and your own, intertwining the two forevermore. You explain the fear, the momentary internal debate that gave way to your own grievous injury protecting another. You explain the hardship-again, tastefully-of your recovery, and in no time at all, people are buying you drinks. By the end of the evening, a pile of tips has built up in front of you."
          ],
          "effects": [
            "Gain 10 collective gold",
            "Start next scenario with Bless",
            "Each character without 'Hero' or 'Friend Of The Hero' gains 'Friend Of The Hero'."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You relay the story you've heard a hundred times: the tale of your friend protecting a nobleman in complete disregard for their own safety. It's a good story, but it misses a bit of the punch by being told second-hand, and you can tell the crowd is just being polite by the end. A few folks are appreciative enough of the diversion to tip a few gold your way."
          ],
          "effects": [
            "Gain 5 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Explain they must be mistaking you for someone else.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Oh, sorry. Right, yeah... I thought you looked like someone who used to hang out with... never mind.\""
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
  "44": {
    "number": 44,
    "code": "CE-44",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Waiting outside the Sleeping Lion, you find two gruff enforcers. \"Glad we ran into each other, Bonecruncher has been asking about you. Time for a payment on that debt of yours, huh?\" One of the enforcers casually brushes his hair back, tying it up with a length of thin chain in preparation for your response.",
      "\"You didn't forget about your debt, did you? Don't worry, Bonecruncher's got a real good memory, he won't let it slip.\" He cracks his knuckles menacingly. \"Pay up.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Attempt to avoid paying.",
        "outcomes": [
          {
            "condition": "No character has 'Indebted'",
            "narrative": [
              "\"Oh, our mistake. Enjoy your evening.\""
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
            "condition": "Each character has 'Nimble'",
            "narrative": [
              "You break out in a dead sprint, and the enforcers can't keep pace. You hear them shout after you: \"We'll catch up eventually!\""
            ],
            "effects": [
              "Add this card to the city deck as the fifth card from the top."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "It's a good fight, and by the time they finally tap, out everyone involved is bleeding, panting and sore. \"There'll always be more. You'll pay, you'll see.\""
            ],
            "effects": [
              "Start next scenario with Wound",
              "Add City Event C-45 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-45"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Pay interest on your debt.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Thank you for remaining in Bonecruncher's good graces, much obliged.\" The duo shake you down for what you're carrying, helping themselves to your savings. \"And it's always nice to keep track of who's good for a debt.\""
            ],
            "effects": [
              "Each character loses half of their gold (rounded up). Each character without 'Indebted' gains 'Indebted'."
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
      "prompt": "Attempt to avoid paying.",
      "outcomes": [
        {
          "condition": "No character has 'Indebted'",
          "narrative": [
            "\"Oh, our mistake. Enjoy your evening.\""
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
          "condition": "Each character has 'Nimble'",
          "narrative": [
            "You break out in a dead sprint, and the enforcers can't keep pace. You hear them shout after you: \"We'll catch up eventually!\""
          ],
          "effects": [
            "Add this card to the city deck as the fifth card from the top."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "It's a good fight, and by the time they finally tap, out everyone involved is bleeding, panting and sore. \"There'll always be more. You'll pay, you'll see.\""
          ],
          "effects": [
            "Start next scenario with Wound",
            "Add City Event C-45 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-45"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Pay interest on your debt.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Thank you for remaining in Bonecruncher's good graces, much obliged.\" The duo shake you down for what you're carrying, helping themselves to your savings. \"And it's always nice to keep track of who's good for a debt.\""
          ],
          "effects": [
            "Each character loses half of their gold (rounded up). Each character without 'Indebted' gains 'Indebted'."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "45": {
    "number": 45,
    "code": "CE-45",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You come back to your room to find your door knocked off its hinges, and all your personal belongings scattered around the floor.",
      "\"Cozy, I like it.\" Perched on top of your bedsheets is a massive mountain of a Savvas, rocky torso and arms flexing as it stands to greet you. A swirl of red flame idly flickers in its chest, demonstrating this Savvas has complete mastery of fire. With a body that titanic, you don't know what need of magic it would have.",
      "\"Bonecruncher told me you didn't cooperate with repayment.\" The Savvas surveys your room with mild curiosity. \"When people pay, the system works. If people don't pay, the system breaks down. This is just a reminder to cooperate.\" It snaps its fingers, and your bed ignites with a gout of flame. You rush to put it out before it spreads and when you turn back, the Savvas has already gone. Attempts to find the Savvas prove fruitless."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Report this to the authorities.",
        "outcomes": [
          {
            "condition": "Reputation with The Military is greater than 15",
            "narrative": [
              "You flag down a passing guard, who promises to look into the matter. A few days later, at the barracks, you're told the investigation has determined it was a passing Vermling thief-they've already caught him, he confessed, and he's been sentenced to six months in the Ghost Fortress. You try to explain it wasn't a Vermling, but a Savvas, and the guard looks away, suddenly nervous. \"It's above my pay grade. We did recover some of the funds, hopefully that helps put this matter behind us.\""
            ],
            "effects": [
              "Gain 10 collective gold",
              "Add this card to the city deck as the fifth card from the top."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You flag down a passing guard, who promises to look into the matter. Checking in at the Barracks a few days later, you find the report was conveniently misplaced. \"You said it was related to a missed payment to Bonecruncher? Sometimes these things happen... you should pay off that debt, if you know what's good for you.\""
            ],
            "effects": [
              "Add this card to the city deck as the fifth card from the top."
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
        "prompt": "Reinforce your door.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "After a few hours effort, some very long nails, and heavy planks of oak, you've rebuilt your door stronger than it was before-let's see anyone try to break through that!"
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
      }
    ],
    "optionA": {
      "prompt": "Report this to the authorities.",
      "outcomes": [
        {
          "condition": "Reputation with The Military is greater than 15",
          "narrative": [
            "You flag down a passing guard, who promises to look into the matter. A few days later, at the barracks, you're told the investigation has determined it was a passing Vermling thief-they've already caught him, he confessed, and he's been sentenced to six months in the Ghost Fortress. You try to explain it wasn't a Vermling, but a Savvas, and the guard looks away, suddenly nervous. \"It's above my pay grade. We did recover some of the funds, hopefully that helps put this matter behind us.\""
          ],
          "effects": [
            "Gain 10 collective gold",
            "Add this card to the city deck as the fifth card from the top."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You flag down a passing guard, who promises to look into the matter. Checking in at the Barracks a few days later, you find the report was conveniently misplaced. \"You said it was related to a missed payment to Bonecruncher? Sometimes these things happen... you should pay off that debt, if you know what's good for you.\""
          ],
          "effects": [
            "Add this card to the city deck as the fifth card from the top."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Reinforce your door.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "After a few hours effort, some very long nails, and heavy planks of oak, you've rebuilt your door stronger than it was before-let's see anyone try to break through that!"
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
    }
  },
  "46": {
    "number": 46,
    "code": "CE-46",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "A light knock at your door reveals Apollon, Councilman Greymare's attendant. His arm is bound in a sling, resting uselessly against his side.",
      "\"Mercenaries. Might I come in? The night air is cold, and it carries words to curious ears.\" You oblige his request. When you last saw Apollon, you had identified him as the Green Carapace, a masked vigilante, and were kind enough to keep his secret.",
      "\"Our mutual friend has discovered some unsettling activity near the docks. It's important that someone address it immediately to prevent any further loss of life. Unfortunately, I'm in no condition to attend to it myself right now.\" He uses his good arm to gesture to the sling, the bones still recovering from his fight with Buzar. \"Given the limited pool of people aware of... ahem, I was hoping that you could make an appearance where our friend cannot.\" He jingles a stout bag of coins. \"Surely you have time to spread the verdant light of the scarab.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Ask that he throws in a training session with his \"friend.\"",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Apollon's arm may be broken, but he's a trained fighter and can still pose as a challenging sparring partner. He shows you some moves he's perfected in the field and you spend a few hours swapping combat stories.",
              "Before he departs for the night, he explains the mission: \"It's been too long since the Green Carapace has been sighted, and rumors of its demise are spreading. The Sin-Ra are producing some sort of poison serum in a warehouse by the docks-I need you to make a mess of their operation and pose as the vigilante while you do it. Keep fear going in the hearts of evil... it would be unfortunate for my progress to backslide.\""
            ],
            "effects": [
              "Gain 20 collective gold",
              "Each character gains a perk mark.",
              "Gain 'Carapace Combatant' trait",
              "Unlock Scenario 91"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              91
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Negotiate an additional fee for maintaining his secret.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Then I'll pay for two jobs: rescuing the distressed, and sealing your lips.\" He hands over a mountain of coins.",
              "Before he departs for the night, he explains the mission: \"It's been too long since the Green Carapace has been sighted, and rumors of its demise are spreading. The Sin-Ra are producing some sort of poison serum in a warehouse by the docks-I need you to make a mess of their operation and pose as the vigilante while you do it. Keep fear going in the hearts of evil... it would be unfortunate for my progress to backslide.\""
            ],
            "effects": [
              "Gain 50 collective gold",
              "Unlock Scenario 91"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              91
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Ask that he throws in a training session with his \"friend.\"",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Apollon's arm may be broken, but he's a trained fighter and can still pose as a challenging sparring partner. He shows you some moves he's perfected in the field and you spend a few hours swapping combat stories.",
            "Before he departs for the night, he explains the mission: \"It's been too long since the Green Carapace has been sighted, and rumors of its demise are spreading. The Sin-Ra are producing some sort of poison serum in a warehouse by the docks-I need you to make a mess of their operation and pose as the vigilante while you do it. Keep fear going in the hearts of evil... it would be unfortunate for my progress to backslide.\""
          ],
          "effects": [
            "Gain 20 collective gold",
            "Each character gains a perk mark.",
            "Gain 'Carapace Combatant' trait",
            "Unlock Scenario 91"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            91
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Negotiate an additional fee for maintaining his secret.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Then I'll pay for two jobs: rescuing the distressed, and sealing your lips.\" He hands over a mountain of coins.",
            "Before he departs for the night, he explains the mission: \"It's been too long since the Green Carapace has been sighted, and rumors of its demise are spreading. The Sin-Ra are producing some sort of poison serum in a warehouse by the docks-I need you to make a mess of their operation and pose as the vigilante while you do it. Keep fear going in the hearts of evil... it would be unfortunate for my progress to backslide.\""
          ],
          "effects": [
            "Gain 50 collective gold",
            "Unlock Scenario 91"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            91
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "47": {
    "number": 47,
    "code": "CE-47",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "First Shield Harmon wraps up the briefing outside a suspected gang hideout in the Sinking Market: \"Our intel says there's crates inside: one is full of stolen gold, the others rigged to explode. Secure the room and we'll determine which is which.\" On their signal, you push inside.",
      "You notice the door is booby-trapped a second too late, detonating a charge that ignites the room. The other guards fall back, but through the fire you spot them: four crates, each identical. One holds gold. The others, more explosives.",
      "With no time for analysis, you select one of the crates at random and push through the growing flames towards it. Before you can reach it, though, a ceiling beam tumbles down, crushing two of the other crates. The damage triggers explosives inside them, further destabilizing the building. There are just two crates left, and fire is licking at your heels. You'll only have time to open one."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Open the first crate you selected.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "A member of the medical team patches you up outside, tending to your wounds. First Shield Harmon slaps you on the back, prompting a coughing fit. \"Unfortunate you picked an explosive crate instead of the stolen gold. Odds were just against us. We'll get those thieving bastards someday, though, you'll see.\""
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
        "prompt": "Switch to the other crate.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "A guard finishes brushing the soot off your back, engrossed in your story. \"Really impressive, you only had a twenty five percent chance of finding it under those conditions.\"",
              "Another guard chimes in: \"It would've been fifty percent, wouldn't it?\"",
              "The first guard shakes his head. \"No, hang on-would it have been seventy five percent?\"",
              "You leave them to argue and hand the recovered gold over to First Shield Harmon, who is uncharacteristically smiling.",
              "\"Let's make a deal: I'll give you a cut of your findings for your help, and you get some well-earned rest.\""
            ],
            "effects": [
              "Gain 1 Reputation with The Military",
              "Gain 20 collective gold"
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
      "prompt": "Open the first crate you selected.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "A member of the medical team patches you up outside, tending to your wounds. First Shield Harmon slaps you on the back, prompting a coughing fit. \"Unfortunate you picked an explosive crate instead of the stolen gold. Odds were just against us. We'll get those thieving bastards someday, though, you'll see.\""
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
      "prompt": "Switch to the other crate.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "A guard finishes brushing the soot off your back, engrossed in your story. \"Really impressive, you only had a twenty five percent chance of finding it under those conditions.\"",
            "Another guard chimes in: \"It would've been fifty percent, wouldn't it?\"",
            "The first guard shakes his head. \"No, hang on-would it have been seventy five percent?\"",
            "You leave them to argue and hand the recovered gold over to First Shield Harmon, who is uncharacteristically smiling.",
            "\"Let's make a deal: I'll give you a cut of your findings for your help, and you get some well-earned rest.\""
          ],
          "effects": [
            "Gain 1 Reputation with The Military",
            "Gain 20 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "48": {
    "number": 48,
    "code": "CE-48",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Thank you, thank you for coming so quickly.\" The nobleman looks around to confirm the street is empty before inviting you inside. There, in the middle of the room, is the corpse of a thief, a pool of blood staining the rug below.",
      "\"He broke in, I was terrified. I got the drop on him, but it could have readily gone the other way.\" The nobleman looks pretty shaken by the encounter, getting a far-off look. He quickly snaps himself out of it, continuing, \"In any case, it would be politically inconvenient for this to get out. I'm sure this is something you encounter frequently, given your sort of work. Can you help me?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Call in your contacts to remove the body.",
        "outcomes": [
          {
            "condition": "Party has trait: Vermling",
            "narrative": [
              "You arrange to have some Vermlings stop by and they quickly drag the body out the back door and down into the sewers-you suspect it won't resurface."
            ],
            "effects": [
              "Gain 15 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Reputation with The Military is greater than 12",
            "narrative": [
              "You flag down a passing guard patrol and they complacently nod along. The whole matter is very discrete and done before daybreak."
            ],
            "effects": [
              "Gain 15 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Reputation with The Sect is greater than 12",
            "narrative": [
              "You produce a small urn of powder, tracing it around the body. With the strike of a match, a full-sized flame demon appears and incinerates the corpse."
            ],
            "effects": [
              "Gain 15 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "It just takes a bit of gold to keep people's mouths shut and get the corpse out."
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
        "prompt": "Take care of its removal yourself.",
        "outcomes": [
          {
            "condition": "Party has trait: Strong or Resourceful",
            "narrative": [
              "You roll the corpse up in the rug to move it. Gloomhaven has enough unmonitored alleyways that it'll be a long time before it's discovered."
            ],
            "effects": [
              "Read § 101.5."
            ],
            "sectionLinks": [
              "101.5"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "The nobleman looks concerned as you have trouble hefting the corpse out the door."
            ],
            "effects": [
              "Read § 93.1."
            ],
            "sectionLinks": [
              "93.1"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Call in your contacts to remove the body.",
      "outcomes": [
        {
          "condition": "Party has trait: Vermling",
          "narrative": [
            "You arrange to have some Vermlings stop by and they quickly drag the body out the back door and down into the sewers-you suspect it won't resurface."
          ],
          "effects": [
            "Gain 15 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Reputation with The Military is greater than 12",
          "narrative": [
            "You flag down a passing guard patrol and they complacently nod along. The whole matter is very discrete and done before daybreak."
          ],
          "effects": [
            "Gain 15 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Reputation with The Sect is greater than 12",
          "narrative": [
            "You produce a small urn of powder, tracing it around the body. With the strike of a match, a full-sized flame demon appears and incinerates the corpse."
          ],
          "effects": [
            "Gain 15 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "It just takes a bit of gold to keep people's mouths shut and get the corpse out."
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
      "prompt": "Take care of its removal yourself.",
      "outcomes": [
        {
          "condition": "Party has trait: Strong or Resourceful",
          "narrative": [
            "You roll the corpse up in the rug to move it. Gloomhaven has enough unmonitored alleyways that it'll be a long time before it's discovered."
          ],
          "effects": [
            "Read § 101.5."
          ],
          "sectionLinks": [
            "101.5"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "The nobleman looks concerned as you have trouble hefting the corpse out the door."
          ],
          "effects": [
            "Read § 93.1."
          ],
          "sectionLinks": [
            "93.1"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "49": {
    "number": 49,
    "code": "CE-49",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The Merchant's Guild tax collectors are winding through the stalls of the Sinking Market. The central collector is a young man with a brass pin on his lapel. He's flanked by two other disheveled associates, each wearing ill-fitting suits. \"Taxes,\" he states matter-of-factly, a brand-new leather ledger in hand.",
      "The frustrated grocer starts yelling: \"I just paid you idiots! You don't help merchants-you're just bill collectors now!\"",
      "The tax collector speaks some pre-rehearsed words: \"Taxes today pay for improvements tomorrow. Pay, or hawk your wares outside the protection of the Sinking Market. There's plenty of real estate outside the city walls.\"",
      "\"Protection? It's the Sinking Market! It's sinking into the bay! I've moved my stand twice this year!\" The grocer grabs a meat mallet and brandishes it at them. Taken aback, the tax collectors approach with a proposition: \"Mercenaries, right? Help us collect what's due the merchant guild, and we'll compensate you for your time.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Help the tax collectors recover the taxes they're owed.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You step forward with the stern look your enemies learned too well, and after a moment of consternation the grocer turns over a handful of coins to the tax collectors.",
              "The collectors give you a delighted nod, handing over a few coins for your assistance. \"I'll remind them just how helpful you were as soon as I return to the office!\" The collectors quickly make their way off to other business."
            ],
            "effects": [
              "Each character gains 5 gold"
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
        "prompt": "Help the grocer drive off the tax collectors.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You look up and down the \"tax collector\" before you and notice the minor inconsistencies-a brass pin rather than bronze, and an ill-fitting suit on what should be a sharply-dressed collector. It's an excellent dupe, but these are some clever con men trying to pick up coin for themselves. When confronted, they quickly drop the act. \"We, the uh-the Merchant's Guild, that is, because I speak for the Merchant's Guild, the uh-taxes are free today, thank you!\" The kids bolt.",
              "The grocer's eyes widen, and he passes off some delicious fruit as thanks."
            ],
            "effects": [
              "Gain 1 Reputation with The Merchant's Guild"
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
      "prompt": "Help the tax collectors recover the taxes they're owed.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You step forward with the stern look your enemies learned too well, and after a moment of consternation the grocer turns over a handful of coins to the tax collectors.",
            "The collectors give you a delighted nod, handing over a few coins for your assistance. \"I'll remind them just how helpful you were as soon as I return to the office!\" The collectors quickly make their way off to other business."
          ],
          "effects": [
            "Each character gains 5 gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Help the grocer drive off the tax collectors.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You look up and down the \"tax collector\" before you and notice the minor inconsistencies-a brass pin rather than bronze, and an ill-fitting suit on what should be a sharply-dressed collector. It's an excellent dupe, but these are some clever con men trying to pick up coin for themselves. When confronted, they quickly drop the act. \"We, the uh-the Merchant's Guild, that is, because I speak for the Merchant's Guild, the uh-taxes are free today, thank you!\" The kids bolt.",
            "The grocer's eyes widen, and he passes off some delicious fruit as thanks."
          ],
          "effects": [
            "Gain 1 Reputation with The Merchant's Guild"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "50": {
    "number": 50,
    "code": "CE-50",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The shopkeep addresses you with urgency the second you walk into a high-class establishment in the Coin District. \"Sorry, excuse me. There is some business I must attend to across town-would you be willing to man my shop for a few hours? I'll reward you handsomely.\" Without other plans, you shrug and agree.",
      "Hours later, you have a newfound appreciation for just how often someone walks through, touches everything, and buys nothing. Finally, the door opens to reveal four mercenaries you recognize as the Four Crosses, a rival group that operates out of the Brown Door, a seedy pub in the Old Docks. The leader is a red-haired brawler with a mohawk who has always rubbed you the wrong way.",
      "\"Whoa-aren't you those mercenaries from the Sleepy Lion? You so poor you have to run a shop between gigs?\" His friends chortle, but before you can respond he spots an ornate battle axe on display. \"That. I want that. How much?\"",
      "You happen to know it's 20 gold."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Tell him it's 20 gold.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You let him know the price and he drops the coins on the counter, grabbing the axe before you've even had a chance to count it. \"I guess you were too busy sweeping the shop to bother buying this beauty. Well, good luck finding work-I'm sure things'll turn around for mercenaries as good as you are!\" He holds back a laugh as the group departs. A few hours later, the shopkeep returns, relieved you're still there. He offers you a discount on anything in the store."
            ],
            "effects": [
              "Gain 1 Reputation with The Merchant's Guild",
              "Each character may immediately purchase one item from the available item supply for half price."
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
        "prompt": "Tell him it's 40 gold.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You tell him it's double the actual price. \"That's... basically everything I have.\" He looks a bit sheepish. \"Whatever, I still want it.\" He drops the 40 gold on the counter and turns to leave. \"Good luck staying open with prices like these. You're lucky I'm super rich and can afford it!\" He intentionally bumps a display of pole arms to the ground on his way out, eliciting laughs from his friends. A few hours later, the shopkeep returns and offers you a discount on his wares. You don't mention your \"enhanced\" pricing."
            ],
            "effects": [
              "Gain 20 collective gold",
              "Gain 1 Reputation with The Merchant's Guild",
              "Each character may immediately purchase one item from the available item supply for half price."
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
      "prompt": "Tell him it's 20 gold.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You let him know the price and he drops the coins on the counter, grabbing the axe before you've even had a chance to count it. \"I guess you were too busy sweeping the shop to bother buying this beauty. Well, good luck finding work-I'm sure things'll turn around for mercenaries as good as you are!\" He holds back a laugh as the group departs. A few hours later, the shopkeep returns, relieved you're still there. He offers you a discount on anything in the store."
          ],
          "effects": [
            "Gain 1 Reputation with The Merchant's Guild",
            "Each character may immediately purchase one item from the available item supply for half price."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Tell him it's 40 gold.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You tell him it's double the actual price. \"That's... basically everything I have.\" He looks a bit sheepish. \"Whatever, I still want it.\" He drops the 40 gold on the counter and turns to leave. \"Good luck staying open with prices like these. You're lucky I'm super rich and can afford it!\" He intentionally bumps a display of pole arms to the ground on his way out, eliciting laughs from his friends. A few hours later, the shopkeep returns and offers you a discount on his wares. You don't mention your \"enhanced\" pricing."
          ],
          "effects": [
            "Gain 20 collective gold",
            "Gain 1 Reputation with The Merchant's Guild",
            "Each character may immediately purchase one item from the available item supply for half price."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "51": {
    "number": 51,
    "code": "CE-51",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Help!\" A young soldier stumbles out of a darkened alley, whimpering as a pair of Orchids seize him and drag him back into the shadows. You dash into the alley, where the Orchids have the soldier pinned against the stone wall. All three of them wear pendants in the shape of a trident rising through a spiral-the symbol of the Sect.",
      "\"Please,\" the guard cries, \"They're gonna kill me!\"",
      "One of the Orchids growls. \"He joined the Sect. We told him our plans, showed him our hideouts, taught him our secret codes...\"",
      "\"And then he tried to run,\" the other Orchid finishes, punching the soldier in the gut. \"We can't let him go and spill everything to the military.\"",
      "\"The Sect is crazy! They're a cult!\" the soldier pleads, \"I didn't know what I was getting into. Please, I swear by the Oak I'll never tell-OOF!\" He coughs as the Orchid lands another blow."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Explain to the deserter that it's too late to back out now.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Okay, yeah, okay,\" the guard nods, finally accepting the inevitable. You tell him it's not so bad being a part of something bigger than himself, and the Orchid bruisers slowly release him from the wall. As soon as his feet touch the ground, though, the soldier tries to make a run for it-but skewers himself on an Orchid's outstretched dagger.",
              "\"What a waste,\" the Sect enforcer says to you as the young soldier slumps to the ground. \"Thanks for trying, anyway.\""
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
      },
      {
        "label": "B",
        "prompt": "Explain to the Sect enforcers that it's not too late to keep their teeth-if they let the kid go.",
        "outcomes": [
          {
            "condition": "Reputation with The Sect is greater than 5",
            "narrative": [
              "You tell the Sect enforcers that their faith must be weak if they believe the city's coming salvation could be brought down by one kid. They grumble and back down, letting the guard escape with his life."
            ],
            "effects": [
              "Gain 1 checkmark(s)"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "The Sect enforcers drop the soldier and turn their attention to you. The fight is short; your opponents are strong, but they're common back-alley brawlers-you kill monsters for a living."
            ],
            "effects": [
              "Each character gains 5 experience",
              "Lose 1 Reputation with The Sect"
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
      "prompt": "Explain to the deserter that it's too late to back out now.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Okay, yeah, okay,\" the guard nods, finally accepting the inevitable. You tell him it's not so bad being a part of something bigger than himself, and the Orchid bruisers slowly release him from the wall. As soon as his feet touch the ground, though, the soldier tries to make a run for it-but skewers himself on an Orchid's outstretched dagger.",
            "\"What a waste,\" the Sect enforcer says to you as the young soldier slumps to the ground. \"Thanks for trying, anyway.\""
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
    },
    "optionB": {
      "prompt": "Explain to the Sect enforcers that it's not too late to keep their teeth-if they let the kid go.",
      "outcomes": [
        {
          "condition": "Reputation with The Sect is greater than 5",
          "narrative": [
            "You tell the Sect enforcers that their faith must be weak if they believe the city's coming salvation could be brought down by one kid. They grumble and back down, letting the guard escape with his life."
          ],
          "effects": [
            "Gain 1 checkmark(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "The Sect enforcers drop the soldier and turn their attention to you. The fight is short; your opponents are strong, but they're common back-alley brawlers-you kill monsters for a living."
          ],
          "effects": [
            "Each character gains 5 experience",
            "Lose 1 Reputation with The Sect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "52": {
    "number": 52,
    "code": "CE-52",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"The Sinking Market is sinking.\" A white-and-brown Vermling stands in your path as you travel north to the Boiler's District. She speaks with authority, wearing a rough robe and a long, drooping necklace made of copper wire and thick-braided horsetail. You tell her that the Sinking Market is supposed to be sinking-that's why it's in the name-and there's nothing you could do about it anyway.",
      "But the Vermling shakes her head. She explains that large, deep pits have begun to suddenly open along the market, swallowing shoppers and even entire merchants' stalls. \"We hear a grinding and a rumble from below, and then the earth swallows us,\" the Vermling says. \"We from the gutters can't pay, but you must help.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to help and descend into one of the sinkholes to investigate.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You climb to the bottom of a sinkhole, where you discover a wide, freshly-dug tunnel. You follow it to the end, where you find a group of earth demons digging toward the West Barracks. They turn and charge, and you're forced to kill them before they grind you into the tunnel floor."
            ],
            "effects": [
              "Start next scenario with 2 damage",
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
        "label": "B",
        "prompt": "Get the city guards to do it instead.",
        "outcomes": [
          {
            "condition": "Party has trait: Strong",
            "narrative": [
              "\"Can't pay\" is your least favorite trait in a potential client. The guards are paid to protect the city-let them handle it. You approach the officer in charge of the military presence in the Sinking Market.",
              "The officer groans dramatically. \"I can't,\" he whines, \"but you look like a hearty bunch. Can I just pay you to handle this?\""
            ],
            "effects": [
              "Each character gains 3 gold",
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
              "\"Can't pay\" is your least favorite trait in a potential client. The guards are paid to protect the city-let them handle it. You approach the officer in charge of the military presence in the Sinking Market.",
              "The officer puts up a fuss, but eventually admits that yes, it is his job to investigate. He dispatches a small crew of soldiers, who return with reports that the sinkholes were caused by earth demons digging a tunnel toward the West Barracks. You don't get paid, but at least you didn't have to get your hands dirty."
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
      "prompt": "Agree to help and descend into one of the sinkholes to investigate.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You climb to the bottom of a sinkhole, where you discover a wide, freshly-dug tunnel. You follow it to the end, where you find a group of earth demons digging toward the West Barracks. They turn and charge, and you're forced to kill them before they grind you into the tunnel floor."
          ],
          "effects": [
            "Start next scenario with 2 damage",
            "Lose 1 Reputation with The Sect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Get the city guards to do it instead.",
      "outcomes": [
        {
          "condition": "Party has trait: Strong",
          "narrative": [
            "\"Can't pay\" is your least favorite trait in a potential client. The guards are paid to protect the city-let them handle it. You approach the officer in charge of the military presence in the Sinking Market.",
            "The officer groans dramatically. \"I can't,\" he whines, \"but you look like a hearty bunch. Can I just pay you to handle this?\""
          ],
          "effects": [
            "Each character gains 3 gold",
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
            "\"Can't pay\" is your least favorite trait in a potential client. The guards are paid to protect the city-let them handle it. You approach the officer in charge of the military presence in the Sinking Market.",
            "The officer puts up a fuss, but eventually admits that yes, it is his job to investigate. He dispatches a small crew of soldiers, who return with reports that the sinkholes were caused by earth demons digging a tunnel toward the West Barracks. You don't get paid, but at least you didn't have to get your hands dirty."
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
  "53": {
    "number": 53,
    "code": "CE-53",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The alarm bells blare across the watchtowers, and the citizenry look around in confusion. Before you can assess, a panting town guard recruit on crutches comes rushing up to you. \"True Shields! True Shields!\" He gulps air between sentences.",
      "\"It is you, thank the Oak! First Shield Harmon and Spymaster Argeise and... well, basically everyone are out on annual training. And-and we're under attack from Inox warbands! It's such terrible timing!\"",
      "You suspect this is no mere coincidence... the Inox you've met in the wilds are cunning enough to know exactly when Gloomhaven will be at its most vulnerable.",
      "\"I saw what your group did at the Battle for Gloomhaven. Can you assume command of the troops? Without your help, I fear we'll be overrun!\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Yes, we'll lead the remaining army.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You rush to the city walls and see an Inox warband mounted atop sturdy garralevs ready to breach the Northern Gate. Only twenty guards were left behind while the others train. They range from expert marksmen to those too infirm to join the field exercises.",
              "\"True Shields!\" an exhausted runner sputters out. \"We spotted a smaller force massing outside the Western Gate-it may be a surprise attack!\" You'll need to divide the forces to defend the city."
            ],
            "effects": [
              "Read § 5.1."
            ],
            "sectionLinks": [
              "5.1"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Surely the army can do the one thing it's supposed to do on its own. Refuse to help.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You've done more than your share of defending Gloomhaven already. You head to the Sleeping Lion, content to let the professionals handle it. It takes a week to clean up after the attack breaches the walls, but at least you're not nursing wounds."
            ],
            "effects": [
              "Until the next scenario is completed, no character may buy or sell any item, enhance a card, or retire."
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
      "prompt": "Yes, we'll lead the remaining army.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You rush to the city walls and see an Inox warband mounted atop sturdy garralevs ready to breach the Northern Gate. Only twenty guards were left behind while the others train. They range from expert marksmen to those too infirm to join the field exercises.",
            "\"True Shields!\" an exhausted runner sputters out. \"We spotted a smaller force massing outside the Western Gate-it may be a surprise attack!\" You'll need to divide the forces to defend the city."
          ],
          "effects": [
            "Read § 5.1."
          ],
          "sectionLinks": [
            "5.1"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Surely the army can do the one thing it's supposed to do on its own. Refuse to help.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You've done more than your share of defending Gloomhaven already. You head to the Sleeping Lion, content to let the professionals handle it. It takes a week to clean up after the attack breaches the walls, but at least you're not nursing wounds."
          ],
          "effects": [
            "Until the next scenario is completed, no character may buy or sell any item, enhance a card, or retire."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "54": {
    "number": 54,
    "code": "CE-54",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You're walking in the Sinking Market looking for possible work when you're approached by a dirty-looking boy. He's given you leads in the past on a number of mercenary jobs.",
      "\"I need some help, and I really don't know who else to turn to,\" he begins. \"All of us here in the Sinking Market are in a bad way. Our houses are collapsing, our water is foul, and we don't even have enough money for food.",
      "\"We're dying here, and the city is doing nothing to help us. You have friends in high places in the Merchant's Guild, right? They own this whole area. Please, there has to be someone you can talk to.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Talk to the highest ranking people you know on the Merchant's Guild about revitalizing the area.",
        "outcomes": [
          {
            "condition": "Reputation with The Merchant's Guild is greater than 13",
            "narrative": [
              "You head to the Coin District and meet with a member of the Merchant's Guild you've had dealings with before. He looks at you skeptically, but says he will see what he can do about making the area more livable."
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
              "Every merchant you try to talk to about the issue laughs you out of the room. Why help others when there is no profit in it for them?"
            ],
            "effects": [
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
        "prompt": "Offer to put the boy up in better accommodations on your own dime.",
        "outcomes": [
          {
            "condition": "Lose 25 collective gold",
            "narrative": [
              "You can't do much politically for the boy, but you have the funds to bankroll him yourself. You put him and his mother up in better housing in the Boiler's District. It's not as safe as you'd like, but at least he won't have to deal with flooding anymore. Maybe these little acts can make a difference."
            ],
            "effects": [
              "Gain 1 Prosperity",
              "Start next scenario with Safeguard"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You can't bankroll his life, but you do what you can to help him out of the rut he's in. While he hoped for more, he thanks you for the help you provide."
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
      "prompt": "Talk to the highest ranking people you know on the Merchant's Guild about revitalizing the area.",
      "outcomes": [
        {
          "condition": "Reputation with The Merchant's Guild is greater than 13",
          "narrative": [
            "You head to the Coin District and meet with a member of the Merchant's Guild you've had dealings with before. He looks at you skeptically, but says he will see what he can do about making the area more livable."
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
            "Every merchant you try to talk to about the issue laughs you out of the room. Why help others when there is no profit in it for them?"
          ],
          "effects": [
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
      "prompt": "Offer to put the boy up in better accommodations on your own dime.",
      "outcomes": [
        {
          "condition": "Lose 25 collective gold",
          "narrative": [
            "You can't do much politically for the boy, but you have the funds to bankroll him yourself. You put him and his mother up in better housing in the Boiler's District. It's not as safe as you'd like, but at least he won't have to deal with flooding anymore. Maybe these little acts can make a difference."
          ],
          "effects": [
            "Gain 1 Prosperity",
            "Start next scenario with Safeguard"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You can't bankroll his life, but you do what you can to help him out of the rut he's in. While he hoped for more, he thanks you for the help you provide."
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
  "55": {
    "number": 55,
    "code": "CE-55",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You're passing through the Sinking Market when you see a stallworker point you out at a distance to some inquiring guards. The group rushes over to confront you.",
      "\"You there! Halt! Lay down your weapons.\" The guards look visibly jittery, and one thumbs the pommel of his sword, looking for an excuse to draw it. \"By order of the town guard, you're under arrest for conspiracy against Gloomhaven, sedition, and accusations of treason.\"",
      "Great. Trumped up charges thanks to not playing by the town guard's rules."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "A guard's only as loyal as his last paycheck. Pay off the guards.",
        "outcomes": [
          {
            "condition": "Lose 20 Collective Gold (Or 10 gold if 'Persuasive' or Military reputation > 9)",
            "narrative": [
              "You offer to pay your fines right now, without involving that messy judicial system. The guards agree and quickly pocket the money."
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
            "narrative": [],
            "effects": [
              "Resolve Outcome C"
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
        "prompt": "Follow the guard's instructions.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You turn yourself in to the mercy of the guards. It takes several days locked up in the Ghost Fortress before your case is heard, and even then, it takes everything you have to convince the council members reviewing your file that there isn't sufficient evidence to convict you. By the time you're released a week later, the guards are having a good chuckle. Seems they've \"misplaced\" some of your coinage."
            ],
            "effects": [
              "Each character loses half their gold."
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
        "prompt": "Run for it.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You shove the foremost guard to the ground and take off sprinting. You're able to lose them in the crowded streets, for now."
            ],
            "effects": [
              "Lose 1 Reputation with The Military",
              "Place this card back on top of the city deck.",
              "None: []"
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
      "prompt": "A guard's only as loyal as his last paycheck. Pay off the guards.",
      "outcomes": [
        {
          "condition": "Lose 20 Collective Gold (Or 10 gold if 'Persuasive' or Military reputation > 9)",
          "narrative": [
            "You offer to pay your fines right now, without involving that messy judicial system. The guards agree and quickly pocket the money."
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
          "narrative": [],
          "effects": [
            "Resolve Outcome C"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Follow the guard's instructions.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You turn yourself in to the mercy of the guards. It takes several days locked up in the Ghost Fortress before your case is heard, and even then, it takes everything you have to convince the council members reviewing your file that there isn't sufficient evidence to convict you. By the time you're released a week later, the guards are having a good chuckle. Seems they've \"misplaced\" some of your coinage."
          ],
          "effects": [
            "Each character loses half their gold."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Run for it.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You shove the foremost guard to the ground and take off sprinting. You're able to lose them in the crowded streets, for now."
          ],
          "effects": [
            "Lose 1 Reputation with The Military",
            "Place this card back on top of the city deck.",
            "None: []"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "56": {
    "number": 56,
    "code": "CE-56",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You're walking down an alley following a successful evening at the Sleeping Lion when you spot him: a figure shrouded in darkness blocking your path. The Quatryl calls out an ominous greeting in a haunting tone:",
      "\"There is no justice in this world but that borne from power. The Merchant's Guild sought your aid, and you spurned it. You have displeased power, and it is lashing out, with me as its imperfect instrument.\"",
      "He clicks a device strapped to his wrist and the alleyway crackles with blue energy. In long, impossible steps, the figure launches forward, vanishing mid-stride only to appear again and again, hundreds of times, as a kaleidoscope of himself. The sequence is impossible to track, each step an eruption of blue lightning. In a final flash he is upon you, twin daggers drawn and angled at your throat."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Fight the Merchant's Guild bounty hunter.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Do not lament your position, for you are playing your role, just as the Guild does. Power is a fearful place, as it must protect itself, lest it lose all it has. Your existence challenges power, and balance must be restored.\"",
              "The fight lasts just a few seconds, but it feels like fending off an army's worth of attacks, dagger strikes slashing you repeatedly. With a crackle of final energy, the alleyway goes quiet. You hear a voice reverberate from the rooftops: \"The Guild fears that which it cannot control. Until you meet my blades again...\""
            ],
            "effects": [
              "Lose 1 Reputation with The Merchant's Guild",
              "Start next scenario with Wound",
              "Start next scenario with 3 damage",
              "Start next scenario with 1 discarded card(s)"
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
        "prompt": "Attempt to reason with the Merchant's Guild bounty hunter.",
        "outcomes": [
          {
            "condition": "Reputation with The Merchant's Guild is greater than 2",
            "narrative": [
              "You shout something about his contract being outdated, and he gives pause, looking down at the device on his wrist. \"My apologies. Time is difficult for me to track, and I fear you are correct: my endeavor is past necessity. It serves no purpose to murder you today. An example need not be made.\""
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
              "You offer to pay off your own bounty to avoid the fight. \"Power can be fear, flesh, or funds. Can you afford the price to restore balance?\""
            ],
            "effects": [
              "You may pay 5 collective gold per reputation with the Merchants Guild below 3 you have.",
              "Resolve Outcome A"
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
      "prompt": "Fight the Merchant's Guild bounty hunter.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Do not lament your position, for you are playing your role, just as the Guild does. Power is a fearful place, as it must protect itself, lest it lose all it has. Your existence challenges power, and balance must be restored.\"",
            "The fight lasts just a few seconds, but it feels like fending off an army's worth of attacks, dagger strikes slashing you repeatedly. With a crackle of final energy, the alleyway goes quiet. You hear a voice reverberate from the rooftops: \"The Guild fears that which it cannot control. Until you meet my blades again...\""
          ],
          "effects": [
            "Lose 1 Reputation with The Merchant's Guild",
            "Start next scenario with Wound",
            "Start next scenario with 3 damage",
            "Start next scenario with 1 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Attempt to reason with the Merchant's Guild bounty hunter.",
      "outcomes": [
        {
          "condition": "Reputation with The Merchant's Guild is greater than 2",
          "narrative": [
            "You shout something about his contract being outdated, and he gives pause, looking down at the device on his wrist. \"My apologies. Time is difficult for me to track, and I fear you are correct: my endeavor is past necessity. It serves no purpose to murder you today. An example need not be made.\""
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
            "You offer to pay off your own bounty to avoid the fight. \"Power can be fear, flesh, or funds. Can you afford the price to restore balance?\""
          ],
          "effects": [
            "You may pay 5 collective gold per reputation with the Merchants Guild below 3 you have.",
            "Resolve Outcome A"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "57": {
    "number": 57,
    "code": "CE-57",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Ever since the new leadership was installed, there have been grumblings. Sure, the streets are safer. There's a quiet peace, and no one is willing to speak up for fear of toppling the precarious instability it rests on. Crime is down, and most folks are indoors before dark. But there are grumblings.",
      "You're contributing today's wages to the Sleeping Lion when you overhear them: newcomers talking in hushed tones at the next table. It's only snippets, but you're certain you hear the words \"silent\" and \"rebellion,\" followed by some furtive glances around the room. No one else seems to have noticed."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Make it clear that speaking up against the leadership isn't welcome here.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You walk up to their table with a disarming smile, then kick the table into the stomach of the man on the far side. In no uncertain terms, you describe how this bar helped put the very leadership they're plotting against into power, and you'll stop at nothing to protect it. The dissidents cast terrified looks amongst themselves, bolting for the exit at the first sign you'll let them leave without a beating."
            ],
            "effects": [
              "Gain 1 reputation with the ruling faction."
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
        "prompt": "Present yourself as sympathetic to their plight.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You order a round of juniper ale and hand-deliver it to their table. They're instantly suspicious, but after a few hours of talking (and a few more rounds on your tab), they give each other careful looks and test the waters:",
              "\"We're assembling a team of people... people interested in taking back power for the citizens of Gloomhaven. There's a man named Loop, he's been organizing a resistance-I think he'd like to meet you. You seem like good people, the kind of people Gloomhaven was founded by. Will you join us?\"",
              "You nod, and plans begin in earnest.",
              "\"The silent will have a voice.\""
            ],
            "effects": [
              "Add City Event C-58 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-58"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Make it clear that speaking up against the leadership isn't welcome here.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You walk up to their table with a disarming smile, then kick the table into the stomach of the man on the far side. In no uncertain terms, you describe how this bar helped put the very leadership they're plotting against into power, and you'll stop at nothing to protect it. The dissidents cast terrified looks amongst themselves, bolting for the exit at the first sign you'll let them leave without a beating."
          ],
          "effects": [
            "Gain 1 reputation with the ruling faction."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Present yourself as sympathetic to their plight.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You order a round of juniper ale and hand-deliver it to their table. They're instantly suspicious, but after a few hours of talking (and a few more rounds on your tab), they give each other careful looks and test the waters:",
            "\"We're assembling a team of people... people interested in taking back power for the citizens of Gloomhaven. There's a man named Loop, he's been organizing a resistance-I think he'd like to meet you. You seem like good people, the kind of people Gloomhaven was founded by. Will you join us?\"",
            "You nod, and plans begin in earnest.",
            "\"The silent will have a voice.\""
          ],
          "effects": [
            "Add City Event C-58 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-58"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "58": {
    "number": 58,
    "code": "CE-58",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "It's taken weeks of effort and trust building, but you've finally ingrained yourself in the resistance cell plotting to strike back at the government. You settle into your seats in a basement under a bakery as the leader, a Valrath by the name of \"Loop,\" addresses the rag-tag gathering before him.",
      "\"We have lived under the yoke of oppression, docile cogs in a machine that exists to grind us to our bones and discard the dust. Our masters care not whether we live or die, merely that we comply. No more.\" The speaker looks to be barely out of his teenage years, but speaks with an impassioned fury.",
      "\"There is no value to life except that which is put towards a worthy cause. For some, our choices today will call for payment on those lives, but know that for each of us that falls, it will be a life well spent. We are the resistance. We are the silent, and the silent have a voice. We will reclaim Gloomhaven for all who come after us! Sleep well, we strike at dawn.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Rise up against the oppressive leadership of Gloomhaven.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The first strike is waved off as an inconvenience, but as the coordinated explosions begin to rock government buildings, word spreads quickly: Gloomhaven is not safe for those in power, and the citizenry have the rudder to steer the course of their lives. You can see it on faces in the town square-there is hope. There is something for the government to fear."
            ],
            "effects": [
              "Lose 2 reputation with the ruling faction. Gain 1 reputation with each other faction.",
              "Add City Event C-59 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-59"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Betray the resistance to the city's rulers.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You head out from the meeting and go immediately to your contacts in Gloomhaven's ruling class. With the information you gathered, it's a simple matter to round up the dissidents from their beds before the morning strike, allowing the citizenry to sleep soundly for another day, none the wiser of the threat to the safety of the city. The silent have been silenced."
            ],
            "effects": [
              "Gain 20 collective gold",
              "Gain 2 reputation with the ruling faction."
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
      "prompt": "Rise up against the oppressive leadership of Gloomhaven.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The first strike is waved off as an inconvenience, but as the coordinated explosions begin to rock government buildings, word spreads quickly: Gloomhaven is not safe for those in power, and the citizenry have the rudder to steer the course of their lives. You can see it on faces in the town square-there is hope. There is something for the government to fear."
          ],
          "effects": [
            "Lose 2 reputation with the ruling faction. Gain 1 reputation with each other faction.",
            "Add City Event C-59 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-59"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Betray the resistance to the city's rulers.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You head out from the meeting and go immediately to your contacts in Gloomhaven's ruling class. With the information you gathered, it's a simple matter to round up the dissidents from their beds before the morning strike, allowing the citizenry to sleep soundly for another day, none the wiser of the threat to the safety of the city. The silent have been silenced."
          ],
          "effects": [
            "Gain 20 collective gold",
            "Gain 2 reputation with the ruling faction."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "59": {
    "number": 59,
    "code": "CE-59",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You've returned to the cramped basement below a local bakery that has been taken over by the self-styled \"silent resistance,\" a group of Gloomhaven citizens that are rising up against the government. Before you sits Loop, a young Valrath with piercing gold eyes and a charisma that motivates the people to action.",
      "\"They have the money, the men, the power. But we have righteousness. We have chaos. And we have you.\" Loop gestures at a map of Gloomhaven on the wall.",
      "\"There is a weak point in the lifeblood of Gloomhaven. Here.\" His finger rests on the Silent Bridge, the one path across the Still River in Gloomhaven. \"This bridge allows passage for the caravans from the capital and from all of civilization reach the wealthy of Gloomhaven. Without it, there is no route over the Still River for several days ride-the river is our greatest silent ally. But I recognize a mercenary exists to be paid: how can I reward you for your assistance in destroying the Silent Bridge?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Ask for payment, up front, in gold.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Wisdom to ask for compensation up front-no one knows what tomorrow brings but change.\" He draws a series of marks on the map of the Silent Bridge, detailing its weak points. \"The foundation of the bridge predates Gloomhaven's recent founding. It was built with the old ways, in the old fashion of permanence. We will bring it down with the power of chaos.\" His eyes flicker deep black, and he opens his palm to reveal a swirl of azure energy.",
              "\"They won't know what hit them.\""
            ],
            "effects": [
              "Gain 30 collective gold",
              "Unlock Scenario 100"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              100
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Refuse payment for the mission.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Grace is not limited to the nobility, thank you. I assure you the resources will be put to nothing but the improvement of our home.\" He draws a series of marks on the map of the Silent Bridge, detailing its weak points. \"The foundation of the bridge predates Gloomhaven's recent founding. It was built with the old ways, in the old fashion of permanence. We will bring it down with the power of chaos.\" His eyes flicker deep black, and he opens his palm to reveal a swirl of azure energy.",
              "\"They won't know what hit them.\""
            ],
            "effects": [
              "Gain 1 Prosperity",
              "Unlock Scenario 100"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              100
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Ask for payment, up front, in gold.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Wisdom to ask for compensation up front-no one knows what tomorrow brings but change.\" He draws a series of marks on the map of the Silent Bridge, detailing its weak points. \"The foundation of the bridge predates Gloomhaven's recent founding. It was built with the old ways, in the old fashion of permanence. We will bring it down with the power of chaos.\" His eyes flicker deep black, and he opens his palm to reveal a swirl of azure energy.",
            "\"They won't know what hit them.\""
          ],
          "effects": [
            "Gain 30 collective gold",
            "Unlock Scenario 100"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            100
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Refuse payment for the mission.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Grace is not limited to the nobility, thank you. I assure you the resources will be put to nothing but the improvement of our home.\" He draws a series of marks on the map of the Silent Bridge, detailing its weak points. \"The foundation of the bridge predates Gloomhaven's recent founding. It was built with the old ways, in the old fashion of permanence. We will bring it down with the power of chaos.\" His eyes flicker deep black, and he opens his palm to reveal a swirl of azure energy.",
            "\"They won't know what hit them.\""
          ],
          "effects": [
            "Gain 1 Prosperity",
            "Unlock Scenario 100"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            100
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "60": {
    "number": 60,
    "code": "CE-60",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "There was no overt, sweeping change from blowing up the Silent Bridge-a few days of chaos before reconstruction efforts began in earnest, but the difference amongst the commoners is electric. The leadership has been put in their place, and the real power of the populace has made itself known.",
      "You step into the cramped bakery basement that houses the Silent, a rebellious group who you assisted in taking out the bridge and making the people's will known. Loop, the charismatic young Valrath that organized the effort, welcomes you with a smile and a wince. His hand remains bundled with gauze bandages, a casualty of the mission that doctors suggest will never fully heal.",
      "\"Donations continue to come, many from unlikely sources. We have more than we can spend. How would you recommend we apply our meager earnings?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Give it to us.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Loop's gold eyes flash, leaving him with a bit of a smirk. \"If I didn't know the good those hands have produced, I would take you for a scoundrel. But I know you will put coin to trouble wherever you go. Take it, and may you further give voice to those who cannot speak.\""
            ],
            "effects": [
              "Gain 20 collective gold"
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
        "prompt": "Distribute it to the unfortunate.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "With strained movement, he rises from his seat, dumping a purse of coins across the table. He speaks loudly, drawing the attention of others across the basement. \"You heard these mercenaries-even when offered to line their own pockets, they seek to lift us all.\" He invites his followers to the table. \"Take this, and spread it where needed. Let us be a force for the commoner where Gloomhaven's leadership has failed.\""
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
      "prompt": "Give it to us.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Loop's gold eyes flash, leaving him with a bit of a smirk. \"If I didn't know the good those hands have produced, I would take you for a scoundrel. But I know you will put coin to trouble wherever you go. Take it, and may you further give voice to those who cannot speak.\""
          ],
          "effects": [
            "Gain 20 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Distribute it to the unfortunate.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "With strained movement, he rises from his seat, dumping a purse of coins across the table. He speaks loudly, drawing the attention of others across the basement. \"You heard these mercenaries-even when offered to line their own pockets, they seek to lift us all.\" He invites his followers to the table. \"Take this, and spread it where needed. Let us be a force for the commoner where Gloomhaven's leadership has failed.\""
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
  }
});
})();
