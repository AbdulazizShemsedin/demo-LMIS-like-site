import { Fragment, useEffect, useRef, useState } from "react";
import {
  KUWAIT_VIDEO_SAMPLE_DATA,
  cloneApplicantDetailPreset,
  cloneInitialApplicantDetailData,
  formatToLmis24HrTimestamp,
  loadApplicantDetailData,
  saveApplicantDetailData,
  type ApplicantDetailData,
  type IssuedMilestoneState,
  type ProcessStepKey,
} from "../data/applicantDetailData";
import {
  ApplicantDetailEditModal,
  type DetailEditorSection,
} from "./ApplicantDetailEditModal";
import { ConfirmDialog } from "./ConfirmDialog";
import { FlightTicketsPanel } from "./FlightTicketsPanel";

export type { IssuedMilestoneState };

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

function StatusCircleCheckIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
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

function CountryFlagCircle({ country }: { country: string }) {
  const lower = country.trim().toLowerCase();
  if (lower.includes("kuwait")) {
    return (
      <span
        aria-hidden="true"
        className="relative flex h-5 w-5 shrink-0 flex-col overflow-hidden rounded-full border border-gray-200"
      >
        <span className="h-1/3 w-full bg-[#007a3d]" />
        <span className="h-1/3 w-full bg-white" />
        <span className="h-1/3 w-full bg-[#ce1126]" />
        <svg
          viewBox="0 0 20 20"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <polygon points="0,0 7,6 7,14 0,20" fill="#111827" />
        </svg>
      </span>
    );
  }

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

function TimelineStepGlyph({
  stepKey,
}: {
  stepKey: "submitted" | "payment" | "checked" | "verified" | "issued" | "departed";
}) {
  switch (stepKey) {
    case "submitted":
      return (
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
      );
    case "payment":
      return (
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
      );
    case "checked":
      return (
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
      );
    case "verified":
      return (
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
      );
    case "issued":
      return (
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
      );
    case "departed":
      return (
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
      );
  }
}

export function ApplicantDetailDemoPage({
  initialIssuedState,
  initialShowPassport,
  initialShowExplicitLaborId,
  onIssuedStateChange,
}: ApplicantDetailDemoPageProps) {
  const [data, setData] = useState<ApplicantDetailData>(() => {
    const loaded = loadApplicantDetailData();
    return {
      ...loaded,
      showPassport:
        initialShowPassport !== undefined
          ? initialShowPassport
          : loaded.showPassport,
      showExplicitLaborId:
        initialShowExplicitLaborId !== undefined
          ? initialShowExplicitLaborId
          : loaded.showExplicitLaborId,
      timelineSteps: loaded.timelineSteps.map((step) => {
        if (step.key !== "issued" || initialIssuedState === undefined) {
          return step;
        }
        let nextText = step.dateTimeText;
        if (initialIssuedState === "pending") nextText = "Pending";
        else if (initialIssuedState === "unknown")
          nextText = "Status unavailable";
        else if (
          initialIssuedState === "completed" &&
          (nextText.toLowerCase() === "pending" ||
            nextText.toLowerCase() === "status unavailable" ||
            !nextText.trim())
        ) {
          nextText = "11 Jul, 21:16";
        }
        return { ...step, status: initialIssuedState, dateTimeText: nextText };
      }),
    };
  });

  const [activeTab, setActiveTab] = useState<DetailTab>("Documents");
  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);
  const [stepLoading, setStepLoading] = useState(false);
  const [clickToEditMode, setClickToEditMode] = useState(false);
  const [editorState, setEditorState] = useState<{
    open: boolean;
    section: DetailEditorSection;
  }>({ open: false, section: "profile" });
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const stepTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveApplicantDetailData(data);
  }, [data]);

  useEffect(() => {
    return () => {
      if (stepTimerRef.current !== null) {
        window.clearTimeout(stepTimerRef.current);
      }
    };
  }, []);

  const activeProcessStep: ProcessStepKey =
    data.processSteps.find((s) => s.isActive)?.key || "contract";

  const issuedStep =
    data.timelineSteps.find((s) => s.key === "issued") ||
    data.timelineSteps[4];
  const issuedState = issuedStep.status;

  const handleSelectProcessStep = (key: ProcessStepKey) => {
    if (clickToEditMode) {
      openEditor("timeline");
      return;
    }
    if (key === activeProcessStep) return;

    setData((prev) => ({
      ...prev,
      processSteps: prev.processSteps.map((s) => ({
        ...s,
        isActive: s.key === key,
      })),
    }));

    setStepLoading(true);
    if (stepTimerRef.current !== null) {
      window.clearTimeout(stepTimerRef.current);
    }
    stepTimerRef.current = window.setTimeout(() => {
      setStepLoading(false);
      stepTimerRef.current = null;
    }, 220);
  };

  const handleSetIssuedState = (nextState: IssuedMilestoneState) => {
    setData((prev) => ({
      ...prev,
      timelineSteps: prev.timelineSteps.map((step) => {
        if (step.key !== "issued") return step;
        let nextDate = step.dateTimeText;
        if (nextState === "pending") {
          nextDate = "Pending";
        } else if (nextState === "unknown") {
          nextDate = "Status unavailable";
        } else if (
          nextState === "completed" &&
          (nextDate.trim().toLowerCase() === "pending" ||
            nextDate.trim().toLowerCase() === "status unavailable" ||
            !nextDate.trim())
        ) {
          const now = new Date();
          const iso = `${now.getFullYear()}-${String(
            now.getMonth() + 1
          ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
          const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(
            now.getMinutes()
          ).padStart(2, "0")}`;
          nextDate = formatToLmis24HrTimestamp(iso, hhmm);
        }
        return { ...step, status: nextState, dateTimeText: nextDate };
      }),
    }));
    onIssuedStateChange?.(nextState);
  };

  const openEditor = (section: DetailEditorSection) => {
    setEditorState({ open: true, section });
  };

  const handleClickSectionInEditMode = (section: DetailEditorSection) => {
    if (!clickToEditMode) return;
    openEditor(section);
  };

  const handleLoadKuwaitPreset = () => {
    const preset = cloneApplicantDetailPreset(KUWAIT_VIDEO_SAMPLE_DATA);
    setData(preset);
    saveApplicantDetailData(preset);
    setStepLoading(false);
    onIssuedStateChange?.("completed");
  };

  const handleRestoreDefaults = () => {
    const restored = cloneInitialApplicantDetailData();
    setData(restored);
    saveApplicantDetailData(restored);
    setConfirmResetOpen(false);
    setActiveTab("Documents");
    setStepLoading(false);
    onIssuedStateChange?.("completed");
  };

  const editableRegionClass = clickToEditMode
    ? "cursor-pointer ring-1 ring-dashed ring-[#0d5c52]/40 hover:ring-2 hover:ring-[#0d5c52] transition-shadow"
    : "";

  const medicalLower = data.medicalStatus.trim().toLowerCase();
  const isMedicalPending =
    medicalLower.includes("pending") || medicalLower.includes("wait");

  return (
    <div className="space-y-4">
      {/* Compact Simulation & Editing Controls Bar */}
      <section
        aria-label="Developer Simulation Controls"
        className="rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-950"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <span className="font-semibold uppercase tracking-wide text-[11px] text-amber-900">
              Mode B Controls:
            </span>{" "}
            <span className="text-[11px] text-amber-800">
              Click stepper steps (Contract / Flight Ticket), switch timeline
              state, or edit any field.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Issued Milestone Switcher */}
            <div className="flex items-center gap-1 rounded-md border border-amber-300 bg-white p-0.5">
              {(
                ["completed", "pending", "unknown"] as IssuedMilestoneState[]
              ).map((stateOption) => (
                <button
                  key={stateOption}
                  type="button"
                  onClick={() => handleSetIssuedState(stateOption)}
                  className={`rounded px-2 py-1 text-[11px] font-semibold capitalize transition-colors ${
                    issuedState === stateOption
                      ? "bg-[#0d5c52] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {stateOption}
                </button>
              ))}
            </div>

            <label className="flex cursor-pointer items-center gap-1.5 rounded border border-amber-300 bg-white px-2 py-1 text-[11px] font-medium text-gray-700">
              <input
                type="checkbox"
                checked={data.showPassport}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    showPassport: e.target.checked,
                  }))
                }
                className="h-3.5 w-3.5 accent-[#0d5c52]"
              />
              <span>Show Passport No</span>
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 rounded border border-amber-300 bg-white px-2 py-1 text-[11px] font-medium text-gray-700">
              <input
                type="checkbox"
                checked={data.showExplicitLaborId}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    showExplicitLaborId: e.target.checked,
                  }))
                }
                className="h-3.5 w-3.5 accent-[#0d5c52]"
              />
              <span>Show Explicit Labor ID</span>
            </label>

            <button
              type="button"
              onClick={handleLoadKuwaitPreset}
              className="rounded border border-teal-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0d5c52] hover:bg-teal-50"
            >
              Load Flight Case (Kuwait)
            </button>

            <button
              type="button"
              onClick={() => setClickToEditMode((prev) => !prev)}
              className={`rounded border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                clickToEditMode
                  ? "border-[#0d5c52] bg-[#0d5c52] text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {clickToEditMode ? "Done Click-to-Edit" : "Click-to-Edit"}
            </button>

            <button
              type="button"
              onClick={() =>
                openEditor(
                  activeProcessStep === "flightTicket" ? "flight" : "profile"
                )
              }
              className="rounded border border-[#0d5c52] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0d5c52] hover:bg-teal-50"
            >
              Edit All Fields
            </button>

            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="rounded border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-700 hover:bg-gray-50"
            >
              Restore Original Data
            </button>
          </div>
        </div>
      </section>

      {/* Main LMIS Detail Page Grid: Left Sidebar + Right Workspace */}
      <div className="flex flex-col items-start gap-5 lg:flex-row">
        {/* Left Sidebar */}
        <aside
          onClick={() => handleClickSectionInEditMode("profile")}
          title={
            clickToEditMode
              ? "Click to edit header & sidebar profile fields"
              : undefined
          }
          className={`w-full shrink-0 rounded-lg border border-gray-100 bg-white px-5 py-6 shadow-[0_1px_4px_rgba(0,0,0,0.03)] lg:w-[228px] ${editableRegionClass}`}
        >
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
              className="mt-3 max-w-[145px] break-words text-[15px] font-bold leading-[1.3] text-[#111827]"
            >
              {data.fullName}
            </h1>
            <p className="mt-1 text-[11px] font-normal tracking-wide text-[#6b7280]">
              {data.headerReference}
            </p>
          </div>

          <dl className="mt-6 space-y-4 text-left">
            {data.showExplicitLaborId && (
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
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M7 10h4M7 14h10" />
                  </svg>
                  <span>Labor ID</span>
                </dt>
                <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                  {data.laborId}
                </dd>
              </div>
            )}

            {data.showPassport && (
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
                    <rect x="5" y="3" width="14" height="18" rx="2" />
                    <circle cx="12" cy="10" r="2.5" />
                    <path d="M9 16h6" />
                  </svg>
                  <span>Passport No</span>
                </dt>
                <dd className="mt-0.5 pl-5.5 text-[12.5px] font-medium text-[#111827]">
                  {data.passportNo}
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
                {data.gender}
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
                {data.age}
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
                {data.maritalStatus}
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
                {data.phoneNumber}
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
                {data.dateOfBirth}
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
                  <CountryFlagCircle country={data.country} />
                  <span>{data.country}</span>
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
                  {data.jobPosition}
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
                  {data.createdDate}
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
                  <span
                    className={`inline-block rounded px-2 py-0.5 text-[11px] font-medium ${
                      isMedicalPending
                        ? "bg-[#fef7d1] text-[#8b6f1a]"
                        : "bg-[#d8f3e2] text-[#166534]"
                    }`}
                  >
                    {data.medicalStatus}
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

            <div
              className={`mt-3 rounded-lg border border-gray-100 bg-white px-6 pt-4 shadow-[0_1px_4px_rgba(0,0,0,0.03)] sm:px-10 ${editableRegionClass}`}
            >
              <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center sm:gap-2">
                {data.processSteps.map((step, idx) => {
                  const badgeClasses =
                    step.state === "completed"
                      ? "bg-[#dbf4e4] text-[#1f6f43]"
                      : step.state === "in_progress"
                        ? "bg-[#fef7d1] text-[#8b6f1a]"
                        : "bg-gray-100 text-gray-600";
                  return (
                    <Fragment key={step.key}>
                      <button
                        type="button"
                        onClick={() => handleSelectProcessStep(step.key)}
                        className={`flex cursor-pointer flex-col items-center transition-colors ${
                          step.isActive
                            ? "border-b-2 border-[#0d5c52] px-5 pb-3.5"
                            : "border-b-2 border-transparent px-4 pb-3.5 hover:border-gray-200"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {step.state === "completed" ? (
                            <StatusCircleCheckIcon className="h-4 w-4 text-[#43b579]" />
                          ) : (
                            <StatusClockIcon className="h-4 w-4 text-gray-300" />
                          )}
                          <span className="text-[13px] font-medium text-[#1e293b]">
                            {step.label}
                          </span>
                        </div>
                        <span
                          className={`mt-2 rounded px-3 py-0.5 text-[10.5px] font-medium ${badgeClasses}`}
                        >
                          {step.badgeText}
                        </span>
                      </button>

                      {idx < data.processSteps.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="hidden h-px flex-1 border-t border-dashed border-gray-300 sm:mx-4 sm:-mt-3 sm:block"
                        />
                      )}
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Lower Two-Column Row: Central Details Card + Right Vertical Statuses Timeline */}
          <div className="flex flex-col items-start gap-4 md:flex-row">
            {/* Central Details Card */}
            <section
              onClick={() =>
                handleClickSectionInEditMode(
                  activeProcessStep === "flightTicket" ? "flight" : "documents"
                )
              }
              title={
                clickToEditMode
                  ? activeProcessStep === "flightTicket"
                    ? "Click to edit flight ticket & itinerary fields"
                    : "Click to edit contract info, documents & case tab fields"
                  : undefined
              }
              className={`min-w-0 flex-1 rounded-lg border border-gray-100 bg-white px-5 pt-4 pb-6 shadow-[0_1px_4px_rgba(0,0,0,0.03)] sm:px-7 ${editableRegionClass}`}
            >
              {stepLoading ? (
                <div className="flex min-h-[260px] items-center justify-center gap-2">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gray-400" />
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gray-400 [animation-delay:150ms]" />
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gray-400 [animation-delay:300ms]" />
                </div>
              ) : activeProcessStep === "flightTicket" ? (
                <FlightTicketsPanel flightTicket={data.flightTicket} />
              ) : activeProcessStep === "employmentContract" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-[18px] font-bold text-[#1e293b]">
                        Employment Contract
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[#6b7280]">
                        Initial employment agreement verification
                      </p>
                    </div>
                    <span className="rounded bg-[#dbf4e4] px-3 py-1 text-[11px] font-semibold text-[#1f6f43]">
                      {data.processSteps[0]?.badgeText || "Completed"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 rounded-lg border border-gray-200 bg-[#f9fbfb] p-4 text-xs sm:grid-cols-2">
                    <div>
                      <span className="block text-[11px] text-[#6b7280]">
                        Applicant
                      </span>
                      <span className="mt-0.5 block font-semibold text-[#1e293b]">
                        {data.fullName} ({data.headerReference})
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#6b7280]">
                        Employer Full Name
                      </span>
                      <span className="mt-0.5 block font-semibold text-[#1e293b]">
                        {data.contractInfo.employerFullName}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#6b7280]">
                        Destination Country
                      </span>
                      <span className="mt-0.5 block font-semibold text-[#1e293b]">
                        {data.country}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#6b7280]">
                        Contract Period
                      </span>
                      <span className="mt-0.5 block font-semibold text-[#1e293b]">
                        {data.contractInfo.beginningOfContract} –{" "}
                        {data.contractInfo.endingOfContract}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Top-right Submitted indicator */}
                  <div className="flex justify-end">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#374151]">
                      <span
                        aria-hidden="true"
                        className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1f6f43] text-[8px] font-bold text-white"
                      >
                        ✓
                      </span>
                      <span>{data.overallSubmissionLabel}</span>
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
                            onClick={(e) => {
                              if (clickToEditMode) {
                                e.stopPropagation();
                              }
                              setActiveTab(tab);
                            }}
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
                        {data.documents.map((docItem) => {
                          const isExpanded = expandedDocId === docItem.id;
                          const isApproved = docItem.status === "Approved";
                          return (
                            <div
                              key={docItem.id}
                              className="rounded-md border border-gray-200/90 bg-white"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  if (clickToEditMode) return;
                                  setExpandedDocId(
                                    isExpanded ? null : docItem.id
                                  );
                                }}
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
                    <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 text-xs sm:grid-cols-2">
                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          Beginning of Contract
                        </span>
                        <div className="mt-1.5 rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          {data.contractInfo.beginningOfContract}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          Ending of Contract
                        </span>
                        <div className="mt-1.5 rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          {data.contractInfo.endingOfContract}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          Passport Number
                        </span>
                        <div className="mt-1.5 rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          {data.contractInfo.passportNumber}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          Visa Number
                        </span>
                        <div className="mt-1.5 rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          {data.contractInfo.visaNumber}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          Employer city
                        </span>
                        <div className="mt-1.5 flex items-center justify-between rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          <span>{data.contractInfo.employerCity}</span>
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-3.5 w-3.5 text-gray-400"
                            aria-hidden="true"
                          >
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          Employer Full Name
                        </span>
                        <div className="mt-1.5 rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          {data.contractInfo.employerFullName}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          Employer Phone number
                        </span>
                        <div className="mt-1.5 rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          {data.contractInfo.employerPhone}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          Alternative Phone Number
                        </span>
                        <div className="mt-1.5 rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          {data.contractInfo.alternativePhone}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11.5px] font-medium text-[#374151]">
                          House Number
                        </span>
                        <div className="mt-1.5 rounded-md border border-gray-200/90 bg-white px-3 py-2 text-[12.5px] text-[#374151]">
                          {data.contractInfo.houseNumber}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "Emergency Contact" && (
                    <div className="mt-6 space-y-2 rounded-md border border-gray-200/80 bg-[#f9fbfb] p-4 text-xs">
                      <p className="font-semibold text-[#1e293b]">
                        Emergency Contact Person
                      </p>
                      <p className="text-[#4b5563]">
                        Name: {data.emergencyContact.name}
                      </p>
                      <p className="text-[#4b5563]">
                        Relationship: {data.emergencyContact.relationship}
                      </p>
                      <p className="text-[#4b5563]">
                        Status: {data.emergencyContact.statusText}
                      </p>
                    </div>
                  )}

                  {activeTab === "Payment" && (
                    <div className="mt-6 space-y-2 rounded-md border border-gray-200/80 bg-[#f9fbfb] p-4 text-xs">
                      <p className="font-semibold text-[#1e293b]">
                        Commission &amp; Fee Payment
                      </p>
                      <p className="text-[#4b5563]">
                        Status: {data.paymentInfo.statusText}
                      </p>
                      <p className="text-[#4b5563]">
                        Channel: {data.paymentInfo.channel}
                      </p>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* Right-side Compact Vertical Statuses Timeline */}
            <aside
              aria-label="Process Timeline"
              onClick={() => handleClickSectionInEditMode("timeline")}
              title={
                clickToEditMode
                  ? "Click to edit timeline statuses & 24-hr dates/times"
                  : undefined
              }
              className={`w-full shrink-0 rounded-lg border border-gray-100 bg-white px-2.5 py-4 shadow-[0_1px_4px_rgba(0,0,0,0.03)] md:w-[104px] ${editableRegionClass}`}
            >
              <ol
                data-testid="process-timeline"
                className="flex flex-col items-center text-center"
              >
                {data.timelineSteps.map((step, idx) => {
                  const isLast = idx === data.timelineSteps.length - 1;
                  const isIssued = step.key === "issued";
                  const isDeparted = step.key === "departed";
                  const liAttrs: Record<string, string> = {};
                  if (isIssued) liAttrs["data-milestone"] = "issued-on";
                  if (isDeparted) liAttrs["data-milestone"] = "departed-on";
                  if (step.status === "completed") {
                    liAttrs["data-status"] = "completed";
                    liAttrs["aria-checked"] = "true";
                  } else if (step.status === "pending") {
                    liAttrs["data-status"] = "pending";
                    liAttrs["aria-checked"] = "false";
                  }

                  return (
                    <Fragment key={step.key}>
                      <li
                        {...liAttrs}
                        className={`flex flex-col items-center ${
                          step.status === "unknown"
                            ? "rounded border border-dashed border-amber-300 bg-amber-50/50 px-1.5 py-1"
                            : ""
                        }`}
                      >
                        {step.status === "completed" && (
                          <span
                            aria-hidden="true"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-emerald-500 bg-emerald-50 text-emerald-700"
                          >
                            <TimelineStepGlyph stepKey={step.key} />
                          </span>
                        )}

                        {step.status === "pending" && (
                          <span
                            aria-hidden="true"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 bg-gray-50 text-gray-400"
                          >
                            <TimelineStepGlyph stepKey={step.key} />
                          </span>
                        )}

                        {step.status === "unknown" && (
                          <span
                            aria-hidden="true"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-400 bg-white text-[11px] font-bold text-amber-700"
                          >
                            ?
                          </span>
                        )}

                        <p
                          className={`mt-1.5 text-[10.5px] font-semibold leading-tight ${
                            step.status === "pending"
                              ? "text-[#475569]"
                              : "text-[#1e293b]"
                          }`}
                        >
                          {step.label}
                        </p>
                        <p
                          className={`mt-0.5 text-[9px] leading-tight tabular-nums ${
                            step.status === "unknown"
                              ? "text-amber-800"
                              : "text-[#6b7280]"
                          }`}
                        >
                          {step.dateTimeText}
                        </p>
                      </li>

                      {!isLast && (
                        <li
                          aria-hidden="true"
                          className={`my-1.5 h-3.5 w-px ${
                            step.status === "completed" &&
                            data.timelineSteps[idx + 1]?.status === "completed"
                              ? "bg-[#22a06b]/55"
                              : "bg-gray-300"
                          }`}
                        />
                      )}
                    </Fragment>
                  );
                })}
              </ol>
            </aside>
          </div>
        </div>
      </div>

      <ApplicantDetailEditModal
        open={editorState.open}
        initialSection={editorState.section}
        data={data}
        onSave={(next) => {
          setData(next);
          setEditorState((prev) => ({ ...prev, open: false }));
          const nextIssued = next.timelineSteps.find((s) => s.key === "issued");
          if (nextIssued) onIssuedStateChange?.(nextIssued.status);
        }}
        onCancel={() => setEditorState((prev) => ({ ...prev, open: false }))}
      />

      <ConfirmDialog
        open={confirmResetOpen}
        title="Restore Original Applicant Detail Data"
        message="Are you sure you want to restore all fields, header IDs, documents, flight ticket details, and timeline statuses back to the original defaults?"
        confirmLabel="Restore"
        confirmVariant="primary"
        onConfirm={handleRestoreDefaults}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}
