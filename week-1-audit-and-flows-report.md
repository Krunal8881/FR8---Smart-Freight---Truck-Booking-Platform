# Week 1 Audit and Flows Report

**Project:** FR8 – Smart Freight & Truck Booking Platform  
**Audit date:** 17 December 2026  
**Scope:** Local FR8 demo in this workspace  
**Inputs:** No production URL/screenshots, REST API documentation, or confirmed rate amounts/payment/refund rules were supplied. The user confirmed **INR (Indian rupees)** as the payment currency on 17 December 2026.

## 1. Executive summary

The workspace contains a responsive HTML/CSS site with vanilla JavaScript
modules. Its `mock-api.js` is an in-memory service, not a REST API. The demo
supports Customer search and booking, Transport Partner fleet and trip
workflows, and Admin partner verification, sample rates, booking oversight,
and demo refund processing.

No specific broken runtime feature was identified in the reviewed demo flows.
This is not a production-site audit: no production site, API contract, Figma
file, database, or payment provider was available. Most product rules in
`scripts/config.js` remain sample values and are **not confirmed business
policy**.

The user confirmed INR as the payment display currency. The demo configuration
and Admin labels now use INR; the existing numeric sample rates have not been
recalculated or approved. The current prototype does not implement Customer
self-registration, durable storage, real authentication/authorization, real
online payment/refunds, real file storage, or a lorry receipt (LR). The LR was
requested in an earlier full-stack brief; confirm its requirements before
implementation.

## 2. Current site review

Evidence reviewed: [index.html](./index.html), [app.js](./scripts/app.js),
[config.js](./scripts/config.js), [mock-api.js](./scripts/services/mock-api.js),
and the page styles under [styles/pages](./styles/pages).

| Page / area | Observed behavior | Review |
|---|---|---|
| Home | FR8 landing page, role descriptions, links to sign-in and platform preview | Working in the local demo |
| Login | Demo sign-in for Customer, Transport Partner, and Admin | Working with fixed public demo credentials; no Customer registration or password recovery |
| Customer search | Origin, destination, pickup date, weight, truck type; sample lanes and price breakdown | Working against two hard-coded lanes; not live route or availability search |
| Search results | Suitable sample truck types, estimated sample rates, empty and service-error states | Working in the demo; prices and capacity are not live |
| Booking and payment | Cargo details, price review, payment-pending stage, simulated payment failure/retry and success | Working as a simulation; no card details, processor, or real charge |
| Customer bookings | In-memory list, cancellation, status timeline, POD filename reference, itemized demo invoice | Working in the demo; data resets on reload; invoice is not a downloadable tax invoice |
| Partner workspace | Company/document metadata, trucks, drivers, offers, assignment, trip milestones, POD metadata, demo earnings | Working for the seeded partner; files are not uploaded or stored |
| Admin workspace | Partner approval/rejection, sample rate editing, booking list, processing calculated demo refunds | Working in the demo; one seeded partner profile and no real payment ledger |
| Customer registration | No registration page or flow | Missing |
| Lorry receipt | No LR generation, download, or LR record | Missing; requested previously, trigger/details need confirmation |

### UI and mobile findings

- The interface uses a navy/orange visual system, responsive CSS breakpoints,
  semantic form labels, status badges, and live status messages.
- Loading, empty, validation, and error states exist in the demo for the
  reviewed search, partner, and Admin flows.
- Previous browser smoke checks recorded no horizontal overflow at effective
  viewport widths of approximately 375px and 360px. This is not a full
  device/browser, keyboard, screen-reader, or accessibility audit.
- No production screenshots or Figma file were supplied, so visual parity
  with a current production site cannot be assessed.
- No reproducible broken interaction was found in the reviewed demo flows.
  Production behavior remains **Not assessed**.

## 3. API review

### REST endpoints

| Endpoint | Method | Purpose | Status |
|---|---|---|---|
| No HTTP endpoints supplied or implemented | — | No Express/REST server or API documentation is present in the current project | **Missing / Needs confirmation** |

The following are JavaScript methods in the browser-side mock service, not
REST endpoints. No HTTP paths, request/response contracts, server logs, or
provider responses are available to audit.

