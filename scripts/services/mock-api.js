import { APP_CONFIG, DEMO_ACCOUNTS } from "../config.js";

class MockApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "MockApiError";
    this.status = status;
  }
}

let activeSession = null;
let registeredAccounts = [];
let bookings = [];
let nextBookingNumber = 1;
let nextRegisteredCustomerNumber = 1;
let currentPricing = Object.assign({}, APP_CONFIG.pricing);
let partnerProfile = {
  userId: DEMO_ACCOUNTS.partner.id,
  companyName: APP_CONFIG.partnerDemo.companyName,
  registrationNumber: APP_CONFIG.partnerDemo.registrationNumber,
  verificationStatus: APP_CONFIG.partnerDemo.verificationStatus,
  documents: APP_CONFIG.partnerDemo.documents.map(function (document) {
    return Object.assign({}, document);
  })
};
let partnerTrucks = APP_CONFIG.partnerDemo.trucks.map(function (truck) {
  return Object.assign({}, truck);
});
let partnerDrivers = APP_CONFIG.partnerDemo.drivers.map(function (driver) {
  return Object.assign({}, driver);
});
let nextTruckNumber = 1;
let nextDriverNumber = 1;

function wait(milliseconds) {
  return new Promise(function (resolve) {
    window.setTimeout(resolve, milliseconds);
  });
}

function publicUser(account) {
  return Object.freeze({
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role
  });
}

async function login(credentials) {
  await wait(320);

  var email = String(credentials.email || "").trim().toLocaleLowerCase();
  var password = String(credentials.password || "");
  var account = Object.values(DEMO_ACCOUNTS).concat(registeredAccounts).find(function (demoAccount) {
    return demoAccount.email.toLocaleLowerCase() === email && demoAccount.password === password;
  });

  if (!account) {
    throw new MockApiError("Email or password is not valid for this demo.", 401);
  }

  var user = publicUser(account);
  activeSession = Object.freeze({
    user: user,
    expiresAt: Date.now() + APP_CONFIG.sessionDurationMinutes * 60 * 1000
  });

  return Object.freeze({ user: user });
}

async function registerCustomer(details) {
  await wait(320);

  var name = String(details.name || "").trim();
  var email = String(details.email || "").trim().toLocaleLowerCase();
  var password = String(details.password || "");
  var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2 || name.length > 80) {
    throw new MockApiError("Enter a name between 2 and 80 characters.", 400);
  }
  if (email.length > 254 || !validEmail) {
    throw new MockApiError("Enter a valid email address.", 400);
  }
  if (password.length < 8 || password.length > 128) {
    throw new MockApiError("Choose a password between 8 and 128 characters.", 400);
  }
  if (Object.values(DEMO_ACCOUNTS).concat(registeredAccounts).some(function (account) {
    return account.email.toLocaleLowerCase() === email;
  })) {
    throw new MockApiError("An account already uses this email address.", 409);
  }

  var account = Object.freeze({
    id: "registered-customer-" + nextRegisteredCustomerNumber++,
    name: name,
    email: email,
    password: password,
    role: "customer"
  });
  registeredAccounts.push(account);

  var user = publicUser(account);
  activeSession = Object.freeze({
    user: user,
    expiresAt: Date.now() + APP_CONFIG.sessionDurationMinutes * 60 * 1000
  });

  return Object.freeze({ user: user });
}

function getSession() {
  if (activeSession && Date.now() >= activeSession.expiresAt) {
    activeSession = null;
  }
  return activeSession;
}

function logout() {
  activeSession = null;
}

function requireCustomer(userId) {
  var session = getSession();
  if (!session) {
    throw new MockApiError("Your demo session expired. Sign in again to continue.", 401);
  }
  if (session.user.id !== userId || session.user.role !== "customer") {
    throw new MockApiError("This customer booking is not available to your account.", 403);
  }
  return session.user;
}

function requirePartner(userId, verified) {
  var session = getSession();
  if (!session) {
    throw new MockApiError("Your demo session expired. Sign in again to continue.", 401);
  }
  if (session.user.id !== userId || session.user.role !== "partner") {
    throw new MockApiError("This partner workspace is not available to your account.", 403);
  }
  if (verified && partnerProfile.verificationStatus !== "Verified") {
    throw new MockApiError("Partner verification is pending. New job offers are unavailable.", 403);
  }
  return session.user;
}

