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

const TIMELINE_BASE_STEPS = [
  { key: "submitted", label: "Submitted on", date: "2026-11-28" },
  { key: "payment", label: "Payment Verified on", date: "2026-12-01" },
  { key: "checked", label: "Checked on", date: "2026-12-03" },
  { key: "verified", label: "Verified on", date: "2026-12-05" },
] as const;

export function ApplicantDetailDemoPage({
  initialIssuedState = "completed",
  initialShowPassport = true,
  initialShowExplicitLaborId = false,
  onIssuedStateChange,
}: ApplicantDetailDemoPageProps) {
  const [issuedState, setIssuedState] =
    useState<IssuedMilestoneState>(initialIssuedState);
  const [showPassport, setShowPassport] = useState<boolean>(initialShowPassport);
  const [showExplicitLaborId, setShowExplicitLaborId] = useState<boolean>(
    initialShowExplicitLaborId
  );
  const [activeTab, setActiveTab] = useState<DetailTab>("Contract Information");

  const handleSetIssuedState = (next: IssuedMilestoneState) => {
    setIssuedState(next);
    onIssuedStateChange?.(next);
  };

  return (
    <div className="mt-5 space-y-4">
      {/* Dev-only testing controls */}
      <section
        aria-label="Developer Simulation Controls"
        className="rounded-lg border border-amber-300 bg-amber-50/70 px-4 py-3 text-xs text-amber-950"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold uppercase tracking-wide text-[11px] text-amber-900">
              Developer Testing Controls (Synthetic Applicant Detail)
            </p>
            <p className="text-[11px] text-amber-800">
              Switch the right-side timeline&apos;s <strong>Issued on</strong> milestone
              and identifier visibility to test extension Mode B recognition.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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

            <label className="flex cursor-pointer items-center gap-1.5 rounded border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-700">
              <input
                type="checkbox"
                checked={showPassport}
                onChange={(e) => setShowPassport(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#0d5c52]"
              />
              <span>Show Passport No</span>
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 rounded border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-700">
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

      {/* Main Applicant Detail Layout (Sidebar + Central Details + Right Timeline) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside className="rounded-lg border border-gray-200 bg-white p-4 lg:col-span-3">
          <div className="flex flex-col items-center border-b border-gray-100 pb-4 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#0d5c52]/20 bg-teal-50 text-xl font-bold text-[#0d5c52]">
              SB
            </div>
            <h1 className="mt-3 text-sm font-bold uppercase tracking-tight text-gray-900">
              SELAMAWIT BEKELE WORKU
            </h1>
            {/* Unlabeled reference number beneath name (must NOT be guessed as Labor ID) */}
            <p className="mt-0.5 font-mono text-xs text-gray-500">1654982</p>
            <span className="mt-2 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              {issuedState === "completed" ? "Issued" : "In Process"}
            </span>
          </div>

          <dl className="mt-4 space-y-2.5 text-xs">
            {showExplicitLaborId && (
              <div className="flex justify-between gap-2">
                <dt className="text-gray-500">Labor ID</dt>
                <dd className="font-mono font-semibold text-gray-900">
                  EF14009876
                </dd>
              </div>
            )}
            {showPassport && (
              <div className="flex justify-between gap-2">
                <dt className="text-gray-500">Passport No</dt>
                <dd className="font-mono font-semibold text-gray-900">
                  EQ7788990
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Job Position</dt>
              <dd className="font-medium text-gray-800">House Maid</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Destination Country</dt>
              <dd className="font-medium text-gray-800">Saudi Arabia</dd>
            </div>
            {/* Sensitive / unrelated sidebar fields intentionally present to verify extension exclusion */}
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Gender</dt>
              <dd className="font-medium text-gray-800">Female</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Age</dt>
              <dd className="font-medium text-gray-800">26</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Marital Status</dt>
              <dd className="font-medium text-gray-800">Single</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Phone</dt>
              <dd className="font-mono text-gray-800">+251-911-000-112</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Date of Birth</dt>
              <dd className="font-mono text-gray-800">2000-04-12</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Medical</dt>
              <dd className="font-medium text-emerald-700">FIT</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-gray-500">Created Date</dt>
              <dd className="font-mono text-gray-800">2026-11-28</dd>
            </div>
          </dl>
        </aside>

        {/* Central Panel */}
        <section className="space-y-4 rounded-lg border border-gray-200 bg-white p-4 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-[#0d5c52]">
                Process Timeline &amp; Case File
              </h2>
              <p className="text-xs text-gray-500">
                Synthetic Applicant Detail Demo for Ethiopian LMIS Extension
              </p>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-gray-200 bg-gray-50/70 p-3">
              <p className="text-[11px] font-medium uppercase text-gray-500">
                Employment Contract
              </p>
              <p className="mt-1 text-xs font-bold text-[#0d5c52]">
                Approved (#CNT-8824)
              </p>
            </div>
            <div className="rounded-md border border-gray-200 bg-gray-50/70 p-3">
              <p className="text-[11px] font-medium uppercase text-gray-500">
                Contract
              </p>
              <p className="mt-1 text-xs font-bold text-gray-800">
                House Maid — Riyadh
              </p>
            </div>
            <div className="rounded-md border border-gray-200 bg-gray-50/70 p-3">
              <p className="text-[11px] font-medium uppercase text-gray-500">
                Flight Ticket
              </p>
              <p className="mt-1 text-xs font-bold text-amber-700">
                Awaiting Departure
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex flex-wrap gap-4" aria-label="Case tabs">
              {(
                [
                  "Contract Information",
                  "Emergency Contact",
                  "Documents",
                  "Payment",
                ] as DetailTab[]
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`border-b-2 pb-2 text-xs font-semibold transition-colors ${
                    activeTab === tab
                      ? "border-[#0d5c52] text-[#0d5c52]"
                      : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          {activeTab === "Contract Information" && (
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded border border-gray-100 bg-gray-50 p-2.5">
                <span className="block text-[11px] text-gray-500">Sponsor Name</span>
                <span className="font-semibold text-gray-900">
                  AL-RASHID HOUSEHOLD (SYNTHETIC)
                </span>
              </div>
              <div className="rounded border border-gray-100 bg-gray-50 p-2.5">
                <span className="block text-[11px] text-gray-500">Contract Duration</span>
                <span className="font-semibold text-gray-900">24 Months</span>
              </div>
              <div className="rounded border border-gray-100 bg-gray-50 p-2.5">
                <span className="block text-[11px] text-gray-500">Salary</span>
                <span className="font-semibold text-gray-900">1,000 SAR</span>
              </div>
              <div className="rounded border border-gray-100 bg-gray-50 p-2.5">
                <span className="block text-[11px] text-gray-500">Visa Category</span>
                <span className="font-semibold text-gray-900">Domestic Worker</span>
              </div>
            </div>
          )}

          {activeTab === "Emergency Contact" && (
            <div className="rounded border border-gray-100 bg-gray-50 p-3 text-xs space-y-1.5">
              <p className="font-semibold text-gray-800">
                Synthetic Emergency Contact: BEKELE WORKU TADESSE
              </p>
              <p className="text-gray-600">Relationship: Father</p>
              <p className="text-gray-600">Phone: +251-911-000-299</p>
            </div>
          )}

          {activeTab === "Documents" && (
            <div className="space-y-2 text-xs">
              {showPassport && (
                <div className="flex items-center justify-between rounded border border-gray-200 px-3 py-2">
                  <div>
                    <p className="font-semibold text-gray-900">Passport Document</p>
                    <p className="font-mono text-[11px] text-gray-500">
                      Passport Number: EQ7788990
                    </p>
                  </div>
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Verified
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between rounded border border-gray-200 px-3 py-2">
                <div>
                  <p className="font-semibold text-gray-900">Employment Contract</p>
                  <p className="font-mono text-[11px] text-gray-500">
                    File: synthetic_contract.pdf
                  </p>
                </div>
                <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Uploaded
                </span>
              </div>
              <div className="flex items-center justify-between rounded border border-gray-200 px-3 py-2">
                <div>
                  <p className="font-semibold text-gray-900">Insurance Policy</p>
                  <p className="font-mono text-[11px] text-gray-500">
                    Policy: INS-DEMO-4402
                  </p>
                </div>
                <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Active
                </span>
              </div>
            </div>
          )}

          {activeTab === "Payment" && (
            <div className="rounded border border-gray-100 bg-gray-50 p-3 text-xs space-y-1.5">
              <p className="font-semibold text-gray-800">Receipt: PAY-SYN-2026-091</p>
              <p className="text-gray-600">Status: Payment Verified on 2026-12-01</p>
            </div>
          )}
        </section>

        {/* Right-side Process Timeline */}
        <aside
          aria-label="Process Timeline"
          className="rounded-lg border border-gray-200 bg-white p-4 lg:col-span-3"
        >
          <h3 className="border-b border-gray-100 pb-2 text-xs font-bold uppercase tracking-wider text-gray-700">
            Process Timeline
          </h3>

          <ol className="mt-3 space-y-3" data-testid="process-timeline">
            {TIMELINE_BASE_STEPS.map((step) => (
              <li
                key={step.key}
                data-status="completed"
                aria-checked="true"
                className="flex items-start gap-2.5 text-xs"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white"
                >
                  ✓
                </span>
                <div>
                  <p className="font-semibold text-gray-900">{step.label}</p>
                  <p className="font-mono text-[11px] text-emerald-700">
                    {step.date}
                  </p>
                </div>
              </li>
            ))}

            {/* Dynamic Issued on milestone */}
            {issuedState === "completed" && (
              <li
                data-milestone="issued-on"
                data-status="completed"
                aria-checked="true"
                className="flex items-start gap-2.5 rounded-md border border-emerald-200 bg-emerald-50/70 p-2 text-xs"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white"
                >
                  ✓
                </span>
                <div>
                  <p className="font-bold text-emerald-950">Issued on</p>
                  <p className="font-mono text-[11px] text-emerald-800">
                    2026-12-10
                  </p>
                </div>
              </li>
            )}

            {issuedState === "pending" && (
              <li
                data-milestone="issued-on"
                data-status="pending"
                aria-checked="false"
                className="flex items-start gap-2.5 rounded-md border border-gray-200 bg-gray-50 p-2 text-xs"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-gray-300 bg-white text-[10px] font-bold text-gray-400"
                >
                  •
                </span>
                <div>
                  <p className="font-semibold text-gray-700">Issued on</p>
                  <p className="text-[11px] text-gray-500">Pending</p>
                </div>
              </li>
            )}

            {issuedState === "unknown" && (
              <li
                data-milestone="issued-on"
                className="flex items-start gap-2.5 rounded-md border border-dashed border-amber-300 bg-amber-50/50 p-2 text-xs"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-amber-400 bg-white text-[10px] font-bold text-amber-700"
                >
                  ?
                </span>
                <div>
                  <p className="font-semibold text-gray-800">Issued on</p>
                  <p className="text-[11px] text-amber-800">
                    Status unavailable
                  </p>
                </div>
              </li>
            )}

            {/* Departed on */}
            <li
              data-milestone="departed-on"
              data-status="pending"
              aria-checked="false"
              className="flex items-start gap-2.5 text-xs"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-gray-300 bg-white text-[10px] font-bold text-gray-400"
              >
                •
              </span>
              <div>
                <p className="font-semibold text-gray-600">Departed on</p>
                <p className="text-[11px] text-gray-500">Pending</p>
              </div>
            </li>
          </ol>
        </aside>
      </div>
    </div>
  );
}
