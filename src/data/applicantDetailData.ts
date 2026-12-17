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

export interface ProcessStepperItem {
  key: "employmentContract" | "contract" | "flightTicket";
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
  contractInfo: {
    contractReference: string;
    destinationCountry: string;
    contractDuration: string;
    visaCategory: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    statusText: string;
  };
  paymentInfo: {
    statusText: string;
    channel: string;
  };
}

export const APPLICANT_DETAIL_STORAGE_KEY = "lmis_demo_applicant_detail_v1";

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
    contractReference: "CNT-2026-10573645",
    destinationCountry: "Saudi Arabia",
    contractDuration: "24 Months",
    visaCategory: "Domestic Worker (House Maid)",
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
};

export function cloneInitialApplicantDetailData(): ApplicantDetailData {
  return {
    ...INITIAL_APPLICANT_DETAIL_DATA,
    processSteps: INITIAL_APPLICANT_DETAIL_DATA.processSteps.map((s) => ({ ...s })),
    timelineSteps: INITIAL_APPLICANT_DETAIL_DATA.timelineSteps.map((s) => ({
      ...s,
    })),
    documents: INITIAL_APPLICANT_DETAIL_DATA.documents.map((d) => ({ ...d })),
    contractInfo: { ...INITIAL_APPLICANT_DETAIL_DATA.contractInfo },
    emergencyContact: { ...INITIAL_APPLICANT_DETAIL_DATA.emergencyContact },
    paymentInfo: { ...INITIAL_APPLICANT_DETAIL_DATA.paymentInfo },
  };
}

function isValidApplicantDetailData(val: unknown): val is ApplicantDetailData {
  if (!val || typeof val !== "object") return false;
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.fullName === "string" &&
    typeof obj.headerReference === "string" &&
    typeof obj.createdDate === "string" &&
    Array.isArray(obj.timelineSteps) &&
    obj.timelineSteps.length === 6 &&
    Array.isArray(obj.processSteps) &&
    obj.processSteps.length === 3 &&
    Array.isArray(obj.documents) &&
    Boolean(obj.contractInfo && obj.emergencyContact && obj.paymentInfo)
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
