export type IssuedMilestoneState = "completed" | "pending" | "unknown";

export type TimelineStepKey =
  | "submitted"
  | "payment"
  | "checked"
  | "verified"
  | "issued"
  | "departed";

export interface TimelineStepItem {
  key: TimelineStepKey;
  label: string;
  status: IssuedMilestoneState;
  dateTimeText: string;
}

export type ProcessStepKey = "employmentContract" | "contract" | "flightTicket";

export interface ProcessStepperItem {
  key: ProcessStepKey;
  label: string;
  badgeText: string;
  state: "completed" | "in_progress" | "pending";
  isActive: boolean;
}

export interface DocumentItem {
  id: string;
  name: string;
  lastUpdate: string;
  count: number;
  status: "Approved" | "Pending";
  detail: string;
}

export interface FlightTicketData {
  headerActionLabel: string;
  pnr: string;
  activeBadge: string;
  bookedBadge: string;
  paidBadge: string;
  fullName: string;
  laborId: string;
  gender: string;
  passportNo: string;
  birthDate: string;
  destination: string;
  bookingReference: string;
  paymentReference: string;
  paidBy: string;
  createdAt: string;
  paidAt: string;
  ticketedAt: string;
  expiresAt: string;
  lastUpdated: string;
  ticketLink: string;
  itinerary: {
    tripHeader: string;
    preparedFor: string;
    departureDayLabel: string;
    tripTag: string;
    duration: string;
    cabin: string;
    status: string;
    stops: string;
    originCode: string;
    originCity: string;
    departureDateTime: string;
    flightNumber: string;
    destinationCode: string;
    destinationCity: string;
    arrivalDateTime: string;
    agencyName: string;
    agentName: string;
    agencyEmail: string;
    agencyPhone: string;
  };
}

export interface ContractInfoData {
  beginningOfContract: string;
  endingOfContract: string;
  passportNumber: string;
  visaNumber: string;
  employerCity: string;
  employerFullName: string;
  employerPhone: string;
  alternativePhone: string;
  houseNumber: string;
}

export interface ApplicantDetailData {
  fullName: string;
  headerReference: string;
  showExplicitLaborId: boolean;
  laborId: string;
  showPassport: boolean;
  passportNo: string;
  gender: string;
  age: string;
  maritalStatus: string;
  phoneNumber: string;
  dateOfBirth: string;
  country: string;
  jobPosition: string;
  createdDate: string;
  medicalStatus: string;
  overallSubmissionLabel: string;
  processSteps: ProcessStepperItem[];
  timelineSteps: TimelineStepItem[];
  documents: DocumentItem[];
  contractInfo: ContractInfoData;
  emergencyContact: {
    name: string;
    relationship: string;
    statusText: string;
  };
  paymentInfo: {
    statusText: string;
    channel: string;
  };
  flightTicket: FlightTicketData;
}

export const APPLICANT_DETAIL_STORAGE_KEY = "lmis_demo_applicant_detail_v2";

