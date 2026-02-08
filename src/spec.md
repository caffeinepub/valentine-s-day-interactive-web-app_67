# Specification

## Summary
**Goal:** Update the Valentine question flow so repeated “No” clicks progressively push toward “Yes”, refresh the success screen copy/meme, and provide a standalone mobile-friendly HTML version.

**Planned changes:**
- Update `frontend/src/components/ValentineQuestion.tsx` so each refusal click increases the “Yes” button size and advances the refusal label through: “No” → “Think again” → “Are you sure” → “You to pookie please” → “Don't do this to me” → “I am gonna cry” → “You cant say no”, then disable or hide the refusal button after the final label.
- Update `frontend/src/components/ValentineSuccess.tsx` to prominently display the exact success message “Yeaaaaaa love you cutie” while still showing a meme image and keeping the romantic pink/white theme.
- Add `frontend/public/valentine-standalone.html` as a single-file, mobile-friendly HTML/CSS/JS version that runs directly in mobile Chrome and implements the same refusal sequence, “Yes” growth behavior, theme, and success view (message + meme image).

**User-visible outcome:** On both the React page and the standalone mobile HTML file, clicking “No” cycles through the specified labels while “Yes” grows each time, and clicking “Yes” shows a meme with “Yeaaaaaa love you cutie”.
