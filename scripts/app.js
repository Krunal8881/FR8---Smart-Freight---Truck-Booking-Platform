import { APP_CONFIG, DEMO_ACCOUNTS } from "./config.js";
import { MockApiError, mockApi } from "./services/mock-api.js";

const views = {
  home: document.getElementById("home-view"),
  dashboard: document.getElementById("dashboard-view")
};

const authDialog = document.getElementById("auth-dialog");
const loginPanel = document.getElementById("auth-login-panel");
const registerPanel = document.getElementById("auth-register-panel");
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const authCloseButton = document.getElementById("auth-close");
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("login-submit");
const authMessage = document.getElementById("auth-message");
const registerForm = document.getElementById("register-form");
const registerNameInput = document.getElementById("register-name");
const registerEmailInput = document.getElementById("register-email");
const registerPasswordInput = document.getElementById("register-password");
const registerPasswordConfirmInput = document.getElementById("register-password-confirm");
const registerButton = document.getElementById("register-submit");
const registerMessage = document.getElementById("register-message");
const demoAccountList = document.getElementById("demo-account-list");
const dashboardTitle = document.getElementById("dashboard-title");
const dashboardRoleLabel = document.getElementById("dashboard-role-label");
const dashboardDescription = document.getElementById("dashboard-description");
const dashboardWelcomeLabel = document.getElementById("dashboard-welcome-label");
const dashboardWelcomeTitle = document.getElementById("dashboard-welcome-title");
const dashboardWelcomeCopy = document.getElementById("dashboard-welcome-copy");
const dashboardModules = document.getElementById("dashboard-modules");
const customerSearchWorkspace = document.getElementById("customer-search-workspace");
const routeSearchForm = document.getElementById("route-search-form");
const searchOriginInput = document.getElementById("search-origin");
const searchDestinationInput = document.getElementById("search-destination");
const searchPickupDateInput = document.getElementById("search-pickup-date");
const searchCargoWeightInput = document.getElementById("search-cargo-weight");
const searchTruckTypeInput = document.getElementById("search-truck-type");
const sampleRouteButton = document.getElementById("sample-route-button");
const shortSampleRouteButton = document.getElementById("short-sample-route-button");
const searchErrorSampleButton = document.getElementById("search-error-sample-button");
const routeSearchSubmit = document.getElementById("route-search-submit");
const searchMessage = document.getElementById("search-message");
const routeSearchResults = document.getElementById("route-search-results");
const searchResultsSummary = document.getElementById("search-results-summary");
const searchResultsCount = document.getElementById("search-results-count");
const searchResultsList = document.getElementById("search-results-list");
const bookingWorkspace = document.getElementById("booking-workspace");
const bookingFlowView = document.getElementById("booking-flow-view");
const bookingWorkspaceTitle = document.getElementById("booking-workspace-title");
const bookingWorkspaceCopy = document.getElementById("booking-workspace-copy");
const bookingDetailsForm = document.getElementById("booking-details-form");
const bookingRouteSummary = document.getElementById("booking-route-summary");
const bookingCargoDescription = document.getElementById("booking-cargo-description");
const bookingHandlingInstructions = document.getElementById("booking-handling-instructions");
const bookingPriceBreakdown = document.getElementById("booking-price-breakdown");
const bookingFormMessage = document.getElementById("booking-form-message");
const bookingSubmitButton = document.getElementById("booking-submit-button");
const bookingBackButton = document.getElementById("booking-back-button");
const bookingStatusBadge = document.getElementById("booking-status-badge");
const bookingPaymentPanel = document.getElementById("booking-payment-panel");
const paymentSummary = document.getElementById("payment-summary");
const paymentMessage = document.getElementById("payment-message");
const paymentSuccessButton = document.getElementById("payment-success-button");
const paymentFailureButton = document.getElementById("payment-failure-button");
const bookingConfirmationPanel = document.getElementById("booking-confirmation-panel");
const confirmationMessage = document.getElementById("confirmation-message");
const confirmationSummary = document.getElementById("confirmation-summary");
const confirmationSearchButton = document.getElementById("confirmation-search-button");
const confirmationBookingsButton = document.getElementById("confirmation-bookings-button");
const myBookingsCount = document.getElementById("my-bookings-count");
const myBookingsList = document.getElementById("my-bookings-list");
const myBookingsMessage = document.getElementById("my-bookings-message");
const partnerWorkspace = document.getElementById("partner-workspace");
const partnerVerificationBadge = document.getElementById("partner-verification-badge");
const partnerDashboardMessage = document.getElementById("partner-dashboard-message");
const partnerOpenJobCount = document.getElementById("partner-open-job-count");
const partnerActiveTripCount = document.getElementById("partner-active-trip-count");
const partnerActiveTruckCount = document.getElementById("partner-active-truck-count");
const partnerGrossEarnings = document.getElementById("partner-gross-earnings");
const partnerRegistrationForm = document.getElementById("partner-registration-form");
const partnerCompanyName = document.getElementById("partner-company-name");
const partnerRegistrationNumber = document.getElementById("partner-registration-number");
const partnerBusinessDocument = document.getElementById("partner-business-document");
const partnerInsuranceDocument = document.getElementById("partner-insurance-document");
const partnerRegistrationMessage = document.getElementById("partner-registration-message");
const partnerDocumentSummary = document.getElementById("partner-document-summary");
const partnerTrucksList = document.getElementById("partner-trucks-list");
const partnerTruckForm = document.getElementById("partner-truck-form");
const partnerTruckMessage = document.getElementById("partner-truck-message");
const partnerDriversList = document.getElementById("partner-drivers-list");
const partnerDriverForm = document.getElementById("partner-driver-form");
const partnerDriverMessage = document.getElementById("partner-driver-message");
const partnerJobsList = document.getElementById("partner-jobs-list");
const partnerTripsList = document.getElementById("partner-trips-list");
const partnerEarningsTotal = document.getElementById("partner-earnings-total");
const partnerEarningsList = document.getElementById("partner-earnings-list");
const partnerRefreshButton = document.getElementById("partner-refresh-button");
const adminWorkspace = document.getElementById("admin-workspace");
const adminDashboardMessage = document.getElementById("admin-dashboard-message");
const adminPendingPartners = document.getElementById("admin-pending-partners");
const adminBookingCount = document.getElementById("admin-booking-count");
const adminActiveBookingCount = document.getElementById("admin-active-booking-count");
const adminPendingRefundCount = document.getElementById("admin-pending-refund-count");
const adminPartnerStatus = document.getElementById("admin-partner-status");
const adminPartnerReview = document.getElementById("admin-partner-review");
const adminRatesForm = document.getElementById("admin-rates-form");
const adminRatesMessage = document.getElementById("admin-rates-message");
const adminRatesSubmit = document.getElementById("admin-rates-submit");
const adminBookingsList = document.getElementById("admin-bookings-list");
const adminRefundsList = document.getElementById("admin-refunds-list");
const logoutButton = document.getElementById("logout-button");
let sessionExpiryTimer = null;
let currentUser = null;
let selectedQuote = null;
let activeBooking = null;
let pendingReturnRoute = "";

function isCustomerFlowRoute(hash) {
  return /^#dashboard\/customer\/(?:booking|payment\/FR8-\d{5}|confirmation\/FR8-\d{5})$/.test(hash);
}

function rememberCustomerFlowRoute(hash) {
  if (isCustomerFlowRoute(hash)) {
    pendingReturnRoute = hash;
  }
}

const roleContent = {
  customer: {
    title: "Customer workspace",
    description: "Search sample lanes, confirm shipment details, and manage demo bookings.",
    modules: [
      ["TRACKING", "Shipment tracking", "Review recorded milestones inside each demo booking."],
      ["DOCUMENTS", "Demo invoices", "View itemized sample charges and payment history in My demo bookings."]
    ]
  },
  partner: {
    title: "Transport Partner workspace",
    description: "Manage company readiness, fleet resources, job offers, and delivery milestones.",
    modules: []
  },
  admin: {
    title: "Admin workspace",
    description: "Review partner readiness, rates, booking activity, and demo refund requests.",
    modules: []
  }
};

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function setAuthMessage(message, type) {
  authMessage.textContent = message;
  authMessage.className = "form-message" + (type ? " is-" + type : "");
}

function showView(name) {
  if (name === "login" || name === "register") {
    views.home.hidden = false;
    views.dashboard.hidden = true;
    loginPanel.hidden = name !== "login";
    registerPanel.hidden = name !== "register";
    if (name === "login") {
      loginTab.setAttribute("aria-current", "page");
      registerTab.removeAttribute("aria-current");
    } else {
      registerTab.setAttribute("aria-current", "page");
      loginTab.removeAttribute("aria-current");
    }
    authDialog.dataset.mode = name;
    if (!authDialog.open) {
      authDialog.showModal();
    }
    (name === "register" ? registerNameInput : emailInput).focus({ preventScroll: true });
    return;
  }

  if (authDialog.open) {
    authDialog.close();
  }
  views.home.hidden = name === "dashboard";
  views.dashboard.hidden = name !== "dashboard";
}

