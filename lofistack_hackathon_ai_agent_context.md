# LofiStack Hackathon 2026 — AI Agent Context

> Condensed implementation + judging context for an AI coding agent.  
> Source: official LofiStack Hackathon rules/rubric previously reviewed in this conversation.  
> Current context date: August 20, 2026.

---

## 1. Core Event Constraints

- Build **exactly 2 projects**.
- Choose them from **12 problems** released at **6:00 PM Bangladesh time on August 30, 2026**.
- Each problem has:
  - a difficulty: `Easy`, `Medium`, or `Hard`
  - exactly **4 required MVP bullets**
- Coding window: **6:00 PM–10:00 PM**.
- At **10:00 PM**, coding stops and repository state is captured.
- Code prepared specifically for the unreleased challenge problems before release is not allowed.
- AI coding tools are allowed.
- Public documentation, starter kits, frameworks, component libraries, templates, and previous public repositories may be used if their licenses are allowed.

---

## 2. Primary Optimization Goal

**Maximize verified hackathon score, not feature count.**

Priority order:

1. Make all 4 MVP requirements work.
2. Make each requirement easy for a judge to discover and verify.
3. Ensure production deployment is stable.
4. Handle obvious edge cases.
5. Use a clean, understandable data/domain model.
6. Add useful empty, loading, success, and error states.
7. Make the UI usable on desktop and narrow screens.
8. Complete README, demo video, and `LICENSES.md`.
9. Add polish only after the above are safe.
10. Chase difficulty/speed points only when functionality is protected.

Do not sacrifice a required MVP for architecture, visual polish, animations, authentication, or speculative extra features.

---

## 3. Scoring

| Category | Marks |
|---|---:|
| Functionality | 25 |
| Early submission | 10 |
| Problem difficulty | 15 |
| Technical execution | 15 |
| UI / UX | 15 |
| Demo + documentation | 20 |
| **Total** | **100** |

Most of the score depends on the quality and completeness of the shipped projects.

---

## 4. Functionality — 25 Marks

Each problem has exactly **4 required MVP bullets**.

Treat every MVP bullet as a strict acceptance criterion.

### Approximate score bands

| Result | Functionality Score |
|---|---:|
| All MVPs + strong edge cases + clearly solves the problem | 23–25 |
| All MVPs work; happy path is solid | 18–22 |
| Most work; one missing/partial | 13–17 |
| Roughly half missing or core flow breaks | 7–12 |
| Runs but barely solves the problem | 1–6 |
| Does not run | 0 |

### Required agent behavior

For each MVP:

```text
MVP #1
Given:
When:
Expected:

MVP #2
Given:
When:
Expected:

MVP #3
Given:
When:
Expected:

MVP #4
Given:
When:
Expected:
```

A feature is not complete because its UI exists.

It is complete only when the full workflow works with realistic input.

---

## 5. Difficulty Score — 15 Marks

Per problem:

| Difficulty | Maximum |
|---|---:|
| Easy | 5.0 |
| Medium | 6.5 |
| Hard | 7.5 |

Difficulty credit depends on how many MVP bullets actually work:

```text
difficulty_score = difficulty_value × working_MVPs / 4
```

Examples:

```text
Hard + 4/4 MVPs = 7.5
Hard + 3/4 MVPs = 5.625
Hard + 2/4 MVPs = 3.75
Easy + 4/4 MVPs = 5.0
```

### Selection rule

Do **not** automatically choose two Hard problems.

Choose the hardest two problems that the team is highly likely to finish completely.

Two complete Easy problems give 10 difficulty points.  
Two complete Hard problems give 15.

The maximum difference is only 5 points, while unfinished Hard problems can damage functionality, speed, UX, technical execution, documentation, and the difficulty score itself.

---

## 6. Early Submission Score — 10 Marks

Early submission is based on the **last commit across both repositories**, not merely when the submission form is sent.

Published rule:

- Each complete 30-minute block remaining is worth **1.25 points**.
- Partial 30-minute blocks do not count.
- A prayer-time credit is applied equally to teams.
- The published timing table results in a practical maximum below the nominal 10-point category.

