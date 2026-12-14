/**
 * Ex Cineribus — Gloomhaven 2nd Edition City Event Cards — Batch 05 (CE-81 to CE-100)
 *
 * Source: Merged & verified from Lurkars/gloomhavensecretariat
 *         (data/gh2e/events.json + data/gh2e/label/events/en.json)
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerCityEvents !== 'function') return;
  window.ExCineribusBooks.registerCityEvents({
  "81": {
    "number": 81,
    "code": "CE-81",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Hail, your Aesther friend, called you to her home in the Crooked Bone for an unexpected lecture. She scrawls a semi-circle of chalk on the dusty floor as she enters the second hour explaining the interconnectedness of the universe to you.",
      "\"...which means there are fifty-five known planes of this type. And each one has its own nexus in each of the other worlds. Get it?\" You do not, and much of the vocabulary is going over your head.",
      "\"So this?\" She holds up what looks like a standard pair of boots. \"This is a nexus. It's a physical link to another plane in our world. Took ages to find one. They could be anything. A ring, a green gem, a rock... anything. Anyway, this one's boots.\"",
      "She sets them in the middle of the chalk design she's stenciled, finally getting to the decision she summoned you for. \"If we destroy it, we close the doorway to another plane. Not a big deal for an Aesther to go around, but sure would stop most unwelcome visitors in their tracks.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Reducing opportunities for interplanar interlopers makes everyone safer: destroy the boots.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You join hands with Hail and follow her lead. To your surprise, the destruction of the nexus takes little more than linking hands, some scrawled chalk outlines, chanting incantations in a tongue you don't understand, and watching a pair of boots disintegrate into a sparkle of dust.",
              "\"Whew, I don't think we're going to miss access to a random plane of wind!\" She claps her hands, turning to other tasks. You can't help but feel a sense of dread-who benefits from making it harder for visitors to come to your plane?"
            ],
            "effects": [
              "Gain 3 Reputation with The Sect",
              "Aesther starts the next scenario with CURSE."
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
        "prompt": "Offer to keep the boots and personally guard the nexus instead.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Oh, you're no fun. Do you have any idea how long it took me to find these? So many mercenaries. Like, a lot of mercenaries. I even paid some of them in advance!\" She's losing you, but continues anyway.",
              "\"If someone else found our plane's nexus, they'd smash it in a heartbeat, let me tell you. Assuming they understand dimensional fragility and can channel a fulguration matrix. And good luck inventing those for another couple millennia, right?\" She laughs, then sees your blank stares. With a roll of her eyes she gives up. \"Sure, fine. Take 'em. See if I care.\""
            ],
            "effects": [
              "Gain Item 114"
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
      "prompt": "Reducing opportunities for interplanar interlopers makes everyone safer: destroy the boots.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You join hands with Hail and follow her lead. To your surprise, the destruction of the nexus takes little more than linking hands, some scrawled chalk outlines, chanting incantations in a tongue you don't understand, and watching a pair of boots disintegrate into a sparkle of dust.",
            "\"Whew, I don't think we're going to miss access to a random plane of wind!\" She claps her hands, turning to other tasks. You can't help but feel a sense of dread-who benefits from making it harder for visitors to come to your plane?"
          ],
          "effects": [
            "Gain 3 Reputation with The Sect",
            "Aesther starts the next scenario with CURSE."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Offer to keep the boots and personally guard the nexus instead.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Oh, you're no fun. Do you have any idea how long it took me to find these? So many mercenaries. Like, a lot of mercenaries. I even paid some of them in advance!\" She's losing you, but continues anyway.",
            "\"If someone else found our plane's nexus, they'd smash it in a heartbeat, let me tell you. Assuming they understand dimensional fragility and can channel a fulguration matrix. And good luck inventing those for another couple millennia, right?\" She laughs, then sees your blank stares. With a roll of her eyes she gives up. \"Sure, fine. Take 'em. See if I care.\""
          ],
          "effects": [
            "Gain Item 114"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "82": {
    "number": 82,
    "code": "CE-82",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The dock foreman hired you as protection while he breaks bad news to the gathered crowd of twenty dockworkers. \"I'm just gonna say it: I know I'm two weeks behind, but I don't have your money. Margins were tight, then we got stiffed on a job, and... there just isn't anything to pay you with!\"",
      "Seeing the angry looks on their faces, you wonder whether the fifteen gold you received up front is worth it. That's when you spot someone you recognize in the crowd: your old friend the Bruiser. They must be earning some side money working the incoming ships. A voice shouts from the back: \"What about those mercenaries? You had the money to pay them with the money you owe us?!\"",
      "The foreman stammers out a reply: \"There's no money, just some for necessary expenses-\"",
      "\"Protecting your hide from all of us is necessary, huh? I consider my own family pretty necessary!\" The dockworkers push forward to take their money in coin or blood. This is not going well."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Stand your ground and fight.",
        "outcomes": [
          {
            "condition": "Party has trait: Strong or Armored or Intimidating",
            "narrative": [
              "You stand your ground, and a few cracked jaws later, they've fallen back, still full of fire, but not willing to take a beating just to shout up-close. You get the foreman to safety, but not before locking eyes with the Bruiser, who could not look more furious at you."
            ],
            "effects": [
              "Lose 1 reputation with any one faction of your choice."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You try to hold off the swarming crowd, but it's to no avail. What hurts more than the physical pain, though, is you're almost certain you saw your old friend the Bruiser's fist coming your way. The blows come quickly, and when they've had their fill, you're left with a ringing in your ears. Your employer is bloody, but thankfully alive. You drag him to safety and vow not to cross the dockworkers again."
            ],
            "effects": [
              "Lose 1 reputation with any one faction of your choice.",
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
        "prompt": "Offer the dockworkers your earnings.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"See? Even your bodyguards know wrong when they see it!\" The dock foreman looks ashamed as you pass out the few coins you earned, but it's not enough. You reach into your own pocket to try to make the workers whole. The Bruiser approaches you with a sad smile. \"Thank you. It's not much, but it's the world to these people.\""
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
      "prompt": "Stand your ground and fight.",
      "outcomes": [
        {
          "condition": "Party has trait: Strong or Armored or Intimidating",
          "narrative": [
            "You stand your ground, and a few cracked jaws later, they've fallen back, still full of fire, but not willing to take a beating just to shout up-close. You get the foreman to safety, but not before locking eyes with the Bruiser, who could not look more furious at you."
          ],
          "effects": [
            "Lose 1 reputation with any one faction of your choice."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You try to hold off the swarming crowd, but it's to no avail. What hurts more than the physical pain, though, is you're almost certain you saw your old friend the Bruiser's fist coming your way. The blows come quickly, and when they've had their fill, you're left with a ringing in your ears. Your employer is bloody, but thankfully alive. You drag him to safety and vow not to cross the dockworkers again."
          ],
          "effects": [
            "Lose 1 reputation with any one faction of your choice.",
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
      "prompt": "Offer the dockworkers your earnings.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"See? Even your bodyguards know wrong when they see it!\" The dock foreman looks ashamed as you pass out the few coins you earned, but it's not enough. You reach into your own pocket to try to make the workers whole. The Bruiser approaches you with a sad smile. \"Thank you. It's not much, but it's the world to these people.\""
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
  "83": {
    "number": 83,
    "code": "CE-83",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Anticipating an enjoyable night of drinks at the Sleeping Lion, you enter the tavern to see a familiar Savvas sitting at your usual table. The Cragheart stands and extends both its arms.",
      "\"Ah, friends! So good to see you,\" it says. \"Sit, have a drink with me!\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Have a drink with the Cragheart.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "One drink turns into five, and five turns into even more. It is a great night of revelry at the Sleeping Lion. You see sadness in the Cragheart's eyes when you finally stand up to leave. It tells you it's been hard to find people to relate to since leaving the party and it thanks you for your continued friendship."
            ],
            "effects": [
              "Each character loses 5 gold"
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
        "prompt": "Encourage the Cragheart to move on with its life.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Not fitting in with its own kind or with a city of mostly humans, the Cragheart thought it could depend on a misfit group of mercenaries for friendship. It understands that its adventuring life is now in the past, though, and that it should go find a new place to belong. It sadly admits that it has no idea where that would be, but the Cragheart gets up and leaves the tavern nonetheless."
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
      "prompt": "Have a drink with the Cragheart.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "One drink turns into five, and five turns into even more. It is a great night of revelry at the Sleeping Lion. You see sadness in the Cragheart's eyes when you finally stand up to leave. It tells you it's been hard to find people to relate to since leaving the party and it thanks you for your continued friendship."
          ],
          "effects": [
            "Each character loses 5 gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Encourage the Cragheart to move on with its life.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Not fitting in with its own kind or with a city of mostly humans, the Cragheart thought it could depend on a misfit group of mercenaries for friendship. It understands that its adventuring life is now in the past, though, and that it should go find a new place to belong. It sadly admits that it has no idea where that would be, but the Cragheart gets up and leaves the tavern nonetheless."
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
  "84": {
    "number": 84,
    "code": "CE-84",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Food has just arrived at your table when a familiar face walks into the Sleeping Lion. It's none other than your old friend the Cragheart, albeit with a handsome-looking cape and boots that show hardworking wear.",
      "Your old friend doesn't notice you at your usual table, and it takes some effort to get its attention. It squints its eyes at you, processing your presence for a moment before the spark of recognition hits.",
      "\"Friends! I didn't see you there. It has been too long!\" The Cragheart greets each of you with a confident smile. Over the next few hours, you share stories of your own adventures, winding down the evening as you used to. You learn that the Cragheart has traveled extensively in its retirement-even further than your travels together. Eventually, though, the sun starts streaming through the tavern's curtains. There's only time for a few final words."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Thank the Cragheart for its time in your party.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You take your last few minutes together to thank the Cragheart for its contributions to your mercenary party, and remind it that it always has a home with you if it needs it. It smiles a smile that makes clear it's appreciative, but that chapter is closed.",
              "\"Oh, that reminds me. I did find something that made me think of you. Perhaps it's of some use?\""
            ],
            "effects": [
              "Gain Item 012",
              "Add Road Event R-57 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-57"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Ask the Cragheart to regale you with one more story from its time abroad.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"There is actually something I thought could be of use to you: I met a very old, very odd woman in an forest up north. She wouldn't speak, but she had a way about her. Necklace made of bark, if I recall. If you ever encounter her, treat her with respect-if I were you, I'd just lay down my weapons, to be frank. I think that would work out well for you.\" There's a smile, but it doesn't elaborate."
            ],
            "effects": [
              "Add Road Event R-57 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-57"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Thank the Cragheart for its time in your party.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You take your last few minutes together to thank the Cragheart for its contributions to your mercenary party, and remind it that it always has a home with you if it needs it. It smiles a smile that makes clear it's appreciative, but that chapter is closed.",
            "\"Oh, that reminds me. I did find something that made me think of you. Perhaps it's of some use?\""
          ],
          "effects": [
            "Gain Item 012",
            "Add Road Event R-57 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-57"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Ask the Cragheart to regale you with one more story from its time abroad.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"There is actually something I thought could be of use to you: I met a very old, very odd woman in an forest up north. She wouldn't speak, but she had a way about her. Necklace made of bark, if I recall. If you ever encounter her, treat her with respect-if I were you, I'd just lay down my weapons, to be frank. I think that would work out well for you.\" There's a smile, but it doesn't elaborate."
          ],
          "effects": [
            "Add Road Event R-57 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-57"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "85": {
    "number": 85,
    "code": "CE-85",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You're just settling into bed when the door to your room is blown clear off the hinges. You brush the splinters off your clothes and watch in horror as a rift opens where your doorway should be, gushing waves of brackish water into your room. Amidst the torrent, out flies a scepter with enough force to embed itself into the opposite wall. Wait, is that-",
      "Blood, rubble, and terrifying eye stalks flash into view through the fissure. Then a familiar hand springs out: it's the Soultether's! It reaches frantically for any kind of purchase, but before they can pull themselves through to the safety of the room, a tremendous claw slices through their torso. The Soultether hollers out in pain, then locks eyes with you. \"DESTROY THE SCEPTER!\" they scream as the rift snaps back shut. The Soultether's severed hand remains on your side of the portal.",
      "You feel their connection to you shatter. The Soultether is dead."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Respect the Soultether's dying wish and destroy their scepter.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "It takes all of you in unison to exert enough force to snap the arcane scepter, but when you do, the energy released throws you to your knees. You don't know why your old friend had to die to protect it, but you will honor their wishes. Somehow, you hope they see your deed and find peace."
            ],
            "effects": [
              "Start next scenario with Bless",
              "Lock scenario 94"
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
        "prompt": "Something this powerful should be wielded for good, no matter the cost. Keep the scepter intact.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Even when they were still alive, you didn't always see eye-to-eye with the Soultether. You know that you have the strength to protect this staff, and you can put it to better use than being another discarded thing tossed aside. You will use it in their honor."
            ],
            "effects": [
              "Start next scenario with Curse",
              "Gain Item 139",
              "Lock scenario 94"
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
      "prompt": "Respect the Soultether's dying wish and destroy their scepter.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "It takes all of you in unison to exert enough force to snap the arcane scepter, but when you do, the energy released throws you to your knees. You don't know why your old friend had to die to protect it, but you will honor their wishes. Somehow, you hope they see your deed and find peace."
          ],
          "effects": [
            "Start next scenario with Bless",
            "Lock scenario 94"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Something this powerful should be wielded for good, no matter the cost. Keep the scepter intact.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Even when they were still alive, you didn't always see eye-to-eye with the Soultether. You know that you have the strength to protect this staff, and you can put it to better use than being another discarded thing tossed aside. You will use it in their honor."
          ],
          "effects": [
            "Start next scenario with Curse",
            "Gain Item 139",
            "Lock scenario 94"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "86": {
    "number": 86,
    "code": "CE-86",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "It's been some time since you last saw your friend the Mindthief, and you take a trip down to the Old Docks to the forwarding address they left behind. A knock on the door reveals an unconcerned-looking Vermling that introduces himself as Two-Tailed Taz.",
      "\"Oh, that was your friend? Passed away. Poof. Gone.\" The Vermling makes a snapping noise with his jaw to emphasize the point. Still somewhat shocked, you press for details.",
      "\"Don't drink the water, not since Roland. Don't eat the rats, either. Same reason. Last of their litter. Very old. Old. Old! Dead now.\" Lost in thought, the Vermling rubs his teeth together, producing a sharp squeaking sound. Suddenly, he darts back inside the home and drags out a ratty-looking garment you recognize. \"Oh, they left this for you. Right, right. All they had, sorry it wasn't more.\" With the message relayed, he nods to himself.",
      "You look at the flea-bitten shawl your friend used to wear. It feels small in your hands.",
      "Gain Flea-Bitten Shawl (Item 137)"
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Say a few words for your fallen friend.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You try to reminisce with the Vermling about the Mindthief, but he's having none of it. \"Very sad. Droopy bones. Face like ooze, very sad.\" He pulls at his eye while frowning to demonstrate. \"So dead.\" After a few minutes, he excuses himself to check on some Black Imp stew he has cooking and forgets to return. You take the shawl and head to the Sleeping Lion to find other ways past your pain."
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
        "prompt": "Doubt the Vermling's story.",
        "outcomes": [
          {
            "condition": "Party has trait: Intimidating",
            "narrative": [
              "You growl at the Vermling, pressing the issue. \"Fine, fine! They also left you some small money. No big deal, I would give. I give!\""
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
              "You start to question the Vermling's retelling, but he loses interest in your interrogation. \"I see why they retired. Very see. You boring.\" He shuts the door."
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
      "prompt": "Say a few words for your fallen friend.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You try to reminisce with the Vermling about the Mindthief, but he's having none of it. \"Very sad. Droopy bones. Face like ooze, very sad.\" He pulls at his eye while frowning to demonstrate. \"So dead.\" After a few minutes, he excuses himself to check on some Black Imp stew he has cooking and forgets to return. You take the shawl and head to the Sleeping Lion to find other ways past your pain."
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
      "prompt": "Doubt the Vermling's story.",
      "outcomes": [
        {
          "condition": "Party has trait: Intimidating",
          "narrative": [
            "You growl at the Vermling, pressing the issue. \"Fine, fine! They also left you some small money. No big deal, I would give. I give!\""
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
            "You start to question the Vermling's retelling, but he loses interest in your interrogation. \"I see why they retired. Very see. You boring.\" He shuts the door."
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
  "87": {
    "number": 87,
    "code": "CE-87",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"You look surprised to see me.\" Your old friend the Mindthief starts walking beside you through the Sinking Market. \"Not dead yet, don't worry. And if you hear otherwise from Two-Tailed Taz, know he's a liar.\"",
      "Your old friend seems right at home walking and talking with you, and for a moment, it feels like they never left.",
      "\"There are good Vermlings and bad Vermlings. Some bad Vermlings are killing villagers in the Hook Coast.\" The Vermling stops, looking you squarely in the eye. \"Bad Vermlings are bad for all Vermlings. My adventuring days are over, but someone needs to help the villagers build defenses and learn to take care of themselves.\"",
      "It's quickly becoming clear the Mindthief thinks that someone is you."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to help the villagers of the Hook Coast.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"The Vermlings have had success, so they'll return for more. Get there as soon as you can.\" Your old friend takes a long breath, then smiles. \"It was good seeing you-stay safe.\""
            ],
            "effects": [
              "Start next scenario with Strengthen",
              "Unlock Scenario 93"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              93
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Friend or not, demand payment for the trouble.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You start to ask for payment, then remember that you don't actually need payment to help your old friend. If it's important to the Mindthief, it's important to you, and you would kindly help them whenever they ask. The Mindthief gives a knowing smile and you can't help but feel like you've forgotten something. No matter.",
              "\"The Vermlings have had success, so they'll return for more. Get there as soon as you can. No need to report back, I know you'll take care of it.\""
            ],
            "effects": [
              "Unlock Scenario 93"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              93
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Agree to help the villagers of the Hook Coast.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"The Vermlings have had success, so they'll return for more. Get there as soon as you can.\" Your old friend takes a long breath, then smiles. \"It was good seeing you-stay safe.\""
          ],
          "effects": [
            "Start next scenario with Strengthen",
            "Unlock Scenario 93"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            93
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Friend or not, demand payment for the trouble.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You start to ask for payment, then remember that you don't actually need payment to help your old friend. If it's important to the Mindthief, it's important to you, and you would kindly help them whenever they ask. The Mindthief gives a knowing smile and you can't help but feel like you've forgotten something. No matter.",
            "\"The Vermlings have had success, so they'll return for more. Get there as soon as you can. No need to report back, I know you'll take care of it.\""
          ],
          "effects": [
            "Unlock Scenario 93"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            93
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "88": {
    "number": 88,
    "code": "CE-88",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Slumped outside the Sleeping Lion, you find your old friend the Nightshroud. Surprised to see them-for several reasons-you ask what's the matter.",
      "\"Normally, I am not-here, but here. Lately, I've been not-here, and not-here.\" The words spill out, not entirely sensical. \"When my mind and my body are both present, I understand things. When they are out of sync, it is more difficult. To think.\"",
      "The Nightshroud stands, a bit uneasy on their own legs. With a concerned look down to their hands they vanish, reappearing behind you. They continue, having not noticed the change.",
      "\"Am I thread? I fear I am unwound.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Encourage the Nightshroud to anchor itself to this plane.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"You are true friends. You are the anchor. I will not journey with you, but I will excise evil from this place in the shadows where you cannot.\"",
              "The Nightshroud draws themselves to full height. You notice that, compared to a moment ago, they are a more healthy-looking opaque. Without additional ceremony, the Nightshroud vanishes in a twist of smoke."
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
        "prompt": "Encourage the Nightshroud to let itself drift to other planes.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"I had purpose here. The draw was a life raft... but my purpose has concluded. I will not cling to that which has ended. A parting gift, then.\"",
              "The Nightshroud touches your forehead, and you feel your mind tear for an instant. The dull thud lingers, but you feel something where there was nothing before. Without additional ceremony, the Nightshroud vanishes in a twist of smoke."
            ],
            "effects": [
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
      "prompt": "Encourage the Nightshroud to anchor itself to this plane.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"You are true friends. You are the anchor. I will not journey with you, but I will excise evil from this place in the shadows where you cannot.\"",
            "The Nightshroud draws themselves to full height. You notice that, compared to a moment ago, they are a more healthy-looking opaque. Without additional ceremony, the Nightshroud vanishes in a twist of smoke."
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
      "prompt": "Encourage the Nightshroud to let itself drift to other planes.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"I had purpose here. The draw was a life raft... but my purpose has concluded. I will not cling to that which has ended. A parting gift, then.\"",
            "The Nightshroud touches your forehead, and you feel your mind tear for an instant. The dull thud lingers, but you feel something where there was nothing before. Without additional ceremony, the Nightshroud vanishes in a twist of smoke."
          ],
          "effects": [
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
  "89": {
    "number": 89,
    "code": "CE-89",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "\"Stay back, it's likely to jump to others!\" A man clutches at his stomach, boils spreading over his body. He takes a few faltering steps before dropping to the ground, dead. The town guard is holding back a growing crowd, fearful themselves to approach.",
      "A citizen whispers something in the ear of a guard, pointing in your direction. He steps up to you with a concerned look. \"I hear you used to travel with a Harrower. One who would kill like this. That true?\"",
      "You stammer a reply, but he's heard enough. \"I hear your friend was the last to talk to that man. None of us are going near that-you're going to clean this up yourselves. Standard wage for the body removal, but this is on you.\"",
      "Another lingering gift from the Plagueherald."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Protect yourself as best you can and remove the body.",
        "outcomes": [
          {
            "condition": "Party has trait: Immunity",
            "narrative": [
              "You can't imagine any graveyard would accept it, so you make your way to the Void: the silent field of black sand in the middle of Gloomhaven that functions as a garbage dump for anyone that wants to dispose of something permanently. You toss the corpse in and watch it disintegrate.",
              "You wish this was the first time you've encountered the Plagueherald's mess. Brushing off the fragments of black dust that landed on your clothes, you make your way over to the guard to collect the disposal payment."
            ],
            "effects": [
              "Gain 10 collective gold",
              "Add City Event C-90 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-90"
              }
            ],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You can't imagine any graveyard would accept it, so you make your way to the Void: the silent field of black sand in the middle of Gloomhaven that functions as a garbage dump for anyone that wants to dispose of something permanently. You toss the corpse in and watch it disintegrate.",
              "You collect the payment for the corpse removal from the guard and head back to your room, perspiration seeping into your clothes as your skin bubbles. Several days later you still feel sick and curse the Plagueherald for their involvement."
            ],
            "effects": [
              "Gain 10 collective gold",
              "Start next scenario with Poison",
              "Gain 'Immunity' trait"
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
        "prompt": "This isn't your mess-refuse to help the guards.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Having witnessed the effects, you're not about to mess with whatever horrific disease the Plagueherald inflicted on that man. The guards curse you for leaving them to deal with it themselves."
            ],
            "effects": [
              "Lose 2 Reputation with The Military"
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
      "prompt": "Protect yourself as best you can and remove the body.",
      "outcomes": [
        {
          "condition": "Party has trait: Immunity",
          "narrative": [
            "You can't imagine any graveyard would accept it, so you make your way to the Void: the silent field of black sand in the middle of Gloomhaven that functions as a garbage dump for anyone that wants to dispose of something permanently. You toss the corpse in and watch it disintegrate.",
            "You wish this was the first time you've encountered the Plagueherald's mess. Brushing off the fragments of black dust that landed on your clothes, you make your way over to the guard to collect the disposal payment."
          ],
          "effects": [
            "Gain 10 collective gold",
            "Add City Event C-90 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-90"
            }
          ],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You can't imagine any graveyard would accept it, so you make your way to the Void: the silent field of black sand in the middle of Gloomhaven that functions as a garbage dump for anyone that wants to dispose of something permanently. You toss the corpse in and watch it disintegrate.",
            "You collect the payment for the corpse removal from the guard and head back to your room, perspiration seeping into your clothes as your skin bubbles. Several days later you still feel sick and curse the Plagueherald for their involvement."
          ],
          "effects": [
            "Gain 10 collective gold",
            "Start next scenario with Poison",
            "Gain 'Immunity' trait"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "This isn't your mess-refuse to help the guards.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Having witnessed the effects, you're not about to mess with whatever horrific disease the Plagueherald inflicted on that man. The guards curse you for leaving them to deal with it themselves."
          ],
          "effects": [
            "Lose 2 Reputation with The Military"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "90": {
    "number": 90,
    "code": "CE-90",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "The rumors are true: a pox is spreading through Gloomhaven, affecting anyone foolish to wander the streets after dark.",
      "You're stepping out of the Sleeping Lion when you see it: a Harrower in a ragged cloak holding a man down in an alley as its swarm spreads out and consumes him. The man's screams are muffled as the insects skitter down his throat, depositing their sticky-sweet infection across his insides.",
      "Killing monsters and demons is one thing, but the Plagueherald shouldn't be preying on people in the city. You approach it, intent on stopping its attack."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Calmly explain the situation to the Plagueherald, imploring it to move on.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "With the man dead at its feet, the Plagueherald makes a chittering sound that sounds almost like laughing. \"You cannot see it, but this city needs to be cleansed. You will see, and you will thank me.\" At this, the Plagueherald bursts out into a massive swarm of insects and flies up into the sky. The deaths continue, and new rumors start about how you are associated with the killer."
            ],
            "effects": [
              "Lose 1 reputation with any one faction of your choice.",
              "Remove City Event C-89 and Road Event R-72 from the game"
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
        "prompt": "Enough is enough-you'll need to exterminate your old friend.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The Plagueherald recoils at your attack, falling to the ground in a puddle of insects. \"But... the cleansing... the city isn't ready...\" You can't help but feel sorry at the sight of how far your friend has gone.",
              "It chitters in disappointment, \"...You will be responsible when the Harbinger comes...\" The mass of bugs suddenly lurches spasmodically in on itself, finally relaxing. You kick the remainder apart with the toe of your boot, but there's nothing but curled up insect husks."
            ],
            "effects": [
              "Gain 1 Prosperity",
              "None: []",
              "Remove City Event C-89 and Road Event R-72 from the game"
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
      "prompt": "Calmly explain the situation to the Plagueherald, imploring it to move on.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "With the man dead at its feet, the Plagueherald makes a chittering sound that sounds almost like laughing. \"You cannot see it, but this city needs to be cleansed. You will see, and you will thank me.\" At this, the Plagueherald bursts out into a massive swarm of insects and flies up into the sky. The deaths continue, and new rumors start about how you are associated with the killer."
          ],
          "effects": [
            "Lose 1 reputation with any one faction of your choice.",
            "Remove City Event C-89 and Road Event R-72 from the game"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Enough is enough-you'll need to exterminate your old friend.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The Plagueherald recoils at your attack, falling to the ground in a puddle of insects. \"But... the cleansing... the city isn't ready...\" You can't help but feel sorry at the sight of how far your friend has gone.",
            "It chitters in disappointment, \"...You will be responsible when the Harbinger comes...\" The mass of bugs suddenly lurches spasmodically in on itself, finally relaxing. You kick the remainder apart with the toe of your boot, but there's nothing but curled up insect husks."
          ],
          "effects": [
            "Gain 1 Prosperity",
            "None: []",
            "Remove City Event C-89 and Road Event R-72 from the game"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "91": {
    "number": 91,
    "code": "CE-91",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You catch sight of your old mercenary companion, the Quartermaster, pulling a wagon through town. Piled high are weapons, armor, and all manner of trinkets, all held down with series of expertly-tied ropes. They're delighted to see you.",
      "\"Hello friends! Just finished acquiring these in the Sinking Market. Lots of good deals on second-hand goods today. With a bit of repair and polish, I'll be able to sell them good as new. Probably priced a bit higher than new, actually. Not much is out there... People are getting concerned with the stability of the city, thanks to all the politics. Hoarding.\" They wipe the sweat from their brow, and are just about to push on when they turn back to you.",
      "\"Say, you wouldn't have anything you're not using anymore, would you? I'd be happy to buy it from you, full price.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Sell the Quartermaster some of your equipment at face value.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"I know the condition you keep your equipment in, but still-a shortage is a shortage. What've you got?\""
            ],
            "effects": [
              "You may immediately sell any number of items for their full price."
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
        "prompt": "Ask to purchase some of the used equipment before it gets resold.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You pick through the Quartermaster's cart, trying on various pieces of armor and testing the heft of the weapons. Perhaps some of this is suitable for use in the field."
            ],
            "effects": [
              "Each character may purchase one item from the available supply at half price."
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
      "prompt": "Sell the Quartermaster some of your equipment at face value.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"I know the condition you keep your equipment in, but still-a shortage is a shortage. What've you got?\""
          ],
          "effects": [
            "You may immediately sell any number of items for their full price."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Ask to purchase some of the used equipment before it gets resold.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You pick through the Quartermaster's cart, trying on various pieces of armor and testing the heft of the weapons. Perhaps some of this is suitable for use in the field."
          ],
          "effects": [
            "Each character may purchase one item from the available supply at half price."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "92": {
    "number": 92,
    "code": "CE-92",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Your old friend the Sawbones sits down at your usual table at the Sleeping Lion and immediately launches into recounting recent adventures.",
      "\"I miss working with you all, of course. I felt like I always had steady work and steady income, which was nice. I had a bit of a rough patch a few weeks ago, but it was fine: my friend Bonecruncher lent me some money.\"",
      "Oh no. Bonecruncher, the notorious loan shark? The Sawbones sees the look on your faces and meets it with an eye roll. \"Don't worry about it, it's not some big racket like everyone makes it out to be. I don't even have to pay it all back at once-just a little bit of interest every now and then. He explained everything, I'll have it paid back in no time at all.\"",
      "Before you can object, the Sawbones reaches into his satchel. \"Besides, I got you all some nice gifts, since I've got more room in my finances now!\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Accept a generous gift from your old friend.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "It's a gift you couldn't have picked better yourself. You're closing out the night when you're approached by a hulking Savvas that introduces itself as an employee of Bonecruncher's.",
              "\"Sharing, eh? I'll let Bonecruncher know you're an additional guarantor of your friend's debt.\" The mountain of rock smiles. \"I'm sure it won't come to that, though.\""
            ],
            "effects": [
              "Each character may gain one item from the available supply that costs 25 gold or less.",
              "Gain 'Indebted' trait",
              "Add City Event C-38 to the deck",
              "Add City Event C-44 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-38"
              },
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
        "prompt": "Pay off the Sawbones' debt with Bonecruncher immediately.",
        "outcomes": [
          {
            "condition": "Pay 100 collective gold",
            "narrative": [
              "Bonecruncher chuckles and happily accepts payment. Still, the Sawbones doesn't seem to appreciate the dire fate you avoided for them. \"I could've covered it, probably.\""
            ],
            "effects": [
              "Remove City Event C-44 from the game"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "When you hear just how much the Sawbones owes, your eyes widen. You attempt to negotiate with Bonecruncher, who just chuckles. \"I'll tell you what: since you seem to care about this friend of yours, in the event the doc isn't able to pay the interest, I'll come find you instead of breaking their legs off. Seems like a good deal for your friend.\""
            ],
            "effects": [
              "Gain 'Indebted' trait",
              "Add City Event C-38 to the deck",
              "Add City Event C-44 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-38"
              },
              {
                "deck": "city",
                "code": "C-44"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Accept a generous gift from your old friend.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "It's a gift you couldn't have picked better yourself. You're closing out the night when you're approached by a hulking Savvas that introduces itself as an employee of Bonecruncher's.",
            "\"Sharing, eh? I'll let Bonecruncher know you're an additional guarantor of your friend's debt.\" The mountain of rock smiles. \"I'm sure it won't come to that, though.\""
          ],
          "effects": [
            "Each character may gain one item from the available supply that costs 25 gold or less.",
            "Gain 'Indebted' trait",
            "Add City Event C-38 to the deck",
            "Add City Event C-44 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-38"
            },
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
      "prompt": "Pay off the Sawbones' debt with Bonecruncher immediately.",
      "outcomes": [
        {
          "condition": "Pay 100 collective gold",
          "narrative": [
            "Bonecruncher chuckles and happily accepts payment. Still, the Sawbones doesn't seem to appreciate the dire fate you avoided for them. \"I could've covered it, probably.\""
          ],
          "effects": [
            "Remove City Event C-44 from the game"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "When you hear just how much the Sawbones owes, your eyes widen. You attempt to negotiate with Bonecruncher, who just chuckles. \"I'll tell you what: since you seem to care about this friend of yours, in the event the doc isn't able to pay the interest, I'll come find you instead of breaking their legs off. Seems like a good deal for your friend.\""
          ],
          "effects": [
            "Gain 'Indebted' trait",
            "Add City Event C-38 to the deck",
            "Add City Event C-44 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-38"
            },
            {
              "deck": "city",
              "code": "C-44"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "93": {
    "number": 93,
    "code": "CE-93",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Your old friend the Sawbones slides into your usual table at the Sleeping Lion, exhausted from a long day helping heal the unfortunate at the Temple of the Great Oak.",
      "\"I got to use the old saw today, so that was nice.\" The Sawbones trails off, clearly thinking about better times. Finally, they snap back to it, asking you the question they've been considering for some time.",
      "\"What would you think if I... stopped being a healer. I've accomplished my dreams, but now I just feel... stuck, I guess.\" The Sawbones refuses to make eye contact, staring down at the bar top. \"I know I'm helping at the Temple, and they really need the skills I have. But I just can't help wanting something more.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Remind the Sawbones how important their work is.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You know how many people have been helped by the Sawbones, and it doesn't take much to brighten their spirits.",
              "\"You're right, I know I'm doing the right thing. And it's not the end of the road, right? I can contribute to Gloomhaven and still choose a new path someday in the future.\""
            ],
            "effects": [
              "Gain 1 Prosperity"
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
        "prompt": "Encourage the Sawbones to pursue a new dream.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You can see it in your old friend's face: they'll never be truly happy unless they scratch that wanderlust. If anything, it looks like they're asking for permission to do what they refuse to admit to themselves.",
              "\"You really think it'll be okay? I've given so much to this city, I just feel like it's time I did something for me, for a change.\" You tell them you'll support them no matter what, and the Sawbones looks like a weight has been lifted off them. \"You're right! I deserve to be happy!\""
            ],
            "effects": [
              "Add City Event C-92 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-92"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Remind the Sawbones how important their work is.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You know how many people have been helped by the Sawbones, and it doesn't take much to brighten their spirits.",
            "\"You're right, I know I'm doing the right thing. And it's not the end of the road, right? I can contribute to Gloomhaven and still choose a new path someday in the future.\""
          ],
          "effects": [
            "Gain 1 Prosperity"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Encourage the Sawbones to pursue a new dream.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You can see it in your old friend's face: they'll never be truly happy unless they scratch that wanderlust. If anything, it looks like they're asking for permission to do what they refuse to admit to themselves.",
            "\"You really think it'll be okay? I've given so much to this city, I just feel like it's time I did something for me, for a change.\" You tell them you'll support them no matter what, and the Sawbones looks like a weight has been lifted off them. \"You're right! I deserve to be happy!\""
          ],
          "effects": [
            "Add City Event C-92 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-92"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "94": {
    "number": 94,
    "code": "CE-94",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "It's performance night at the Brown Door, a seedy bar across town. You're in attendance to root on your old friend the Soothsinger, who is competing in this evening's battle of the bands. A drummer makes a lot of noise, singers croon at the crowd, and melodies grace the stage. Each are met with various levels of enthusiasm from the audience, and it's quickly apparent who the top contenders are.",
      "Waiting to go on stage next is Basseloff, a pretentious Quatryl bard who styles himself \"the greatest in the world.\" You're standing nearby as he tunes his lute with meticulous precision, plucking each string and warbling to the frequency. It is obnoxious, and you can't help but feel sorry for the singer onstage who must be able to hear it.",
      "As the prior act is drawing to a close, a group of fans see Basseloff and swarm, much to his apparent delight. In the chaos, Basseloff sets down his lute, just within arms-reach of you."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Quickly untune the lute.",
        "outcomes": [
          {
            "condition": "Party has trait: Nimble",
            "narrative": [
              "You quickly scramble the lute's pegs before anyone notices. Basseloff takes to the stage, and the change causes enough of a stumble to impact his scores with the judges."
            ],
            "effects": [
              "Start next scenario with Strengthen",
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
              "You attempt to grab the lute, but a groupie quickly points you out. Before long, the crowd has turned against you, and you catch the eye of the Soothsinger as you're being carted off-they look exceptionally disappointed you didn't believe they could win without your \"help\"."
            ],
            "effects": [
              "Start next scenario with Curse"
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
        "prompt": "The Soothsinger is good enough to win the contest without foul play.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You know the Soothsinger's ability and would put them up against any challenger. Basseloff gave a fine performance, but the real entertainment begins when the Soothsinger takes the stage.",
              "They're a commanding presence and launch directly into a power ballad. Suddenly, they change tempo into a bewildering instrumental, followed by intensifying amplitude and a grand finale that is a truly captivating performance. Your friend walks off triumphant from the contest. The judges cheer, screaming, \"Truly, Gloomhaven has proven it is a hub of great music!\""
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
      "prompt": "Quickly untune the lute.",
      "outcomes": [
        {
          "condition": "Party has trait: Nimble",
          "narrative": [
            "You quickly scramble the lute's pegs before anyone notices. Basseloff takes to the stage, and the change causes enough of a stumble to impact his scores with the judges."
          ],
          "effects": [
            "Start next scenario with Strengthen",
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
            "You attempt to grab the lute, but a groupie quickly points you out. Before long, the crowd has turned against you, and you catch the eye of the Soothsinger as you're being carted off-they look exceptionally disappointed you didn't believe they could win without your \"help\"."
          ],
          "effects": [
            "Start next scenario with Curse"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "The Soothsinger is good enough to win the contest without foul play.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You know the Soothsinger's ability and would put them up against any challenger. Basseloff gave a fine performance, but the real entertainment begins when the Soothsinger takes the stage.",
            "They're a commanding presence and launch directly into a power ballad. Suddenly, they change tempo into a bewildering instrumental, followed by intensifying amplitude and a grand finale that is a truly captivating performance. Your friend walks off triumphant from the contest. The judges cheer, screaming, \"Truly, Gloomhaven has proven it is a hub of great music!\""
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
  "95": {
    "number": 95,
    "code": "CE-95",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "In the very early morning, you are awakened by a knock at your door. Standing behind it is a giant, dirty Inox wearing a leather apron.",
      "\"Oh, uh... ahem,\" he coughs. \"Sorry, I was looking for an Orchid friend of mine. They used to help me on occasion with my forge. I thought this was the right room. Sorry, it's just their control over fire was astounding, and I paid them well for assistance in completing some of my specialty work. Just can't get the fires stoked the same way without a bit of that, er...\" he waves his hands in a fashion similar to what your old friend the Spellweaver would do, \"...that.\"",
      "He scratches his head. \"Guess that's not an option any more. You wouldn't happen to know where I could find someone that could help me in their absence, would you?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Offer to help the blacksmith yourself.",
        "outcomes": [
          {
            "condition": "Party has trait: Arcane",
            "narrative": [
              "Despite the early hour, you head down to the Inox's forge and get an incredibly strong fire going for him so he can complete his order. He seems very pleased at your proficiency."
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
              "The Inox is completely dumbfounded when you walk all the way down to his forge, then proceed to exhibit zero aptitude at manipulating or controlling elemental energies. \"Thanks for, uh... nothing, I guess.\""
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
        "prompt": "Offer to summon a demon to stoke the flames.",
        "outcomes": [
          {
            "condition": "Reputation with The Sect is greater than 9",
            "narrative": [
              "You inscribe a circle in ash at the base of the forge, and with a commanding boom, a Flame Demon appears before you. The Flame Demon obliges by producing gouts of fire as needed to support the Inox's work throughout the morning. When the task is complete, you thank the demon for its service, dismissing it back to the ether."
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
              "You attempt to summon a demon, but something has gone terribly awry. The Inox looks on in horror as his workshop is ravaged by the elements-it's clear the demons aren't interested in helping your cause. You apologize and sheepishly excuse yourself, leaving the Inox to clean up the mess."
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
      }
    ],
    "optionA": {
      "prompt": "Offer to help the blacksmith yourself.",
      "outcomes": [
        {
          "condition": "Party has trait: Arcane",
          "narrative": [
            "Despite the early hour, you head down to the Inox's forge and get an incredibly strong fire going for him so he can complete his order. He seems very pleased at your proficiency."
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
            "The Inox is completely dumbfounded when you walk all the way down to his forge, then proceed to exhibit zero aptitude at manipulating or controlling elemental energies. \"Thanks for, uh... nothing, I guess.\""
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
      "prompt": "Offer to summon a demon to stoke the flames.",
      "outcomes": [
        {
          "condition": "Reputation with The Sect is greater than 9",
          "narrative": [
            "You inscribe a circle in ash at the base of the forge, and with a commanding boom, a Flame Demon appears before you. The Flame Demon obliges by producing gouts of fire as needed to support the Inox's work throughout the morning. When the task is complete, you thank the demon for its service, dismissing it back to the ether."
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
            "You attempt to summon a demon, but something has gone terribly awry. The Inox looks on in horror as his workshop is ravaged by the elements-it's clear the demons aren't interested in helping your cause. You apologize and sheepishly excuse yourself, leaving the Inox to clean up the mess."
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
    }
  },
  "96": {
    "number": 96,
    "code": "CE-96",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You've arrived at a cordoned-off area in the Temple of the Great Oak, beside the tree itself. In shining, polished armor before you is your old companion the Sunkeeper. \"Thank you for coming. There is a tear in the Oak, and I fear it is beyond me to repair on my own.\"",
      "Shielded from public view by a black curtain, a waist-high gash runs up the tree, revealing past the bark. Inside, the wood looks warm, vulnerable but comforting. You step closer and almost feel you sense a slow heartbeat-",
      "The Sunkeeper puts a hand on your shoulder. \"Be not enticed, we have work at hand. Normally, this is a secret task for several Sunkeepers working in concert, but all save myself are away on pressing business. The injury must be mended-either through care, or through cauterization. Which would be most comfortable to your skills?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Use magic to attempt to repair the Great Oak's injury.",
        "outcomes": [
          {
            "condition": "Party has trait: Arcane",
            "narrative": [
              "The Sunkeeper begins reciting long, elegant words you have not heard them use before in an unfamiliar tongue. You apply yourself to weaving energies, stitching the threads of bark like a costume over the tree. \"Thank you, friends. Enjoy its blessings-and remember, speak of this to no one.\""
            ],
            "effects": [
              "Start next scenario with Bless"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "The Sunkeeper enters a trancelike state, speaking words of unknown origin. You see sunlight exit their hands, drifting over the surface of the bark and weaving it back together. You try to provide support through sheer force of will, but before the gash seals, the Sunkeeper falls to the ground, exhausted. \"We'll leave it sealed off for now, and I'll return when I've recuperated. Thank you.\""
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
        "prompt": "Cauterize the damaged portion of the tree.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You wait until midday when the sun is highest to give the tree the most energy. Rumor has it that boughs of the Great Oak refuse to burn, but it seems that the Oak supports your decision today and the kindling you pack into the wound rapidly catches light. You stoke the fire for a few hours, and when you clear off the charcoal, you find the gash has been successfully sealed off."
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
      }
    ],
    "optionA": {
      "prompt": "Use magic to attempt to repair the Great Oak's injury.",
      "outcomes": [
        {
          "condition": "Party has trait: Arcane",
          "narrative": [
            "The Sunkeeper begins reciting long, elegant words you have not heard them use before in an unfamiliar tongue. You apply yourself to weaving energies, stitching the threads of bark like a costume over the tree. \"Thank you, friends. Enjoy its blessings-and remember, speak of this to no one.\""
          ],
          "effects": [
            "Start next scenario with Bless"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "The Sunkeeper enters a trancelike state, speaking words of unknown origin. You see sunlight exit their hands, drifting over the surface of the bark and weaving it back together. You try to provide support through sheer force of will, but before the gash seals, the Sunkeeper falls to the ground, exhausted. \"We'll leave it sealed off for now, and I'll return when I've recuperated. Thank you.\""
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
      "prompt": "Cauterize the damaged portion of the tree.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You wait until midday when the sun is highest to give the tree the most energy. Rumor has it that boughs of the Great Oak refuse to burn, but it seems that the Oak supports your decision today and the kindling you pack into the wound rapidly catches light. You stoke the fire for a few hours, and when you clear off the charcoal, you find the gash has been successfully sealed off."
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
    }
  },
  "97": {
    "number": 97,
    "code": "CE-97",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "They're two hours late, and you're starting to get bored. You're being paid a healthy sum to facilitate the sale of whatever is in these mystery crates. Your curiosity is starting to outweigh your patience.",
      "Just then, you hear a voice outside the warehouse. \"You go in first, I'll direct the reinforcements when they arrive. Ready? Go.\" A split-second later, the door is blown off its hinges with the swing of a massive warhammer. When the dust settles, you see your old friend the Sunkeeper, who looks as surprised as you are.",
      "\"Wait-you're the ones selling stolen oak?\" The Sunkeeper pries open one of the crates to show you: stacked in neat piles inside are boughs of the Great Oak. The contraband supposedly has protective powers, but the Keepers make sure it never falls into the wrong hands. This must've been sawn off illegally for sale on the black market.",
      "\"What were you thinking? The town guard will be here any minute with reinforcements!\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Stick around and explain you were just being paid to sell the crates.",
        "outcomes": [
          {
            "condition": "Reputation with The Military is greater than 12",
            "narrative": [
              "You're a known quantity as mercenaries, and the guard lets you off with a warning. The Sunkeeper gives a frustrated look. \"I've been tracking these crates for weeks, and this has been a huge waste of my time.\""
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
              "The guards arrive and are disappointed to just see you sheepishly sitting on a stack of crates. Your old friend does their best to explain the situation, and after a long back-and-forth, the Sunkeeper walks over to you. \"They can't ignore this, but they're willing to let you plead your case to the arbiters. Best I could do.\""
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
      },
      {
        "label": "B",
        "prompt": "Ask the Sunkeeper to let you go before the town guard arrives.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Are you insane? Do you realize how much trouble you're in right now? I...\" The Sunkeeper, frustrated, sets down their warhammer. \"Go.\" You're gone before the guards arrive."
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
        "label": "C",
        "prompt": "Ask the Sunkeeper to let you go, with the crates.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Are you insane? Do you realize how much trouble you're in right now?\" The Sunkeeper, frustrated, holds you in the warehouse until backup arrives. It takes hours, but the guards finish processing the evidence and finally release you with a court date. The Sunkeeper shakes their head as you're lead outside."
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
      "prompt": "Stick around and explain you were just being paid to sell the crates.",
      "outcomes": [
        {
          "condition": "Reputation with The Military is greater than 12",
          "narrative": [
            "You're a known quantity as mercenaries, and the guard lets you off with a warning. The Sunkeeper gives a frustrated look. \"I've been tracking these crates for weeks, and this has been a huge waste of my time.\""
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
            "The guards arrive and are disappointed to just see you sheepishly sitting on a stack of crates. Your old friend does their best to explain the situation, and after a long back-and-forth, the Sunkeeper walks over to you. \"They can't ignore this, but they're willing to let you plead your case to the arbiters. Best I could do.\""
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
    },
    "optionB": {
      "prompt": "Ask the Sunkeeper to let you go before the town guard arrives.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Are you insane? Do you realize how much trouble you're in right now? I...\" The Sunkeeper, frustrated, sets down their warhammer. \"Go.\" You're gone before the guards arrive."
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
    "optionC": {
      "prompt": "Ask the Sunkeeper to let you go, with the crates.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Are you insane? Do you realize how much trouble you're in right now?\" The Sunkeeper, frustrated, holds you in the warehouse until backup arrives. It takes hours, but the guards finish processing the evidence and finally release you with a court date. The Sunkeeper shakes their head as you're lead outside."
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
  "98": {
    "number": 98,
    "code": "CE-98",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You return to your room to find your old friend the Tinkerer on their hands and knees, grabbing at something under the floorboards. A leather backpack beside them is overflowing with polished brass mechanical limbs. \"Drat, I could've sworn... There you are-oh, hello!\" They look surprised to see you in your own quarters. \"Oh, right. I realized I left some equipment here from back when we were adventuring together. I've been working on some top secret inventions. I needed this-\" your old friend holds up a wooden handle with metal sockets on it.",
      "\"Spider-piston extender. Huge pain working on spider bots without one... Not, uh, not that I'm making spider bots.\" They look like they've already said too much.",
      "\"Anyway, I should probably let you get back to... Uhm. Unless you'd be willing to do some field testing on one of my creations?\" They look incredibly hopeful."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to test a heal-spraying spider bot.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"This can detect and hose down injured party members with suture spray. You're going to want to test-activate it a few times before trying it in the field. Last time, it wasted all of its healing acid spraying down a rock it thought was a Savvas. Melted it to slag. I'm almost certain I worked that kink out, though.\""
            ],
            "effects": [
              "Gain Item 141"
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
        "prompt": "Agree to test an aggressive, poison-spewing spider bot.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Perfect, it should be calibrated to fire around you now. The abdomen will shoot out tiny darts on command. Originally I designed it to have eight tiny flamethrowers. Hah, well... it turns out friendly fire isn't.\""
            ],
            "effects": [
              "Gain Item 140"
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
      "prompt": "Agree to test a heal-spraying spider bot.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"This can detect and hose down injured party members with suture spray. You're going to want to test-activate it a few times before trying it in the field. Last time, it wasted all of its healing acid spraying down a rock it thought was a Savvas. Melted it to slag. I'm almost certain I worked that kink out, though.\""
          ],
          "effects": [
            "Gain Item 141"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Agree to test an aggressive, poison-spewing spider bot.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Perfect, it should be calibrated to fire around you now. The abdomen will shoot out tiny darts on command. Originally I designed it to have eight tiny flamethrowers. Hah, well... it turns out friendly fire isn't.\""
          ],
          "effects": [
            "Gain Item 140"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "99": {
    "number": 99,
    "code": "CE-99",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "Your old friend the Tinkerer barges into your room holding a confusing metal box. \"You're here! A Quatryl asked me to build a time-dilation machine. Should work perfectly. But if it doesn't, we need to hit the red button, green button twice, blue, then red three more times. Everyone ready? Great!\"",
      "Without waiting, the Tinkerer throws a lever. Time slows to the point of irritation-even attempting to refocus your vision is boredom-inducing. And then you see the sparks, and fire... you need to hit the sequence of buttons together and shut it down.",
      "Solo players: read § 81.2 instead of the rest of this event.",
      "Each character secretly selects C+2 of their ability cards. Then, without communicating with each other in any way, a character starts a pile of face-up cards in the center of the table by playing their lowest initiative card. Characters must put down all of their cards in increasing order in the center of the table on an open stack, one after another. You may not play a card of an initiative lower than the top card of the pile. There are no turns, and characters may play cards as they see fit. When you can no longer play additional cards, flip this card."
    ],
    "options": [
      {
        "label": "Flip",
        "prompt": "Count the number of cards that were unable to be played.",
        "outcomes": [
          {
            "condition": "0 CARDS",
            "narrative": [
              "You easily deactivate the device.",
              "\"That was not supposed to happen. Although it does open up some interesting new scientific questions...\" Before you have a chance to inquire further, the Tinkerer wraps up the device and heads out, musing about potential upgrades."
            ],
            "effects": [
              "Draw 2 extra battle goal(s) next scenario"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "1-2 CARDS",
            "narrative": [
              "You manage to deactivate the device, but it feels like a week has passed in the span of a second.",
              "\"That was not supposed to happen. Although it does open up some interesting new scientific questions...\" Before you have a chance to inquire further, the Tinkerer wraps up the device and heads out, musing about potential upgrades."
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
            "condition": "3-5 CARDS",
            "narrative": [
              "Your uncoordinated attempts to deactivate the device leave you hitting and re-hitting buttons. When you're finally finished, the fire has spread to most of the room.",
              "\"That was not supposed to happen. Although it does open up some interesting new scientific questions...\" Before you have a chance to inquire further, the Tinkerer wraps up the device and heads out, musing about potential upgrades."
            ],
            "effects": [
              "Lose 5 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "5+ CARDS",
            "narrative": [
              "You slap at your fellow mercenaries' hands, attempting to deactivate the machine in a clumsy ballet of failure. When it finally clicks off, the fire started in your room has consumed a number of your personal belongings.",
              "\"That was not supposed to happen. Although it does open up some interesting new scientific questions...\" Before you have a chance to inquire further, the Tinkerer wraps up the device and heads out, musing about potential upgrades."
            ],
            "effects": [
              "Lose 15 collective gold"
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
      "prompt": "Count the number of cards that were unable to be played.",
      "outcomes": [
        {
          "condition": "0 CARDS",
          "narrative": [
            "You easily deactivate the device.",
            "\"That was not supposed to happen. Although it does open up some interesting new scientific questions...\" Before you have a chance to inquire further, the Tinkerer wraps up the device and heads out, musing about potential upgrades."
          ],
          "effects": [
            "Draw 2 extra battle goal(s) next scenario"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "1-2 CARDS",
          "narrative": [
            "You manage to deactivate the device, but it feels like a week has passed in the span of a second.",
            "\"That was not supposed to happen. Although it does open up some interesting new scientific questions...\" Before you have a chance to inquire further, the Tinkerer wraps up the device and heads out, musing about potential upgrades."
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
          "condition": "3-5 CARDS",
          "narrative": [
            "Your uncoordinated attempts to deactivate the device leave you hitting and re-hitting buttons. When you're finally finished, the fire has spread to most of the room.",
            "\"That was not supposed to happen. Although it does open up some interesting new scientific questions...\" Before you have a chance to inquire further, the Tinkerer wraps up the device and heads out, musing about potential upgrades."
          ],
          "effects": [
            "Lose 5 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "5+ CARDS",
          "narrative": [
            "You slap at your fellow mercenaries' hands, attempting to deactivate the machine in a clumsy ballet of failure. When it finally clicks off, the fire started in your room has consumed a number of your personal belongings.",
            "\"That was not supposed to happen. Although it does open up some interesting new scientific questions...\" Before you have a chance to inquire further, the Tinkerer wraps up the device and heads out, musing about potential upgrades."
          ],
          "effects": [
            "Lose 15 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "100": {
    "number": 100,
    "code": "CE-100",
    "deck": "city",
    "startingDeck": false,
    "front": [
      "You're greeted with a gust of cold air: crawling through the windowsill is your old friend the Wildfury. They tumble unceremoniously to the floor, brushing some dirt out of their fur.",
      "\"Sorry, I think someone changed the lock. I would've knocked, but... I didn't.\" They sit on the edge of the bed that used to be theirs before retirement, seemingly unaware of just how filthy the pelts they're covered in are. The Wildfury produces a piece of jerky, chewing as they speak. \"Loggers disturbed the spirits of the wilds. I need your help to calm them, or destroy them.\"",
      "It's not clear whether your old friend is referring to the spirits or the loggers. They toss the end bit of the jerky onto the floor without finishing it, then raise an eyebrow at your concerned reaction. \"What? Vermlings never eat the last bite of food. Bad luck. This way you always know there's more somewhere.\"",
      "They hop off the bed. \"We remove the blight or we suffer the consequences. So? Will you help me?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Help your old friend calm the forest.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Good, we'll need some supplies. Food, mostly. We need to attract some friends.\" They scramble up the window ledge, then pause before popping through. \"And more jerky. I'll meet you up there.\""
            ],
            "effects": [
              "Unlock Scenario 84"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [
              84
            ],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "The Wildfury will have to do this alone, you draw the line at killing loggers.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Hmph. Well, there's good reason I stick to the wilds. At least if you feed someone, you get some measure of loyalty.\" The Wildfury leaves the way they came, and fresh-sawn logs continue to flow into Gloomhaven."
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
      "prompt": "Help your old friend calm the forest.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Good, we'll need some supplies. Food, mostly. We need to attract some friends.\" They scramble up the window ledge, then pause before popping through. \"And more jerky. I'll meet you up there.\""
          ],
          "effects": [
            "Unlock Scenario 84"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [
            84
          ],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "The Wildfury will have to do this alone, you draw the line at killing loggers.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Hmph. Well, there's good reason I stick to the wilds. At least if you feed someone, you get some measure of loyalty.\" The Wildfury leaves the way they came, and fresh-sawn logs continue to flow into Gloomhaven."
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