function updateNavigation(activePage) {
  document.querySelectorAll("[data-page-link]").forEach((link) => {
    if (link.getAttribute("data-page-link") === activePage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function renderDemoAccounts() {
  demoAccountList.replaceChildren();

  Object.entries(DEMO_ACCOUNTS).forEach(([role, account]) => {
    const article = createElement("article", "demo-account");
    const details = createElement("div");
    details.append(
      createElement("strong", "", APP_CONFIG.roles[role]),
      createElement("span", "", account.email),
      createElement("code", "", account.password)
    );

    const button = createElement("button", "demo-login-button", "Use demo →");
    button.type = "button";
    button.setAttribute("aria-label", "Sign in as demo " + APP_CONFIG.roles[role]);
    button.addEventListener("click", () => {
      emailInput.value = account.email;
      passwordInput.value = account.password;
      setAuthMessage("", "");
      signIn(account.email, account.password);
    });

    article.append(details, button);
    demoAccountList.append(article);
  });
}

function renderDashboard(user) {
  const content = roleContent[user.role];
  if (!content) {
    showLogin("This role is not available in the demo. Sign in with a listed account.");
    return;
  }

  dashboardTitle.textContent = content.title;
  dashboardRoleLabel.textContent = APP_CONFIG.roles[user.role].toUpperCase() + " WORKSPACE";
  dashboardDescription.textContent = content.description;
  currentUser = user;
  dashboardWelcomeLabel.textContent = user.role === "customer"
    ? "Step 3 · Booking and demo payment"
    : user.role === "partner" ? "Step 4 · Transport Partner flow" : "Step 5 · Admin operations";
  dashboardWelcomeTitle.textContent = "Welcome, " + user.name;
  dashboardWelcomeCopy.textContent = user.role === "customer"
    ? "Search the demo lane, reserve a truck, and preview the 30% advance payment. No real money is collected."
    : user.role === "partner"
      ? "Review demo job requests, maintain your fleet, and complete trip milestones with mock data."
      : "Manage partner verification, sample rates, booking oversight, and refund processing. No real payment or refund is made.";
  customerSearchWorkspace.hidden = user.role !== "customer";
  partnerWorkspace.hidden = user.role !== "partner";
  adminWorkspace.hidden = user.role !== "admin";
  if (user.role === "customer") {
    loadCustomerBookings();
  } else if (user.role === "partner") {
    loadPartnerDashboard();
  } else if (user.role === "admin") {
    loadAdminDashboard();
  }
  dashboardModules.replaceChildren();

  content.modules.forEach(([eyebrow, title, description]) => {
    const card = createElement("article", "dashboard-module");
    card.append(
      createElement("span", "", eyebrow),
      createElement("h3", "", title),
      createElement("p", "", description)
    );
    dashboardModules.append(card);
  });
}

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function setSearchMessage(message, type) {
  searchMessage.textContent = message;
  searchMessage.className = "form-message search-message" + (type ? " is-" + type : "");
}

function clearSearchValidation() {
  [
    searchOriginInput,
    searchDestinationInput,
    searchPickupDateInput,
    searchCargoWeightInput,
    searchTruckTypeInput
  ].forEach((input) => input.removeAttribute("aria-invalid"));

  if (searchMessage.classList.contains("is-error")) {
    setSearchMessage("", "");
  }
}

function showSearchError(message, input) {
  if (input) {
    input.setAttribute("aria-invalid", "true");
    input.focus();
  }
  routeSearchResults.hidden = true;
  setSearchMessage(message, "error");
}

function formatCurrency(value, currency) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

function formatPickupDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value + "T12:00:00"));
}

function addPriceLine(list, label, amount, currency, className) {
  const row = createElement("div", className || "");
  row.append(
    createElement("dt", "", label),
    createElement("dd", "", formatCurrency(amount, currency))
  );
  list.append(row);
}

function populatePriceBreakdown(list, price, totalLabel) {
  list.replaceChildren();
  addPriceLine(list, "Base fare", price.baseFare, price.currency);
  addPriceLine(
    list,
    "Distance · " + price.distanceKm + " km × " + formatCurrency(price.ratePerKm, price.currency),
    price.distanceCharge,
    price.currency
  );
  addPriceLine(
    list,
    price.minimumFareApplied ? "Minimum fare (applied)" : "Freight fare",
    price.freightFare,
    price.currency
  );
  addPriceLine(list, "Tolls", price.tolls, price.currency);
  addPriceLine(list, "Loading charges", price.loadingCharges, price.currency);
  addPriceLine(
    list,
    "Tax · " + new Intl.NumberFormat(undefined, { style: "percent" }).format(price.taxRate),
    price.tax,
    price.currency
  );
  addPriceLine(list, totalLabel || "Estimated total", price.total, price.currency, "price-total");
}

function renderTruckResult(truck, response) {
  const card = createElement("article", "search-result-card");
  const head = createElement("div", "truck-result-head");
  const heading = createElement("div");
  heading.append(
    createElement("h4", "", truck.truckLabel),
    createElement("p", "", "Maximum payload " + new Intl.NumberFormat().format(truck.maxPayloadKg) + " kg")
  );
  head.append(heading, createElement("span", "truck-icon", "↗"));

  const total = createElement("p", "quote-price", formatCurrency(truck.price.total, truck.price.currency));
  const caption = createElement("p", "quote-caption", "Illustrative demo total · no booking created");
  const breakdown = createElement("dl", "price-breakdown");
  populatePriceBreakdown(breakdown, truck.price);
  const bookButton = createElement("button", "button button-primary booking-select-button", "Book this truck");
  bookButton.type = "button";
  bookButton.addEventListener("click", () => startBooking(response, truck));

  card.append(head, total, caption, breakdown, bookButton);
  return card;
}

function renderSearchResults(response) {
  searchResultsList.replaceChildren();
  searchResultsSummary.textContent = response.distanceKm === null
    ? response.origin + " → " + response.destination + " · No sample lane configured"
    : response.origin + " → " + response.destination + " · " + response.distanceKm
      + " sample km · Pickup " + formatPickupDate(response.pickupDate);

  if (response.results.length === 0) {
    searchResultsCount.textContent = "No matches";
    const empty = createElement("div", "search-empty-state");
    empty.append(
      createElement("h4", "", response.distanceKm === null
        ? "That route isn't in the demo network yet"
        : "No truck matches this cargo and preference"),
      createElement("p", "", response.distanceKm === null
        ? "Try a sample lane: Northport → Riverton or Northport → Eastbay. Real route coverage will come from the connected API."
        : "Try a different truck preference or reduce the cargo weight."),
      createElement("button", "", "Use sample lane")
    );
    empty.querySelector("button").type = "button";
    empty.querySelector("button").addEventListener("click", fillSampleRoute);
    searchResultsList.append(empty);
  } else {
    searchResultsCount.textContent = response.results.length
      + (response.results.length === 1 ? " sample truck" : " sample trucks");
    response.results.forEach((truck) => {
      searchResultsList.append(renderTruckResult(truck, response));
    });
  }

  routeSearchResults.hidden = false;
}

function fillSampleRoute(destination) {
  searchOriginInput.value = "Northport";
  searchDestinationInput.value = destination || "Riverton";
  searchPickupDateInput.value = localDateString(new Date());
  searchCargoWeightInput.value = "850";
  searchTruckTypeInput.value = "any";
  clearSearchValidation();
  searchOriginInput.focus();
}

function addSummaryLine(list, label, value, className) {
  const row = createElement("div", className || "");
  row.append(createElement("dt", "", label), createElement("dd", "", value));
  list.append(row);
}

function setBookingMessage(message, type) {
  bookingFormMessage.textContent = message;
  bookingFormMessage.className = "form-message" + (type ? " is-" + type : "");
}

function setPaymentMessage(message, type) {
  paymentMessage.textContent = message;
  paymentMessage.className = "form-message" + (type ? " is-" + type : "");
}

function handleExpiredBookingSession(error) {
  if (!(error instanceof MockApiError) || error.status !== 401) {
    return false;
  }
  rememberCustomerFlowRoute(window.location.hash);
  showLogin(error.message);
  return true;
}

function setBookingStatus(status) {
  bookingStatusBadge.textContent = status;
  bookingStatusBadge.className = "status-badge";
  if (status === "Requested" || status === "Completed") {
    bookingStatusBadge.classList.add("is-ready");
  } else if (status === "Cancelled") {
    bookingStatusBadge.classList.add("is-error");
  } else {
    bookingStatusBadge.classList.add("is-pending");
  }
}

function updateBookingRoute(route) {
  const nextHash = route ? "#dashboard/customer/" + route : "#dashboard/customer";
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  }
}