export const INITIAL_APPLICANT_DETAIL_DATA: ApplicantDetailData = {
  fullName: "haregewoyin kefelegh asfawu",
  headerReference: "EF10573645",
  showExplicitLaborId: false,
  laborId: "EF10573645",
  showPassport: false,
  passportNo: "EQ7788990",
  gender: "Female",
  age: "23",
  maritalStatus: "Single",
  phoneNumber: "251968478311",
  dateOfBirth: "2003-01-18",
  country: "Saudi Arabia",
  jobPosition: "House Maid",
  createdDate: "Mon Jun 29 2026",
  medicalStatus: "Approved",
  overallSubmissionLabel: "Submitted",
  processSteps: [
    {
      key: "employmentContract",
      label: "Employment Contract",
      badgeText: "Completed",
      state: "completed",
      isActive: false,
    },
    {
      key: "contract",
      label: "Contract",
      badgeText: "Completed",
      state: "completed",
      isActive: true,
    },
    {
      key: "flightTicket",
      label: "Flight Ticket",
      badgeText: "In Progress",
      state: "in_progress",
      isActive: false,
    },
  ],
  timelineSteps: [
    {
      key: "submitted",
      label: "Submitted on",
      status: "completed",
      dateTimeText: "Pending",
    },
    {
      key: "payment",
      label: "Payment Verified on",
      status: "completed",
      dateTimeText: "09 Jul, 15:29",
    },
    {
      key: "checked",
      label: "Checked on",
      status: "completed",
      dateTimeText: "11 Jul, 20:36",
    },
    {
      key: "verified",
      label: "Verified on",
      status: "completed",
      dateTimeText: "11 Jul, 21:07",
    },
    {
      key: "issued",
      label: "Issued on",
      status: "completed",
      dateTimeText: "11 Jul, 21:16",
    },
    {
      key: "departed",
      label: "Departed on",
      status: "pending",
      dateTimeText: "Pending",
    },
  ],
  documents: [
    {
      id: "doc-employment-contract",
      name: "Employment Contract",
      lastUpdate: "July 9, 2026",
      count: 1,
      status: "Approved",
      detail: "Signed employment agreement verified by agency.",
    },
    {
      id: "doc-passport",
      name: "Passport",
      lastUpdate: "July 9, 2026",
      count: 1,
      status: "Approved",
      detail: "Passport bio-page scan uploaded and verified.",
    },
    {
      id: "doc-working-visa",
      name: "Working Visa",
      lastUpdate: "July 9, 2026",
      count: 1,
      status: "Approved",
      detail: "Destination work visa authorization attached.",
    },
    {
      id: "doc-emergency-contact",
      name: "Emergency Contact",
      lastUpdate: "July 9, 2026",
      count: 1,
      status: "Approved",
      detail: "Emergency family contact record approved.",
    },
    {
      id: "doc-insurance",
      name: "Insurance",
      lastUpdate: "July 9, 2026",
      count: 1,
      status: "Approved",
      detail: "Worker coverage policy verified.",
    },
    {
      id: "doc-original-id",
      name: "Original ID",
      lastUpdate: "July 9, 2026",
      count: 1,
      status: "Approved",
      detail: "National identification copy approved.",
    },
    {
      id: "doc-coc",
      name: "Coc",
      lastUpdate: "July 9, 2026",
      count: 1,
      status: "Pending",
      detail: "Certificate of Competency awaiting final review.",
    },
    {
      id: "doc-college-certificate",
      name: "College Certificate",
      lastUpdate: "July 9, 2026",
      count: 1,
      status: "Pending",
      detail: "Academic certificate awaiting verification.",
    },
  ],
  contractInfo: {
    beginningOfContract: "07/11/2026",
    endingOfContract: "07/11/2028",
    passportNumber: "EQ7788990",
    visaNumber: "289366453",
    employerCity: "Riyadh",
    employerFullName: "AL-RASHID HOUSEHOLD",
    employerPhone: "55040778",
    alternativePhone: "55040778",
    houseNumber: "11856",
  },
  emergencyContact: {
    name: "Kefelegh Asfawu",
    relationship: "Parent / Guardian",
    statusText: "Approved (July 9, 2026)",
  },
  paymentInfo: {
    statusText: "Payment Verified on 09 Jul, 15:29",
    channel: "Tele Birr Business",
  },
  flightTicket: {
    headerActionLabel: "Already Booked",
    pnr: "JPBMK9",
    activeBadge: "ACTIVE",
    bookedBadge: "BOOKED",
    paidBadge: "Paid",
    fullName: "HAREGEWOYIN KEFELEGH ASFAWU",
    laborId: "EF10573645",
    gender: "Female",
    passportNo: "EQ7788990",
    birthDate: "18 Jan 2003",
    destination: "Saudi Arabia",
    bookingReference: "0715282907000",
    paymentReference: "DKC83QU8XI",
    paidBy: "Ms HAREGEWOYIN KEFELEGH ASFAWU",
    createdAt: "12 Jul 2026, 15:07",
    paidAt: "12 Jul 2026, 16:44",
    ticketedAt: "12 Jul 2026, 20:25",
    expiresAt: "12 Jul 2026, 21:07",
    lastUpdated: "12 Jul 2026, 20:25",
    ticketLink: "Available",
    itinerary: {
      tripHeader: "20 Jul 2026 - 21 Jul 2026 Trip to Riyadh",
      preparedFor: "Ms HAREGEWOYIN KEFELEGH ASFAWU",
      departureDayLabel: "Monday 20 Jul",
      tripTag: "TRIP TO ADD",
      duration: "3h 40m",
      cabin: "Economy",
      status: "Confirmed",
      stops: "0 stops",
      originCode: "ADD",
      originCity: "Addis Ababa",
      departureDateTime: "Mon, Jul 20, 2026 21:55",
      flightNumber: "ET402",
      destinationCode: "RUH",
      destinationCity: "Riyadh",
      arrivalDateTime: "Tue, Jul 21, 2026 01:35",
      agencyName: "KELALA TRAVEL AGENCY",
      agentName: "KELALA TRAVEL AGENCY",
      agencyEmail: "kelalatravelagency@gmail.com",
      agencyPhone: "+251935518889",
    },
  },
};

