(function () {
  const STORY_COVER_IMAGE = './assets/story/cover.jpg';
  const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];

  const STORY_CHAPTERS = [
    {
      id: 'ch-01',
      image: './assets/story/ch-01.jpg',
      era: 'Act I · Blood-Red Coin',
      title: 'The Sleeping Lion & The Ledger',
      scenarios: ['0', '1', '2'],
      location: 'Gloomhaven → Dagger Forest → Still River',
      quote: 'Two employers, one job. We thought we were clever—until the blood-red pouch hit the table and the crypt opened onto The Gloom.',
      quoteAttr: 'The Sleeping Lion Inn, Gloomhaven',
      paragraphs: [
        'It started the way most bad decisions in Gloomhaven start: over watered-down ale at The Sleeping Lion Inn. Jekserah—a Valrath merchant with more coin than scruples—offered to pay us to clear out bandits raiding her caravans outside the walls. Before we had even left the Boiler\'s District, First Shield Nithran Harmon cornered us in an alley with a counter-offer from the City Guard: put those same bandits down, and collect a military bounty on top of it. Two employers, one job. We thought we were clever.',
        'We tracked the brigands into the Dagger Forest and found them drunk around looted chests—until a sharp-eyed lookout spotted us behind a tree and ruined the ambush. When the dust settled, the valuables were already gone, leaving only a rusty lockbox, empty red coin pouches, and a ledger. That ledger changed everything: someone inside Gloomhaven and someone just north of the city were paying those bandits to spy on the military\'s movements. We took our city coin, met Jekserah back at the Lion, and felt the weight of the blood-red pouch she pressed into our hands.',
        'Harmon introduced us to Spymaster Argeise Gantry, whose network pointed us north along the Still River. Deep inside an ancient crypt, we found hooded cultists chanting before a black, gaping tear in reality—summoning horrors from the void for something they called "The Gloom." When we cut them down and tossed a stone into that abyss, runes of all six elements flared to life around the altar. A dying Orchid cultist laughed through his blood, warning us that The Gloom would consume this world. We left that crypt knowing we were out of our depth—and paid informants until a drunken arms merchant pointed us toward a "magic ghost" who understood elemental magic.'
      ]
    },
    {
      id: 'ch-02',
      image: './assets/story/ch-02.jpg',
      era: 'Act I · Blood-Red Coin',
      title: 'Where the Stone Fell',
      scenarios: [],
      eventTitles: ['Stryve the Cragheart: KIA', 'Onyx the Bruiser: Joins The Party'],
      location: 'Copperneck Trail',
      quote: 'Who could have guessed... ranged attacks.',
      quoteAttr: 'Stryve the Cragheart — Last words on the Copperneck Trail',
      paragraphs: [
        'Not everyone who walked out of the Sleeping Lion walked back in. Stryve—our towering Savvas Cragheart, steady as bedrock—took one volley too many. "Who could have guessed... ranged attacks," he rasped at the end, stubborn and dry-humored to his last breath. We buried him beneath cairn stones and carried on quieter than before.',
        'It wasn\'t long before Onyx, an Inox Bruiser with scarred knuckles and a mercenary\'s pragmatism, fell in beside us. We needed his shield at the front, and he needed a company that didn\'t ask too many questions.'
      ]
    },
    {
      id: 'ch-03',
      image: './assets/story/ch-03.jpg',
      era: 'Act II · The Aesther & The Ruins',
      title: 'The Crooked Bone & The Lonely Construct',
      scenarios: ['3', '88'],
      location: 'Sinking Market → Copperneck Mountains → East Road',
      quote: 'Its journal broke my heart a little: eons of solitude, bound to guard books it could never leave.',
      quoteAttr: 'Ruined Tower off the East Road',
      paragraphs: [
        'The "magic ghost" turned out to be Hail—an Aesther researcher tucked away in the derelict Crooked Bone tavern on the edge of the Sinking Market. She listened to our account of the Still River rift, consulted a weathered scroll, and sent us trudging through a Copperneck Mountains blizzard to fetch an elemental orb. At the back of a wolf-tracked cavern, we pried a freezing blue sphere from the stone. Back at the Crooked Bone, Hail revealed it was a rift trapped in a spherical barrier—and warned us to keep it close for any future portals. That very night, back at The Sleeping Lion, we found an unsigned note on our pillow: a time, a place, and a crude drawing of a trident rising through a spiral.',
        'Before answering that secret summons, we took a detour off the East Road at the request of Councilwoman Vale\'s daughter, hacking through overgrowth to a ruined tower. Inside, we had to destroy an ancient Arcane Construct—only to pull a humming core from its chest and hear it grind out a sound like "thank you" as it slumped lifeless. Its journal broke my heart a little: eons of solitude, bound to guard books it could never leave. Councilwoman Vale didn\'t care a whit about its soul when we handed over the apparatus, packing it straight off to the University.'
      ]
    },
    {
      id: 'ch-04',
      image: './assets/story/ch-04.jpg',
      era: 'Act II · The Aesther & The Ruins',
      title: 'Caught Between Three Knives',
      scenarios: ['4', '5', '6'],
      location: 'Mixed District → Copperneck → Lingering Swamp',
      quote: 'He tossed a blood-red pouch spilling gold at our feet before vanishing. Every faction in Gloomhaven was playing us against the others.',
      quoteAttr: 'Eastern Wall Crypt, Gloomhaven',
      paragraphs: [
        'The trident-and-spiral note led us to a dingy apartment in the Mixed District and a Savvas named Nilba, speaking for The Sect. They wanted us to keep hunting the black-robed cultists—claiming their master, the Prime Demon, was the only one who could stop the coming calamity, even while Harmon and the Council hunted The Sect itself. We took their gold and headed back into the Coppernecks to clear another mossy crypt.',
        'Soon after, Spymaster Argeise summoned us to the West Barracks with a map she had "borrowed" from The Vigil—ordering us to keep Harmon in the dark and bring back a prisoner. Hail insisted on coming along with the orb. At an overgrown mausoleum bordering the Lingering Swamp, purple smoke spilled from beneath the door; in the chaos of the altar fight, Hail slammed the orb down and shattered the rift in a burst of elemental flame, reducing the undead—and Argeise\'s last lead—to ash. Argeise was furious, and sent us off to investigate livestock losses in the Coppernecks, close the original Still River rift, and steer clear of the Merchant\'s Guild.',
        'We didn\'t stay clear for long. Nilba pointed us to one more crypt below the eastern wall, swearing cultists were massing there. Instead, we walked into an ambush of undead—and a hooded man clapping from the doorway. It had been a honey-pot trap meant for The Sect. He accused Nilba\'s people of plotting to overthrow the Council, offered us better coin to switch sides, and tossed a blood-red pouch spilling gold at our feet before vanishing. Every faction in Gloomhaven was playing us against the others.'
      ]
    },
    {
      id: 'ch-05',
      image: './assets/story/ch-05.jpg',
      era: 'Act III · The Eye & The Cure',
      title: 'The Mountain That Spoke',
      scenarios: ['28'],
      location: 'Watcher Mountains',
      quote: 'Offered one final gift—great wealth, great power, or the thrill of adventure—we chose adventure, because none of us had come this far to sit in a counting house.',
      quoteAttr: 'Sanctum of the Seer, Watcher Mountains',
      paragraphs: [
        'Growing uneasy about carrying an artifact neither we nor Hail fully understood, we followed a Great Oak novice\'s lead up the sheer cliffs of the Watcher Mountains to a colossal triangular door. Inside, stone constructs tested our blood until we realized the truth: the temple itself was the Seer.',
        'The Seer told us Hail\'s orb was only one half of the Eye of the Elements—and that The Gloom is split across planes just like Hail herself, untouchable until both halves are reunited. It warned us Hail knew more than she was telling, and that others guarded the rest of the knowledge we\'d need. Offered one final gift—great wealth, great power, or the thrill of adventure—we chose adventure, because none of us had come this far to sit in a counting house.'
      ]
    },
    {
      id: 'ch-06',
      image: './assets/story/ch-06.jpg',
      era: 'Act III · The Eye & The Cure',
      title: 'Passionivy, Explosions & A New Sawbones',
      scenarios: ['61', '62'],
      eventTitles: ['Scribbles aka "Minotaur" Completes Personal Quest', 'Scribbles aka "Minotaur" the Mindthief Retires', 'Dr. Zoidberg The Sawbones: Joins The Party'],
      location: 'Dagger Forest → Gloomhaven University',
      quote: 'Vermlings burn bright and brief. With his quest fulfilled, Scribbles hung up his blades, and Dr. Zoidberg stitched himself into our empty bunk.',
      quoteAttr: 'Gloomhaven University Ruins',
      paragraphs: [
        'Scribbles—our manic little Vermling Mindthief—had been chasing a cure of his own. Professor Haltrip at the University needed passionivy fruit from a cursed corner of the Dagger Forest, so we fought past enraged bears and hounds to harvest the last undamaged berries.',
        'Back at the University lab, the researcher squeezed the fruit into a green mixture that immediately boiled crimson. We barely sprinted clear before the lab exploded, alarms blaring while a Valrath surgeon with a bonesaw—Dr. Zoidberg—ran past us shouting that the blast had blown the cage doors open. We salvaged the remaining ingredients moments before the whole building collapsed in flames, and the Quatryl finally distilled the cure at home.',
        'Vermlings burn bright and brief. With his quest fulfilled, Scribbles hung up his blades to pursue a quieter life, and Dr. Zoidberg—equal parts terrifying medic and reliable ally—stitched himself into our empty bunk.'
      ]
    },
    {
      id: 'ch-07',
      image: './assets/story/ch-07.jpg',
      era: 'Act IV · Departures & Transformations',
      title: 'The Bear Cub & The Herald of Xorn',
      scenarios: ['66', '58'],
      eventTitles: [
        'Lumi Lovri The Spellweaver: Completes Personal Quest',
        'Lumi Lovri The Spellweaver Retires',
        'Mama and Little The Wildfury: Joins The Party',
        'Onyx The Bruiser: Completes Personal Quest',
        'Onyx is Reborn as Wyrm The Plagueherald: Joins The Party'
      ],
      location: 'Corpsewood → Copperneck Peaks',
      quote: 'The Herald of Xorn has emerged! The plague will walk the earth once more!',
      quoteAttr: 'The Crystalline Cathedral, Copperneck Peaks',
      paragraphs: [
        'On a road back through the Corpsewood, we detoured to feed Lumi\'s bear cub—only to find the cave torn apart and deep drag marks disappearing into the trees. A Vermling wielding a gnarled staff met us on the trail; he\'d heard the cub\'s thoughts calling for help and marched the bandits out of their camp with his mind so we could bar the cave door and finish the rest. Watching that Vermling calm the cub afterward, Lumi knew a mercenary\'s road would only get the bear killed. She entrusted it to the Vermling, bade us farewell, and left Gloomhaven—soon replaced by the ferocious bond of Mama and Little.',
        'Then came the night we climbed the highest freezing peaks of the Coppernecks, following a vision from Onyx\'s Scepter of Xorn to a crystalline cathedral etched with murals of a world-devouring grub. Rotten, bone-glimpsing Cave Bears lunged from behind the ice, and when Onyx struck the altar with the Scepter, a blinding green vortex tore through the tomb and disintegrated our foes.',
        'A thundering voice declared the quest complete—and condensed that vortex into a lance of emerald light straight through Onyx\'s chest. He died on the ice before we could reach him. Then the corpse split open, a swarm of chittering insects poured into the freezing air, and a new voice spoke through the cloud: "The Herald of Xorn has emerged! The plague will walk the earth once more!" Onyx was gone. Wyrm marched down the mountain with us instead.'
      ]
    },
    {
      id: 'ch-08',
      image: './assets/story/ch-08.jpg',
      era: 'Act IV · Departures & Transformations',
      title: 'A Tether Across Planes',
      scenarios: [],
      eventTitles: ['Catalyst The Tinkerer: Completes Personal Quest', 'Catalyst the Tinkerer Retires', 'Whisper the Soultether: Joins the Party'],
      location: 'The Crooked Bone, Gloomhaven',
      quote: 'By then, almost none of the faces I\'d first sat beside at The Sleeping Lion remained—only the road, and the Gloom waiting at the end of it.',
      quoteAttr: 'The Crooked Bone, Sinking Market',
      paragraphs: [
        'When Catalyst went back to The Crooked Bone for one final enhancement, he noticed Hail staring past the walls. She admitted she could hear a voice tugging on the orb\'s magic like a rope. Carving a portal straight through the tavern air, Hail hauled on that tether—and pulled a translucent, bewildered Aesther named Whisper into our world.',
        'With his life\'s designs finally settled, Catalyst packed his tools and retired to his workshop, leaving Whisper to step into the silence he left behind. By then, almost none of the faces I\'d first sat beside at The Sleeping Lion remained—only the road, and the Gloom waiting at the end of it.'
      ]
    },
    {
      id: 'ch-09',
      image: './assets/story/ch-09.jpg',
      era: 'Act V · The Rift & The Vigil',
      title: 'Withered Flesh & Drawn Steel',
      scenarios: ['9', '42'],
      location: 'Still River Crypt → Watcher Mountain Foothills',
      quote: 'Candlekeeper Olenna Trice stepped onto the road ahead of us, mocking Argeise as "Gloomhaven\'s bloodhound" and drawing her blade. That\'s where we stand right now, steel out in the mountain pass.',
      quoteAttr: 'Watcher Mountain Foothills — Present Day',
      paragraphs: [
        'Argeise finally called in her marker on the Still River rift. We marched back to that first crypt with Hail—passing an Orchid farmer lining the road with glowing lanterns—and stood guard around the altar while demons poured out of the void. Hail held the orb high and plunged her bare arm straight into the tear in reality. When the wind finally shrieked inward and snapped the rift shut to a single blinding point, she collapsed in agony, her forearm withered and smoking—yet she still laughed it off and asked us to help her back to Gloomhaven to write down her notes with her good hand.',
        'That brought us to the Brown Door pub in the Old Docks, where Argeise told us The Vigil had been hoarding every book mentioning The Gloom—including whatever we needed for the Eye of the Elements. At dawn, we ambushed their supply wagon in a narrow valley in the Watcher Mountain foothills. Arrows rained from the ridges as Vigil soldiers closed the trap. We cut down the rear guard and reached the overturned wagon—only for Candlekeeper Olenna Trice to step onto the road ahead of us, mocking Argeise as "Gloomhaven\'s bloodhound" and drawing her blade. That\'s where we stand right now, steel out in the mountain pass.'
      ]
    }
  ];

  function buildDynamicEpilogueChapters() {
    if (typeof getCompletedScenarios !== 'function') return [];
    const coveredScenarios = new Set();
    const coveredEvents = new Set();
    STORY_CHAPTERS.forEach((ch) => {
      (ch.scenarios || []).forEach((s) => coveredScenarios.add(String(s)));
      (ch.eventTitles || []).forEach((t) => coveredEvents.add(String(t).toLowerCase()));
    });

    const completed = getCompletedScenarios();
    const extra = [];
    completed.forEach((sc) => {
      if (sc.entryType === 'character') {
        if (!coveredEvents.has(String(sc.title).toLowerCase())) {
          const lines = (sc.summary || []).length
            ? sc.summary
            : [`Along the road, word spread of a turning point for our company: ${sc.title}.`];
          extra.push({
            id: `dyn-${sc.id}`,
            era: 'Chronicle Continues',
            title: sc.title,
            scenarios: [],
            location: 'On the Road',
            quote: lines[0],
            paragraphs: lines
          });
        }
        return;
      }
      if (!coveredScenarios.has(String(sc.number))) {
        const paras = [];
        if (Array.isArray(sc.summary) && sc.summary.length) {
          paras.push(sc.summary.join(' '));
        }
        if (sc.conclusion && Array.isArray(sc.conclusion.events) && sc.conclusion.events.length) {
          paras.push(sc.conclusion.events.join(' '));
        }
        if (!paras.length) {
          paras.push(`We pressed onward through Scenario #${sc.number}: ${sc.title}, adding another hard-won chapter to our ledger.`);
        }
        extra.push({
          id: `dyn-${sc.id}`,
          era: 'Chronicle Continues',
          title: `#${sc.number}: ${sc.title}`,
          scenarios: [String(sc.number)],
          location: (sc.locations && sc.locations.length ? sc.locations.join(', ') : (sc.mapCoord ? `Grid ${sc.mapCoord}` : 'The Frontier')),
          quote: paras[0],
          paragraphs: paras
        });
      }
    });
    return extra;
  }

  window.renderStory = function renderStory() {
    const container = document.getElementById('story-chapters-container');
    const tocEl = document.getElementById('story-toc-list');
    const metaEl = document.getElementById('story-meta-stats');
    const coverImg = document.getElementById('story-hero-cover-img');
    if (!container) return;

    if (coverImg && !coverImg.getAttribute('src')) {
      coverImg.setAttribute('src', STORY_COVER_IMAGE);
    }

    const allChapters = STORY_CHAPTERS.concat(buildDynamicEpilogueChapters());
    const searchQ = (typeof state !== 'undefined' && state.search) ? state.search.trim().toLowerCase() : '';
    const filtered = searchQ
      ? allChapters.filter((ch) =>
          `${ch.era} ${ch.title} ${ch.location} ${ch.quote || ''} ${ch.paragraphs.join(' ')}`.toLowerCase().includes(searchQ)
        )
      : allChapters;

    if (metaEl) {
      const doneCount = typeof getCompletedScenarios === 'function'
        ? getCompletedScenarios().filter((s) => s.entryType !== 'character').length
        : 15;
      metaEl.textContent = `${allChapters.length} Chapters · ${doneCount} Completed Scenarios`;
    }

    if (tocEl) {
      tocEl.innerHTML = filtered.map((ch, idx) => {
        const roman = ROMAN_NUMERALS[idx] || String(idx + 1);
        return `
          <a href="#${escapeHtml(ch.id)}" class="story-toc-pill">
            <span class="story-toc-num">${roman}.</span>
            <span>${escapeHtml(ch.title)}</span>
          </a>
        `;
      }).join('');
    }

    if (!filtered.length) {
      container.innerHTML = '<div class="card-surface border rounded-xl p-8 text-center text-sm text-stone-400">No story chapters match your current search filter.</div>';
      return;
    }

    container.innerHTML = filtered.map((ch, idx) => {
      const roman = ROMAN_NUMERALS[idx] || String(idx + 1);
      const scBadges = (ch.scenarios || []).map((num) =>
        `<button type="button" data-story-jump-scenario="${escapeHtml(num)}" class="story-scenario-btn" title="View Scenario #${escapeHtml(num)} on Timeline">Scenario #${escapeHtml(num)}</button>`
      ).join('');

      const artHtml = ch.image ? `
        <div class="story-art-frame">
          <img src="${escapeHtml(ch.image)}" alt="${escapeHtml(ch.title)}" class="story-art-img" />
          <div class="story-art-vignette"></div>
          <div class="story-art-era-badge">${escapeHtml(ch.era)}</div>
          ${ch.location ? `<div class="story-art-location">${escapeHtml(ch.location)}</div>` : ''}
        </div>` : '';

      const quoteHtml = ch.quote ? `
        <blockquote class="story-pullquote">
          <p class="story-pullquote-text">${escapeHtml(ch.quote)}</p>
          ${ch.quoteAttr ? `<footer class="story-pullquote-attr">— ${escapeHtml(ch.quoteAttr)}</footer>` : ''}
        </blockquote>` : '';

      const dividerHtml = idx < filtered.length - 1
        ? '<div class="story-divider" aria-hidden="true"><span>✦</span></div>'
        : '';

      return `
        <article id="${escapeHtml(ch.id)}" class="story-chapter-card scroll-mt-24">
          ${artHtml}
          <div class="story-chapter-body">
            <header class="story-chapter-header">
              <div class="space-y-1">
                <div class="story-chapter-kicker">
                  <span>Chapter ${roman}</span>
                  <span class="opacity-45">•</span>
                  <span>${escapeHtml(ch.era)}</span>
                </div>
                <h3 class="gh-display story-chapter-title">${escapeHtml(ch.title)}</h3>
                ${(!ch.image && ch.location) ? `<div class="text-xs text-stone-400">${escapeHtml(ch.location)}</div>` : ''}
              </div>
              ${scBadges ? `<div class="flex flex-wrap items-center gap-1.5 shrink-0">${scBadges}</div>` : ''}
            </header>
            ${quoteHtml}
            <div class="story-prose">
              ${ch.paragraphs.map((p, pIdx) => `<p class="${pIdx === 0 ? 'story-dropcap' : ''}">${escapeHtml(p)}</p>`).join('')}
            </div>
          </div>
        </article>
        ${dividerHtml}
      `;
    }).join('');

    if (!container.dataset.storyWired) {
      container.dataset.storyWired = '1';
      container.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-story-jump-scenario]');
        if (!btn || typeof state === 'undefined') return;
        const num = btn.dataset.storyJumpScenario;
        const target = (typeof CAMPAIGN_SCENARIOS !== 'undefined' ? CAMPAIGN_SCENARIOS : []).find((s) => String(s.number) === String(num));
        if (target && state.expandedIds) {
          state.expandedIds.add(target.id);
        }
        state.activeTab = 'timeline';
        if (typeof render === 'function') render();
      });
    }
  };
})();