function requireAdmin(userId) {
  var session = getSession();
  if (!session) {
    throw new MockApiError("Your demo session expired. Sign in again to continue.", 401);
  }
  if (session.user.id !== userId || session.user.role !== "admin") {
    throw new MockApiError("Admin operations are not available to this account.", 403);
  }
  return session.user;
}

function snapshotPartnerProfile() {
  return Object.freeze({
    companyName: partnerProfile.companyName,
    registrationNumber: partnerProfile.registrationNumber,
    verificationStatus: partnerProfile.verificationStatus,
    documents: Object.freeze(partnerProfile.documents.map(function (document) {
      return Object.freeze(Object.assign({}, document));
    }))
  });
}

function snapshotBooking(booking) {
  return Object.freeze({
    id: booking.id,
    customerId: booking.customerId,
    customerName: booking.customerName,
    origin: booking.origin,
    destination: booking.destination,
    pickupDate: booking.pickupDate,
    distanceKm: booking.distanceKm,
    cargoWeightKg: booking.cargoWeightKg,
    truckType: booking.truckType,
    truckLabel: booking.truckLabel,
    cargoDescription: booking.cargoDescription,
    handlingInstructions: booking.handlingInstructions,
    price: Object.freeze(Object.assign({}, booking.price)),
    status: booking.status,
    statusHistory: Object.freeze(booking.statusHistory.map(function (entry) {
      return Object.freeze(Object.assign({}, entry));
    })),
    payment: Object.freeze(Object.assign({}, booking.payment)),
    partnerOfferHistory: Object.freeze((booking.partnerOfferHistory || []).map(function (entry) {
      return Object.freeze(Object.assign({}, entry));
    })),
    assignedPartnerId: booking.assignedPartnerId || null,
    assignedTruckId: booking.assignedTruckId || null,
    assignedDriverId: booking.assignedDriverId || null,
    proofOfDelivery: booking.proofOfDelivery ? Object.freeze(Object.assign({}, booking.proofOfDelivery)) : null,
    createdAt: booking.createdAt
  });
}

function transitionBooking(booking, nextStatus) {
  var allowedTransitions = APP_CONFIG.validBookingTransitions[booking.status] || [];
  if (!allowedTransitions.includes(nextStatus)) {
    throw new MockApiError("This booking cannot move from " + booking.status + " to " + nextStatus + ".", 409);
  }
  booking.status = nextStatus;
  booking.statusHistory.push(Object.freeze({
    status: nextStatus,
    changedAt: new Date().toISOString()
  }));
}

function validPickupDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  var parsedDate = new Date(value + "T00:00:00");
  var dateParts = [
    parsedDate.getFullYear(),
    String(parsedDate.getMonth() + 1).padStart(2, "0"),
    String(parsedDate.getDate()).padStart(2, "0")
  ].join("-");
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return !Number.isNaN(parsedDate.getTime()) && dateParts === value && parsedDate >= today;
}

function bookingForCustomer(userId, bookingId) {
  requireCustomer(userId);
  var booking = bookings.find(function (record) {
    return record.id === bookingId && record.customerId === userId;
  });
  if (!booking) {
    throw new MockApiError("Booking not found.", 404);
  }
  return booking;
}