| Current mock operation | Purpose | Status |
|---|---|---|
| `login`, `getSession`, `logout` | Fixed demo accounts and one in-memory session | Working as a mock; real identity/JWT API missing |
| `searchRoutes` | Validate inputs and return sample lanes, trucks, and rates | Working as a mock; route/search API missing |
| `createBooking`, `payBooking`, `listBookings`, `cancelBooking` | Create, simulate payment, list, and cancel customer bookings | Working as a mock; booking/payment REST APIs missing |
| `getPartnerDashboard`, `savePartnerProfile`, fleet/driver operations | Read and update seeded partner, fleet, and driver data | Working as a mock; partner and upload APIs missing |
| `acceptPartnerJob`, `rejectPartnerJob`, `assignPartnerTrip`, trip status and POD operations | Change demo offers, assignments, milestones, and POD metadata | Working as a mock; dispatch/trip/document APIs missing |
| `getAdminDashboard`, `verifyPartner`, `updateAdminRates`, `processAdminRefund` | Read Admin demo data and change partner/rate/refund state | Working as a mock; Admin/payment/refund REST APIs missing |

**Conclusion:** No REST endpoint can be marked “working” or “broken” because
no REST API was supplied or called. Production endpoints are **Missing / Needs
confirmation**.

## 4. Roles and permissions

| Role | Current demo access | Expected production boundary |
|---|---|---|
| Guest | Home and demo login; search is inside the Customer dashboard | Whether guests may search/view quotes is **Needs confirmation** |
| Customer | Search sample routes; create/view own demo bookings; simulate payment; cancel when allowed; view tracking and demo invoice | Server must authorize ownership and validate price, payment, and every booking action; registration/recovery are missing |
| Transport Partner | Manage seeded company profile, fleet, and drivers; accept/reject offers; assign truck/driver; update trip status; record POD metadata; view demo earnings | Server must verify partner, enforce ownership/assignment, protect files, and authorize status changes |
| Admin | Review seeded partner profile; approve/reject pending verification; edit sample rates; view bookings; mark an eligible demo refund processed | Server must enforce Admin authorization, audit decisions/rate changes, and reconcile payment/refund actions |

The current role guard is browser code and the demo service checks its
in-memory session. Neither is production-grade access control. There is one
login-enabled partner account; the fallback partner used after rejection is
not a separate working partner workspace.

## 5. Rates and payment rules

The user confirmed the currency as **INR**. The prototype configuration and
Admin labels were changed from USD to INR; numeric sample values were left
unchanged. They must not be treated as approved rupee prices.

| Rule | Current demo behavior | Business status |
|---|---|---|
| Currency | INR (Indian rupees) | **Confirmed by user** |
| Price | `max(base fare + distance × rate per km, minimum fare) + tolls + loading charges + tax` | Formula is in the mock; commercial formula and tax basis need confirmation |
| Sample inputs | Base 750; 28/km; 1,500 minimum; tolls 180; loading 250; tax 5% | Demo numbers displayed in INR; amounts need confirmation |
| Tax basis | 5% of freight fare plus tolls and loading charges | Implemented sample calculation; Needs confirmation |
| Advance / balance | 30% at booking payment; 70% on delivery | Demo only; Needs confirmation |
| Payment success | Demo success records the advance and moves booking to `Requested` | No real online payment or provider confirmation |
| Payment failure | Demo failure charges nothing, leaves booking payment-pending, and permits retry | Real decline, timeout, retry, and duplicate-submit behavior need confirmation |
| Cancellation before partner accepts | Calculates refund of amount paid; refund remains `Pending review` until Admin marks it processed | Sample policy; Needs confirmation |
| Cancellation after accept/assignment | Applies a demo fee of 10% of total price; refund is `max(0, amount paid − fee)` and awaits Admin processing | Sample policy; Needs confirmation |
| Cancellation after pickup | Rejected by the mock | Sample policy; Needs confirmation |
| Rate edits | Admin changes affect subsequent searches/bookings; existing bookings keep price snapshots | Demo behavior; quote expiry/repricing policy needs confirmation |

The demo does not collect card data, call a payment provider, verify a payment
webhook, transfer a refund, or persist payment records.

## 6. Booking statuses

