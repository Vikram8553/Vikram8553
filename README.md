<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/sheet.svg" alt="Statement of work: 1,649 commits, 55 packaged modules, 545 migrations, 281 React screens, 602 feature test files, 211 JS contract files" width="1000">

I build the systems a trading company runs its money on. Multi-tenant CRM and ERP,
Laravel 12 with Inertia and React, configurable enough that one codebase ships under
several brands without a fork.

The ledger has to agree with the printed bill. That is not a detail: it is the paper a
customer argues with, and the one an accountant refuses to sign otherwise.

Three years of that came from the other side of the counter. Relationship manager in
banking, then banker and software developer at IDFC, where I wrote the tools my own desk
needed. Now I build for a startup. I write software for people who keep their books in Tally
because I have sat with the ledger problem rather than read about it.

### Where the work is

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/sites.svg" alt="Ten sites and storefronts built and delivered" width="1000">

Storefronts, a WordPress build, a PHP MVC store, a local-first inventory app for a warehouse
running several PCs on LAN, and the marketing pages that feed the CRM. They live on company
and client domains, so none of them are linked here. Ask, and I will walk you through any of
them on a screen.

### The spine

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/spine.svg" alt="enquiry, proforma, dispatch, invoice, payment, ledger" width="1000">

### How it gets checked

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/checks.svg" alt="the closure register columns and the three commands that gate a build" width="1000">

From the handover note in the repo, unchanged:

> Never claim "done" without freshly checked evidence, and for visual work, look at a
> rendered screenshot before saying it looks right. Browser tests in real Chrome. Push only
> after asking.

### Agents

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/agents.svg" alt="how agent sessions are bound, accounted for, verified and handed over" width="1000">

Most of the last two years was written with agents in the loop. What I actually built for
that is the discipline around them: rules an agent has to read before it touches the tree, a
register it must fill in, a build gate it cannot talk past, and a walker that opens a real
browser so a UI claim can be checked instead of believed. An agent that cannot be audited is
an agent that ships surprises.

### The graph, and what it misses

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/graph.svg" alt="contribution calendar, 1,334 contributions in the last twelve months" width="1000">

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/grid/snake-dark.svg#gh-dark-mode-only" alt="a snake crossing the contribution grid" width="1000">
<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/grid/snake-light.svg#gh-light-mode-only" alt="a snake crossing the contribution grid" width="1000">

That is a real calendar. No empty "day 1 of 365" commits, no bot pull requests, no third-party
badge service inventing stars. It still undercounts the year, because the 1,649 commits of CRM
work sit in a private repository, and a fair share of the rest belongs to clients whose code is
not mine to publish.

### Public work

| repo | what it is |
|---|---|
| [ui-audit](https://github.com/Vikram8553/ui-audit) | 1,052 lines, 30 finding codes. Walks every screen a signed-in seat can reach and judges contrast from screenshot pixels rather than the CSS cascade |
| [Fashionstore](https://github.com/Vikram8553/Fashionstore) | 106 commits of hand-written HTML, CSS and JavaScript |
| [fintrack-pro](https://github.com/Vikram8553/fintrack-pro) | personal finance tracker |

### Elsewhere

[LinkedIn](https://www.linkedin.com/in/vikram-k-990021191/), or vikramkar0@gmail.com. Bengaluru,
India. B.E. Computer Science, Rajarajeswari College of Engineering.

### How this page is made

The panels are hand-written SVG in `assets/`, animated with CSS and SMIL, no image service that
can go away. `tools/graph.js` regenerates the contribution grid from the GitHub calendar.
`.github/workflows/snake.yml` rebuilds the snake nightly. The counts were taken from the
repositories on 29 December 2026 and each one is a command output, not a recollection.
