(function () {
  const STORY_COVER_IMAGE = './assets/story/cover.jpg';
  const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
  const PLAYBACK_RATES = [1, 1.25, 1.5, 0.85];

  const STORY_CHAPTERS = [
    {
      id: 'ch-01',
      image: './assets/story/ch-01.jpg',
      audio: './assets/story/audio/ch-01.mp3',
      audioDuration: 133,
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
      audio: './assets/story/audio/ch-02.mp3',
      audioDuration: 49,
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
      audio: './assets/story/audio/ch-03.mp3',
      audioDuration: 104,
      era: 'Act II · The Aesther & The Knives',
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
      audio: './assets/story/audio/ch-04.mp3',
      audioDuration: 119,
      era: 'Act II · The Aesther & The Knives',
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
      audio: './assets/story/audio/ch-05.mp3',
      audioDuration: 67,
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
      audio: './assets/story/audio/ch-06.mp3',
      audioDuration: 75,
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
      audio: './assets/story/audio/ch-07.mp3',
      audioDuration: 114,
      era: 'Act IV · Herald, Tether & Vigil',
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
      audio: './assets/story/audio/ch-08.mp3',
      audioDuration: 57,
      era: 'Act IV · Herald, Tether & Vigil',
      title: 'A Tether Across Planes',
      scenarios: [],
      eventTitles: ['Catalyst The Tinkerer: Completes Personal Quest', 'Catalyst the Tinkerer Retires', 'Whisper the Soultether: Joins The Party'],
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
      audio: './assets/story/audio/ch-09.mp3',
      audioDuration: 91,
      era: 'Act IV · Herald, Tether & Vigil',
      title: 'Withered Flesh & Drawn Steel',
      scenarios: ['9', '42'],
      location: 'Still River Crypt → Watcher Mountain Foothills',
      quote: 'Candlekeeper Olenna Trice stepped onto the road ahead of us, mocking Argeise as "Gloomhaven\'s bloodhound" and drawing her blade. That\'s where we stand right now, steel out in the mountain pass.',
      quoteAttr: 'Watcher Mountain Foothills — Present Day',
      paragraphs: [
        'Argeise finally called in her marker on the Still River rift. We marched back to that first crypt with Hail—passing an Orchid farmer lining the road with glowing lanterns—and stood guard around the altar while demons poured out of the void. Hail held the orb high and plunged her bare arm straight into the tear in reality. When the wind finally shrieked inward and snapped the rift shut to a single blinding point, she collapsed in agony, her forearm withered and smoking—yet she still laughed it off and asked us to help her back to Gloomhaven to write down her notes with her good hand.',
        'That brought us to the Brown Door pub in the Old Docks, where Argeise told us The Vigil had been hoarding every book mentioning The Gloom—including whatever we needed for the Eye of the Elements. At dawn, we ambushed their supply wagon in a narrow valley in the Watcher Mountain foothills. Arrows rained from the ridges as Vigil soldiers closed the trap. We cut down the rear guard and reached the overturned wagon—only for Candlekeeper Olenna Trice to step onto the road ahead of us, mocking Argeise as "Gloomhaven\'s bloodhound" and drawing her blade. That\'s where we stand right now, steel out in the mountain pass.'
      ]
    },
    {
      id: 'ch-10',
      image: './assets/story/ch-10.jpg',
      audio: './assets/story/audio/ch-10.mp3',
      audioDuration: 180,
      era: 'Act IV · Herald, Tether & Vigil',
      title: 'The Candle Kept & The Sleeping Mountain',
      scenarios: ['43', '90'],
      location: 'Watcher Mountains → Burning Mountain',
      quote: 'The Enemy is chained to its master and anchored to this realm by power bound in the Eye of the Elements.',
      quoteAttr: 'Candlekeeper Olenna Trice — Vigil Stronghold (§ 80.3)',
      paragraphs: [
        'Standing before the overturned wagon of stolen books in the Watcher Mountains, Candlekeeper Olenna Trice branded us "Servants of the Enemy" and refused Spymaster Argeise\'s final plea to work together. As Argeise vowed to take the books by force, Trice burned a scroll to ash in her bare hand—igniting her shield in radiant light and her sword in flame—and dared us to convince her. Yet when the fighting ended, we spared Olenna\'s life. In return, the Vigil brought our human companions to their stronghold for the Sharing of Knowledge around their fire, revealing that the Enemy is chained to its master and anchored to this realm through power bound in the Eye of the Elements—a bond that can only be broken by performing the Rite to Unbind at an unknown temple. Olenna granted us the incantation while making clear the Vigil are no allies of ours, and on our way out we pocketed a crudely drawn map tucked into a pile of books.',
        'On the back of that Hook Coast map was an undelivered letter begging for help—describing an inky blackness and putrid stench poisoning the Misty Sea, leaving piranha pigs rotting alive and coastal villagers unable to fish. We carried the letter straight to First Shield Nithran Harmon, hoping the City Guard could intervene, only for Harmon to admit this was not the first report of the inexplicable rot—and that the Guard was far too understaffed and overwhelmed to spare anyone beyond the city walls. Another mess left for us at the Corrupted Cove, along with fresh word from the road of a Vermling Camp waiting out in the wilds.',
        'Before we could turn toward the coast, an Inox guide led us up a scorched trail at the base of the quaking, smoking Burning Mountain, pleading for a ritual to save their village: retrieve the artifacts and cast the greater into the flame. Beyond a pair of warm, intricately carved stone doors, we fought past demons crawling out of glowing pools of liquid flame and hurled the artifact into the magma. Instantly, the mountain\'s rumbling died, the constructs fell still, the demons vanished, and the choking soot began to clear. On the road back to Gloomhaven, we passed an encampment of Inox and Savvas celebrating beneath quiet skies as the mountain finally slept.'
      ]
    }
  ];

  // Persistent Audiobook Player State
  const audioTracks = STORY_CHAPTERS.filter((ch) => Boolean(ch.audio));
  const totalChronicleSeconds = audioTracks.reduce((sum, ch) => sum + (ch.audioDuration || 0), 0);
  const storyAudio = typeof Audio !== 'undefined' ? new Audio() : null;
  if (storyAudio) {
    storyAudio.preload = 'metadata';
  }

  const audioState = {
    activeId: audioTracks.length ? audioTracks[0].id : null,
    loadedId: null,
    isPlaying: false,
    isLoading: false,
    rateIndex: 0,
    autoAdvance: true,
    muted: false,
    scrubbing: false,
    errorMsg: ''
  };

  function formatTime(sec) {
    const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
    const mins = Math.floor(safe / 60);
    const rem = safe % 60;
    return `${mins}:${String(rem).padStart(2, '0')}`;
  }

  function getTrackIndexById(id) {
    return audioTracks.findIndex((t) => t.id === id);
  }

  function getChapterKicker(ch) {
    let chapNum = 0;
    for (let i = 0; i < STORY_CHAPTERS.length; i++) {
      const item = STORY_CHAPTERS[i];
      const isInterlude = !item.scenarios || item.scenarios.length === 0;
      if (!isInterlude) chapNum += 1;
      if (item.id === ch.id) {
        return isInterlude ? 'Interlude' : `Chapter ${ROMAN_NUMERALS[chapNum - 1] || chapNum}`;
      }
    }
    return 'Chronicle';
  }

  function svgPlay(cls) {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>`;
  }

  function svgPause(cls) {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1.2"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"/></svg>`;
  }

  function svgPrev(cls) {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="2.5" height="14" rx="1"/><path d="M18.5 5.6a1 1 0 0 0-1.54-.84l-8.4 6.4a1 1 0 0 0 0 1.68l8.4 6.4a1 1 0 0 0 1.54-.84V5.6z"/></svg>`;
  }

  function svgNext(cls) {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="16.5" y="5" width="2.5" height="14" rx="1"/><path d="M5.5 5.6a1 1 0 0 1 1.54-.84l8.4 6.4a1 1 0 0 1 0 1.68l-8.4 6.4a1 1 0 0 1-1.54-.84V5.6z"/></svg>`;
  }

  function svgVolume(muted, cls) {
    if (muted) {
      return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
    }
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  }

  function updateMediaSession(track) {
    if (!track || typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `${getChapterKicker(track)} — ${track.title}`,
        artist: 'Ex Cineribus Chronicle',
        album: track.era,
        artwork: track.image ? [{ src: track.image, sizes: '512x512', type: 'image/jpeg' }] : []
      });
      navigator.mediaSession.setActionHandler('play', () => playChapter(audioState.activeId, { toggle: false }));
      navigator.mediaSession.setActionHandler('pause', () => pauseAudio());
      navigator.mediaSession.setActionHandler('previoustrack', () => stepTrack(-1));
      navigator.mediaSession.setActionHandler('nexttrack', () => stepTrack(1));
    } catch (_) {
      // Ignore MediaSession errors in headless/restricted contexts
    }
  }

  function pauseAudio() {
    if (!storyAudio) return;
    storyAudio.pause();
    audioState.isPlaying = false;
    audioState.isLoading = false;
    syncAudioUI();
  }

  function playChapter(id, opts) {
    const options = opts || {};
    const targetId = id || audioState.activeId || (audioTracks[0] && audioTracks[0].id);
    const track = audioTracks.find((t) => t.id === targetId);
    if (!track || !storyAudio) return;

    const isSameLoaded = audioState.loadedId === track.id;
    if (options.toggle && isSameLoaded && !storyAudio.paused) {
      pauseAudio();
      return;
    }

    audioState.activeId = track.id;
    audioState.errorMsg = '';

    if (!isSameLoaded) {
      audioState.loadedId = track.id;
      audioState.isLoading = true;
      storyAudio.src = track.audio;
      storyAudio.load();
    }

    storyAudio.playbackRate = PLAYBACK_RATES[audioState.rateIndex] || 1;
    storyAudio.muted = audioState.muted;
    updateMediaSession(track);
    syncAudioUI();

    const playPromise = storyAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          audioState.isPlaying = true;
          audioState.isLoading = false;
          syncAudioUI();
        })
        .catch(() => {
          audioState.isPlaying = false;
          audioState.isLoading = false;
          syncAudioUI();
        });
    } else {
      audioState.isPlaying = true;
      audioState.isLoading = false;
      syncAudioUI();
    }

    if (options.scrollToCard) {
      const card = document.getElementById(track.id);
      if (card && typeof card.scrollIntoView === 'function') {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  function stepTrack(delta, opts) {
    if (!audioTracks.length) return;
    const curIdx = Math.max(0, getTrackIndexById(audioState.activeId));
    const nextIdx = curIdx + delta;
    if (nextIdx < 0 || nextIdx >= audioTracks.length) {
      pauseAudio();
      return;
    }
    playChapter(audioTracks[nextIdx].id, {
      toggle: false,
      scrollToCard: Boolean(opts && opts.scrollToCard)
    });
  }

  if (storyAudio) {
    storyAudio.addEventListener('play', () => {
      audioState.isPlaying = true;
      syncAudioUI();
    });
    storyAudio.addEventListener('playing', () => {
      audioState.isPlaying = true;
      audioState.isLoading = false;
      syncAudioUI();
    });
    storyAudio.addEventListener('pause', () => {
      audioState.isPlaying = false;
      syncAudioUI();
    });
    storyAudio.addEventListener('waiting', () => {
      audioState.isLoading = true;
      syncAudioUI();
    });
    storyAudio.addEventListener('loadedmetadata', () => {
      syncAudioUI();
    });
    storyAudio.addEventListener('timeupdate', () => {
      syncAudioProgressOnly();
    });
    storyAudio.addEventListener('ended', () => {
      const curIdx = getTrackIndexById(audioState.activeId);
      if (audioState.autoAdvance && curIdx >= 0 && curIdx < audioTracks.length - 1) {
        stepTrack(1, { scrollToCard: true });
      } else {
        audioState.isPlaying = false;
        syncAudioUI();
      }
    });
    storyAudio.addEventListener('error', () => {
      audioState.isPlaying = false;
      audioState.isLoading = false;
      audioState.errorMsg = 'Audio file unavailable';
      syncAudioUI();
    });
  }

  function getActiveDuration(track) {
    if (storyAudio && audioState.loadedId === track.id && Number.isFinite(storyAudio.duration) && storyAudio.duration > 0) {
      return storyAudio.duration;
    }
    return track.audioDuration || 0;
  }

  function getActiveCurrentTime(track) {
    if (storyAudio && audioState.loadedId === track.id && Number.isFinite(storyAudio.currentTime)) {
      return storyAudio.currentTime;
    }
    return 0;
  }

  function syncAudioProgressOnly() {
    const bar = document.getElementById('story-chronicle-player');
    if (!bar) return;
    const track = audioTracks.find((t) => t.id === audioState.activeId) || audioTracks[0];
    if (!track) return;

    const dur = getActiveDuration(track);
    const cur = getActiveCurrentTime(track);
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;

    const curEl = bar.querySelector('[data-story-time-current]');
    const durEl = bar.querySelector('[data-story-time-duration]');
    const rangeEl = bar.querySelector('[data-story-scrubber]');
    if (curEl) curEl.textContent = formatTime(cur);
    if (durEl) durEl.textContent = formatTime(dur);
    if (rangeEl && !audioState.scrubbing) {
      rangeEl.value = String(Math.round(pct * 10));
      rangeEl.style.setProperty('--story-scrub-pct', `${pct.toFixed(2)}%`);
    }

    // Update active inline button progress fill
    const activeBtn = document.querySelector(`[data-story-play="${track.id}"]`);
    if (activeBtn) {
      activeBtn.style.setProperty('--story-btn-pct', `${pct.toFixed(2)}%`);
      const timeSpan = activeBtn.querySelector('[data-story-btn-time]');
      if (timeSpan && audioState.loadedId === track.id && cur > 0) {
        timeSpan.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
      }
    }
  }

  function ensureChronicleBarElement() {
    let bar = document.getElementById('story-chronicle-player');
    if (bar) return bar;
    const hero = document.querySelector('#view-story .story-hero');
    if (!hero) return null;
    bar = document.createElement('div');
    bar.id = 'story-chronicle-player';
    bar.className = 'story-audio-bar';
    const toc = hero.querySelector('.story-hero-toc');
    if (toc) {
      hero.insertBefore(bar, toc);
    } else {
      hero.appendChild(bar);
    }
    return bar;
  }

  function renderChronicleBar() {
    const bar = ensureChronicleBarElement();
    if (!bar || !audioTracks.length) return;
    const trackIdx = Math.max(0, getTrackIndexById(audioState.activeId));
    const track = audioTracks[trackIdx] || audioTracks[0];
    const dur = getActiveDuration(track);
    const cur = getActiveCurrentTime(track);
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
    const rate = PLAYBACK_RATES[audioState.rateIndex] || 1;
    const isPlaying = audioState.isPlaying;
    const isFirst = trackIdx === 0;
    const isLast = trackIdx === audioTracks.length - 1;

    bar.innerHTML = `
      <div class="story-audio-bar-top">
        <div class="story-audio-controls">
          <button type="button" data-story-audio-action="prev" class="story-audio-icon-btn" title="Previous Chapter" aria-label="Previous Chapter" ${isFirst ? 'disabled' : ''}>
            ${svgPrev('w-3.5 h-3.5')}
          </button>
          <button type="button" data-story-audio-action="toggle" class="story-audio-main-btn ${isPlaying ? 'is-playing' : ''}" aria-label="${isPlaying ? 'Pause Chronicle Narration' : 'Listen to Full Chronicle'}">
            ${isPlaying ? svgPause('w-4 h-4') : svgPlay('w-4 h-4')}
            <span>${audioState.isLoading ? 'Loading…' : (isPlaying ? 'Pause Chronicle' : 'Listen to Full Chronicle')}</span>
          </button>
          <button type="button" data-story-audio-action="next" class="story-audio-icon-btn" title="Next Chapter" aria-label="Next Chapter" ${isLast ? 'disabled' : ''}>
            ${svgNext('w-3.5 h-3.5')}
          </button>
        </div>
        <div class="story-audio-now">
          <div class="story-audio-now-kicker">
            <span>${escapeHtml(getChapterKicker(track))}</span>
            <span class="opacity-45">•</span>
            <span>Track ${trackIdx + 1} of ${audioTracks.length}</span>
            <span class="opacity-45">•</span>
            <span>Full Chronicle ${formatTime(totalChronicleSeconds)}</span>
          </div>
          <div class="story-audio-now-title">${escapeHtml(track.title)}</div>
          ${audioState.errorMsg ? `<div class="text-[11px] text-rose-400 mt-0.5">${escapeHtml(audioState.errorMsg)}</div>` : ''}
        </div>
        <div class="story-audio-tools">
          <button type="button" data-story-audio-action="rate" class="story-audio-chip-btn" title="Playback Speed">${rate}×</button>
          <button type="button" data-story-audio-action="auto" class="story-audio-chip-btn ${audioState.autoAdvance ? 'is-active' : ''}" title="Auto-play next chapter">Auto: ${audioState.autoAdvance ? 'On' : 'Off'}</button>
          <button type="button" data-story-audio-action="mute" class="story-audio-icon-btn" title="${audioState.muted ? 'Unmute' : 'Mute'}" aria-label="${audioState.muted ? 'Unmute' : 'Mute'}">
            ${svgVolume(audioState.muted, 'w-3.5 h-3.5')}
          </button>
        </div>
      </div>
      <div class="story-audio-scrubber-row">
        <span data-story-time-current class="story-audio-time">${formatTime(cur)}</span>
        <input
          type="range"
          min="0"
          max="1000"
          value="${Math.round(pct * 10)}"
          data-story-scrubber
          aria-label="Chronicle narration progress"
          class="story-audio-range"
          style="--story-scrub-pct: ${pct.toFixed(2)}%"
        />
        <span data-story-time-duration class="story-audio-time">${formatTime(dur)}</span>
      </div>
    `;

    if (!bar.dataset.audioWired) {
      bar.dataset.audioWired = '1';
      bar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-story-audio-action]');
        if (!btn) return;
        const action = btn.dataset.storyAudioAction;
        if (action === 'toggle') {
          playChapter(audioState.activeId, { toggle: true });
        } else if (action === 'prev') {
          stepTrack(-1, { scrollToCard: true });
        } else if (action === 'next') {
          stepTrack(1, { scrollToCard: true });
        } else if (action === 'rate') {
          audioState.rateIndex = (audioState.rateIndex + 1) % PLAYBACK_RATES.length;
          if (storyAudio) storyAudio.playbackRate = PLAYBACK_RATES[audioState.rateIndex];
          syncAudioUI();
        } else if (action === 'auto') {
          audioState.autoAdvance = !audioState.autoAdvance;
          syncAudioUI();
        } else if (action === 'mute') {
          audioState.muted = !audioState.muted;
          if (storyAudio) storyAudio.muted = audioState.muted;
          syncAudioUI();
        }
      });

      bar.addEventListener('input', (e) => {
        const range = e.target.closest('[data-story-scrubber]');
        if (!range) return;
        audioState.scrubbing = true;
        const pctVal = Number(range.value) / 10;
        range.style.setProperty('--story-scrub-pct', `${pctVal.toFixed(2)}%`);
        const curTrack = audioTracks.find((t) => t.id === audioState.activeId) || audioTracks[0];
        if (curTrack) {
          const curEl = bar.querySelector('[data-story-time-current]');
          if (curEl) curEl.textContent = formatTime((pctVal / 100) * getActiveDuration(curTrack));
        }
      });

      bar.addEventListener('change', (e) => {
        const range = e.target.closest('[data-story-scrubber]');
        if (!range) return;
        audioState.scrubbing = false;
        const curTrack = audioTracks.find((t) => t.id === audioState.activeId) || audioTracks[0];
        if (!curTrack || !storyAudio) return;
        const pctVal = Number(range.value) / 1000;
        if (audioState.loadedId !== curTrack.id) {
          audioState.loadedId = curTrack.id;
          storyAudio.src = curTrack.audio;
          storyAudio.load();
          const targetSec = pctVal * (curTrack.audioDuration || 0);
          storyAudio.addEventListener('loadedmetadata', () => {
            if (Number.isFinite(storyAudio.duration)) {
              storyAudio.currentTime = Math.min(storyAudio.duration, targetSec);
            }
          }, { once: true });
        } else if (Number.isFinite(storyAudio.duration) && storyAudio.duration > 0) {
          storyAudio.currentTime = pctVal * storyAudio.duration;
        }
        syncAudioProgressOnly();
      });
    }
  }

  function syncChapterButtonsAndCards() {
    const cards = document.querySelectorAll('#story-chapters-container .story-chapter-card');
    cards.forEach((card) => {
      const isThisActive = card.id === audioState.activeId && audioState.loadedId === card.id;
      const isThisPlaying = isThisActive && audioState.isPlaying;
      card.classList.toggle('story-chapter-playing', isThisPlaying);
    });

    const buttons = document.querySelectorAll('#story-chapters-container [data-story-play]');
    buttons.forEach((btn) => {
      const chId = btn.dataset.storyPlay;
      const track = audioTracks.find((t) => t.id === chId);
      if (!track) return;
      const isThisLoaded = audioState.loadedId === chId;
      const isThisPlaying = isThisLoaded && audioState.isPlaying;
      const dur = getActiveDuration(track);
      const cur = isThisLoaded ? getActiveCurrentTime(track) : 0;
      const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;

      btn.classList.toggle('is-playing', isThisPlaying);
      btn.classList.toggle('is-active', isThisLoaded && !isThisPlaying && cur > 0);
      btn.style.setProperty('--story-btn-pct', `${pct.toFixed(2)}%`);
      btn.setAttribute('aria-pressed', isThisPlaying ? 'true' : 'false');

      const iconWrap = btn.querySelector('[data-story-btn-icon]');
      const labelEl = btn.querySelector('[data-story-btn-label]');
      const timeEl = btn.querySelector('[data-story-btn-time]');
      if (iconWrap) iconWrap.innerHTML = isThisPlaying ? svgPause('w-3.5 h-3.5') : svgPlay('w-3.5 h-3.5');
      if (labelEl) {
        labelEl.textContent = isThisPlaying
          ? 'Playing'
          : (isThisLoaded && cur > 0 ? 'Resume' : 'Listen');
      }
      if (timeEl) {
        timeEl.textContent = (isThisLoaded && cur > 0)
          ? `${formatTime(cur)} / ${formatTime(dur)}`
          : formatTime(dur);
      }
    });
  }

  function syncAudioUI() {
    renderChronicleBar();
    syncChapterButtonsAndCards();
  }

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

    const allChapters = STORY_CHAPTERS.slice();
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
      const chapterTotal = allChapters.filter((ch) => (ch.scenarios || []).length > 0).length;
      const interludeTotal = allChapters.length - chapterTotal;
      metaEl.textContent = interludeTotal > 0
        ? `4 Acts · ${chapterTotal} Chapters · ${interludeTotal} Interludes · ${doneCount} Completed Scenarios`
        : `4 Acts · ${chapterTotal} Chapters · ${doneCount} Completed Scenarios`;
    }

    let chapterCounter = 0;
    const displayLabels = filtered.map((ch) => {
      if (!ch.scenarios || ch.scenarios.length === 0) {
        return { isInterlude: true, tocPrefix: '✦', kicker: 'Interlude' };
      }
      const roman = ROMAN_NUMERALS[chapterCounter] || String(chapterCounter + 1);
      chapterCounter += 1;
      return { isInterlude: false, tocPrefix: `${roman}.`, kicker: `Chapter ${roman}` };
    });

    if (tocEl) {
      tocEl.innerHTML = filtered.map((ch, idx) => {
        const lbl = displayLabels[idx];
        return `
          <a href="#${escapeHtml(ch.id)}" class="story-toc-pill">
            <span class="story-toc-num">${lbl.tocPrefix}</span>
            <span>${escapeHtml(ch.title)}</span>
          </a>
        `;
      }).join('');
    }

    if (!filtered.length) {
      container.innerHTML = '<div class="card-surface border rounded-xl p-8 text-center text-sm text-stone-400">No story chapters match your current search filter.</div>';
      renderChronicleBar();
      return;
    }

    container.innerHTML = filtered.map((ch, idx) => {
      const lbl = displayLabels[idx];
      const scBadges = (ch.scenarios || []).map((num) =>
        `<button type="button" data-story-jump-scenario="${escapeHtml(num)}" class="story-scenario-btn" title="View Scenario #${escapeHtml(num)} on Timeline">Scenario #${escapeHtml(num)}</button>`
      ).join('');

      const audioBtnHtml = ch.audio ? `
        <button type="button" data-story-play="${escapeHtml(ch.id)}" class="story-play-btn" aria-pressed="false" title="Listen to ${escapeHtml(ch.title)}">
          <span class="story-play-btn-fill" aria-hidden="true"></span>
          <span class="story-play-btn-content">
            <span data-story-btn-icon class="inline-flex items-center">${svgPlay('w-3.5 h-3.5')}</span>
            <span data-story-btn-label>Listen</span>
            <span class="story-eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>
            <span data-story-btn-time class="story-play-btn-time">${formatTime(ch.audioDuration || 0)}</span>
          </span>
        </button>` : '';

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
                  <span>${lbl.kicker}</span>
                  <span class="opacity-45">•</span>
                  <span>${escapeHtml(ch.era)}</span>
                </div>
                <h3 class="gh-display story-chapter-title">${escapeHtml(ch.title)}</h3>
                ${(!ch.image && ch.location) ? `<div class="text-xs text-stone-400">${escapeHtml(ch.location)}</div>` : ''}
              </div>
              <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                ${audioBtnHtml}
                ${scBadges}
              </div>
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
        const playBtn = e.target.closest('[data-story-play]');
        if (playBtn) {
          playChapter(playBtn.dataset.storyPlay, { toggle: true });
          return;
        }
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

    syncAudioUI();
  };
})();
