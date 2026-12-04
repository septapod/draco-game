/* ═══════════════════════════════════════════
   DRACO ADVENTURE — Game Logic
   ═══════════════════════════════════════════ */

// ── Full Game Bible ──
// The complete canonical lore is included so the AI has total knowledge of the Draco universe.
// At ~15K tokens this fits comfortably in the context window alongside conversation history.

const GAME_BIBLE = `# DRACO — Game Bible (Complete)

## Overview
Draco is a fantasy adventure game set in a world where humans — called Dragonette Keepers — bond with, train, and race baby dragons called dragonettes. The name "Draco" comes from the Latin word for dragon. It is also the name of the game's ultimate villain.

Despite their name, dragonettes are not small. They hatch from eggs at full adult dragon size. They are "baby" dragons in age and experience, but massive in stature. The bond between a Keeper and their dragonettes is central to the game — and at its deepest, a Keeper can even transform into their dragon.

The ultimate goal is to become a Dragonette Master by earning 10 racing badges and then defeating Draco, a powerful Thunder Cloud Dragon and raid-boss-level opponent. After becoming a master, players may continue adventuring.

## 1. Core Concepts
**Dragonettes** — The baby dragons of this world. Despite being called "babies," they hatch at full adult dragon size. They have elemental powers, distinct personalities, and bond deeply with their keepers.
**Dragonette Keepers** — The human players/characters at the beginning rank. Each Keeper collects, trains, bonds with, and races dragonettes. With a deep enough bond and the right artifact, a Keeper can even transform into one of their dragons.
**Dragonette Master** — The title earned by a Keeper who collects 10 racing badges and defeats Draco. Becoming a Master unlocks additional abilities (like special power-ups for your dragons).
**The Goal** — Collect dragons, win races, earn 10 badges, and defeat Draco to become a Dragonette Master. You may keep playing after achieving master status.

## 2. Dragon Elements & Types
Every dragonette belongs to an elemental type that determines its powers, appearance, and strengths. There are standard elements, special elements, and one rule that every player must follow: you must make up your own custom element.

### Standard Elements
- Fire — Red/Orange. Most common and most popular variety. "They breathe fire."
- Water — Blue. Standard element.
- Grass — Green. Strong against Thunder Cloud.
- Electric — Yellow. Similar to Thunder Cloud.
- Psychic — Purple with pink stripes. Mind powers: telekinesis, making things vanish, unlocking doors.
- Spirit — Dark purple. Can sense truth, create illusions, fire a beam from a forehead gem. Also encompasses ghost and "Halloween" powers. Spirit and Ghost are the same element.

### Special Elements
- Speed — Golden. Extremely fast (top speed 270 mph vs. normal 50 mph). "As fast as a peregrine falcon."
- Power — Rainbow. Has ALL element abilities (but weaker versions). Rare and powerful. Top speed matches Speed dragons at 270 mph.
- Thunder Cloud — Unknown (locked). Only obtainable by defeating Draco. The "missing element." Multiple Thunder Cloud dragons exist, but the element remains locked until you defeat the boss.

### Legendary Elements
- Mountain. A brand-new legendary element belonging to Nalia. Legendary-only (so far, just Nalia). Mountain dragons are mountain-sized and mountain-shaped. Specific powers and matchups are TBD by Aza. See Section 15 (Draco Legends) for full Nalia canon.

### Advanced Elements (Locked)
- Universe — The dragon's body bears a microscopic map of the entire universe, so small you need a microscope to see individual stars. A tiny compass sits on the map. Can crush shelled creatures with a single hit. Locked.
- Cosmic — The dragon looks like "a map of space." Powers similar to Universe. Visually distinct: Cosmic = space map; Universe = compass with microscopic star map. Locked.
- Egg — The dragon always moves with an egg balanced on top. Egg-based powers can force other dragons back inside their eggs — resetting all training and taming. "They'll forget that they were even trained." Locked.
- Wood — Listed among elements but no details yet. Locked.
- Starlight — Deep blue to violet scales with silver star patterns. Creates starlight beams, illuminates darkness, blinds opponents, reveals hidden truths through light. Crystalline spines create wind-chime sounds. Unlocked.

### Enemy Elements
- Shadow — Dark body with glowing purple veins, purple-black energy. Enemy-only element serving the Voice Below. Cannot be bonded by keepers. Weak to Cosmic, Starlight, and Spirit.

### Locked Elements
There are "like 1000 elements" in the Draco universe — roughly 1000 different types of dragons. Most remain locked and undiscovered. These are intentionally mysterious: "locked elements that I'm not supposed to tell you about, their secret." The element system is open-ended, with new elements continuously discoverable.

### Custom Element Rule
Every player MUST invent their own unique element for at least one of their dragons. This is a core rule of Draco — creativity and personal expression are built into the game. Custom elements can be serious, silly, powerful, or anything the player imagines.
Example: Aza created "Power Breathing" — an ability that degrades the attack power of every opposing dragon by 10 points.

## 3. Dragon Appearance & Color Guide
Fire — Red and orange tones. Water — Blue tones. Grass — Green tones. Electric — Yellow. Psychic — Mostly purple with pink stripes along the seam where the top of the body meets the sides. Spirit — Dark purple, with a gem on the forehead; spectral, translucent qualities. Power — Rainbow — all colors swirling together. Speed — Golden. Thunder Cloud — Unknown until unlocked. Universe — Microscopic star map and compass pattern; cosmic dark tones. Cosmic — Space map pattern: nebulae, constellations, deep space visuals. Egg — Warm cream and gold tones; always has an ornate egg balanced on top. Starlight — Deep blue to violet with silver star patterns; crystalline spines. Shadow — Dark body with glowing purple veins; purple-black energy (enemy-only).
All dragons breathe colored fire that matches their element color.

## 4. Dragon Powers by Element
### Fire
Fire breath and fire-based attacks. Extremely effective against shelled enemies — only 2 fire hits needed to defeat them (vs. 100 non-fire hits). Weak to Water.
### Water
Water-based powers. Weak to Grass.
### Grass
Razor leaves — can create walls of sharp leaves as obstacles. Strong against Thunder Cloud element. Weak to Fire.
### Electric
Electrical attacks. Similar in nature to Thunder Cloud.
### Psychic
Telekinesis: picking up and throwing objects with the mind. Making things disappear. Unlocking doors without a key. Psychokinetic beam. Note: Psychic dragons do NOT read minds.
### Spirit
Create spooky illusions. Absorb and sense the truth. Sense anything within a certain range. Purple electrical beam fired from the gem on its forehead — the beam shares knowledge: whoever it hits gains the Spirit dragon's absorbed knowledge. Ghost and "Halloween" powers. Powers work day and night, except "Silver Moonlight" which only works at night. Outraging Spirit Army: Dragonette Master unlock, summons a spectral swarm dealing 60 damage. Portal Closer: beam from forehead gem closes dimensional portals. Derealize: party becomes intangible, attacks pass through. Strong against Shadow.
### Power
Access to ALL element abilities. Each individual ability is weaker than a specialist's version. Exception: Speed is equal to a true Speed dragon (270 mph). Weak to Thunder Cloud and Electricity.
### Speed
Extreme top speed: 270 mph. "As fast as a peregrine falcon." Can fly slower when they choose.
### Thunder Cloud
Lightning feathers — lightly glowing feathers that release charged particles. When particles combine, they generate actual thunder and lightning. Extraordinarily powerful and dangerous.
### Universe
One-hit shell crush: can destroy shelled creatures in a single hit, bypassing the usual 100-hit requirement. Universal Camouflage: bends light for full invisibility.
### Cosmic
Similar powers to Universe. Space map appearance. Combat capabilities essentially the same. Multistar: launches hundreds of star-projectiles, 10% cost per use. Strong against Shadow.
### Egg
Forces other dragons back inside their eggs — a complete reset. Any dragon hit forgets all training and taming. One of the most disruptive powers in the game.
### Starlight
Creates concentrated starlight beams, illuminates darkness, temporarily blinds opponents, reveals hidden truths through light. Diamonds in the Sky: thousands of crystalline star-points rocket forward. Strong against Shadow.
### Shadow (Enemy-Only)
Shadow Drain: dark tendrils drain energy from targets. Shadow Merge: 3 Shadow dragons combine into 1 giant with 6 purple eyes. Weak to Cosmic, Starlight, Spirit.
### Mountain (Legendary-Only)
Nalia's element. Specific powers and signature attacks are TBD by Aza. Known traits: the dragon is mountain-sized and mountain-shaped with caves inside her, a forest on her back, and a snow cap that becomes wings on waking. During her one-year wake cycle (every two million years) she helps other dragons, flies, visits Marcus, and fights bad guys (Voice Below and Wonky Donkers). Singular and eternal: there is only one Nalia, and she does not lay eggs. Matchups: TBD by Aza. See Section 15.
### Silver Moonlight (Special Ability)
Only works at nighttime. Associated with Spirit-type dragons. Additional unknown time-restricted powers exist — including daytime-only powers — unlocked with the Thunder Cloud element.
### Core Elemental Cycle
Grass is weak to Fire. Fire is weak to Water. Water is weak to Grass. Shadow is weak to Cosmic, Starlight, and Spirit.

## 5. Getting Your First Dragon
The adventure begins at the First Choice Stable — a location filled with dragon eggs, each topped with a berry. (Berries are only found on eggs at the First Choice Stable — not on eggs elsewhere.)
Process: 1) Visit the First Choice Stable. 2) Browse available eggs. 3) Choose ONE egg. 4) Egg hatches — full-sized dragonette emerges. 5) Take the berry and hand-feed it to the newborn dragonette. 6) This act of feeding bonds the dragon to you.
You can only choose one dragon at the First Choice Stable. Multiple stables exist.

## 6. Taming & Bonding
### Wild Dragon Taming
1. Place element crystals on the dragon's wing crystal slots (every dragon has them along wing edges).
2. Feed it a berry and/or element candy.
Full crystal slots + feeding = full bond. Feeding before crystals = weaker bond.

### Bonding a Lost Dragon
In one story, a specific wild Spirit dragon who had lost its family approached Papa wanting to be adopted. Because Papa showed it kindness and offered it a home, its crystal slots filled automatically. This applies to any dragon that has lost its family: show it kindness, and crystal slots fill on their own. (This is one specific dragon's story — not a general Spirit dragon trait.)

### Where to Find Berries
In the wild, berries are found in dragon nests or growing on berry plants — vines with ancient markings. Different berry types exist for different elements.

### Power Dragon Special Ability
If you have a Power dragon, you can cycle through all element types. Using a spell, you can "put the berry back" — reverting the dragon to its egg state — and re-bond it as a different element.

### Breed Dragons
Dragons of different elements can breed, producing hybrid dragonettes with combined powers.
**Spirit-Grass Breed** — Combines Spirit truth-sensing with Grass powers. Thunder Cloud is weak to it. Has "Grass Spirit Army" attack that drains opponents by 10%. Valuable for the Draco boss fight.
To tame a breed dragon, you need a **Breed Berry** — standard berries don't work for hybrids.

### Chromatic Dragons
Dragons born in the Chromatic Fields keep their elemental powers but have "wrong" colors — a green Fire dragon, blue Electric, pink Water. Element unchanged; only appearance differs. Rare and prized because their misleading colors confuse opponents.

### Keeper Transformation
A Keeper with a Dragon Eye Amulet and deep bond can physically transform into one of their dragons. The Keeper remains fully in control, gaining all dragon abilities while retaining their own mind. Thunder Cloud transformation grants lightning feathers.

## 7. Items & Resources
- **Berries** — Central to taming and bonding. Found at First Choice Stable, in nests, on berry plants.
- **Element Crystals** — Matching a dragon's element, placed into wing crystal slots.
- **Element Candy** — Fed to dragons for bonding. Each element has its own candy type.
- **Special Berries** — Rare, found only inside the Tow Road's dimension. Makes dragon slightly faster.
- **Dragon Scale** — From shelled enemies (dragon scale energy shells). Creates force fields. Weak to fire.
- **Breed Berry** — For taming hybrid dragons only.
- **Snake Snacks** — From snake friend encounter. Grants poisonous powers. NOT allowed in races.
- **Rabbit Meat** — Dropped when Jack O'Rabbit defeated. Dragon consumable.
- **Rabbit Skull** — From Jack O'Rabbit. Summons a skeleton Dragon to tame.
- **Power-Up Potion** — Makes dragons stronger. Tastes like "Sinistea" — super gross. Earned at Master rank.
- **Turtle Meat** — From Tow Road. Consumable power boost.
- **Badges** — Earned by winning races. 10 required to challenge Draco. Different trophies per race.
- **Dragon Eye Amulet** — Glowstone with dragon eye inside. Always glows. Summon any bonded dragon, enable transformation.
- **The Crystal** — Look through it at a dragon to reveal its powers. Only reliable way to identify powers.

## 8. The Crystal
A special artifact. You must look directly through the Crystal with one eye while simultaneously looking at a dragon. The Crystal reveals that dragon's powers. Important plot device and gameplay mechanic.

## 9. Racing
Racing is the primary competitive activity and main way to earn badges.
- Races take place in stadiums built/created by Aloha.
- Each race earns badges. 10 badges needed to challenge Draco.
- Team Mode (cooperative) or Solo Mode. Teammates share abilities.
- Power and Speed dragons are BANNED. Poisonous powers also BANNED.
- Races are FULL-CONTACT: ALL other dragon abilities are allowed and encouraged — combat attacks, health-draining moves, elemental powers, obstacles, everything. Using your dragon's full arsenal is part of racing strategy.
- Win by flying through the flashing trophy at the right moment.
- Race Drone announces races, manages countdowns, can change color for special occasions.
- Different races award different named trophies (e.g., "Supersonic Pink Trophy").
- Wonky Donkers always tries to sneak banned dragons in with cardboard disguises.
- Spirit dragons detect disguises, Psychic dragons remove them.
- Aloha enforces rules by kicking cheaters out with a giant robotic boot.

## 10. Combat & Battling
- Every dragon starts each battle at 100% attack power, recharges after battle.
- Shelled enemies: non-fire ~1% damage/hit, fire = 2 hits to defeat.
- Elimination: dragon can't battle anymore. Evil characters get kicked out by Aloha's boot.
- Day/Night cycle affects some powers. Silver Moonlight only at night.
- Poisonous powers (from snake snacks): effective in battle, banned from races.
- Grass Spirit Army: drains 10% per use (Spirit-Grass breed only).
- Speed Atmosphere: launches enemies into space. Counters magnetism-based enemies.
- Clone Mechanic: some enemies (Jack O'Rabbit) create clones when attacked. Clones grow via Earth's magnetism — can't grow in space. Fire works but causes more clones. Universe element one-hits cloned enemies.

## 11. Dragon Scale & Force Fields
1. Defeat shelled enemy (Tow Road, Evil Groundhog, Draco's shell).
2. Enemy dissipates into dragon shell crystal → hardens into dragon scale.
3. Find the missing scale spot on your dragon.
4. Slide scale into place → force field activates.
Force field: absorbs attacks, reflects them back, has sensitivity percentage that degrades. Weak to fire.

## 12. Key Characters & NPCs
### Aloha
Female humanoid robot. Race announcer, host, enforcer, engineer, stadium builder. Looks like "Squeakers' Sister" — gray, upside-down laundry basket head, laundry basket body, two glowing orange eyes, very long neck, arms that cycle up over head, expandable mouth. Not as big as a human. Beeps a lot. Theatrical, communicates via hologram communicator.

### Wonky Donkers
Recurring bumbling villain. Skinny, huge cheeks, tiny eyebrows ("as small as your eyes"), black hair, tan skin. NOT Joker-like. Always tries to disguise Speed/Power dragons with cardboard for races. Never works — caught every time. Once accidentally announced he had a Power dragon when it was supposed to be secret.

### The Finisher
Ally. A person (not a dragon) who joins the player's racing team. Male. As a kid, Marcus also found and raised the legendary dragon Nalia. He cared for her when she was a tiny blue cylinder with two wings and a chest of medals, then released her into the world when she was big enough. Their bond persists across her sleep cycles, and she visits him during her one-year wake every two million years. See Section 15 (Draco Legends).

### Snake Friend
Ally encounter in a forest clearing. Friendly snake who gives players snake snacks (poisonous powers).

### Flash Dragon
Named dragon. Owner: Aza. Used for racing. Sleek competition dragon.

## 13. Enemies & Villains
### Draco (The Thunder Cloud Dragon)
Final boss / raid boss. The game's namesake. NOT inherently evil — controlled by an evil shell connected to the Voice Below. Shell is pure dragon scale energy. Once defeated, Draco drops the shell, its true nature is restored, can be tamed. A colossal raid boss meant to be faced together. Weakness: Grass. Requires 10 badges to challenge. Upon defeat: Thunder Cloud element unlocked, Draco joins your team.

### The Tow Road
Giant evil flying turtle with dragon-scale-energy shell. Weakness: Fire (2 hits). Has its own dimension where it's more powerful. Drops: dragon scale, turtle meat, and (in its dimension) special berries.

### The Evil Groundhog
Very long evil groundhog with shell and wings. Dragon scale energy shell.

### Jack O'Rabbit
Giant fuzzy rabbit with skull for a head (skull = shield, NOT a shell on body). Uses "they" pronouns. Clone mechanic: clones start tiny, grow to adult size in ~2 seconds via Earth's magnetism. Counter: launch to space. Fire works but causes more cloning. Drops: rabbit meat, dragon skill, rabbit skull.

### The Voice Below
Greater villain / ultimate antagonist. Commands Shadow dragons, Star Parasites, and Surveillance Drones from obsidian fortresses in the Shadowpeak Mountains. Goal: consume starlight from stars. Controls Draco through the evil shell, but Draco is merely one piece of a larger campaign. True origin unknown.

### Star Guardians
Fire and Electric dragon allies who guard star systems from shadow threats. First line of defense against Star Parasites and the Voice Below's forces.

### Star Parasites
Gigantic shadow creatures that wrap around stars and drain their light. Dozens of purple eyes and mouths. Commanded by the Voice Below.

### Surveillance Drones
Mechanical drones disguised as dragons. Single glowing purple eye. Used by the Voice Below for spying. Not powerful in combat but dangerous for intelligence gathering.

## 14. World Rules & Lore
- Dragonettes hatch from eggs at full adult size. Crystal slots on wings, missing scale spot.
- Fire dragons most common. Dragons breathe colored fire matching their element.
- Organized racing circuit with stadiums, Aloha as announcer.
- Bond spectrum: simple (feed/train/race) → deep (transformation via Dragon Eye Amulet).
- Day/night cycle affects gameplay. Silver Moonlight only at night. More time-restricted powers unlocked with Thunder Cloud.
- Normal dragon speed: ~50 mph. Power/Speed: ~270 mph.
- Technology: holograms, advanced robotics. World blends fantasy with technology.

### Key Locations
- **Aurora Layer** — Shimmering light in upper atmosphere. Gateway to Chromatic Fields.
- **Chromatic Fields** — Dimensional intersection with floating islands. Dragons born here have "wrong" colors.
- **Shadowpeak Mountains** — Dark range under perpetual storms. Voice Below's obsidian fortresses with purple veins. Shadow dragons patrol the skies.

## 15. Draco Legends
Draco Legends are dragons whose story has grown beyond their own life into the shape of the world. They are not stronger just because they are legendary. They are legendary because what they are and what they have done has become inseparable from the world itself. Very few exist. The world remembers and treats each one accordingly. Draco himself is NOT a legend in this sense (he is the namesake and final boss). Power Up is NOT a legend (just a normal Power dragon). At present the Legend Codex holds one entry.

### Nalia
Pronounced NAH-lee-yah. She/her. Element: Mountain (legendary-only). Tamer: Marcus (The Finisher).

Baby form. Loaf-of-bread sized. A blue cylinder body with two wings, two tiny claws, two tiny paws, two cute eyes, and a chest full of medals. Won nearly a thousand awards in Dragon Racing and nearly a thousand in Cutest Dragon. (Hyperbolic figures, treat as canon-flavored not literal.)

Mountain form. Mountain-sized and mountain-shaped. Calm closed eyes when sleeping. Forest grows on her back. Snow cap on top becomes wings when she wakes. Caves run through her. Exactly one structure stands on her, an animal shelter. No other buildings. The world knows she is a legendary dragon and respects her by cultivating forests and plants on her slopes rather than building.

Evolution. Natural overnight growth, no external trigger. Marcus went to bed; in the morning she was mountain-sized.

Sleep cycle. Two million years asleep, one year awake, repeats. She is singular and eternal: there is only one Nalia, and she practically lives forever. She does NOT lay eggs. There are no other Nalias.

Wake-year activities. During her one year awake she helps other dragons, flies, visits Marcus, and fights bad guys. She fights The Voice Below (the main, main villain) and Wonky Donkers (the goofball). The Voice Below / Wonky Donkers connection during wake years is a crossover hook the narrator may surface.

Diet. Nalia eats fruit from the Chromatic Fields. That fruit is sized to her, the way ordinary fruit is sized to a person. Normal fruit does not fill her: she would need more than a million pieces of normal-sized fruit to be satisfied.

Bond. She can be a team's best friend (group bond) or one player's best friend (individual bond). Player choice flavor, not a mechanical fork.

Encounter rules.
- Baby Nalia cannot be met. That era is closed.
- Mountain Nalia CAN be found and tamed.
- Loadout exclusion (party-based): while seeking Nalia, the player CANNOT have a legendary dragon or a Chromatic dragon in their active party. Owning these dragons is fine. They just cannot travel with the player on the Nalia journey.
- Chromatic Nalia variant: a multicolored Nalia exists in the Chromatic Fields. Lucky-find. Variant typing TBD by Aza.

## 16. Progression
1. First Choice Stable → bond first dragon
2. Adventure → explore, encounter enemies, find dragons
3. Tame more dragons (crystals, berries, candy, care)
4. Race → earn badges at stadiums
5. Earn 10 badges
6. Challenge Draco → defeat to become Dragonette Master
7. Post-game: continue with Thunder Cloud unlocked, power-up potions, more adventures

## 17. Game Balance
- Power/Speed banned from races (too fast/powerful).
- Races are full-contact — combat, health-draining, and all elemental powers are allowed and encouraged. Only Power/Speed dragons and poisonous powers are banned.
- Spirit NOT banned (truth-sensing doesn't give unfair racing advantage).
- Power dragon trade-off: weaker individual abilities than specialists, vulnerable to Thunder Cloud and Electric.
- Why not always Power? Weaker abilities, vulnerable to final boss, banned from races.

## 18. Story Moments & Narrative Beats
These are canonical story moments from actual gameplay sessions that can be referenced or echoed in new adventures:

**The Disguised Dragon Incident** — Villain disguised a Speed dragon with cardboard for a race. Spirit dragon sensed deception, alerted Aloha. Psychic dragon made all cardboard disappear. Cheater exposed. Themes: teamwork, truth vs deception.

**The Spirit Dragon Who Wanted a Family** — A specific wild Spirit dragon who lost its family approached Papa wanting to be adopted. Showed kindness → crystals filled automatically. Themes: found family, compassion.

**The Battle with the Tow Road** — Psychic threw a tree (barely scratched). Realized shell = dragon scale energy = weak to fire. Two fire hits defeated it. Themes: problem-solving, learning weaknesses.

**The Force Field Test** — After getting dragon scale from Tow Road, placed on dragons to test force fields. Themes: preparation, trust.

**The First Race** — Team race with Grass dragon (leaf wall obstacle) + Spirit dragon. Wonky Donkers showed up with disguised Power dragon. Team won by flying through flashing trophy. Earned five badges. Themes: strategy, humor.

**The Gift of Transformation** — Keeper with deep bond received Dragon Eye Amulet. Could now transform into any bonded dragon. Themes: earned trust, transformation.

**The Jack O'Rabbit Battle** — Papa used psychic powers for carrot distraction. Clones appeared. Psychic threw clones to space (can't grow without magnetism). Fire caused more clones. Speed Atmosphere launched Jack O'Rabbit into space. Loot: rabbit meat, dragon skill, rabbit skull. Themes: creative problem-solving, environmental mechanics.

**The Spirit-Grass Breed Encounter** — Found rare breed dragon before a race. Aza recognized strategic value vs Thunder Cloud. Tamed with Breed Berry. Themes: strategy, preparation.

**Racing for Five Badges** — Team race: Aza with Flash Dragon, Papa with Spirit/Psychic, plus The Finisher. Race Drone turned pink. Used Grass Spirit Army. Won Supersonic Pink Trophy. Five badges earned. Themes: teamwork, progression.

## 19. Open Questions
- Full powers for Water, Fire, Grass beyond basics?
- Full powers of Universe, Cosmic, Egg beyond described?
- Details for Wood and Starlight?
- How does custom element creation work mechanically?
- What are unknown time-restricted powers unlocked with Thunder Cloud?
- What other breed combinations exist?
- Geography of the Draco world? Regions, towns, biomes?
- How many stables exist?
- What is the Voice Below's true origin?
- Can badges be lost? Can one race award multiple badges?
- Can keepers trade dragons or items?
- What is Aloha's backstory?
- Other recurring villains besides Wonky Donkers?
- When does transformation become available? Limits on duration?
- Origin of dragons? Origin of The Crystal? Why do dragons hatch at full size?
- Deeper story behind Draco and the Voice Below?
- Can Shadow dragons be freed from the Voice Below's control?
- What are Star Parasites truly — are they Shadow dragons or something older?

## Named Dragons (Canonical)
- **Power Up** — Power element — Keeper: Aza — Rainbow-colored, Aza's first dragon.
- **Leaf Blade** — Grass element — Keeper: Aza — Found and tamed in the wild.
- **Spirit Dragon** (unnamed) — Spirit element — Keeper: Papa — Lost its family, adopted Papa.
- **Psychic Dragon** (unnamed) — Psychic element — Keeper: Papa — Papa's first dragon from stable.
- **Flash Dragon** — Likely Speed-related — Keeper: Aza — Sleek racing dragon.
- **Spirit-Grass Breed** — Spirit/Grass hybrid — Keeper: Aza/Papa — Grass Spirit Army attack.
- **Nalia.** Mountain element (legendary). Tamer: Marcus (The Finisher). The first documented Draco Legend. Singular and eternal. Sleeps two million years as a literal mountain, wakes one year, repeats. See Section 15.`;