function startBooking(response, truck) {
  selectedQuote = {
    origin: response.origin,
    destination: response.destination,
    pickupDate: response.pickupDate,
    cargoWeightKg: response.cargoWeightKg,
    distanceKm: response.distanceKm,
    truckType: truck.truckType,
    truckLabel: truck.truckLabel,
    price: truck.price
  };
  activeBooking = null;
  bookingDetailsForm.reset();
  setBookingMessage("", "");
  bookingRouteSummary.replaceChildren();
  bookingRouteSummary.append(
    createElement("strong", "", selectedQuote.origin + " → " + selectedQuote.destination),
    createElement("span", "", formatPickupDate(selectedQuote.pickupDate) + " · " + selectedQuote.distanceKm + " km"),
    createElement("span", "", selectedQuote.truckLabel + " · " + new Intl.NumberFormat().format(selectedQuote.cargoWeightKg) + " kg cargo")
  );
  populatePriceBreakdown(bookingPriceBreakdown, selectedQuote.price);
  bookingSubmitButton.disabled = false;
  bookingSubmitButton.innerHTML = 'Continue to payment <span aria-hidden="true">→</span>';
  bookingFlowView.hidden = false;
  bookingDetailsForm.hidden = false;
  bookingPaymentPanel.hidden = true;
  bookingConfirmationPanel.hidden = true;
  bookingWorkspaceTitle.textContent = "Complete shipment details";
  bookingWorkspaceCopy.textContent = "Confirm cargo details before continuing to the demo payment.";
  setBookingStatus("Draft");
  updateBookingRoute("booking");
  bookingCargoDescription.focus();
}

function showPaymentStage(booking, notice, noticeType) {
  activeBooking = booking;
  bookingFlowView.hidden = false;
  bookingDetailsForm.hidden = true;
  bookingPaymentPanel.hidden = false;
  bookingConfirmationPanel.hidden = true;
  bookingWorkspaceTitle.textContent = "Review and pay";
  bookingWorkspaceCopy.textContent = booking.origin + " → " + booking.destination + " · " + booking.id;
  setBookingStatus(booking.status);
  paymentSummary.replaceChildren();
  addSummaryLine(paymentSummary, "Booking total", formatCurrency(booking.payment.total, booking.price.currency));
  addSummaryLine(
    paymentSummary,
    "Advance due now · " + APP_CONFIG.payment.advancePercent + "%",
    formatCurrency(booking.payment.advanceDue, booking.price.currency)
  );
  addSummaryLine(
    paymentSummary,
    "Balance due on delivery · " + APP_CONFIG.payment.deliveryPercent + "%",
    formatCurrency(booking.payment.balanceDue, booking.price.currency)
  );
  addSummaryLine(paymentSummary, "Payment status", booking.payment.status);
  paymentSuccessButton.disabled = booking.status !== "Payment pending";
  paymentFailureButton.disabled = booking.status !== "Payment pending";
  paymentSuccessButton.textContent = booking.payment.status === "Failed" ? "Retry demo payment" : "Pay demo advance";
  setPaymentMessage(notice || "", noticeType || "");
  updateBookingRoute("payment/" + encodeURIComponent(booking.id));
}

function showBookingConfirmation(booking) {
  activeBooking = booking;
  bookingFlowView.hidden = false;
  bookingDetailsForm.hidden = true;
  bookingPaymentPanel.hidden = true;
  bookingConfirmationPanel.hidden = false;
  bookingWorkspaceTitle.textContent = "Request received";
  bookingWorkspaceCopy.textContent = "Your demo payment succeeded and your booking is awaiting a transport partner.";
  setBookingStatus(booking.status);
  confirmationMessage.textContent = "Booking " + booking.id + " is now Requested. No real payment was processed.";
  confirmationSummary.replaceChildren();
  addSummaryLine(confirmationSummary, "Route", booking.origin + " → " + booking.destination);
  addSummaryLine(confirmationSummary, "Truck", booking.truckLabel);
  addSummaryLine(confirmationSummary, "Total", formatCurrency(booking.payment.total, booking.price.currency));
  addSummaryLine(confirmationSummary, "Advance paid · " + APP_CONFIG.payment.advancePercent + "%", formatCurrency(booking.payment.amountPaid, booking.price.currency));
  addSummaryLine(confirmationSummary, "Balance due on delivery · " + APP_CONFIG.payment.deliveryPercent + "%", formatCurrency(booking.payment.balanceDue, booking.price.currency));
  updateBookingRoute("confirmation/" + encodeURIComponent(booking.id));
}

function bookingStatusClass(status) {
  if (status === "Requested" || status === "Completed") {
    return "is-ready";
  }
  if (status === "Cancelled") {
    return "is-error";
  }
  return "is-pending";
}