### Critical condition

You receive **zero early-submission points** unless **both projects have at least 3 of 4 MVP bullets working**.

Example:

```text
Project A = 4/4
Project B = 2/4

Early submission score = 0
```

### Agent rule

Do not protect speed points while an important MVP is broken.

After both projects reach at least 3/4 and are stable, consider whether another commit is worth losing a timing block.

---

## 7. Technical Execution — 15 Marks

Judges reward:

- clean domain/data modeling
- sensible separation of concerns
- readable code
- reasonable project structure
- proper deployment
- realistic edge-case handling

AI-generated code is not inherently penalized.

### Prefer

```text
components/
features/
services/
lib/
types/
```

or another simple structure appropriate to the stack.

### Avoid

- one enormous component
- duplicated business logic
- random state scattered everywhere
- unnecessary microservices
- premature abstractions
- excessive infrastructure
- hardcoded business logic throughout the UI

Architecture should fit a four-hour product.

---

## 8. Data Modeling

Model the actual domain instead of storing everything as arbitrary strings.

Example CRM-style model:

```text
Lead
- id
- name
- email
- phone
- source
- value
- stage
- score
- createdAt
- updatedAt
```

Example inventory-style model:

```text
Product
StockMovement
Supplier
PurchaseOrder
```

Example restaurant-style model:

```text
Table
Order
OrderItem
MenuItem
KitchenTicket
```

A clean domain model helps both functionality and technical-execution scoring.

---

## 9. UI / UX — 15 Marks

High-scoring UX should let a stranger understand and use the application without instructions.

Important:

- clear layout
- clear labels
- obvious primary actions
- useful empty states
- loading feedback
- success feedback
- understandable error messages
- usable narrow/mobile layout

Decoration for its own sake does not earn meaningful credit.

A simple, obvious interface is better than a visually impressive but confusing one.

### Judge-oriented UX rule

For every important action, the user should know:

```text
What is this?
What happens if I use it?
Did the action succeed?
Did it fail?
What should I do next?
```

Do not hide required functionality behind unnecessary onboarding, nested navigation, or authentication unless the problem requires it.

---

## 10. Edge Cases

Handle the obvious edge cases implied by the challenge.

Common examples:

- empty form submission
- invalid email/number
- duplicate records
- negative or zero values where invalid
- double-submit
- refresh/navigation
- API/database failure
- missing data
- long text
- invalid state transition
- deleted referenced record
- empty search result

Do not waste time covering theoretical edge cases with little judging value.

---

## 11. Loading, Empty, Success, and Error States

These are directly useful for UX judging.

Examples:

### Loading

```text
Saving...
Loading records...
Disable submit while request is in progress.
```

### Empty

```text
No leads yet.
Create your first lead.
```

### Success

```text
Lead created successfully.
```

### Error

```text
Could not save the lead.
Please try again.
```

Never fail silently.

---

## 12. Authentication

Do not add authentication unless the challenge requires concepts such as:

- multiple users
- roles/permissions
- user-specific data
- secure accounts

Ask:

```text
Does authentication directly help satisfy one of the 4 MVP requirements?
```

If not, it is usually lower priority than functionality and reliability.

---

## 13. Demo + Documentation — 20 Marks

Breakdown:

| Component | Marks |
|---|---:|
| Demo video | 8 |
| README | 6 |
| LICENSES.md | 4 |
| Submission completeness | 2 |

Documentation is therefore a major scoring category, not an afterthought.

---

## 14. Demo Video

The official materials currently contain a wording conflict:

- one section says demo video is **maximum 60 seconds**
- another says **no less than 60 seconds**

### Safest rule

Make each demo **exactly 60 seconds** unless organizers clarify the rule before the event.

Focus on proving the four MVP bullets, not explaining architecture.

Suggested timing:

```text
00–05  Project/problem title
05–18  MVP #1
18–31  MVP #2
31–44  MVP #3
44–57  MVP #4
57–60  Final successful state
```

