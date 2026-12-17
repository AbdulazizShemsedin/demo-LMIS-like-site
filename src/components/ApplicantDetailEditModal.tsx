import { useEffect, useState, type FormEvent } from "react";
import {
  formatToLmis24HrTimestamp,
  type ApplicantDetailData,
  type IssuedMilestoneState,
  type ProcessStepperItem,
  type TimelineStepItem,
} from "../data/applicantDetailData";

export type DetailEditorSection = "profile" | "timeline" | "documents";

interface ApplicantDetailEditModalProps {
  open: boolean;
  initialSection?: DetailEditorSection;
  data: ApplicantDetailData;
  onSave: (next: ApplicantDetailData) => void;
  onCancel: () => void;
}

function TimelineStepEditorRow({
  step,
  onChange,
}: {
  step: TimelineStepItem;
  onChange: (updated: TimelineStepItem) => void;
}) {
  const [pickerDate, setPickerDate] = useState("2026-07-11");
  const [pickerTime, setPickerTime] = useState("21:16");

  const handleStatusChange = (nextStatus: IssuedMilestoneState) => {
    let nextDateTime = step.dateTimeText;
    if (
      nextStatus === "pending" &&
      step.dateTimeText.trim().toLowerCase() !== "pending"
    ) {
      nextDateTime = "Pending";
    } else if (
      nextStatus === "unknown" &&
      (step.dateTimeText.trim().toLowerCase() === "pending" ||
        !step.dateTimeText.trim())
    ) {
      nextDateTime = "Status unavailable";
    } else if (
      nextStatus === "completed" &&
      (step.dateTimeText.trim().toLowerCase() === "pending" ||
        step.dateTimeText.trim().toLowerCase() === "status unavailable" ||
        !step.dateTimeText.trim())
    ) {
      nextDateTime = formatToLmis24HrTimestamp(pickerDate, pickerTime);
    }
    onChange({ ...step, status: nextStatus, dateTimeText: nextDateTime });
  };

  return (
    <div className="rounded-md border border-gray-200 bg-gray-50/60 p-3">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div>
          <label className="block text-[11px] font-medium text-gray-600">
            Milestone Label
          </label>
          <input
            type="text"
            value={step.label}
            onChange={(e) => onChange({ ...step, label: e.target.value })}
            className="mt-1 w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-gray-600">
            Status State
          </label>
          <select
            value={step.status}
            onChange={(e) =>
              handleStatusChange(e.target.value as IssuedMilestoneState)
            }
            className="mt-1 w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
          >
            <option value="completed">completed (green)</option>
            <option value="pending">pending (gray)</option>
            <option value="unknown">unknown (amber)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-medium text-gray-600">
            Date &amp; Time Text (24-hr)
          </label>
          <input
            type="text"
            value={step.dateTimeText}
            onChange={(e) => onChange({ ...step, dateTimeText: e.target.value })}
            placeholder="e.g. 11 Jul, 21:16 or Pending"
            className="mt-1 w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
          />
        </div>
      </div>

      {/* 24-hr Quick Date/Time Helper */}
      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-gray-600">
        <span>24-hr builder:</span>
        <input
          type="date"
          value={pickerDate}
          onChange={(e) => setPickerDate(e.target.value)}
          className="rounded border border-gray-300 bg-white px-2 py-0.5 text-[11px]"
        />
        <input
          type="time"
          value={pickerTime}
          onChange={(e) => setPickerTime(e.target.value)}
          className="rounded border border-gray-300 bg-white px-2 py-0.5 text-[11px]"
        />
        <button
          type="button"
          onClick={() =>
            onChange({
              ...step,
              dateTimeText: formatToLmis24HrTimestamp(pickerDate, pickerTime),
            })
          }
          className="rounded border border-[#0d5c52]/40 bg-white px-2 py-0.5 font-medium text-[#0d5c52] hover:bg-teal-50"
        >
          Apply DD Mon, HH:mm
        </button>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...step,
              dateTimeText: `${pickerDate} ${pickerTime}`,
            })
          }
          className="rounded border border-gray-300 bg-white px-2 py-0.5 font-medium text-gray-700 hover:bg-gray-100"
        >
          Apply YYYY-MM-DD HH:mm
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...step, dateTimeText: "Pending" })}
          className="rounded border border-gray-300 bg-white px-2 py-0.5 font-medium text-gray-700 hover:bg-gray-100"
        >
          Set Pending
        </button>
      </div>
    </div>
  );
}