function formatStatusTimestamp(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Timestamp unavailable"
    : new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function renderBookingTrackingAndInvoice(booking) {
  const disclosure = createElement("details", "booking-details-disclosure");
  disclosure.append(createElement("summary", "", "Tracking & demo invoice"));

  const content = createElement("div", "booking-details-grid");
  const tracking = createElement("section", "booking-tracking");
  tracking.append(createElement("h4", "", "Shipment milestones"));
  const timeline = createElement("ol", "booking-timeline");
  booking.statusHistory.forEach((entry) => {
    const item = createElement("li", entry.status === booking.status ? "is-current" : "");
    const status = createElement("strong", "", entry.status);
    const time = createElement("time", "", formatStatusTimestamp(entry.changedAt));
    time.dateTime = entry.changedAt;
    item.append(status, time);
    timeline.append(item);
  });
  tracking.append(timeline);
  if (booking.proofOfDelivery) {
    tracking.append(createElement("p", "booking-pod-reference", "Proof of delivery: " + booking.proofOfDelivery.name));
  } else {
    tracking.append(createElement("p", "booking-pod-reference", "Proof of delivery has not been recorded."));
  }

  const invoice = createElement("section", "booking-invoice");
  invoice.append(
    createElement("h4", "", "Demo invoice · " + booking.id),
    createElement("p", "booking-invoice-note", "Illustrative breakdown only · not a tax document")
  );
  const breakdown = createElement("dl", "price-breakdown");
  populatePriceBreakdown(breakdown, booking.price, "Invoice total");
  const payments = createElement("dl", "booking-invoice-payments");
  addSummaryLine(payments, "Payment status", booking.payment.status);
  addSummaryLine(payments, "Amount paid", formatCurrency(booking.payment.amountPaid, booking.price.currency));
  addSummaryLine(payments, "Balance due", formatCurrency(booking.payment.balanceDue, booking.price.currency));
  if (booking.payment.refundAmount > 0) {
    addSummaryLine(payments, "Demo refund", formatCurrency(booking.payment.refundAmount, booking.price.currency));
    addSummaryLine(payments, "Refund status", booking.payment.refundStatus);
  }
  invoice.append(breakdown, payments);
  content.append(tracking, invoice);
  disclosure.append(content);
  return disclosure;
}

async function cancelCustomerBooking(bookingId, confirmButton, card) {
  confirmButton.disabled = true;
  try {
    const updatedBooking = await mockApi.cancelBooking(currentUser.id, bookingId);
    if (activeBooking && activeBooking.id === updatedBooking.id) {
      activeBooking = updatedBooking;
      bookingFlowView.hidden = true;
      updateBookingRoute("");
    }
    await loadCustomerBookings();
    myBookingsMessage.textContent = updatedBooking.payment.refundAmount > 0
      ? "Booking cancelled. Demo refund of " + formatCurrency(updatedBooking.payment.refundAmount, updatedBooking.price.currency)
        + " is awaiting admin processing."
      : "Booking cancelled. No payment had been collected.";
    myBookingsMessage.className = "form-message is-success";
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    myBookingsMessage.textContent = error instanceof MockApiError ? error.message : "The booking could not be cancelled. Try again.";
    myBookingsMessage.className = "form-message is-error";
  } finally {
    confirmButton.disabled = false;
    card.removeAttribute("aria-busy");
  }
}

function renderBookingCard(booking) {
  const card = createElement("article", "booking-list-card");
  const top = createElement("div", "booking-list-top");
  const route = createElement("div", "booking-list-route");
  route.append(
    createElement("strong", "", booking.origin + " → " + booking.destination),
    createElement("span", "", booking.id + " · " + formatPickupDate(booking.pickupDate))
  );
  top.append(route, createElement("span", "status-badge " + bookingStatusClass(booking.status), booking.status));
  const details = createElement("p", "booking-list-details", booking.truckLabel + " · " + new Intl.NumberFormat().format(booking.cargoWeightKg) + " kg · " + booking.cargoDescription);
  const payment = createElement("p", "booking-list-payment");
  if (booking.status === "Cancelled") {
    payment.textContent = booking.payment.refundAmount > 0
      ? "Refund " + formatCurrency(booking.payment.refundAmount, booking.price.currency)
        + " · " + booking.payment.refundStatus
      : "No payment collected";
  } else {
    payment.textContent = formatCurrency(booking.payment.total, booking.price.currency)
      + " total · " + formatCurrency(booking.payment.amountPaid, booking.price.currency)
      + " paid · " + formatCurrency(booking.payment.balanceDue, booking.price.currency) + " due on delivery";
  }
  card.append(top, details, payment);
  card.append(renderBookingTrackingAndInvoice(booking));

  if (booking.status !== "Cancelled"
    && (APP_CONFIG.validBookingTransitions[booking.status] || []).includes("Cancelled")) {
    const actions = createElement("div", "booking-list-actions");
    const cancelButton = createElement("button", "booking-cancel-button", "Cancel booking");
    cancelButton.type = "button";
    const confirmation = createElement("div", "booking-cancel-confirmation");
    confirmation.hidden = true;
    confirmation.append(
      createElement("span", "", "Confirm cancellation? " + (booking.status === "Accepted" || booking.status === "Assigned"
        ? APP_CONFIG.cancellation.feeAfterAcceptancePercent + "% fee may apply."
        : "Your demo advance will be fully refunded."))
    );
    const confirmButton = createElement("button", "button button-secondary", "Confirm cancellation");
    confirmButton.type = "button";
    const keepButton = createElement("button", "booking-keep-button", "Keep booking");
    keepButton.type = "button";
    cancelButton.addEventListener("click", () => {
      confirmation.hidden = false;
      cancelButton.hidden = true;
    });
    keepButton.addEventListener("click", () => {
      confirmation.hidden = true;
      cancelButton.hidden = false;
    });
    confirmButton.addEventListener("click", () => {
      card.setAttribute("aria-busy", "true");
      cancelCustomerBooking(booking.id, confirmButton, card);
    });
    confirmation.append(confirmButton, keepButton);
    actions.append(cancelButton, confirmation);
    card.append(actions);
  }
  return card;
}

async function loadCustomerBookings() {
  if (!currentUser || currentUser.role !== "customer") {
    return;
  }
  myBookingsMessage.textContent = "";
  myBookingsMessage.className = "form-message";
  try {
    const records = await mockApi.listBookings(currentUser.id);
    myBookingsList.replaceChildren();
    myBookingsCount.textContent = records.length + (records.length === 1 ? " booking" : " bookings");
    if (records.length === 0) {
      myBookingsList.append(createElement("div", "booking-list-empty", "Your demo bookings will appear here after you complete payment."));
      return;
    }
    records.forEach((booking) => myBookingsList.append(renderBookingCard(booking)));
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    myBookingsList.replaceChildren();
    myBookingsMessage.textContent = error instanceof MockApiError ? error.message : "Bookings are temporarily unavailable. Try again.";
    myBookingsMessage.className = "form-message is-error";
  }
}

function setPartnerMessage(element, message, type) {
  element.textContent = message;
  element.className = "form-message" + (type ? " is-" + type : "");
}

function partnerFileMetadata(input, type) {
  const file = input.files[0];
  if (!file) {
    return null;
  }
  return {
    type: type,
    name: file.name,
    sizeBytes: file.size,
    mimeType: file.type
  };
}

function formatFileSize(sizeBytes) {
  return sizeBytes < 1024 * 1024
    ? Math.max(1, Math.round(sizeBytes / 1024)) + " KB"
    : (sizeBytes / (1024 * 1024)).toFixed(1) + " MB";
}

function partnerStatusClass(status) {
  if (status === "Verified" || status === "Completed" || status === "Delivered") {
    return "is-ready";
  }
  if (status === "Rejected" || status === "Cancelled") {
    return "is-error";
  }
  return "is-pending";
}

function renderPartnerProfile(profile) {
  partnerVerificationBadge.textContent = profile.verificationStatus;
  partnerVerificationBadge.className = "status-badge " + partnerStatusClass(profile.verificationStatus);
  partnerCompanyName.value = profile.companyName;
  partnerRegistrationNumber.value = profile.registrationNumber;
  partnerDocumentSummary.replaceChildren();
  if (!profile.documents.length) {
    partnerDocumentSummary.textContent = "No supporting documents have been added.";
  } else {
    profile.documents.forEach((document) => {
      partnerDocumentSummary.append(
        createElement(
          "span",
          "partner-document-chip",
          document.type + ": " + document.name + " · " + formatFileSize(document.sizeBytes)
        )
      );
    });
  }
  partnerRegistrationForm.querySelector("button[type='submit']").textContent =
    profile.verificationStatus === "Verified" ? "Submit for verification" : "Resubmit documents";
}

function renderPartnerTrucks(trucks) {
  partnerTrucksList.replaceChildren();
  if (!trucks.length) {
    partnerTrucksList.append(createElement("p", "partner-empty-state", "Add your first truck to prepare for job assignments."));
    return;
  }
  trucks.forEach((truck) => {
    const row = createElement("article", "partner-resource-card");
    const details = createElement("div", "partner-resource-details");
    details.append(
      createElement("strong", "", truck.label),
      createElement("span", "", truck.plateNumber + " · " + truck.truckType + " · " + new Intl.NumberFormat().format(truck.capacityKg) + " kg")
    );
    const status = createElement("span", "status-badge " + (truck.active ? "is-ready" : "is-pending"), truck.active ? "Active" : "Inactive");
    const action = createElement("button", "partner-inline-button", truck.active ? "Deactivate" : "Activate");
    action.type = "button";
    action.addEventListener("click", () => togglePartnerResource(
      () => mockApi.setPartnerTruckActive(currentUser.id, truck.id, !truck.active),
      truck.active ? "Truck deactivated." : "Truck activated."
    ));
    row.append(details, status, action);
    partnerTrucksList.append(row);
  });
}

function renderPartnerDrivers(drivers) {
  partnerDriversList.replaceChildren();
  if (!drivers.length) {
    partnerDriversList.append(createElement("p", "partner-empty-state", "Add a driver before assigning trips."));
    return;
  }
  drivers.forEach((driver) => {
    const row = createElement("article", "partner-resource-card");
    const details = createElement("div", "partner-resource-details");
    details.append(
      createElement("strong", "", driver.name),
      createElement("span", "", driver.phone + " · License " + driver.licenseNumber)
    );
    const status = createElement("span", "status-badge " + (driver.active ? "is-ready" : "is-pending"), driver.active ? "Active" : "Inactive");
    const action = createElement("button", "partner-inline-button", driver.active ? "Deactivate" : "Activate");
    action.type = "button";
    action.addEventListener("click", () => togglePartnerResource(
      () => mockApi.setPartnerDriverActive(currentUser.id, driver.id, !driver.active),
      driver.active ? "Driver deactivated." : "Driver activated."
    ));
    row.append(details, status, action);
    partnerDriversList.append(row);
  });
}

function renderPartnerJobs(jobs, verified) {
  partnerJobsList.replaceChildren();
  if (!verified) {
    partnerJobsList.append(createElement("p", "partner-empty-state", "Job offers are paused until an admin verifies your company documents."));
    return;
  }
  if (!jobs.length) {
    partnerJobsList.append(createElement("p", "partner-empty-state", "No open offers. New customer bookings will appear here."));
    return;
  }
  jobs.forEach((booking) => {
    const card = createElement("article", "partner-record-card");
    const header = createElement("div", "partner-record-header");
    const details = createElement("div");
    details.append(
      createElement("strong", "", booking.origin + " → " + booking.destination),
      createElement("span", "", booking.id + " · " + formatPickupDate(booking.pickupDate))
    );
    header.append(details, createElement("span", "status-badge is-pending", booking.status));
    const description = createElement(
      "p",
      "partner-record-description",
      booking.cargoDescription + " · " + new Intl.NumberFormat().format(booking.cargoWeightKg)
        + " kg · " + booking.truckLabel
    );
    const price = createElement(
      "p",
      "partner-record-price",
      formatCurrency(booking.price.total, booking.price.currency) + " · " + booking.distanceKm + " km"
    );
    const actions = createElement("div", "partner-record-actions");
    const accept = createElement("button", "button button-primary", "Accept job");
    accept.type = "button";
    accept.addEventListener("click", () => respondToPartnerJob(booking.id, true));
    const reject = createElement("button", "button button-secondary", "Pass to next partner");
    reject.type = "button";
    reject.addEventListener("click", () => respondToPartnerJob(booking.id, false));
    actions.append(accept, reject);
    card.append(header, description, price, actions);
    partnerJobsList.append(card);
  });
}

function createPartnerSelect(label, options, selectedId) {
  const wrapper = createElement("label", "partner-select-field");
  wrapper.append(createElement("span", "", label));
  const select = createElement("select");
  select.required = true;
  const placeholder = createElement("option", "", "Choose " + label.toLocaleLowerCase());
  placeholder.value = "";
  select.append(placeholder);
  options.forEach((option) => {
    const element = createElement("option", "", option.label);
    element.value = option.id;
    if (option.id === selectedId) {
      element.selected = true;
    }
    select.append(element);
  });
  wrapper.append(select);
  return { wrapper: wrapper, select: select };
}

function renderPartnerTrip(booking, data) {
  const card = createElement("article", "partner-record-card");
  const header = createElement("div", "partner-record-header");
  const details = createElement("div");
  details.append(
    createElement("strong", "", booking.origin + " → " + booking.destination),
    createElement("span", "", booking.id + " · " + formatPickupDate(booking.pickupDate))
  );
  header.append(details, createElement("span", "status-badge " + partnerStatusClass(booking.status), booking.status));
  card.append(
    header,
    createElement("p", "partner-record-description", booking.cargoDescription + " · " + booking.cargoWeightKg + " kg · " + booking.customerName)
  );

  if (booking.status === "Accepted") {
    const otherActiveTrips = data.trips.filter((trip) => trip.id !== booking.id);
    const busyTruckIds = new Set(otherActiveTrips.map((trip) => trip.assignedTruckId).filter(Boolean));
    const busyDriverIds = new Set(otherActiveTrips.map((trip) => trip.assignedDriverId).filter(Boolean));
    const availableTrucks = data.trucks.filter(function (truck) {
      return truck.active && truck.capacityKg >= booking.cargoWeightKg && !busyTruckIds.has(truck.id);
    }).map(function (truck) {
      return { id: truck.id, label: truck.label + " · " + truck.plateNumber + " · " + truck.capacityKg + " kg" };
    });
    const availableDrivers = data.drivers.filter(function (driver) {
      return driver.active && !busyDriverIds.has(driver.id);
    }).map(function (driver) {
      return { id: driver.id, label: driver.name + " · " + driver.licenseNumber };
    });
    const assignmentForm = createElement("form", "partner-assignment-form");
    assignmentForm.noValidate = true;
    const truckControl = createPartnerSelect("Truck", availableTrucks, booking.assignedTruckId);
    const driverControl = createPartnerSelect("Driver", availableDrivers, booking.assignedDriverId);
    const message = createElement("p", "form-message");
    message.setAttribute("role", "status");
    const assignButton = createElement("button", "button button-primary", "Assign truck & driver");
    assignButton.type = "submit";
    assignmentForm.append(truckControl.wrapper, driverControl.wrapper, message, assignButton);
    assignmentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!truckControl.select.value || !driverControl.select.value) {
        message.textContent = "Choose an active truck and driver.";
        message.className = "form-message is-error";
        return;
      }
      assignPartnerTrip(booking.id, truckControl.select.value, driverControl.select.value, assignButton, message);
    });
    card.append(assignmentForm);
    return card;
  }

  if (booking.assignedTruckId) {
    const truck = data.trucks.find((item) => item.id === booking.assignedTruckId);
    const driver = data.drivers.find((item) => item.id === booking.assignedDriverId);
    card.append(createElement(
      "p",
      "partner-record-assignment",
      (truck ? truck.label : "Truck") + " · " + (driver ? driver.name : "Driver")
    ));
  }

  if (booking.status === "In transit") {
    const podForm = createElement("form", "partner-pod-form");
    podForm.noValidate = true;
    const label = createElement("label", "partner-select-field");
    label.append(createElement("span", "", "Proof of delivery · PDF/JPG/PNG, up to 5 MB"));
    const fileInput = createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png";
    fileInput.required = true;
    label.append(fileInput);
    const message = createElement("p", "form-message");
    message.setAttribute("role", "status");
    const submit = createElement("button", "button button-primary", "Record proof & mark delivered");
    submit.type = "submit";
    podForm.append(label, message, submit);
    podForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const file = fileInput.files[0];
      if (!file) {
        message.textContent = "Choose a proof-of-delivery file.";
        message.className = "form-message is-error";
        fileInput.focus();
        return;
      }
      submitProofOfDelivery(booking.id, fileInput, submit, message);
    });
    card.append(podForm);
  } else if (booking.status === "Delivered") {
    if (booking.proofOfDelivery) {
      card.append(createElement("p", "partner-record-assignment", "Proof uploaded: " + booking.proofOfDelivery.name));
    }
    const completeButton = createElement("button", "button button-primary", "Complete trip");
    completeButton.type = "button";
    completeButton.addEventListener("click", () => completePartnerJob(booking.id, completeButton));
    card.append(completeButton);
  } else if (booking.status === "Assigned" || booking.status === "Picked up") {
    const nextStatus = booking.status === "Assigned" ? "Picked up" : "In transit";
    const button = createElement("button", "button button-primary", "Mark " + nextStatus.toLocaleLowerCase());
    button.type = "button";
    button.addEventListener("click", () => updatePartnerTrip(booking.id, nextStatus, button));
    card.append(button);
  }
  return card;
}