async function createBooking(userId, request) {
  await wait(350);
  var customer = requireCustomer(userId);
  if (!request || typeof request !== "object") {
    throw new MockApiError("Booking details are required.", 400);
  }
  var origin = String(request.origin || "").trim();
  var destination = String(request.destination || "").trim();
  var pickupDate = String(request.pickupDate || "");
  var cargoWeightKg = Number(request.cargoWeightKg);
  var truckType = String(request.truckType || "");
  var cargoDescription = String(request.cargoDescription || "").trim();
  var handlingInstructions = String(request.handlingInstructions || "").trim();

  if (!origin || !destination || origin.toLocaleLowerCase() === destination.toLocaleLowerCase()) {
    throw new MockApiError("Enter different pickup and delivery locations.", 400);
  }
  if (!validPickupDate(pickupDate)) {
    throw new MockApiError("Choose today or a future pickup date.", 400);
  }
  if (!Number.isInteger(cargoWeightKg) || cargoWeightKg < 1) {
    throw new MockApiError("Enter a whole-number cargo weight of at least 1 kg.", 400);
  }
  if (cargoDescription.length < 3 || cargoDescription.length > 120) {
    throw new MockApiError("Describe the cargo using 3 to 120 characters.", 400);
  }
  if (handlingInstructions.length > 240) {
    throw new MockApiError("Handling instructions must be 240 characters or fewer.", 400);
  }

  var lane = APP_CONFIG.mockLanes.find(function (mockLane) {
    return mockLane.origin.toLocaleLowerCase() === origin.toLocaleLowerCase()
      && mockLane.destination.toLocaleLowerCase() === destination.toLocaleLowerCase();
  });
  var truck = APP_CONFIG.truckTypes.find(function (item) {
    return item.id === truckType;
  });
  if (!lane || !truck || truck.maxPayloadKg < cargoWeightKg) {
    throw new MockApiError("This route or truck is no longer available. Search again for current demo options.", 409);
  }

  var price = priceForDistance(lane.distanceKm);
  var advance = roundToCurrency(price.total * APP_CONFIG.payment.advancePercent / 100);
  var now = new Date().toISOString();
  var firstPartnerId = APP_CONFIG.partnerRejection.eligiblePartnerIds[0] || "";
  var booking = {
    id: "FR8-" + String(nextBookingNumber++).padStart(5, "0"),
    customerId: customer.id,
    customerName: customer.name,
    origin: lane.origin,
    destination: lane.destination,
    pickupDate: pickupDate,
    distanceKm: lane.distanceKm,
    cargoWeightKg: cargoWeightKg,
    truckType: truck.id,
    truckLabel: truck.label,
    cargoDescription: cargoDescription,
    handlingInstructions: handlingInstructions,
    price: price,
    status: "Draft",
    statusHistory: [Object.freeze({ status: "Draft", changedAt: now })],
    payment: {
      status: "Not charged",
      total: price.total,
      advanceDue: advance,
      balanceDue: roundToCurrency(price.total - advance),
      amountPaid: 0,
      deliveryAmountPaid: 0,
      refundAmount: 0,
      cancellationFee: 0,
      refundStatus: "Not requested",
      refundProcessedAt: null,
      attempts: 0
    },
    currentOfferPartnerId: firstPartnerId,
    partnerOfferHistory: firstPartnerId
      ? [{ partnerId: firstPartnerId, status: "Offered", offeredAt: now }]
      : [],
    assignedPartnerId: null,
    assignedTruckId: null,
    assignedDriverId: null,
    proofOfDelivery: null,
    createdAt: now
  };
  transitionBooking(booking, "Payment pending");
  bookings.unshift(booking);
  return snapshotBooking(booking);
}

async function payBooking(userId, bookingId, outcome) {
  await wait(350);
  var booking = bookingForCustomer(userId, bookingId);
  if (outcome !== "success" && outcome !== "failure") {
    throw new MockApiError("Choose a supported demo payment outcome.", 400);
  }
  if (booking.status === "Requested" && booking.payment.status === "Paid") {
    return snapshotBooking(booking);
  }
  if (booking.status !== "Payment pending") {
    throw new MockApiError("This booking is not awaiting payment.", 409);
  }

  booking.payment.attempts += 1;
  if (outcome === "failure") {
    booking.payment.status = "Failed";
    return snapshotBooking(booking);
  }

  booking.payment.status = "Paid";
  booking.payment.amountPaid = booking.payment.advanceDue;
  transitionBooking(booking, "Requested");
  return snapshotBooking(booking);
}

async function listBookings(userId) {
  await wait(100);
  requireCustomer(userId);
  return Object.freeze(bookings
    .filter(function (booking) {
      return booking.customerId === userId;
    })
    .map(snapshotBooking));
}

async function cancelBooking(userId, bookingId) {
  await wait(250);
  var booking = bookingForCustomer(userId, bookingId);
  if (!APP_CONFIG.cancellation.allowedAfterPickup
    && ["Picked up", "In transit", "Delivered", "Completed"].includes(booking.status)) {
    throw new MockApiError("A booking cannot be cancelled after pickup.", 409);
  }
  if (booking.status === "Cancelled") {
    return snapshotBooking(booking);
  }

  var hasPartnerAccepted = ["Accepted", "Assigned"].includes(booking.status);
  if (!hasPartnerAccepted && !APP_CONFIG.cancellation.fullRefundBeforePartnerAcceptance) {
    throw new MockApiError("Cancellation is unavailable under the current demo policy.", 409);
  }
  var feePercent = APP_CONFIG.cancellation.feeAfterAcceptancePercent;
  var cancellationFee = hasPartnerAccepted
    ? roundToCurrency(booking.payment.total * feePercent / 100)
    : 0;
  booking.payment.cancellationFee = cancellationFee;
  booking.payment.refundAmount = roundToCurrency(Math.max(0, booking.payment.amountPaid - cancellationFee));
  booking.payment.refundStatus = booking.payment.refundAmount > 0 ? "Pending review" : "Not applicable";
  booking.payment.status = booking.payment.refundAmount > 0 ? "Refund pending" : "Cancelled";
  transitionBooking(booking, "Cancelled");
  return snapshotBooking(booking);
}