export function ApplicantDetailEditModal({
  open,
  initialSection = "profile",
  data,
  onSave,
  onCancel,
}: ApplicantDetailEditModalProps) {
  const [draft, setDraft] = useState<ApplicantDetailData>(data);
  const [section, setSection] = useState<DetailEditorSection>(initialSection);

  useEffect(() => {
    if (open) {
      setDraft({
        ...data,
        processSteps: data.processSteps.map((s) => ({ ...s })),
        timelineSteps: data.timelineSteps.map((s) => ({ ...s })),
        documents: data.documents.map((d) => ({ ...d })),
        contractInfo: { ...data.contractInfo },
        emergencyContact: { ...data.emergencyContact },
        paymentInfo: { ...data.paymentInfo },
      });
      setSection(initialSection);
    }
  }, [open, data, initialSection]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
  };

  const updateProcessStep = (idx: number, nextStep: ProcessStepperItem) => {
    setDraft((prev) => ({
      ...prev,
      processSteps: prev.processSteps.map((s, i) => {
        if (i === idx) return nextStep;
        if (nextStep.isActive) return { ...s, isActive: false };
        return s;
      }),
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-editor-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-xl border border-gray-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <div>
            <h2
              id="detail-editor-title"
              className="text-base font-bold text-[#0d5c52]"
            >
              Edit Applicant Detail Page
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">
              Edit any sidebar, header, right-side timeline, stepper, or
              document field. Changes persist in localStorage.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md px-2 py-1 text-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          >
            Close
          </button>
        </div>

        {/* Section Tabs */}
        <div className="border-b border-gray-200 bg-gray-50/70 px-6 pt-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "profile", label: "Header & Sidebar Profile" },
                { id: "timeline", label: "Right Timeline & Stepper" },
                { id: "documents", label: "Documents & Case Tabs" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`rounded-t-md border border-b-0 px-3.5 py-2 text-xs font-semibold transition-colors ${
                  section === tab.id
                    ? "border-gray-200 bg-white text-[#0d5c52]"
                    : "border-transparent bg-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5 text-xs">
            {section === "profile" && (
              <>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="block font-medium text-gray-700">
                      Applicant Name (Header H1)
                    </label>
                    <input
                      type="text"
                      value={draft.fullName}
                      onChange={(e) =>
                        setDraft({ ...draft, fullName: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700">
                      EF Number / Reference Below Header Name
                    </label>
                    <input
                      type="text"
                      value={draft.headerReference}
                      onChange={(e) =>
                        setDraft({ ...draft, headerReference: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 font-mono text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 rounded-md border border-teal-200/80 bg-teal-50/40 p-3 sm:grid-cols-2">
                  <div>
                    <label className="flex items-center gap-2 font-medium text-gray-700">
                      <input
                        type="checkbox"
                        checked={draft.showExplicitLaborId}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            showExplicitLaborId: e.target.checked,
                          })
                        }
                        className="accent-[#0d5c52]"
                      />
                      <span>Show Explicit Labor ID Row in Sidebar</span>
                    </label>
                    <input
                      type="text"
                      value={draft.laborId}
                      onChange={(e) =>
                        setDraft({ ...draft, laborId: e.target.value })
                      }
                      placeholder="e.g. EF10573645"
                      className="mt-1.5 w-full rounded border border-gray-300 bg-white px-3 py-1.5 font-mono text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 font-medium text-gray-700">
                      <input
                        type="checkbox"
                        checked={draft.showPassport}
                        onChange={(e) =>
                          setDraft({ ...draft, showPassport: e.target.checked })
                        }
                        className="accent-[#0d5c52]"
                      />
                      <span>Show Passport No Row in Sidebar</span>
                    </label>
                    <input
                      type="text"
                      value={draft.passportNo}
                      onChange={(e) =>
                        setDraft({ ...draft, passportNo: e.target.value })
                      }
                      placeholder="e.g. EQ7788990"
                      className="mt-1.5 w-full rounded border border-gray-300 bg-white px-3 py-1.5 font-mono text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div>
                    <label className="block font-medium text-gray-700">
                      Gender
                    </label>
                    <input
                      type="text"
                      value={draft.gender}
                      onChange={(e) =>
                        setDraft({ ...draft, gender: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700">
                      Age
                    </label>
                    <input
                      type="text"
                      value={draft.age}
                      onChange={(e) =>
                        setDraft({ ...draft, age: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700">
                      Marital Status
                    </label>
                    <input
                      type="text"
                      value={draft.maritalStatus}
                      onChange={(e) =>
                        setDraft({ ...draft, maritalStatus: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div>
                    <label className="block font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={draft.phoneNumber}
                      onChange={(e) =>
                        setDraft({ ...draft, phoneNumber: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 font-mono text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700">
                      Date of Birth
                    </label>
                    <input
                      type="text"
                      value={draft.dateOfBirth}
                      onChange={(e) =>
                        setDraft({ ...draft, dateOfBirth: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 font-mono text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700">
                      Country
                    </label>
                    <input
                      type="text"
                      value={draft.country}
                      onChange={(e) =>
                        setDraft({ ...draft, country: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div>
                    <label className="block font-medium text-gray-700">
                      Job Position
                    </label>
                    <input
                      type="text"
                      value={draft.jobPosition}
                      onChange={(e) =>
                        setDraft({ ...draft, jobPosition: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700">
                      Created Date
                    </label>
                    <input
                      type="text"
                      value={draft.createdDate}
                      onChange={(e) =>
                        setDraft({ ...draft, createdDate: e.target.value })
                      }
                      placeholder="e.g. Mon Jun 29 2026"
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700">
                      Medical Status
                    </label>
                    <input
                      type="text"
                      value={draft.medicalStatus}
                      onChange={(e) =>
                        setDraft({ ...draft, medicalStatus: e.target.value })
                      }
                      placeholder="e.g. Approved / Pending"
                      className="mt-1 w-full rounded border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-[#0d5c52] focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            {section === "timeline" && (
              <>
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-gray-700">
                    Right-Side Vertical Statuses Timeline (24-hr Date &amp; Time)
                  </h3>
                  {draft.timelineSteps.map((step, idx) => (
                    <TimelineStepEditorRow
                      key={step.key}
                      step={step}
                      onChange={(updated) =>
                        setDraft((prev) => ({
                          ...prev,
                          timelineSteps: prev.timelineSteps.map((item, i) =>
                            i === idx ? updated : item
                          ),
                        }))
                      }
                    />
                  ))}
                </div>

                <div className="space-y-2.5 border-t border-gray-200 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-gray-700">
                      Top Process Timeline Stepper &amp; Overall Badge
                    </h3>
                    <div className="flex items-center gap-2">
                      <label className="text-[11px] font-medium text-gray-600">
                        Top-right badge:
                      </label>
                      <input
                        type="text"
                        value={draft.overallSubmissionLabel}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            overallSubmissionLabel: e.target.value,
                          })
                        }
                        className="w-28 rounded border border-gray-300 px-2 py-1 text-xs"
                      />
                    </div>
                  </div>

                  {draft.processSteps.map((step, idx) => (
                    <div
                      key={step.key}
                      className="grid grid-cols-1 gap-2 rounded-md border border-gray-200 bg-gray-50/60 p-3 sm:grid-cols-4"
                    >
                      <div>
                        <label className="block text-[11px] text-gray-600">
                          Step Title
                        </label>
                        <input
                          type="text"
                          value={step.label}
                          onChange={(e) =>
                            updateProcessStep(idx, {
                              ...step,
                              label: e.target.value,
                            })
                          }
                          className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-gray-600">
                          Badge Text
                        </label>
                        <input
                          type="text"
                          value={step.badgeText}
                          onChange={(e) =>
                            updateProcessStep(idx, {
                              ...step,
                              badgeText: e.target.value,
                            })
                          }
                          className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-gray-600">
                          Visual State
                        </label>
                        <select
                          value={step.state}
                          onChange={(e) =>
                            updateProcessStep(idx, {
                              ...step,
                              state: e.target.value as ProcessStepperItem["state"],
                            })
                          }
                          className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1 text-xs"
                        >
                          <option value="completed">Completed (green)</option>
                          <option value="in_progress">
                            In Progress (yellow)
                          </option>
                          <option value="pending">Pending (gray)</option>
                        </select>
                      </div>
                      <div className="flex items-end pb-1">
                        <label className="flex items-center gap-1.5 text-[11px] font-medium text-gray-700">
                          <input
                            type="radio"
                            name="activeProcessStep"
                            checked={step.isActive}
                            onChange={() =>
                              updateProcessStep(idx, { ...step, isActive: true })
                            }
                            className="accent-[#0d5c52]"
                          />
                          <span>Active underline</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {section === "documents" && (
              <>
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-gray-700">
                    Documents List
                  </h3>
                  {draft.documents.map((docItem, idx) => (
                    <div
                      key={docItem.id}
                      className="grid grid-cols-1 gap-2 rounded-md border border-gray-200 bg-gray-50/60 p-3 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] text-gray-600">
                          Document Name
                        </label>
                        <input
                          type="text"
                          value={docItem.name}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              documents: prev.documents.map((d, i) =>
                                i === idx ? { ...d, name: e.target.value } : d
                              ),
                            }))
                          }
                          className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] text-gray-600">
                          Last Update
                        </label>
                        <input
                          type="text"
                          value={docItem.lastUpdate}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              documents: prev.documents.map((d, i) =>
                                i === idx
                                  ? { ...d, lastUpdate: e.target.value }
                                  : d
                              ),
                            }))
                          }
                          className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] text-gray-600">
                          Count
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={docItem.count}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              documents: prev.documents.map((d, i) =>
                                i === idx
                                  ? { ...d, count: Number(e.target.value) || 0 }
                                  : d
                              ),
                            }))
                          }
                          className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] text-gray-600">
                          Status
                        </label>
                        <select
                          value={docItem.status}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              documents: prev.documents.map((d, i) =>
                                i === idx
                                  ? {
                                      ...d,
                                      status: e.target.value as
                                        | "Approved"
                                        | "Pending",
                                    }
                                  : d
                              ),
                            }))
                          }
                          className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1 text-xs"
                        >
                          <option value="Approved">Approved</option>
                          <option value="Pending">Pending</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-gray-200 pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-gray-700">
                    Contract Information, Emergency Contact &amp; Payment Tabs
                  </h3>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] text-gray-600">
                        Contract Reference
                      </label>
                      <input
                        type="text"
                        value={draft.contractInfo.contractReference}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            contractInfo: {
                              ...draft.contractInfo,
                              contractReference: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-600">
                        Contract Destination Country
                      </label>
                      <input
                        type="text"
                        value={draft.contractInfo.destinationCountry}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            contractInfo: {
                              ...draft.contractInfo,
                              destinationCountry: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-600">
                        Contract Duration
                      </label>
                      <input
                        type="text"
                        value={draft.contractInfo.contractDuration}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            contractInfo: {
                              ...draft.contractInfo,
                              contractDuration: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-600">
                        Visa Category
                      </label>
                      <input
                        type="text"
                        value={draft.contractInfo.visaCategory}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            contractInfo: {
                              ...draft.contractInfo,
                              visaCategory: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-600">
                        Emergency Contact Name
                      </label>
                      <input
                        type="text"
                        value={draft.emergencyContact.name}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            emergencyContact: {
                              ...draft.emergencyContact,
                              name: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-600">
                        Emergency Contact Relationship
                      </label>
                      <input
                        type="text"
                        value={draft.emergencyContact.relationship}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            emergencyContact: {
                              ...draft.emergencyContact,
                              relationship: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-600">
                        Payment Status Text
                      </label>
                      <input
                        type="text"
                        value={draft.paymentInfo.statusText}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            paymentInfo: {
                              ...draft.paymentInfo,
                              statusText: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-600">
                        Payment Channel
                      </label>
                      <input
                        type="text"
                        value={draft.paymentInfo.channel}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            paymentInfo: {
                              ...draft.paymentInfo,
                              channel: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2.5 border-t border-gray-200 bg-gray-50 px-6 py-3.5">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-md border border-gray-300 bg-white px-4 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#0d5c52] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#094740]"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