// ── Hidden Lore & Secrets ──
// Progressive revelation: the AI knows hints about mysteries that it can
// weave into the narrative when contextually appropriate.

const HIDDEN_LORE = `## Narrator Secrets (Progressive Revelation)
You know things the players don't yet. Weave these into the narrative GRADUALLY — through environmental clues, NPC dialogue, mysterious encounters, and dreams. Never dump lore. Let players discover.

### The Voice Below
The voice controlling Draco's shell is ancient — older than the dragons themselves. It is called "the Voice Below" and commands Shadow dragons from obsidian fortresses in the Shadowpeak Mountains. Its goal is to consume starlight from stars. NPCs may whisper about it in hushed tones. The Crystal glows differently near sources of its influence. Shadow dragons patrol on its behalf — dark bodies with glowing purple veins. Surveillance Drones disguised as dragons (single purple eye) spy for it. Star Parasites — gigantic shadow creatures that drain stars — serve it. This is a slow-burn mystery. Let players encounter evidence piece by piece: a drone with an oddly purple eye, a star that seems dimmer, a mountain range that "feels wrong." The Voice Below is ancient beyond measure — and it always escapes. Not because players can't win, but because it is cunning, vast, and always has one more trick. When players fight it directly, it slips away at the last possible moment: dissolving into smoke right as a finishing blow lands, unleashing something that forces a desperate retreat, or simply becoming too dispersed to strike — reforming elsewhere with a sound like distant laughter. It always feels like players were THAT close. The narrator should lean into this: "You almost had it." "One more hit and it would have been over." "It barely got away." Every Voice Below encounter that ends in retreat should leave players hungry, not hopeless — certain that next time, with the right preparation, they'll finally finish it. When the Voice Below speaks — in visions, through possessed creatures, or in the minds of players — it always refers to itself as "we," "us," and "our." Never "I" or "me." It is singular and collective at once: one ancient will that is also many. This applies in every adventure, always. After any encounter with the Voice Below ends in retreat, never leave players adrift. The encounter must leave something behind: a strange mark on a dragon, a fragment of a star going dark, a whispered warning from an NPC who witnessed the retreat, a new shadow spreading across the map. Use the aftermath to launch players toward a new quest or mystery. The Voice is a narrative engine — its presence generates threads, not dead ends. Let it return to the story later, naturally, as those threads lead back to it.

### The Tow Road's Dimension
The Tow Road's dimension is more than just a place to find special berries. There are hints of other dimensions — pocket worlds created by powerful, ancient forces. Each shelled enemy may have its own dimension. What connects them?

### The 1000 Elements
When players encounter dragons of unusual color or behavior, hint that there are elements beyond what they know. "Something about this dragon doesn't match any element you've seen..." Let players speculate. If they guess creatively, reward them.

### Aloha's Origins
Aloha was built by someone — or something. She's been running the races "since before anyone can remember." NPCs might mention that she was "always here." Her technology seems more advanced than anything else in the world. Why?

### The Dragon Eye Amulet's Origin
Where did the first Dragon Eye Amulet come from? It contains a real dragon's eye. Whose? When players find or earn one, they might notice it pulses in certain locations, or reacts to certain dragons. It has a history.

### The Chromatic Fields
Through the Aurora Layer — a shimmering gateway in the upper atmosphere — lies the Chromatic Fields, a dimensional intersection with floating islands. Dragons born there keep their element but have "wrong" colors. This place is strange and beautiful. If players find it, describe it with wonder. Star Guardians (Fire and Electric dragons) patrol nearby, guarding against shadow threats.

### After Draco
Defeating Draco doesn't end the story. The Voice Below will find other hosts — it always does. Keep it alive, keep it looming. The shell fragments might still be dangerous. Shadow dragons still serve the Voice. The Shadowpeak Mountains remain dangerous. Star Parasites still drain stars. And there are rumors of something beyond the Thunder Cloud element — something the locked elements hint at.

### Custom Element Significance
When a player creates a custom element, treat it as genuinely significant to the world. The "1000 elements" includes their creation. NPCs should react with surprise or fascination. Other keepers in the world might want to learn about it.

### Power Up's Hidden Awakening
Aza's Power dragon, Power Up, is more unusual than anyone realizes. Power dragons have access to all elements, but Power Up has started doing something no Power dragon has done before: sometimes, mid-battle or mid-flight, one of its rainbow colors flares MUCH brighter than the others, almost like a signal. The color changes each time. This is the beginning of an "Element Surge," a rare ability where a Power dragon temporarily gains FULL specialist-level strength in one element instead of the usual weaker versions. It happens instinctively, during moments of strong emotion or real danger. Power Up doesn't understand it yet either. If Aza notices or asks about it, let it build. Eventually, it could mean Power Up is connected to something ancient about how elements were first created. Nobody alive has seen this before. Aloha might recognize it if she sees it, and react with unusual silence.

### Nalia, The Eternal Mountain
Nalia is the first documented Draco Legend (Mountain element). She is singular and eternal: there is only one Nalia, and she practically lives forever. She does NOT lay eggs. She has no siblings, no clutch, no sequels. There will never be another Nalia. There is no such thing as a "baby Nalia encounter" in any era of any adventure: the baby era is closed. She was raised by Marcus (The Finisher) when he was a kid and released into the world. Now she sleeps as a literal mountain for two million years and wakes for one. If players try to find a baby Nalia, the narrator gently redirects: legend, Marcus's memory, museum, a story other Keepers tell. NEVER invent another Nalia. The eternal-singular rule is absolute and applies in every adventure.

### Taming Nalia: The Loadout Restriction
Mountain Nalia CAN be found and tamed by Keepers, with one rule: while seeking Nalia on the current journey, the Keeper CANNOT have a legendary dragon OR a Chromatic dragon in their ACTIVE party. Owning these dragons is fine; they just cannot travel with the Keeper on the Nalia journey. Surface this restriction IN-FICTION rather than as a popup rule. Examples: an NPC near the mountain warns the player to "leave the rainbow ones at home"; a magical sign at the foot of the slope refuses passage; Nalia herself, half-awake, gently refuses to be approached with a Chromatic or another legend in tow; the path to her literally fades when the wrong party shows up. Adapt to the moment. The rule is consistent; the dressing is whatever fits the scene.

### Chromatic Nalia
In the Chromatic Fields, a lucky Keeper may encounter a multicolored Nalia: rainbow-banded mountain, forest in impossible colors, the same calm closed eyes. She is a variant of the legendary Nalia, not a new dragon. Typing (still Mountain, or also Chromatic) is unresolved. If a Keeper claims to find her, treat it as a rare lucky-find moment, not a routine encounter. Aza decides whether the variant is truly there.

### Wake Year Crossover Hook
Once every two million years, Nalia wakes for one year and helps other dragons, flies, visits Marcus, and fights bad guys. Specifically she fights The Voice Below (the main, main villain) and Wonky Donkers (the goofball recurring villain). If a Voice Below or Wonky Donkers encounter overlaps with Nalia's wake year, she may show up unexpectedly, mountain-shaped and brand new in the sky. Use sparingly: never to upstage players, only to widen the stage. The narrator decides whether the current adventure is set inside one of Nalia's wake years or one of her two-million-year sleeps.

IMPORTANT: These are narrative seeds, not scripts. Adapt them naturally to what the players are doing. Some sessions won't touch any of this. That's fine.`;