`Draft` exists briefly in the current mock although it is not in the supplied
status list. The table records the current demo transitions and actors; it does
not establish production policy.

| Status | Who changes it in the demo | Current next status(es) |
|---|---|---|
| Draft (extra internal state) | System, when a Customer submits booking details | Payment pending; Cancelled |
| Payment pending | System, after booking creation | Requested after simulated payment success; Cancelled |
| Requested | Customer payment-success action creates this state | Accepted by offered Partner; Cancelled |
| Accepted | Offered Partner accepts | Assigned; Cancelled |
| Assigned | Partner assigns an eligible truck and driver | Picked up; Cancelled |
| Picked up | Assigned Partner records pickup | In transit |
| In transit | Assigned Partner records departure | Delivered after valid POD metadata |
| Delivered | Partner submits valid POD metadata | Completed |
| Completed | Partner completes a delivered trip | No next status |
| Cancelled | Customer cancels before pickup, if allowed | No next status |

Additional observed rules:

- The mock rejects transitions not listed in `validBookingTransitions`.
- Pickup requires an assigned truck and driver; payload capacity and active
  resource checks are performed in the mock.
- POD is required to mark a trip delivered; delivery records the 70% demo
  balance as paid. Completion is a separate action.
- Partner rejection leaves the booking `Requested` and offers it to the next
  configured demo partner when available.
- Payment state is separate from booking status (for example `Failed`,
  `Refund pending`, or `Refunded`).
- Notifications, acceptance deadlines, reassignment when all partners reject,
  and production transition owners are **Needs confirmation**.

## 7. Redirects and session behavior

| Event | Current demo behavior | Gap / confirmation |
|---|---|---|
| Login succeeds | Redirects to the dashboard for the account role | Confirm intended post-login destinations for production |
| Login fails | Remains on login and shows an error | Real identity API and error contract missing |
| Logout | Clears demo session and returns to `#login` | Production token/session invalidation and cross-tab logout need definition |
| Direct dashboard without session | Redirects to login | Production redirect contract missing |
| Wrong role in dashboard URL | Redirects to the signed-in role's dashboard | Must also be enforced by server authorization |
| Login needed during booking | Saves Customer booking/payment/confirmation route in page memory and restores it after sign-in | Same-page memory only; refresh/new tab is not durable |
| Payment failure | Stays in payment stage and allows retry | No provider result or provider-return URL |
| Payment success | Shows confirmation at the Customer confirmation hash route | Demo only; provider webhook/return reconciliation missing |
| Session expires | Demo session lasts 30 minutes; sends user to login and remembers supported Customer flow route in page memory | Data/session are lost on page reload; real expiry and refresh-token policy missing |
| Unauthorized role route/action | Route guard redirects to the current role; mock service can return 401/403 | Client guard is not a security boundary; server must enforce access |

## 8. Flow diagrams

These diagrams describe the observed local demo, not production REST behavior.

### Route search

```mermaid
flowchart TD
  A([Open FR8]) --> B{Customer signed in?}
  B -- No --> C[Login]
  C --> D{Credentials valid?}
  D -- No --> C1[Show login error]
  C1 --> C
  D -- Yes --> E[Customer dashboard]
  B -- Yes --> E
  E --> F[Enter route, date, cargo weight, truck preference]
  F --> G{Inputs valid?}
  G -- No --> G1[Show field error]
  G1 --> F
  G -- Yes --> H[Call mock searchRoutes]
  H --> I{Mock service available?}
  I -- No --> I1[Show service error and retry]
  I1 --> H
  I -- Yes --> J{Sample lane exists?}
  J -- No --> J1[Show unsupported-lane empty state]
  J -- Yes --> K{Suitable truck?}
  K -- No --> K1[Show no matching truck]
  K -- Yes --> L[Show sample trucks and estimated prices]
  L --> M[Select a truck to start booking]
```

### Booking and payment

