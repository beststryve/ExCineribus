/**
 * Ex Cineribus — Gloomhaven 2nd Edition Road Event Cards — Batch 02 (RE-21 to RE-40)
 *
 * Source: Merged & verified from Lurkars/gloomhavensecretariat
 *         (data/gh2e/events.json + data/gh2e/label/events/en.json)
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerRoadEvents !== 'function') return;
  window.ExCineribusBooks.registerRoadEvents({
  "21": {
    "number": 21,
    "code": "RE-21",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Just outside the range where Gloomhaven could reasonably extend its influence, you find a clearing with a friendly-looking Quatryl in formal clothes beckoning you over. The Quatryl, bursting with excitement, gives a sweep of his arm to introduce you to the device beside him.",
      "\"Welcome to the Slot Sanctum, a traveling slot machine that can make your wildest dreams come true with a spin of the dial!\" He gestures to the machine with flair. \"Win fabulous prizes!\" He calls your attention to the small table of stacked coins, exotic furs, and mystery boxes wrapped in red ribbon.",
      "Giving it a spin couldn't hurt."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Play the slot machine legitimately.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The operator shows you how to use the slot machine, and sets you up to pull the lever. He hands you a drink with chunks of ice floating in it. Tasty."
            ],
            "effects": [
              "Make an 8-card slot machine deck composed of attack modifier deck cards from the ally modifier deck: two -1s, two +1s, two +1s, and any two other attack modifier cards of your choice. Each character may pull the slot machine lever as many times as they choose. For each pull, pay 5 gold and draw three cards from the slot machine deck. If two cards match, that character gains 4 gold. If all three cards match, instead gain 20 gold. If all three cards match three times in a row, also gain a random item design. Otherwise, gain nothing. Shuffle the slot machine deck after each pull.\n\nThe Quatryl looks delighted with your participation. \"I'm also happy to discuss Slot Sanctum franchise opportunities!\""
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
        "prompt": "Distract the Quatryl operator to gain an advantage.",
        "outcomes": [
          {
            "condition": "Party has trait: Quatryl",
            "narrative": [
              "You ask for a tour of how the marvelous machine works, and the Quatryl is more than happy to showcase it."
            ],
            "effects": [
              "Resolve Outcome A",
              "Add two additional attack modifier cards of your choice to the machine."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "The Quatryl notices your attempt to distract him and chides you for the attempt. \"I regret to inform you that you'll need to leave the Slot Sanctum premises for violating protocol. Good day!\""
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
      "prompt": "Play the slot machine legitimately.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The operator shows you how to use the slot machine, and sets you up to pull the lever. He hands you a drink with chunks of ice floating in it. Tasty."
          ],
          "effects": [
            "Make an 8-card slot machine deck composed of attack modifier deck cards from the ally modifier deck: two -1s, two +1s, two +1s, and any two other attack modifier cards of your choice. Each character may pull the slot machine lever as many times as they choose. For each pull, pay 5 gold and draw three cards from the slot machine deck. If two cards match, that character gains 4 gold. If all three cards match, instead gain 20 gold. If all three cards match three times in a row, also gain a random item design. Otherwise, gain nothing. Shuffle the slot machine deck after each pull.\n\nThe Quatryl looks delighted with your participation. \"I'm also happy to discuss Slot Sanctum franchise opportunities!\""
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Distract the Quatryl operator to gain an advantage.",
      "outcomes": [
        {
          "condition": "Party has trait: Quatryl",
          "narrative": [
            "You ask for a tour of how the marvelous machine works, and the Quatryl is more than happy to showcase it."
          ],
          "effects": [
            "Resolve Outcome A",
            "Add two additional attack modifier cards of your choice to the machine."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "The Quatryl notices your attempt to distract him and chides you for the attempt. \"I regret to inform you that you'll need to leave the Slot Sanctum premises for violating protocol. Good day!\""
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
  "22": {
    "number": 22,
    "code": "RE-22",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Every single time you leave the walls of Gloomhaven, you follow the road to the right at the copse of trees with the arrow-shaped rock, the beaten path, the one that has faithfully led you to adventure. It is a reliable road, and to be frank, you've never heard anyone who bothered taking the short footpath that leads into the grass to the left.",
      "You asked around the Sleeping Lion one drunken night and you were laughed off: everyone knows to take the path to the right when leaving the city. It's just common knowledge. But when you pressed, no one could give an adequate reason why.",
      "Perhaps today is the day. The day you will finally take control of your life and step outside the comforts of familiarity. Today is the day to go left at the fork."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Go left.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [],
            "effects": [
              "Read § 37.3."
            ],
            "sectionLinks": [
              "37.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Go right.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "There are reasons for adventure, and those exist at your destination. No need to stray unnecessarily."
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
      "prompt": "Go left.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [],
          "effects": [
            "Read § 37.3."
          ],
          "sectionLinks": [
            "37.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Go right.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "There are reasons for adventure, and those exist at your destination. No need to stray unnecessarily."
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
  "23": {
    "number": 23,
    "code": "RE-23",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "An old man sits by the side of the road. \"I suppose you're here to kill me, then?\" You make clear you have no idea who he is, and he nods solemnly.",
      "\"I met an Aesther once. She told me she could see the infinite. So I asked her to tell me my future... dumbest mistake I ever made.\" He starts unbuttoning his coat. \"She said she could tell me just two things: first, that a group looking just like you would kill me on this day, on this road. And second, that if I ever spoke to my son again, even a single word in a letter, he'd die the very next day.\"",
      "\"I left right then. Fifty years I didn't talk to the boy I loved. He passed just last year, natural causes. Lived a good life, but I couldn't tell him why his dad left. Couldn't tell him I loved him one last time.\" There's a catch in the old man's throat. \"So either I lived a life of needless sorrow, or you're going to kill me today and prove that witch right.\" He folds coat neatly on the ground beside him, ready for his destiny."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Kill the old man to prove the prophecy true.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You deal a swift, mortal wound. As he expires, a weak smile dresses his face, and he whispers, \"she was telling the truth. I saved him... Thank you...\""
            ],
            "effects": [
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
        "prompt": "Spare his life, and crush his heart.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"No, you must do it! You must! I spent fifty years away from my son! My boy! If you don't finish this, it was all for nothing!\" He breaks down sobbing, begging you to meet his request.",
              "You turn away from the troubled man and continue on your way. His choices were certainly unfortunate, but ultimately not your concern."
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
      "prompt": "Kill the old man to prove the prophecy true.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You deal a swift, mortal wound. As he expires, a weak smile dresses his face, and he whispers, \"she was telling the truth. I saved him... Thank you...\""
          ],
          "effects": [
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
      "prompt": "Spare his life, and crush his heart.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"No, you must do it! You must! I spent fifty years away from my son! My boy! If you don't finish this, it was all for nothing!\" He breaks down sobbing, begging you to meet his request.",
            "You turn away from the troubled man and continue on your way. His choices were certainly unfortunate, but ultimately not your concern."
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
  "24": {
    "number": 24,
    "code": "RE-24",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "You've taken a \"shortcut\" through the sewers to get outside the city wall, but a wrong turn leaves you lost. The only way forward is through a wall of pipes. You pry one off, but a burst of water pressure knocks you to the ground and seals the door. The water is rapidly rising! There's no time to talk. In order to escape, you need to select the correct valve to turn off the flow, and you need to do it fast.",
      "[Card Illustration]"
    ],
    "options": [
      {
        "label": "Flip",
        "prompt": "Set this card on the table. Players may no longer communicate in any way. Once you have selected which valve to close, raise your hand. When all players' hands are raised, each player simultaneously says their chosen valve's letter aloud. Then, flip this card.",
        "outcomes": [
          {
            "condition": "All players said \"G\"",
            "narrative": [
              "You each reach out simultaneously to grip the valve's handle, wrenching it in unison. It seals with a groan, and with the water stopped, you're able to pry open the hatch and make your way back to the surface."
            ],
            "effects": [
              "Each character gains 10 experience"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "There's no time to think, but it turns out there is a way to make the situation worse: the lever you selected increases the rapid flow of water into the room. You're soaked and exhausted by the time you're able to pry the rusted hatch open."
            ],
            "effects": [
              "Start next scenario with 2 discarded card(s)"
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
      "prompt": "Set this card on the table. Players may no longer communicate in any way. Once you have selected which valve to close, raise your hand. When all players' hands are raised, each player simultaneously says their chosen valve's letter aloud. Then, flip this card.",
      "outcomes": [
        {
          "condition": "All players said \"G\"",
          "narrative": [
            "You each reach out simultaneously to grip the valve's handle, wrenching it in unison. It seals with a groan, and with the water stopped, you're able to pry open the hatch and make your way back to the surface."
          ],
          "effects": [
            "Each character gains 10 experience"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "There's no time to think, but it turns out there is a way to make the situation worse: the lever you selected increases the rapid flow of water into the room. You're soaked and exhausted by the time you're able to pry the rusted hatch open."
          ],
          "effects": [
            "Start next scenario with 2 discarded card(s)"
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
    "code": "RE-25",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "A well-manicured patch of grass surrounds the imposing trunk of a massive amberhollow tree. Its fruits are delicious but fragile-the brittle shell implodes with a satisfying pop to reveal sweet liquid at the center. They last just a few days after picking.",
      "A skeleton is resting peacefully under the shade of the tree's wide leaves. The left side of its face is caved in, although you can't tell if it was before or after death. Curiously, someone has dressed it in a pair of overalls as though it were a macabre scarecrow. A bucket sits in the skeleton's lap, a few gold coins at the bottom."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Pick some amberhollow for a snack.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You're still climbing the trunk of the enormous tree when you feel the tug at your feet-the skeleton is clawing at you! It pulls you to the ground and while it's no match for you, it still fights with a terrifying intensity. You scatter the bones and continue to your destination."
            ],
            "effects": [
              "Gain Item 146",
              "Start next scenario with Wound"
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
        "prompt": "Pay for the privilege of picking some amberhollow.",
        "outcomes": [
          {
            "condition": "Pay 5 collective gold",
            "narrative": [
              "You drop five coins in the bucket and make your way up to the low branches of the tree where you find the most perfect specimen, packing it along with you. The skeleton pays you no mind."
            ],
            "effects": [
              "Gain Item 146"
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
              "Resolve Outcome A"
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
        "prompt": "Take the coins from the bucket.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You reach in and pull out a handful of gold coins-you're not sure why someone left them here, but before you can pocket them, the skeleton in overalls leaps at you with a terrifying intensity. You beat it back and hurry to your destination, leaving the coins behind."
            ],
            "effects": [
              "Start next scenario with Wound"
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
      "prompt": "Pick some amberhollow for a snack.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You're still climbing the trunk of the enormous tree when you feel the tug at your feet-the skeleton is clawing at you! It pulls you to the ground and while it's no match for you, it still fights with a terrifying intensity. You scatter the bones and continue to your destination."
          ],
          "effects": [
            "Gain Item 146",
            "Start next scenario with Wound"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Pay for the privilege of picking some amberhollow.",
      "outcomes": [
        {
          "condition": "Pay 5 collective gold",
          "narrative": [
            "You drop five coins in the bucket and make your way up to the low branches of the tree where you find the most perfect specimen, packing it along with you. The skeleton pays you no mind."
          ],
          "effects": [
            "Gain Item 146"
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
            "Resolve Outcome A"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionC": {
      "prompt": "Take the coins from the bucket.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You reach in and pull out a handful of gold coins-you're not sure why someone left them here, but before you can pocket them, the skeleton in overalls leaps at you with a terrifying intensity. You beat it back and hurry to your destination, leaving the coins behind."
          ],
          "effects": [
            "Start next scenario with Wound"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "26": {
    "number": 26,
    "code": "RE-26",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "A leisurely walk to your destination is interrupted when you stumble over a tree root sticking up from the forest floor. Upon closer inspection, you find that it is, in reality, a leg. A leg that is attached to a rather dead Savvas, half-buried under a bed of fallen leaves.",
      "You exhume the body with a nearby stick-it's a finely dressed Savvas with the bronze insignia of the Merchant's Guild on its lapel. This looks to be a high-ranking guild member who met a very unfortunate end at the hands of a wild animal."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Gather the valuables and bury the body.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You strip the finery off the Savvas corpse, taking special care to keep the lapel pin identifying it as a member of the Merchant's Guild. The sun is setting by the time you've finished burying the corpse in a better grave, but you should be able to sell the belongings for a high price when you return to town."
            ],
            "effects": [
              "Gain 30 collective gold",
              "Start next scenario with 1 discarded card(s)"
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
        "prompt": "Carry the body with you on your adventure, then return it intact to the Merchant's Guild.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You wrap the body in a blanket and cinch it tight with rope, throwing it over your shoulder. It's as heavy as a corpse made of rock, but you think you can manage. How hard could it be?",
              "For the next scenario, select one character to carry the body. That character adds three -1 cards to their attack modifier deck for the scenario."
            ],
            "effects": [
              "None: []",
              "None: []"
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
      "prompt": "Gather the valuables and bury the body.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You strip the finery off the Savvas corpse, taking special care to keep the lapel pin identifying it as a member of the Merchant's Guild. The sun is setting by the time you've finished burying the corpse in a better grave, but you should be able to sell the belongings for a high price when you return to town."
          ],
          "effects": [
            "Gain 30 collective gold",
            "Start next scenario with 1 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Carry the body with you on your adventure, then return it intact to the Merchant's Guild.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You wrap the body in a blanket and cinch it tight with rope, throwing it over your shoulder. It's as heavy as a corpse made of rock, but you think you can manage. How hard could it be?",
            "For the next scenario, select one character to carry the body. That character adds three -1 cards to their attack modifier deck for the scenario."
          ],
          "effects": [
            "None: []",
            "None: []"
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
    "code": "RE-27",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "A discarded town guard tunic and belt on the side of the road catch your attention as you pass. You look around and see a guardsman squatting in the bushes a small distance away.",
      "\"Oh, hello!\" he says. \"Good timing, actually. You wouldn't mind grabbing me some leaves, would you? There's quite a mess over here.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Bring the man some leaves.",
        "outcomes": [
          {
            "condition": "Party has trait: Chaotic",
            "narrative": [
              "You gather a handful of leaves and walk over to him. You lock eyes with the man throughout the encounter. It makes it significantly more awkward for everyone."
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
              "You gather a handful of leaves and walk over to him. If you weren't quite sure what was going on before, the smell definitely confirms it.",
              "\"Thanks a lot!\" He says cheerily. \"Sometimes nature calls, am I right?\"",
              "You cough in affirmation and quickly move on."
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
        "prompt": "Grab his stuff and run off while he's indisposed.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You look from the squatting man down to his guard clothes. Surely he has something of value, but even if not-humiliating a guard can be its own reward. You quickly grab it and run off down the road.",
              "\"Hey!\" The man yells at you. \"What are you doing? That's city property!\"",
              "You don't look back."
            ],
            "effects": [
              "Each character gains 5 gold",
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
      "prompt": "Bring the man some leaves.",
      "outcomes": [
        {
          "condition": "Party has trait: Chaotic",
          "narrative": [
            "You gather a handful of leaves and walk over to him. You lock eyes with the man throughout the encounter. It makes it significantly more awkward for everyone."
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
            "You gather a handful of leaves and walk over to him. If you weren't quite sure what was going on before, the smell definitely confirms it.",
            "\"Thanks a lot!\" He says cheerily. \"Sometimes nature calls, am I right?\"",
            "You cough in affirmation and quickly move on."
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
      "prompt": "Grab his stuff and run off while he's indisposed.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You look from the squatting man down to his guard clothes. Surely he has something of value, but even if not-humiliating a guard can be its own reward. You quickly grab it and run off down the road.",
            "\"Hey!\" The man yells at you. \"What are you doing? That's city property!\"",
            "You don't look back."
          ],
          "effects": [
            "Each character gains 5 gold",
            "Lose 1 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "28": {
    "number": 28,
    "code": "RE-28",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "POP!",
      "With a laugh, you watch the red-mohawked leader of the Four Crosses, a rival mercenary group, throw a ripe amberhollow fruit into the air, where his companion bats it with the blunt side of his sword. It results in a loud bang of sugary liquid and laughter from his coarse companions. They're systematically pillaging the contents of a wagon.",
      "A farmer and his wife plead with them amidst the laughter. \"Surely you needn't destroy them needlessly, they're fragile-have pity!\"",
      "The leader chuckles as he hops into the wagon and starts stomping the fruits underfoot. \"Hey, you said we could have half your harvest if we protected you on the journey to White Oak. We'll use our half as we please!\" The rest of the Four Crosses erupt in gruff chortles."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "The Four Crosses give mercenaries a bad name. Stand up to them.",
        "outcomes": [
          {
            "condition": "Party has trait: Strong or Intimidating",
            "narrative": [
              "You drag their leader off the wagon and with a swift motion, unhitch the cart door to bury him in amberhollow. It takes just a swift kick and the fragile fruit ruptures in a loud detonation-the chain reaction leaves him drenched in sweet liquid. He looks like he's about to say something, then shifts his stance and walks off without a word, his stunned goons following quickly behind.",
              "The farmer's wife stifles a laugh of her own, and they gift you a thank-you before leaving with the remainder of their harvest."
            ],
            "effects": [
              "Gain Item 146",
              "Start next scenario with Safeguard",
              "Gain 1 Reputation with The Merchant's Guild"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You try to stand up to the Four Crosses, but the conversation quickly turns to mimicry and mockery. You refuse to meet them on their level and head off to your destination."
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
      },
      {
        "label": "B",
        "prompt": "It's the Four Crosses' fruit, per the deal. Side with the mercenaries.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You remind the farmers that the Four Crosses are the rightful owners of half the wagon's bounty, leaving them to silently seethe. The mohawked brawler grunts. \"You dumb idiots aren't so bad. Have one on us.\""
            ],
            "effects": [
              "Gain Item 146",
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
      "prompt": "The Four Crosses give mercenaries a bad name. Stand up to them.",
      "outcomes": [
        {
          "condition": "Party has trait: Strong or Intimidating",
          "narrative": [
            "You drag their leader off the wagon and with a swift motion, unhitch the cart door to bury him in amberhollow. It takes just a swift kick and the fragile fruit ruptures in a loud detonation-the chain reaction leaves him drenched in sweet liquid. He looks like he's about to say something, then shifts his stance and walks off without a word, his stunned goons following quickly behind.",
            "The farmer's wife stifles a laugh of her own, and they gift you a thank-you before leaving with the remainder of their harvest."
          ],
          "effects": [
            "Gain Item 146",
            "Start next scenario with Safeguard",
            "Gain 1 Reputation with The Merchant's Guild"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You try to stand up to the Four Crosses, but the conversation quickly turns to mimicry and mockery. You refuse to meet them on their level and head off to your destination."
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
    },
    "optionB": {
      "prompt": "It's the Four Crosses' fruit, per the deal. Side with the mercenaries.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You remind the farmers that the Four Crosses are the rightful owners of half the wagon's bounty, leaving them to silently seethe. The mohawked brawler grunts. \"You dumb idiots aren't so bad. Have one on us.\""
          ],
          "effects": [
            "Gain Item 146",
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
  "29": {
    "number": 29,
    "code": "RE-29",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "You are feeling a tad hungry as you walk down the road. You are considering stopping for a meal when you come across a thicket of bushes covered in green berries.",
      "The berries look delicious, but you hesitate. They could be poisonous."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Eat the berries.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You pluck a few green berries off the branches to stuff in your mouth. They are incredibly sweet and just the right amount of tart.",
              "An Orchid farmer plods by on the road beside you leading a kivak carrying baskets of the green berries. \"Enjoying the harvest?\" He gives a stiff pat to the rocky skin on the side of the kivak, sending it off into the berries to find lunch. \"Tin-berries only ripen once every three years. The red ones are darned poisonous until they turn that pretty green, but once they do... OOH-wee! Best roadside snack you can find outside of an amberhollow tree.\"",
              "He plucks a few choice clusters and stows them in a pouch. \"Enjoy it while you can, these bushes'll die off once they've been picked clean. It'll be ages before we see them again.\""
            ],
            "effects": [
              "Start next scenario with Bless",
              "Remove Road Event R-11 from the game"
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
        "prompt": "Pass by the berries and just eat your normal rations.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Not wanting to regret making a stupid decision, you refrain from eating the berries and continue on down the road. A moment later you squeeze past an Orchid farmer walking a kivak down the narrow path. He tips his hat in passing. \"Make sure you try the green tin-berries while you can!\""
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
      "prompt": "Eat the berries.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You pluck a few green berries off the branches to stuff in your mouth. They are incredibly sweet and just the right amount of tart.",
            "An Orchid farmer plods by on the road beside you leading a kivak carrying baskets of the green berries. \"Enjoying the harvest?\" He gives a stiff pat to the rocky skin on the side of the kivak, sending it off into the berries to find lunch. \"Tin-berries only ripen once every three years. The red ones are darned poisonous until they turn that pretty green, but once they do... OOH-wee! Best roadside snack you can find outside of an amberhollow tree.\"",
            "He plucks a few choice clusters and stows them in a pouch. \"Enjoy it while you can, these bushes'll die off once they've been picked clean. It'll be ages before we see them again.\""
          ],
          "effects": [
            "Start next scenario with Bless",
            "Remove Road Event R-11 from the game"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Pass by the berries and just eat your normal rations.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Not wanting to regret making a stupid decision, you refrain from eating the berries and continue on down the road. A moment later you squeeze past an Orchid farmer walking a kivak down the narrow path. He tips his hat in passing. \"Make sure you try the green tin-berries while you can!\""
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
  "30": {
    "number": 30,
    "code": "RE-30",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "\"Lantern Beetles, that's what I call them, on account of I put them in these little lanterns. Handheld, lots of uses, really.\" You're chatting with an Orchid farmer as you pass by the buzzing boxes he's tending. \"They've got a connection to the ether that surrounds us like no other creature I've ever seen-they can feel it, live off it like it's food right to their tummies. You feed them that, it changes things.",
      "\"I've been farming them for going right on forty years now. There's always buyers. People who want to rid their home of dark energy love the Brilliant Beetles. I know a few folks who keep an Ignition Beetle in their kitchens to spark the stove, almost like a pet.\" He lights a candle inside one of the boxes and the beetles flock to it, brushing their mandibles against it as though they were drinking the smoke.",
      "\"Most sales probably go to the Harrowers, though-it's like a fancy drug to them. I mean, just look at these beauties. Is it any surprise they'd want to have one as a part of them?\""
    ],
    "options": [
      {
        "label": "Flip",
        "prompt": "Flip this card.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The party may lose 15 collective gold to check one box below and gain the corresponding item."
            ],
            "effects": [
              "Check 1 box(es) on card",
              "Check 1 box(es) on card",
              "Check 1 box(es) on card",
              "Check 1 box(es) on card",
              "Check 1 box(es) on card",
              "Check 1 box(es) on card"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          },
          {
            "condition": "All six boxes have been checked",
            "narrative": [],
            "effects": [],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Flip this card.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The party may lose 15 collective gold to check one box below and gain the corresponding item."
          ],
          "effects": [
            "Check 1 box(es) on card",
            "Check 1 box(es) on card",
            "Check 1 box(es) on card",
            "Check 1 box(es) on card",
            "Check 1 box(es) on card",
            "Check 1 box(es) on card"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        },
        {
          "condition": "All six boxes have been checked",
          "narrative": [],
          "effects": [],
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
    "code": "RE-31",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "It's late afternoon when the road you're following cuts through a thicket of tangled brambles. You recall putting in significant effort to clear this path some time ago, and while the vegetation is doing its best to retake the trail, it's a simple matter to avoid the worst of the thorns.",
      "The trail you blazed up to the abandoned outpost remains clear, and a good night's rest with a real roof over your head could do you some good. Given the decent condition of the road, though, you could make good time to your destination by continuing on your way."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Make camp in the abandoned outpost for the night.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You follow the trail up to the abandoned outpost you discovered and settle in for an easy evening. There's still wood stocked in the shed, and the view out the windows demonstrates the beauty of the landscape around Gloomhaven. You don't know who owns this place, but routine maintenance goes a long way to making the surroundings more hospitable.",
              "Before settling into bed, you rummage through the gardens and find some fresh amberhollow ripening on a tree."
            ],
            "effects": [
              "Gain Item 146",
              "Start next scenario with Bless",
              "Gain 1 Prosperity",
              "Add Road Event R-14 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-14"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Take advantage of the open trail and continue on your way.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You head down the bushwhacked path towards your destination. The work that you'd done in the past pays off today, and keeping the surroundings hospitable has likely helped many travelers on their way to Gloomhaven.",
              "The rest of your trip is uneventful and you arrive ready for whatever is thrown at you."
            ],
            "effects": [
              "Start next scenario with Strengthen",
              "Gain 1 Prosperity",
              "Add Road Event R-14 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-14"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Make camp in the abandoned outpost for the night.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You follow the trail up to the abandoned outpost you discovered and settle in for an easy evening. There's still wood stocked in the shed, and the view out the windows demonstrates the beauty of the landscape around Gloomhaven. You don't know who owns this place, but routine maintenance goes a long way to making the surroundings more hospitable.",
            "Before settling into bed, you rummage through the gardens and find some fresh amberhollow ripening on a tree."
          ],
          "effects": [
            "Gain Item 146",
            "Start next scenario with Bless",
            "Gain 1 Prosperity",
            "Add Road Event R-14 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-14"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Take advantage of the open trail and continue on your way.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You head down the bushwhacked path towards your destination. The work that you'd done in the past pays off today, and keeping the surroundings hospitable has likely helped many travelers on their way to Gloomhaven.",
            "The rest of your trip is uneventful and you arrive ready for whatever is thrown at you."
          ],
          "effects": [
            "Start next scenario with Strengthen",
            "Gain 1 Prosperity",
            "Add Road Event R-14 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-14"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "32": {
    "number": 32,
    "code": "RE-32",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Out of the sky comes a heavy downdraft of warm air, followed by the ground-rattling landing of an elder drake. He spits out a concerned-looking Inox, who drips from the experience of riding in the winged creature's mouth.",
      "\"Hello mercenaries! I have been searching for you for hours. This Inox,\" the drake pushes the terrified man forward. \"This Inox broke into my home and tore a scale right off my tail. Dreadful manners.\" The Inox begins to sob. \"But he told me he was something of a smith, so I gave him the opportunity to make a gift for you. Go on, show them. GO!\" The drake bellows, and the Inox jumps into action, presenting you with an impressive piece of chest armor fashioned from the lost scale.",
      "The Inox whispers as he hands it off, trembling, \"Please. Please help me!\"",
      "The drake continues, \"Good, well, that's settled, then. Thank you, offensive Inox. Time for me to eat you, then all will be forgiven.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Let the drake eat the Inox.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You stand by as the drake takes a single, devastating bite. The top half of the Inox is cleanly removed, and the drake makes small talk as he finishes the remainder. When the conversation naturally reaches a close, he takes off with a wave of his wing.",
              "\"Come see me any time!\""
            ],
            "effects": [
              "Gain Item 120"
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
        "prompt": "Intercede on the Inox's behalf.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"You wish me to... spare him?\" You explain that with such a generous gift, the Inox has already proven his value. The drake ponders this for a few tense moments. \"Very well. I will forgive your transgression, and you will never again set foot in the Copperneck Mountains. Mercenaries, enjoy the armor-it is truly one of its kind.\" With that, the drake takes flight and is gone.",
              "The Inox falls to his knees, wiping tears out of his eyes. \"Thank you! Thank you! How can I ever repay you?\"",
              "It turns out the Inox really is an excellent smith, and he spends the next few hours sharpening and polishing your equipment."
            ],
            "effects": [
              "Gain Item 120",
              "Start next scenario with Strengthen"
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
      "prompt": "Let the drake eat the Inox.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You stand by as the drake takes a single, devastating bite. The top half of the Inox is cleanly removed, and the drake makes small talk as he finishes the remainder. When the conversation naturally reaches a close, he takes off with a wave of his wing.",
            "\"Come see me any time!\""
          ],
          "effects": [
            "Gain Item 120"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Intercede on the Inox's behalf.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"You wish me to... spare him?\" You explain that with such a generous gift, the Inox has already proven his value. The drake ponders this for a few tense moments. \"Very well. I will forgive your transgression, and you will never again set foot in the Copperneck Mountains. Mercenaries, enjoy the armor-it is truly one of its kind.\" With that, the drake takes flight and is gone.",
            "The Inox falls to his knees, wiping tears out of his eyes. \"Thank you! Thank you! How can I ever repay you?\"",
            "It turns out the Inox really is an excellent smith, and he spends the next few hours sharpening and polishing your equipment."
          ],
          "effects": [
            "Gain Item 120",
            "Start next scenario with Strengthen"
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
    "code": "RE-33",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "\"It is you! I have heard the rumors that you forged the Dawnblade!\" Blocking your way forward on the road is a joyous old woman. \"When its existence was finally felt, we knew destiny had spoken, and it was time to fashion its legendary complement: the Duskbrand.\"",
      "She unwraps a parcel, revealing a dark blade. Smoke seems to play across its surface, but it has a refined elegance. She hands it to you, tears in her eyes.",
      "\"My husband cast himself into the forge to get the flames hot enough-his life energy was the missing spirit needed to craft the Duskbrand, the mirror-match to the mythic Dawnblade. Finally, our family's centuries-old legacy can rest. To think, you slew the dagger-bearers, you caught the Immortal Brummix, you bested the Elder Riverwatcher, you tamed the storm in the mists. You are the chosen!\" She falls to her knees, prostrating herself in front of you.",
      "Wait, uh... you didn't do any of those things. You just grabbed a sword forged by your barmate Xain."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Graciously accept the sword.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You awkwardly thank her for the sword, but steer clear of confirming her belief that you are a chosen... well, anything. She stands after a too-long period, wiping tears from her joyous eyes. \"You will do great things! Thank you for your sacrifices. My husband's spirit will rest knowing his essence enabled your calling.\" She apologies for taking up so much of your precious time, leaving you with a sword of exceptional craftsmanship."
            ],
            "effects": [
              "Gain Item 118",
              "Start next scenario with Muddle",
              "Add Road Event R-34 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-34"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Explain that she's mistaking you for someone else.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "With all of the reverence due to someone whose husband cast himself into a forge on the mistaken belief that you were somehow chosen to wield a blade you basically nabbed as compensation for clearing an elemental factory, you explain that you are not actually whatever chosen person she believes you to be. She cuts you off with a wave of her hand.",
              "\"The chosen demonstrates such humility! May the blade destroy your enemies, for there are many, and your trials impossible to fathom. You will do great things!\""
            ],
            "effects": [
              "Gain Item 118",
              "Start next scenario with Ward",
              "Add Road Event R-34 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-34"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Graciously accept the sword.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You awkwardly thank her for the sword, but steer clear of confirming her belief that you are a chosen... well, anything. She stands after a too-long period, wiping tears from her joyous eyes. \"You will do great things! Thank you for your sacrifices. My husband's spirit will rest knowing his essence enabled your calling.\" She apologies for taking up so much of your precious time, leaving you with a sword of exceptional craftsmanship."
          ],
          "effects": [
            "Gain Item 118",
            "Start next scenario with Muddle",
            "Add Road Event R-34 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-34"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Explain that she's mistaking you for someone else.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "With all of the reverence due to someone whose husband cast himself into a forge on the mistaken belief that you were somehow chosen to wield a blade you basically nabbed as compensation for clearing an elemental factory, you explain that you are not actually whatever chosen person she believes you to be. She cuts you off with a wave of her hand.",
            "\"The chosen demonstrates such humility! May the blade destroy your enemies, for there are many, and your trials impossible to fathom. You will do great things!\""
          ],
          "effects": [
            "Gain Item 118",
            "Start next scenario with Ward",
            "Add Road Event R-34 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-34"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "34": {
    "number": 34,
    "code": "RE-34",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "\"Can it be true? The chosen are before us!\" A group of incredulous ascetic Vermlings catch up to you on the road out of Gloomhaven. \"We were told that you possessed both the mythic Dawnblade and its mirror-equal, the legendary Duskbrand. Is it true?\"",
      "Another Vermling, the fur of his head shaved in an intricate pattern, speaks up: \"Tell us! Do you carry light and darkness in your scabbard?\"",
      "A particularly scrawny Vermling squeaks with excitement. \"Show us, please!\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Show off the Dawnblade and Duskbrand, as requested (requires the party have both 117 and 118).",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You draw the twin swords and hold them out for inspection. The Vermlings' eyes widen at the sight, huge smiles playing across their faces.",
              "\"It is true! We are so sorry for the sacrifices you have made to acquire them, and the sacrifices yet to come for you. Bless you, truly. We won't interrupt your quest any further!\" With that, they rush off.",
              "You really need to find out where Xain got those blueprints."
            ],
            "effects": [
              "Start next scenario with Bless",
              "Add Road Event R-35 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-35"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Explain that you have them elsewhere, for safekeeping.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The Vermlings appear understanding, and nod with a borderline conspiratorial tone. \"Yes, yes-we wouldn't want such powerful artifacts to fall into the wrong hands. That's wise of you.\" The whole exchange is quite awkward, and you can't help but feel that they're judging you, although they make no overt suggestion that's true. They cinch up their robes and, after some light conversation, proceed down a different trail. The one at the rear mutters something and you feel a sense of dread permeate the air.",
              "You really need to find out where Xain got those blueprints."
            ],
            "effects": [
              "Start next scenario with Curse",
              "Add Road Event R-35 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-35"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Show off the Dawnblade and Duskbrand, as requested (requires the party have both 117 and 118).",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You draw the twin swords and hold them out for inspection. The Vermlings' eyes widen at the sight, huge smiles playing across their faces.",
            "\"It is true! We are so sorry for the sacrifices you have made to acquire them, and the sacrifices yet to come for you. Bless you, truly. We won't interrupt your quest any further!\" With that, they rush off.",
            "You really need to find out where Xain got those blueprints."
          ],
          "effects": [
            "Start next scenario with Bless",
            "Add Road Event R-35 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-35"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Explain that you have them elsewhere, for safekeeping.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The Vermlings appear understanding, and nod with a borderline conspiratorial tone. \"Yes, yes-we wouldn't want such powerful artifacts to fall into the wrong hands. That's wise of you.\" The whole exchange is quite awkward, and you can't help but feel that they're judging you, although they make no overt suggestion that's true. They cinch up their robes and, after some light conversation, proceed down a different trail. The one at the rear mutters something and you feel a sense of dread permeate the air.",
            "You really need to find out where Xain got those blueprints."
          ],
          "effects": [
            "Start next scenario with Curse",
            "Add Road Event R-35 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-35"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "35": {
    "number": 35,
    "code": "RE-35",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "You find a familiar-looking Orchid on the road an hour outside of Gloomhaven. \"Oh hey, friends, it's you!\" Xain, a regular at the Sleeping Lion who always seems to wind up in trouble, has a bindle full of assorted possessions thrown over his shoulder. \"Oh, the bag? I'm temporarily relocating, change of scenery. Going to a tiny outpost in the frozen north.\" Xain sees your faces.",
      "\"I hear it's all kinds of nice. Very cosmopolitan, they've got everything. Snow. Even mail, sometimes. And I hear some Algox are... uh, friendly?\" He's not terribly convincing. \"Anyway, migrating also comes with the bonus of avoiding a friend of mine, who I happen to owe a little bit of money.\"",
      "Xain looks uncomfortable with what he's shared. \"Whelp, best be off, no time to waste before the pass closes. It'd uh... probably be for the best if my little relocation didn't make it back to Bonecruncher, so let's just keep that between us, huh?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Demand payment for your silence.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You speak in vague terms about your personal relationship with Bonecruncher, leaving Xain turning paler by the minute. He nervously shifts his weight when you mention just how simple it'd be to tip off his creditor. \"Alright, alright, fine! Listen, I'm skipping town in part because I don't have money. But here, fine, take it. It's all I've got. I'm sure I'll be able to get rich quick up in Frosthaven anyway-people'll be tripping over themselves to invest in my ideas.\""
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
        "prompt": "Ask where he got the blueprint for the Dawnblade that was forged.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You explain that, ever since you forged the Dawnblade with Sunny's help, you've been accosted by confused emissaries. He raises an eyebrow, taking it all in.",
              "\"The blueprints? I just bought them off an old Vermling. He said he'd nabbed it off some dead mercenaries. Nothing to it...\" Xain's face brightens, an idea forming. \"...unless it's really valuable to you, in which case, I feel obliged to mention the finder's fee you owe me.\" You give him a look and he shrinks a bit.",
              "\"What? I've got a long trip ahead of me. Everyone's got to eat. Except Savvas. And Aesthers. And uh, Orchids like me, I guess. But still, you get it.\" You begrudgingly hand him a couple coins just to end the conversation."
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
      "prompt": "Demand payment for your silence.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You speak in vague terms about your personal relationship with Bonecruncher, leaving Xain turning paler by the minute. He nervously shifts his weight when you mention just how simple it'd be to tip off his creditor. \"Alright, alright, fine! Listen, I'm skipping town in part because I don't have money. But here, fine, take it. It's all I've got. I'm sure I'll be able to get rich quick up in Frosthaven anyway-people'll be tripping over themselves to invest in my ideas.\""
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
      "prompt": "Ask where he got the blueprint for the Dawnblade that was forged.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You explain that, ever since you forged the Dawnblade with Sunny's help, you've been accosted by confused emissaries. He raises an eyebrow, taking it all in.",
            "\"The blueprints? I just bought them off an old Vermling. He said he'd nabbed it off some dead mercenaries. Nothing to it...\" Xain's face brightens, an idea forming. \"...unless it's really valuable to you, in which case, I feel obliged to mention the finder's fee you owe me.\" You give him a look and he shrinks a bit.",
            "\"What? I've got a long trip ahead of me. Everyone's got to eat. Except Savvas. And Aesthers. And uh, Orchids like me, I guess. But still, you get it.\" You begrudgingly hand him a couple coins just to end the conversation."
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
  "36": {
    "number": 36,
    "code": "RE-36",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "You slow your pace through the wilderness as you suddenly realize the animals have fallen silent, and the area around you has turned strange: the ground crumbles like sand beneath your boots, and the leaves of the nearby trees have faded to gray.",
      "You notice a stale wind whistling from somewhere nearby, and you follow the sound to a clearing that stops your breath with awe.",
      "It's like a charcoal sketch. Everything is a perfect pallid gray, all the color drained from the area as the entire clearing gradually turns to ash. The only color you see comes from the interplanar rift floating in midair, which dances with chromatic energy as the colors of the wilderness drain slowly into its maw.",
      "By now, you've learned to recognize elemental magic. Somehow, the elemental energy from this plane is flowing through that rift into another realm, sucking dry the elemental essence of the trees, the earth-even the wind itself. In fact, you realize the colors have begun to fade from your own gear as well."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Sate the rift's appetite with elemental energy of your own.",
        "outcomes": [
          {
            "condition": "Each character has at least one card in their card pool with an elemental infusion",
            "narrative": [
              "You summon your own power to hold the hungry rift at bay. Sure enough, your spells spin lazily around the portal's rim, slowly draining into its center. That should hold it for a while."
            ],
            "effects": [
              "Each character gains 5 experience"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "bottom"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "This place is lost already, and a random stretch of wilderness isn't worth your time. You wade through the gathering ash as you head back to the road."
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
        "label": "B",
        "prompt": "Enter the rift to investigate.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You leap through the rift and find yourself in the palace of the Prime Demon Ka'athrash on the Elemental Plane of Power. Floating before you in a chamber of pure white stone is the source of the trouble: an obsidian amulet in the shape of a bird's skull. The elemental streams flow endlessly into it, but it craves ever more. You can feel it pulling at your own energy too, offering a trade: your essence for its power. You take it with you... you're sure the Prime Demon won't miss it."
            ],
            "effects": [
              "Gain Item 128",
              "Start next scenario with 2 discarded card(s)"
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
      "prompt": "Sate the rift's appetite with elemental energy of your own.",
      "outcomes": [
        {
          "condition": "Each character has at least one card in their card pool with an elemental infusion",
          "narrative": [
            "You summon your own power to hold the hungry rift at bay. Sure enough, your spells spin lazily around the portal's rim, slowly draining into its center. That should hold it for a while."
          ],
          "effects": [
            "Each character gains 5 experience"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "This place is lost already, and a random stretch of wilderness isn't worth your time. You wade through the gathering ash as you head back to the road."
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
    "optionB": {
      "prompt": "Enter the rift to investigate.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You leap through the rift and find yourself in the palace of the Prime Demon Ka'athrash on the Elemental Plane of Power. Floating before you in a chamber of pure white stone is the source of the trouble: an obsidian amulet in the shape of a bird's skull. The elemental streams flow endlessly into it, but it craves ever more. You can feel it pulling at your own energy too, offering a trade: your essence for its power. You take it with you... you're sure the Prime Demon won't miss it."
          ],
          "effects": [
            "Gain Item 128",
            "Start next scenario with 2 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "37": {
    "number": 37,
    "code": "RE-37",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Barreling down the road comes a red-trimmed wagon drawn by a pack of shambling skeletons. Two glum-looking Inox march behind it, keeping an eye out for any threats. As soon as you're within yelling distance, you hear the dramatic cry of \"Halt!\"",
      "Out from the wagon steps the elegant Jekserah. \"Mercenaries,\" she smiles a greeting. \"What ideal timing. You two,\" she points at the Inox, \"stop that! You don't need to water the skeletons! Just keep them leashed.\" On edge, Jekserah walks a bit down the road with you out of earshot of her twin Inox bodyguards.",
      "\"I have an army of skeletons, and somehow those two are the boneheads. And lately, I've found them quite... spineless. Questioning, almost threatening. Let alone the cost,\" she laughs with a flourish, as though this is relatable. \"In any case, it's fortuitous to see you. Walk them off into the woods and make sure they don't come back... or better yet, just bring back the bodies.\" She sighs, looking at them from a distance. \"They do have good bodies, after all.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to eliminate Jekserah's bodyguards.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"It's settled, then. You two!\" She calls over her two hulking guards. \"Guard these mercenaries with your lives. They're doing something very important today for the Merchant's Guild, and you'll see it through to your end.\" She starts heading back to her skeleton-drawn wagon, tail swishing behind her.",
              "You lead them a short distance into the forest and spring the attack. The duo return blow after blow, but after a few frantic minutes, you're dragging their bodies back to Jekserah.",
              "She passes over a red leather sack of gold. \"I do appreciate your loyalty.\""
            ],
            "effects": [
              "Gain 20 collective gold",
              "Gain 1 Reputation with The Merchant's Guild",
              "Each character gains 5 experience",
              "Start next scenario with 3 damage",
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
        "prompt": "Refuse to get involved.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You're mercenaries, not hitmen. You turn down the Valrath, who doesn't take kindly to being told no.",
              "\"Well... I do appreciate your loyalty.\""
            ],
            "effects": [
              "Lose 1 Reputation with The Merchant's Guild",
              "Start next scenario with Ward"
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
      "prompt": "Agree to eliminate Jekserah's bodyguards.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"It's settled, then. You two!\" She calls over her two hulking guards. \"Guard these mercenaries with your lives. They're doing something very important today for the Merchant's Guild, and you'll see it through to your end.\" She starts heading back to her skeleton-drawn wagon, tail swishing behind her.",
            "You lead them a short distance into the forest and spring the attack. The duo return blow after blow, but after a few frantic minutes, you're dragging their bodies back to Jekserah.",
            "She passes over a red leather sack of gold. \"I do appreciate your loyalty.\""
          ],
          "effects": [
            "Gain 20 collective gold",
            "Gain 1 Reputation with The Merchant's Guild",
            "Each character gains 5 experience",
            "Start next scenario with 3 damage",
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
      "prompt": "Refuse to get involved.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You're mercenaries, not hitmen. You turn down the Valrath, who doesn't take kindly to being told no.",
            "\"Well... I do appreciate your loyalty.\""
          ],
          "effects": [
            "Lose 1 Reputation with The Merchant's Guild",
            "Start next scenario with Ward"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "38": {
    "number": 38,
    "code": "RE-38",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "The sun has just set, and the rosy patterns in the sky are giving you a few dwindling minutes of light before you need to set camp for the night. An inviting clearing just ahead sets your mind at ease, and the small stream nearby provides a calm, quiet burbling. It's really the perfect spot to settle in until morning... perhaps a little too perfect.",
      "You see the shadow cast by a figure a fraction of a second too late. Salt, drawn in meticulous lines across the mossy ground, forms a perfect summoning sigil. With a wave of the caster's arm, the inscription alights, completing the planar request and binding you within the area.",
      "\"Mercenaries! You have crossed the demons! Such action is punishable by death!\" A melodramatic voice rings out, followed by a cackle. \"Let your final moments be borne of the chaos that consumes you!\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Explain that you've changed, and you mean the demons no harm.",
        "outcomes": [
          {
            "condition": "Reputation with The Sect is greater than 3",
            "narrative": [
              "The summoning sigil manifests a dozen terrifying demons. The caster calls to them in a guttural tongue, and, while you don't see the demons respond in any discernible way, he seems satisfied.",
              "\"They confirm your claims. You are free to go.\" The demons recede into the sigil, and the barrier drops. You still elect to choose a new place to camp."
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
              "\"We have borne witness to your transgressions. Now you will suffer our wrath!\" The fight drives you to the brink of exhaustion, mentally pleading for the pain to end. You finally drive your weapon into the last of the demons-the caster is conveniently nowhere to be found."
            ],
            "effects": [
              "Start next scenario with 2 damage",
              "Start next scenario with Wound",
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
        "prompt": "No use wasting words, it's time to cut these monsters down.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The fight starts in an instant, but lasts several minutes of grueling, life-threatening combat. By the end, you've nearly exhausted the tricks up your sleeve. Thankfully, your final adversary is as weakened as you are, and with a bit of coordination, you manage to end it. The sigil burns away and the barrier drops, but the caster is conveniently nowhere to be found. Crossing the demons may be hazardous to your health."
            ],
            "effects": [
              "Start next scenario with Wound",
              "Start next scenario with 1 discarded card(s)"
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
      "prompt": "Explain that you've changed, and you mean the demons no harm.",
      "outcomes": [
        {
          "condition": "Reputation with The Sect is greater than 3",
          "narrative": [
            "The summoning sigil manifests a dozen terrifying demons. The caster calls to them in a guttural tongue, and, while you don't see the demons respond in any discernible way, he seems satisfied.",
            "\"They confirm your claims. You are free to go.\" The demons recede into the sigil, and the barrier drops. You still elect to choose a new place to camp."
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
            "\"We have borne witness to your transgressions. Now you will suffer our wrath!\" The fight drives you to the brink of exhaustion, mentally pleading for the pain to end. You finally drive your weapon into the last of the demons-the caster is conveniently nowhere to be found."
          ],
          "effects": [
            "Start next scenario with 2 damage",
            "Start next scenario with Wound",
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
      "prompt": "No use wasting words, it's time to cut these monsters down.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The fight starts in an instant, but lasts several minutes of grueling, life-threatening combat. By the end, you've nearly exhausted the tricks up your sleeve. Thankfully, your final adversary is as weakened as you are, and with a bit of coordination, you manage to end it. The sigil burns away and the barrier drops, but the caster is conveniently nowhere to be found. Crossing the demons may be hazardous to your health."
          ],
          "effects": [
            "Start next scenario with Wound",
            "Start next scenario with 1 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "39": {
    "number": 39,
    "code": "RE-39",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "The mossy trail reveals clusters of bugs at regular intervals, spread out across the forest floor. They instinctively shy away as you approach, but among their numbers, you spot a few of the peculiar bugs that are so common within the Plagueherald.",
      "A Harrower can unwind the humanoid figure it typically presents as, stretching over a wide area. Its consciousness is likewise diluted, though, and approaching one in that state can be startling or rude. It looks like there's far too many bugs to be a Harrower, though..."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Call out to the bugs.",
        "outcomes": [
          {
            "condition": "Party has trait: Herald Of Xorn",
            "narrative": [
              "You address the sea of insects. Slowly, arduously, the army of tiny dots accumulate.",
              "A black ocean of chitin swells at your command. With a thought, you order their assistance, and they flood over you and your companions, bestowing the gift of Xorn."
            ],
            "effects": [
              "Each character adds POISON to all of their attacks performed during the first round of the next scenario",
              "Draw 1 extra battle goal(s) next scenario",
              "Start next scenario with Muddle"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "A wave of sticky black legs tear at you. You rush through to the other side, slapping at your body and hoping the pain subsides."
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
        "prompt": "Quietly walk through the thicket without alarming the insects.",
        "outcomes": [
          {
            "condition": "Party has trait: Nimble",
            "narrative": [
              "You quietly make your way through the forest, crushing a minimal number underfoot."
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
              "To your horror, the army of tiny dots swells into mounds of undulating limbs. They extend their appendages at you as you rush through, trying to hold your mouth shut lest they climb inside."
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
      }
    ],
    "optionA": {
      "prompt": "Call out to the bugs.",
      "outcomes": [
        {
          "condition": "Party has trait: Herald Of Xorn",
          "narrative": [
            "You address the sea of insects. Slowly, arduously, the army of tiny dots accumulate.",
            "A black ocean of chitin swells at your command. With a thought, you order their assistance, and they flood over you and your companions, bestowing the gift of Xorn."
          ],
          "effects": [
            "Each character adds POISON to all of their attacks performed during the first round of the next scenario",
            "Draw 1 extra battle goal(s) next scenario",
            "Start next scenario with Muddle"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "A wave of sticky black legs tear at you. You rush through to the other side, slapping at your body and hoping the pain subsides."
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
      "prompt": "Quietly walk through the thicket without alarming the insects.",
      "outcomes": [
        {
          "condition": "Party has trait: Nimble",
          "narrative": [
            "You quietly make your way through the forest, crushing a minimal number underfoot."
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
            "To your horror, the army of tiny dots swells into mounds of undulating limbs. They extend their appendages at you as you rush through, trying to hold your mouth shut lest they climb inside."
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
    }
  },
  "40": {
    "number": 40,
    "code": "RE-40",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "The road winds through a grove of trees, its saplings stretching skyward as the old growth gives much-needed comfort from the heavy sun. A lumberjack slams his axe deep into the bark of an elkwood tree, the sound ringing through the valley. A small log cabin is nearing completion, the roof partially erected. The Orchid takes a swig of water from a canteen as he watches you approach. He sums you up and rolls his eyes, chuckling.",
      "\"Mercenaries, right? I can't believe someone would pay to have you sorry saps do their bidding.\" He hefts his axe confidently. \"You wouldn't last a day out here if you actually had to work for a living. Go on, scurry off to whatever implausible scenario commands your attention today.\" He drops his voice, imitating the way you'd speak to a baby. \"I'm sure it's very important.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Insult the Orchid back.",
        "outcomes": [
          {
            "condition": "Party has trait: Persuasive or Educated",
            "narrative": [
              "You expertly comment at length about how he's trying to compensate with his physique, but you both know it isn't even that impressive. The Orchid sits on a stump, staring at the ground quietly until you depart."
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
              "This Orchid is well-trained in being a jerk. He interrupts and peppers you with insults until you leave."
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
      },
      {
        "label": "B",
        "prompt": "Challenge him to a logging competition",
        "outcomes": [
          {
            "condition": "Party has trait: Strong",
            "narrative": [
              "You lay into the trees with force borne of anger, and before long, you've cut down a sloppy pile of wood. Comparing it to the Orchid's, it's clear he's more skilled, but you win. \"Hmph, not bad, for city-folk.\""
            ],
            "effects": [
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
              "After ten minutes of effort, you finally concede defeat to the lumberjack, panting and exhausted. \"Not so easy, is it? Weak.\""
            ],
            "effects": [
              "Start next scenario with 2 discarded card(s)"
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
        "prompt": "Murder the Orchid and burn down his cabin.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "His chuckling ceases with a slow gurgle, your weapon piercing through his torso. You take a small delight in setting the cabin ablaze. It may not have been kind, but it was certainly deserved. One less antagonist in the world."
            ],
            "effects": [
              "Start next scenario with Strengthen",
              "Draw 1 extra battle goal(s) next scenario"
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
      "prompt": "Insult the Orchid back.",
      "outcomes": [
        {
          "condition": "Party has trait: Persuasive or Educated",
          "narrative": [
            "You expertly comment at length about how he's trying to compensate with his physique, but you both know it isn't even that impressive. The Orchid sits on a stump, staring at the ground quietly until you depart."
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
            "This Orchid is well-trained in being a jerk. He interrupts and peppers you with insults until you leave."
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
    },
    "optionB": {
      "prompt": "Challenge him to a logging competition",
      "outcomes": [
        {
          "condition": "Party has trait: Strong",
          "narrative": [
            "You lay into the trees with force borne of anger, and before long, you've cut down a sloppy pile of wood. Comparing it to the Orchid's, it's clear he's more skilled, but you win. \"Hmph, not bad, for city-folk.\""
          ],
          "effects": [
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
            "After ten minutes of effort, you finally concede defeat to the lumberjack, panting and exhausted. \"Not so easy, is it? Weak.\""
          ],
          "effects": [
            "Start next scenario with 2 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Murder the Orchid and burn down his cabin.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "His chuckling ceases with a slow gurgle, your weapon piercing through his torso. You take a small delight in setting the cabin ablaze. It may not have been kind, but it was certainly deserved. One less antagonist in the world."
          ],
          "effects": [
            "Start next scenario with Strengthen",
            "Draw 1 extra battle goal(s) next scenario"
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
