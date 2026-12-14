/**
 * Ex Cineribus — Gloomhaven 2nd Edition Road Event Cards — Batch 03 (RE-41 to RE-60)
 *
 * Source: Merged & verified from Lurkars/gloomhavensecretariat
 *         (data/gh2e/events.json + data/gh2e/label/events/en.json)
 */
(function () {
  if (!window.ExCineribusBooks || typeof window.ExCineribusBooks.registerRoadEvents !== 'function') return;
  window.ExCineribusBooks.registerRoadEvents({
  "41": {
    "number": 41,
    "code": "RE-41",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "The shimmering, crystalline hand of an Orchid grabs at your ankle, rooting you in place. But this is no Orchid-it's \"Crystal Rot,\" the discarded corpse of an Orchid given new life through nearby necrotic energy. The patchwork of dead grass and skeletal remains of forest fauna nearby suggest this one is still in the process of forming, feeding off the death in the area.",
      "Given it's not yet a threat, you dig it up for a better look. Sure enough, the façade is that of an Orchid: crystals dance in fractal patterns across its skin. But in the gashes between flesh, you can see the thick black ichor that has taken up residence, recoiling from the sunlight.",
      "Hollowed-out eyes shift and come to rest on you, expressionless. Its mouth lilts open, testing the jaw of its deceased Orchid puppet."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Kill the monster before it finishes forming itself.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "A few sharp blows are all it takes to shatter the crystals encasing the rot, exposing the interior to cleansing sunlight. It writhes and burns away what's left, leaving nothing but dense black soot and a foul odor. You pile what's left of the dead Orchid into a funeral pyre and make sure it's burned away before leaving. It takes most of the afternoon, but the effort will hopefully prevent some other travelers from an untimely fate."
            ],
            "effects": [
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
        "prompt": "Attempt to pacify the monster's anger.",
        "outcomes": [
          {
            "condition": "Party has trait: Memory Of Serenity",
            "narrative": [
              "You take the refined memory crystal you received from an Orchid in the Sleeping Lion and press it deep into the black ichor swirling inside the dead Orchid's head. Within seconds, the half-formed Crystal Rot starts to violently convulse, frustrated at the peaceful images forced into its angry mind. You watch as the serene memory refracts outward, cauterizing the liquid darkness in piercing shards of light. Its neck droops, and the figure collapses to the ground, finally at peace. You burn the corpse per Orchid tradition, and a calm washes over the landscape."
            ],
            "effects": [
              "Lose 'Memory Of Serenity' trait",
              "Start next scenario with Bless",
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
              "You try to calm the feeding beast, but it seems riled by your presence-almost as if it can sense the lives you've taken hanging as an aura around you. It moves subtly, slowly, and then launches an attack with surprising force. You beat it to the ground and destroy the remains."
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
      }
    ],
    "optionA": {
      "prompt": "Kill the monster before it finishes forming itself.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "A few sharp blows are all it takes to shatter the crystals encasing the rot, exposing the interior to cleansing sunlight. It writhes and burns away what's left, leaving nothing but dense black soot and a foul odor. You pile what's left of the dead Orchid into a funeral pyre and make sure it's burned away before leaving. It takes most of the afternoon, but the effort will hopefully prevent some other travelers from an untimely fate."
          ],
          "effects": [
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
      "prompt": "Attempt to pacify the monster's anger.",
      "outcomes": [
        {
          "condition": "Party has trait: Memory Of Serenity",
          "narrative": [
            "You take the refined memory crystal you received from an Orchid in the Sleeping Lion and press it deep into the black ichor swirling inside the dead Orchid's head. Within seconds, the half-formed Crystal Rot starts to violently convulse, frustrated at the peaceful images forced into its angry mind. You watch as the serene memory refracts outward, cauterizing the liquid darkness in piercing shards of light. Its neck droops, and the figure collapses to the ground, finally at peace. You burn the corpse per Orchid tradition, and a calm washes over the landscape."
          ],
          "effects": [
            "Lose 'Memory Of Serenity' trait",
            "Start next scenario with Bless",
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
            "You try to calm the feeding beast, but it seems riled by your presence-almost as if it can sense the lives you've taken hanging as an aura around you. It moves subtly, slowly, and then launches an attack with surprising force. You beat it to the ground and destroy the remains."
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
    }
  },
  "42": {
    "number": 42,
    "code": "RE-42",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "There were certainly heavy rains last night, but you didn't realize the full extent until you came face-to-face with a river raging right through the middle of the road.",
      "This river is no small matter, either-even a talented jump would barely clear the water. There is no practical way around, and judging by the drizzle that began falling minutes ago, it looks like even more rain is on the way."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Attempt to cross the river.",
        "outcomes": [
          {
            "condition": "Party has trait: Savvas",
            "narrative": [
              "You take steady steps though the raging river, walking along the bottom until you reach the other side unharmed."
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
              "You are water-logged and still shivering from the icy river when you reach your destination."
            ],
            "effects": [
              "Start next scenario with Immobilize"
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
        "prompt": "Attempt to build a bridge across.",
        "outcomes": [
          {
            "condition": "Party has trait: Arcane",
            "narrative": [
              "With the power of the elements on your side, crossing the river turns out to be incredibly easy. One frozen bridge later, you are on the other side."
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
            "condition": "Party has trait: Resourceful",
            "narrative": [
              "It takes rocks, downed tree limbs, and all the twine from your satchel to make up the rickety bridge, but it holds long enough for you to make it safely across. You arrive at your destination tired but mostly dry."
            ],
            "effects": [
              "Start next scenario with 1 discarded card(s)"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You assemble the best impromptu bridge you've ever built. Judging by the midway plunge into the icy river, though, it will also be the last."
            ],
            "effects": [
              "Each character starts the next scenario adding two -1 cards into their attack modifier deck."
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
      "prompt": "Attempt to cross the river.",
      "outcomes": [
        {
          "condition": "Party has trait: Savvas",
          "narrative": [
            "You take steady steps though the raging river, walking along the bottom until you reach the other side unharmed."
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
            "You are water-logged and still shivering from the icy river when you reach your destination."
          ],
          "effects": [
            "Start next scenario with Immobilize"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Attempt to build a bridge across.",
      "outcomes": [
        {
          "condition": "Party has trait: Arcane",
          "narrative": [
            "With the power of the elements on your side, crossing the river turns out to be incredibly easy. One frozen bridge later, you are on the other side."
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
          "condition": "Party has trait: Resourceful",
          "narrative": [
            "It takes rocks, downed tree limbs, and all the twine from your satchel to make up the rickety bridge, but it holds long enough for you to make it safely across. You arrive at your destination tired but mostly dry."
          ],
          "effects": [
            "Start next scenario with 1 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You assemble the best impromptu bridge you've ever built. Judging by the midway plunge into the icy river, though, it will also be the last."
          ],
          "effects": [
            "Each character starts the next scenario adding two -1 cards into their attack modifier deck."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "43": {
    "number": 43,
    "code": "RE-43",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Your route takes you across a number of small streams, each of which are simple enough to ford. The one ahead of you presents a unique issue, though: whereas all of the tributaries you've crossed flow as you would expect, this larger one, paradoxically, is winding its way straight up the gentle hillside, totally unfettered by gravity.",
      "It's worth the detour if only to appease your curiosity. You follow it up to find the stream is filling a serene pool with crisp, cool water. The edges of basin are meticulously chiseled rock, and peering in past the ripples... wait, is that a Lurker down there? No... it's a person! You can see them resting at the bottom of the pool, motionless in a state of repose."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Try to get the body out of the water.",
        "outcomes": [
          {
            "condition": "Party has trait: Savvas or Aesther",
            "narrative": [
              "The pressure and inability to breathe would be unbearable if those were concerns for someone like you. At the bottom, you find what looks to be a meditating Savvas. You hitch your arms under and drag it to the surface."
            ],
            "effects": [
              "Read § 6.3"
            ],
            "sectionLinks": [
              "6.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Global achievement \"Into the depths\"",
            "narrative": [
              "The pressure and inability to breathe would be unbearable if those were concerns for someone like you. At the bottom, you find what looks to be a meditating Savvas. You hitch your arms under and drag it to the surface."
            ],
            "effects": [
              "Read § 6.3"
            ],
            "sectionLinks": [
              "6.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Party has trait: Resourceful",
            "narrative": [
              "With nothing but a loop of rope from your pack and a nearby rock, you manage to fashion an improvised fishing rod. After a few attempts, you manage to catch the end of the rope under the figure at the bottom of the pool and haul in what looks to be a meditating Savvas."
            ],
            "effects": [
              "Read § 6.3"
            ],
            "sectionLinks": [
              "6.3"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "Sure that it's too deep for you to swim down, you spend some time trying to fish out the figure with some rope (ineffective), and spear the figure out with a long stick (also ineffective). With the sun starting to set, you give up, vowing to return some other day."
            ],
            "effects": [
              "Start next scenario with Muddle",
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
        "prompt": "Your curiosity is satisfied-it's time to move on.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Sometimes figures hang out at the bottom of pools. Pools where the water flows the wrong direction. Big deal? There's enough oddities in this world that this one isn't worth your time."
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
      "prompt": "Try to get the body out of the water.",
      "outcomes": [
        {
          "condition": "Party has trait: Savvas or Aesther",
          "narrative": [
            "The pressure and inability to breathe would be unbearable if those were concerns for someone like you. At the bottom, you find what looks to be a meditating Savvas. You hitch your arms under and drag it to the surface."
          ],
          "effects": [
            "Read § 6.3"
          ],
          "sectionLinks": [
            "6.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Global achievement \"Into the depths\"",
          "narrative": [
            "The pressure and inability to breathe would be unbearable if those were concerns for someone like you. At the bottom, you find what looks to be a meditating Savvas. You hitch your arms under and drag it to the surface."
          ],
          "effects": [
            "Read § 6.3"
          ],
          "sectionLinks": [
            "6.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Party has trait: Resourceful",
          "narrative": [
            "With nothing but a loop of rope from your pack and a nearby rock, you manage to fashion an improvised fishing rod. After a few attempts, you manage to catch the end of the rope under the figure at the bottom of the pool and haul in what looks to be a meditating Savvas."
          ],
          "effects": [
            "Read § 6.3"
          ],
          "sectionLinks": [
            "6.3"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "Sure that it's too deep for you to swim down, you spend some time trying to fish out the figure with some rope (ineffective), and spear the figure out with a long stick (also ineffective). With the sun starting to set, you give up, vowing to return some other day."
          ],
          "effects": [
            "Start next scenario with Muddle",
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
      "prompt": "Your curiosity is satisfied-it's time to move on.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Sometimes figures hang out at the bottom of pools. Pools where the water flows the wrong direction. Big deal? There's enough oddities in this world that this one isn't worth your time."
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
  "44": {
    "number": 44,
    "code": "RE-44",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "A splitting headache. Nausea.",
      "You feel the crackling pulse of an energy rift looming behind you. You turn to face it, and sure enough, a ring of blue energy, large enough to step through, hangs impossibly in the air. You peer through and see a landscape not dissimilar to your own. Contemplating it could keep you busy for hours, but it feels familiar somehow, like a persistent dream.",
      "No, not a dream-a challenge. Do you have the fortitude to step through into the unknown?"
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Enter the rift. (Each character starts the next scenario with Light 1. Flip this card.)",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Enter the rift."
            ],
            "effects": [
              "Start next scenario with 1 damage",
              "Flip a card (start over, and read event again)"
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
        "prompt": "Refuse the call.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Refuse the call."
            ],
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
      "prompt": "Enter the rift. (Each character starts the next scenario with Light 1. Flip this card.)",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Enter the rift."
          ],
          "effects": [
            "Start next scenario with 1 damage",
            "Flip a card (start over, and read event again)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Refuse the call.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Refuse the call."
          ],
          "effects": [],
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
    "code": "RE-45",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "The sound of wailing wakes you from an otherwise peaceful rest along the trail. You follow the sound to a pool of glowing water at the base of a willowburn tree. When you get to the water's edge, a ghostly, translucent woman appears, knee-deep in the swirling current, weeping into her hands. She doesn't acknowledge you, lost in her own thoughts.",
      "You reach out to console her when someone slaps your hand away-an old man with a cane wards you back with a \"Tisk tisk.\" The woman continues to sob.",
      "He sits down on a log, speaking plainly and unconcerned if she overhears. \"That's not a woman. Best not to touch it, she'll wrap you up in her darkness, and you'll fall to pieces. She's been in that pool for as long as I've been alive, weeping and pulling the unsuspecting close. I've stopped a good many, but she's nabbed her fair share.\"",
      "He pulls out some fruit and continues between bites. \"She'll be gone by morning. Shows up once a month or so. Good news is that when she's gone, the water will keep glowing for a few days, puts some pep in your step if you drink it.\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Reach out to the woman.",
        "outcomes": [
          {
            "condition": "Party has trait: Aesther",
            "narrative": [
              "You recognize this illusion as an Aesther that has not yet managed to coalesce itself. Your own formation required fixation on a single, unifying ideal-she hasn't yet found her own anchor. You lend some of your focus, and a flicker of calm passes over her before she suddenly vanishes. You don't know if it's enough, but you hope you've shortened her trials."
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
              "You reach out to touch the glowing woman, but find yourself waking up with a pounding headache and covered in long claw marks an hour's walk from where you started. So much for helping."
            ],
            "effects": [
              "Start next scenario with 2 damage",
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
        "prompt": "Wait until morning and try the water.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You sit at the water's edge through the night and watch the woman flicker in and out of reality, reaching for levers that don't exist, frantically pawing at invisible walls, and finally breaking down crying. She repeats the pattern over and over, and you catch words here and there: \"tower,\" \"seeker,\" but if there is no logic to the order.",
              "When the sun rises, the woman flickers a final time and vanishes. The old man gives it a solid ten seconds before he reaches into the pool and scoops up a cupful of glowing water, offering you some."
            ],
            "effects": [
              "Start next scenario with Strengthen"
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
      "prompt": "Reach out to the woman.",
      "outcomes": [
        {
          "condition": "Party has trait: Aesther",
          "narrative": [
            "You recognize this illusion as an Aesther that has not yet managed to coalesce itself. Your own formation required fixation on a single, unifying ideal-she hasn't yet found her own anchor. You lend some of your focus, and a flicker of calm passes over her before she suddenly vanishes. You don't know if it's enough, but you hope you've shortened her trials."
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
            "You reach out to touch the glowing woman, but find yourself waking up with a pounding headache and covered in long claw marks an hour's walk from where you started. So much for helping."
          ],
          "effects": [
            "Start next scenario with 2 damage",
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
      "prompt": "Wait until morning and try the water.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You sit at the water's edge through the night and watch the woman flicker in and out of reality, reaching for levers that don't exist, frantically pawing at invisible walls, and finally breaking down crying. She repeats the pattern over and over, and you catch words here and there: \"tower,\" \"seeker,\" but if there is no logic to the order.",
            "When the sun rises, the woman flickers a final time and vanishes. The old man gives it a solid ten seconds before he reaches into the pool and scoops up a cupful of glowing water, offering you some."
          ],
          "effects": [
            "Start next scenario with Strengthen"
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
    "code": "RE-46",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Your travels between two distant hills take you past signage of an Inox clan claiming ownership of the valley. The warning permits peaceful passage, but claims dire punishment for any who would stay past dark. Unfortunately, it's already late in the day, and with no other option, you make camp and start a fire.",
      "As you're about to enter your tent, echoes of voices waft over the hills, and the faint, low sound is chilling. It may be the wind, or it may be some inhuman force."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Quickly put out the fire and sneak out into the brush to get a look.",
        "outcomes": [
          {
            "condition": "Party has trait: Nimble",
            "narrative": [
              "Your stealth skills prove sufficient to remain unnoticed by a group of night demons. They pass by without incident."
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
              "You attempt to hide and stay quiet, but a snapped twig at an unfortunate moment startles the a group of night demons, who immediately fly into an attack. The scene turns bloody, and you're barely able to fight them off."
            ],
            "effects": [
              "Start next scenario with 3 damage"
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
        "prompt": "Wait by the fire for whatever comes.",
        "outcomes": [
          {
            "condition": "Reputation with The Sect is greater than 9",
            "narrative": [
              "You can barely make them out against the pitch-black night, but in the firelight you see the silken, translucent forms of night demons approach. You wave them over to your campfire, but they seem content to stay at a respectful distance, watching the flames. When you next look up, they're gone."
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
              "You wait by the fireside for your visitors. The night takes on an uneasy, stomach-corrupting feeling, and after a too-long pause, the fire extinguishes itself in a snap of smoke. Before you can react, the night demons are upon you, tearing at you under the moonless night. You fend them off, but arrive at your destination the next day still licking your wounds."
            ],
            "effects": [
              "Start next scenario with 3 damage"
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
      "prompt": "Quickly put out the fire and sneak out into the brush to get a look.",
      "outcomes": [
        {
          "condition": "Party has trait: Nimble",
          "narrative": [
            "Your stealth skills prove sufficient to remain unnoticed by a group of night demons. They pass by without incident."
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
            "You attempt to hide and stay quiet, but a snapped twig at an unfortunate moment startles the a group of night demons, who immediately fly into an attack. The scene turns bloody, and you're barely able to fight them off."
          ],
          "effects": [
            "Start next scenario with 3 damage"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Wait by the fire for whatever comes.",
      "outcomes": [
        {
          "condition": "Reputation with The Sect is greater than 9",
          "narrative": [
            "You can barely make them out against the pitch-black night, but in the firelight you see the silken, translucent forms of night demons approach. You wave them over to your campfire, but they seem content to stay at a respectful distance, watching the flames. When you next look up, they're gone."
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
            "You wait by the fireside for your visitors. The night takes on an uneasy, stomach-corrupting feeling, and after a too-long pause, the fire extinguishes itself in a snap of smoke. Before you can react, the night demons are upon you, tearing at you under the moonless night. You fend them off, but arrive at your destination the next day still licking your wounds."
          ],
          "effects": [
            "Start next scenario with 3 damage"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "47": {
    "number": 47,
    "code": "RE-47",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "You encounter two Valraths with a small horse and cart on the side of the road. They seem uncomfortable at your approach, their hands instinctively going for their weapons.",
      "You make a sign of peace and they relax a little.",
      "\"Perhaps it is good that you happen by, travelers,\" the younger one says. \"Our horse is completely spent and we fare little better. We are in desperate need of some supplies to finish our journey.\"",
      "The Valrath offers a sorry smile. \"Do you think you could help us a bit?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Give the Valraths a portion of your supplies.",
        "outcomes": [
          {
            "condition": "Party has trait: Resourceful",
            "narrative": [
              "You step forward, and with a bit of scrounging between your bags and the underbrush, you're able to put together a pretty decent sack of food and gear. The Valraths are grateful for the aid, and promise to sing your praises."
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
              "You'll need to replace the supplies next time you're in town, but you decide you can spare them. The Valraths breathe a sigh of relief, thanking you and promising to let people know what you did when they get into town."
            ],
            "effects": [
              "Each character loses 5 gold",
              "Gain 1 reputation with any one faction of your choice."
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
        "prompt": "You spent good money on these supplies. Refuse to help.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You apologize curtly and continue on your way. The Valraths seem disappointed and don't take the news well. You can hear them whispering things to each other as you walk away."
            ],
            "effects": [
              "Lose 1 reputation with your highest-reputation faction.",
              "Start next scenario with Curse"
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
      "prompt": "Give the Valraths a portion of your supplies.",
      "outcomes": [
        {
          "condition": "Party has trait: Resourceful",
          "narrative": [
            "You step forward, and with a bit of scrounging between your bags and the underbrush, you're able to put together a pretty decent sack of food and gear. The Valraths are grateful for the aid, and promise to sing your praises."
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
            "You'll need to replace the supplies next time you're in town, but you decide you can spare them. The Valraths breathe a sigh of relief, thanking you and promising to let people know what you did when they get into town."
          ],
          "effects": [
            "Each character loses 5 gold",
            "Gain 1 reputation with any one faction of your choice."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "You spent good money on these supplies. Refuse to help.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You apologize curtly and continue on your way. The Valraths seem disappointed and don't take the news well. You can hear them whispering things to each other as you walk away."
          ],
          "effects": [
            "Lose 1 reputation with your highest-reputation faction.",
            "Start next scenario with Curse"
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
    "code": "RE-48",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "You hear the labored moans of an animal slowly dying nearby. In the shade of a tall outcropping, you find a Quatryl farmer kneeling beside a kivak, a horned beast of burden, trying to console it as it passes. He sees you approach and wipes a tear away.",
      "\"This is my poor kivak. Best companion I could've ever had for darn near fifty years now. She stumbled and took a battering coming down this cliffside.\" He points at the deep gouge in the cliffside that traces where she fell. A pool of blood has started to form under the animal, and it's clear it's in pain. The farmer looks absolutely distraught, stroking the beast's head as he tries to comfort it."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Offer to put it out of its misery for the farmer.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You give the farmer a moment to say goodbye, then lead him away and complete the deed. The farmer thanks you for your kindness, wiping away a tear."
            ],
            "effects": [
              "Each character gains 2 experience",
              "Start next scenario with Safeguard"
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
        "prompt": "Attempt to heal the beast.",
        "outcomes": [
          {
            "condition": "Any character can perform a heal of value > 2 targeting an ally",
            "narrative": [
              "You set to work on the kivak, patching the wounds. Slowly, slowly, the beast turns its head, then calms its breathing, finally coming to a shaky standing position. It licks at you, nuzzling its horn against your face. The farmer couldn't be happier at your assistance.",
              "\"Thank you! You have no idea what this means to me, thank you! I'll never let you stray again!\""
            ],
            "effects": [
              "Draw 1 extra battle goal(s) next scenario",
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
              "You attempt to heal the beast, but it is too far gone from its fall. It flails as you try to comfort it, and in its demise, it lashes out at anyone nearby. You do what you can to give it a dignified end, soothing the pain as best you can. The farmer thanks you for your trouble, then asks to be left to mourn."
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
      "prompt": "Offer to put it out of its misery for the farmer.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You give the farmer a moment to say goodbye, then lead him away and complete the deed. The farmer thanks you for your kindness, wiping away a tear."
          ],
          "effects": [
            "Each character gains 2 experience",
            "Start next scenario with Safeguard"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Attempt to heal the beast.",
      "outcomes": [
        {
          "condition": "Any character can perform a heal of value > 2 targeting an ally",
          "narrative": [
            "You set to work on the kivak, patching the wounds. Slowly, slowly, the beast turns its head, then calms its breathing, finally coming to a shaky standing position. It licks at you, nuzzling its horn against your face. The farmer couldn't be happier at your assistance.",
            "\"Thank you! You have no idea what this means to me, thank you! I'll never let you stray again!\""
          ],
          "effects": [
            "Draw 1 extra battle goal(s) next scenario",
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
            "You attempt to heal the beast, but it is too far gone from its fall. It flails as you try to comfort it, and in its demise, it lashes out at anyone nearby. You do what you can to give it a dignified end, soothing the pain as best you can. The farmer thanks you for your trouble, then asks to be left to mourn."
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
  "49": {
    "number": 49,
    "code": "RE-49",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "You find a sobbing Quatryl sitting dejectedly by the side of the road. His attire is ostentatious-it would be extravagant even for the high-society galas of White Oak. He pulls a foppish hat off his head, blowing his nose dramatically into it as you approach. \"Oh, sadness and woe! Hasten away, travelers, lest you learn the sorry tale of Basselhoff, the greatest bard in the world!",
      "\"Stifle your primal urge to secure my autograph, as I would be unable to command even a quill to fulfill your desire, so distraught is my current countenance! I have written a ballad so flawless even mine own consummate mind cannot comprehend the coda. Behold!\"",
      "\"A life of woe befell my mate,",
      "From hard-won wound to hard-lost gait,",
      "A lass one day did end his strife...\"",
      "Basselhoff wilts, unable to finish. \"I have... writer's block!\" He curls into a ball at your feet, weeping. Offer him a final line to finish the song:"
    ],
    "options": [
      {
        "label": "A",
        "prompt": "\"A doctor who became his wife.\"",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Yes, that's it! Matrimony is the perfect conclusion to a tale of tragedy. I can picture the knowing nods of the audience now!\" He scurries back to Gloomhaven to perform the ballad immediately."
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
        "prompt": "\"A bandit with a hunting knife.\"",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Basseloff runs his tongue along his teeth, thinking through the words. Finally, he gives a slow nod that turns more enthusiastic as it goes on.",
              "\"A tragedy must end in death, and your proposed-well, my inspired conclusion, really-drives home the random, senseless violence that can snuff the flame of life at any time. A fitting finish!\" He rushes back to Gloomhaven to perform the song immediately."
            ],
            "effects": [
              "Start next scenario with Ward"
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
        "prompt": "\"And then she died.\"",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Basseloff scrunches up his nose, processing your attempt at concluding his ballad. Slowly, curiously, an eyebrow raises, soon matched by the other-his face is the picture of surprise. \"Yes! That's it! A break from troachic octameter is precisely what's needed to disarm my audience, to stun them into the muddled immobilization of the mind, this poisoned wound is the curse of my genius! You are made brilliant by virtue of my catalytic muse, and I thank you!\" He hurries back to Gloomhaven to perform the masterpiece immediately."
            ],
            "effects": [
              "Start next scenario with Safeguard"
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
      "prompt": "\"A doctor who became his wife.\"",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Yes, that's it! Matrimony is the perfect conclusion to a tale of tragedy. I can picture the knowing nods of the audience now!\" He scurries back to Gloomhaven to perform the ballad immediately."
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
      "prompt": "\"A bandit with a hunting knife.\"",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Basseloff runs his tongue along his teeth, thinking through the words. Finally, he gives a slow nod that turns more enthusiastic as it goes on.",
            "\"A tragedy must end in death, and your proposed-well, my inspired conclusion, really-drives home the random, senseless violence that can snuff the flame of life at any time. A fitting finish!\" He rushes back to Gloomhaven to perform the song immediately."
          ],
          "effects": [
            "Start next scenario with Ward"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "\"And then she died.\"",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Basseloff scrunches up his nose, processing your attempt at concluding his ballad. Slowly, curiously, an eyebrow raises, soon matched by the other-his face is the picture of surprise. \"Yes! That's it! A break from troachic octameter is precisely what's needed to disarm my audience, to stun them into the muddled immobilization of the mind, this poisoned wound is the curse of my genius! You are made brilliant by virtue of my catalytic muse, and I thank you!\" He hurries back to Gloomhaven to perform the masterpiece immediately."
          ],
          "effects": [
            "Start next scenario with Safeguard"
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
    "code": "RE-50",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Pfhisss. Pf-Pff-Pffffhisss! Against the afternoon sun, you can barely make them out, but tiny, molten rocks are pelting the landscape around you. This meteorological anomaly increases in intensity-when trees begin to fall, you take cover under a rocky outcropping. A moment later, a merchant husband and wife take cover under the same outcropping, clothes singed and worse for wear.",
      "\"This is awful! Our whole camp is still out there!\"",
      "\"Our kivak won't be able to survive, and I left him leashed to the tent! Is there any chance you could-\"",
      "\"Oh, the tent! That was expensive! If you could help-\"",
      "\"And dinner! We left our dinner on the campfire!\"",
      "\"Actually, there's a couple other things, if you're already going out there-\"",
      "\"-wait, where's our son?\""
    ],
    "options": [
      {
        "label": "Flip",
        "prompt": "Choose which of the following requests you will retrieve for the couple, then flip this card. Each will require a separate trip: their child, their Kivak, their tent, their box of animal pelts, their trunk of personal effects, their dinner and accompanying serving set, and a lovely Orchid-woven rug they had spread under the campsite.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [],
            "effects": [
              "Gain 5 collective gold for each item you retrieved."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Party has trait: Armored",
            "narrative": [],
            "effects": [
              "Treat the negative effects below as if you retrieved 3 fewer items."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "0 items",
            "narrative": [],
            "effects": [
              "Start next scenario with Curse",
              "Lose 1 Reputation with The Merchant's Guild"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "1 item",
            "narrative": [],
            "effects": [
              "No effect"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "2 items",
            "narrative": [],
            "effects": [
              "Start next scenario with Wound"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "3 items",
            "narrative": [],
            "effects": [
              "Start next scenario with Wound",
              "Start next scenario with 1 discarded card(s)"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "4 items",
            "narrative": [],
            "effects": [
              "Start next scenario with Wound",
              "Start next scenario with 1 discarded card(s)"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "5 or more items",
            "narrative": [],
            "effects": [
              "Start next scenario with Wound",
              "Start next scenario with 2 discarded card(s)"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Retrieved the child",
            "narrative": [],
            "effects": [
              "Gain 1 Reputation with The Merchant's Guild"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Retrieved all items",
            "narrative": [
              "\"Thank you so much, truly. You could have been a bit quicker, of course, and that would certainly have an impact on the condition of these things,\" the merchant holds up the rug, which is pocked with numerous holes, \"but we appreciate your help all the same.\""
            ],
            "effects": [
              "Gain 10 additional collective gold"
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
      "prompt": "Choose which of the following requests you will retrieve for the couple, then flip this card. Each will require a separate trip: their child, their Kivak, their tent, their box of animal pelts, their trunk of personal effects, their dinner and accompanying serving set, and a lovely Orchid-woven rug they had spread under the campsite.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [],
          "effects": [
            "Gain 5 collective gold for each item you retrieved."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Party has trait: Armored",
          "narrative": [],
          "effects": [
            "Treat the negative effects below as if you retrieved 3 fewer items."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "0 items",
          "narrative": [],
          "effects": [
            "Start next scenario with Curse",
            "Lose 1 Reputation with The Merchant's Guild"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "1 item",
          "narrative": [],
          "effects": [
            "No effect"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "2 items",
          "narrative": [],
          "effects": [
            "Start next scenario with Wound"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "3 items",
          "narrative": [],
          "effects": [
            "Start next scenario with Wound",
            "Start next scenario with 1 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "4 items",
          "narrative": [],
          "effects": [
            "Start next scenario with Wound",
            "Start next scenario with 1 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "5 or more items",
          "narrative": [],
          "effects": [
            "Start next scenario with Wound",
            "Start next scenario with 2 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Retrieved the child",
          "narrative": [],
          "effects": [
            "Gain 1 Reputation with The Merchant's Guild"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Retrieved all items",
          "narrative": [
            "\"Thank you so much, truly. You could have been a bit quicker, of course, and that would certainly have an impact on the condition of these things,\" the merchant holds up the rug, which is pocked with numerous holes, \"but we appreciate your help all the same.\""
          ],
          "effects": [
            "Gain 10 additional collective gold"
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
    "code": "RE-51",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "\"Hello travelers!\" You're a day's walk from Gloomhaven when you come upon a curious sight: a roadside stand stocked with nothing but acorns. The proprietor sees your confusion and she gives a polite smile.",
      "\"These are not just any acorns-they're the seeds of none other than Gloomhaven's Great Oak! Each is endowed with a bit of the grace that makes the Oak so powerful.\" She pulls out a tray of additional acorns that have a darkened, antique feel. \"And if you want some exceptional potency, I can also offer acorns from White Oak's Great Oak-the original! There's nothing luckier you could carry with you.\"",
      "Whether they work or not, this woman is clearly a true believer."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Purchase some Gloomhaven Great Oak acorns (requires 10 gold).",
        "outcomes": [
          {
            "condition": "Pay 10 collective gold",
            "narrative": [
              "You purchase a lucky acorn, tucking it into your pocket. There's probably nothing to it, but you can't help but feel that some force out there is looking out for you."
            ],
            "effects": [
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
        "label": "B",
        "prompt": "Purchase some White Oak Great Oak acorns (requires 15 gold).",
        "outcomes": [
          {
            "condition": "Pay 15 collective gold",
            "narrative": [
              "You purchase a lucky acorn, tucking it into your pocket. There's probably nothing to it, but you can't help but feel that some force out there is looking out for you."
            ],
            "effects": [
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
        "prompt": "You're not interested in carrying an acorn in your pocket.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You pass by the stand without purchasing anything. She calls after you: \"If you change your mind, be sure to stop back by!\""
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
      "prompt": "Purchase some Gloomhaven Great Oak acorns (requires 10 gold).",
      "outcomes": [
        {
          "condition": "Pay 10 collective gold",
          "narrative": [
            "You purchase a lucky acorn, tucking it into your pocket. There's probably nothing to it, but you can't help but feel that some force out there is looking out for you."
          ],
          "effects": [
            "Start next scenario with Bless"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Purchase some White Oak Great Oak acorns (requires 15 gold).",
      "outcomes": [
        {
          "condition": "Pay 15 collective gold",
          "narrative": [
            "You purchase a lucky acorn, tucking it into your pocket. There's probably nothing to it, but you can't help but feel that some force out there is looking out for you."
          ],
          "effects": [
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
      "prompt": "You're not interested in carrying an acorn in your pocket.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You pass by the stand without purchasing anything. She calls after you: \"If you change your mind, be sure to stop back by!\""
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
  "52": {
    "number": 52,
    "code": "RE-52",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Most travelers along the East Road keep to themselves, never certain whose day they might be disturbing. That common courtesy is left by the roadside for the numerous panhandlers and roving salespeople accosting anyone who might have some coin. You watch a Vermling tell off a party of well-dressed travelers within earshot ahead of you.",
      "\"You think fancy talk and fancy learning means you can walk over others, eh? Mother always said there's worse than being stupid.\" Kicking their wagon as they hustle on, the scraggly Vermling approaches you with her sack. \"How about you? A potion for the big, strong adventurers!\" she says as she waves you down. \"Helps in battle, best quality.\"",
      "You are about to push forward when she pulls the potion out of her sack. It glows silver in the daylight-an impressive, large flask of master craftsmanship. She pulls the wooden stopper and takes a small sip. The enchanted container sets immediately to work regenerating the removed liquid.",
      "\"Mother always said, 'Seeing is buying.' You want it?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to pay 15 gold for the potion.",
        "outcomes": [
          {
            "condition": "Pay 15 collective gold",
            "narrative": [
              "You hand over the coins, and she passes you the potion. \"Mother always said the products pick the people. You're good people.\""
            ],
            "effects": [
              "Gain Item 045",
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
              "\"Mother always said money makes friends. Let's be friends someday, eh?\""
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
        "prompt": "Haggle with the Vermling for the potion at a good price.",
        "outcomes": [
          {
            "condition": "Party has trait: Persuasive or Educated",
            "narrative": [
              "\"Fancy talk, fancy people! Mother always said the best off are always looking for the most off.\""
            ],
            "effects": [
              "Resolve Outcome A",
              "Increase the amount lost by 5 gold."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "The Vermling will not accept the tiny sum you offer."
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
      "prompt": "Agree to pay 15 gold for the potion.",
      "outcomes": [
        {
          "condition": "Pay 15 collective gold",
          "narrative": [
            "You hand over the coins, and she passes you the potion. \"Mother always said the products pick the people. You're good people.\""
          ],
          "effects": [
            "Gain Item 045",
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
            "\"Mother always said money makes friends. Let's be friends someday, eh?\""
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
      "prompt": "Haggle with the Vermling for the potion at a good price.",
      "outcomes": [
        {
          "condition": "Party has trait: Persuasive or Educated",
          "narrative": [
            "\"Fancy talk, fancy people! Mother always said the best off are always looking for the most off.\""
          ],
          "effects": [
            "Resolve Outcome A",
            "Increase the amount lost by 5 gold."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "The Vermling will not accept the tiny sum you offer."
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
  "53": {
    "number": 53,
    "code": "RE-53",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "\"Hard times, hard times, that's all. Sometimes things're going up, sometimes things're going sideways. I'm in something of a lateral move at the moment, myself.\" The old man dusts himself off and looks up with a wink. \"But you can never be poor if you've got secrets, right? Secrets always have value.",
      "\"Tell you what: you look like trustworthy folks. I'll tell you about a secret too far for my old legs to reach.\" He grunts and something gives a pop in his back. You can't tell if his face shows relief or pain, but he continues without acknowledging it. \"You go gather it, and then you split the treasure with me, however you think's right. Couldn't be fairer, eh?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to quest for the old man, and split the loot when you've determined the difficulty.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "The man directs you to the top of a nearby mountain. It's an arduous journey that puts you two days through thorn-filled paths to reach the crest, where you find a solid stone slab. Hours of back-breaking labor later, you've broken the stone and recovered a handsome chest full of gold and fist-sized rubies.",
              "You make your way back down and the old man is waiting for you. \"Told you it'd be worth the trouble! Now, let's see about my share.\""
            ],
            "effects": [
              "Choose to gain between 0 and 40 collective gold (giving the rest to the old man). If you collectively gained more than 25 gold, each character starts the next scenario with CURSE.",
              "Start next scenario with Wound"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Party has trait: Strong",
            "narrative": [],
            "effects": [
              "Each character gains 10 additional gold"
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
        "prompt": "Demand an even split now.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Alright, alright. An even split it is.\"",
              "The man directs you to the top of a nearby mountain. It's an arduous journey that puts you two days through thorn-filled paths to reach the crest, where you find a solid stone slab. Hours of back-breaking labor later, you've broken the stone and recovered a handsome chest full of gold and fist-sized rubies.",
              "You make your way back down and the old man is waiting for you. \"Told you it'd be worth the trouble! Now let's see about my share.\""
            ],
            "effects": [
              "Start next scenario with Wound",
              "Gain 20 collective gold"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Party has trait: Strong",
            "narrative": [],
            "effects": [
              "Each character gains 10 additional gold"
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
      "prompt": "Agree to quest for the old man, and split the loot when you've determined the difficulty.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "The man directs you to the top of a nearby mountain. It's an arduous journey that puts you two days through thorn-filled paths to reach the crest, where you find a solid stone slab. Hours of back-breaking labor later, you've broken the stone and recovered a handsome chest full of gold and fist-sized rubies.",
            "You make your way back down and the old man is waiting for you. \"Told you it'd be worth the trouble! Now, let's see about my share.\""
          ],
          "effects": [
            "Choose to gain between 0 and 40 collective gold (giving the rest to the old man). If you collectively gained more than 25 gold, each character starts the next scenario with CURSE.",
            "Start next scenario with Wound"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Party has trait: Strong",
          "narrative": [],
          "effects": [
            "Each character gains 10 additional gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Demand an even split now.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Alright, alright. An even split it is.\"",
            "The man directs you to the top of a nearby mountain. It's an arduous journey that puts you two days through thorn-filled paths to reach the crest, where you find a solid stone slab. Hours of back-breaking labor later, you've broken the stone and recovered a handsome chest full of gold and fist-sized rubies.",
            "You make your way back down and the old man is waiting for you. \"Told you it'd be worth the trouble! Now let's see about my share.\""
          ],
          "effects": [
            "Start next scenario with Wound",
            "Gain 20 collective gold"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Party has trait: Strong",
          "narrative": [],
          "effects": [
            "Each character gains 10 additional gold"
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
    "code": "RE-54",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Words have power. Ever since you raised the Bladeswarm from the sands of time, you have had a heightened sense of the world around you. Each crawling entity, each fly buzzing by in the air: are they part of some secret network, waiting for the code to unlock them from their state? What else could be waiting for the latent command to spring to life?",
      "A few hours outside Gloomhaven, you feel the instinctual pull of something. You stop, looking at the world around you. A beetle runs across your boot, and you know then and there that something is waiting for your call.",
      "If \"Bladeswarm\" could summon a Harrower, perhaps other combinations of letters could do the same."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Make camp, meditate, and wait for a sign.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You sit in the middle of the road, exhale a long breath, and wait for the world to point the way to your goals. Hours pass, and still you wait. Disturbing your patience, a dragonfly lands on your fingertip. Your eyes flutter open, and in that moment, you understand. The intention is right, but the place... the place is wrong. You pack your things and head off."
            ],
            "effects": [
              "Add Road Event R-55 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-55"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Spout random sounds in the ancient tongues.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Words have power, so lots of words very quickly should be exceptionally powerful. You babble incoherent phrases, casting them out of your mouth like arcane barbs. The bugs around you take no notice. You redouble your efforts. You can taste the power, and you will harness it for your own.",
              "Hours later, the sun begins to set, and still you cry for strength. Then you spot them-a set of insects crawling out from under a rock. You don't know where their eyes are, but you can tell they are making eye contact with you. You. Are. Heard.",
              "You scoop them up for a closer look, and they scuttle up your arm and into your ears. You feel fuzzy."
            ],
            "effects": [
              "Start next scenario with Muddle",
              "Each character may start the next scenario in any empty hex within 3 hexes of a starting hex but suffers damage X, where X is equal to their range to the nearest starting hex."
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
      "prompt": "Make camp, meditate, and wait for a sign.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You sit in the middle of the road, exhale a long breath, and wait for the world to point the way to your goals. Hours pass, and still you wait. Disturbing your patience, a dragonfly lands on your fingertip. Your eyes flutter open, and in that moment, you understand. The intention is right, but the place... the place is wrong. You pack your things and head off."
          ],
          "effects": [
            "Add Road Event R-55 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-55"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Spout random sounds in the ancient tongues.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Words have power, so lots of words very quickly should be exceptionally powerful. You babble incoherent phrases, casting them out of your mouth like arcane barbs. The bugs around you take no notice. You redouble your efforts. You can taste the power, and you will harness it for your own.",
            "Hours later, the sun begins to set, and still you cry for strength. Then you spot them-a set of insects crawling out from under a rock. You don't know where their eyes are, but you can tell they are making eye contact with you. You. Are. Heard.",
            "You scoop them up for a closer look, and they scuttle up your arm and into your ears. You feel fuzzy."
          ],
          "effects": [
            "Start next scenario with Muddle",
            "Each character may start the next scenario in any empty hex within 3 hexes of a starting hex but suffers damage X, where X is equal to their range to the nearest starting hex."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    }
  },
  "55": {
    "number": 55,
    "code": "RE-55",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "Words have power. Ever since you raised the Bladeswarm from the sands of time, you have had a heightened sense of the world around you. Each crawling entity, each fly buzzing by in the air: are they part of some secret network, waiting for the code to unlock them from their state? What else could be waiting for the latent command to spring to life?",
      "A few hours outside Gloomhaven, you feel the instinctual pull of something. This feels stronger than it was before... you feel you've found the right place for your beckoning. But what to say?"
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Meditate and wait for a sign.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You sit in the middle of the road, exhale a long breath, and wait for the world to point the way to your goals. Hours pass, and still you wait. The words are on the tip of your tongue, but they're not ready to be spoken."
            ],
            "effects": [
              "Check one box below, or two if a character has 'Arcane'.",
              "Check 4 box(es) on card"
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
        "prompt": "Speak from the heart.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Words have power, and your attention to the underlying ether of the world has paid off. Your mouth opens, and without any conscious control, out fall words that have not been spoken since before recorded history. The ground bubbles like a living carpet...",
              "If you have no boxes checked in Outcome A above, read 79.3.",
              "If you have 1-3 boxes checked in Outcome A above, read 104.3.",
              "If you have all four boxes checked in Outcome A above, read 69.4."
            ],
            "effects": [
              "None: []",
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
      "prompt": "Meditate and wait for a sign.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You sit in the middle of the road, exhale a long breath, and wait for the world to point the way to your goals. Hours pass, and still you wait. The words are on the tip of your tongue, but they're not ready to be spoken."
          ],
          "effects": [
            "Check one box below, or two if a character has 'Arcane'.",
            "Check 4 box(es) on card"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "bottom"
        }
      ]
    },
    "optionB": {
      "prompt": "Speak from the heart.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Words have power, and your attention to the underlying ether of the world has paid off. Your mouth opens, and without any conscious control, out fall words that have not been spoken since before recorded history. The ground bubbles like a living carpet...",
            "If you have no boxes checked in Outcome A above, read 79.3.",
            "If you have 1-3 boxes checked in Outcome A above, read 104.3.",
            "If you have all four boxes checked in Outcome A above, read 69.4."
          ],
          "effects": [
            "None: []",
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
  "56": {
    "number": 56,
    "code": "RE-56",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "An excited Quatryl flags you down as you approach a roadside stand. \"Hello! I've invented the most highly advanced form of personal protection ever conceived-the negativity pump. I'm looking for field testers.\" An Inox carries out an unusual system of tubes and gizmos along with a yellow shield. Wait, is that-yes, it's your old friend the Bruiser working as a display model!",
      "Before you can say hello, the Quatryl grabs the dagger. \"It's demonstration time!\" The Quatryl stabs it towards the yellow shield held by your old friend. It's a pitiful miss. The Quatryl stabs again and again, increasing in accuracy until his small frame manages to punch right through the shield! The Bruiser winces a bit, but then smiles an unconvincing smile.",
      "The Quatryl looks pleased, then rushes off to get paperwork. The Bruiser takes the opportunity alone to level with you: \"Listen, this thing is junk. Dangerous junk. But I get a commission for signups, uh, could you...\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Agree to test a single unit.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Perfect! As the first field test participants ever, I'll ask that you record every detail. How comfortable it was, how safe you felt knowing you had the highest technology probability adjuster available, whether there's other color options you'd prefer, that kind of thing.\""
            ],
            "effects": [
              "Gain 5 collective gold",
              "Select one character to add two -1 cards to their attack modifier deck for the next scenario.",
              "The monster modifier deck starts the next scenario with BLESS"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Successfully complete the scenario",
            "narrative": [],
            "effects": [
              "§ 19.2.",
              "Draw 2 extra battle goal(s) next scenario"
            ],
            "sectionLinks": [
              "19.2"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Have the entire party test the units.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You drape the pulsing necklaces of heavy tubes and metal around your neck. \"Perfect! As the first field test participants ever, I'll ask that you record every detail. How comfortable it was, how safe you felt, if it accidentally siphoned off negative energy from your adversaries, and so on.\""
            ],
            "effects": [
              "Each character gains 5 gold",
              "Each character adds two -1 cards to their attack modifier deck for the next scenario.",
              "The monster modifier deck starts the next scenario with two BLESS cards."
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Successfully complete the scenario",
            "narrative": [],
            "effects": [
              "§ 19.2.",
              "Draw 2 extra battle goal(s) next scenario"
            ],
            "sectionLinks": [
              "19.2"
            ],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Agree to test a single unit.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Perfect! As the first field test participants ever, I'll ask that you record every detail. How comfortable it was, how safe you felt knowing you had the highest technology probability adjuster available, whether there's other color options you'd prefer, that kind of thing.\""
          ],
          "effects": [
            "Gain 5 collective gold",
            "Select one character to add two -1 cards to their attack modifier deck for the next scenario.",
            "The monster modifier deck starts the next scenario with BLESS"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Successfully complete the scenario",
          "narrative": [],
          "effects": [
            "§ 19.2.",
            "Draw 2 extra battle goal(s) next scenario"
          ],
          "sectionLinks": [
            "19.2"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Have the entire party test the units.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You drape the pulsing necklaces of heavy tubes and metal around your neck. \"Perfect! As the first field test participants ever, I'll ask that you record every detail. How comfortable it was, how safe you felt, if it accidentally siphoned off negative energy from your adversaries, and so on.\""
          ],
          "effects": [
            "Each character gains 5 gold",
            "Each character adds two -1 cards to their attack modifier deck for the next scenario.",
            "The monster modifier deck starts the next scenario with two BLESS cards."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Successfully complete the scenario",
          "narrative": [],
          "effects": [
            "§ 19.2.",
            "Draw 2 extra battle goal(s) next scenario"
          ],
          "sectionLinks": [
            "19.2"
          ],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "57": {
    "number": 57,
    "code": "RE-57",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "A hearty smell permeates the forest: a mix of fresh moss and old-growth trees. As you descend towards a streambank, your footfalls become more pronounced, and upon inspection you find that the carpet of greenery underfoot has been intentionally placed across a bed of crunchy dried leaves. Is this some kind of natural alarm system? You draw your weapons and prepare for a fight.",
      "Before you have a chance to ponder it further, you spot a haggard woman on the path before you. She is inscrutably old and eyes you with a mix of curiosity and concern. A rope necklace entwined with tree bark hangs low across her torso.",
      "The ground beneath you crinkles like autumn leaves and vines begin to root you in place."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Cut yourself free of the vines.",
        "outcomes": [
          {
            "condition": "Party has trait: Strong or Nimble or Armored",
            "narrative": [
              "With some deft action, you're able to break free of the root-like vines wrapping around your feet. Exhausted, you turn to face the woman, but she's already gone."
            ],
            "effects": [
              "Start next scenario with 2 discarded card(s)"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "You hack at the vines underfoot, but for each one you cut, two more seem to sprout. They wrap their way around your boots and snake up your legs, pulling you towards the ground. The woman is long gone by the time you wriggle out."
            ],
            "effects": [
              "Start next scenario with 3 discarded card(s)"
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
        "prompt": "Attack the woman.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You attempt to dive towards the woman, but the root-like vines have wrapped your legs and are actively pulling you into the earth. The woman turns to leave as you are drawn down to your neck in the moss-covered ground. It takes hours of wriggling to free yourself."
            ],
            "effects": [
              "Start next scenario with 3 discarded card(s)"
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
        "prompt": "Drop your weapons.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You drop your weapons as a sign of respect, and the old woman silently recalls the roots into the earth. With a subtle shrug, she invites you to share a meal of root vegetables, wordlessly enjoying the company. Before you leave, she rubs each of your weapons with a purple vegetable, then wanders off into the forest. Strange."
            ],
            "effects": [
              "During the first round of the next scenario, each character adds POISON to all of their attacks performed."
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
      "prompt": "Cut yourself free of the vines.",
      "outcomes": [
        {
          "condition": "Party has trait: Strong or Nimble or Armored",
          "narrative": [
            "With some deft action, you're able to break free of the root-like vines wrapping around your feet. Exhausted, you turn to face the woman, but she's already gone."
          ],
          "effects": [
            "Start next scenario with 2 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "You hack at the vines underfoot, but for each one you cut, two more seem to sprout. They wrap their way around your boots and snake up your legs, pulling you towards the ground. The woman is long gone by the time you wriggle out."
          ],
          "effects": [
            "Start next scenario with 3 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Attack the woman.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You attempt to dive towards the woman, but the root-like vines have wrapped your legs and are actively pulling you into the earth. The woman turns to leave as you are drawn down to your neck in the moss-covered ground. It takes hours of wriggling to free yourself."
          ],
          "effects": [
            "Start next scenario with 3 discarded card(s)"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "Drop your weapons.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You drop your weapons as a sign of respect, and the old woman silently recalls the roots into the earth. With a subtle shrug, she invites you to share a meal of root vegetables, wordlessly enjoying the company. Before you leave, she rubs each of your weapons with a purple vegetable, then wanders off into the forest. Strange."
          ],
          "effects": [
            "During the first round of the next scenario, each character adds POISON to all of their attacks performed."
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    }
  },
  "58": {
    "number": 58,
    "code": "RE-58",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "The morning tranquility is suddenly disturbed by a green-clad familiar face tumbling out of the underbrush. Your old friend the Silent Knife dusts themselves off, panting as they scan the horizon. They cast a furtive look over their shoulder before they finally spot you.",
      "\"Is that? It is!\" You're not sure if it's relief or the formulation of a plan playing across their face. \"Perfect timing, as always. Here, take this.\"",
      "Gain \"Major Element Potion\" 045.",
      "\"Hang onto that, I'll come back for it.\" And with that, they take off at a dead sprint towards Gloomhaven.",
      "A moment later, a guard steps out of the underbrush.",
      "\"You there! Did you see an assassin pass by here? They murdered an alchemist and made off with their potions!\" You reflexively push the potion deeper into your satchel, although he narrows his eyes nearly imperceptibly."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Turn over the potion and point him in the direction of the Silent Knife.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You hand off the potion and point out which way the Silent Knife ran. The guard thanks you for your help and rushes off in hot pursuit."
            ],
            "effects": [
              "Lose Item 045",
              "Gain 1 Reputation with The Military",
              "Add Road Event R-60 to the deck",
              "Lose 'Friend Of The Silent Knife' trait"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-60"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "B",
        "prompt": "Try to throw him off the Silent Knife's trail.",
        "outcomes": [
          {
            "condition": "Party has trait: Persuasive",
            "narrative": [
              "You spin a long-winded yarn about how a brigand held you at dagger-point, threatening your life, then ran off to the right. You watch the guard sprint off, knowing full well your friend went left."
            ],
            "effects": [
              "Add Road Event R-60 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-60"
              }
            ],
            "disposition": "remove"
          },
          {
            "condition": "Otherwise",
            "narrative": [
              "Under pressure, you point in the first wrong direction you can think of: the way he just came from. \"Empty your bags!\" he orders. He confiscates the potion and writes you a written notice of a court date."
            ],
            "effects": [
              "Lose Item 045",
              "Lose 1 Reputation with The Military",
              "Add City Event C-40 to the deck",
              "Add Road Event R-60 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "city",
                "code": "C-40"
              },
              {
                "deck": "road",
                "code": "R-60"
              }
            ],
            "disposition": "remove"
          }
        ]
      },
      {
        "label": "C",
        "prompt": "It's just like the Silent Knife to leave you to clean up their mess. Kill the guard.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "Two quick blows is all it takes, then it's a simple matter to dispose of them in a spot they won't be found. The Silent Knife owes you one."
            ],
            "effects": [
              "Add Road Event R-60 to the deck"
            ],
            "sectionLinks": [],
            "unlocksScenarios": [],
            "addsEvents": [
              {
                "deck": "road",
                "code": "R-60"
              }
            ],
            "disposition": "remove"
          }
        ]
      }
    ],
    "optionA": {
      "prompt": "Turn over the potion and point him in the direction of the Silent Knife.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You hand off the potion and point out which way the Silent Knife ran. The guard thanks you for your help and rushes off in hot pursuit."
          ],
          "effects": [
            "Lose Item 045",
            "Gain 1 Reputation with The Military",
            "Add Road Event R-60 to the deck",
            "Lose 'Friend Of The Silent Knife' trait"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-60"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Try to throw him off the Silent Knife's trail.",
      "outcomes": [
        {
          "condition": "Party has trait: Persuasive",
          "narrative": [
            "You spin a long-winded yarn about how a brigand held you at dagger-point, threatening your life, then ran off to the right. You watch the guard sprint off, knowing full well your friend went left."
          ],
          "effects": [
            "Add Road Event R-60 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-60"
            }
          ],
          "disposition": "remove"
        },
        {
          "condition": "Otherwise",
          "narrative": [
            "Under pressure, you point in the first wrong direction you can think of: the way he just came from. \"Empty your bags!\" he orders. He confiscates the potion and writes you a written notice of a court date."
          ],
          "effects": [
            "Lose Item 045",
            "Lose 1 Reputation with The Military",
            "Add City Event C-40 to the deck",
            "Add Road Event R-60 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "city",
              "code": "C-40"
            },
            {
              "deck": "road",
              "code": "R-60"
            }
          ],
          "disposition": "remove"
        }
      ]
    },
    "optionC": {
      "prompt": "It's just like the Silent Knife to leave you to clean up their mess. Kill the guard.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "Two quick blows is all it takes, then it's a simple matter to dispose of them in a spot they won't be found. The Silent Knife owes you one."
          ],
          "effects": [
            "Add Road Event R-60 to the deck"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [
            {
              "deck": "road",
              "code": "R-60"
            }
          ],
          "disposition": "remove"
        }
      ]
    }
  },
  "59": {
    "number": 59,
    "code": "RE-59",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "After an early start out the city gates this morning, you're still clustered with a group of early riser travelers. Each of you is trying to give some separation, but you're awkwardly all traveling the same direction, so it may be hours before you stop staring at the back of their heads.",
      "The problem quickly solves itself, though: riding up on horses, a band of rough men overtake and surround your group. They look grim and dangerous, and you immediately pull out your weapons as they approach. As the encounter is about to come to blows, you hear a familiar laugh-it's the Silent Knife, riding with these miscreants."
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Call out to the Silent Knife.",
        "outcomes": [
          {
            "condition": "Trait Friend of The Silent Knife is present",
            "narrative": [
              "\"Well, if it isn't my old crew.\" The Silent Knife, still clad in dark leather armor, leaps down from a svelte-looking horse and comes over to greet you. \"You know what? This lot gets a pass.\"",
              "The Silent Knife winks at you and whispers. \"Sorry for the scare. I just slum it with these guys for some entertainment between jobs.\""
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
              "\"Huh, not ringing a bell, somehow. Now turn over your gold!\""
            ],
            "effects": [
              "Resolve Outcome B"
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
        "prompt": "Attack. Friend or not, those who prey on the weak should be brought to justice.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You see the bandits form up, and you mount your strike. Some are scared off by your ferocity, but others engage you hungrily. The Silent Knife throws a few good daggers, too, before they ride off."
            ],
            "effects": [
              "Start next scenario with 2 damage",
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
      "prompt": "Call out to the Silent Knife.",
      "outcomes": [
        {
          "condition": "Trait Friend of The Silent Knife is present",
          "narrative": [
            "\"Well, if it isn't my old crew.\" The Silent Knife, still clad in dark leather armor, leaps down from a svelte-looking horse and comes over to greet you. \"You know what? This lot gets a pass.\"",
            "The Silent Knife winks at you and whispers. \"Sorry for the scare. I just slum it with these guys for some entertainment between jobs.\""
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
            "\"Huh, not ringing a bell, somehow. Now turn over your gold!\""
          ],
          "effects": [
            "Resolve Outcome B"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Attack. Friend or not, those who prey on the weak should be brought to justice.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You see the bandits form up, and you mount your strike. Some are scared off by your ferocity, but others engage you hungrily. The Silent Knife throws a few good daggers, too, before they ride off."
          ],
          "effects": [
            "Start next scenario with 2 damage",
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
  "60": {
    "number": 60,
    "code": "RE-60",
    "deck": "road",
    "startingDeck": false,
    "front": [
      "\"Thanks for your help with that guard.\" Up ahead, leaning against a tree, is your old friend the Silent Knife. They're referring to you covering for their recent hit and theft of an element potion. \"It was all a big misunderstanding, really, and I could've talked my way out of it I'm sure, but I appreciate your help all the same.\"",
      "The Silent Knife gives a winning smile. \"So, as promised, I'm back for it. Hand it over, would you?\""
    ],
    "options": [
      {
        "label": "A",
        "prompt": "Give the Silent Knife the potion (requires \"Item 045\" Item 045).",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "\"Oh, it's beautiful. Even better than I remembered, thank you so much for keeping it safe for me. You're really the perfect crew, shame I'm retired.\" The Silent Knife looks up for a moment, then snaps their fingers. \"Ah! I found something else I thought you'd like.\""
            ],
            "effects": [
              "Lose Item 045",
              "Gain 1 Random Item Design",
              "Start next scenario with Safeguard"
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
        "prompt": "Refuse to give the Silent Knife the potion back.",
        "outcomes": [
          {
            "condition": null,
            "narrative": [
              "You explain that, while you would help under other circumstances, you won't be able to return the potion to them.",
              "\"Sure, right. I see how it is. I thought I was pretty clear that I was going to come back 'round for it, and that I was just giving it to you for safekeeping. But that's fine, I'll be more careful about where I place my trust in the future.\""
            ],
            "effects": [
              "Lose 'Friend Of The Silent Knife' trait"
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
      "prompt": "Give the Silent Knife the potion (requires \"Item 045\" Item 045).",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "\"Oh, it's beautiful. Even better than I remembered, thank you so much for keeping it safe for me. You're really the perfect crew, shame I'm retired.\" The Silent Knife looks up for a moment, then snaps their fingers. \"Ah! I found something else I thought you'd like.\""
          ],
          "effects": [
            "Lose Item 045",
            "Gain 1 Random Item Design",
            "Start next scenario with Safeguard"
          ],
          "sectionLinks": [],
          "unlocksScenarios": [],
          "addsEvents": [],
          "disposition": "remove"
        }
      ]
    },
    "optionB": {
      "prompt": "Refuse to give the Silent Knife the potion back.",
      "outcomes": [
        {
          "condition": null,
          "narrative": [
            "You explain that, while you would help under other circumstances, you won't be able to return the potion to them.",
            "\"Sure, right. I see how it is. I thought I was pretty clear that I was going to come back 'round for it, and that I was just giving it to you for safekeeping. But that's fine, I'll be more careful about where I place my trust in the future.\""
          ],
          "effects": [
            "Lose 'Friend Of The Silent Knife' trait"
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