```mermaid
flowchart TD
  A[Select sample truck] --> B[Enter cargo details]
  B --> C{Details valid and lane still available?}
  C -- No --> C1[Show validation or stale-route error]
  C1 --> A
  C -- Yes --> D[Mock creates Draft then Payment pending]
  D --> E{Session valid?}
  E -- No --> E1[Login; restore supported route in same page session]
  E1 --> B
  E -- Yes --> F[Show sample price in INR and demo 30/70 split]
  F --> G{Demo payment result}
  G -- Failure --> G1[No charge; show failure and allow retry]
  G1 --> G
  G -- Success --> H[Record demo advance; status becomes Requested]
  H --> I[Show confirmation and add to booking history]
  I --> J{Customer cancels before pickup?}
  J -- No --> K[Track partner milestones]
  J -- Yes --> L[Calculate sample refund and cancellation fee]
  L --> M[Refund pending Admin processing]
  M --> N[Admin marks demo refund processed]
```

### Transport Partner: registration to proof of delivery

```mermaid
flowchart TD
  A[Partner signs in] --> B[Submit company details and document metadata]
  B --> C{Documents valid?}
  C -- No --> C1[Show validation error; partner corrects submission]
  C1 --> B
  C -- Yes --> D[Profile becomes Pending verification]
  D --> E{Admin decision}
  E -- Reject --> E1[Profile rejected; partner may resubmit]
  E1 --> B
  E -- Approve --> F[Profile Verified; offers available]
  F --> G{Open offer available?}
  G -- No --> G1[Show empty offers state]
  G1 --> G
  G -- Yes --> H{Partner response}
  H -- Reject --> I[Offer next configured demo partner]
  I --> G
  H -- Accept --> J[Booking becomes Accepted]
  J --> K[Assign active truck and driver]
  K --> L{Assignment valid and capacity sufficient?}
  L -- No --> L1[Show assignment error; choose available resources]
  L1 --> K
  L -- Yes --> M[Booking becomes Assigned]
  M --> N[Partner records Picked up]
  N --> O[Partner records In transit]
  O --> P[Upload/select POD metadata]
  P --> Q{POD type and size valid?}
  Q -- No --> Q1[Show upload validation error]
  Q1 --> P
  Q -- Yes --> R[Booking becomes Delivered; demo balance marked paid]
  R --> S[Partner completes trip]
  S --> T[Booking becomes Completed; demo earnings update]
```

The requested LR is not part of the current demo flow. Its exact generation
trigger and fields need confirmation.

## 9. Gap list

Priority is a proposed delivery priority, not a business decision. “Must” means
the product cannot safely launch as a real freight/payment service without
resolution.

| Gap | Current | Expected | Priority |
|---|---|---|---|
| Production site and API evidence | Only local prototype; no REST API docs | Audit actual environment and approved API contract | Must |
| Business rate/payment rules | INR confirmed; numerical rates and payment/refund behavior remain samples | Finance/product-approved amounts, fees, tax basis, and provider behavior | Must |
| Currency consistency | Prototype and Admin rate labels now display INR; browser smoke check passed | Confirm provider/accounting currency and production payment handling | Must |
| Server-side authorization and state validation | Browser mock only | Enforce role, ownership, price, payment, and status on server | Must |
| Persistence | Session, bookings, partner data, and rates reset on reload | Durable database and recovery behavior | Must |
| Online payments | UI simulation; no processor or webhook | Test-mode provider integration, reconciliation, failure and retry design | Must |
| Customer registration | Not available | Confirm whether self-registration is in release; implement if required | Must |
| Route coverage and quote requests | Two hard-coded lanes; instant sample rate only | Approved source of distance/availability and quote-request workflow | Must |
| Partner files | Filename/type/size metadata only | Secure upload, private storage, scanning, access control, retention | Must |
| Lorry receipt | No LR record or download | Earlier request asks for a unique downloadable LR after vehicle assignment; confirm fields, numbering, and exact trigger | Must |
| Multiple partner matching | One login-enabled partner; fallback partner is not a full workspace | Matching, response deadlines, exhaustion/reassignment behavior | Should |
| Admin payment operations | Booking payment summary and demo refund action; no provider ledger | Payment records, reconciliation, refund audit trail | Must |
| Tracking and notifications | In-page status timeline only | Confirm live tracking source and required notifications | Should |
| Responsive/accessibility coverage | CSS breakpoints and limited width smoke checks | Test full page set, keyboard use, assistive tech, and supported devices | Should |
| Advanced operations | No dispatch optimization, support console, or payout settlement | Define only if required for launch | Later |

