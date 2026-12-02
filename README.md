# Dokkan Account/Skill Evaluator

A free, fan-made self-check for Dragon Ball Z Dokkan Battle (Global).
Players answer 25 questions and get two results — **Account Level** and **Skill Level** — on a 9-level scale, with advice on what to do next.
Everything runs in the player's browser. Nothing is collected or uploaded.

## Files

| File | What it is | Edit it? |
|---|---|---|
| `questions.js` | All 25 questions, answers, help text, answer key | **Yes** — most edits happen here |
| `advice.js` | Every sentence on the result page | **Yes** |
| `scoring.js` | The math. Level cutoffs are at the top | Rarely |
| `app.js` | Screens, buttons, saving progress | No |
| `style.css` | Colors and layout | Only for looks |
| `index.html` | Page shell and link-preview tags | Once, to put in your username |
| `og-image.png` | Picture shown when the link is shared | Optional |

## Common edits

**Fix a question or help line:** open `questions.js`, find the question by its id (like `A4` or `S9`), change the text between the quotes, then change `EVAL_VERSION` at the top (e.g. `"0.1.0"` → `"0.1.1"`).

**Change a number range:** edit the `label` of that option. If it's A3, A4 or A5, also update `min` and `max`.

**Make a level easier or harder to reach:** change `ACCOUNT_CUTS` or `SKILL_CUTS` at the top of `scoring.js`.


## Editing on GitHub (no command line)

1. Open the file in your repository and click the pencil icon.
2. Make the change.
3. Click **Commit changes**. The live site updates within a couple of minutes.

## Testing on your computer

Double-click `index.html` to open it in your browser. All files must be in the same folder.
