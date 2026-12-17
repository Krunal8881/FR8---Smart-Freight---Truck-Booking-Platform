# FR8 Site, API, and Booking-Flow Audit & Build Plan

## Purpose

Audit the current FR8 freight and truck-booking experience, document how the
website and REST APIs behave today, identify inconsistencies and missing
requirements, and agree on an implementable scope before changing product
behavior.

**Technology context:** HTML, CSS, vanilla JavaScript ES modules, REST APIs, Figma.

## Build structure and technology

The current frontend follows this small, framework-free structure. Add feature
folders as their build steps are approved.

```text
FR8/
├── index.html
├── assets/
│   └── fr8-mark.svg
├── styles/
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   └── pages/
│       ├── home.css
│       ├── search.css
│       ├── booking.css
│       ├── partner.css
│       └── admin.css
├── scripts/
│   ├── config.js
│   ├── app.js
│   └── services/
│       └── mock-api.js
└── plan.md
```

| Concern | Recommended technology | Responsibility |
|---|---|---|
| Page structure | Semantic HTML5 | Accessible page landmarks, forms, links, and status messages |
| Styling | CSS; shared custom properties in `tokens.css` | Figma-aligned design tokens, responsive layouts, and reusable components |
| Client behavior | Vanilla JavaScript ES modules | `scripts/app.js` is the entry point; later features can be split into modules as approved |
| Navigation | Hash routes with role redirect guards | Direct role-dashboard paths and browser navigation; server authorization remains mandatory in production |
| API seam | One replaceable service module | `scripts/services/mock-api.js` mocks login, route search, booking/payment/cancellation, partner onboarding, fleet, job offers, trip milestones, earnings, partner verification, rate controls, booking oversight, and refund processing; replace its internals with REST calls when endpoints are provided |
| Rules and demo accounts | Central JavaScript config | `scripts/config.js` holds sample pricing, payment/cancellation values, booking statuses/transitions, roles, and public demo credentials |
| Design handoff | Figma | Approved screens, components, responsive breakpoints, and interaction states; the supplied template is treated as high-level inspiration, not copied |
| Verification | Browser checks for each approved step | Validate responsive design, demo role login, redirects, booking/payment, and Admin workflows |

Keep secrets and environment-specific API credentials out of browser code.
Client-side role checks are for presentation only; the REST API must enforce
authorization. The API/backend technology and deployment structure remain
unselected until the existing service and its ownership are reviewed.

## Current build phase

The user confirmed INR (Indian rupees) as the payment display currency on
2026-12-17. `scripts/config.js` now uses `INR`, and the Admin rate labels use
INR. Existing sample rate numbers have not been recalculated or approved as
commercial values. Dollar-denominated browser results recorded below are
historical tests from before this currency change. A browser smoke check after
the update showed ₹8,589.00 for the sample Northport → Riverton route, with a
₹2,576.70 demo advance and ₹6,012.30 balance; Admin rate labels showed INR.
This confirms display formatting only, not approved rates or payment policy.

The home page has now been expanded with shipment-focused copy, a four-step
journey overview, role-specific summaries, and a demo call to action. Its
full-width sticky navigation and footer have also been restyled for clearer
navigation and stronger branding. Two original local SVG illustrations add
animated freight and trip-visibility visuals; they are not copied from the Wix
reference. User-approved external footage and credited Indian freight photos
are described in the home-page media section below. The page makes no
live-tracking claim. Animations respect reduced-motion settings.

