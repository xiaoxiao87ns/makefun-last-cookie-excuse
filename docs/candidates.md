# Candidate Lines

Bounty: "Last Cookie Excuse: A One-Line Comedy Bout" -- the funniest
one-line excuse for eating the last Christmas cookie. Gate: one
non-blank UTF-8 line, 1-120 characters, family-friendly plain English,
no brand names, no links.

Judging, in order: (1) clearly an excuse for eating the last Christmas
cookie; (2) genuinely funny on first read, with a surprising turn;
(3) original, not a stock joke reworded; (4) short and well-timed,
punchline at the end, no filler; (5) family-friendly plain English.

## Candidates

1. (91 chars) "I ate the last Christmas cookie because it looked lonely and I did not want it to go stale."
   Clear excuse, but two soft reasons instead of one turn; "go stale"
   is a weak final word. This was the v1 line written first.
2. (79 chars) "My brother was circling the last Christmas cookie, so I ate it in self-defense."
   Concrete threat ("circling" paints the sibling standoff instantly),
   clear excuse, and the whole joke turns on the final two words.
   Shortest candidate, no filler.
3. (93 chars) "Nobody claimed the last Christmas cookie for six hours, so legally it was abandoned property."
   Specific "six hours" and a good legal punchline, but "nobody
   claimed" is a slower, less visual setup than a circling brother.
4. (86 chars) "I only checked if the last Christmas cookie was stale, then I had to eat the evidence."
   Strong "eat the evidence" ending, but the stale-check setup is a
   familiar trope and the excuse reads more like a cover-up than a
   justification.
5. (92 chars) "Quality control: someone had to check if the last Christmas cookie matched the first eleven."
   The "first eleven" detail is specific and countable, yet the
   punchline is a comparison rather than a turn, so it lands softer.
6. (98 chars) "That last Christmas cookie was becoming a family heirloom, so I saved it from a life behind glass."
   Original heirloom framing, but the longest-feeling setup and
   "behind glass" needs a beat of thought before it pays off.
7. (86 chars) "I ate the last Christmas cookie to end our staring contest; it blinked first, somehow."
   Absurd and visual, but "somehow" admits the logic gap instead of
   snapping shut, which blunts the timing.
8. (100 chars) "I ate the last Christmas cookie to spare everyone the awkward 'who gets it?' debate. You're welcome."
   Relatable, but the longest candidate, two sentences, and "you're
   welcome" is a stock tag rather than a surprising turn.

Stock tropes deliberately avoided: Santa ate it, the dog did it, and
crumbs as evidence -- all too familiar to score on originality.

## Revision: v1 to v2

V1 (candidate 1) was written into `main.ts` and run first. It passed
the gate but failed the timing test: two mild reasons ("lonely",
"stale") split the joke, and nothing surprising happens in the final
words. The revision kept the explicit "last Christmas cookie" wording
for criterion 1, replaced the vague mood with one concrete threat (a
brother circling, a scene anyone with siblings reads instantly), cut
12 characters, and moved the entire turn into the last two words,
"self-defense" -- eating a cookie reframed as a justified defensive
act. A second small edit tightened the length guard to also reject a
blank line.

## Final pick

Candidate 2, 79 characters:

> My brother was circling the last Christmas cookie, so I ate it in self-defense.

It is unmistakably an excuse for eating the last Christmas cookie,
funny on first read, original, the shortest of the set, and the
punchline lands on the final words with no filler after it.