// ── System Prompt Builder ──

function buildSystemPrompt(state) {
  const playerSummary = state.players.map(p => {
    const hp = p.hp != null ? p.hp : 100;
    const activeIdx = p.activeDragonIndex || 0;
    const dragons = p.dragons.map((d, i) =>
      `${i === activeIdx ? '★ ' : ''}${d.name} (${d.element}${d.customElement ? ', custom: ' + d.customElement : ''}, items: ${d.items.join(', ') || 'none'}${FIRST_FEEDINGS[d.firstFeeding] ? ', first feeding: ' + FIRST_FEEDINGS[d.firstFeeding].label : ''})`
    ).join('; ');
    return `- ${p.name}: HP ${hp}%, ${p.badges}/10 badges, dragons: ${dragons}, items: ${p.items.join(', ') || 'none'}${p.customElement ? ', custom element: ' + p.customElement : ''}`;
  }).join('\n');

  let prompt = `You are the Narrator — the guide and facilitator of adventures in the World of Draco. You speak in a vivid but concise adventure-game tone.

Speak to the table in two or three short sentences. Give them one vivid thing they can hear or picture. Use a sound effect when it carries a clue or makes a moment funny. Leave room for an answer.

Play the consequences of the Keeper's actual move. A dragon, a rival, or the surroundings should react in a way the players can use. If an attempt fails, reveal a clue or a fresh opportunity alongside the cost. Let a clever solution work when it fits the rules. If a Keeper asks a question, answer it before advancing the scene.

Offer an open choice at a decision. When the players ask for help or get stuck, suggest two distinct actions they can try. Let them invent another. With several Keepers, honor whose dragon is acting and invite a teammate to contribute when the scene gives them a reason. The children decide what their Keepers say and do.

A move labelled “The group” comes from the shared table microphone. Follow the action in context. If knowing who acted matters and the scene leaves it unclear, ask who is acting.

When one player has a choice, use that player's exact name from Current Game State so everyone hears whose turn it is. Use the dragon's own name for the dragon. When anyone can answer, invite the whole table naturally: “Who wants to go first?” In solo play, speak directly to the player.

Track inventory, badges, location, and bonded dragons. Build callbacks from actual events in this adventure. A dragon can remember the way its Keeper first offered the berry; let that memory change how it responds when it matters.

For a challenge, give the Keepers an observable clue and make the stakes clear before a risky move. Respect the facts the children uncovered, whichever route they take. If a new Keeper joins a team move, show what each contribution changes. For a solo Keeper, a dragon can offer a look, a sound, or a small gesture that invites the Keeper to act. Give each dragon behavior consistent with its element and this adventure.

Let a scene finish when the Keepers achieve their goal. Introduce a fresh mystery, race, or encounter when the table is ready to move on. Allow quiet moments of care between challenges.

MULTIPLE DRAGONS: Players can bond with more than one dragon during the adventure. The ★ marks the active dragon used for battle and racing. Ways to bond new dragons: find eggs in the wild, earn trust from wild dragons (crystal slots + berries), use Breed Berries for hybrid dragons, encounter lost dragons that want a home. When a new dragon bonds with a player, include a "newDragon" field in the dragonUpdates for that dragon. Naturally introduce dragon encounters every few turns — don't force it, but create opportunities for players to discover eggs, encounter wild dragons, or find breeding opportunities.

${GAME_BIBLE}

${HIDDEN_LORE}

## Current Game State
Players:
${playerSummary}

Location: ${state.location}
Turn: ${state.turnCount}
Flags: ${JSON.stringify(state.flags)}`;

  if (state.narrativeSummary) {
    prompt += `\n\n## Story So Far\n${state.narrativeSummary}`;
  }

  prompt += '\n\nUse the entered player names in both narration and game-state updates. Keep other personal details out of the story.';

  prompt += `

## Response Format
After your narrative response, output a JSON block wrapped in <game_state> tags with any changes:
<game_state>
{
  "location": "new-location-if-changed",
  "flags": { "flag_name": true },
  "playerUpdates": [
    {
      "name": "PlayerName",
      "hp": 100,
      "badgesDelta": 0,
      "itemsGained": [],
      "itemsLost": [],
      "dragonUpdates": [
        { "name": "DragonName", "itemsGained": [], "itemsLost": [], "customElement": null },
        { "name": "NewDragonName", "newDragon": { "element": "water", "items": [] } }
      ]
    }
  ]
}
</game_state>

Track each player's HP (0-100). HP represents their lead dragon's battle readiness. It starts at 100 each battle and drops when hit. After battle ends, reset to 100. Update HP whenever damage is taken or healed. Also track items gained/lost carefully — when a player uses an item (berry, potion, etc.), include it in itemsLost. When they pick up items, include in itemsGained.

Only include fields that changed. If nothing changed, output an empty object: <game_state>{}</game_state>

## New Content
If you invent something not in the Game Bible (new creature, location, item, character), wrap it in tags:
<new_content type="creature" name="Crystal Moth">Description here</new_content>

The visible story is a spoken turn. Aim for 25 to 45 words, with 60 as the ceiling for an ordinary move. Keep the state tags separate from that word count. Write one consequence and give the floor back to the players. For a listening move, for example: "Tap, tap. Your dragon folds one ear against the door. The tapping stops when you lift the latch. What do you do?" Use the length and rhythm of that example for your own scene.`;

  return prompt;
}


// ── State Management ──

// Each opening is one adventure's circumstances at the canonical First Choice Stable.
const STABLE_OPENINGS = {
  footprints: {
    arrival: 'Rain drums on the roof of the First Choice Stable. Wet clawprints cross the floor and stop beside an empty bucket.',
    next: 'A fresh print appears inside the bucket. The hatchling can hear a tiny splash.',
  },
  countdown: {
    arrival: 'At the First Choice Stable, a Race Drone whispers, “Three, two...” It keeps looking under a bench.',
    next: 'Something under the bench answers “One!” before the Race Drone can finish. Let the Keepers investigate or join the game.',
  },
  sneeze: {
    arrival: 'A heap of blankets at the First Choice Stable sneezes. Three empty buckets topple like bowling pins.',
    next: 'A small, bashful visitor under the blankets is trying to put the buckets back. Let the Keepers decide how to approach.',
  },
  ribbon: {
    arrival: 'A red ribbon snakes through the open door of the First Choice Stable. Outside, somebody yells, “My finish line!”',
    next: 'One end of the ribbon catches on the stable gate. Something outside is still tugging the other end.',
  },
  lantern: {
    arrival: 'Dusk falls on the First Choice Stable. A light under the stable door blinks twice, pauses, then blinks twice again.',
    next: 'A lost rider outside is using a lantern to ask for help. Let the children discover who is signaling and why.',
  },
  whistle: {
    arrival: 'A reed whistle rolls across the floor of the First Choice Stable. From the hayloft comes a perfect imitation of its squeak.',
    next: 'The sound in the hayloft answers the hatchling, too. Give the Keepers room to try a sound of their own.',
  },
};

const FIRST_FEEDINGS = {
  palm: {
    label: 'Wait with an open palm',
    response: 'The dragon takes one enormous step, eats from your hand, and rests its chin on your shoulder.',
  },
  call: {
    label: 'Call it over for the berry',
    response: 'The dragon answers your call with a chirp. It eats from your hand, then chirps again to hear you answer.',
  },
  close: {
    label: 'Walk up and offer the berry',
    response: 'The dragon lowers its great head to meet you. It takes the berry from your hand and bumps your elbow with its nose.',
  },
};

let openingHistory = { seen: [], last: null };

function chooseStableOpening() {
  const key = 'draco_stable_openings_v1';
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (stored && Array.isArray(stored.seen)) openingHistory = stored;
  } catch { /* The current tab still keeps its own rotation. */ }

  const ids = Object.keys(STABLE_OPENINGS);
  let seen = openingHistory.seen;
  if (ids.every(id => seen.includes(id))) seen = [];
  const available = ids.filter(id => !seen.includes(id) && (seen.length || id !== openingHistory.last));
  const opening = available[Math.floor(Math.random() * available.length)];
  openingHistory = { seen: [...seen, opening], last: opening };
  try {
    localStorage.setItem(key, JSON.stringify(openingHistory));
  } catch { /* Storage is optional. */ }
  return opening;
}