function renderPartnerDashboard(data) {
  renderPartnerProfile(data.profile);
  renderPartnerTrucks(data.trucks);
  renderPartnerDrivers(data.drivers);
  renderPartnerJobs(data.jobRequests, data.profile.verificationStatus === "Verified");
  partnerTripsList.replaceChildren();
  if (!data.trips.length) {
    partnerTripsList.append(createElement("p", "partner-empty-state", "Accepted jobs and assigned trips will appear here."));
  } else {
    data.trips.forEach((booking) => partnerTripsList.append(renderPartnerTrip(booking, data)));
  }
  partnerEarningsList.replaceChildren();
  partnerEarningsTotal.textContent = formatCurrency(data.earnings.grossTotal, APP_CONFIG.pricing.currency) + " gross";
  if (!data.earnings.completedTrips.length) {
    partnerEarningsList.append(createElement("p", "partner-empty-state", "Completed demo trip values will appear here."));
  } else {
    data.earnings.completedTrips.forEach((booking) => {
      const row = createElement("article", "partner-resource-card");
      row.append(
        createElement("div", "partner-resource-details", booking.origin + " → " + booking.destination),
        createElement("span", "status-badge is-ready", formatCurrency(booking.price.total, booking.price.currency))
      );
      partnerEarningsList.append(row);
    });
  }
  partnerOpenJobCount.textContent = String(data.jobRequests.length);
  partnerActiveTripCount.textContent = String(data.trips.length);
  partnerActiveTruckCount.textContent = String(data.trucks.filter((truck) => truck.active).length);
  partnerGrossEarnings.textContent = formatCurrency(data.earnings.grossTotal, APP_CONFIG.pricing.currency);
}

async function loadPartnerDashboard() {
  if (!currentUser || currentUser.role !== "partner") {
    return;
  }
  setPartnerMessage(partnerDashboardMessage, "Loading partner workspace…", "");
  try {
    const data = await mockApi.getPartnerDashboard(currentUser.id);
    renderPartnerDashboard(data);
    setPartnerMessage(partnerDashboardMessage, "", "");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      partnerDashboardMessage,
      error instanceof MockApiError ? error.message : "Partner data is temporarily unavailable. Try again.",
      "error"
    );
  }
}

function adminStatusClass(status) {
  if (status === "Verified" || status === "Processed") {
    return "is-ready";
  }
  if (status === "Rejected") {
    return "is-error";
  }
  return "is-pending";
}

function renderAdminPartner(profile) {
  adminPartnerStatus.textContent = profile.verificationStatus;
  adminPartnerStatus.className = "status-badge " + adminStatusClass(profile.verificationStatus);
  adminPartnerReview.replaceChildren();

  const card = createElement("article", "admin-record-card");
  const head = createElement("div", "admin-record-head");
  const company = createElement("div");
  company.append(
    createElement("strong", "", profile.companyName),
    createElement("span", "", "Registration ID · " + profile.registrationNumber)
  );
  head.append(company);
  card.append(head);

  if (profile.documents.length) {
    profile.documents.forEach((document) => {
      card.append(createElement(
        "span",
        "admin-inline-document",
        document.type + " · " + document.name + " · " + document.mimeType
      ));
    });
  } else {
    card.append(createElement("p", "admin-record-copy", "No supporting documents have been submitted."));
  }

  if (profile.verificationStatus === "Pending verification") {
    card.append(createElement("p", "admin-record-copy", "Review the submitted metadata before approving partner access."));
    const actions = createElement("div", "admin-record-actions");
    const approveButton = createElement("button", "button button-primary", "Approve partner");
    const rejectButton = createElement("button", "button button-secondary", "Reject application");
    approveButton.type = "button";
    rejectButton.type = "button";
    approveButton.addEventListener("click", () => decidePartnerVerification("Verified", approveButton));
    rejectButton.addEventListener("click", () => decidePartnerVerification("Rejected", rejectButton));
    actions.append(approveButton, rejectButton);
    card.append(actions);
  } else {
    card.append(createElement(
      "p",
      "admin-record-copy",
      profile.verificationStatus === "Verified"
        ? "This partner can receive new demo job offers."
        : "This partner cannot receive offers. They may submit updated documents for another review."
    ));
  }
  adminPartnerReview.append(card);
}