export const KUWAIT_VIDEO_SAMPLE_DATA: ApplicantDetailData = {
  fullName: "KEDIJA AMAN ABESHA",
  headerReference: "EF13284276",
  showExplicitLaborId: false,
  laborId: "EF13284276",
  showPassport: false,
  passportNo: "EP8505260",
  gender: "Female",
  age: "41",
  maritalStatus: "Single",
  phoneNumber: "251940454349",
  dateOfBirth: "1985-01-09",
  country: "Kuwait",
  jobPosition: "House Maid",
  createdDate: "Tue Oct 20 2026",
  medicalStatus: "Approved",
  overallSubmissionLabel: "Submitted",
  processSteps: [
    {
      key: "employmentContract",
      label: "Employment Contract",
      badgeText: "Completed",
      state: "completed",
      isActive: false,
    },
    {
      key: "contract",
      label: "Contract",
      badgeText: "Completed",
      state: "completed",
      isActive: false,
    },
    {
      key: "flightTicket",
      label: "Flight Ticket",
      badgeText: "Completed",
      state: "completed",
      isActive: true,
    },
  ],
  timelineSteps: [
    {
      key: "submitted",
      label: "Submitted on",
      status: "completed",
      dateTimeText: "Pending",
    },
    {
      key: "payment",
      label: "Payment Verified on",
      status: "completed",
      dateTimeText: "20 Oct, 16:56",
    },
    {
      key: "checked",
      label: "Checked on",
      status: "completed",
      dateTimeText: "28 Oct, 15:04",
    },
    {
      key: "verified",
      label: "Verified on",
      status: "completed",
      dateTimeText: "09 Nov, 19:18",
    },
    {
      key: "issued",
      label: "Issued on",
      status: "completed",
      dateTimeText: "10 Nov, 07:39",
    },
    {
      key: "departed",
      label: "Departed on",
      status: "pending",
      dateTimeText: "Pending",
    },
  ],
  documents: INITIAL_APPLICANT_DETAIL_DATA.documents.map((d) => ({
    ...d,
    lastUpdate: "October 20, 2026",
    status: "Approved",
  })),
  contractInfo: {
    beginningOfContract: "10/19/2026",
    endingOfContract: "10/19/2028",
    passportNumber: "EP8505260",
    visaNumber: "289366453",
    employerCity: "Al Finţās",
    employerFullName: "ULQADER MOHAMMAD ABDULRHIMAN AHMED",
    employerPhone: "99040778",
    alternativePhone: "99040778",
    houseNumber: "11856",
  },
  emergencyContact: {
    name: "AMAN ABESHA",
    relationship: "Parent / Guardian",
    statusText: "Approved (October 20, 2026)",
  },
  paymentInfo: {
    statusText: "Payment Verified on 20 Oct, 16:56",
    channel: "Tele Birr Business",
  },
  flightTicket: {
    headerActionLabel: "Already Booked",
    pnr: "JPBMK9",
    activeBadge: "ACTIVE",
    bookedBadge: "BOOKED",
    paidBadge: "Paid",
    fullName: "KEDIJA AMAN ABESHA",
    laborId: "EF13284276",
    gender: "Female",
    passportNo: "EP8505260",
    birthDate: "9 Jan 1985",
    destination: "Kuwait",
    bookingReference: "0715282907000",
    paymentReference: "DKC83QU8XI",
    paidBy: "Ms KEDIJA AMAN ABESHA",
    createdAt: "12 Nov 2026, 15:07",
    paidAt: "12 Nov 2026, 16:44",
    ticketedAt: "12 Nov 2026, 20:25",
    expiresAt: "12 Nov 2026, 21:07",
    lastUpdated: "12 Nov 2026, 20:25",
    ticketLink: "Available",
    itinerary: {
      tripHeader: "20 Nov 2026 - 21 Nov 2026 Trip to Kuwait",
      preparedFor: "Ms KEDIJA AMAN ABESHA",
      departureDayLabel: "Friday 20 Nov",
      tripTag: "TRIP TO ADD",
      duration: "4h 20m",
      cabin: "Economy",
      status: "Confirmed",
      stops: "0 stops",
      originCode: "ADD",
      originCity: "Addis Ababa",
      departureDateTime: "Fri, Nov 20, 2026 21:55",
      flightNumber: "ET620",
      destinationCode: "KWI",
      destinationCity: "Kuwait",
      arrivalDateTime: "Sat, Nov 21, 2026 02:15",
      agencyName: "KELALA TRAVEL AGENCY",
      agentName: "KELALA TRAVEL AGENCY",
      agencyEmail: "kelalatravelagency@gmail.com",
      agencyPhone: "+251935518889",
    },
  },
};