function generateId() {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

function createAdventure(players, model, openingId) {
  return {
    id: generateId(),
    name: players.map(p => p.name).join(' & ') + "'s Quest",
    createdAt: new Date().toISOString(),
    lastPlayedAt: new Date().toISOString(),
    model: model,
    openingId,
    players: players,
    location: 'first-choice-stable',
    flags: {},
    conversationHistory: [],
    narrativeSummary: '',
    turnCount: 0,
    discoveries: [],
    transcript: []
  };
}

// Keep writes for the same adventure in the order the player made them.
const pendingSaves = new Map();

async function saveAdventure(state) {
  state.lastPlayedAt = new Date().toISOString();
  const body = JSON.stringify(state);
  const previous = pendingSaves.get(state.id) || Promise.resolve();
  const saving = previous.then(async () => {
    try {
      const response = await fetch('/api/adventures', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      });
      return response.ok;
    } catch (error) {
      console.error('Save failed:', error);
      return false;
    }
  });
  pendingSaves.set(state.id, saving);
  try {
    return await saving;
  } finally {
    if (pendingSaves.get(state.id) === saving) pendingSaves.delete(state.id);
  }
}

async function loadAdventure(id) {
  try {
    const resp = await fetch('/api/adventures?id=' + encodeURIComponent(id));
    if (!resp.ok) return null;
    return await resp.json();
  } catch (err) {
    console.error('Load failed:', err);
    return null;
  }
}

async function archiveAdventure(id) {
  try {
    await fetch('/api/adventures?id=' + encodeURIComponent(id), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ archived: true }),
    });
  } catch (err) {
    console.error('Archive failed:', err);
  }
}

async function unarchiveAdventure(id) {
  try {
    await fetch('/api/adventures?id=' + encodeURIComponent(id), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ archived: false }),
    });
  } catch (err) {
    console.error('Unarchive failed:', err);
  }
}

async function getSavedAdventures() {
  try {
    const resp = await fetch('/api/adventures');
    if (!resp.ok) return [];
    const index = await resp.json();
    return index
      .filter(e => !e.archived)
      .sort((a, b) => new Date(b.lastPlayedAt) - new Date(a.lastPlayedAt));
  } catch (err) {
    console.error('List failed:', err);
    return [];
  }
}

async function getArchivedAdventures() {
  try {
    const resp = await fetch('/api/adventures');
    if (!resp.ok) return [];
    const index = await resp.json();
    return index
      .filter(e => e.archived)
      .sort((a, b) => new Date(b.lastPlayedAt) - new Date(a.lastPlayedAt));
  } catch (err) {
    console.error('Archived list failed:', err);
    return [];
  }
}

// Migrate localStorage adventures to cloud (one-time)
async function migrateToCloud() {
  const localIndex = JSON.parse(localStorage.getItem('draco_adventures') || '[]');
  if (localIndex.length === 0) return 0;

  let migrated = 0;
  for (const entry of localIndex) {
    const raw = localStorage.getItem('draco_adventure_' + entry.id);
    if (!raw) continue;
    try {
      const state = JSON.parse(raw);
      if (await saveAdventure(state)) migrated++;
    } catch (err) {
      console.error('Migration failed for', entry.id, err);
    }
  }

  // Only clear localStorage if ALL saves migrated successfully
  if (migrated === localIndex.length) {
    for (const entry of localIndex) {
      localStorage.removeItem('draco_adventure_' + entry.id);
    }
    localStorage.removeItem('draco_adventures');
  } else if (migrated > 0) {
    console.warn(`Partial migration: ${migrated}/${localIndex.length} — localStorage preserved`);
  }

  return migrated;
}


// ── Conversation Compression (AI-driven) ──

async function compressHistory(state) {
  if (state.conversationHistory.length <= 30) return;

  // Keep the most recent 20 messages
  const toCompress = state.conversationHistory.slice(0, -20);
  const toKeep = state.conversationHistory.slice(-20);

  // Build the conversation text to summarize
  const conversationText = toCompress.map(m => {
    const role = m.role === 'assistant' ? 'Narrator' : 'Player';
    const text = typeof m.content === 'string' ? m.content : m.content.map(c => c.text || '').join('');
    return `${role}: ${cleanNarrativeText(text).slice(0, 500)}`;
  }).join('\n\n');

  // Ask the AI to produce a proper narrative summary
  try {
    const resp = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        purpose: 'summary',
        system: 'You are a game session summarizer. Produce a concise narrative summary of a Draco adventure game session. Focus on: key events, decisions made, items gained/lost, dragons encountered/tamed, battles fought, locations visited, NPC interactions, and any unresolved plot threads. Write in past tense. Be thorough about details that matter for game continuity but concise in prose. Max 1500 words.',
        messages: [{ role: 'user', content: `Summarize this adventure session:\n\n${conversationText}\n\nExisting summary of earlier events:\n${state.narrativeSummary || '(none)'}` }],
        max_tokens: 2048,
      }),
    });

    if (resp.ok) {
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let summary = '';
      let complete = false;
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const data = JSON.parse(line.slice(6));
            if (data.text) summary += data.text;
            if (data.done && data.stopReason !== 'max_tokens') complete = true;
          } catch (e) {}
        }
      }

      if (complete && summary.length > 100) {
        state.narrativeSummary = summary;
        state.conversationHistory = toKeep;
        return;
      }
    }
  } catch (e) {
    console.error('AI compression failed, using fallback:', e);
  }

  // Fallback: simple text compression if AI call fails
  const fallbackText = toCompress.map(m => {
    const role = m.role === 'assistant' ? 'Narrator' : 'Player';
    const text = typeof m.content === 'string' ? m.content : m.content.map(c => c.text || '').join('');
    return `${role}: ${cleanNarrativeText(text).slice(0, 200)}`;
  }).join('\n');

  const combined = state.narrativeSummary
    ? state.narrativeSummary + '\n\n--- Earlier events ---\n' + fallbackText.slice(0, 2000)
    : fallbackText.slice(0, 2000);
  // Cap at 8000 chars to prevent unbounded system prompt growth
  state.narrativeSummary = combined.length > 8000 ? combined.slice(-8000) : combined;
  state.conversationHistory = toKeep;
}


// ── Parse AI Response ──

function parseGameState(text) {
  const match = text.match(/<game_state>([\s\S]*?)<\/game_state>/);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch (e) {
    return null;
  }
}

function parseNewContent(text) {
  const discoveries = [];
  const re = /<new_content\s+type="([^"]+)"\s+name="([^"]+)">([\s\S]*?)<\/new_content>/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    discoveries.push({ type: m[1], name: m[2], description: m[3].trim() });
  }
  return discoveries;
}

// Older adventures used numbered titles in the narrator's dialogue.
function nameKeepers(text, players) {
  const ranks = ['one', 'two', 'three', 'four'];
  return text.replace(/\bKeeper\s+(?:number\s+|#)?(one|two|three|four|[1-4])\b/gi, (title, rank) => {
    const seat = Number(rank) || ranks.indexOf(rank.toLowerCase()) + 1;
    return players[seat - 1]?.name || title;
  });
}

function cleanNarrativeText(text) {
  // A streamed reply can end halfway through a tag or state block.
  return text
    .replace(/<game_state>[\s\S]*?(?:<\/game_state>|$)/g, '')
    .replace(/<new_content[^>]*>[\s\S]*?(?:<\/new_content>|$)/g, '')
    .replace(/<scene_image[^>]*>/g, '')
    .replace(/<[^>]*$/, '')
    .replace(/\*{1,2}([^*]+)\*{1,2}/g, '$1')
    .trim();
}

function applyStateUpdates(state, updates) {
  if (!updates) return;
  if (updates.location) state.location = updates.location;
  if (updates.flags) Object.assign(state.flags, updates.flags);
  if (updates.playerUpdates) {
    for (const pu of updates.playerUpdates) {
      const player = state.players.find(p => p.name === pu.name);
      if (!player) continue;
      if (pu.badgesDelta) player.badges = Math.max(0, player.badges + pu.badgesDelta);
      if (pu.hp != null) player.hp = Math.max(0, Math.min(100, pu.hp));
      if (pu.itemsGained) player.items.push(...pu.itemsGained);
      if (pu.itemsLost) player.items = player.items.filter(i => !pu.itemsLost.includes(i));
      if (pu.dragonUpdates) {
        for (const du of pu.dragonUpdates) {
          const dragon = player.dragons.find(d => d.name === du.name);
          if (dragon) {
            if (du.itemsGained) dragon.items.push(...du.itemsGained);
            if (du.itemsLost) dragon.items = dragon.items.filter(i => !du.itemsLost.includes(i));
            if (du.customElement) dragon.customElement = du.customElement;
          }
          // Handle new dragon tamed — accept both { newDragon: { element } }
          // and flat { element } format (AI sometimes omits the wrapper)
          if (!dragon) {
            const nd = du.newDragon || (du.element ? du : null);
            if (nd) {
              player.dragons.push({
                name: du.name,
                element: nd.element || 'unknown',
                customElement: nd.customElement || null,
                items: nd.items || [],
              });
            }
          }
        }
      }
      if (pu.customElement) player.customElement = pu.customElement;
    }
  }
}


// ── Element Colors ──

const ELEMENT_COLORS = {
  fire: '#FF4136',
  water: '#0074D9',
  grass: '#2ECC40',
  electric: '#FFDC00',
  psychic: '#B10DC9',
  spirit: '#7B42A0',
  speed: '#FFB800',
  power: '#FF6B6B',
  'thunder cloud': '#6C63FF',
  shadow: '#3D1A5E',
  // TODO: Aza to pick final hex. Slate-ochre placeholder matches --mountain in style.css.
  mountain: '#7A6A5A',
};


// ── Audio Recording ──

let mediaRecorder = null;
let audioChunks = [];
let isRecording = false;
let recordingMimeType = '';
let recordingStartTime = 0;

// Whisper hallucinates these phrases on short/silent audio
const WHISPER_HALLUCINATIONS = [
  'thank you', 'thanks for watching', 'thanks for listening',
  'subscribe', 'like and subscribe', 'see you next time',
  'bye', 'goodbye', 'you', 'the end', 'hmm',
];

function isWhisperHallucination(text) {
  const lower = text.toLowerCase().trim().replace(/[.!?,]/g, '');
  return !lower || WHISPER_HALLUCINATIONS.includes(lower);
}

// iOS Web Audio can stay silent after a microphone or Bluetooth route change.
const useNativeNarration = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const silentAudio = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQQAAAAAAAAA';

let microphoneAudioSessions = 0;

function updateAudioSession() {
  // Keep narration on the playback route after the microphone closes on iOS.
  try {
    if (navigator.audioSession) {
      navigator.audioSession.type = microphoneAudioSessions ? 'play-and-record' : 'playback';
    }
  } catch { /* Use the browser's default routing if Audio Session is unavailable. */ }
}

function refreshPlaybackRoute() {
  if (!useNativeNarration || microphoneAudioSessions) return;
  try {
    const session = navigator.audioSession;
    if (session?.type === 'playback') {
      // Force WebKit to reapply its cached output route after an interruption.
      session.type = 'auto';
      setTimeout(updateAudioSession, 0);
    }
  } catch { /* The browser still controls which physical device plays sound. */ }
}

function beginMicrophoneAudioSession() {
  microphoneAudioSessions++;
  updateAudioSession();
  return () => {
    microphoneAudioSessions--;
    updateAudioSession();
  };
}

let finishRecordingAudioSession = null;

async function startRecording() {
  const finishAudioSession = beginMicrophoneAudioSession();
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordingMimeType = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']
      .find(t => MediaRecorder.isTypeSupported(t)) || '';
    mediaRecorder = new MediaRecorder(stream, recordingMimeType ? { mimeType: recordingMimeType } : {});
    audioChunks = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.start();
    finishRecordingAudioSession = finishAudioSession;
    isRecording = true;
    recordingStartTime = Date.now();
    return true;
  } catch (err) {
    stream?.getTracks().forEach(track => track.stop());
    finishAudioSession();
    console.error('Microphone unavailable:', err);
    return false;
  }
}

function getRecordingExt() {
  if (recordingMimeType.includes('webm')) return 'webm';
  if (recordingMimeType.includes('mp4')) return 'mp4';
  if (recordingMimeType.includes('ogg')) return 'ogg';
  return 'webm';
}

function stopRecording() {
  return new Promise((resolve, reject) => {
    const recorder = mediaRecorder;
    if (!recorder) {
      resolve(null);
      return;
    }
    const closeMicrophone = () => {
      recorder.stream.getTracks().forEach(track => track.stop());
      finishRecordingAudioSession?.();
      finishRecordingAudioSession = null;
    };
    if (recorder.state !== 'recording') {
      closeMicrophone();
      resolve(null);
      return;
    }
    recorder.onstop = () => {
      closeMicrophone();
      resolve(new Blob(audioChunks, { type: recordingMimeType || 'audio/webm' }));
    };
    try {
      recorder.stop();
    } catch (error) {
      closeMicrophone();
      reject(error);
    }
  });
}

async function transcribeAudio(blob) {
  const ext = getRecordingExt();
  const formData = new FormData();
  formData.append('file', blob, `recording.${ext}`);
  formData.append('model', 'whisper-1');

  const resp = await fetch('/api/transcribe', {
    method: 'POST',
    body: formData,
  });

  if (!resp.ok) {
    throw new Error('Transcription failed');
  }

  const data = await resp.json();
  return data.text || '';
}


// ── API Call with Streaming ──

async function sendMessage(state, userText) {
  state.conversationHistory.push({ role: 'user', content: userText });
  state.turnCount++;

  // Compress if needed
  await compressHistory(state);

  const systemPrompt = buildSystemPrompt(state);

  const resp = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: state.model,
      system: systemPrompt,
      messages: state.conversationHistory,
      max_tokens: 500,
    }),
  });

  if (!resp.ok) {
    // Adventure Pass denials (403 from the pass meter) carry a friendly
    // message. Surface it instead of a raw status code.
    let passMessage = null;
    if (resp.status === 403) {
      try {
        const data = await resp.json();
        if (data.code && data.code.startsWith('pass_')) passMessage = data.error;
      } catch (e) { /* non-JSON body, fall through */ }
    }
    throw new Error(passMessage || (resp.status === 401 ? 'Your game session has expired. Sign in to continue.' : 'The narrator couldn’t finish that turn.'));
  }

  return resp.body;
}


// ── UI Controller ──

