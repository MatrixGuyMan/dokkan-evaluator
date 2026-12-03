/* =====================================================================
   Dokkan Account/Skill Evaluator — ADVICE & RESULT TEXT
   ---------------------------------------------------------------------
   Every sentence players see on the result page lives here.
   Edit freely. Keep the keys (the words before the colons) the same.
   ===================================================================== */

window.ADVICE = {

  /* The 9 levels. "account" and "skill" explain what the level means. */
  levels: [
    { name: "Fresh Start",
      account: "You're just getting going: a mixed-type team, no LRs yet, still collecting your first good units.",
      skill: "You're still learning the basics: what the colors mean, how orbs give Ki, what Links do." },
    { name: "Early Game",
      account: "You have a usable team for one or two types, a few Dokkan Awakened units and your first Hidden Potential. Extreme Z-Battles and hard events still stop you.",
      skill: "You know most of the basics — types, orbs, Links — but core team building is still new." },
    { name: "Mid-Game",
      account: "You have solid teams for several types and a couple of LRs, mostly not fully built. You clear most events with the right friend leader.",
      skill: "You have the basics down and are partway into the core: leaders, Ki thresholds, Hidden Potential." },
    { name: "Established",
      account: "You have several well-built LRs and decent teams for most types. Extreme Z-Battles and most event top stages clear with some effort.",
      skill: "You know every core mechanic. Situational decisions are the next step." },
    { name: "Advanced",
      account: "You have a strong LR roster, a well-built team in every type, and several LRs rainbowed. You clear most Red Zone and Supreme Magnificent Battle stages.",
      skill: "You handle some advanced situations: turn order, supports, status effects, Active timing." },
    { name: "Veteran",
      account: "A deep, well-built box: two or more strong teams for most types and Categories, lots of rainbowed LRs, and only the toughest boss stages give you trouble.",
      skill: "You handle nearly every advanced situation and make the right call on most turns." },
    { name: "Elite",
      account: "You own most LRs, many duped, with multiple optimized teams per type. Nearly every Red Zone and Supreme Magnificent Battle stage is reliable.",
      skill: "Advanced play is second nature and you know some expert mechanics: dodge, guard, damage reduction, crits." },
    { name: "Master",
      account: "You're close to owning everything: well over 100 LRs, most of them rainbowed, and teams for almost any Category. Only the newest units are missing.",
      skill: "You know nearly every expert mechanic and when each one matters." },
    { name: "Complete",
      subtitle: "Datruth level",
      account: "You own nearly everything relevant, fully built, with many interchangeable teams. Unit choice is preference, not necessity.",
      skill: "Every question right, basics to expert. You understand the game like a top content creator." }
  ],

  /* Where to go next, by level (1–9). Not shown on the page right now
     (removed in v0.2), kept here in case it's wanted back. */
  accountNext: [
    "Play the story maps and beginner events first — they give Dragon Stones and free units. Pick one type or Category you like and build toward it.",
    "Dokkan Awaken the free event units that fit your main team. Farm the daily Hidden Potential orb events. Save stones for big celebration banners.",
    "Pick your two best LRs and finish them before starting new projects. Start clearing Extreme Z-Battles for units you already own.",
    "Level Links on your core units and start working into Ultimate Red Zone and Supreme Magnificent Battle stages.",
    "Build a second team per type and fill Skill Orb slots on your best units. Push the harder boss-rush stages.",
    "Fill the Category gaps that still stop you, and rainbow the units your best teams rely on.",
    "Spend dupes where they change a team, not just to collect rainbows. Collect Support Memories that match your main Categories.",
    "Pick up the new units that open new teams, and finish the last stages that still give you trouble.",
    "There's little left that you need. Try self-made challenges, help newer players, and summon for fun rather than power."
  ],

  skillNext: [
    "Learn the type wheel (AGL → STR → PHY → INT → TEQ → AGL) and always collect your own color's orbs.",
    "Learn Links: put units that share Links next to each other. Build one full Category team that fits a leader you own.",
    "Learn turn order: each turn, place Link partners side by side and pick who floats. Save Active Skills and items for the final phase.",
    "Plan Hidden Potential routes and dupe use. Match your tank's type against the boss.",
    "Read each stage's enemy details before you enter, and build counters with type coverage, Support Items and Support Memories.",
    "Learn boss mechanics in depth and plan item use around them.",
    "Focus on stage-specific tricks and efficient resource planning.",
    "Help others build teams and test unusual team ideas.",
    "Your limits now are your box and your time, not your knowledge."
  ],

  /* Weak-area names (used in "Copy my result"). */
  accountAreas: {
    experience:  { name: "Experience", text: "Time played and Player Rank grow on their own." },
    roster:      { name: "Roster", text: "Your box is the bottleneck. Save stones for the biggest celebration banners and grab every free LR." },
    potential:   { name: "Hidden Potential", text: "Finish routes on your most-used units first. A fully built core beats many half-built units." },
    depth:       { name: "Team depth", text: "Pick one missing type or Category and build it fully before starting another." },
    links:       { name: "Link levels", text: "Level Links on your main team with high-stamina stages or Link Skill Orbs." },
    resources:   { name: "Support Memories", text: "Complete Support Memories for the Categories you use most." },
    events:      { name: "Event clears", text: "Retry hard stages with a friend leader that exactly matches your team's Category, and bring Support Items." },
    endgame:     { name: "Boss-rush content", text: "Work through Ultimate Red Zone and Supreme Magnificent Battle stage by stage." }
  },

  skillAreas: {
    types:     { name: "Types & orbs", text: "Remember the wheel, and that your own-color orbs give the most Ki." },
    teams:     { name: "Team building & Links", text: "Start from the Leader Skill, keep everyone inside its Category or type, then seat Link partners side by side." },
    potential: { name: "Hidden Potential", text: "Dupes open routes. Plan which route to open first." },
    ki:        { name: "Ki & damage", text: "Learn the LR Ki thresholds (12 and 18) and that damage keeps scaling to 24. Crits ignore type disadvantage." },
    battle:    { name: "Turn decisions", text: "Seat Link partners side by side, put supports first, pick who floats, and only fire a damage Active when it finishes a phase." },
    defense:   { name: "Defense & status", text: "Know when dodge fails (unavoidable attacks), what guard and damage reduction do, and what seal and stun mean." }
  },

  /* The gap between the two results. */
  combo: {
    accountAhead: "Your account can do more than you're getting out of it. A few knowledge upgrades — Links, turn order, leader choice — will unlock clears you already have the units for, no summons needed.",
    skillAhead: "You know the game better than your box shows. Your knowledge will make every new unit count.",
    balanced: "Your knowledge and your account are growing together."
  },

  confidence: {
    High: "Solid result — based on almost all your answers.",
    Medium: "A good estimate. Answering the missing questions would sharpen it.",
    Low: "Treat this as a rough guess. The missing answers would help most."
  },

  refused: "Not enough answers for a reliable rating yet. These would help most:",

  /* Gentle double-check notes. They lower confidence a little but never change a level. */
  flags: {
    rainbowOverLR: "Your rainbow LR count is higher than your LR count — you may want to double-check one of them.",
    rainbowOverAll: "Your rainbow LR count is higher than your total rainbow count — worth a quick double-check.",
    bigBoxBasics: "Your account is very strong, but a couple of basic questions were missed.",
    clearsNoBuilds: "Those boss-rush clears are impressive for that roster — double-check the counts if something looks off.",
    newButBig: "You said you started under a month ago, but your rank or LR count is high — double-check your play time.",
    linksNoRoster: "You have lots of max-Link units but a very new account — double-check those counts."
  },

  gates: {
    endgame: "Elite and above need you to clear nearly all Ultimate Red Zone and Supreme Magnificent Battle stages, so this result is capped at Veteran.",
    complete: "Complete needs 91+ LRs and 51+ rainbow LRs, so this result is capped at Master."
  }
};
