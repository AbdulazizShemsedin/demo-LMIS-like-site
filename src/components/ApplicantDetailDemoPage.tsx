import { useState } from "react";

export type IssuedMilestoneState = "completed" | "pending" | "unknown";

interface ApplicantDetailDemoPageProps {
  initialIssuedState?: IssuedMilestoneState;
  initialShowPassport?: boolean;
  initialShowExplicitLaborId?: boolean;
  onIssuedStateChange?: (state: IssuedMilestoneState) => void;
}

type DetailTab =
  | "Contract Information"
  | "Emergency Contact"
  | "Documents"
  | "Payment";

interface DocumentItem {
  id: string;
  name: string;
  lastUpdate: string;
  count: number;
  status: "Approved" | "Pending";
  detail: string;
}

const DOCUMENTS_LIST: readonly DocumentItem[] = [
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
];

function StatusCircleCheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 12.2l2.3 2.3 4.7-4.8" />
    </svg>
  );
}

function StatusClockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 7.5v4.8l3 1.8" />
    </svg>
  );
}

function TimelineCardIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-[#0d5c52]"
      aria-hidden="true"
    >
      <path d="M4 9V5h4M4 5l4 4" />
      <path d="M20 9V5h-4M20 5l-4 4" />
      <path d="M4 15v4h4M4 19l4-4" />
      <path d="M20 15v4h-4M20 19l-4-4" />
    </svg>
  );
}