function renderAdminBookings(bookings) {
  adminBookingsList.replaceChildren();
  if (!bookings.length) {
    adminBookingsList.append(createElement("p", "admin-empty-state", "No bookings have been created in this demo session."));
    return;
  }
  bookings.forEach((booking) => {
    const card = createElement("article", "admin-record-card");
    const head = createElement("div", "admin-record-head");
    const details = createElement("div");
    details.append(
      createElement("strong", "", booking.origin + " → " + booking.destination),
      createElement("span", "", booking.id + " · " + booking.customerName + " · " + formatPickupDate(booking.pickupDate))
    );
    head.append(details, createElement("span", "status-badge " + bookingStatusClass(booking.status), booking.status));
    card.append(
      head,
      createElement(
        "p",
        "admin-record-copy",
        formatCurrency(booking.payment.total, booking.price.currency)
          + " total · " + booking.payment.status + " · " + booking.payment.refundStatus
      )
    );
    adminBookingsList.append(card);
  });
}

function renderAdminRefunds(refunds) {
  adminRefundsList.replaceChildren();
  if (!refunds.length) {
    adminRefundsList.append(createElement("p", "admin-empty-state", "No eligible refunds are waiting for processing."));
    return;
  }
  refunds.forEach((booking) => {
    const card = createElement("article", "admin-record-card");
    const head = createElement("div", "admin-record-head");
    const details = createElement("div");
    details.append(
      createElement("strong", "", booking.origin + " → " + booking.destination),
      createElement("span", "", booking.id + " · " + booking.customerName)
    );
    head.append(details, createElement("span", "status-badge is-pending", booking.payment.refundStatus));
    const button = createElement("button", "button button-primary", "Mark demo refund processed");
    button.type = "button";
    button.addEventListener("click", () => processAdminRefund(booking.id, button));
    card.append(
      head,
      createElement(
        "p",
        "admin-record-copy",
        "Refund " + formatCurrency(booking.payment.refundAmount, booking.price.currency)
          + " · Cancellation fee " + formatCurrency(booking.payment.cancellationFee, booking.price.currency)
      ),
      button
    );
    adminRefundsList.append(card);
  });
}

function renderAdminDashboard(data) {
  renderAdminPartner(data.profile);
  renderAdminBookings(data.bookings);
  renderAdminRefunds(data.refundRequests);
  adminRatesForm.elements.namedItem("baseFare").value = String(data.rates.baseFare);
  adminRatesForm.elements.namedItem("ratePerKm").value = String(data.rates.ratePerKm);
  adminRatesForm.elements.namedItem("minimumFare").value = String(data.rates.minimumFare);
  adminRatesForm.elements.namedItem("tolls").value = String(data.rates.tolls);
  adminRatesForm.elements.namedItem("loadingCharges").value = String(data.rates.loadingCharges);
  adminRatesForm.elements.namedItem("taxRatePercent").value = String(data.rates.taxRate * 100);
  adminPendingPartners.textContent = String(data.profile.verificationStatus === "Pending verification" ? 1 : 0);
  adminBookingCount.textContent = String(data.bookings.length);
  adminActiveBookingCount.textContent = String(data.bookings.filter((booking) => (
    booking.status !== "Completed" && booking.status !== "Cancelled"
  )).length);
  adminPendingRefundCount.textContent = String(data.refundRequests.length);
}

async function loadAdminDashboard() {
  if (!currentUser || currentUser.role !== "admin") {
    return;
  }
  setPartnerMessage(adminDashboardMessage, "Loading admin operations…", "");
  try {
    const data = await mockApi.getAdminDashboard(currentUser.id);
    renderAdminDashboard(data);
    setPartnerMessage(adminDashboardMessage, "", "");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      adminDashboardMessage,
      error instanceof MockApiError ? error.message : "Admin data is temporarily unavailable. Try again.",
      "error"
    );
  }
}

async function decidePartnerVerification(decision, button) {
  button.disabled = true;
  try {
    await mockApi.verifyPartner(currentUser.id, decision);
    await loadAdminDashboard();
    setPartnerMessage(
      adminDashboardMessage,
      decision === "Verified" ? "Partner approved. New eligible job offers can be received." : "Partner application rejected.",
      "success"
    );
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      adminDashboardMessage,
      error instanceof MockApiError ? error.message : "The partner decision could not be saved.",
      "error"
    );
  } finally {
    button.disabled = false;
  }
}

async function processAdminRefund(bookingId, button) {
  button.disabled = true;
  try {
    await mockApi.processAdminRefund(currentUser.id, bookingId);
    await loadAdminDashboard();
    setPartnerMessage(adminDashboardMessage, "Demo refund marked processed. No money was transferred.", "success");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      adminDashboardMessage,
      error instanceof MockApiError ? error.message : "The refund could not be processed.",
      "error"
    );
  } finally {
    button.disabled = false;
  }
}

async function saveAdminRates(event) {
  event.preventDefault();
  if (!adminRatesForm.reportValidity()) {
    return;
  }
  const values = new FormData(adminRatesForm);
  adminRatesSubmit.disabled = true;
  setPartnerMessage(adminRatesMessage, "Validating sample rates…", "");
  try {
    const rates = await mockApi.updateAdminRates(currentUser.id, {
      baseFare: Number(values.get("baseFare")),
      ratePerKm: Number(values.get("ratePerKm")),
      minimumFare: Number(values.get("minimumFare")),
      tolls: Number(values.get("tolls")),
      loadingCharges: Number(values.get("loadingCharges")),
      taxRate: Number(values.get("taxRatePercent")) / 100
    });
    adminRatesForm.elements.namedItem("taxRatePercent").value = String(rates.taxRate * 100);
    setPartnerMessage(adminRatesMessage, "Sample rates saved for future route searches and bookings.", "success");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      adminRatesMessage,
      error instanceof MockApiError ? error.message : "The sample rates could not be saved.",
      "error"
    );
  } finally {
    adminRatesSubmit.disabled = false;
  }
}

async function togglePartnerResource(action, successMessage) {
  try {
    await action();
    await loadPartnerDashboard();
    setPartnerMessage(partnerDashboardMessage, successMessage, "success");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      partnerDashboardMessage,
      error instanceof MockApiError ? error.message : "The fleet update could not be saved.",
      "error"
    );
  }
}

async function respondToPartnerJob(bookingId, accepted) {
  try {
    if (accepted) {
      await mockApi.acceptPartnerJob(currentUser.id, bookingId);
      await loadPartnerDashboard();
      setPartnerMessage(partnerDashboardMessage, "Job accepted. Assign an active truck and driver to start the trip.", "success");
    } else {
      const result = await mockApi.rejectPartnerJob(currentUser.id, bookingId);
      await loadPartnerDashboard();
      setPartnerMessage(
        partnerDashboardMessage,
        result.offeredToAnother ? "Offer passed to the next eligible demo partner." : "Offer declined; no other demo partner is available.",
        "success"
      );
    }
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      partnerDashboardMessage,
      error instanceof MockApiError ? error.message : "The job response could not be recorded.",
      "error"
    );
  }
}

async function assignPartnerTrip(bookingId, truckId, driverId, button, message) {
  button.disabled = true;
  try {
    await mockApi.assignPartnerTrip(currentUser.id, bookingId, truckId, driverId);
    await loadPartnerDashboard();
    setPartnerMessage(partnerDashboardMessage, "Truck and driver assigned. The trip is ready for pickup.", "success");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    message.textContent = error instanceof MockApiError ? error.message : "The trip assignment could not be saved.";
    message.className = "form-message is-error";
  } finally {
    button.disabled = false;
  }
}

async function updatePartnerTrip(bookingId, nextStatus, button) {
  button.disabled = true;
  try {
    await mockApi.updatePartnerTripStatus(currentUser.id, bookingId, nextStatus);
    await loadPartnerDashboard();
    setPartnerMessage(partnerDashboardMessage, "Trip status updated to " + nextStatus + ".", "success");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      partnerDashboardMessage,
      error instanceof MockApiError ? error.message : "The trip status could not be updated.",
      "error"
    );
  } finally {
    button.disabled = false;
  }
}

async function submitProofOfDelivery(bookingId, fileInput, button, message) {
  button.disabled = true;
  try {
    const document = partnerFileMetadata(fileInput, "Proof of delivery");
    const booking = await mockApi.deliverPartnerTrip(currentUser.id, bookingId, document);
    await loadPartnerDashboard();
    setPartnerMessage(
      partnerDashboardMessage,
      "Proof of delivery saved. The remaining " + APP_CONFIG.payment.deliveryPercent
        + "% demo balance was marked received on delivery for " + booking.id + ".",
      "success"
    );
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    message.textContent = error instanceof MockApiError ? error.message : "Proof of delivery could not be saved.";
    message.className = "form-message is-error";
  } finally {
    button.disabled = false;
  }
}

async function completePartnerJob(bookingId, button) {
  button.disabled = true;
  try {
    await mockApi.completePartnerTrip(currentUser.id, bookingId);
    await loadPartnerDashboard();
    setPartnerMessage(partnerDashboardMessage, "Trip completed. Gross demo earnings have been updated.", "success");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      partnerDashboardMessage,
      error instanceof MockApiError ? error.message : "The trip could not be completed.",
      "error"
    );
  } finally {
    button.disabled = false;
  }
}