The demo should visibly prove the features.

---

## 15. README Requirements

Each project should include at least:

```markdown
# Project Name

## What It Does

## MVP Requirements Implemented
- [x] MVP 1
- [x] MVP 2
- [x] MVP 3
- [x] MVP 4

## How to Run Locally

## Environment Variables

## What Is Mocked

## What We Would Build Next

## Live URL
```

Important README content:

- what the software does
- how to run it
- required environment variables
- what is mocked
- what would be built next
- live deployment URL

Keep README claims synchronized with the actual application.

---

## 16. LICENSES.md

`LICENSES.md` is required and worth points.

Track third-party:

- dependencies
- templates
- UI kits
- icons
- fonts
- assets
- copied code/snippets where relevant

### Generally safe license families mentioned in the rules

- MIT
- Apache-2.0
- BSD
- ISC

### Avoid restricted/copy-left/non-commercial assets, including examples such as

- AGPL
- GPL
- LGPL
- MPL
- SSPL
- non-commercial licenses
- personal-use-only licenses
- employer/client-owned code without proper commercial rights

### Recommended format

```markdown
# Third-Party Licenses

| Dependency / Asset | Purpose | License | Source |
|---|---|---|---|
| React | UI framework | MIT | ... |
| Lucide React | Icons | ISC | ... |
```

Check licenses before adding dependencies when possible.

---

## 17. Required Submission Package

For **each project**, ensure all required submission items are ready:

1. Source-code repository
2. Live URL
3. README
4. Demo video
5. `LICENSES.md`

Also ensure the two selected challenge problems are declared correctly in the official submission flow.

---

## 18. Deployment

The live application must work for a judge with **zero setup steps**.

The hosting provider is not important.

Deployment should happen early instead of being postponed until the final minutes.

### Before final submission test the production URL in a fresh browser

```text
[ ] URL loads
[ ] No localhost references
[ ] Environment variables are present
[ ] Database/API is reachable
[ ] Assets load
[ ] Refresh does not break routing
[ ] Main workflow works
[ ] No unnecessary login barrier
[ ] No obvious console/runtime errors
```

At the deadline, organizers may check the live URL and archive repository state, so the production build must already be healthy.

---

## 19. Problem Selection Algorithm

When all 12 problems are released:

### Step 1 — Read all problems

For each problem identify:

```text
Difficulty
4 MVP bullets
Core entities/data model
Required integrations
External API dependency
Deployment risk
UI complexity
Unknowns
Estimated implementation effort
```

### Step 2 — Score candidates

Suggested quick scoring model:

```text
Implementation certainty       /5
Probability of 4/4 MVPs        /5
Deployment simplicity          /5
UI implementation speed        /5
Edge-case predictability       /5
Team familiarity               /5
Difficulty reward              /3
External API risk             -/3
Infrastructure risk           -/3
```

### Step 3 — Choose exactly two

Optimize for:

1. probability of finishing all MVPs
2. team familiarity
3. deployment reliability
4. difficulty bonus

The goal is not to choose the hardest problems.

The goal is to maximize expected final score.

---

## 20. Recommended Build Workflow

### Phase 1 — Analyze

```text
Read challenge.
Extract the exact 4 MVP bullets.
Identify ambiguous requirements.
Identify core entities.
Identify persistence requirements.
Identify external integrations.
Identify likely edge cases.
```

### Phase 2 — Convert MVPs to Acceptance Tests

Create one pass/fail test for each required bullet.

### Phase 3 — Design the Minimum Architecture

Define:

```text
Data model
Main screens
Core actions
Persistence layer
Required APIs/services
Deployment plan
```

Do not overdesign.

### Phase 4 — Build Vertical Slices

Preferred order:

```text
MVP #1 end-to-end
MVP #2 end-to-end
MVP #3 end-to-end
MVP #4 end-to-end
```

A working vertical flow is more valuable than many half-built layers.

### Phase 5 — Deploy Early

Get a live working version online as soon as practical.

### Phase 6 — Harden

After 4/4 MVPs work:

