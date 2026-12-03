/* =====================================================================
   Dokkan Account/Skill Evaluator — QUESTIONS FILE
   ---------------------------------------------------------------------
   This is the file you edit to change questions, answers, or help text.

   IMPORTANT: change EVAL_VERSION every time you edit this file
   (for example "0.1.0" -> "0.1.1"). That clears old saved progress so
   players don't get mixed-up answers.

   Account questions:  each option has a "vote" from 1 to 9
                       (1 = Fresh Start ... 9 = Complete).
   "short" is the label used when results are copied to share.
   Skill questions:    "tier" is basic, core, advanced or expert.
                       Each option has a "score": 1 = right,
                       0.5 = half credit, 0 = wrong.
   ===================================================================== */

window.EVAL_VERSION = "2.0.0";

window.QUESTIONS = [

  /* ------------------------- PART 1: ACCOUNT ------------------------- */

  {
    id: "A1", part: "account", feeds: "A", area: "experience", weight: 0.5,
    short: "Play time",
    text: "Roughly how long have you been playing Dokkan Battle?",
    meaning: "If you took breaks, only count the time you actually played.",
    options: [
      { label: "Under 1 month", vote: 1 },
      { label: "1–3 months", vote: 1.5 },
      { label: "3–6 months", vote: 2 },
      { label: "6–12 months", vote: 3 },
      { label: "1–2 years", vote: 4 },
      { label: "2–4 years", vote: 5 },
      { label: "4–6 years", vote: 6 },
      { label: "6–8 years", vote: 7 },
      { label: "8–10 years", vote: 8 },
      { label: "10+ years", vote: 9 }
    ],
    glance: "Think back to when you started. A rough guess is fine.",
    fallback: "Pick the closest range. This question only counts a little."
  },

  {
    id: "A2", part: "account", feeds: "A", area: "experience", weight: 0.75,
    short: "Player Rank",
    text: "What is your Player Rank?",
    meaning: "Your account's level number, shown next to your name.",
    options: [
      { label: "1–49", vote: 1 },
      { label: "50–149", vote: 2 },
      { label: "150–299", vote: 3 },
      { label: "300–499", vote: 4 },
      { label: "500–749", vote: 5 },
      { label: "750–999", vote: 6 },
      { label: "1000–1299", vote: 7 },
      { label: "1300–1599", vote: 8 },
      { label: "1600–2000", vote: 9 }
    ],
    glance: "Home screen: your Rank number is near your name at the top. It's also on your profile.",
    fallback: "It's the 'Rank' number other players see on your card when they pick you as a friend."
  },

  {
    id: "A3", part: "account", feeds: "A", area: "roster", weight: 1.5,
    short: "LRs owned",
    text: "How many different LR units do you own?",
    meaning: "LR (Legendary Rare) is the highest rarity. Count each different LR once, including units that can still Dokkan Awaken into an LR.",
    options: [
      { label: "0", vote: 1, min: 0, max: 0 },
      { label: "1–5", vote: 2, min: 1, max: 5 },
      { label: "6–15", vote: 3, min: 6, max: 15 },
      { label: "16–35", vote: 4, min: 16, max: 35 },
      { label: "36–60", vote: 5, min: 36, max: 60 },
      { label: "61–90", vote: 6, min: 61, max: 90 },
      { label: "91–120", vote: 7, min: 91, max: 120 },
      { label: "121–150", vote: 8, min: 121, max: 150 },
      { label: "151+", vote: 9, min: 151, max: 9999 }
    ],
    glance: "Team → Filter → Rarity: LR → count. Then filter/sort by Awakening (to LR) and add units that haven't been awakened to LR yet but can be.",
    fallback: "LR units have an 'LR' badge on their card. Turn on only that rarity in the Filter and count. Don't count copies twice."
  },

  {
    id: "A4", part: "account", feeds: "A", area: "potential", weight: 1.5,
    short: "Rainbow LRs",
    text: "How many of your LR units are at 100% Hidden Potential (rainbow star)?",
    meaning: "These are often called 'rainbowed' LRs — fully built with dupes.",
    options: [
      { label: "0", vote: 1, min: 0, max: 0 },
      { label: "1", vote: 2, min: 1, max: 1 },
      { label: "2–5", vote: 3, min: 2, max: 5 },
      { label: "6–15", vote: 4, min: 6, max: 15 },
      { label: "16–30", vote: 5, min: 16, max: 30 },
      { label: "31–50", vote: 6, min: 31, max: 50 },
      { label: "51–80", vote: 7, min: 51, max: 80 },
      { label: "81–120", vote: 8, min: 81, max: 120 },
      { label: "121+", vote: 9, min: 121, max: 9999 }
    ],
    glance: "Team → Display Order: Activation (descending order) → Rarity: LR → count the rainbow stars at the top.",
    fallback: "It's how many LR units have a rainbow-colored star on their icon. Sorting by activation puts the rainbow ones first."
  },

  {
    id: "A5", part: "account", feeds: "A", area: "potential", weight: 1.0,
    short: "Rainbow units (all)",
    text: "How many units in total (any rarity) are at 100% Hidden Potential (rainbow star)?",
    meaning: "Same as the last question, but count every rarity, not just LR.",
    options: [
      { label: "0", vote: 1, min: 0, max: 0 },
      { label: "1–3", vote: 2, min: 1, max: 3 },
      { label: "4–15", vote: 3, min: 4, max: 15 },
      { label: "16–40", vote: 4, min: 16, max: 40 },
      { label: "41–100", vote: 5, min: 41, max: 100 },
      { label: "101–200", vote: 6, min: 101, max: 200 },
      { label: "201–350", vote: 7, min: 201, max: 350 },
      { label: "351–500", vote: 8, min: 351, max: 500 },
      { label: "501+", vote: 9, min: 501, max: 99999 }
    ],
    glance: "Team → Display Order: Activation (descending order) → count the rainbow stars at the top. Same as the LR question, just don't filter by LR.",
    fallback: "Count every unit whose small star is rainbow-colored, whatever its rarity."
  },


  {
    id: "A7", part: "account", feeds: "A", area: "depth", weight: 1.25,
    short: "Strong mono-type teams",
    text: "For how many of the 5 types can you build a full 6-unit same-type team you'd trust in a hard event?",
    meaning: "The 5 types are AGL, TEQ, INT, STR and PHY.",
    options: [
      { label: "0", vote: 1 },
      { label: "1", vote: 2 },
      { label: "2", vote: 3 },
      { label: "3", vote: 4 },
      { label: "4", vote: 5 },
      { label: "All 5, with some weak spots", vote: 7 },
      { label: "All 5, all strong, with spare units", vote: 9 }
    ],
    glance: "Team → Character → Filter → Type: pick one type (Super and Extreme) → do you have 6 you'd trust? Repeat for each type.",
    fallback: "A unit's type is the colored icon on its card: AGL blue, TEQ green, INT purple, STR red, PHY orange."
  },

  {
    id: "A8", part: "account", feeds: "A", area: "depth", weight: 1.0,
    short: "Category teams",
    text: "How many different Category teams can you build where all 6 units fit the leader's Category?",
    meaning: "A Category is a group name like a saga or team. Every unit should get the full Leader Skill boost.",
    options: [
      { label: "0", vote: 1 },
      { label: "1", vote: 2 },
      { label: "2–3", vote: 3 },
      { label: "4–8", vote: 4 },
      { label: "9–15", vote: 5 },
      { label: "16–25", vote: 6 },
      { label: "26–40", vote: 7 },
      { label: "41–60", vote: 8 },
      { label: "61+", vote: 9 }
    ],
    glance: "Team → Character → Filter → Category → pick a Category and see if you have 6 good units for it.",
    fallback: "Open any unit's details and look at its 'Categories' list. A Category team means all 6 share the one the leader boosts."
  },


  {
    id: "A10", part: "account", feeds: "A", area: "links", weight: 0.75,
    short: "Max-Link units",
    text: "How many units have ALL their Link Skills at max level (Lv 10)?",
    meaning: "Link Skills level from 1 to 10 by playing or using Link Skill Orbs.",
    options: [
      { label: "0", vote: 1 },
      { label: "1–5", vote: 2 },
      { label: "6–20", vote: 3 },
      { label: "21–50", vote: 4 },
      { label: "51–120", vote: 5 },
      { label: "121–250", vote: 6 },
      { label: "251–400", vote: 7 },
      { label: "401–600", vote: 8 },
      { label: "601+", vote: 9 }
    ],
    glance: "Team → Character → Filter → 'Link Skill Level Up' → tick 'All at Max Level' → count.",
    fallback: "This filter shows only units whose Links are all at 10. Count what it shows."
  },


  {
    id: "A12", part: "account", feeds: "A", area: "resources", weight: 0.5,
    short: "Support Memories",
    text: "How many completed Support Memories do you own?",
    meaning: "Items you equip before a battle for a team-wide boost.",
    options: [
      { label: "0", vote: 1 },
      { label: "1–3", vote: 2 },
      { label: "4–10", vote: 3 },
      { label: "11–20", vote: 4 },
      { label: "21–35", vote: 5 },
      { label: "36–50", vote: 7 },
      { label: "51+", vote: 9 }
    ],
    glance: "Team → Items → Support Memories (or the Support Memory picker before a battle).",
    fallback: "Only count completed ones (all pieces collected), not partly collected ones."
  },



  {
    id: "A15", part: "account", feeds: "A", area: "events", weight: 1.0,
    short: "EZA battles",
    text: "What best describes how you do in Extreme Z-Battles?",
    meaning: "The events that give medals to Extreme Z-Awaken units.",
    options: [
      { label: "I don't play them yet", vote: 1 },
      { label: "I clear the early levels only", vote: 2 },
      { label: "I reach about halfway", vote: 3 },
      { label: "I clear the final level of most", vote: 4 },
      { label: "I clear the final level of nearly all", vote: 5 },
      { label: "All of them, usually first try", vote: 7 }
    ],
    glance: "Events → any Extreme Z-Battle. LR ones have 10 levels and the others have 30; the last level is the hardest.",
    fallback: "Think about the last few Extreme Z-Battles you played."
  },

  {
    id: "A16", part: "account", feeds: "A", area: "endgame", weight: 1.25,
    short: "Red Zone/SMB clears",
    text: "How many Ultimate Red Zone and Supreme Magnificent Battle stages can you clear?",
    meaning: "Count both together. They're the top boss-rush events (villains and heroes), with similar difficulty.",
    options: [
      { label: "None yet / haven't tried", vote: 1 },
      { label: "A few stages", vote: 3 },
      { label: "About half", vote: 4 },
      { label: "Most stages", vote: 5 },
      { label: "Nearly all stages", vote: 7 },
      { label: "All current stages", vote: 9 }
    ],
    glance: "Events → look for 'Ultimate Red Zone' and 'Supreme Magnificent Battle'. Cleared stages are marked.",
    fallback: "These are the back-to-back boss fights with no continues. Red Zone is villains, Supreme Magnificent Battle is heroes."
  },

  {
    id: "A17", part: "account", feeds: "A", area: "events", weight: 1.0,
    short: "Newest event top stage",
    text: "When you try the hardest stage of a new Dokkan Event, what usually happens?",
    meaning: "Think about the last 2–3 new events you played.",
    options: [
      { label: "I can't clear it", vote: 1 },
      { label: "With my own team after a few tries", vote: 4 },
      { label: "First try with my own team", vote: 7 }
    ],
    glance: "No menu needed — just think about recent events.",
    fallback: "'Friend leader' is the 7th unit you borrow from another player at the start of a stage."
  },

  {
    id: "A18", part: "account", feeds: "A", area: "potential", weight: 0.5,
    short: "Units with Skill Orbs",
    text: "How many units have at least one Skill Orb equipped?",
    meaning: "Skill Orbs are small gems in the slots on a unit's Hidden Potential screen.",
    options: [
      { label: "0 / not unlocked yet", vote: 1 },
      { label: "1–5", vote: 2 },
      { label: "6–20", vote: 3 },
      { label: "21–50", vote: 4 },
      { label: "51–100", vote: 5 },
      { label: "101–200", vote: 6 },
      { label: "201–350", vote: 7 },
      { label: "351–500", vote: 8 },
      { label: "501+", vote: 9 }
    ],
    glance: "Team → Hidden Potential → pick a unit → check its Skill Orb slots. If there's no filter, estimate from your built units.",
    fallback: "The slots are Bronze, Silver and Gold, on the unit's Hidden Potential screen."
  },

  /* -------------------------- PART 2: SKILL -------------------------- */
  /* Four tiers: basic, core, advanced, expert. Higher skill levels need
     the higher tiers (see scoring.js). Answer order is shuffled for each
     player, so the right answer doesn't always sit in the same spot.   */

  /* ---- Basics ---- */
  {
    id: "S1", part: "skill", tier: "basic", area: "types", weight: 1,
    short: "Type advantage",
    text: "Your STR unit attacks a PHY enemy. What happens?",
    options: [
      { label: "STR has the advantage: you deal more damage and take less", score: 1 },
      { label: "PHY has the advantage over STR", score: 0 },
      { label: "Types don't matter for damage", score: 0 },
      { label: "Only rainbow orbs decide damage", score: 0 }
    ],
    explain: "The type wheel is AGL → STR → PHY → INT → TEQ → AGL. Each beats the next, so STR beats PHY.",
    glance: "Types are the 5 colors on each card.",
    fallback: "Each type beats one type and loses to another, like rock-paper-scissors with 5."
  },

  {
    id: "S2", part: "skill", tier: "basic", area: "types", weight: 1,
    short: "Orb matching",
    text: "Your TEQ unit is attacking this turn. Which orbs should it collect to get the most Ki?",
    options: [
      { label: "Green (TEQ) orbs", score: 1 },
      { label: "Any color, they're all the same", score: 0 },
      { label: "Only rainbow orbs", score: 0 },
      { label: "Blue (AGL) orbs, because TEQ beats AGL", score: 0 }
    ],
    explain: "Orbs that match the unit's own type give the most Ki. Type advantage affects damage, not orb Ki.",
    glance: "Ki is the meter that fills to fire a Super Attack.",
    fallback: "Orbs are the colored balls you swipe across on the board."
  },

  {
    id: "S3", part: "skill", tier: "basic", area: "teams", weight: 1,
    short: "When Links activate",
    text: "When does a Link Skill activate?",
    options: [
      { label: "When two units that share that Link attack next to each other in the same turn", score: 1 },
      { label: "Whenever the unit is on the team", score: 0 },
      { label: "Only for the leader", score: 0 },
      { label: "At the start of the battle only", score: 0 }
    ],
    explain: "Links work between two units next to each other in the same turn that both have that Link.",
    glance: "Links are the named bonuses listed on a character's details page.",
    fallback: "Open two units' 'Link Skills' lists and look for matching names."
  },

  {
    id: "S6", part: "skill", tier: "basic", area: "potential", weight: 1,
    short: "Opening HiPo routes",
    text: "What do you need to open the locked routes on a unit's Hidden Potential board?",
    options: [
      { label: "An identical copy of that exact unit (a 'dupe')", score: 1 },
      { label: "More Zeni", score: 0 },
      { label: "Any unit of the same type", score: 0 },
      { label: "Dragon Stones only", score: 0 }
    ],
    explain: "Each locked route opens with an identical copy of the unit. A fully opened board gives the rainbow star.",
    glance: "Hidden Potential is the board where you spend Potential Orbs for extra stats.",
    fallback: "Locked routes look like padlocked paths on that board."
  },

  /* ---- Core ---- */
  {
    id: "S7", part: "skill", tier: "core", area: "types", weight: 1.5,
    short: "Defensive typing",
    text: "The boss is TEQ. Which type of unit takes the least damage from it?",
    options: [
      { label: "INT", score: 1 },
      { label: "AGL", score: 0 },
      { label: "STR", score: 0 },
      { label: "TEQ", score: 0 }
    ],
    explain: "INT beats TEQ, so INT units take less damage from it. AGL is the worst pick, because TEQ beats AGL.",
    glance: "Use the type wheel: AGL → STR → PHY → INT → TEQ → AGL.",
    fallback: "Find the type that beats TEQ on the wheel."
  },

  {
    id: "S11", part: "skill", tier: "core", area: "teams", weight: 1.5,
    short: "Picking a leader",
    text: "You have 6 strong units of mixed types that all share Category Y. Leader 1: 'Category Y Ki +3, stats +170%'. Leader 2: 'AGL Type Ki +3, stats +120%'. Which do you pick?",
    options: [
      { label: "Leader 1, with a matching Category Y friend", score: 1 },
      { label: "Leader 2, because type leaders are always better", score: 0 },
      { label: "One of each, the boosts stack the same", score: 0 },
      { label: "Leaders don't matter for mixed teams", score: 0 }
    ],
    explain: "All 6 are in Category Y, so Leader 1 boosts every unit at the higher rate. Leader 2 only boosts the AGL ones.",
    glance: "Count how many of your 6 units each leader's text actually covers.",
    fallback: "A leader only boosts units that match its Category or type."
  },

  {
    id: "S9", part: "skill", tier: "core", area: "potential", weight: 1.5,
    short: "Best HiPo route",
    text: "Your unit's Super Attack is maxed and you have enough orbs, but only enough dupes for ONE Hidden Potential route. Which route usually gives the biggest stat gain?",
    options: [
      { label: "Bottom-right", score: 1 },
      { label: "Top-left", score: 0.5 },
      { label: "Top-right", score: 0 },
      { label: "Bottom-left", score: 0 }
    ],
    explain: "Bottom-right usually gives the biggest ATK and DEF gain once Super Attack is maxed. Top-left gets half credit: it's the efficient pick before Super Attack is maxed.",
    glance: "The Hidden Potential board has 4 routes going out to the corners.",
    fallback: "Open any unit's Hidden Potential screen and look at the 4 corners."
  },

  {
    id: "S14", part: "skill", tier: "core", area: "ki", weight: 1.5,
    short: "LR Ki thresholds",
    text: "Your LR has 17 Ki this turn. What does it launch?",
    options: [
      { label: "Its normal Super Attack", score: 1 },
      { label: "Its Ultra Super Attack", score: 0 },
      { label: "A normal attack", score: 0 },
      { label: "Nothing until it reaches 24 Ki", score: 0 }
    ],
    explain: "LRs launch their Super Attack at 12 Ki and their Ultra Super Attack at 18 Ki. 17 is one short of the Ultra.",
    glance: "Ki is the number that fills as you collect orbs.",
    fallback: "LR units have two Super Attacks: one at 12 Ki and a stronger one at 18 Ki."
  },

  /* ---- Advanced ---- */
  {
    id: "S12", part: "skill", tier: "advanced", area: "battle", weight: 2,
    short: "Turn order & floating",
    text: "This turn your 3 units are A, B and C. A and C share several strong Links; B shares none. You want C to be the unit that floats next. What order do you put them in?",
    options: [
      { label: "B, A, C", score: 1 },
      { label: "A, C, B", score: 0.5 },
      { label: "A, B, C", score: 0 },
      { label: "Order doesn't matter", score: 0 }
    ],
    explain: "Links only work between units that are touching: slot 1 links with 2, and 2 links with 3. Slot 1 and 3 never link. The unit in slot 3 is the one that floats. B, A, C keeps A and C touching and puts C in slot 3. A, B, C floats C, but B sits between A and C, so no Links activate. A, C, B gets half credit: the Links work, but B floats instead of C.",
    glance: "You can drag the 3 units to change their attack order each turn. The unit in the 3rd slot is the one that floats.",
    fallback: "The left unit links with the middle, the middle links with both, and the right unit links with the middle."
  },

  {
    id: "S13", part: "skill", tier: "advanced", area: "battle", weight: 2,
    short: "Support attack order",
    text: "Unit S has 'Super Attack: raises allies' ATK for the turn.' The other two units this turn are big hitters. Where should S attack?",
    options: [
      { label: "First", score: 1 },
      { label: "Middle", score: 0 },
      { label: "Last", score: 0 },
      { label: "It doesn't matter", score: 0 }
    ],
    explain: "The buff only helps allies who attack after S, so S goes first.",
    glance: "Units attack left to right in the order you set.",
    fallback: "A support's buff can't help someone who has already attacked."
  },

  {
    id: "S16", part: "skill", tier: "advanced", area: "defense", weight: 2,
    short: "Sealed vs stunned",
    text: "Your best unit gets sealed. What does that mean this turn?",
    options: [
      { label: "It can still attack, but can't launch its Super Attack", score: 1 },
      { label: "It can't attack at all", score: 0 },
      { label: "It can't collect orbs", score: 0 },
      { label: "Its Links turn off", score: 0 }
    ],
    explain: "Seal stops Super Attacks; the unit still does a normal attack. Stun is the one that stops attacking completely.",
    glance: "Seal and stun are status effects some enemies put on your units.",
    fallback: "They show as small icons on the unit's portrait during battle."
  },

  {
    id: "S19", part: "skill", tier: "advanced", area: "battle", weight: 2,
    short: "Damage Active timing",
    text: "Your Active Skill is a big damage attack. Phase 2 isn't the final phase. When should you use it?",
    options: [
      { label: "Only if it would finish off that phase", score: 1 },
      { label: "Whenever it's ready", score: 0 },
      { label: "Never before the final phase", score: 0 },
      { label: "On turn 1", score: 0 }
    ],
    explain: "A damage-only Active is wasted on a phase you'd clear anyway. Save it for the final phase, unless it finishes the current one.",
    glance: "An Active Skill is the button that appears on some units when its condition is met.",
    fallback: "Read what the Active does first: pure damage and defensive Actives are used differently."
  },

  {
    id: "S23", part: "skill", tier: "advanced", area: "battle", weight: 2,
    short: "Placing a pure support",
    text: "Your support unit only buffs allies. It has no tanking or defense of its own. Your two strongest units hold the rotation. Where does the support usually go?",
    options: [
      { label: "Floated", score: 1 },
      { label: "Slot 1, every turn", score: 0 },
      { label: "In the rotation with your best hitter", score: 0 },
      { label: "It doesn't matter", score: 0 }
    ],
    explain: "A pure support is usually floated so your best units keep the rotation. Some meta units are both a support and a slot-1 tank, so it depends on the unit — this question is about a support with no defense of its own.",
    glance: "Floating units move in and out; rotation units show up every other turn.",
    fallback: "Think about which units you want appearing most often."
  },

  /* ---- Expert ---- */
  {
    id: "S15", part: "skill", tier: "expert", area: "ki", weight: 2.5,
    short: "Chasing 24 Ki",
    text: "Your LR is already at 18 Ki and more same-type orbs are available. Is it worth collecting up to 24?",
    options: [
      { label: "Yes, LR damage keeps scaling up to 24 Ki", score: 1 },
      { label: "No, damage caps at 18 Ki", score: 0 },
      { label: "Only if it's the leader", score: 0 },
      { label: "Only with rainbow orbs", score: 0 }
    ],
    explain: "An LR's Ultra Super fires at 18 Ki, but its damage keeps growing with every Ki up to 24.",
    glance: "LRs can hold up to 24 Ki.",
    fallback: "Think about whether extra Ki past the Ultra threshold still adds damage."
  },

  {
    id: "S17", part: "skill", tier: "expert", area: "defense", weight: 2.5,
    short: "Dodge vs unavoidable",
    text: "The boss's Super Attack is unavoidable. Your plan is a high-dodge tank. Best adjustment?",
    options: [
      { label: "Rely on damage reduction, DEF or guard instead — dodge can't trigger on that attack", score: 1 },
      { label: "Stack even more dodge", score: 0 },
      { label: "Use the tank anyway, dodge still works on Supers", score: 0 },
      { label: "Use an item to skip the boss's turn", score: 0 }
    ],
    explain: "Unavoidable attacks can't be dodged, so a dodge tank gets hit in full. Damage reduction, DEF and guard still work.",
    glance: "'Unavoidable' appears in the enemy's attack details.",
    fallback: "Dodge only works if the attack can be dodged."
  },

  {
    id: "S18", part: "skill", tier: "expert", area: "defense", weight: 2.5,
    short: "Guard at a disadvantage",
    text: "Your unit is at type disadvantage, but it guards. What does guard do?",
    options: [
      { label: "Removes the type-disadvantage penalty and reduces damage taken", score: 1 },
      { label: "Fully blocks the attack", score: 0 },
      { label: "Only works against normal attacks", score: 0 },
      { label: "Reflects the damage back", score: 0 }
    ],
    explain: "Guard cancels the extra damage from type disadvantage and cuts the damage taken, which is why it matters for off-type tanks.",
    glance: "Guard is a defensive effect on some units' passives.",
    fallback: "Look for 'guards all attacks' in a unit's passive skill."
  },

  {
    id: "S20", part: "skill", tier: "expert", area: "defense", weight: 2.5,
    short: "Defensive Active timing",
    text: "Your Active Skill gives your team damage reduction for a turn. The phase 2 boss is about to Super. Use it?",
    options: [
      { label: "Yes, use it when it protects you from a big hit", score: 1 },
      { label: "No, always save Actives for the last phase", score: 0 },
      { label: "Only if a unit is already dead", score: 0 },
      { label: "Only on the final turn", score: 0 }
    ],
    explain: "A defensive Active is worth the most when it stops a hit that could cost you a unit or the run, whichever phase that is.",
    glance: "Read what the Active does before deciding when to use it.",
    fallback: "Defensive Actives protect; damage Actives finish phases."
  },

  {
    id: "S21", part: "skill", tier: "expert", area: "defense", weight: 2.5,
    short: "Damage reduction vs DEF",
    text: "Against a boss whose Super Attack hits extremely hard, which usually protects better?",
    options: [
      { label: "High damage reduction %", score: 1 },
      { label: "High flat DEF", score: 0 },
      { label: "They're always equal", score: 0 },
      { label: "Neither matters", score: 0 }
    ],
    explain: "DEF takes a flat amount off each hit, while damage reduction cuts a share of it, so it holds up better as hits get bigger.",
    glance: "Damage reduction shows as 'reduces damage received by X%'.",
    fallback: "Think about which one still helps when the hit is enormous."
  },

  {
    id: "S22", part: "skill", tier: "expert", area: "ki", weight: 2.5,
    short: "Critical hits",
    text: "Your unit is at type disadvantage but has a high crit chance. What does a crit do?",
    options: [
      { label: "Hits much harder and ignores the type disadvantage", score: 1 },
      { label: "Just slightly more damage", score: 0 },
      { label: "Guarantees a Super Attack", score: 0 },
      { label: "Nothing against bosses", score: 0 }
    ],
    explain: "A critical hit does much more damage and ignores type disadvantage, which is why crit units can hit off-type bosses.",
    glance: "Crit chance comes from passives and Hidden Potential.",
    fallback: "A crit shows as a special hit effect when it lands."
  }
];
