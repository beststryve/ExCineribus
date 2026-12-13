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

    // Live campaign state is loaded from ./campaign.json (cached offline by sw.js).
    // Empty-schema defaults prevent stale hardcoded fallback drift.
    let CAMPAIGN_SCENARIOS = [];
    let ORGANIZATIONS = [];
    let PARTY_MEMBERS = { current: [], previous: [] };
    let FIGURE_BIOS = {};
    let CAMPAIGN_SHEET = {
      partyName: 'Ex Cineribus',
      inspiration: 0,
      reputationAdjustments: {},
      reputationPeaks: {},
      reputationLocksUnlocked: {},
      reputationMilestonesTriggered: {},
      additionalReputationSections: [],
      prosperity: { level: 1, checks: 0, sectionUnlocked: null },
      greatOakSanctuary: { donations: 0, goldDonated: 0, prosperityMilestonesClaimed: 0 },
      imbuement: { checks: 0 },
      firstRetirementTriggered: false,
      firstRetirementSection: '68.4',
      classesUnlocked: [],
      notes: ''
    };
    let CAMPAIGN_VERSION = 0;
    let CAMPAIGN_UPDATED_AT = '';
    let CAMPAIGN_READ_SECTIONS = [];
    let CAMPAIGN_EVENT_DECKS = {
      road: { inDeck: [], drawn: [], completed: [], log: [] },
      city: { inDeck: [], drawn: [], completed: [], log: [] }
    };