function SaudiFlagCircle() {
  return (
    <span
      aria-hidden="true"
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#006c35] text-white"
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
        <path
          d="M6 9.5h12M7.5 7.5c1.5 1 3 0 4.5 0s3 1 4.5 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M7 14.5h10M15.5 13l1.5 1.5-1.5 1.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function ApplicantDetailDemoPage({
  initialIssuedState = "completed",
  initialShowPassport = false,
  initialShowExplicitLaborId = false,
  onIssuedStateChange,
}: ApplicantDetailDemoPageProps) {
  const [issuedState, setIssuedState] =
    useState<IssuedMilestoneState>(initialIssuedState);
  const [showPassport, setShowPassport] = useState<boolean>(initialShowPassport);
  const [showExplicitLaborId, setShowExplicitLaborId] = useState<boolean>(
    initialShowExplicitLaborId
  );
  const [activeTab, setActiveTab] = useState<DetailTab>("Documents");
  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);

  const handleSetIssuedState = (next: IssuedMilestoneState) => {
    setIssuedState(next);
    onIssuedStateChange?.(next);
  };

  return (
    <div className="space-y-4">
      {/* Compact Dev-only Simulation Strip */}
      <section
        aria-label="Developer Simulation Controls"
        className="rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-950"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <span className="font-semibold uppercase tracking-wide text-[11px] text-amber-900">
              Mode B Simulation Controls:
            </span>{" "}
            <span className="text-[11px] text-amber-800">
              Test right-side timeline milestone state &amp; optional sidebar
              identifiers.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 rounded-md border border-amber-300 bg-white p-0.5">
              {(["completed", "pending", "unknown"] as IssuedMilestoneState[]).map(
                (stateOption) => (
                  <button
                    key={stateOption}
                    type="button"
                    onClick={() => handleSetIssuedState(stateOption)}
                    className={`rounded px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                      issuedState === stateOption
                        ? "bg-[#0d5c52] text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {stateOption}
                  </button>
                )
              )}
            </div>

            <label className="flex cursor-pointer items-center gap-1.5 rounded border border-amber-300 bg-white px-2 py-1 text-[11px] font-medium text-gray-700">
              <input
                type="checkbox"
                checked={showPassport}
                onChange={(e) => setShowPassport(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#0d5c52]"
              />
              <span>Show Passport No</span>
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 rounded border border-amber-300 bg-white px-2 py-1 text-[11px] font-medium text-gray-700">
              <input
                type="checkbox"
                checked={showExplicitLaborId}
                onChange={(e) => setShowExplicitLaborId(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#0d5c52]"
              />
              <span>Show Explicit Labor ID</span>
            </label>
          </div>
        </div>
      </section>

      {/* Main LMIS Detail Page Grid: Left Sidebar + Right Workspace */}
      <div className="flex flex-col items-start gap-5 lg:flex-row">
        {/* Left Sidebar */}
        <aside className="w-full shrink-0 rounded-lg border border-gray-100 bg-white px-5 py-6 shadow-[0_1px_4px_rgba(0,0,0,0.03)] lg:w-[228px]">
          <div className="flex flex-col items-center text-center">
            {/* Circular applicant portrait placeholder */}
            <div
              className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-[#e9e4dc]"
              aria-label="Applicant Portrait"
            >
              <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                <rect width="64" height="64" fill="#d8cfc4" />
                <rect x="18" y="4" width="28" height="22" fill="#e8e2d9" opacity="0.5" />
                <circle cx="32" cy="24" r="9.5" fill="#7c5643" />
                <path
                  d="M22.5 22c0-6.2 4.2-10.5 9.5-10.5s9.5 4.3 9.5 10.5c-1.8-2.8-5.2-4.2-9.5-4.2s-7.7 1.4-9.5 4.2z"
                  fill="#231c18"
                />
                <path
                  d="M15 64c1.2-13.5 7.6-21 17-21s15.8 7.5 17 21H15z"
                  fill="#a67c68"
                />
                <path
                  d="M25 43.5c2 3 4.4 4.5 7 4.5s5-1.5 7-4.5"
                  fill="none"
                  stroke="#5b3e31"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <h1
              data-testid="applicant-name"
              className="mt-3 text-[15px] font-bold leading-[1.3] text-[#111827]"
            >
              haregewoyin{" "}
              <br />
              kefelegh asfawu
            </h1>
            <p className="mt-1 text-[11px] font-normal tracking-wide text-[#6b7280]">
              EF10573645
            </p>
          </div>

          <dl className="mt-6 space-y-4 text-left">
            {showExplicitLaborId && (
              <div>
                <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                  <span className="inline-block h-3.5 w-3.5 text-center text-[11px] text-[#8b95a5]">
                    #
                  </span>
                  <span>Labor ID</span>
                </dt>
                <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                  EF10573645
                </dd>
              </div>
            )}

            {showPassport && (
              <div>
                <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                  <span className="inline-block h-3.5 w-3.5 text-center text-[11px] text-[#8b95a5]">
                    P
                  </span>
                  <span>Passport No</span>
                </dt>
                <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                  EQ7788990
                </dd>
              </div>
            )}

            {/* Gender */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="14" r="4.5" />
                  <path d="M13.2 10.8L18 6M15 6h3v3M10 18.5V22M8 20.5h4" />
                </svg>
                <span>Gender</span>
              </dt>
              <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                Female
              </dd>
            </div>

            {/* Age */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 20a7 7 0 0 1 14 0H5z" />
                </svg>
                <span>Age</span>
              </dt>
              <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                23
              </dd>
            </div>

            {/* Marital Status */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <circle cx="8" cy="8" r="2.6" />
                  <circle cx="16" cy="8" r="2.6" />
                  <path d="M3.5 18.5c0-2.8 2-4.8 4.5-4.8s4.5 2 4.5 4.8h-9zm8 0c0-2.8 2-4.8 4.5-4.8s4.5 2 4.5 4.8h-9z" />
                </svg>
                <span>Marital Status</span>
              </dt>
              <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                Single
              </dd>
            </div>

            {/* Phone Number */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.12.37 2.33.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.27.2 2.48.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z" />
                </svg>
                <span>Phone Number</span>
              </dt>
              <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                251968478311
              </dd>
            </div>

            {/* Date of Birth */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <rect x="4" y="5" width="16" height="15" rx="2" />
                  <path
                    d="M8 3v3M16 3v3M4 9.5h16"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                  />
                </svg>
                <span>Date of Birth</span>
              </dt>
              <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                2003-01-18
              </dd>
            </div>

            {/* Country */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3.5 12h17M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
                </svg>
                <span>Country</span>
              </dt>
              <dd className="mt-1.5 ml-1.5 border-l border-[#0d5c52]/30 pl-2.5">
                <div className="flex items-center gap-2 rounded bg-[#eff7f6] px-2.5 py-2 text-[12px] font-medium text-[#111827]">
                  <SaudiFlagCircle />
                  <span>Saudi Arabia</span>
                </div>
              </dd>
            </div>

            {/* Job Position */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <path d="M9 4h6a1 1 0 0 1 1 1v2h4a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1h4V5a1 1 0 0 1 1-1zm1 3h4V5.5h-4V7z" />
                </svg>
                <span>Job Position</span>
              </dt>
              <dd className="mt-1.5 ml-1.5 border-l border-[#0d5c52]/30 pl-2.5">
                <div className="rounded bg-[#eff7f6] px-2.5 py-2 text-[12px] font-medium text-[#111827]">
                  House Maid
                </div>
              </dd>
            </div>

            {/* Created Date */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <rect x="4" y="5" width="16" height="15" rx="2" />
                  <path
                    d="M8 3v3M16 3v3M4 9.5h16"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                  />
                </svg>
                <span>Created Date</span>
              </dt>
              <dd className="mt-1.5 ml-1.5 border-l border-[#0d5c52]/30 pl-2.5">
                <div className="rounded bg-[#eff7f6] px-2.5 py-2 text-[12px] font-medium text-[#111827]">
                  Mon Jun 29 2026
                </div>
              </dd>
            </div>

            {/* Medical Status */}
            <div>
              <dt className="flex items-center gap-2 text-[11.5px] text-[#6b7280]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#8b95a5]"
                  aria-hidden="true"
                >
                  <rect x="5" y="10" width="14" height="10" rx="2" />
                  <path
                    d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
                <span>Medical Status</span>
              </dt>
              <dd className="mt-1.5 ml-1.5 border-l border-[#0d5c52]/30 pl-2.5">
                <div className="rounded bg-[#eff7f6] px-2.5 py-2">
                  <span className="inline-block rounded bg-[#d8f3e2] px-2 py-0.5 text-[11px] font-medium text-[#166534]">
                    Approved
                  </span>
                </div>
              </dd>
            </div>
          </dl>
        </aside>

        {/* Right Side Area: Process Timeline Top + (Central Panel & Right Vertical Timeline) */}
        <div className="min-w-0 flex-1 space-y-5">
          {/* Top Process Timeline Heading & Horizontal Stepper Card */}
          <div>
            <div className="flex items-center gap-2">
              <TimelineCardIcon />
              <h2 className="text-[18px] font-bold text-[#1e293b]">
                Process Timeline
              </h2>
            </div>

            <div className="mt-3 rounded-lg border border-gray-100 bg-white px-6 pt-4 shadow-[0_1px_4px_rgba(0,0,0,0.03)] sm:px-10">
              <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center sm:gap-2">
                {/* Step 1: Employment Contract */}
                <div className="flex flex-col items-center pb-4">
                  <div className="flex items-center gap-2">
                    <StatusCircleCheckIcon className="h-4 w-4 text-[#43b579]" />
                    <span className="text-[13px] font-medium text-[#1e293b]">
                      Employment Contract
                    </span>
                  </div>
                  <span className="mt-2 rounded bg-[#dbf4e4] px-3 py-0.5 text-[10.5px] font-medium text-[#1f6f43]">
                    Completed
                  </span>
                </div>

                {/* Dashed connector */}
                <div
                  aria-hidden="true"
                  className="hidden h-px flex-1 border-t border-dashed border-gray-300 sm:block sm:mx-4 sm:-mt-3"
                />

                {/* Step 2: Contract (Active bottom teal bar) */}
                <div className="flex flex-col items-center border-b-2 border-[#0d5c52] px-5 pb-3.5">
                  <div className="flex items-center gap-2">
                    <StatusCircleCheckIcon className="h-4 w-4 text-[#43b579]" />
                    <span className="text-[13px] font-medium text-[#1e293b]">
                      Contract
                    </span>
                  </div>
                  <span className="mt-2 rounded bg-[#dbf4e4] px-3 py-0.5 text-[10.5px] font-medium text-[#1f6f43]">
                    Completed
                  </span>
                </div>

                {/* Dashed connector */}
                <div
                  aria-hidden="true"
                  className="hidden h-px flex-1 border-t border-dashed border-gray-300 sm:block sm:mx-4 sm:-mt-3"
                />

                {/* Step 3: Flight Ticket */}
                <div className="flex flex-col items-center pb-4">
                  <div className="flex items-center gap-2">
                    <StatusClockIcon className="h-4 w-4 text-gray-300" />
                    <span className="text-[13px] font-medium text-[#1e293b]">
                      Flight Ticket
                    </span>
                  </div>
                  <span className="mt-2 rounded bg-[#fef7d1] px-3 py-0.5 text-[10.5px] font-medium text-[#8b6f1a]">
                    In Progress
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Lower Two-Column Row: Central Details Card + Right Vertical Statuses Timeline */}
          <div className="flex flex-col items-start gap-4 md:flex-row">
            {/* Central Details Card */}
            <section className="min-w-0 flex-1 rounded-lg border border-gray-100 bg-white px-5 pt-4 pb-6 shadow-[0_1px_4px_rgba(0,0,0,0.03)] sm:px-7">
              {/* Top-right Submitted indicator */}
              <div className="flex justify-end">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#374151]">
                  <span
                    aria-hidden="true"
                    className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1f6f43] text-[8px] font-bold text-white"
                  >
                    ✓
                  </span>
                  <span>Submitted</span>
                </div>
              </div>

              {/* 4 Pill Tabs inside bordered container */}
              <div className="mt-4 rounded-lg border border-gray-200/80 bg-white p-1">
                <nav
                  aria-label="Applicant Detail Tabs"
                  className="grid grid-cols-2 gap-1 sm:grid-cols-4"
                >
                  {(
                    [
                      "Contract Information",
                      "Emergency Contact",
                      "Documents",
                      "Payment",
                    ] as DetailTab[]
                  ).map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`rounded-md px-3 py-2 text-center text-[12.5px] font-medium transition-colors ${
                          isActive
                            ? "bg-[#f1f5f9] text-[#111827]"
                            : "bg-transparent text-[#374151] hover:bg-gray-50"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Tab Content */}
              {activeTab === "Documents" && (
                <div className="mt-6">
                  <div className="mb-3 grid grid-cols-[1fr_132px] items-center px-4 text-[11.5px] font-medium text-[#6b7280]">
                    <span>Document Type</span>
                    <span>Status</span>
                  </div>

                  <div className="space-y-2.5">
                    {DOCUMENTS_LIST.map((docItem) => {
                      const isExpanded = expandedDocId === docItem.id;
                      const isApproved = docItem.status === "Approved";
                      return (
                        <div
                          key={docItem.id}
                          className="rounded-md border border-gray-200/90 bg-white"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedDocId(isExpanded ? null : docItem.id)
                            }
                            aria-expanded={isExpanded}
                            className="grid w-full grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50/60"
                          >
                            <div className="grid min-w-0 grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-x-3">
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className={`row-span-2 h-3.5 w-3.5 shrink-0 text-[#4b5563] transition-transform ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                                aria-hidden="true"
                              >
                                <path d="M6 9l6 6 6-6" />
                              </svg>

                              {/* Teal/dark folder icon */}
                              <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="row-span-2 h-3.5 w-3.5 shrink-0 text-[#0d5c52]"
                                aria-hidden="true"
                              >
                                <path d="M3 6a2 2 0 0 1 2-2h4.2l2 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z" />
                              </svg>

                              <p className="truncate text-[13px] font-medium text-[#1e293b]">
                                {docItem.name}
                              </p>
                              <p className="col-start-3 mt-0.5 text-[11px] text-[#6b7280]">
                                Last Update:{" "}
                                <span className="ml-0.5 inline-block rounded bg-[#eef6f6] px-1.5 py-0.5 text-[10.5px] font-medium text-[#374151]">
                                  {docItem.lastUpdate}
                                </span>
                              </p>
                            </div>

                            <div className="flex w-[124px] items-center gap-4">
                              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#eef6f6] text-[11px] font-semibold text-[#1e293b]">
                                {docItem.count}
                              </span>
                              <span
                                className={`rounded px-2.5 py-0.5 text-[11px] font-medium ${
                                  isApproved
                                    ? "bg-[#d8f3e2] text-[#166534]"
                                    : "bg-[#fef7d1] text-[#8b6f1a]"
                                }`}
                              >
                                {docItem.status}
                              </span>
                            </div>
                          </button>

                          {isExpanded && (
                            <div className="border-t border-gray-100 bg-gray-50/60 px-11 py-2.5 text-[11.5px] text-gray-600">
                              {docItem.detail}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "Contract Information" && (
                <div className="mt-6 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                  <div className="rounded-md border border-gray-200/80 bg-[#f9fbfb] p-3">
                    <span className="block text-[11px] text-[#6b7280]">
                      Contract Reference
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#1e293b]">
                      CNT-2026-10573645
                    </span>
                  </div>
                  <div className="rounded-md border border-gray-200/80 bg-[#f9fbfb] p-3">
                    <span className="block text-[11px] text-[#6b7280]">
                      Destination Country
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#1e293b]">
                      Saudi Arabia
                    </span>
                  </div>
                  <div className="rounded-md border border-gray-200/80 bg-[#f9fbfb] p-3">
                    <span className="block text-[11px] text-[#6b7280]">
                      Contract Duration
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#1e293b]">
                      24 Months
                    </span>
                  </div>
                  <div className="rounded-md border border-gray-200/80 bg-[#f9fbfb] p-3">
                    <span className="block text-[11px] text-[#6b7280]">
                      Visa Category
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#1e293b]">
                      Domestic Worker (House Maid)
                    </span>
                  </div>
                </div>
              )}

              {activeTab === "Emergency Contact" && (
                <div className="mt-6 space-y-2 rounded-md border border-gray-200/80 bg-[#f9fbfb] p-4 text-xs">
                  <p className="font-semibold text-[#1e293b]">
                    Emergency Contact Person
                  </p>
                  <p className="text-[#4b5563]">Name: Kefelegh Asfawu</p>
                  <p className="text-[#4b5563]">Relationship: Parent / Guardian</p>
                  <p className="text-[#4b5563]">Status: Approved (July 9, 2026)</p>
                </div>
              )}

              {activeTab === "Payment" && (
                <div className="mt-6 space-y-2 rounded-md border border-gray-200/80 bg-[#f9fbfb] p-4 text-xs">
                  <p className="font-semibold text-[#1e293b]">
                    Commission &amp; Fee Payment
                  </p>
                  <p className="text-[#4b5563]">
                    Status: Payment Verified on 09 Jul, 15:29
                  </p>
                  <p className="text-[#4b5563]">Channel: Tele Birr Business</p>
                </div>
              )}
            </section>

            {/* Right-side Compact Vertical Statuses Timeline */}
            <aside
              aria-label="Process Timeline"
              className="w-full shrink-0 rounded-lg border border-gray-100 bg-white px-2.5 py-4 shadow-[0_1px_4px_rgba(0,0,0,0.03)] md:w-[104px]"
            >
              <ol
                data-testid="process-timeline"
                className="flex flex-col items-center text-center"
              >
                {/* 1. Submitted on */}
                <li
                  data-status="completed"
                  aria-checked="true"
                  className="flex flex-col items-center"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#22a06b]/70 bg-[#eefaf3] text-[#1b8a5a]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <rect x="5" y="4" width="14" height="16" rx="2" />
                      <path d="M9 9h6M9 13l2 2 4-4" />
                    </svg>
                  </span>
                  <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#1e293b]">
                    Submitted on
                  </p>
                  <p className="mt-0.5 text-[9px] leading-tight text-[#6b7280]">
                    Pending
                  </p>
                </li>

                <li aria-hidden="true" className="my-1.5 h-3.5 w-px bg-[#22a06b]/55" />

                {/* 2. Payment Verified on */}
                <li
                  data-status="completed"
                  aria-checked="true"
                  className="flex flex-col items-center"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#22a06b]/70 bg-[#eefaf3] text-[#1b8a5a]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <rect x="4" y="6" width="16" height="12" rx="2" />
                      <path d="M8 12h4M15.5 11.5l1.5 1.5 2-2" />
                    </svg>
                  </span>
                  <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#1e293b]">
                    Payment Verified{" "}
                    <br />
                    on
                  </p>
                  <p className="mt-0.5 text-[9px] leading-tight tabular-nums text-[#6b7280]">
                    09 Jul, 15:29
                  </p>
                </li>

                <li aria-hidden="true" className="my-1.5 h-3.5 w-px bg-[#22a06b]/55" />

                {/* 3. Checked on */}
                <li
                  data-status="completed"
                  aria-checked="true"
                  className="flex flex-col items-center"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#22a06b]/70 bg-[#eefaf3] text-[#1b8a5a]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <circle cx="11" cy="11" r="5" />
                      <path d="M19 19l-4.2-4.2" />
                    </svg>
                  </span>
                  <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#1e293b]">
                    Checked on
                  </p>
                  <p className="mt-0.5 text-[9px] leading-tight tabular-nums text-[#6b7280]">
                    11 Jul, 20:36
                  </p>
                </li>

                <li aria-hidden="true" className="my-1.5 h-3.5 w-px bg-[#22a06b]/55" />

                {/* 4. Verified on */}
                <li
                  data-status="completed"
                  aria-checked="true"
                  className="flex flex-col items-center"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#22a06b]/70 bg-[#eefaf3] text-[#1b8a5a]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <circle cx="12" cy="12" r="7" />
                      <path d="M9 12.2l2 2 4-4" />
                    </svg>
                  </span>
                  <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#1e293b]">
                    Verified on
                  </p>
                  <p className="mt-0.5 text-[9px] leading-tight tabular-nums text-[#6b7280]">
                    11 Jul, 21:07
                  </p>
                </li>

                <li aria-hidden="true" className="my-1.5 h-3.5 w-px bg-[#22a06b]/55" />

                {/* 5. Issued on (Dynamic testing state; default matches screenshot) */}
                {issuedState === "completed" && (
                  <li
                    data-milestone="issued-on"
                    data-status="completed"
                    aria-checked="true"
                    className="flex flex-col items-center"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-emerald-500 bg-emerald-50 text-emerald-700"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        data-icon="completed"
                        className="h-3.5 w-3.5"
                      >
                        <rect x="6" y="6" width="12" height="12" rx="1.5" />
                        <path d="M9.5 9.5h2v2h-2zM12.5 9.5h2v2h-2zM9.5 12.5h2v2h-2zM12.5 12.5h2v2h-2z" />
                      </svg>
                    </span>
                    <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#1e293b]">
                      Issued on
                    </p>
                    <p className="mt-0.5 text-[9px] leading-tight tabular-nums text-[#6b7280]">
                      11 Jul, 21:16
                    </p>
                  </li>
                )}

                {issuedState === "pending" && (
                  <li
                    data-milestone="issued-on"
                    data-status="pending"
                    aria-checked="false"
                    className="flex flex-col items-center"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 bg-gray-50 text-gray-400"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5"
                      >
                        <rect x="6" y="6" width="12" height="12" rx="1.5" />
                        <path d="M9.5 9.5h5M9.5 14.5h5" />
                      </svg>
                    </span>
                    <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#475569]">
                      Issued on
                    </p>
                    <p className="mt-0.5 text-[9px] leading-tight text-[#6b7280]">
                      Pending
                    </p>
                  </li>
                )}

                {issuedState === "unknown" && (
                  <li
                    data-milestone="issued-on"
                    className="flex flex-col items-center rounded border border-dashed border-amber-300 bg-amber-50/50 px-1.5 py-1"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-400 bg-white text-[11px] font-bold text-amber-700"
                    >
                      ?
                    </span>
                    <p className="mt-1 text-[10.5px] font-semibold leading-tight text-[#1e293b]">
                      Issued on
                    </p>
                    <p className="mt-0.5 text-[9px] leading-tight text-amber-800">
                      Status unavailable
                    </p>
                  </li>
                )}

                <li aria-hidden="true" className="my-1.5 h-3.5 w-px bg-gray-300" />

                {/* 6. Departed on */}
                <li
                  data-milestone="departed-on"
                  data-status="pending"
                  aria-checked="false"
                  className="flex flex-col items-center"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 bg-gray-50 text-gray-400"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                    </svg>
                  </span>
                  <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#475569]">
                    Departed on
                  </p>
                  <p className="mt-0.5 text-[9px] leading-tight text-[#6b7280]">
                    Pending
                  </p>
                </li>
              </ol>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