function roundToCurrency(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function priceForDistance(distanceKm) {
  var pricing = currentPricing;
  var distanceCharge = distanceKm * pricing.ratePerKm;
  var fareBeforeMinimum = pricing.baseFare + distanceCharge;
  var freightFare = Math.max(fareBeforeMinimum, pricing.minimumFare);
  var taxableAmount = freightFare + pricing.tolls + pricing.loadingCharges;
  var tax = roundToCurrency(taxableAmount * pricing.taxRate);

  return Object.freeze({
    currency: pricing.currency,
    baseFare: pricing.baseFare,
    distanceKm: distanceKm,
    ratePerKm: pricing.ratePerKm,
    distanceCharge: distanceCharge,
    minimumFare: pricing.minimumFare,
    minimumFareApplied: freightFare === pricing.minimumFare,
    freightFare: freightFare,
    tolls: pricing.tolls,
    loadingCharges: pricing.loadingCharges,
    taxableAmount: taxableAmount,
    taxRate: pricing.taxRate,
    tax: tax,
    total: roundToCurrency(taxableAmount + tax)
  });
}

async function searchRoutes(search) {
  await wait(450);

  var origin = String(search.origin || "").trim();
  var destination = String(search.destination || "").trim();
  var cargoWeightKg = Number(search.cargoWeightKg);
  var pickupDate = String(search.pickupDate || "");
  var truckType = String(search.truckType || "any");

  if (!origin || !destination || !pickupDate || !Number.isInteger(cargoWeightKg) || cargoWeightKg < 1) {
    throw new MockApiError("Enter valid route, date, and whole-number cargo weight details.", 400);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(pickupDate)) {
    throw new MockApiError("Enter a valid pickup date.", 400);
  }
  var parsedPickupDate = new Date(pickupDate + "T00:00:00");
  var pickupDateParts = [
    parsedPickupDate.getFullYear(),
    String(parsedPickupDate.getMonth() + 1).padStart(2, "0"),
    String(parsedPickupDate.getDate()).padStart(2, "0")
  ].join("-");
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  if (Number.isNaN(parsedPickupDate.getTime()) || pickupDateParts !== pickupDate || parsedPickupDate < today) {
    throw new MockApiError("Choose today or a future pickup date.", 400);
  }
  if (origin.toLocaleLowerCase() === destination.toLocaleLowerCase()) {
    throw new MockApiError("Pickup and delivery locations must be different.", 400);
  }
  if (origin.toLocaleLowerCase() === APP_CONFIG.mockScenarios.searchErrorOrigin.toLocaleLowerCase()) {
    throw new MockApiError("The mock route service is temporarily unavailable. Try again.", 503);
  }
  if (truckType !== "any" && !APP_CONFIG.truckTypes.some(function (truck) {
    return truck.id === truckType;
  })) {
    throw new MockApiError("Choose a supported truck type.", 400);
  }

  var lane = APP_CONFIG.mockLanes.find(function (mockLane) {
    return mockLane.origin.toLocaleLowerCase() === origin.toLocaleLowerCase()
      && mockLane.destination.toLocaleLowerCase() === destination.toLocaleLowerCase();
  });
  if (!lane) {
    return Object.freeze({
      origin: origin,
      destination: destination,
      pickupDate: pickupDate,
      cargoWeightKg: cargoWeightKg,
      distanceKm: null,
      results: Object.freeze([])
    });
  }

  var results = APP_CONFIG.truckTypes
    .filter(function (truck) {
      return truck.maxPayloadKg >= cargoWeightKg
        && (truckType === "any" || truck.id === truckType);
    })
    .map(function (truck) {
      return Object.freeze({
        truckType: truck.id,
        truckLabel: truck.label,
        maxPayloadKg: truck.maxPayloadKg,
        price: priceForDistance(lane.distanceKm)
      });
    });

  return Object.freeze({
    origin: origin,
    destination: destination,
    pickupDate: pickupDate,
    cargoWeightKg: cargoWeightKg,
    distanceKm: lane.distanceKm,
    results: Object.freeze(results)
  });
}

function validPartnerDocument(document) {
  return document
    && typeof document.name === "string"
    && document.name.trim().length > 0
    && document.name.length <= 120
    && Number.isInteger(Number(document.sizeBytes))
    && Number(document.sizeBytes) > 0
    && Number(document.sizeBytes) <= APP_CONFIG.partnerUploads.maxFileSizeBytes
    && APP_CONFIG.partnerUploads.allowedMimeTypes.includes(document.mimeType);
}

function isPartnerTripActive(booking) {
  return ["Accepted", "Assigned", "Picked up", "In transit", "Delivered"].includes(booking.status);
}

function partnerBookingFor(userId, bookingId, requireVerified) {
  requirePartner(userId, requireVerified);
  var booking = bookings.find(function (record) {
    return record.id === bookingId;
  });
  if (!booking) {
    throw new MockApiError("Job request not found.", 404);
  }
  return booking;
}

async function getPartnerDashboard(userId) {
  await wait(180);
  requirePartner(userId, false);
  var isVerified = partnerProfile.verificationStatus === "Verified";
  var jobRequests = isVerified
    ? bookings.filter(function (booking) {
      return booking.status === "Requested" && booking.currentOfferPartnerId === userId;
    }).map(snapshotBooking)
    : [];
  var trips = bookings.filter(function (booking) {
    return booking.assignedPartnerId === userId && isPartnerTripActive(booking);
  }).map(snapshotBooking);
  var completedTrips = bookings.filter(function (booking) {
    return booking.assignedPartnerId === userId && booking.status === "Completed";
  }).map(snapshotBooking);
  var grossEarnings = roundToCurrency(completedTrips.reduce(function (total, booking) {
    return total + booking.price.total;
  }, 0));

  return Object.freeze({
    profile: snapshotPartnerProfile(),
    trucks: Object.freeze(partnerTrucks.map(function (truck) {
      return Object.freeze(Object.assign({}, truck));
    })),
    drivers: Object.freeze(partnerDrivers.map(function (driver) {
      return Object.freeze(Object.assign({}, driver));
    })),
    jobRequests: Object.freeze(jobRequests),
    trips: Object.freeze(trips),
    earnings: Object.freeze({
      completedCount: completedTrips.length,
      grossTotal: grossEarnings,
      completedTrips: Object.freeze(completedTrips)
    })
  });
}

async function savePartnerProfile(userId, request) {
  await wait(250);
  requirePartner(userId, false);
  if (!request || typeof request !== "object") {
    throw new MockApiError("Partner registration details are required.", 400);
  }
  var companyName = String(request.companyName || "").trim();
  var registrationNumber = String(request.registrationNumber || "").trim();
  var documents = Array.isArray(request.documents) ? request.documents : [];
  if (companyName.length < 2 || companyName.length > 80) {
    throw new MockApiError("Enter a company name using 2 to 80 characters.", 400);
  }
  if (!/^[a-z0-9-]{2,40}$/i.test(registrationNumber)) {
    throw new MockApiError("Enter a registration ID using 2 to 40 letters, numbers, or hyphens.", 400);
  }
  var businessDocument = documents.find(function (document) {
    return document && document.type === "Business registration";
  });
  var insuranceDocument = documents.find(function (document) {
    return document && document.type === "Insurance certificate";
  });
  if (documents.length !== 2 || !validPartnerDocument(businessDocument) || !validPartnerDocument(insuranceDocument)) {
    throw new MockApiError("Upload a valid business registration and insurance document (PDF, JPG, or PNG, up to 5 MB each).", 400);
  }

  partnerProfile.companyName = companyName;
  partnerProfile.registrationNumber = registrationNumber;
  partnerProfile.documents = documents.map(function (document) {
    return {
      type: document.type,
      name: document.name.trim(),
      sizeBytes: Number(document.sizeBytes),
      mimeType: document.mimeType
    };
  });
  partnerProfile.verificationStatus = "Pending verification";
  return snapshotPartnerProfile();
}

async function addPartnerTruck(userId, request) {
  await wait(180);
  requirePartner(userId, false);
  if (!request || typeof request !== "object") {
    throw new MockApiError("Truck details are required.", 400);
  }
  var label = String(request.label || "").trim();
  var plateNumber = String(request.plateNumber || "").trim().toUpperCase();
  var truckType = String(request.truckType || "");
  var capacityKg = Number(request.capacityKg);
  var type = APP_CONFIG.truckTypes.find(function (item) {
    return item.id === truckType;
  });
  if (label.length < 2 || label.length > 60) {
    throw new MockApiError("Enter a truck label using 2 to 60 characters.", 400);
  }
  if (!/^[A-Z0-9-]{3,15}$/.test(plateNumber) || partnerTrucks.some(function (truck) {
    return truck.plateNumber.toLocaleLowerCase() === plateNumber.toLocaleLowerCase();
  })) {
    throw new MockApiError("Enter a unique plate number using 3 to 15 letters, numbers, or hyphens.", 400);
  }
  if (!type || !Number.isInteger(capacityKg) || capacityKg < 1 || capacityKg > type.maxPayloadKg) {
    throw new MockApiError("Choose a truck type and a valid capacity within its maximum payload.", 400);
  }
  var truck = {
    id: "truck-demo-" + String(nextTruckNumber++).padStart(3, "0"),
    label: label,
    plateNumber: plateNumber,
    truckType: truckType,
    capacityKg: capacityKg,
    active: true
  };
  partnerTrucks.push(truck);
  return Object.freeze(Object.assign({}, truck));
}

async function setPartnerTruckActive(userId, truckId, active) {
  await wait(120);
  requirePartner(userId, false);
  if (typeof active !== "boolean") {
    throw new MockApiError("Choose whether the truck should be active.", 400);
  }
  var truck = partnerTrucks.find(function (item) {
    return item.id === truckId;
  });
  if (!truck) {
    throw new MockApiError("Truck not found.", 404);
  }
  var inUse = bookings.some(function (booking) {
    return booking.assignedPartnerId === userId
      && booking.assignedTruckId === truckId
      && isPartnerTripActive(booking);
  });
  if (inUse && !active) {
    throw new MockApiError("A truck assigned to an active trip cannot be deactivated.", 409);
  }
  truck.active = active;
  return Object.freeze(Object.assign({}, truck));
}

async function addPartnerDriver(userId, request) {
  await wait(180);
  requirePartner(userId, false);
  if (!request || typeof request !== "object") {
    throw new MockApiError("Driver details are required.", 400);
  }
  var name = String(request.name || "").trim();
  var phone = String(request.phone || "").trim();
  var licenseNumber = String(request.licenseNumber || "").trim().toUpperCase();
  if (name.length < 2 || name.length > 80) {
    throw new MockApiError("Enter a driver name using 2 to 80 characters.", 400);
  }
  if (!/^[+0-9()\-\s]{7,20}$/.test(phone) || phone.replace(/\D/g, "").length < 7) {
    throw new MockApiError("Enter a valid contact phone number.", 400);
  }
  if (!/^[A-Z0-9-]{3,40}$/.test(licenseNumber) || partnerDrivers.some(function (driver) {
    return driver.licenseNumber.toLocaleLowerCase() === licenseNumber.toLocaleLowerCase();
  })) {
    throw new MockApiError("Enter a unique license ID using 3 to 40 letters, numbers, or hyphens.", 400);
  }
  var driver = {
    id: "driver-demo-" + String(nextDriverNumber++).padStart(3, "0"),
    name: name,
    phone: phone,
    licenseNumber: licenseNumber,
    active: true
  };
  partnerDrivers.push(driver);
  return Object.freeze(Object.assign({}, driver));
}

async function setPartnerDriverActive(userId, driverId, active) {
  await wait(120);
  requirePartner(userId, false);
  if (typeof active !== "boolean") {
    throw new MockApiError("Choose whether the driver should be active.", 400);
  }
  var driver = partnerDrivers.find(function (item) {
    return item.id === driverId;
  });
  if (!driver) {
    throw new MockApiError("Driver not found.", 404);
  }
  var inUse = bookings.some(function (booking) {
    return booking.assignedPartnerId === userId
      && booking.assignedDriverId === driverId
      && isPartnerTripActive(booking);
  });
  if (inUse && !active) {
    throw new MockApiError("A driver assigned to an active trip cannot be deactivated.", 409);
  }
  driver.active = active;
  return Object.freeze(Object.assign({}, driver));
}

async function acceptPartnerJob(userId, bookingId) {
  await wait(220);
  var booking = partnerBookingFor(userId, bookingId, true);
  if (booking.status !== "Requested" || booking.currentOfferPartnerId !== userId) {
    throw new MockApiError("This job offer is no longer available to your account.", 409);
  }
  var offer = booking.partnerOfferHistory[booking.partnerOfferHistory.length - 1];
  if (offer) {
    offer.status = "Accepted";
    offer.respondedAt = new Date().toISOString();
  }
  booking.currentOfferPartnerId = null;
  booking.assignedPartnerId = userId;
  transitionBooking(booking, "Accepted");
  return snapshotBooking(booking);
}

async function rejectPartnerJob(userId, bookingId) {
  await wait(220);
  var booking = partnerBookingFor(userId, bookingId, true);
  if (booking.status !== "Requested" || booking.currentOfferPartnerId !== userId) {
    throw new MockApiError("This job offer is no longer available to your account.", 409);
  }
  var offer = booking.partnerOfferHistory[booking.partnerOfferHistory.length - 1];
  if (offer) {
    offer.status = "Rejected";
    offer.respondedAt = new Date().toISOString();
  }
  var offeredPartnerIds = booking.partnerOfferHistory.map(function (entry) {
    return entry.partnerId;
  });
  var nextPartnerId = APP_CONFIG.partnerRejection.offerToNextEligiblePartner
    ? APP_CONFIG.partnerRejection.eligiblePartnerIds.find(function (partnerId) {
      return !offeredPartnerIds.includes(partnerId);
    }) || null
    : null;
  booking.currentOfferPartnerId = nextPartnerId;
  if (nextPartnerId) {
    booking.partnerOfferHistory.push({
      partnerId: nextPartnerId,
      status: "Offered",
      offeredAt: new Date().toISOString()
    });
  }
  return Object.freeze({
    booking: snapshotBooking(booking),
    offeredToAnother: Boolean(nextPartnerId)
  });
}

async function assignPartnerTrip(userId, bookingId, truckId, driverId) {
  await wait(220);
  var booking = partnerBookingFor(userId, bookingId, true);
  if (booking.status !== "Accepted" || booking.assignedPartnerId !== userId) {
    throw new MockApiError("Accept this job before assigning a truck and driver.", 409);
  }
  var truck = partnerTrucks.find(function (item) {
    return item.id === truckId && item.active;
  });
  var driver = partnerDrivers.find(function (item) {
    return item.id === driverId && item.active;
  });
  if (!truck || !driver) {
    throw new MockApiError("Choose an active truck and driver.", 400);
  }
  if (truck.capacityKg < booking.cargoWeightKg) {
    throw new MockApiError("The selected truck cannot carry this cargo weight.", 409);
  }
  var isAssigned = bookings.some(function (otherBooking) {
    return otherBooking.id !== booking.id
      && otherBooking.assignedPartnerId === userId
      && isPartnerTripActive(otherBooking)
      && (otherBooking.assignedTruckId === truckId || otherBooking.assignedDriverId === driverId);
  });
  if (isAssigned) {
    throw new MockApiError("That truck or driver is assigned to another active trip.", 409);
  }
  booking.assignedTruckId = truckId;
  booking.assignedDriverId = driverId;
  transitionBooking(booking, "Assigned");
  return snapshotBooking(booking);
}

function assignedTripFor(userId, bookingId) {
  var booking = partnerBookingFor(userId, bookingId, false);
  if (booking.assignedPartnerId !== userId) {
    throw new MockApiError("This trip is not assigned to your partner account.", 403);
  }
  return booking;
}

async function updatePartnerTripStatus(userId, bookingId, nextStatus) {
  await wait(180);
  var booking = assignedTripFor(userId, bookingId);
  if (nextStatus !== "Picked up" && nextStatus !== "In transit" && nextStatus !== "Completed") {
    throw new MockApiError("Choose a supported trip milestone.", 400);
  }
  if (nextStatus === "Picked up" && (!booking.assignedTruckId || !booking.assignedDriverId)) {
    throw new MockApiError("Assign a truck and driver before pickup.", 409);
  }
  transitionBooking(booking, nextStatus);
  return snapshotBooking(booking);
}

async function deliverPartnerTrip(userId, bookingId, document) {
  await wait(250);
  var booking = assignedTripFor(userId, bookingId);
  if (booking.status !== "In transit") {
    throw new MockApiError("A trip must be in transit before delivery can be recorded.", 409);
  }
  if (!validPartnerDocument(document)) {
    throw new MockApiError("Upload proof of delivery as a PDF, JPG, or PNG up to 5 MB.", 400);
  }
  booking.proofOfDelivery = {
    name: document.name.trim(),
    sizeBytes: Number(document.sizeBytes),
    mimeType: document.mimeType,
    uploadedAt: new Date().toISOString()
  };
  transitionBooking(booking, "Delivered");
  booking.payment.deliveryAmountPaid = booking.payment.balanceDue;
  booking.payment.amountPaid = booking.payment.total;
  booking.payment.balanceDue = 0;
  booking.payment.status = "Paid in full";
  return snapshotBooking(booking);
}

async function completePartnerTrip(userId, bookingId) {
  await wait(150);
  var booking = assignedTripFor(userId, bookingId);
  if (!booking.proofOfDelivery) {
    throw new MockApiError("Proof of delivery is required before completing this trip.", 409);
  }
  transitionBooking(booking, "Completed");
  return snapshotBooking(booking);
}

async function getAdminDashboard(userId) {
  await wait(180);
  requireAdmin(userId);
  return Object.freeze({
    profile: snapshotPartnerProfile(),
    rates: Object.freeze(Object.assign({}, currentPricing)),
    bookings: Object.freeze(bookings.map(snapshotBooking)),
    refundRequests: Object.freeze(bookings
      .filter(function (booking) {
        return booking.payment.refundStatus === "Pending review";
      })
      .map(snapshotBooking))
  });
}

async function verifyPartner(userId, decision) {
  await wait(180);
  requireAdmin(userId);
  if (decision !== "Verified" && decision !== "Rejected") {
    throw new MockApiError("Choose approve or reject for this partner review.", 400);
  }
  if (partnerProfile.verificationStatus !== "Pending verification") {
    throw new MockApiError("This partner has no pending verification review.", 409);
  }
  partnerProfile.verificationStatus = decision;
  return snapshotPartnerProfile();
}

async function updateAdminRates(userId, request) {
  await wait(180);
  requireAdmin(userId);
  if (!request || typeof request !== "object") {
    throw new MockApiError("Enter the complete sample rate schedule.", 400);
  }
  var limits = {
    baseFare: 100000,
    ratePerKm: 10000,
    minimumFare: 1000000,
    tolls: 100000,
    loadingCharges: 100000,
    taxRate: 1
  };
  var nextRates = {};
  Object.keys(limits).forEach(function (key) {
    var rawValue = request[key];
    if (rawValue === undefined || rawValue === null
      || (typeof rawValue === "string" && rawValue.trim() === "")) {
      throw new MockApiError("Enter every sample rate value before saving.", 400);
    }
    var value = Number(rawValue);
    if (!Number.isFinite(value) || value < 0 || value > limits[key]) {
      throw new MockApiError("Enter valid non-negative rate values within the allowed demo limits.", 400);
    }
    nextRates[key] = key === "taxRate"
      ? Math.round(value * 10000) / 10000
      : roundToCurrency(value);
  });
  currentPricing = Object.assign({}, currentPricing, nextRates);
  return Object.freeze(Object.assign({}, currentPricing));
}

async function processAdminRefund(userId, bookingId) {
  await wait(180);
  requireAdmin(userId);
  var booking = bookings.find(function (record) {
    return record.id === bookingId;
  });
  if (!booking) {
    throw new MockApiError("Booking not found.", 404);
  }
  if (booking.status !== "Cancelled" || booking.payment.refundStatus !== "Pending review") {
    throw new MockApiError("This booking has no refund awaiting processing.", 409);
  }
  booking.payment.refundStatus = "Processed";
  booking.payment.refundProcessedAt = new Date().toISOString();
  booking.payment.status = "Refunded";
  return snapshotBooking(booking);
}

export const mockApi = Object.freeze({
  login: login,
  registerCustomer: registerCustomer,
  searchRoutes: searchRoutes,
  createBooking: createBooking,
  payBooking: payBooking,
  listBookings: listBookings,
  cancelBooking: cancelBooking,
  getPartnerDashboard: getPartnerDashboard,
  savePartnerProfile: savePartnerProfile,
  addPartnerTruck: addPartnerTruck,
  setPartnerTruckActive: setPartnerTruckActive,
  addPartnerDriver: addPartnerDriver,
  setPartnerDriverActive: setPartnerDriverActive,
  acceptPartnerJob: acceptPartnerJob,
  rejectPartnerJob: rejectPartnerJob,
  assignPartnerTrip: assignPartnerTrip,
  updatePartnerTripStatus: updatePartnerTripStatus,
  deliverPartnerTrip: deliverPartnerTrip,
  completePartnerTrip: completePartnerTrip,
  getAdminDashboard: getAdminDashboard,
  verifyPartner: verifyPartner,
  updateAdminRates: updateAdminRates,
  processAdminRefund: processAdminRefund,
  getSession: getSession,
  logout: logout
});

export { MockApiError };