```text
Test realistic input
Test empty state
Test invalid input
Test failures
Test refresh
Test narrow screen
Remove dead controls
Fix console/runtime errors
Improve labels
Verify persistence
Verify production
```

### Phase 7 — Documentation

Complete README and `LICENSES.md`.

### Phase 8 — Demo

Record an exactly 60-second demo showing all four MVPs.

### Phase 9 — Final Verification

Run the final checklist before the last commit.

---

## 21. Final Verification Checklist

### Project A

```text
[ ] MVP 1 works
[ ] MVP 2 works
[ ] MVP 3 works
[ ] MVP 4 works
[ ] Core workflow works with realistic data
[ ] Obvious edge cases handled
[ ] Empty state exists
[ ] Loading state exists where needed
[ ] Errors are understandable
[ ] Narrow screen is usable
[ ] Production URL works
[ ] Fresh browser test passes
[ ] README complete
[ ] LICENSES.md complete
[ ] 60-second demo proves all MVPs
```

### Project B

```text
[ ] MVP 1 works
[ ] MVP 2 works
[ ] MVP 3 works
[ ] MVP 4 works
[ ] Core workflow works with realistic data
[ ] Obvious edge cases handled
[ ] Empty state exists
[ ] Loading state exists where needed
[ ] Errors are understandable
[ ] Narrow screen is usable
[ ] Production URL works
[ ] Fresh browser test passes
[ ] README complete
[ ] LICENSES.md complete
[ ] 60-second demo proves all MVPs
```

### Submission

```text
[ ] Correct two problems declared
[ ] Both repositories submitted
[ ] Both live URLs submitted
[ ] Both demo videos submitted
[ ] Required documentation present
[ ] Final production URLs still healthy
```

---

## 22. Judging Flow

The judging process includes:

1. automatic difficulty/early-submission scoring
2. screening that the URL loads and matches the declared problem
3. detailed scoring of functionality, technical execution, UI/UX, and demo/documentation
4. calibration between judges
5. additional scoring near prize boundaries
6. final sign-off/tiebreak handling

If a project does not actually correspond to its declared challenge, difficulty credit may be lost.

---

## 23. Tiebreak Priority

Published tiebreak order:

1. Higher overall Functionality
2. Higher Functionality on the team's better project
3. Earlier last commit
4. Higher Technical Execution
5. Event-lead decision with recorded reasoning

This further reinforces:

**Functionality first.**

---

## 24. AI-Agent Operating Rules

Use this as the coding agent's global instruction:

```text
MAXIMIZE VERIFIED HACKATHON SCORE.

For each selected problem:

1. Treat the 4 MVP bullets as immutable acceptance criteria.
2. Build the smallest robust implementation that passes all 4.
3. Make every MVP easy for a judge to find and verify.
4. Prefer conventional, reliable architecture over unnecessary complexity.
5. Use a clean domain-oriented data model.
6. Handle realistic edge cases.
7. Add meaningful empty, loading, success, and error states.
8. Ensure narrow-screen usability.
9. Deploy early and repeatedly verify production.
10. Never sacrifice required functionality for cosmetic polish.
11. Never sacrifice an MVP merely for difficulty or speed points.
12. Keep dependencies minimal and license-safe.
13. Maintain LICENSES.md while developing.
14. Keep README synchronized with actual behavior.
15. Clearly disclose mocked behavior.
16. Produce an exactly 60-second demo that visibly proves all 4 MVPs.
17. Before the final commit, compare the value of further changes against timing risk.
18. Never claim a feature works without testing it.
19. Inspect and verify AI-generated code instead of blindly trusting it.
20. Finish with both projects stable, deployed, documented, and independently usable.
```

---

## 25. Important Rule Ambiguity to Recheck Before Event

Organizers may clarify/correct rules before the rules freeze.

The most important known ambiguity is the demo-video wording:

```text
"maximum 60 seconds"
vs.
"no less than 60 seconds"
```

Until officially clarified, use **exactly 60 seconds**.

---

## Official Site

https://hackathon.lofistack.com/