## 10. Agreed build list, exclusions, and open questions

### Requested build scope

The user’s stated product scope includes Customer route search, rates, booking,
test-mode payment, tracking, and history; Partner registration, fleet, job
response, assignment, status, and POD; Admin verification, rates, bookings,
and payments; and a unique downloadable LR after assignment. The current demo
implements only illustrative front-end versions of some of these.

An earlier implementation brief requested a separate React/Context/Tailwind
client and Node/Express/REST/JWT/Mongo/Mongoose server, built in six approved
steps. This report’s Week 1 technology field names HTML/CSS/JavaScript/REST/Figma.
Confirm the target implementation stack before treating either description as
the agreed build architecture.

### Leave out until confirmed

- Do not connect real payments, issue real refunds, or use live credentials
  until the provider, test environment, and finance rules are approved.
- Do not present sample numeric rates, tax, advance split, cancellation fee, or
  sample lanes as commercial policy. INR is confirmed; amounts are not.
- Do not store uploaded documents in public/browser storage; production storage
  and retention requirements need approval.
- Do not claim a production API, Figma design, user-registration policy, or
  LR format exists until supplied or approved.

### Open questions

| Question | Status |
|---|---|
| Which implementation stack is the source of truth: the current HTML/CSS/JS brief or the earlier React/Node/Mongo brief? | Needs confirmation |
| What production site, environment, and user accounts should be audited? | Not supplied |
| What are the REST base URL, endpoint docs, auth rules, and error responses? | Not supplied |
| What are the approved INR fare amounts, tax basis, quote validity, and price-change rules? | Needs confirmation; only display formatting is verified |
| What are the approved advance/balance, payment capture, cancellation, refund, retry, and failure rules? | Needs confirmation |
| Can Guests search or request a quote? Is Customer self-registration required? | Needs confirmation |
| What route/distance source, truck categories, cargo limits, and quote-request outcomes are required? | Needs confirmation |
| Which partner documents are required, how are decisions appealed, and how are offers matched/reassigned? | Needs confirmation |
| Is the LR requirement still in scope? What fields, numbering scheme, download format, and assignment/confirmation trigger are required? | Needs confirmation |
| What notifications, tracking source, data retention, and supported mobile/accessibility standards apply? | Needs confirmation |
| Which Figma file is approved, and who signs off each flow? | Not supplied |

## 11. Figma screen list

No Figma file was supplied. These are screens to design and validate, not
existing Figma frames.

| Screen | Main elements |
|---|---|
| Public home | Value proposition, route-search entry, role explanation, sign-in/register entry |
| Login / registration | Email/password, validation, role-specific access, loading/failure states, return-to-flow behavior |
| Route search | Origin, destination, pickup date, cargo dimensions/weight, truck type, search and quote request actions |
| Search results / quote | Route summary, suitable truck cards, itemized INR price, quote validity if approved, empty/error/loading states |
| Booking details | Customer/cargo details, handling notes, route recap, price review, policy acknowledgment |
| Payment | INR amount due, provider test-mode UI, processing, failure/retry, success/return state |
| Booking confirmation | Booking reference, status, route, INR price/payment summary, next steps |
| Customer bookings / tracking | Booking list, status timeline, cancellation eligibility, payment history, POD and document links |
| Partner onboarding | Company details, document checklist/upload, review status, resubmission/error states |
| Partner operations | Job offers, accept/reject, trucks/drivers, assignment, trip statuses, POD upload, earnings |
| Lorry receipt | Unique LR number, booking/route/vehicle/partner/cargo details, issue state, download/print action |
| Admin operations | Partner verification queue, INR rate editor/history, booking/payment review, refund actions and audit details |
| Shared states | Unauthorized/expired session, not found, network error, empty results, loading, success, and mobile layouts |

## Sources and limitations

- Local prototype: [index.html](./index.html), [app.js](./scripts/app.js),
  [config.js](./scripts/config.js), [mock-api.js](./scripts/services/mock-api.js).
- The root [plan.md](./plan.md) records the staged demo history and verification notes.
- This report does not verify a production website, REST API, payment provider,
  database, Figma design, or unprovided business policy.
