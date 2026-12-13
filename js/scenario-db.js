/**
 * Ex Cineribus — Modular Scenario & Section Book Database (Database-Only / Spoiler-Free)
 * Stores verified Gloomhaven 2nd Edition scenario introductions, branching section book entries,
 * special-rule token decks, mid-scenario spawns/escorts, and conclusion reward/unlock branches.
 *
 * Strictly database-only (<#>D): never surfaces unplayed scenarios or hidden conclusions on
 * Timeline, Story So Far, Scenario Guide, World Map, People, Locations, Achievements, or Flowchart.
 */
(function () {
  const SCENARIO_DB = {
    '43': {
      number: 43,
      title: 'Chasing Secrets',
      mapCoord: 'L1',
      location: 'Watcher Mountains',
      complexity: '2/3',
      designer: 'Dennis Vögele',
      sourcePage: 'Page 52',
      unlockedBy: '110.4',
      goals: 'Unknown at this time.',
      mapLayout: ['04-B', '06-B', '13-B', '13-E'],
      introduction: [
        '"For three centuries we\'ve kept watch," Olenna Trice, Candlekeeper of the Vigil, stands unmoving between you and your goal in the far distance: an overturned wagon full of stolen books, one of which holds the secret to unlocking the true power within the Eye of the Elements.',
        '"Ten generations of humans preparing for the Enemy\'s return," Trice continues, "and now that the Enemy is upon us, this pack of mongrels think themselves better suited to face it than the Vigil."',
        'Spymaster Argeise speaks from your side, doing her best to mask her contempt for the bigoted leader of the Vigil. "Olenna, we can work together. All we need is one of those books—"',
        '"No." Trice\'s voice is like granite. "It\'s not a dog\'s place to know its master\'s ways. You don\'t need our secrets, because you don\'t share our destiny. Now, run home, little bloodhound, before I have you muzzled."',
        'Argeise boils in anger, but she manages one last plea: "This doesn\'t have to end in bloodshed—"',
        '"It BEGAN in bloodshed, Quatryl!" Trice rages over the Spymaster, "Every drop of Vigil blood you spill serves the Enemy. And Servants of the Enemy—" she calls this last phrase out to her gathered soldiers, who reply as one:',
        '"—Will burn in our flame!"',
        'Argeise\'s patience breaks. "We\'re leaving with those books," the Spymaster shouts. "If you won\'t give them to us, we\'ll kill you and take them!"',
        '"There\'s nothing so adorable as a Quatryl that thinks it\'s frightening," Trice laughs as she pulls a scroll from a case at her hip.',
        'She holds the parchment aloft and it turns to ash in her hand, releasing its elemental energy into her sword and shield. "You think you\'re worthy to face the Enemy?" she scoffs as her shield shines with glowing light and her sword bursts into flame, "Very well..."',
        '"Convince me."'
      ],
      initialLinks: [
        {
          condition: 'When door ① is opened',
          section: '86.2',
          label: 'Door ① Opened → Read § 86.2'
        }
      ],
      sections: {
        '86.2': {
          code: '86.2',
          title: 'Chasing Secrets',
          triggerLabel: 'When door ① is opened',
          roomKey: '86.2(1)',
          specialRulesIntro:
            'Shuffle numbered tokens ①–⑥ face-down. These represent Candlekeeper Trice\'s scrolls. At the start of each round, flip over two of these tokens. If you ever need to flip a token and there are none face-down, first flip over all face-up tokens and shuffle them face-down. Candlekeeper Trice then performs the two abilities from the following list corresponding to the tokens flipped:',
          tokenDeck: {
            id: 'trice-scrolls',
            name: 'Candlekeeper Trice\'s Scrolls',
            drawPerRound: 2,
            tokens: [
              {
                num: 1,
                text: 'Regenerate, Ward, Strengthen, Bless (self).',
                icons: ['regenerate', 'ward', 'strengthen', 'bless']
              },
              {
                num: 2,
                text: 'Whenever a character is attacked this round, they must discard one card from their hand, if able. Muddle (Target all).',
                icons: ['muddle', 'target']
              },
              {
                num: 3,
                text: 'Teleport the furthest character to the hex occupied by the nearest character and simultaneously teleport the nearest character to the hex occupied by the furthest character.',
                icons: ['teleport']
              },
              {
                num: 4,
                text: 'Shield 2 (self) — Round Bonus.',
                icons: ['shield']
              },
              {
                num: 5,
                text: 'Whenever Candlekeeper Trice is attacked this round, the attacker gains Poison. If the attacker already has Poison, they suffer hazardous terrain damage instead.',
                icons: ['poison']
              },
              {
                num: 6,
                text: 'All monsters except Candlekeeper Trice add +2 Move to their move abilities this round.',
                icons: ['move']
              }
            ]
          },
          links: [
            {
              condition: 'When Candlekeeper Trice is defeated',
              section: '59.3',
              label: 'Candlekeeper Trice Defeated → Read § 59.3'
            }
          ]
        },
        '59.3': {
          code: '59.3',
          title: 'Chasing Secrets',
          triggerLabel: 'When Candlekeeper Trice is defeated',
          stopsTokenDeck: 'trice-scrolls',
          narrative: [
            'Olenna stumbles back and falls. "Stop!" she drops her sword, "I yield. Your strength is proven—you\'ll have what you seek."',
            '"The Vigil is a tick on Gloomhaven\'s belly," Argeise fumes by your side. "Killing her would be a boon to the city."',
            '"Know this, then, you treacherous pup," the Candlekeeper snarls. "If I die, the soldiers behind me will set those books aflame before allowing them to fall into your hands."',
            'You take a look around and see that Trice isn\'t bluffing. A few Vigil torchbearers inch toward the wagon—but you might be able to stop them if you\'re quick enough. The Candlekeeper pants in the mud at your feet, her eyes fixed squarely on yours.'
          ],
          choices: [
            {
              condition: 'If you accept Candlekeeper Trice\'s surrender',
              section: '41.2',
              label: 'Accept Surrender → Read § 41.2',
              tone: 'amber'
            },
            {
              condition: 'If you choose to kill her',
              section: '77.1',
              label: 'Kill Candlekeeper Trice → Read § 77.1',
              tone: 'crimson'
            }
          ]
        },
        '41.2': {
          code: '41.2',
          title: 'Chasing Secrets',
          triggerLabel: 'Accepted Candlekeeper Trice\'s surrender',
          narrative: [
            'You sheathe your weapons. You won\'t execute a surrendering foe—even one as dangerous as the leader of the Vigil.',
            'Trice releases what she\'d thought was her last breath. "Well fought, warriors." She nods with respect as a soldier helps her to her feet and unstraps the shield from her broken arm.',
            'She picks up a dusty black tome. "If there are humans among you," she says, "they may join in our Sharing of Knowledge tonight. The rest of you may remain here in peace, and at dawn you will have the answers you seek."',
            'Argeise spits and walks back to your mounts. "Happier to camp with these animals than those," she shoots you a dirty glare as she pulls supplies from her saddlebag.'
          ],
          choices: [
            {
              condition: 'If you have HUMAN in your party',
              section: '80.3',
              label: 'Party has HUMAN → Read § 80.3',
              tone: 'emerald'
            },
            {
              condition: 'Otherwise (no HUMAN in party)',
              section: '106.1',
              label: 'No HUMAN in Party → Read § 106.1',
              tone: 'sky'
            }
          ]
        },
        '77.1': {
          code: '77.1',
          title: 'Chasing Secrets',
          triggerLabel: 'Chose to kill Candlekeeper Trice',
          roomKey: '77.1',
          narrative: [
            'Surrender is for those with honor. The Candlekeeper and her Vigil thugs would kill anyone in Gloomhaven for the crime of not being human, and their hoarding of information about the Gloom puts the entire continent at risk. You do need to know how to unlock the power of the Eye...but you also really don\'t like the Vigil.',
            'Your weapon falls and Trice gives a surprised grunt. "Traitors," she struggles out with her last breath, "You...doom us all." And then it\'s done.',
            'The crowd is still. The torches flicker. Then, the moment breaks, and the Vigil soldiers storm forward in a rage. True to Olenna\'s word, you see torchbearers running toward the wagon, intent on burning the lore before you can get to it.'
          ],
          specialRules: [
            'Each character may recover up to four cards from their lost piles.',
            'Bookshelf (a) has 4+L×C hit points. It is an ally to you and an enemy to all monsters. If it is destroyed, the scenario is lost.',
            'Spawn one Stone Construct and two City Guards at (b). They are all normal for two characters, the Guards are elite and the Construct is normal for three characters, and they are all elite for four characters.'
          ],
          escorts: [
            {
              type: 'Escort',
              name: 'Bookshelf (a)',
              health: '4+LxC',
              init: 99
            }
          ],
          links: [
            {
              condition: 'When all enemies are dead',
              section: '132.4',
              label: 'All Enemies Dead → Read § 132.4'
            }
          ]
        },
        '80.3': {
          code: '80.3',
          title: 'Chasing Secrets',
          isConclusion: true,
          branchLabel: '§ 80.3 — Accepted Surrender (HUMAN in Party)',
          narrative: [
            'That evening at the Vigil stronghold, Candlekeeper Olenna Trice gathers her troops around a large fire and raises her hand, beginning the ritual called the Sharing of Knowledge.',
            '"The Vigil guards the knowledge of the Enemy. But humans are mortal, and the lore we keep must never be lost. Tonight, we ensure that knowledge survives our deaths. While light still burns, we keep our watch—."',
            'The congregation completes the oath: "—The smallest flame defeats the dark."',
            'One by one, the Vigil troops rise and relate to each other the knowledge the Vigil has hoarded for centuries:',
            '"The Enemy is chained to its master. It cannot be killed until its chain is unmade."',
            '"The Enemy anchored the chain to our realm with the power it bound in the Eye."',
            '"The binding will break if the Eye is reattuned with a ritual performed at a shrine. We\'ve looked, but we don\'t know where that temple lies—though we have found the Rite to Unbind."',
            '"Hold," Olenna interrupts the proceedings. "That\'s enough. Warriors, you have your answers. To release the Eye\'s true power, you must perform this ritual. We will give you the incantation, but we cannot show you the way to the temple. Now go—our duty is done."',
            '"And this does not make us allies," the Candlekeeper says. "When you fall before the Enemy, the Vigil will claim our destiny as purifiers of the world."',
            'As you leave, you catch sight of a map stuffed into a pile of books, bearing a handwritten note that reads "Place of power?". You slip the map into your pack. While you search for that temple, you might as well take a look at this other place too.'
          ],
          summaryEvents: [
            'After sparing Candlekeeper Olenna Trice, human party members attend the Vigil\'s Sharing of Knowledge ritual around the fire at the Vigil stronghold.',
            'The Vigil reveals that the Enemy is chained to its master and anchored to this realm by power bound in the Eye of the Elements; breaking that binding requires performing the Rite to Unbind at an unknown temple.',
            'Olenna grants the incantation while declaring the Vigil are not allies. On the way out, the party pockets a map tucked into a pile of books labeled "Place of power?" (draw one random side scenario).'
          ],
          rewards: [
            { type: 'Prosperity', label: 'Gain 1 Prosperity' },
            { type: 'Note', label: 'Draw one random side scenario' },
            { type: 'Global Achievement', label: 'The Candle Kept' }
          ],
          conditionalUnlocks: [
            {
              scenarioNumber: 44,
              title: 'Temple of the Elements',
              requiresComplete: 40,
              requiresTitle: 'Wetlands Ambush',
              conditionText: 'If Wetlands Ambush (40) is complete: New Scenario: Temple of the Elements (44)'
            }
          ]
        },
        '106.1': {
          code: '106.1',
          title: 'Chasing Secrets',
          isConclusion: true,
          branchLabel: '§ 106.1 — Accepted Surrender (No HUMAN in Party)',
          narrative: [
            'Argeise sulks while setting up camp, but once the bonfire is lit, she removes a small metal instrument from her pack. She plays a simple melody for a while as she puffs clouds of crackling blue smoke from her pipe, and her anger over Olenna\'s survival slowly ebbs.',
            '"I understand why you let her live," the Spymaster grunts—the first words she\'s spoken in hours. "Killing a surrendering foe...It would have been a disgrace."',
            'At dawn, a soldier approaches in Vigil colors. "Coward," Argeise mutters, "she couldn\'t even come herself."',
            '"Greetings, warriors," the soldier calls. "As promised, the Candlekeeper sends the knowledge you seek."',
            '"The Gloom corrupted the Eye of the Elements long ago, sealing away its true power," the courier reports, handing you a rune-covered scroll. "The Vigil discovered a ritual that can break that seal, but it must be performed at a specific temple somewhere in the wilderness—and we don\'t know where."',
            'The soldier stands tall. "And, finally, the Candlekeeper was clear. This discharges the Vigil\'s duty to you. When you fall to the Enemy, the Vigil will rise to our destiny. Your strength has earned our respect...but we are not your allies."',
            '"Not a problem," Argeise spits, tucking the ritual scroll into a saddlebag. "Mission accomplished, friends. Drinks on me back at the Brown Door."'
          ],
          summaryEvents: [
            'After sparing Candlekeeper Olenna Trice, the party camps with Spymaster Argeise, who grudgingly concedes that killing a surrendering foe would have been a disgrace.',
            'At dawn, a Vigil courier delivers a rune-covered ritual scroll explaining that the Gloom corrupted and sealed the Eye of the Elements, and that breaking the seal requires performing the ritual at an unknown wilderness temple.',
            'The courier declares the Vigil\'s duty discharged—respect earned, but not allies—and Argeise tucks the scroll away, promising drinks back at the Brown Door.'
          ],
          rewards: [
            { type: 'Prosperity', label: 'Gain 1 Prosperity' },
            { type: 'Global Achievement', label: 'The Candle Kept' }
          ],
          conditionalUnlocks: [
            {
              scenarioNumber: 44,
              title: 'Temple of the Elements',
              requiresComplete: 40,
              requiresTitle: 'Wetlands Ambush',
              conditionText: 'If Wetlands Ambush (40) is complete: New Scenario: Temple of the Elements (44)'
            }
          ]
        },
        '132.4': {
          code: '132.4',
          title: 'Chasing Secrets',
          isConclusion: true,
          branchLabel: '§ 132.4 — Killed Candlekeeper Trice',
          narrative: [
            'Argeise wipes the muck of battle from her face. The Vigil soldiers lie in the dirt around you. "They\'re not truly gone, unfortunately. There are still plenty of Vigil sympathizers back in the city, in the military especially. But after living with them—working with them—for so long... it felt good to deal a blow to these snakes. To that one especially." She jerks her head to the Candlekeeper\'s body.',
            'You stamp out the final embers and dig through the books you managed to salvage, looking for something that can help you figure out how to unlock the true power within the Eye of the Elements.',
            'Soon, you find a small tome bound in tattered black leather: Elemental Conduits & Rituals of Attunement. You toss it in a saddlebag and ride with Argeise back to Gloomhaven. That was a lot of work for a tiny little book—it had better hold the answers you need.'
          ],
          summaryEvents: [
            'After slaying Candlekeeper Olenna Trice and defeating the enraged Vigil reinforcements before they could burn the wagon, Spymaster Argeise remarks that Vigil sympathizers remain in Gloomhaven but welcomes dealing them a blow.',
            'Stamping out the embers, the party salvages a tattered black-leather tome titled "Elemental Conduits & Rituals of Attunement" from the wagon and rides back to Gloomhaven with Argeise.'
          ],
          rewards: [
            { type: 'Prosperity', label: 'Gain 1 Prosperity' },
            { type: 'Global Achievement', label: 'The Candle Extinguished' }
          ],
          conditionalUnlocks: [
            {
              scenarioNumber: 44,
              title: 'Temple of the Elements',
              requiresComplete: 40,
              requiresTitle: 'Wetlands Ambush',
              conditionText: 'If Wetlands Ambush (40) is complete: New Scenario: Temple of the Elements (44)'
            }
          ]
        }
      }
    },
    '69': {
      number: 69,
      title: 'Corrupted Cove',
      mapCoord: 'I9',
      location: 'Misty Sea',
      complexity: '2/3',
      designer: 'Adam Sadler, Brady Sadler, Drew Penn',
      sourcePage: 'Page 84',
      unlockedBy: '132.1',
      goals: 'The scenario is complete when the Giant Ooze is dead. At the end of that round, read 36.2.',
      scenarioEffects: [
        'Each character gains Curse, Curse.'
      ],
      mapLayout: ['13-F', '13-C', '04-D'],
      introduction: [
        'You arrive at a cluster of run-down shanties along the Hook Coast. A map and a letter you found sent you here to track down the source of an impurity poisoning the water. You show the villagers the crudely drawn map, and they tell you the cove you\'re looking for is surrounded by tall cliffs and is inaccessible by land. This just gets better and better. You borrow a small boat from an old Valrath fisherwoman and set out to sea.',
        'As you navigate to the spot marked on the map, you grow confident something is indeed quite wrong here. The typically refreshing smell of seawater is overcome by something putrid and rancid. As you row between rocky outcroppings, you spot a dark cavern buried into a cliff face. Viscous, sickly, green-and-black water oozes out into the sea.',
        'You moor the boat inside the cavern, gagging on the smell, and jump out onto a sticky stone floor. You are resolved to find the source of this horrid sludge, but the Lurkers in front of you seem to have other ideas.'
      ],
      initialLinks: [
        {
          condition: 'When door ① is opened',
          section: '76.2',
          label: 'Door ① Opened → Read § 76.2'
        }
      ],
      sections: {
        '132.1': {
          code: '132.1',
          title: 'Random Scenario: Corrupted Cove',
          isUnlockSection: true,
          triggerLabel: 'Random Side Scenario (Reward from Scenario 43, § 80.3)',
          narrative: [
            'You flip over the crudely drawn map of the Hook Coast you found, and reread the final paragraph of the letter on the back: "The sea is poisoned with an inky blackness. Instead of breathing in the refreshing smell of saltwater, we choke on a foul, putrid stench. Your aunt showed me a piranha pig she pulled out of the Misty Sea last week – its fins and flesh were rotting away, despite it still being alive. We can\'t fish enough food for ourselves, let alone to sell and make a living. Please, send help."',
            'Whoever was carrying this letter clearly didn\'t make it to their intended destination. You bring it to First Shield Harmon, hoping they\'ll send their city guard out to help.',
            '"Yours isn\'t the first report of this inexplicable rot we\'ve received. I wish we could help, but we\'re understaffed and overwhelmed as it is. It kills me, but we just can\'t spare anyone to look into issues outside the city walls right now. Maybe someone will get to it one day."',
            'Sounds like that someone, for better or worse, is you.'
          ],
          rewards: [
            { type: 'New Scenario', label: 'Corrupted Cove', scenarioNumber: 69 }
          ]
        },
        '76.2': {
          code: '76.2',
          title: 'Corrupted Cove',
          triggerLabel: 'When door ① is opened',
          roomKey: '76.2(1)',
          resetsRoundTracker: true,
          narrative: [
            'Battling through the Lurkers, you make your way into the main chamber of the cavern, which is dripping with a thick, repulsive slime. At the center of the room sits a massive lump of sentient ooze, pulsating with malignant bile.',
            'Around you, other dark creatures emerge from the gunge. The mass in the center seems to be controlling them. If you can find some way to destroy it, you may be able to end this corruption.'
          ],
          specialRules: [
            'The elite Ooze at the center of the room is the Giant Ooze. It has H×C hit points. In addition, place 2×C numbered tokens on the Giant Ooze. The Giant Ooze gains Shield 1 for each token and one is removed whenever an Ooze dies. Any character adjacent to the Giant Ooze may forgo their top action for their turn (discarding the card instead) to remove one token. The Giant Ooze skips all move abilities and is immune to forced movement.',
            'Set the round tracker to 1. At the start of rounds 3, 6, 9, 12, etc. spawn one Ooze in a hex adjacent to ⓐ. At the start of rounds 4, 7, 10, 13, etc. spawn one Ooze in a hex adjacent to ⓑ. At the start of rounds 5, 8, 11, 14, etc. spawn one Ooze in a hex adjacent to ⓒ. These Oozes are all normal for two characters, elite each second spawn for three characters, and all elite for four characters.',
            'If any character ends their turn in any of the hexes ⓐ, ⓑ, or ⓒ, that character may remove that water tile and place it on their mat. Oozes will no longer spawn at that location and whenever a character with a water tile on their mat would gain Poison, prevent the condition. These water tiles may not otherwise be destroyed or relocated.'
          ],
          links: [
            {
              condition: 'When the Giant Ooze is dead (at the end of that round)',
              section: '36.2',
              label: 'Giant Ooze Dead (End of Round) → Read § 36.2'
            }
          ]
        },
        '36.2': {
          code: '36.2',
          title: 'Corrupted Cove',
          isConclusion: true,
          branchLabel: '§ 36.2 — Corrupted Cove (Giant Ooze Defeated)',
          narrative: [
            'Unable to sustain itself any longer, the giant mass quivers, then loses its form, its gelatinous goo spreading all over the slimy floor. The other creatures around you dissolve into the muck, as well. You wipe the ooze from your weapons and your body, thankful this malignant evil has now been destroyed. It will take time for this creature\'s vile poison to dissipate from the ocean outside, but at least it won\'t get any worse.',
            'You head back to the village to report your success to the fishermen.'
          ],
          summaryEvents: [
            'Defeated, the Giant Ooze loses its form and dissolves across the cavern floor, causing the remaining dark creatures to dissolve into the muck as well.',
            'With the source of the malignant poison destroyed, the party returns to the Hook Coast village to report their success to the fishermen.'
          ],
          rewards: [
            { type: 'Prosperity', label: 'Gain 1 Prosperity' },
            { type: 'XP', label: 'Each character gains 15 XP' }
          ]
        }
      }
    }
  };

  function getScenarioEntry(scNum) {
    if (scNum === null || scNum === undefined) return null;
    return SCENARIO_DB[String(scNum)] || null;
  }

  function getSectionEntry(scNum, secCode) {
    const sc = getScenarioEntry(scNum);
    if (!sc || !sc.sections) return null;
    const clean = String(secCode || '').replace(/^[#§\s]+/, '').replace(/\([^)]*\)$/, '').trim();
    return sc.sections[clean] || null;
  }

  function getConclusionBranches(scNum) {
    const sc = getScenarioEntry(scNum);
    if (!sc || !sc.sections) return [];
    return Object.values(sc.sections).filter((s) => s && s.isConclusion);
  }

  function getTokenDeckDef(scNum, deckId) {
    const sc = getScenarioEntry(scNum);
    if (!sc || !sc.sections) return null;
    for (const sec of Object.values(sc.sections)) {
      if (sec && sec.tokenDeck && (!deckId || sec.tokenDeck.id === deckId)) {
        return sec.tokenDeck;
      }
    }
    return null;
  }

  function isBranchingRoomHidden(scNum, roomName) {
    const sc = getScenarioEntry(scNum);
    if (!sc || !sc.sections) return false;
    const clean = String(roomName || '').replace(/^[#§\s]+/, '').replace(/\([^)]*\)$/, '').trim();
    // Hide mid-scenario / conclusion branching rooms from the raw top room bar
    // (they are triggered progressively via the Scenario Section Flow panel).
    if (!sc.sections[clean]) return false;
    // Allow initial door room (e.g. 86.2(1)) to remain visible if user prefers clicking it,
    // while hiding deeper branching/conclusion rooms until triggered.
    const isInitial = (sc.initialLinks || []).some((l) => l.section === clean);
    return !isInitial;
  }

  function registerScenarios(entries) {
    if (!entries || typeof entries !== 'object') return;
    Object.keys(entries).forEach((key) => {
      const incoming = entries[key];
      if (!incoming || typeof incoming !== 'object') return;
      const existing = SCENARIO_DB[key];
      if (existing) {
        SCENARIO_DB[key] = {
          ...existing,
          ...incoming,
          sections: {
            ...(existing.sections || {}),
            ...(incoming.sections || {})
          }
        };
      } else {
        SCENARIO_DB[key] = incoming;
      }
    });
  }

  window.EX_CINERIBUS_SCENARIO_DB = SCENARIO_DB;
  window.ScenarioDB = {
    registerScenarios,
    getScenario: getScenarioEntry,
    getSection: getSectionEntry,
    getConclusions: getConclusionBranches,
    getTokenDeck: getTokenDeckDef,
    isBranchingRoomHidden
  };
})();