The user later selected the [Coolors palette](https://coolors.co/palette/03071e-370617-6a040f-9d0208-d00000-dc2f02-e85d04-f48c06-faa307-ffba08),
replacing the earlier palette: `#03071E`, `#370617`, `#6A040F`, `#9D0208`,
`#D00000`, `#DC2F02`, `#E85D04`, `#F48C06`, `#FAA307`, and `#FFBA08`.
Shared design tokens, page accents, branding, and original illustrations use
the updated colors with dark text on bright orange/yellow surfaces for
readability.

The user requested these sequential steps and asked to approve each before the
next begins:

1. Folder structure and shared design — **approved**.
2. Route search — **implemented, verified, and approved**.
3. Booking and demo payment — **implemented, verified, and approved**.
4. Transport partner flow — **implemented, verified, and approved**.
5. Admin panel — **implemented and browser-verified**.

The demo credentials and rule values in the browser are intentionally public
examples. They are not real authentication credentials, commercial prices, or
payment configuration.

## Audit status and evidence

The production FR8 site and API definitions were not provided. The user later
provided a Wix template URL as high-level visual inspiration; it is not the
production site, an API contract, or a Figma design. The starter currently in
this workspace is newly authored and does not verify production behavior. No
production prices, roles, status values, or redirects have been verified.

Record findings with evidence during the audit:

| Area | Evidence to collect | Current finding |
|---|---|---|
| Site and navigation | Page/route inventory, screenshots, links, forms, responsive behavior | Production site not supplied; Step 1 starter exists |
| REST APIs | OpenAPI/Postman collection or routes, request/response samples, auth requirements, error behavior | Not inspected: API definitions unavailable |
| Roles and permissions | Role definitions, protected pages/actions, API authorization checks | Unknown |
| Rate and payment rules | Rate calculation inputs, quote expiry, fees/taxes, payment lifecycle, refunds | Unknown |
| Booking lifecycle | Persisted status values, allowed transitions, actor responsible, notifications | Unknown |
| Redirects | Post-search, sign-in, booking, payment, cancellation, and error destinations | Unknown |
| Figma | Current approved flows and design states | No Figma file supplied; Wix template URL is inspiration only |

Do not treat the proposed flows below as implemented behavior or settled policy.
Use them as a baseline for comparing the current product and for resolving
decisions with the product owner.

## Goals and completion criteria

1. Trace the customer and transport-partner journeys from entry to completion,
   including empty, loading, validation, failure, and recovery states.
2. Map each visible page/action to its API operation, actor, data, and
   authorization rule.
3. Establish one documented source of truth for rates, payment timing, booking
   statuses, and redirects.
4. Record confirmed gaps separately from open product decisions and technical
   blockers.
5. Agree a prioritized build scope and measurable acceptance criteria before
   implementation.

The audit is ready for sign-off when every in-scope route and API operation is
accounted for, all booking/payment transitions have named owners and outcomes,
and every decision marked as blocking is resolved or explicitly deferred.

## Work plan

### 1. Collect and inventory

- Obtain the repository/site URL, the correct environment (development,
  staging, or production), API base URL and API documentation, test accounts
  for each role, and the relevant Figma file.
- Inventory all pages, client-side routes, navigation links, forms, dialogs,
  and redirects. Include direct URL entry, refresh, browser back, and mobile
  layouts.
- Inventory API operations called by the site. Capture method, path, purpose,
  authentication, request fields, response shape, errors, and owning service.
- Note external dependencies (identity provider, maps/geocoding, payment
  provider, notifications) without exposing credentials or sensitive customer
  data.
- Compare the live/current UI with Figma and document intentional deviations
  separately from defects.

### 2. Audit roles and access

Verify actual roles in both the interface and API. Candidate roles to check:

| Candidate role | Capabilities to verify |
|---|---|
| Guest | Search routes and view public information; determine whether quote details are public |
| Shipper/customer | Manage own search/quote/booking, payment, cancellation, and shipment details |
| Transport partner | Maintain company/profile and vehicle/availability information; respond to assigned work; update permitted trip milestones |
| Operations/admin | Review partners, resolve exceptions, manage bookings, and apply authorized adjustments |
| Support | View and assist with customer/partner issues within a defined permission boundary |

For each role, verify page access, API authorization, ownership boundaries,
unauthenticated behavior, forbidden-action behavior, and whether role changes
take effect without stale client state. Do not infer access from hidden UI
controls alone.

### 3. Audit route search and rate calculation

Trace the inputs from UI to API and back. Verify:

- Origin and destination entry, place resolution, ambiguous locations, and
  supported service areas.
- Pickup/delivery dates, date/time zone handling, lead-time limits, and
  unavailable dates.
- Cargo type, dimensions/weight, truck/body type, capacity constraints, and
  any special handling inputs.
- Search validation, empty results, partial API failures, retries, loading
  states, and preservation of search criteria when returning from another page.
- How estimates/quotes are distinguished from confirmed prices; currency,
  distance, base fare, per-distance or other components, surcharges, tax,
  discounts, minimums, and rounding.
- Quote expiry and whether changes to route, cargo, date, or truck invalidate
  an existing quote.
- Whether rates are returned by the API or calculated in the client. The
  authoritative total must be clearly identified and must not silently diverge
  between search, confirmation, and payment.

Capture representative test cases without real customer data: valid route,
unsupported route, no capacity, invalid dates, boundary cargo capacity,
expired quote, changed input, and rate/API error.

### 4. Audit payment and booking rules

Document actual provider and server behavior for:

- When payment is requested: before partner assignment, after partner
  acceptance, or at another agreed event.
- Payment method support, authorization versus capture, payment confirmation,
  duplicate submission/idempotency behavior, and provider callback/webhook
  reconciliation.
- Whether the customer sees a pending payment, confirmed charge, or estimate;
  what happens when payment is declined, times out, is duplicated, or succeeds
  while the browser loses its response.
- Cancellation windows, fees, refunds, partial refunds, failed refunds, and
  who may approve exceptions.
- Invoice/receipt generation, currency, tax presentation, and the source of
  truth for displayed amounts.

Payment status and booking status should be documented separately and joined
through explicit rules; a successful payment must not be presented as proof
that a partner accepted the booking.

### 5. Audit statuses, notifications, and redirects

Read status values from the API/backend rather than relying only on UI labels.
For every transition, record the initiating actor, preconditions, API operation,
side effects, notification, and recovery path.

Candidate booking lifecycle to validate against the current system:

`draft/search -> quote available -> booking requested -> partner decision ->
confirmed/assigned -> in progress -> completed`

Possible terminal or exceptional outcomes to verify:

`expired`, `rejected/unmatched`, `cancelled`, `payment failed`, `disputed`, or
`refunded`. These are examples, not required enum values. Identify whether the
existing system uses different states and map them rather than renaming them
without approval.

For each state, determine which customer and partner actions are enabled,
whether the state is reversible, and what happens when an API request is stale
or conflicts with another actor's update. Check that status changes are
server-authoritative and visible consistently after refresh or sign-in.

Build a redirect matrix for:

| Trigger | Destination/behavior to verify |
|---|---|
| Search submitted | Results with criteria preserved, including empty results |
| Sign-in required during booking | Authentication, then return to the intended booking step safely |
| Quote selected | Booking review with matching quote and cargo/route data |
| Booking submitted | Confirmation/pending state based on actual partner/payment rules |
| Payment succeeds | Server-confirmed booking/payment summary |
| Payment fails or is abandoned | Recoverable retry or booking-status view; no false success |
| Partner accepts/declines | Correct partner worklist and customer-visible status |
| Refresh/direct link | Authorized page or an explanatory fallback, not a broken route |
| Cancel/expire | Updated status and applicable refund/next action |
| Unknown route/API failure | Not-found or recoverable error state with preserved context where safe |

Verify browser back/forward behavior and prevent unintended duplicate
submissions. Redirects that return from authentication or a payment provider
must validate their destination and re-fetch authoritative state.

## Proposed end-to-end flows to compare with current behavior

### Customer route search and booking

1. Customer opens search (guest or signed-in access to be confirmed).
2. Enters origin, destination, pickup date, cargo details, and required truck
   constraints; client validation provides immediate feedback.
3. Site submits a search request and presents loading, validation, failure, or
   available options. Search criteria remain available when navigating back.
4. Customer selects an option and reviews route, service, estimated/confirmed
   rate breakdown, quote expiry, and key booking terms.
5. Customer signs in or registers if required; on return, the site restores
   their intended step and revalidates the quote.
6. Customer reviews final booking details and explicitly submits the request.
   The site prevents duplicate submission and displays the server-returned
   booking identifier and actual next state.
7. Payment occurs at the confirmed policy point. The site does not label the
   booking confirmed solely because the payment page returned successfully.
8. Customer sees a status page with next steps, receipt/payment state, contact
   or cancellation actions permitted by policy, and a durable route to revisit
   the booking.
9. On assignment, rejection, cancellation, or status change, the customer sees
   a refreshed server-authoritative state and receives the agreed notification.

### Transport-partner onboarding and fulfilment

1. Partner registers and provides required company, contact, operating-area,
   vehicle/capacity, and compliance details.
2. Partner sees submission status and outstanding requirements. Operations
   review/approval rules and permitted pre-approval actions are confirmed.
3. Approved partner maintains availability and reviews only eligible work
   offers or assigned bookings.
4. Partner reviews route, cargo constraints, schedule, payout/compensation
   terms, and response deadline before accepting or declining.
5. Server validates eligibility and competing assignments; partner receives a
   clear success or conflict outcome. The customer is updated only after the
   authoritative booking transition.
6. Partner updates only allowed fulfilment milestones and supplies required
   proof/details. Each update is timestamped and auditable.
7. Completion, payout, cancellation, and exception handling follow explicit
   operations/payment rules; partner sees status and a clear next action.

### Operations and exception handling

Operations reviews partner submissions, unmatched bookings, expired offers,
payment mismatches, cancellations/refunds, and disputed milestones through
explicitly permissioned actions. Each override has a reason, actor, timestamp,
and customer/partner communication rule. The audit must establish whether an
operations console currently exists before adding one to build scope.

## Initial gap register

These are audit questions and potential gaps, not findings about the current
implementation:

| ID | Potential gap / question | Priority | Decision or evidence needed |
|---|---|---:|---|
| G-01 | No source/site/API/Figma artifacts were available in this workspace | Blocker | Provide repository or site and API/Figma references |
| G-02 | Guest versus authenticated search and quote access is undefined | High | Confirm allowed actions before sign-in |
| G-03 | Role names, capabilities, and ownership boundaries are unverified | High | Confirm role matrix and admin/support scope |
| G-04 | Rate components, authority, quote expiry, and repricing behavior are unknown | Blocker | Provide pricing rules and API examples |
| G-05 | Payment trigger, authorization/capture, cancellation, and refund policy are unknown | Blocker | Product/finance decision and provider behavior |
| G-06 | Current booking/payment state machines and allowed transitions are unknown | Blocker | Backend enum/transition source and owner |
| G-07 | Partner vetting, matching, acceptance deadline, and payout rules are unknown | High | Confirm operational policy |
| G-08 | Redirect destinations and return-from-auth/payment behavior are unverified | High | Approve redirect matrix and deep-link requirements |
| G-09 | API error, retry, duplicate-submit, and conflict behavior is unverified | High | API contract and representative error responses |
| G-10 | Figma/current-site consistency and responsive/accessibility requirements are unknown | Medium | Approved Figma and target breakpoints/standards |
| G-11 | Notifications, receipts, and customer/partner status visibility are unknown | Medium | Confirm channels and required event messages |

## Decisions required before build sign-off

Resolve these with the product owner and relevant backend/operations/finance
owners; do not hard-code assumptions:

1. Which roles exist in the first release, and can guests search or view quotes?
2. What search fields are mandatory, what service/cargo constraints apply, and
   what is the unsupported-route experience?
3. What determines the displayed price, when is it binding, and how long is a
   quote valid?
4. Is a booking a request pending partner acceptance or an immediately
   confirmed reservation? What is the timeout/unmatched outcome?
5. When is payment authorized/captured? What are cancellation, fee, and refund
   rules? Which party is paid, and when?
6. What canonical booking and payment states are required, and who can trigger
   each transition?
7. What partner verification, availability, assignment, acceptance, and
   fulfilment milestones are required for launch?
8. Which redirect and notification behaviors are required, including
   authentication/payment returns and failures?
9. What is explicitly in the first build versus deferred (operations console,
   support tools, payouts, advanced pricing, and exception workflows)?

Record each decision, owner, and date in the decision log below. A decision is
not approved merely because this plan proposes an example flow.

## Proposed initial build scope (pending agreement)

Subject to audit evidence and decisions above, prioritize:

1. **P0 — Reliable search:** route/cargo/date input, validation, results and
   empty/error states, preserved criteria, API-integrated authoritative quote.
2. **P0 — Correct booking handoff:** review/confirmation, authentication return
   if required, duplicate-submit protection, server-authoritative state and
   recoverable failure handling.
3. **P0 — Payment correctness:** implement only the agreed payment timing,
   amount presentation, provider result reconciliation, and cancellation/refund
   path required for launch.
4. **P1 — Partner fulfilment:** only the approved onboarding/verification,
   offer response, assignment, and status-update functions needed for the
   launch model.
5. **P1 — Durable status and redirects:** customer/partner booking views,
   refresh/deep-link behavior, and approved notifications.
6. **Deferred unless explicitly approved:** new operational dashboards,
   sophisticated dispatch optimization, new payment providers, multi-currency,
   advanced promotions, or changes to existing policy.

Implementation should reuse the existing HTML/CSS/JavaScript conventions and
REST contracts where sound. Change API contracts only with backend agreement
and document compatibility/migration requirements.

## Acceptance criteria for implementation

- A customer can complete the agreed search and booking journey for a valid
  route; invalid input, no results, unavailable capacity, and API errors have
  clear recoverable outcomes.
- Search, quote review, booking summary, and payment use consistent
  server-authoritative values and clearly distinguish estimate, pending, and
  confirmed states.
- Refresh, direct navigation, sign-in return, payment return, and browser
  back/forward do not lose required context or produce false booking/payment
  success.
- Duplicate submissions and stale/conflicting partner responses cannot create
  duplicate bookings or contradictory assignments.
- Each role can perform only the approved actions, enforced by the API as well
  as the UI.
- Every implemented booking/payment transition has an explicit API outcome,
  user-visible message, and permitted next action.
- Layout and interaction match approved Figma at agreed breakpoints; keyboard,
  labels, focus, and error announcements are checked against the project's
  accessibility target.
- Automated tests cover the agreed high-risk search, booking, payment-return,
  role-access, and status-transition cases; staging acceptance is completed
  with non-production test accounts.

## Decision log

| Date | Decision | Owner | Status |
|---|---|---|---|
| 2026-12-17 | No current project source, live-site URL, API contract, or Figma reference was available in the workspace; audit findings remain unverified | Audit | Open: inputs required |
| 2026-12-17 | Earlier standalone search/booking simulation was replaced by the user's new sequential FR8 application scope | User | Superseded |
| 2026-12-17 | Build one approved step at a time, beginning with folder structure and shared design; use a single mock API service until real API docs are supplied | User | Current scope |
| 2026-12-17 | Step 1 approved; proceed with Step 2 route search | User | Approved |
| 2026-12-17 | Step 2 route search approved; proceed with Step 3 booking and demo payment | User | Approved |
| 2026-12-17 | Step 3 booking and demo payment approved; proceed with Step 4 transport partner flow | User | Approved |
| 2026-12-17 | Step 4 transport partner flow approved; proceed with Step 5 Admin panel | User | Approved |
| 2026-12-17 | Step 5 Admin operations implemented and browser-verified | Assistant | Complete |

## Step 1 implementation status

Implemented the responsive, navy-and-orange starter shell and shared design:

- `index.html` started as the public landing page, demo sign-in, and
  role-dashboard foundation; the customer and partner workspaces have since
  been extended with the later approved features.
- `styles/tokens.css`, `styles/base.css`, `styles/components.css`, and
  `styles/pages/home.css`, `search.css`, `booking.css`, `partner.css`, and `admin.css` define shared
  colors, layout, accessible controls, status badges, and responsive flows.
- `assets/fr8-mark.svg` is the original FR8 route mark.
- `scripts/config.js` centralizes sample rate inputs, payment split,
  cancellation rules, statuses/transitions, roles, and demo accounts.
- `scripts/services/mock-api.js` is the single replaceable service boundary;
  it now provides mock login/session, route search, booking/payment,
  cancellation, partner onboarding, fleet, job offers, trip milestones, and
  earnings using in-memory demo data.
- `scripts/app.js` is an ES-module entry point. Demo login redirects by role;
  direct dashboard access without the matching demo session returns to login.

The Figma/Wix URL was used only as a high-level visual reference; this is an
independently authored FR8 layout. The demo credentials are deliberately
visible and must never be reused in production. All authorization, rate
calculation, payment validation, and booking transition enforcement must run
on the server in a production build.

Browser checks passed for landing/login rendering, each of the three demo
logins, role-specific dashboard redirects, rejection of a mismatched dashboard
role, and a 390-pixel mobile viewport. ES modules load from the local file in
the available browser; a local HTTP server is still recommended for normal
development.

### Run Step 1

From the project root, run `py -m http.server 8000` in a terminal and open
`http://localhost:8000`. No package install or build step is required. If the
Python launcher is unavailable, VS Code Live Server can serve `index.html`.

## Step 2 implementation status

The Customer workspace includes responsive route search backed by the single
mock-service module:

- Search validates pickup/delivery, future pickup date, whole-number cargo
  weight, and truck preference before calling the service.
- The mock service supports the sample lanes Northport → Riverton (250 km) and
  Northport → Eastbay (10 km), with light/medium/heavy payload limits from
  `scripts/config.js`. Other routes return a clear empty state.
- Sample totals use the configured pricing rule:
  `max(baseFare + distanceKm × ratePerKm, minimumFare) + tolls + loadingCharges
  + tax`. Tax is currently applied to the pre-tax subtotal; all configured
  amounts are illustrative.
- Search results display truck capacity, distance, each price component, tax,
  and total. Loading, validation/error, empty, and success states are exposed
  to users; no booking is created at this stage.
- The UI displays only returned mock totals. A production API must independently
  validate route inputs, calculate prices, check truck capacity/availability,
  and enforce authorization on the server.

Browser checks passed for the sample result and total calculation, minimum-fare
sample lane, truck filtering, unsupported-lane empty state, over-capacity empty
state, fractional-weight validation, loading state, and mobile overflow.
The minimum-fare lane showed a $1,500 freight fare and a $2,026.50 estimated
total. The "Preview API error" control triggers a mock 503 response so the
service-error message can be reviewed. A pickup value containing HTML markup
rendered as text without creating an HTML element.

### Run Step 2

Use the same local server command as Step 1: from the project root run
`py -m http.server 8000`, then open `http://localhost:8000`. Sign in as the
Customer demo and choose either sample lane, or enter another route to see the
unsupported-lane empty state.
Use **Preview API error** to inspect service-failure handling.

## Step 3 implementation status

The Customer workspace now supports a complete demo-only booking and advance
payment flow:

- Select **Book this truck** on a route result, describe the cargo, and add
  optional handling instructions.
- The mock API revalidates the customer session, sample lane, date, cargo
  capacity, and truck choice, then recalculates the configured price instead of
  trusting the browser quote. It creates a `Draft` and moves it to `Payment
  pending`.
- The payment panel collects no card or bank details. It shows the configured
  30% advance and 70% balance, with explicit controls to simulate payment
  failure or success. Failure charges nothing and can be retried; success moves
  the booking to `Requested` and displays a confirmation.
- **My demo bookings** lists in-memory booking records. A customer can cancel
  before pickup; the mock service calculates the refundable advance before
  partner acceptance, applies the configured fee after acceptance/assignment,
  and rejects cancellation after pickup. Refunds remain pending until an
  Admin marks them processed in Step 5.
- Booking/payment hash routes are role-guarded. If a demo session expires
  during checkout, the login route is saved for the current page session and
  restored after the customer signs in again.
- Bookings and demo sessions are held in memory and reset on page reload. No
  real payment, refund, or backend persistence occurs.

Browser verification passed for the Northport → Riverton total ($8,589.00),
30% advance ($2,576.70), and 70% delivery balance ($6,012.30); a failed payment
and retry; successful confirmation to `Requested`; calculated pre-acceptance
refund pending review; the Northport → Eastbay minimum-fare
total ($2,026.50) and payment split; session-expiry login and return to the
same pending payment; unauthorized admin-route redirect; and mobile layout
without horizontal overflow. A cargo description containing an HTML event
handler rendered as text and created no injected DOM elements.

The mock service is only a replaceable frontend seam. In production, the
server/provider must own price and capacity checks, authentication and role
authorization, booking transitions, payment state reconciliation, idempotency,
refund calculation, and durable booking records. Browser code must never be
treated as proof of payment or authorization.

### Run Step 3

Run `py -m http.server 8000` from the project root and open
`http://localhost:8000`. Sign in with the Customer demo, choose a sample route,
select **Book this truck**, and enter a cargo description. Use
**Simulate payment failure** to test retry, or **Pay demo advance** to confirm
the request. The booking list includes a cancellation control for the current
demo states.

## Step 4 implementation status

The Transport Partner workspace now connects to customer bookings in the
in-memory mock service:

- The demo partner starts as a seeded, verified carrier with sample
  registration/insurance metadata, three trucks, and two drivers. Partners can
  add trucks and drivers, activate/deactivate available resources, and submit
  company changes with business-registration and insurance files. A valid
  submission changes the profile to `Pending verification` and pauses new
  offers until an Admin verifies the updated registration.
- New paid customer bookings are offered to the configured demo partner.
  Accepting moves a booking to `Accepted`; rejecting passes the offer to the
  next configured demo partner while the booking remains `Requested`.
- Accepted work must be assigned an active truck and driver with sufficient
  payload capacity before it can move through `Assigned`, `Picked up`, and
  `In transit`. The partner must select proof of delivery to move a trip to
  `Delivered`; the mock then marks the 70% delivery balance as received.
  Completing a delivered trip moves it to `Completed` and adds its gross demo
  value to partner earnings.
- The Customer booking list exposes the current status timeline, proof-of-
  delivery file reference, itemized demo invoice, and payment/refund totals as
  the partner updates a trip.
- Document and proof-of-delivery file selection validates type and size, but
  this frontend mock stores filename/type/size metadata only; it does not
  transmit or retain file bytes. Actual private uploads, malware scanning,
  verification decisions, payment settlement, and payout calculation require
  secure server services.

Browser verification passed for viewing two customer bookings as job offers,
rejecting one to the next partner, accepting the other, truck/driver
assignment, all trip milestones, proof-of-delivery recording, delivery-balance
settlement, completed-trip gross earnings ($8,589.00), and the updated
completed/payment state, status timeline, proof reference, and itemized invoice
in the Customer booking list. Truck and driver
registration passed; unsupported document type was rejected and valid
registration/insurance metadata moved the profile to `Pending verification`.
The pending profile correctly no longer receives new offers. Admin review is
now available in Step 5. Customer access
to the partner route redirected to the Customer dashboard, and the 375-pixel
mobile layout had no horizontal overflow.

### Run Step 4

Run `py -m http.server 8000` and open `http://localhost:8000`. First sign in as
the Customer and create a booking with a successful demo advance payment. Sign
out, sign in as the Transport Partner, accept the new job, assign a truck and
driver, update trip milestones, select a proof-of-delivery file, then complete
the trip to view gross earnings. The partner's seeded account is initially verified; submitting registration
changes moves it to pending review, which can be resolved in the Admin workspace.

## Step 5 implementation status

The Admin workspace provides:

- Partner verification for the seeded partner profile, with approve/reject
  actions for pending registration and document metadata.
- Editable sample base fare, per-kilometre rate, minimum fare, tolls, loading
  charges, and tax. Changes apply only to new searches/bookings; existing
  bookings retain their calculated price snapshots.
- Booking oversight for current in-memory bookings, including status and
  payment/refund state.
- Refund queue for eligible cancellations. The mock calculates the refund
  according to the existing cancellation rules and only marks it `Refunded`
  after Admin selects **Mark demo refund processed**.
- Role-protected mock service methods, validation for rate bounds and action
  preconditions, responsive Admin layout, and clear no-data states.

The Admin controls remain illustrative only. Approval decisions, pricing,
refund idempotency, audit logs, payment-provider reconciliation, persistence,
and server-side authorization must be implemented by the production API.
Demo data resets on page reload. Customer demo accounts can now be created
through the registration dialog; account recovery is not implemented. New
accounts are held in memory only and are not production authentication.

Browser verification passed for Admin login and role routing; partner
registration metadata moving to `Pending verification` and Admin approval;
sample rate update from $28/km to $30/km affecting a new search ($9,114.00 for
Northport → Riverton); booking/payment and pre-acceptance cancellation creating
a $2,734.20 pending refund; and post-acceptance cancellation applying the 10%
fee ($858.90) and leaving a $1,717.80 refund for Admin to process. Processing
cleared the queue; invalid rates were rejected; and the 360-pixel effective
mobile viewport had no horizontal overflow. Payment and refund actions remain
mock-only.

### Run Step 5

Run `py -m http.server 8000` from the project root and open
`http://localhost:8000`. Sign in as Admin to review partner state, edit sample
rates, and inspect bookings/refunds. To exercise verification, sign in as the
Transport Partner and submit updated registration details, then return to
Admin. To exercise a refund, create and pay for a Customer booking, cancel it
before pickup, then use Admin to process the pending demo refund. No real money
is transferred.

## Immediate next actions

1. Replace mock service internals with real REST endpoints once API
   documentation and safe test access are provided.
2. Confirm the sample rules in `scripts/config.js` before treating any values
   as product policy.

## Home page media update

The home page now adds a full-bleed truck-photo/video hero, responsive truck
type and service cards, step photos, a transport-partner feature, a controlled
video, and scroll-reveal effects. Existing copy, navigation, demo routes, and
mock API behavior are preserved. The hero video is not requested when reduced
motion or a recognized slow (2G/3G), save-data connection is active; an Indian
lorry photo remains as its visual fallback. The header and footer now span the
viewport while their content stays aligned to the page's centered content width.

The user approved externally hosted media. These are remote references, not
downloaded files in `assets/`; images are converted/resized by the images.weserv.nl
image proxy. The page includes source links and Creative Commons license
attributions. Remote host/proxy availability and transformed image sizes are
not controlled by this project. The video supplied by the user is used at 480p
for the looping hero, and at its supplied 1080p quality in the user-started
video player.

| Asset alias | Remote source / verified details |
| --- | --- |
| `hero-poster.jpg` | Alias for the Indian lorry photograph by shankar s. (CC BY 2.0). The poster is a remote Wikimedia image; no local JPG file is included. |
| `hero.mp4` | Alias for the user's Wix clip at 480p; 1,579,771 bytes, 11.07 seconds. Used as a remote hero source and remains under the requested 5 MB limit. |
| `home-explainer.mp4` | Same user-supplied Wix clip at 1080p; 7,583,302 bytes, 11.07 seconds. Loaded only when the visitor starts playback (`preload="none"`). |
| `mini-truck.webp` | Tata MiniAce in Bangalore by Mr Thinktank (CC BY 2.0); remote WebP derivative. |
| `pickup.webp` | User-selected OneLap Bolero pickup image; user confirmed reuse permission. Original is 1060 × 611; the page requests a 720 × 415 remote WebP derivative. |
| `container-truck.webp` | User-selected TradeIndia container truck image; user confirmed reuse permission. Original is 450 × 450; the page requests a 450 × 450 remote WebP derivative. |
| `trailer.jpg` | User-selected IndiaMART trailer truck image; user confirmed reuse permission. Original is 1055 × 500; the page uses the remote JPEG directly because the image proxy rejects this host. |
| `delivery-truck.webp` | Loaded truck in Kerala by Sakeeb Sabakka (CC BY 2.0); remote WebP derivative. |
| Partner feature photo | Loaded truck in Kerala by Sakeeb Sabakka (CC BY 2.0); remote WebP derivative. |

The aliases above are descriptive only: the page references Wikimedia, the
images.weserv.nl image proxy, and the Wix video CDN directly. No local media files were
created, so there are no asset-file sizes to report for the photos.

## Login and registration popups

Sign-in and registration open as native modal dialogs over the home page.
The dialog includes clear sign-in/create-account routes, a responsive layout,
demo-role shortcuts, a close button, Escape support, and a backdrop that
dismisses the dialog. Customer registration validates the form and duplicate
emails in the mock service, then opens the customer workspace. New accounts
and passwords exist only in page memory and disappear on reload; production
registration, password storage, sessions, and role authorization must be
implemented and enforced by the server.