function restoreCustomerFlow(parts) {
  const stage = parts[2] || "";
  if (!stage) {
    bookingFlowView.hidden = true;
    return;
  }
  if (stage === "booking" && selectedQuote) {
    bookingFlowView.hidden = false;
    bookingDetailsForm.hidden = false;
    bookingPaymentPanel.hidden = true;
    bookingConfirmationPanel.hidden = true;
    return;
  }
  const bookingId = parts[3] || "";
  if ((stage === "payment" || stage === "confirmation") && activeBooking && activeBooking.id === bookingId) {
    if (stage === "confirmation" && activeBooking.status === "Requested") {
      showBookingConfirmation(activeBooking);
    } else if (stage === "payment" && activeBooking.status === "Payment pending") {
      showPaymentStage(activeBooking);
    } else {
      window.location.hash = "dashboard/customer";
    }
    return;
  }
  window.location.hash = "dashboard/customer";
}

async function submitBookingDetails(event) {
  event.preventDefault();
  if (!currentUser || currentUser.role !== "customer" || !selectedQuote) {
    setBookingMessage("Search for a truck before starting a booking.", "error");
    return;
  }
  const cargoDescription = bookingCargoDescription.value.trim();
  if (cargoDescription.length < 3 || cargoDescription.length > 120) {
    bookingCargoDescription.setAttribute("aria-invalid", "true");
    bookingCargoDescription.focus();
    setBookingMessage("Describe the cargo using 3 to 120 characters.", "error");
    return;
  }
  bookingCargoDescription.removeAttribute("aria-invalid");
  bookingSubmitButton.disabled = true;
  bookingSubmitButton.textContent = "Creating booking…";
  setBookingMessage("Rechecking your route and sample price…", "");
  try {
    const booking = await mockApi.createBooking(currentUser.id, {
      origin: selectedQuote.origin,
      destination: selectedQuote.destination,
      pickupDate: selectedQuote.pickupDate,
      cargoWeightKg: selectedQuote.cargoWeightKg,
      truckType: selectedQuote.truckType,
      cargoDescription: cargoDescription,
      handlingInstructions: bookingHandlingInstructions.value.trim()
    });
    activeBooking = booking;
    showPaymentStage(booking);
    await loadCustomerBookings();
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setBookingMessage(error instanceof MockApiError ? error.message : "The booking could not be created. Search again and retry.", "error");
  } finally {
    bookingSubmitButton.disabled = false;
    bookingSubmitButton.innerHTML = 'Continue to payment <span aria-hidden="true">→</span>';
  }
}

async function attemptDemoPayment(outcome) {
  if (!currentUser || !activeBooking) {
    setPaymentMessage("Choose a booking before attempting payment.", "error");
    return;
  }
  paymentSuccessButton.disabled = true;
  paymentFailureButton.disabled = true;
  setPaymentMessage("Processing demo payment…", "");
  try {
    const booking = await mockApi.payBooking(currentUser.id, activeBooking.id, outcome);
    activeBooking = booking;
    if (outcome === "success") {
      showBookingConfirmation(booking);
      await loadCustomerBookings();
    } else {
      showPaymentStage(booking, "Demo payment failed. Nothing was charged; you can safely retry.", "error");
    }
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPaymentMessage(error instanceof MockApiError ? error.message : "Payment could not be completed. Try again.", "error");
  } finally {
    paymentSuccessButton.disabled = false;
    paymentFailureButton.disabled = false;
  }
}

function resetCustomerSearch() {
  routeSearchForm.reset();
  routeSearchResults.hidden = true;
  searchResultsList.replaceChildren();
  setSearchMessage("", "");
  clearSearchValidation();
}

async function submitRouteSearch(event) {
  event.preventDefault();
  clearSearchValidation();
  routeSearchResults.hidden = true;

  const origin = searchOriginInput.value.trim();
  const destination = searchDestinationInput.value.trim();
  const pickupDate = searchPickupDateInput.value;
  const cargoWeightKg = Number(searchCargoWeightInput.value);
  const truckType = searchTruckTypeInput.value;

  if (!origin) {
    showSearchError("Enter a pickup location.", searchOriginInput);
    return;
  }
  if (!destination) {
    showSearchError("Enter a delivery location.", searchDestinationInput);
    return;
  }
  if (origin.toLocaleLowerCase() === destination.toLocaleLowerCase()) {
    showSearchError("Pickup and delivery locations must be different.", searchDestinationInput);
    return;
  }
  if (!pickupDate || pickupDate < searchPickupDateInput.min) {
    showSearchError("Choose today or a future pickup date.", searchPickupDateInput);
    return;
  }
  if (!Number.isInteger(cargoWeightKg) || cargoWeightKg < 1) {
    showSearchError("Enter a whole-number cargo weight of at least 1 kg.", searchCargoWeightInput);
    return;
  }

  routeSearchSubmit.disabled = true;
  routeSearchSubmit.querySelector("span").textContent = "Searching…";
  setSearchMessage("Checking demo route options…", "");
  try {
    const response = await mockApi.searchRoutes({
      origin: origin,
      destination: destination,
      pickupDate: pickupDate,
      cargoWeightKg: cargoWeightKg,
      truckType: truckType
    });
    renderSearchResults(response);
    setSearchMessage("Search complete. Rates and availability are sample data only.", "success");
  } catch (error) {
    setSearchMessage(
      error instanceof MockApiError ? error.message : "The route search is unavailable. Try again.",
      "error"
    );
  } finally {
    routeSearchSubmit.disabled = false;
    routeSearchSubmit.querySelector("span").textContent = "Search trucks";
  }
}

function clearSessionExpiryTimer() {
  if (sessionExpiryTimer !== null) {
    window.clearTimeout(sessionExpiryTimer);
    sessionExpiryTimer = null;
  }
}

function scheduleSessionExpiry() {
  clearSessionExpiryTimer();
  sessionExpiryTimer = window.setTimeout(() => {
    if (!mockApi.getSession()) {
      rememberCustomerFlowRoute(window.location.hash);
      showLogin("Your demo session expired. Sign in again to continue.");
    }
  }, APP_CONFIG.sessionDurationMinutes * 60 * 1000);
}

function showLogin(message) {
  showView("login");
  updateNavigation("login");
  setAuthMessage(message || "", message ? "error" : "");
  if (message) {
    window.location.hash = "login";
  }
}

function navigateToDashboard(role) {
  window.location.hash = "dashboard/" + encodeURIComponent(role);
  renderCurrentRoute();
}

function renderCurrentRoute() {
  const parts = window.location.hash.replace(/^#/, "").split("/");
  const page = parts[0] || "home";

  if (page === "dashboard") {
    const session = mockApi.getSession();
    if (!session) {
      rememberCustomerFlowRoute(window.location.hash);
      showLogin("Sign in to open a role dashboard. Demo sessions end when they expire or the page reloads.");
      return;
    }

    const requestedRole = parts[1];
    if (requestedRole !== session.user.role) {
      navigateToDashboard(session.user.role);
      return;
    }

    renderDashboard(session.user);
    showView("dashboard");
    updateNavigation("");
    if (session.user.role === "customer") {
      restoreCustomerFlow(parts);
    }
    return;
  }

  if (page === "login") {
    showView("login");
    updateNavigation("login");
    return;
  }

  if (page === "register") {
    showView("register");
    updateNavigation("register");
    return;
  }

  showView("home");
  updateNavigation("home");
}

async function signIn(email, password) {
  loginButton.disabled = true;
  loginButton.querySelector("span").textContent = "Signing in…";
  emailInput.removeAttribute("aria-invalid");
  passwordInput.removeAttribute("aria-invalid");
  setAuthMessage("Checking demo credentials…", "");

  try {
    const result = await mockApi.login({ email, password });
    setAuthMessage("Signed in. Opening your " + APP_CONFIG.roles[result.user.role] + " dashboard…", "success");
    scheduleSessionExpiry();
    const returnRoute = pendingReturnRoute;
    pendingReturnRoute = "";
    if (result.user.role === "customer" && isCustomerFlowRoute(returnRoute)) {
      window.location.hash = returnRoute;
      renderCurrentRoute();
    } else {
      navigateToDashboard(result.user.role);
    }
  } catch (error) {
    emailInput.setAttribute("aria-invalid", "true");
    passwordInput.setAttribute("aria-invalid", "true");
    setAuthMessage(
      error instanceof MockApiError ? error.message : "Unable to sign in right now. Please try again.",
      "error"
    );
  } finally {
    loginButton.disabled = false;
    loginButton.querySelector("span").textContent = "Sign in";
  }
}

renderDemoAccounts();
searchPickupDateInput.min = localDateString(new Date());
renderCurrentRoute();

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    setAuthMessage("Enter both your email address and password.", "error");
    if (!email) {
      emailInput.focus();
    } else {
      passwordInput.focus();
    }
    return;
  }

  signIn(email, password);
});

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(registerForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const passwordConfirm = String(formData.get("passwordConfirm") || "");

  if (!registerForm.reportValidity()) {
    return;
  }
  if (password !== passwordConfirm) {
    registerPasswordConfirmInput.setAttribute("aria-invalid", "true");
    registerPasswordConfirmInput.focus();
    registerMessage.textContent = "The passwords do not match.";
    registerMessage.className = "form-message is-error";
    return;
  }

  registerPasswordConfirmInput.removeAttribute("aria-invalid");
  registerButton.disabled = true;
  registerButton.querySelector("span").textContent = "Creating account…";
  registerMessage.textContent = "Creating your demo account…";
  registerMessage.className = "form-message";

  try {
    const result = await mockApi.registerCustomer({ name, email, password });
    registerMessage.textContent = "Account created. Opening your customer workspace…";
    registerMessage.className = "form-message is-success";
    scheduleSessionExpiry();
    pendingReturnRoute = "";
    navigateToDashboard(result.user.role);
  } catch (error) {
    registerMessage.textContent = error instanceof MockApiError
      ? error.message
      : "Unable to create the account right now. Please try again.";
    registerMessage.className = "form-message is-error";
  } finally {
    registerButton.disabled = false;
    registerButton.querySelector("span").textContent = "Create customer account";
  }
});

