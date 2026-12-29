## Hi, I'm Vikram

I build business software a company can actually run on: CRM and ERP systems, and
the storefronts that feed them. Most of what I write is product code that ships to
multiple customers, so the interesting parts live in private repositories.

### What I work on

**A configurable CRM / ERP product** — Laravel, Inertia, React, MySQL.

- Multi-tenant with a single permission catalog as the authority for what each seat can see and do.
- Order-to-cash end to end: enquiry, proforma invoice, dispatch, invoice, payments, and a money ledger that reconciles against the number the printed bill carries.
- An in-app flow builder so module fields and automations are configured by the customer instead of coded per install.
- White-label throughout: one codebase delivered under several brands, with seller identity scrubbed from documents and mail.

**A WooCommerce storefront for industrial power supplies** — child theme plus a
generated catalogue of 105 SKUs, with a headless browser harness that drives the
real pages for QA instead of trusting unit results.

**My own tooling** — a JS contract suite that pins the exact UI strings shipped to
customers, build gates that fail on `tsc --noEmit` and contract drift, and a source
guard that scans seeders before a release leaves the machine.

### How I work

- One blueprint file is the source of truth. Rulings get written back into it, not left in chat.
- Green tests are not proof. A change is done when it is seen working in a browser.
- Money paths get tested against what the document prints, not against what the form submitted.
- Customer documents, credentials and live data stay out of repositories.

### Stack

`PHP` `Laravel` `MySQL` `React` `Inertia` `TypeScript` `Vite` `PHPUnit` `Node`
`WordPress` `WooCommerce` `Git`

### Public work

- [Fashionstore](https://github.com/Vikram8553/Fashionstore) — storefront build, 106 commits in HTML, CSS and JavaScript.
- [fintrack-pro](https://github.com/Vikram8553/fintrack-pro) — personal finance tracker.

Client and product work sits in private repos; the contribution graph below is what
I was allowed to publish.
