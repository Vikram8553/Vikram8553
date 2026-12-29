<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/hero.svg" alt="vikram — builds the systems a company runs its money on" width="1000">

<br>

### The work is real. Most of it just isn't public.

I build CRM and ERP products for companies that run on a ledger, not on a dashboard:
multi-tenant, permission-driven, and configurable enough that one codebase ships under
several brands without a fork. Order-to-cash — enquiry to payment — reconciled against the
number the printed bill carries, because that is the number a customer argues with.

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/numbers.svg" alt="1,649 commits, 8,336 tracked files, 55 packaged modules, 545 migrations, 611 feature test classes, 281 React screens" width="1000">

<br>

### The spine I keep rebuilding

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/pipeline.svg" alt="enquiry, proforma, dispatch, invoice, payment, ledger — one permission catalog gates all of it" width="1000">

<br>

Every record above is derived from the one before it. The operator confirms a number, never
retypes one. Screen count, module count and migration count are measured from the repository,
not recalled from memory — and the tooling that produces them is in the same tree.

### What I refuse to fake

That graph below is the honest kind. No empty "day 1 of 365" commit spam, no bot pull
requests, no third-party badge service inventing stars. A large share of my output lives in
private repositories under client agreements, so the public graph undercounts the work by
design. If you need the real number, ask and I will walk you through it on a screen.

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/graph.svg" alt="contribution calendar, 1,332 contributions over the last twelve months" width="1000">

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/grid/snake-dark.svg#gh-dark-mode-only" alt="a snake eating the contribution grid" width="1000">
<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/grid/snake-light.svg#gh-light-mode-only" alt="a snake eating the contribution grid" width="1000">

<br>

### How I actually work

- **One blueprint file is the source of truth.** Rulings get written back into it. Decisions that live only in chat are decisions nobody implements twice.
- **Green tests are not proof.** A change is finished when it has been seen working in a browser, not when a suite went quiet.
- **The build is the gate.** `npm run build` bundles and then runs a JS contract suite that pins the exact strings shipped to customers, plus `tsc --noEmit` in strict mode. UI copy cannot drift past it unnoticed.
- **Money is tested against paper.** Ledger entries are asserted against what the invoice prints, so rounding, freight and tax cannot disagree with the document a customer holds.
- **Nothing of a customer leaves the machine.** No live documents, no credentials, no database dumps in a repository I hand over.

### Public work

| repo | what it is |
|---|---|
| [Fashionstore](https://github.com/Vikram8553/Fashionstore) | storefront build, 106 commits of hand-written HTML, CSS and JavaScript |
| [fintrack-pro](https://github.com/Vikram8553/fintrack-pro) | personal finance tracker |

### This page

The diagrams are hand-written SVG in `assets/`, animated with SMIL — no image API that can go
away, no build step. `tools/graph.js` regenerates the contribution grid from the GitHub GraphQL
calendar; the snake is rebuilt nightly by `.github/workflows/snake.yml`.

```text
$ git log --since="12 months ago" --author=vikramkar0 --oneline | wc -l
1020
```

One email address, one product line, one year. The rest of it is in repositories that are not
mine to publish.