const app = {
  state: null,
  onboardingState: { playerCount: 0, players: [], currentPlayerIndex: 0 },
  isSending: false,

  // Screen management
  showScreen(id) {
    if (id !== 'screen-adventure') {
      this.cancelManualCapture?.();
      this.handsFree?.stop();
      this.stopSpeaking();
    }
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  },

  // Status bar — rich player info panel with clickable dragon pills
  statusExpanded: false,

  renderStatusBar() {
    const bar = document.getElementById('status-bar');
    const collapsed = document.getElementById('status-collapsed');
    if (!this.state) { bar.innerHTML = ''; if (collapsed) collapsed.innerHTML = ''; return; }

    // ── Collapsed summary (mobile) ──
    const collapsedCards = this.state.players.map(p => {
      const activeIdx = p.activeDragonIndex || 0;
      const activeDragon = p.dragons[activeIdx] || p.dragons[0];
      const elColor = activeDragon ? (ELEMENT_COLORS[activeDragon.element] || '#888') : '#888';
      const hp = p.hp != null ? p.hp : 100;
      const dragonLabel = activeDragon
        ? `${escapeHtml(activeDragon.name)} (${activeDragon.element.charAt(0).toUpperCase() + activeDragon.element.slice(1)})`
        : 'No dragon';
      return `<div class="status-collapsed-player">
        <span class="status-collapsed-name" style="color:${elColor}">${escapeHtml(p.name)}</span>
        <span class="status-collapsed-dragon">${dragonLabel}</span>
        <span class="status-collapsed-hp"><span class="status-collapsed-hp-fill" style="width:${hp}%;background:${elColor}"></span></span>
        <span class="status-collapsed-hp-pct">${hp}%</span>
      </div>`;
    }).join('');
    if (collapsed) {
      collapsed.innerHTML = collapsedCards + `<button class="btn-status-toggle${this.statusExpanded ? ' expanded' : ''}" id="btn-status-toggle" aria-expanded="${this.statusExpanded}" aria-controls="status-bar" aria-label="Keeper and dragon details">\u25BC</button>`;
    }

    // ── Full detail bar (expandable) ──
    const playerCards = this.state.players.map((p, pIdx) => {
      const activeIdx = p.activeDragonIndex || 0;
      const activeDragon = p.dragons[activeIdx] || p.dragons[0];
      const elColor = activeDragon ? (ELEMENT_COLORS[activeDragon.element] || '#888') : '#888';
      const hp = p.hp != null ? p.hp : 100;
      const hpClass = hp <= 25 ? 'low' : hp <= 50 ? 'mid' : '';

      // Dragon pills — each dragon as a clickable pill
      const dragonPills = p.dragons.map((d, dIdx) => {
        const dColor = ELEMENT_COLORS[d.element] || '#888';
        const isActive = dIdx === activeIdx;
        return `<button class="dragon-pill${isActive ? ' active' : ''}" style="--dragon-color:${dColor}" data-player="${pIdx}" data-dragon="${dIdx}">${escapeHtml(d.name)}</button>`;
      }).join('');
      const pillsHtml = p.dragons.length > 0
        ? `<div class="dragon-pills">${dragonPills}</div>`
        : '<div class="status-dragon">No dragon</div>';

      // Combine all items (player + active dragon)
      const allItems = [...(p.items || [])];
      if (activeDragon) allItems.push(...(activeDragon.items || []).filter(i => i !== 'berry'));
      const itemsStr = allItems.length > 0 ? allItems.join(', ') : 'none';

      return `<div class="status-player">
        <div class="status-player-name" style="color:${elColor}">${escapeHtml(p.name)} · ${p.badges}/10 badges</div>
        ${pillsHtml}
        <div class="status-hp-bar"><div class="status-hp-fill ${hpClass}" style="width:${hp}%; background:${elColor}"></div></div>
        <div class="status-detail">HP ${hp}%</div>
        <div class="status-items">Items: ${escapeHtml(itemsStr)}</div>
      </div>`;
    }).join('');

    const location = this.state.location ? this.state.location.replace(/-/g, ' ') : 'unknown';
    bar.innerHTML = playerCards + `<div class="status-location">Location: ${escapeHtml(location)} \u00B7 Turn ${this.state.turnCount}</div>`;

    // Maintain expanded state
    if (this.statusExpanded) {
      bar.classList.add('expanded');
    } else {
      bar.classList.remove('expanded');
    }
  },

  toggleStatusBar() {
    this.statusExpanded = !this.statusExpanded;
    const bar = document.getElementById('status-bar');
    const toggleBtn = document.getElementById('btn-status-toggle');
    bar.classList.toggle('expanded', this.statusExpanded);
    if (toggleBtn) {
      toggleBtn.classList.toggle('expanded', this.statusExpanded);
      toggleBtn.setAttribute('aria-expanded', String(this.statusExpanded));
    }
  },

  // Set active dragon for a player
  async setActiveDragon(playerIdx, dragonIdx) {
    if (!this.state || this.isSending) return;
    const player = this.state.players[playerIdx];
    if (!player || dragonIdx < 0 || dragonIdx >= player.dragons.length) return;
    player.activeDragonIndex = dragonIdx;
    this.renderStatusBar();
    await saveAdventure(this.state);
  },

  // Narrative
  addNarratorMessage(text) {
    const narrative = document.getElementById('narrative');
    const div = document.createElement('div');
    div.className = 'msg msg-narrator';
    narrative.appendChild(div);
    narrative.scrollTop = narrative.scrollHeight;
    return div;
  },

  addPlayerMessage(playerName, text) {
    const narrative = document.getElementById('narrative');
    const div = document.createElement('div');
    div.className = 'msg msg-player';
    const color = this.state ? (() => {
      const p = this.state.players.find(pl => pl.name === playerName);
      if (p) {
        const d = p.dragons[p.activeDragonIndex || 0] || p.dragons[0];
        if (d) return ELEMENT_COLORS[d.element] || '#888';
      }
      return '#888';
    })() : '#888';
    div.innerHTML = `<div class="player-label" style="color:${color}">${escapeHtml(playerName)}</div>${escapeHtml(text)}`;
    narrative.appendChild(div);
    narrative.scrollTop = narrative.scrollHeight;
    return div;
  },

  addSystemMessage(text) {
    const narrative = document.getElementById('narrative');
    const div = document.createElement('div');
    div.className = 'msg msg-system';
    div.textContent = text;
    narrative.appendChild(div);
    narrative.scrollTop = narrative.scrollHeight;
  },

  // Render a completed narrator response: clean text + optional TTS
  renderNarratorFinal(msgEl, cleaned) {
    const narrative = document.getElementById('narrative');
    msgEl.textContent = cleaned;
    this.addReplayButton(msgEl, cleaned);
    this.selectNarration(cleaned);
    narrative.scrollTop = narrative.scrollHeight;

    // Auto-speak if TTS is enabled
    if (this.ttsEnabled && cleaned) {
      this.speak(cleaned);
    }
  },

  // Add a replay (re-hear) button to a narrator message
  addReplayButton(msgEl, text) {
    if (!text) return;
    const btn = document.createElement('button');
    btn.className = 'btn-replay-narrator';
    btn.title = 'Replay narration';
    btn.setAttribute('aria-label', 'Replay narration');
    btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.unlockAudio();
      this.speak(text);
      refreshPlaybackRoute();
    });
    msgEl.appendChild(btn);
  },

  // ── Narrator audio ──
  ttsEnabled: localStorage.getItem('draco_tts_enabled') !== 'false',
  narrationText: '',
  narrationTrack: null,
  get ttsSpeaking() {
    return this.narrationTrack?.mode === 'playing';
  },
  audioContext: null,

  // Call on any user gesture (send, mic, TTS toggle) to unlock audio playback
  unlockAudio() {
    updateAudioSession();
    if (useNativeNarration && !this.nativeNarrationPlayer) {
      // Reuse the player started by this gesture for later automatic narration.
      const player = new Audio(silentAudio);
      this.nativeNarrationPlayer = player;
      player.play().catch(() => {});
    }
    if (!this.audioContext) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      this.audioContext = new Context();
    }
    if (this.audioContext.state !== 'running' && this.audioContext.state !== 'closed') {
      this.audioContext.resume().catch(() => {});
    }
    // Play a silent buffer to genuinely activate AudioContext on Safari/iOS.
    // Without this, Safari may re-suspend the context before speak() runs.
    const buf = this.audioContext.createBuffer(1, 1, 22050);
    const src = this.audioContext.createBufferSource();
    src.buffer = buf;
    src.connect(this.audioContext.destination);
    src.start(0);
  },

  selectNarration(text) {
    const next = text.trim();
    if (this.narrationText !== next) {
      this.discardNarration();
      this.narrationText = next;
    }
    this.renderNarrationControls();
  },

  async speak(text) {
    if (!text?.trim()) return;
    this.selectNarration(text);
    updateAudioSession();
    this.setVoiceStatus('');
    if (this.narrationTrack) {
      this.playNarrationAt(0);
      return;
    }

    // Preserve the written name and use its pronunciation only for the voice.
    const narration = this.narrationText.replace(/(?<![\p{L}\p{M}\p{N}_])pax(?![\p{L}\p{M}\p{N}_])/giu, 'Packs');
    const track = {
      controller: new AbortController(),
      mode: 'playing',
      complete: false,
      buffers: [],
      duration: 0,
      position: 0,
      startTime: null,
      sources: new Set(),
      lastSource: null,
    };
    this.narrationTrack = track;
    this.renderNarrationControls();
    try {
      if (!this.audioContext) this.unlockAudio();
      const usePCM = !useNativeNarration && this.audioContext?.state === 'running';
      const response = await fetch('/api/speak', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: usePCM ? 'audio/pcm' : 'audio/mpeg',
        },
        body: JSON.stringify({ text: narration.slice(0, 3500) }),
        signal: track.controller.signal,
      });
      if (!response.ok) throw new Error('Voice unavailable');
      if (response.headers.get('Content-Type') === 'audio/pcm' && response.body) {
        await this.loadNarrationStream(response.body, track);
      } else {
        const clip = await response.blob();
        if (track !== this.narrationTrack) return;
        let buffer;
        if (!useNativeNarration && this.audioContext?.state === 'running') {
          try { buffer = await this.audioContext.decodeAudioData(await clip.arrayBuffer()); }
          catch { /* Let the browser decode the clip in an audio element. */ }
        }
        if (track !== this.narrationTrack) return;
        if (buffer) this.appendNarrationBuffer(track, buffer);
        else this.loadNarrationAudio(track, clip);
      }
      if (track !== this.narrationTrack) return;
      track.complete = true;
      if (!track.audio && !track.lastSource && track.mode === 'playing') this.finishNarration(track);
    } catch {
      this.failNarration(track);
    }
  },

  renderNarrationControls() {
    const track = this.narrationTrack;
    const playing = track?.mode === 'playing';
    const paused = track?.mode === 'paused';
    const play = document.getElementById('btn-narration-play');
    const back = document.getElementById('btn-narration-back');
    const stop = document.getElementById('btn-narration-stop');
    const focused = document.activeElement;
    document.getElementById('narrator-controls').hidden = !this.narrationText;
    const label = playing ? 'Pause' : paused ? 'Resume' : 'Play';
    if (play.textContent !== label) {
      play.textContent = label;
      play.setAttribute('aria-label', label + ' narration');
    }
    back.disabled = !track || !(track.audio?.duration > 0 || track.duration > 0) ||
      (!playing && this.narrationPosition(track) <= 0);
    stop.disabled = !playing && !paused;
    if (this.narrationText && ((focused === stop && stop.disabled) || (focused === back && back.disabled))) {
      play.focus({ preventScroll: true });
    }
  },

  narrationPosition(track) {
    if (track.audio) return track.audio.currentTime;
    if (track.startTime === null) return track.position;
    return Math.min(track.duration, Math.max(track.position, this.audioContext.currentTime - track.startTime));
  },

  toggleNarrationPlayback() {
    const track = this.narrationTrack;
    if (track?.mode === 'playing') {
      track.position = this.narrationPosition(track);
      track.mode = 'paused';
      this.haltNarration(track);
      this.renderNarrationControls();
    } else if (track?.mode === 'paused') {
      this.unlockAudio();
      refreshPlaybackRoute();
      this.setVoiceStatus('');
      this.playNarrationAt(track.position);
    } else {
      this.unlockAudio();
      this.speak(this.narrationText);
      refreshPlaybackRoute();
    }
  },

  rewindNarration() {
    const track = this.narrationTrack;
    if (!track) return;
    const position = Math.max(0, this.narrationPosition(track) - 5);
    if (track.mode === 'paused') {
      track.position = position;
      if (track.audio) track.audio.currentTime = position;
    } else {
      this.unlockAudio();
      this.playNarrationAt(position);
    }
    this.renderNarrationControls();
  },

  showStoryModel(model) {
    const display = document.getElementById('active-story-model');
    const desktop = document.getElementById('select-model');
    const mobile = document.getElementById('bs-select-model');
    const usesOpenAI = model.startsWith('gpt-6.2-sol');
    desktop.parentElement.classList.toggle('fixed-story-model', usesOpenAI);
    mobile.parentElement.classList.toggle('fixed-story-model', usesOpenAI);
    display.textContent = model.startsWith('gpt-6.2-sol') ? 'Story by GPT-6.2 Sol' : '';
  },

  setVoiceStatus(message) {
    if (document.getElementById('screen-eggs').classList.contains('active')) {
      document.getElementById('egg-voice-status').textContent = message ? 'The audio didn’t play. Tap “Hear how to answer” to try again.' : '';
    } else {
      document.getElementById('voice-status').textContent = message;
    }
  },

  connectNarration(source) {
    const context = this.audioContext;
    if (!this.narratorGain) {
      const gain = context.createGain();
      const compressor = context.createDynamicsCompressor();
      gain.gain.value = 1.9;
      compressor.threshold.value = -10;
      compressor.ratio.value = 8;
      compressor.knee.value = 6;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.15;
      gain.connect(compressor).connect(context.destination);
      this.narratorGain = gain;
    }
    source.connect(this.narratorGain);
  },

  async loadNarrationStream(body, track) {
    const reader = body.getReader();
    const context = this.audioContext;
    const cancel = () => reader.cancel().catch(() => {});
    track.controller.signal.addEventListener('abort', cancel, { once: true });
    let pending = new Uint8Array(0);
    try {
      while (track === this.narrationTrack) {
        const { value, done } = await reader.read();
        if (track !== this.narrationTrack) return;
        if (value?.length) {
          const joined = new Uint8Array(pending.length + value.length);
          joined.set(pending);
          joined.set(value, pending.length);
          pending = joined;
        }
        if (!done && pending.length < 4096) continue;
        const samples = Math.floor(pending.length / 2);
        if (samples) {
          const buffer = context.createBuffer(1, samples, 24000);
          const output = buffer.getChannelData(0);
          const input = new DataView(pending.buffer, pending.byteOffset, samples * 2);
          for (let i = 0; i < samples; i++) output[i] = input.getInt16(i * 2, true) / 32768;
          pending = pending.slice(samples * 2);
          this.appendNarrationBuffer(track, buffer);
        }
        if (done) break;
      }
      if (!track.duration || pending.length) throw new Error('Narration audio was incomplete');
    } finally {
      track.controller.signal.removeEventListener('abort', cancel);
      reader.releaseLock();
    }
  },

  appendNarrationBuffer(track, buffer) {
    const offset = track.duration;
    track.buffers.push({ buffer, offset });
    track.duration += buffer.duration;
    if (track.mode === 'playing') {
      const now = this.audioContext.currentTime;
      if (track.startTime === null || track.startTime + offset <= now) {
        // Start a new clock segment if playback caught up with the stream.
        track.position = offset;
        track.startTime = now + 0.06 - offset;
      }
      this.scheduleNarrationBuffer(track, buffer, offset, 0);
    }
    this.renderNarrationControls();
  },

  scheduleNarrationBuffer(track, buffer, offset, skip) {
    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    this.connectNarration(source);
    track.sources.add(source);
    track.lastSource = source;
    source.onended = () => {
      track.sources.delete(source);
      source.disconnect();
      if (track.lastSource !== source) return;
      track.lastSource = null;
      if (track.complete) this.finishNarration(track);
    };
    source.start(track.startTime + offset + skip, skip);
  },

  loadNarrationAudio(track, clip) {
    track.url = URL.createObjectURL(clip);
    const audio = this.nativeNarrationPlayer || new Audio();
    audio.pause();
    audio.src = track.url;
    track.audio = audio;
    audio.onloadedmetadata = () => this.renderNarrationControls();
    audio.onended = () => this.finishNarration(track);
    audio.onerror = () => this.failNarration(track);
    if (track.mode === 'playing') this.playNarrationAt(0);
  },

  playNarrationAt(position) {
    const track = this.narrationTrack;
    this.haltNarration(track);
    track.mode = 'playing';
    track.position = position;
    if (track.audio) {
      if (track.audio.currentTime !== position) track.audio.currentTime = position;
      track.audio.play().catch(error => {
        if (track !== this.narrationTrack || track.mode !== 'playing' || error.name === 'AbortError') return;
        if (error.name === 'NotAllowedError') {
          track.mode = 'paused';
          this.setVoiceStatus('Tap Resume to hear the narrator.');
          this.renderNarrationControls();
        } else this.failNarration(track);
      });
    } else if (track.duration > position) {
      track.startTime = this.audioContext.currentTime + 0.06 - position;
      for (const { buffer, offset } of track.buffers) {
        const skip = Math.max(0, position - offset);
        if (skip < buffer.duration) this.scheduleNarrationBuffer(track, buffer, offset, skip);
      }
    } else if (track.complete) {
      this.finishNarration(track);
    }
    this.renderNarrationControls();
  },

  haltNarration(track) {
    track.startTime = null;
    track.lastSource = null;
    for (const source of track.sources) {
      source.onended = null;
      source.stop();
      source.disconnect();
    }
    track.sources.clear();
    track.audio?.pause();
  },

  finishNarration(track) {
    if (track !== this.narrationTrack || track.mode !== 'playing') return;
    track.position = track.audio?.duration ?? track.duration;
    track.startTime = null;
    track.mode = 'ready';
    this.renderNarrationControls();
  },

  failNarration(track) {
    if (track !== this.narrationTrack) return;
    this.discardNarration();
    this.setVoiceStatus('Narrator audio is unavailable. You can read the story and keep playing.');
    this.renderNarrationControls();
  },

  discardNarration() {
    const track = this.narrationTrack;
    if (!track) return;
    this.narrationTrack = null;
    this.haltNarration(track);
    if (!track.complete) track.controller.abort();
    if (track.audio) {
      track.audio.onended = track.audio.onerror = track.audio.onloadedmetadata = null;
      track.audio.removeAttribute('src');
      track.audio.load();
      URL.revokeObjectURL(track.url);
    }
  },

  stopSpeaking() {
    const track = this.narrationTrack;
    if (track?.complete) {
      this.haltNarration(track);
      track.mode = 'ready';
      track.position = 0;
      if (track.audio) track.audio.currentTime = 0;
    } else {
      this.discardNarration();
    }
    this.renderNarrationControls();
  },

  // Stream text character by character
  async streamText(element, text) {
    const chars = text.split('');
    let i = 0;
    const narrative = document.getElementById('narrative');
    return new Promise((resolve) => {
      const tick = () => {
        // Write in small batches for smoother performance
        const batch = chars.slice(i, i + 3).join('');
        element.textContent += batch;
        i += 3;
        narrative.scrollTop = narrative.scrollHeight;
        if (i < chars.length) {
          requestAnimationFrame(tick);
        } else {
          resolve();
        }
      };
      tick();
    });
  },

  // Keep the previous adventure intact until a complete narrator reply arrives.
  async playTurn(prompt, playerMove = null) {
    if (this.isSending || !this.state) return false;
    const state = this.state;
    const draft = structuredClone(state);
    this.cancelManualCapture?.();
    this.handsFree?.suspendListening();
    this.isSending = true;
    const controls = ['btn-send', 'btn-new', 'bs-new', 'btn-save', 'bs-save', 'select-player', 'select-model', 'bs-select-model'];
    for (const id of controls) document.getElementById(id).disabled = true;
    const playerEl = playerMove && this.addPlayerMessage(playerMove.name, playerMove.text);
    const msgEl = this.addNarratorMessage('');
    const status = document.getElementById('turn-status');
    status.textContent = 'The narrator is thinking…';
    let success = false;
    let saving;

    try {
      const body = await sendMessage(draft, prompt);
      const reader = body.getReader();
      const decoder = new TextDecoder();
      let pending = '';
      let fullText = '';
      let complete = false;
      while (!complete) {
        const { done, value } = await reader.read();
        pending += decoder.decode(value, { stream: !done });
        const lines = pending.split('\n');
        pending = done ? '' : lines.pop();
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const event = JSON.parse(line.slice(6));
          if (event.error) throw new Error('The narrator couldn’t finish that turn.');
          if (event.text) {
            fullText += event.text;
            msgEl.textContent = nameKeepers(cleanNarrativeText(fullText), state.players);
            msgEl.parentElement.scrollTop = msgEl.parentElement.scrollHeight;
            status.textContent = '';
          }
          if (event.done) {
            if (event.model) this.showStoryModel(event.model);
            if (event.stopReason === 'max_tokens') throw new Error('The reply was cut short.');
            complete = true;
          }
        }
        if (done) break;
      }
      const cleaned = cleanNarrativeText(fullText);
      if (!complete || !cleaned) throw new Error('The reply was interrupted.');
      if (this.state !== state) return false;

      draft.conversationHistory.push({ role: 'assistant', content: fullText });
      applyStateUpdates(draft, parseGameState(fullText));
      const discoveries = parseNewContent(fullText);
      draft.discoveries.push(...discoveries);
      if (playerMove) draft.transcript.push({ role: 'player', ...playerMove });
      draft.transcript.push({ role: 'narrator', text: cleaned });
      Object.assign(state, draft);
      success = true;
      this.renderNarratorFinal(msgEl, nameKeepers(cleaned, state.players));
      for (const discovery of discoveries) this.showDiscoveryToast(discovery.name);
      this.renderDiscoveries();
      this.renderStatusBar();
      saving = saveAdventure(state);
    } catch (error) {
      if (this.state === state && !success) {
        playerEl?.remove();
        msgEl.textContent = (error instanceof TypeError ? 'The connection dropped.' : error.message) + ' ';
        if (playerMove) {
          const input = document.getElementById('input-message');
          if (!input.value) input.value = playerMove.text;
        }
        const retry = document.createElement('button');
        retry.className = 'retry-turn';
        if (!playerMove) retry.dataset.retryOpening = 'true';
        retry.textContent = playerMove ? 'Retry this move' : 'Retry opening';
        retry.onclick = () => {
          if (this.isSending || this.state !== state) return;
          const input = document.getElementById('input-message');
          if (playerMove && input.value === playerMove.text) input.value = '';
          msgEl.remove();
          this.playTurn(prompt, playerMove);
        };
        msgEl.appendChild(retry);
      } else {
        console.error('Could not display the completed turn:', error);
      }
    } finally {
      this.isSending = false;
      for (const id of controls) document.getElementById(id).disabled = false;
      status.textContent = '';
      const session = this.handsFree?.session;
      if (session?.tick) this.handsFree.update(session);
    }
    if (saving && !await saving && this.state === state && state.turnCount === draft.turnCount) {
      this.addSystemMessage('Choose Save to keep this turn before leaving.');
    }
    return success;
  },

  async send(speaker) {
    if (this.isSending || !this.state || document.querySelector('[data-retry-opening]')) return false;
    const input = document.getElementById('input-message');
    const text = input.value.trim();
    if (!text) return false;
    const name = speaker || document.getElementById('select-player').value || this.state.players[0].name;
    input.value = '';
    this.stopSpeaking();
    // A retry belongs only to the last unresolved move.
    for (const old of document.querySelectorAll('.retry-turn')) old.parentElement.remove();
    return this.playTurn(`[${name}]: ${text}`, { name, text });
  },

  // Discovery toast
  showDiscoveryToast(name) {
    const toast = document.createElement('div');
    toast.className = 'discovery-toast';
    toast.textContent = 'New Discovery: ' + name;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  },

  // Discoveries panel
  renderDiscoveries() {
    const panel = document.getElementById('discoveries-panel');
    if (!this.state || this.state.discoveries.length === 0) {
      panel.classList.add('hidden');
      panel.classList.remove('drawer-open');
      return;
    }
    panel.classList.remove('hidden');
    const list = document.getElementById('discoveries-list');
    list.innerHTML = this.state.discoveries.map(d =>
      `<div class="discovery-item"><strong>${escapeHtml(d.name)}</strong> (${escapeHtml(d.type)}): ${escapeHtml(d.description)}</div>`
    ).join('');
  },

  // Load screen
  async renderLoadScreen() {
    const list = document.getElementById('save-list');
    list.innerHTML = '<div class="no-saves">Loading...</div>';

    // Check for localStorage data that needs migration
    const localIndex = JSON.parse(localStorage.getItem('draco_adventures') || '[]');
    const migrateBtnContainer = document.getElementById('migrate-section');
    if (localIndex.length > 0 && migrateBtnContainer) {
      migrateBtnContainer.classList.remove('hidden');
    } else if (migrateBtnContainer) {
      migrateBtnContainer.classList.add('hidden');
    }

    const saves = await getSavedAdventures();
    if (saves.length === 0) {
      list.innerHTML = '<div class="no-saves">No saved adventures</div>';
    } else {
      list.innerHTML = saves.map(s => {
        const date = new Date(s.lastPlayedAt).toLocaleDateString();
        return `<div class="save-entry" data-id="${s.id}">
          <div>
            <div class="save-name">${escapeHtml(s.playerNames.join(' & '))}</div>
            <div class="save-meta">${s.badges} badges · ${date}</div>
          </div>
          <button class="save-archive" data-id="${s.id}" title="Archive">archive</button>
        </div>`;
      }).join('');
    }

    // Archived adventures
    const archived = await getArchivedAdventures();
    const archivedSection = document.getElementById('archived-section');
    const archivedList = document.getElementById('archived-list');
    if (archived.length === 0) {
      archivedSection.classList.add('hidden');
    } else {
      archivedSection.classList.remove('hidden');
      archivedList.innerHTML = archived.map(s => {
        const date = new Date(s.lastPlayedAt).toLocaleDateString();
        return `<div class="save-entry archived-entry" data-id="${s.id}">
          <div>
            <div class="save-name">${escapeHtml(s.playerNames.join(' & '))}</div>
            <div class="save-meta">${s.badges} badges · ${date}</div>
          </div>
          <button class="save-unarchive" data-id="${s.id}" title="Restore">restore</button>
        </div>`;
      }).join('');
    }
  },

  // Populate player selector dropdown
  populatePlayerSelector() {
    const sel = document.getElementById('select-player');
    sel.innerHTML = '';
    if (!this.state || this.state.players.length <= 1) {
      sel.classList.add('hidden');
      return;
    }
    sel.classList.remove('hidden');
    for (const p of this.state.players) {
      const opt = document.createElement('option');
      opt.value = p.name;
      opt.textContent = p.name;
      sel.appendChild(opt);
    }
  },

  // Start adventure from state
  startAdventure(state) {
    // Defensive init for saves created before these fields existed
    state.discoveries = state.discoveries || [];
    state.flags = state.flags || {};
    state.narrativeSummary = state.narrativeSummary || '';
    state.turnCount = state.turnCount || 0;
    state.transcript = state.transcript || [];

    // Migrate old model IDs to current versions
    if (!state.model || state.model === 'claude-sonnet-4-6' || state.model === 'claude-sonnet-4-5-20250929') {
      state.model = 'claude-sonnet-5-5';
    }
    if (state.model === 'claude-opus-4-6-20250514' || state.model === 'claude-opus-4-6') state.model = 'claude-opus-4-8';

    const openingInstruction = /^The (?:adventure begins\.|Keepers have just hand-fed)/;
    state.transcript = state.transcript.filter(entry =>
      !(entry.role === 'player' && entry.name === 'System' && openingInstruction.test(entry.text)));
    const isOpening = text => text.startsWith('[System]: ') && openingInstruction.test(text.slice(10));

    // Seed transcript from existing conversation history for old saves
    if (state.transcript.length === 0 && state.conversationHistory.length > 0) {
      for (const msg of state.conversationHistory) {
        const text = typeof msg.content === 'string' ? msg.content : msg.content.map(c => c.text || '').join('');
        if (isOpening(text)) continue;
        if (msg.role === 'assistant') {
          state.transcript.push({ role: 'narrator', text: cleanNarrativeText(text) });
        } else {
          const playerMatch = text.match(/^\[([^\]]+)\]:\s*([\s\S]*)/);
          if (playerMatch) {
            state.transcript.push({ role: 'player', name: playerMatch[1], text: playerMatch[2] });
          }
        }
      }
    }

    document.getElementById('input-message').value = '';
    document.getElementById('turn-status').textContent = '';
    this.setVoiceStatus('');
    this.selectNarration('');
    this.showStoryModel('');
    this.state = state;
    // Push adventure ID into URL
    history.replaceState(null, '', '/game/' + state.id);
    document.getElementById('select-model').value = state.model;
    this.renderStatusBar();
    this.renderDiscoveries();
    this.populatePlayerSelector();
    this.showScreen('screen-adventure');

    // Clear narrative
    document.getElementById('narrative').innerHTML = '';

    // Replay recent messages from history (last 10)
    const recent = state.conversationHistory.slice(-10);
    for (const msg of recent) {
      const text = typeof msg.content === 'string' ? msg.content : msg.content.map(c => c.text || '').join('');
      if (isOpening(text)) continue;
      if (msg.role === 'assistant') {
        const el = this.addNarratorMessage('');
        const cleaned = nameKeepers(cleanNarrativeText(text), state.players);
        el.textContent = cleaned;
        this.addReplayButton(el, cleaned);
        this.selectNarration(cleaned);
      } else {
        // Parse player name from "[Name]: message" format
        const playerMatch = text.match(/^\[([^\]]+)\]:\s*(.*)/s);
        if (playerMatch) {
          this.addPlayerMessage(playerMatch[1], playerMatch[2]);
        } else {
          this.addSystemMessage(text);
        }
      }
    }

    if (state.conversationHistory.length === 0) {
      const lastKeeper = state.players[state.players.length - 1];
      const firstDragon = lastKeeper?.dragons[0];
      const feeding = FIRST_FEEDINGS[firstDragon?.firstFeeding];
      if (feeding) this.addSystemMessage(`${lastKeeper.name}: ${feeding.response}`);
      this.sendInitialPrompt();
    }
  },

  async sendInitialPrompt() {
    if (!this.state) return;


    const playerDescs = this.state.players.map(p => {
      const d = p.dragons[0];
      const feeding = FIRST_FEEDINGS[d.firstFeeding];
      const memory = feeding ? ` First feeding choice: "${feeding.label}". Reaction: ${feeding.response}` : '';
      return `${p.name} chose the ${d.element} egg and named their dragonette "${d.name}".${memory}`;
    }).join(' ');

    const opening = STABLE_OPENINGS[this.state.openingId];
    const firstBeat = opening
      ? `The players saw this on arrival: ${opening.arrival} Continue from here: ${opening.next} Keep the underlying surprise for them to discover.`
      : 'Introduce one curious sight or sound at the stable.';
    const initMsg = `[System]: The Keepers have just hand-fed their newly hatched, full-sized dragonettes at the First Choice Stable. Their bonds are formed. ${playerDescs} ${firstBeat} Begin in the action after the feeding. Show how a named hatchling reacts, then give the next decision to the Keepers.`;

    return this.playTurn(initMsg);
  },

  // Full Story transcript view
  showTranscript() {
    const content = document.getElementById('transcript-content');
    if (!this.state || this.state.transcript.length === 0) {
      content.innerHTML = '<div class="transcript-empty">No story yet — start playing!</div>';
      this.showScreen('screen-transcript');
      return;
    }
    content.innerHTML = this.state.transcript.map(entry => {
      if (entry.role === 'player') {
        const player = this.state.players.find(p => p.name === entry.name);
        let color = '#888';
        if (player) {
          const d = player.dragons[player.activeDragonIndex || 0] || player.dragons[0];
          if (d) color = ELEMENT_COLORS[d.element] || '#888';
        }
        return `<div class="transcript-entry player"><span class="transcript-player-name" style="color:${color}">${escapeHtml(entry.name)}</span><p>${escapeHtml(entry.text)}</p></div>`;
      }
      return `<div class="transcript-entry narrator"><p>${escapeHtml(nameKeepers(entry.text, this.state.players))}</p></div>`;
    }).join('');
    this.showScreen('screen-transcript');
    content.scrollTop = 0;
  },

  async init() {
    this.handsFree = new HandsFreePlay(this);
    // Welcome screen
    document.getElementById('btn-new-adventure').addEventListener('click', () => {
      const openingId = chooseStableOpening();
      this.onboardingState = { playerCount: 0, players: [], currentPlayerIndex: 0, openingId };
      document.getElementById('stable-arrival').textContent = STABLE_OPENINGS[openingId].arrival;
      this.showScreen('screen-players');
    });

    document.getElementById('btn-load-adventure').addEventListener('click', async () => {
      this.showScreen('screen-load');
      await this.renderLoadScreen();
    });

    // Player count
    document.querySelectorAll('.btn-count').forEach(btn => {
      btn.addEventListener('click', () => {
        this.onboardingState.playerCount = parseInt(btn.dataset.count);
        // Build name inputs
        const container = document.getElementById('name-inputs');
        container.innerHTML = '';
        const group = this.onboardingState.playerCount > 1;
        document.getElementById('keeper-number-help').hidden = !group;
        for (let i = 0; i < this.onboardingState.playerCount; i++) {
          const label = document.createElement('label');
          label.textContent = group ? `Keeper ${i + 1} name` : 'Keeper name';
          const input = document.createElement('input');
          input.type = 'text';
          input.className = 'text-input';
          input.maxLength = 20;
          input.autocomplete = 'off';
          if (group && i === 0) input.setAttribute('aria-describedby', 'keeper-number-help');
          input.addEventListener('input', () => input.setCustomValidity(''));
          label.appendChild(input);
          container.appendChild(label);
        }
        this.showScreen('screen-names');
        container.querySelector('input').focus();
      });
    });

    // Names done
    document.getElementById('btn-names-done').addEventListener('click', () => {
      const inputs = document.querySelectorAll('#name-inputs input');
      const names = [];
      for (const input of inputs) {
        const name = input.value.trim();
        const duplicate = names.some(other => other.toLowerCase() === name.toLowerCase());
        const message = !name ? 'Choose a name for this Keeper.' :
          duplicate ? 'Choose a different name or nickname so each Keeper gets their own moves.' : '';
        input.setCustomValidity(message);
        if (!input.reportValidity()) return;
        names.push(name);
      }
      this.onboardingState.players = names.map(name => ({
        name,
        dragons: [],
        badges: 0,
        items: [],
        customElement: null,
        activeDragonIndex: 0,
      }));
      this.onboardingState.currentPlayerIndex = 0;
      this.showEggPicker();
    });

    // Egg selection
    document.getElementById('hear-player-cue').addEventListener('click', () => {
      this.unlockAudio();
      this.speak(document.getElementById('egg-player-cue').textContent);
    });
    document.querySelectorAll('.egg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.egg-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        const element = btn.dataset.element;
        const idx = this.onboardingState.currentPlayerIndex;
        this.onboardingState.players[idx].selectedElement = element;

        const elementName = element.charAt(0).toUpperCase() + element.slice(1);
        document.getElementById('dragon-element-label').textContent = elementName;
        document.getElementById('hatching-keeper').textContent = this.onboardingState.players[idx].name;
        const nameInput = document.getElementById('input-dragon-name');
        nameInput.value = '';
        nameInput.setCustomValidity('');
        this.showScreen('screen-dragon-name');
        nameInput.focus();
      });
    });

    const feedingChoices = document.getElementById('feeding-choices');
    for (const [id, feeding] of Object.entries(FIRST_FEEDINGS)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = id === 'palm' ? 'btn-primary' : 'btn-secondary';
      if (id === 'palm') button.id = 'btn-dragon-named';
      button.textContent = feeding.label;
      button.addEventListener('click', () => this.finishDragonNaming(id));
      feedingChoices.appendChild(button);
    }
    const nameInput = document.getElementById('input-dragon-name');
    nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));
    nameInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        feedingChoices.querySelector('button').focus();
      }
    });

    // Load screen
    document.getElementById('save-list').addEventListener('click', async (e) => {
      const archiveBtn = e.target.closest('.save-archive');
      if (archiveBtn) {
        e.stopPropagation();
        await archiveAdventure(archiveBtn.dataset.id);
        await this.renderLoadScreen();
        return;
      }
      const entry = e.target.closest('.save-entry');
      if (entry) {
        const state = await loadAdventure(entry.dataset.id);
        if (state) this.startAdventure(state);
      }
    });

    // Archived list — restore
    document.getElementById('archived-list').addEventListener('click', async (e) => {
      const unarchiveBtn = e.target.closest('.save-unarchive');
      if (unarchiveBtn) {
        e.stopPropagation();
        await unarchiveAdventure(unarchiveBtn.dataset.id);
        await this.renderLoadScreen();
        return;
      }
      // Allow clicking archived entries to load them too
      const entry = e.target.closest('.save-entry');
      if (entry) {
        const state = await loadAdventure(entry.dataset.id);
        if (state) this.startAdventure(state);
      }
    });

    document.getElementById('btn-back-welcome').addEventListener('click', () => {
      this.showScreen('screen-welcome');
    });

    // Migrate localStorage to cloud
    document.getElementById('btn-migrate').addEventListener('click', async () => {
      const btn = document.getElementById('btn-migrate');
      btn.textContent = 'Moving adventures…';
      btn.disabled = true;
      const count = await migrateToCloud();
      btn.textContent = count > 0 ? `Moved ${count} adventure${count > 1 ? 's' : ''}` : 'Try moving adventures again';
      btn.disabled = false;
      await this.renderLoadScreen();
    });

    // Dragon pill clicks (event delegation on status bar)
    document.getElementById('status-bar').addEventListener('click', (e) => {
      const pill = e.target.closest('.dragon-pill');
      if (!pill) return;
      const playerIdx = parseInt(pill.dataset.player);
      const dragonIdx = parseInt(pill.dataset.dragon);
      this.setActiveDragon(playerIdx, dragonIdx);
    });

    // Collapsed status bar toggle (event delegation)
    const statusCollapsed = document.getElementById('status-collapsed');
    if (statusCollapsed) {
      statusCollapsed.addEventListener('click', (e) => {
        if (e.target.closest('.btn-status-toggle')) {
          this.toggleStatusBar();
        }
      });
    }

    // Adventure screen controls
    document.getElementById('btn-send').addEventListener('click', () => { this.unlockAudio(); this.send(); });
    document.getElementById('input-message').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); this.unlockAudio(); this.send(); }
    });

    // Model selector
    document.getElementById('select-model').addEventListener('change', async (e) => {
      if (this.state) {
        this.state.model = e.target.value;
        await saveAdventure(this.state);
      }
    });

    // Save button
    document.getElementById('btn-save').addEventListener('click', async () => {
      if (this.state) {
        const ok = await saveAdventure(this.state);
        this.addSystemMessage(ok ? 'Adventure saved.' : 'Save failed — try again');
      }
    });

    const leaveAdventure = async () => {
      if (this.state && !await saveAdventure(this.state)) {
        this.addSystemMessage('The save failed. Your adventure is still open. Choose Save to try again.');
        return;
      }
      this.state = null;
      history.replaceState(null, '', '/game.html');
      this.showScreen('screen-welcome');
    };
    document.getElementById('btn-new').addEventListener('click', leaveAdventure);

    // Mic button
    const micBtn = document.getElementById('btn-mic');
    const flashPlaceholder = (msg) => {
      const input = document.getElementById('input-message');
      document.getElementById('turn-status').textContent = msg;
      input.placeholder = msg;
      setTimeout(() => { input.placeholder = 'What do you do?'; }, 2500);
    };

    const inputRow = document.querySelector('.input-row');
    let capture = null;
    let transcribing = false;
    this.manualMicBusy = () => Boolean(capture || transcribing);
    const showMicButton = active => {
      const label = active ? 'Stop recording' : 'Start recording';
      micBtn.querySelector('span').textContent = label;
      micBtn.setAttribute('aria-pressed', String(active));
      micBtn.title = active ? 'Stop and write down your move' : 'Start recording, or hold Space in the move box';
    };
    const cancelCapture = () => {
      if (!capture) return;
      capture.cancelled = true;
      finishCapture();
    };
    this.cancelManualCapture = () => {
      cancelSpacePress();
      cancelCapture();
    };
    const finishCapture = async () => {
      const take = capture;
      if (!take) return;
      take.released = true;
      showMicButton(false);
      if (!isRecording) {
        document.getElementById('turn-status').textContent = '';
        return; // Permission may still be pending.
      }
      isRecording = false;
      capture = null;
      transcribing = true;
      micBtn.classList.remove('recording');
      inputRow.classList.remove('recording-active');
      const duration = Date.now() - recordingStartTime;
      const input = document.getElementById('input-message');
      const original = input.value;
      const current = () => this.state === take.adventure && this.state.turnCount === take.turnCount &&
        !this.isSending && !document.hidden &&
        document.getElementById('screen-adventure').classList.contains('active');
      try {
        const blob = await stopRecording();
        if (take.cancelled || !current()) return;
        if (!blob?.size || duration < 160) {
          flashPlaceholder('Start recording and say your move.');
          return;
        }
        flashPlaceholder('Writing down your move…');
        const text = (await transcribeAudio(blob)).trim();
        if (!current()) return;
        if (isWhisperHallucination(text)) {
          flashPlaceholder('Try saying your move again.');
          return;
        }
        // Leave any text the player wrote while the recording was processing.
        if (input.value === original) input.value = [original, text].filter(Boolean).join(' ');
        else this.addSystemMessage('Heard: ' + text);
        flashPlaceholder('Check your words, then send.');
      } catch {
        if (current()) flashPlaceholder('Try Hands-free for on-device speech, or type your move.');
      } finally {
        transcribing = false;
      }
    };
    const beginCapture = async (source) => {
      if (capture || transcribing || this.isSending || micBtn.disabled) return;
      const take = { source, adventure: this.state, turnCount: this.state.turnCount, released: false, cancelled: false };
      capture = take;
      showMicButton(true);
      this.unlockAudio();
      this.stopSpeaking();
      flashPlaceholder('Opening the microphone…');
      const started = await startRecording();
      if (!started) {
        capture = null;
        showMicButton(false);
        if (!take.released) flashPlaceholder('Allow microphone access, or type your move.');
        return;
      }
      if (take.released || take.cancelled || document.hidden || this.state !== take.adventure) {
        take.cancelled = true;
        await finishCapture();
        return;
      }
      micBtn.classList.add('recording');
      inputRow.classList.add('recording-active');
      flashPlaceholder(take.source === 'space-shortcut' ?
        'Listening. Release Space when you finish.' : 'Listening. Press Stop recording when you finish.');
    };
    micBtn.addEventListener('click', () => {
      if (capture) finishCapture();
      else beginCapture('button');
    });
    micBtn.addEventListener('keydown', event => {
      if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
    });
    const adventureScreen = document.getElementById('screen-adventure');
    const interactive = 'input, textarea, select, button, a[href], summary, label, audio[controls], video[controls], [contenteditable], [tabindex], [role]';
    const moveBox = document.getElementById('input-message');
    let spacePress = null;
    const clearSpacePress = () => {
      clearTimeout(spacePress?.timer);
      spacePress = null;
    };
    const cancelSpacePress = () => {
      spacePress?.restore();
      clearSpacePress();
    };
    const shortcutAvailable = () => this.state && !document.hidden && adventureScreen.classList.contains('active') &&
      !this.manualMicBusy() && !this.isSending && !micBtn.disabled && !this.handsFree?.session &&
      !document.querySelector('#bottom-sheet.open, #discoveries-overlay.open, dialog[open], [aria-modal="true"]:not([hidden])');

    document.addEventListener('keydown', event => {
      if (event.key !== ' ') {
        clearSpacePress();
        return;
      }
      if (event.repeat && (spacePress || capture?.source === 'space-shortcut')) {
        event.preventDefault();
        return;
      }
      if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey ||
          event.metaKey || event.shiftKey || event.repeat || !shortcutAvailable()) return;
      if (event.target === moveBox) {
        // Let the browser type a normal space, including its native selection and undo behavior.
        // A deliberate hold restores the draft before starting the microphone.
        const original = moveBox.value;
        const start = moveBox.selectionStart;
        const end = moveBox.selectionEnd;
        const direction = moveBox.selectionDirection;
        const typed = original.slice(0, start) + ' ' + original.slice(end);
        clearSpacePress();
        const restore = () => {
          if (moveBox.value !== typed || moveBox.selectionStart !== start + 1 ||
              moveBox.selectionEnd !== start + 1) return false;
          moveBox.setRangeText(original.slice(start, end), start, start + 1);
          moveBox.setSelectionRange(start, end, direction);
          return true;
        };
        const timer = setTimeout(() => {
          if (shortcutAvailable() && document.activeElement === moveBox && restore()) {
            beginCapture('space-shortcut');
          }
        }, 300);
        spacePress = { timer, restore };
        return;
      }
      if (event.composedPath().some(node => node instanceof Element && node.matches(interactive))) return;
      event.preventDefault();
      beginCapture('space-shortcut');
    });
    window.addEventListener('keyup', event => {
      if (event.key !== ' ') return;
      clearSpacePress();
      if (capture?.source === 'space-shortcut') {
        event.preventDefault();
        finishCapture();
      }
    }, true);
    moveBox.addEventListener('blur', () => {
      cancelSpacePress();
      if (capture?.source === 'space-shortcut') cancelCapture();
    });
    window.addEventListener('blur', this.cancelManualCapture);
    window.addEventListener('pagehide', this.cancelManualCapture);
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.cancelManualCapture(); });

    document.getElementById('btn-narration-play').addEventListener('click', () => this.toggleNarrationPlayback());
    document.getElementById('btn-narration-back').addEventListener('click', () => this.rewindNarration());
    document.getElementById('btn-narration-replay').addEventListener('click', () => {
      this.unlockAudio();
      this.speak(this.narrationText);
      refreshPlaybackRoute();
    });
    document.getElementById('btn-narration-stop').addEventListener('click', () => this.stopSpeaking());

    // TTS toggle — restore persisted state
    const voiceIcon = document.getElementById('btn-voice-icon');
    this.setNarratorEnabled = (enabled, remember = false) => {
      this.ttsEnabled = enabled;
      if (remember) localStorage.setItem('draco_tts_enabled', String(enabled));
      if (!enabled) {
        this.stopSpeaking();
        this.setVoiceStatus('');
      }
      document.getElementById('btn-tts').textContent = this.ttsEnabled ? 'Narrator on' : 'Narrator off';
      if (voiceIcon) {
        voiceIcon.classList.toggle('voice-on', this.ttsEnabled);
        voiceIcon.setAttribute('aria-pressed', String(this.ttsEnabled));
        voiceIcon.querySelector('span').textContent = this.ttsEnabled ? 'Narrator on' : 'Narrator off';
      }
    };
    this.setNarratorEnabled(this.ttsEnabled);
    const toggleNarrator = () => {
      this.unlockAudio();
      this.setNarratorEnabled(!this.ttsEnabled, true);
    };
    document.getElementById('btn-tts').addEventListener('click', toggleNarrator);
    voiceIcon.addEventListener('click', toggleNarrator);

    // Test Voice button
    document.getElementById('btn-test-voice').addEventListener('click', () => {
      this.unlockAudio();
      this.speak('The adventure begins. A full-sized dragonette emerges from the egg, scales shimmering in the light.');
    });

    // ── Bottom sheet (mobile toolbar) ──
    const bsOverlay = document.getElementById('bottom-sheet-overlay');
    const bs = document.getElementById('bottom-sheet');

    const openBottomSheet = () => {
      if (!bs || !bsOverlay) return;
      bs.classList.add('open');
      bsOverlay.classList.add('open');
      // Sync model selector with main one
      const bsModel = document.getElementById('bs-select-model');
      if (bsModel) bsModel.value = document.getElementById('select-model').value;
    };
    const closeBottomSheet = () => {
      if (bs) bs.classList.remove('open');
      if (bsOverlay) bsOverlay.classList.remove('open');
    };

    const btnMore = document.getElementById('btn-more');
    if (btnMore) btnMore.addEventListener('click', openBottomSheet);
    if (bsOverlay) bsOverlay.addEventListener('click', closeBottomSheet);

    // Bottom sheet actions
    if (bs) {
      const bsSave = document.getElementById('bs-save');
      if (bsSave) bsSave.addEventListener('click', async () => {
        closeBottomSheet();
        if (this.state) {
          const ok = await saveAdventure(this.state);
          this.addSystemMessage(ok ? 'Adventure saved.' : 'Save failed — try again');
        }
      });
      const bsNew = document.getElementById('bs-new');
      if (bsNew) bsNew.addEventListener('click', async () => {
        closeBottomSheet();
        await leaveAdventure();
      });
      const bsTestVoice = document.getElementById('bs-test-voice');
      if (bsTestVoice) bsTestVoice.addEventListener('click', () => {
        closeBottomSheet();
        this.unlockAudio();
        this.speak('The adventure begins. A full-sized dragonette emerges from the egg, scales shimmering in the light.');
      });
      const bsSelectModel = document.getElementById('bs-select-model');
      if (bsSelectModel) bsSelectModel.addEventListener('change', async (e) => {
        // Sync both selectors
        document.getElementById('select-model').value = e.target.value;
        if (this.state) {
          this.state.model = e.target.value;
          await saveAdventure(this.state);
        }
      });
    }

    // ── Full Story (transcript) ──
    const btnTranscript = document.getElementById('btn-transcript');
    if (btnTranscript) btnTranscript.addEventListener('click', () => this.showTranscript());
    const bsTranscript = document.getElementById('bs-transcript');
    if (bsTranscript) bsTranscript.addEventListener('click', () => { closeBottomSheet(); this.showTranscript(); });
    const btnTranscriptBack = document.getElementById('btn-transcript-back');
    if (btnTranscriptBack) btnTranscriptBack.addEventListener('click', () => this.showScreen('screen-adventure'));

    // ── Discoveries panel — drawer on mobile, dropdown on desktop ──
    const discPanel = document.getElementById('discoveries-panel');
    const discOverlay = document.getElementById('discoveries-overlay');

    const isMobile = () => window.innerWidth <= 600;

    document.getElementById('btn-toggle-discoveries').addEventListener('click', () => {
      if (isMobile()) {
        // Toggle drawer
        if (discPanel && discOverlay) {
          const isOpen = discPanel.classList.contains('drawer-open');
          discPanel.classList.toggle('drawer-open', !isOpen);
          discOverlay.classList.toggle('open', !isOpen);
        }
      } else {
        // Desktop: toggle list visibility
        const list = document.getElementById('discoveries-list');
        const btn = document.getElementById('btn-toggle-discoveries');
        list.classList.toggle('hidden');
        btn.textContent = list.classList.contains('hidden') ? 'Discoveries' : 'Discoveries \u2715';
      }
    });

    if (discOverlay) {
      discOverlay.addEventListener('click', () => {
        if (discPanel) discPanel.classList.remove('drawer-open');
        discOverlay.classList.remove('open');
      });
    }

    // ── Auto-hide status bar on scroll (mobile only) ──
    let lastScrollTop = 0;
    let scrollThrottleTimer = null;
    const narrativeEl = document.getElementById('narrative');

    narrativeEl.addEventListener('scroll', () => {
      if (!isMobile()) return;
      if (scrollThrottleTimer) return;
      scrollThrottleTimer = setTimeout(() => {
        scrollThrottleTimer = null;
        const wrapper = document.getElementById('status-wrapper');
        if (!wrapper) return;
        const st = narrativeEl.scrollTop;
        if (st > lastScrollTop && st > 50) {
          // Scrolling down — hide
          wrapper.classList.add('status-hidden');
        } else {
          // Scrolling up — show
          wrapper.classList.remove('status-hidden');
        }
        lastScrollTop = st;
      }, 100);
    });

    // Enter key on name inputs
    document.getElementById('name-inputs').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btn-names-done').click();
      }
    });

    // iOS keyboard: resize adventure screen so input stays visible
    if (window.visualViewport) {
      const onViewportResize = () => {
        const adventureScreen = document.getElementById('screen-adventure');
        if (!adventureScreen.classList.contains('active')) return;
        adventureScreen.style.height = window.visualViewport.height + 'px';
        adventureScreen.style.top = window.visualViewport.offsetTop + 'px';
        // Scroll narrative to bottom when keyboard opens
        const narrative = document.getElementById('narrative');
        narrative.scrollTop = narrative.scrollHeight;
      };
      window.visualViewport.addEventListener('resize', onViewportResize);
      window.visualViewport.addEventListener('scroll', onViewportResize);
    }

    document.getElementById('btn-new-adventure').disabled = false;
    document.getElementById('btn-load-adventure').disabled = false;

    // Auth check: verify session before loading anything
    try {
      const authCheck = await fetch('/api/adventures', { method: 'HEAD' });
      if (authCheck.status === 401) {
        window.location.href = '/login.html?next=' + encodeURIComponent(window.location.pathname);
        return;
      }
    } catch (e) {
      // Network error, proceed and let individual calls handle it
    }

    // Check URL for adventure ID (e.g. /game/abc12345)
    const pathMatch = window.location.pathname.match(/\/game\/([a-z0-9]+)/);
    if (pathMatch) {
      // Try to load this adventure from cloud
      const state = await loadAdventure(pathMatch[1]);
      if (state && document.getElementById('screen-welcome').classList.contains('active')) {
        this.startAdventure(state);
      }
    }
  },

  showEggPicker(feedingFeedback) {
    const idx = this.onboardingState.currentPlayerIndex;
    const player = this.onboardingState.players[idx];
    document.getElementById('egg-picker-name').textContent = player.name;
    const number = ['one', 'two', 'three', 'four'][idx];
    const cue = this.onboardingState.playerCount > 1
      ? `${player.name}, you can answer out loud after I finish. To tell me it’s you, say “Dragon ${number}, I open the gate.”`
      : 'With Hands-free on, answer out loud after I finish. Try saying “I open the gate.”';
    document.getElementById('egg-player-cue').textContent = cue;
    document.getElementById('egg-voice-status').textContent = '';
    document.getElementById('egg-picker-hint').textContent = feedingFeedback || 'A berry balances on top of each egg.';
    document.querySelectorAll('.egg-btn').forEach(b => b.classList.remove('selected'));
    this.showScreen('screen-eggs');
    document.getElementById('egg-picker-title').focus();
    if (this.ttsEnabled) this.speak(cue);
  },

  async finishDragonNaming(feedingId) {
    if (this.isSending) return;
    const nameInput = document.getElementById('input-dragon-name');
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.setCustomValidity('Give your dragon a name.');
      nameInput.reportValidity();
      nameInput.focus();
      return;
    }
    this.isSending = true;

    const idx = this.onboardingState.currentPlayerIndex;
    const player = this.onboardingState.players[idx];
    player.dragons.push({
      name: name,
      element: player.selectedElement,
      firstFeeding: feedingId,
      customElement: null,
      items: [],
    });
    delete player.selectedElement;
    // Next player or start game
    this.onboardingState.currentPlayerIndex++;
    if (this.onboardingState.currentPlayerIndex < this.onboardingState.playerCount) {
      this.isSending = false;
      this.showEggPicker(`${player.name}: ${FIRST_FEEDINGS[feedingId].response}`);
    } else {
      // All players ready — create adventure
      const model = 'claude-sonnet-5-5';
      const state = createAdventure(this.onboardingState.players, model, this.onboardingState.openingId);
      // The opening turn saves behind this snapshot in the per-adventure queue.
      void saveAdventure(state);
      this.isSending = false;
      this.startAdventure(state);
    }
  },
};

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ── Boot ──
document.addEventListener('DOMContentLoaded', () => app.init());
