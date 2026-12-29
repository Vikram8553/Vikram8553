<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/desk.svg" alt="Drawn mock of the CRM order desk: station bars for sales order, sales, proforma, accounts, fulfilment, dispatch, delivery and closed, with the register of orders behind the highlighted bar" width="1000">

Multi-tenant CRM and ERP for trading companies that keep their books in Tally. Laravel 12,
Inertia and React, one codebase that ships under several brands without a fork. The desk above is
drawn from the real layout, with placeholder parties.

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/now.svg" alt="What is on the desk in December 2026: a published audit tool, screens being cut, PDFs moving to signed links" width="1000">

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/ai.svg" alt="Register of AI failure modes and their guards: hallucination, silent failure, context rot, invented rules" width="1000">

The interesting AI problem is not getting a model to write the code. It is deciding what counts as
proof afterwards, because a confident wrong answer ships just as fast as a right one.

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/shop.svg" alt="Drawn mock of a parts storefront: nav, search, teal hero band, four product cards with in stock or out of stock badges, prices in rupees and enquiry buttons" width="1000">

Ten sites and storefronts delivered, none of them linkable here: they run on company and client
domains. Ask, and I will walk you through any of them on a screen.

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/sheet.svg" alt="Statement of work: 1,649 commits, 55 packaged modules, 545 migrations, 281 React screens, 602 feature test files, 211 JS contract files" width="1000">

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/grid/snake-dark.svg#gh-dark-mode-only" alt="a snake crossing the contribution grid" width="1000">
<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/grid/snake-light.svg#gh-light-mode-only" alt="a snake crossing the contribution grid" width="1000">

<details>
<summary>the graph, and what it misses</summary>

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/graph.svg" alt="Contribution calendar, 1,334 contributions in the last twelve months" width="1000">

That is a real calendar. No empty "day 1 of 365" commits, no bot pull requests, no badge service
inventing stars. It still undercounts the year: the 1,649 commits of CRM work sit in a private
repository, and a fair share of the rest belongs to clients whose code is not mine to publish.

</details>

<details>
<summary>how it gets checked</summary>

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/spine.svg" alt="The order spine: enquiry, proforma, dispatch, invoice, payment, with the ledger as a dashed node" width="1000">

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/checks.svg" alt="Requirements register columns and the three commands that gate a build" width="1000">

The ledger has to agree with the printed bill. That is not a detail: it is the paper a customer
argues with, and the one an accountant refuses to sign otherwise. From the handover note in the
repo, unchanged:

> Never claim "done" without freshly checked evidence, and for visual work, look at a rendered
> screenshot before saying it looks right. Browser tests in real Chrome. Push only after asking.

</details>

<details>
<summary>agents, and the discipline around them</summary>

<img src="https://raw.githubusercontent.com/Vikram8553/Vikram8553/main/assets/agents.svg" alt="How agent sessions are bound, accounted for, verified and handed over" width="1000">

Most of the last two years was written with agents in the loop. What exists because of it is the
harness: rules an agent reads before it touches the tree, a register it must fill in, a build gate
it cannot talk past, and a walker that opens a real browser so a UI claim can be checked instead of
believed. An agent that cannot be audited is an agent that ships surprises.

</details>

<details>
<summary>public work</summary>

| repo | what it is |
|---|---|
| [ui-audit](https://github.com/Vikram8553/ui-audit) | 1,052 lines, 30 finding codes. Walks every screen a signed-in seat can reach and judges contrast from screenshot pixels rather than the CSS cascade |
| [Fashionstore](https://github.com/Vikram8553/Fashionstore) | 106 commits of hand-written HTML, CSS and JavaScript |
| [fintrack-pro](https://github.com/Vikram8553/fintrack-pro) | personal finance tracker |

</details>

<details>
<summary>elsewhere, and how this page is made</summary>

Three years of this came from the other side of the counter: relationship manager in banking, then
banker and software developer at IDFC, where I wrote the tools my own desk needed. Now I build for a
startup. B.E. Computer Science, Rajarajeswari College of Engineering. Bengaluru, India.

[LinkedIn](https://www.linkedin.com/in/vikram-k-990021191/), or vikramkar0@gmail.com.

The panels are hand-written SVG in `assets/`, animated with CSS, no image service that can go away.
`tools/graph.js` regenerates the contribution grid from the GitHub calendar and
`.github/workflows/snake.yml` rebuilds the snake nightly. Every figure was counted out of the
repositories on 29 December 2026 and each one is a command output, not a recollection.

</details>