export function cloneApplicantDetailPreset(
  source: ApplicantDetailData
): ApplicantDetailData {
  return {
    ...source,
    processSteps: source.processSteps.map((s) => ({ ...s })),
    timelineSteps: source.timelineSteps.map((s) => ({ ...s })),
    documents: source.documents.map((d) => ({ ...d })),
    contractInfo: { ...source.contractInfo },
    emergencyContact: { ...source.emergencyContact },
    paymentInfo: { ...source.paymentInfo },
    flightTicket: {
      ...source.flightTicket,
      itinerary: { ...source.flightTicket.itinerary },
    },
  };
}

export function cloneInitialApplicantDetailData(): ApplicantDetailData {
  return cloneApplicantDetailPreset(INITIAL_APPLICANT_DETAIL_DATA);
}

function isValidApplicantDetailData(val: unknown): val is ApplicantDetailData {
  if (!val || typeof val !== "object") return false;
  const obj = val as Record<string, unknown>;
  const contractInfo = obj.contractInfo as Record<string, unknown> | undefined;
  const flightTicket = obj.flightTicket as Record<string, unknown> | undefined;
  return (
    typeof obj.fullName === "string" &&
    typeof obj.headerReference === "string" &&
    typeof obj.createdDate === "string" &&
    Array.isArray(obj.timelineSteps) &&
    obj.timelineSteps.length === 6 &&
    Array.isArray(obj.processSteps) &&
    obj.processSteps.length === 3 &&
    Array.isArray(obj.documents) &&
    Boolean(
      contractInfo &&
        typeof contractInfo.beginningOfContract === "string" &&
        typeof contractInfo.employerFullName === "string" &&
        obj.emergencyContact &&
        obj.paymentInfo &&
        flightTicket &&
        typeof flightTicket.pnr === "string" &&
        flightTicket.itinerary
    )
  );
}

export function loadApplicantDetailData(): ApplicantDetailData {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return cloneInitialApplicantDetailData();
    }
    const raw = window.localStorage.getItem(APPLICANT_DETAIL_STORAGE_KEY);
    if (raw === null) {
      const defaults = cloneInitialApplicantDetailData();
      saveApplicantDetailData(defaults);
      return defaults;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isValidApplicantDetailData(parsed)) {
      console.warn(
        "[LMIS Demo] Invalid applicant detail data in localStorage; restoring defaults."
      );
      const defaults = cloneInitialApplicantDetailData();
      saveApplicantDetailData(defaults);
      return defaults;
    }
    return parsed;
  } catch (err) {
    console.warn(
      "[LMIS Demo] Failed to read applicant detail localStorage; restoring defaults.",
      err
    );
    const defaults = cloneInitialApplicantDetailData();
    saveApplicantDetailData(defaults);
    return defaults;
  }
}

export function saveApplicantDetailData(data: ApplicantDetailData): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(
      APPLICANT_DETAIL_STORAGE_KEY,
      JSON.stringify(data)
    );
  } catch (err) {
    console.error(
      "[LMIS Demo] Unable to persist applicant detail data to localStorage:",
      err
    );
  }
}

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatToLmis24HrTimestamp(
  dateIso: string,
  time24: string
): string {
  const dateParts = dateIso.split("-");
  const cleanTime = /^\d{2}:\d{2}$/.test(time24) ? time24 : "00:00";
  if (dateParts.length !== 3) return cleanTime;
  const monthIdx = Number(dateParts[1]) - 1;
  const dayPadded = dateParts[2].padStart(2, "0");
  const monthName = SHORT_MONTHS[monthIdx];
  if (!monthName) return `${dateIso}, ${cleanTime}`;
  return `${dayPadded} ${monthName}, ${cleanTime}`;
}
