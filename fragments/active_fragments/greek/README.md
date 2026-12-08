# Μορφές · Greek Word-Family Lab

A 100% offline local web app for learning Modern Greek through **roots, prefixes, particles, and endings** (inspired by *Language Transfer*).

## How to Open

Double-click `index.html` to open it directly in any modern browser — no internet, no server, and no installation needed.

## Modes

- **Diagram:** Pick a word family (`μένω`, `γράφω`, `φέρνω`, `βλέπω`, `δίνω`, …) and click prefixes on the left, verb endings or derived nouns on the right, and particles (`δεν`, `θα`, `να`) on top to watch the word and meaning transform.
- **Builder:** Snap `[Particle] + [Prefix] + [Root] + [Ending]` blocks together to discover valid Greek words and unlock your collection.
- **Games:** Three quick practice modes — *Build the Meaning*, *Decode the Compound*, and *Ending Sprint*.
- **Packs:** Toggle weekly packs, add new word families with the built-in form, or import/export `.json` packs.

## Adding Weekly Word Packs

You have two easy ways to add new words each week:

1. **Inside the app (Packs tab):** Use the **Add a New Word Family** form, or import/paste a `.json` file (saved automatically in browser storage; use **Export All** anytime for a backup).
2. **As a file in `packs/`:** Copy `packs/week-01.js` to `packs/week-02.js`, edit the word families, and add `<script src="packs/week-02.js"></script>` right below `week-01.js` in `index.html`.
