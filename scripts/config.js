export const APP_CONFIG = Object.freeze({
  appName: "FR8",
  phase: 5,
  sessionDurationMinutes: 30,
  demoOnly: true,
  pricing: Object.freeze({
    currency: "INR",
    baseFare: 750,
    ratePerKm: 28,
    minimumFare: 1500,
    tolls: 180,
    loadingCharges: 250,
    taxRate: 0.05
  }),
  truckTypes: Object.freeze([
    Object.freeze({ id: "light", label: "Light truck", maxPayloadKg: 1000 }),
    Object.freeze({ id: "medium", label: "Medium truck", maxPayloadKg: 5000 }),
    Object.freeze({ id: "heavy", label: "Heavy truck", maxPayloadKg: 12000 })
  ]),
  mockLanes: Object.freeze([
    Object.freeze({ origin: "Northport", destination: "Riverton", distanceKm: 250 }),
    Object.freeze({ origin: "Northport", destination: "Eastbay", distanceKm: 10 })
  ]),
  mockScenarios: Object.freeze({
    searchErrorOrigin: "Service Error"
  }),
  payment: Object.freeze({
    advancePercent: 30,
    deliveryPercent: 70
  }),
  cancellation: Object.freeze({
    fullRefundBeforePartnerAcceptance: true,
    feeAfterAcceptancePercent: 10,
    allowedAfterPickup: false
  }),
  bookingStatuses: Object.freeze([
    "Draft",
    "Payment pending",
    "Requested",
    "Accepted",
    "Assigned",
    "Picked up",
    "In transit",
    "Delivered",
    "Completed",
    "Cancelled"
  ]),
  validBookingTransitions: Object.freeze({
    Draft: Object.freeze(["Payment pending", "Cancelled"]),
    "Payment pending": Object.freeze(["Requested", "Cancelled"]),
    Requested: Object.freeze(["Accepted", "Cancelled"]),
    Accepted: Object.freeze(["Assigned", "Cancelled"]),
    Assigned: Object.freeze(["Picked up", "Cancelled"]),
    "Picked up": Object.freeze(["In transit"]),
    "In transit": Object.freeze(["Delivered"]),
    Delivered: Object.freeze(["Completed"]),
    Completed: Object.freeze([]),
    Cancelled: Object.freeze([])
  }),
  partnerRejection: Object.freeze({
    offerToNextEligiblePartner: true,
    eligiblePartnerIds: Object.freeze(["demo-partner", "demo-partner-next"])
  }),
  partnerUploads: Object.freeze({
    maxFileSizeBytes: 5242880,
    allowedMimeTypes: Object.freeze(["application/pdf", "image/jpeg", "image/png"])
  }),
  partnerDemo: Object.freeze({
    companyName: "Taylor Freight",
    registrationNumber: "TF-DEMO-2048",
    verificationStatus: "Verified",
    documents: Object.freeze([
      Object.freeze({
        type: "Business registration",
        name: "taylor-freight-registration.pdf",
        sizeBytes: 284000,
        mimeType: "application/pdf"
      }),
      Object.freeze({
        type: "Insurance certificate",
        name: "taylor-freight-insurance.pdf",
        sizeBytes: 342000,
        mimeType: "application/pdf"
      })
    ]),
    trucks: Object.freeze([
      Object.freeze({ id: "truck-light-01", label: "City Runner", plateNumber: "FR8-LT-101", truckType: "light", capacityKg: 1000, active: true }),
      Object.freeze({ id: "truck-medium-01", label: "Freight Hauler", plateNumber: "FR8-MD-205", truckType: "medium", capacityKg: 5000, active: true }),
      Object.freeze({ id: "truck-heavy-01", label: "Heavy Mover", plateNumber: "FR8-HV-309", truckType: "heavy", capacityKg: 12000, active: true })
    ]),
    drivers: Object.freeze([
      Object.freeze({ id: "driver-01", name: "Sam Rivera", phone: "+1 555 010 2040", licenseNumber: "DL-DEMO-104", active: true }),
      Object.freeze({ id: "driver-02", name: "Morgan Chen", phone: "+1 555 010 2080", licenseNumber: "DL-DEMO-208", active: true })
    ])
  }),
  roles: Object.freeze({
    customer: "Customer",
    partner: "Transport Partner",
    admin: "Admin"
  })
});

export const DEMO_ACCOUNTS = Object.freeze({
  customer: Object.freeze({
    id: "demo-customer",
    name: "Alex Morgan",
    email: "customer@fr8.demo",
    password: "FR8Customer!23",
    role: "customer"
  }),
  partner: Object.freeze({
    id: "demo-partner",
    name: "Taylor Freight",
    email: "partner@fr8.demo",
    password: "FR8Partner!23",
    role: "partner"
  }),
  admin: Object.freeze({
    id: "demo-admin",
    name: "Jordan Lee",
    email: "admin@fr8.demo",
    password: "FR8Admin!23",
    role: "admin"
  })
});