registerForm.addEventListener("input", (event) => {
  if (event.target === registerPasswordConfirmInput) {
    registerPasswordConfirmInput.removeAttribute("aria-invalid");
  }
  if (registerMessage.classList.contains("is-error")) {
    registerMessage.textContent = "";
    registerMessage.className = "form-message";
  }
});

authCloseButton.addEventListener("click", () => authDialog.close());
authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) {
    authDialog.close();
  }
});
authDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  authDialog.close();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && authDialog.open) {
    authDialog.close();
  }
});
authDialog.addEventListener("close", () => {
  loginForm.reset();
  registerForm.reset();
  setAuthMessage("", "");
  registerMessage.textContent = "";
  registerMessage.className = "form-message";
  if (window.location.hash === "#login" || window.location.hash === "#register") {
    window.location.hash = "home";
  }
});

routeSearchForm.addEventListener("submit", submitRouteSearch);
routeSearchForm.addEventListener("input", clearSearchValidation);
routeSearchForm.addEventListener("change", clearSearchValidation);
sampleRouteButton.addEventListener("click", () => fillSampleRoute("Riverton"));
shortSampleRouteButton.addEventListener("click", () => fillSampleRoute("Eastbay"));
searchErrorSampleButton.addEventListener("click", () => {
  fillSampleRoute("Riverton");
  searchOriginInput.value = APP_CONFIG.mockScenarios.searchErrorOrigin;
  routeSearchForm.requestSubmit();
});

bookingDetailsForm.addEventListener("submit", submitBookingDetails);
bookingDetailsForm.addEventListener("input", () => {
  bookingCargoDescription.removeAttribute("aria-invalid");
  if (bookingFormMessage.classList.contains("is-error")) {
    setBookingMessage("", "");
  }
});
bookingBackButton.addEventListener("click", () => {
  bookingFlowView.hidden = true;
  activeBooking = null;
  selectedQuote = null;
  updateBookingRoute("");
  routeSearchResults.scrollIntoView({ behavior: "smooth", block: "start" });
});
paymentSuccessButton.addEventListener("click", () => attemptDemoPayment("success"));
paymentFailureButton.addEventListener("click", () => attemptDemoPayment("failure"));
confirmationSearchButton.addEventListener("click", () => {
  bookingFlowView.hidden = true;
  selectedQuote = null;
  activeBooking = null;
  updateBookingRoute("");
  routeSearchForm.scrollIntoView({ behavior: "smooth", block: "start" });
});
confirmationBookingsButton.addEventListener("click", () => {
  myBookingsList.scrollIntoView({ behavior: "smooth", block: "start" });
});

partnerRegistrationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const documents = [
    partnerFileMetadata(partnerBusinessDocument, "Business registration"),
    partnerFileMetadata(partnerInsuranceDocument, "Insurance certificate")
  ].filter(Boolean);
  const submitButton = partnerRegistrationForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  setPartnerMessage(partnerRegistrationMessage, "Validating company documents…", "");
  try {
    await mockApi.savePartnerProfile(currentUser.id, {
      companyName: partnerCompanyName.value,
      registrationNumber: partnerRegistrationNumber.value,
      documents: documents
    });
    partnerRegistrationForm.reset();
    await loadPartnerDashboard();
    setPartnerMessage(
      partnerRegistrationMessage,
      "Registration submitted. New job offers are paused until admin verification.",
      "success"
    );
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      partnerRegistrationMessage,
      error instanceof MockApiError ? error.message : "The registration could not be submitted.",
      "error"
    );
  } finally {
    submitButton.disabled = false;
  }
});

partnerTruckForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(partnerTruckForm);
  const submitButton = partnerTruckForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  setPartnerMessage(partnerTruckMessage, "Adding truck…", "");
  try {
    await mockApi.addPartnerTruck(currentUser.id, {
      label: String(formData.get("label") || ""),
      plateNumber: String(formData.get("plateNumber") || ""),
      truckType: String(formData.get("truckType") || ""),
      capacityKg: Number(formData.get("capacityKg"))
    });
    partnerTruckForm.reset();
    await loadPartnerDashboard();
    setPartnerMessage(partnerTruckMessage, "Truck added to your demo fleet.", "success");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      partnerTruckMessage,
      error instanceof MockApiError ? error.message : "The truck could not be added.",
      "error"
    );
  } finally {
    submitButton.disabled = false;
  }
});

partnerDriverForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(partnerDriverForm);
  const submitButton = partnerDriverForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  setPartnerMessage(partnerDriverMessage, "Adding driver…", "");
  try {
    await mockApi.addPartnerDriver(currentUser.id, {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      licenseNumber: String(formData.get("licenseNumber") || "")
    });
    partnerDriverForm.reset();
    await loadPartnerDashboard();
    setPartnerMessage(partnerDriverMessage, "Driver added to your demo team.", "success");
  } catch (error) {
    if (handleExpiredBookingSession(error)) {
      return;
    }
    setPartnerMessage(
      partnerDriverMessage,
      error instanceof MockApiError ? error.message : "The driver could not be added.",
      "error"
    );
  } finally {
    submitButton.disabled = false;
  }
});

partnerRefreshButton.addEventListener("click", loadPartnerDashboard);
adminRatesForm.addEventListener("submit", saveAdminRates);

logoutButton.addEventListener("click", () => {
  mockApi.logout();
  clearSessionExpiryTimer();
  resetCustomerSearch();
  selectedQuote = null;
  activeBooking = null;
  pendingReturnRoute = "";
  bookingFlowView.hidden = true;
  setAuthMessage("You have signed out of the demo.", "success");
  window.location.hash = "login";
  showView("login");
  updateNavigation("login");
});

window.addEventListener("hashchange", renderCurrentRoute);

const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const networkConnection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
const slowConnection = networkConnection && (
  networkConnection.saveData ||
  networkConnection.effectiveType === "slow-2g" ||
  networkConnection.effectiveType === "2g" ||
  networkConnection.effectiveType === "3g"
);
const homeHeroVideo = document.getElementById("home-hero-video");

if (homeHeroVideo && !reducedMotionPreference && !slowConnection && homeHeroVideo.canPlayType("video/mp4")) {
  const heroVideoSource = homeHeroVideo.querySelector("source[data-src]");
  if (heroVideoSource) {
    homeHeroVideo.addEventListener("playing", () => {
      homeHeroVideo.classList.add("is-playing");
    });
    homeHeroVideo.addEventListener("timeupdate", () => {
      if (homeHeroVideo.currentTime >= 12) {
        homeHeroVideo.currentTime = 0;
      }
    });
    homeHeroVideo.addEventListener("error", () => {
      homeHeroVideo.classList.remove("is-playing");
    });
    homeHeroVideo.addEventListener("canplay", () => {
      const heroPlayback = homeHeroVideo.play();
      if (heroPlayback && typeof heroPlayback.catch === "function") {
        heroPlayback.catch(() => {
          homeHeroVideo.classList.remove("is-playing");
        });
      }
    }, { once: true });
    heroVideoSource.src = heroVideoSource.dataset.src;
    homeHeroVideo.load();
  }
}

const homeRevealItems = document.querySelectorAll("[data-home-reveal]");
if (homeRevealItems.length && !reducedMotionPreference && "IntersectionObserver" in window) {
  document.documentElement.classList.add("home-reveal-active");
  const homeRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -24px 0px", threshold: 0.12 });
  homeRevealItems.forEach((item) => homeRevealObserver.observe(item));
} else {
  homeRevealItems.forEach((item) => item.classList.add("is-revealed"));
}
