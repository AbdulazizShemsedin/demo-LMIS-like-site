import { useEffect, useState, type FormEvent } from "react";
import type { ContractRecord } from "../data/contractsData";

export type ContractFormValues = Omit<ContractRecord, "id">;

interface RecordFormModalProps {
  open: boolean;
  mode: "add" | "edit";
  initialValues: ContractFormValues;
  onSave: (values: ContractFormValues) => void;
  onCancel: () => void;
}

interface FormErrors {
  laborName?: string;
  laborId?: string;
  jobPosition?: string;
  passportNo?: string;
}

export function RecordFormModal({
  open,
  mode,
  initialValues,
  onSave,
  onCancel,
}: RecordFormModalProps) {
  const [values, setValues] = useState<ContractFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (open) {
      setValues(initialValues);
      setErrors({});
    }
  }, [open, initialValues]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!values.laborName.trim()) {
      nextErrors.laborName = "Labor Name is required.";
    }
    if (!values.laborId.trim()) {
      nextErrors.laborId = "Labor ID is required.";
    }
    if (!values.jobPosition.trim()) {
      nextErrors.jobPosition = "Job Position is required.";
    }
    if (!values.passportNo.trim()) {
      nextErrors.passportNo = "Passport No is required.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    onSave({
      laborName: values.laborName,
      laborId: values.laborId,
      jobPosition: values.jobPosition,
      passportNo: values.passportNo,
      returnStatus: values.returnStatus,
    });
  };

  const updateField = (field: keyof ContractFormValues, next: string) => {
    setValues((prev) => ({ ...prev, [field]: next }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="record-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-gray-200 bg-white p-6 shadow-lg">
        <h2
          id="record-modal-title"
          className="text-lg font-semibold text-[#0d5c52]"
        >
          {mode === "add" ? "Add Contract Record" : "Edit Contract Record"}
        </h2>
        <p className="mt-1 text-xs text-gray-500">
          String values are saved as entered without automatic reformatting.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
          <div>
            <label
              htmlFor="field-labor-name"
              className="block text-xs font-medium text-gray-700"
            >
              Labor Name <span className="text-[#b91c1c]">*</span>
            </label>
            <input
              id="field-labor-name"
              type="text"
              value={values.laborName}
              onChange={(e) => updateField("laborName", e.target.value)}
              placeholder="e.g. EMAN AMINU ABARAGO"
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-[#0d5c52] focus:outline-none focus:ring-1 focus:ring-[#0d5c52]"
            />
            {errors.laborName && (
              <p className="mt-1 text-xs text-[#b91c1c]">{errors.laborName}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="field-labor-id"
                className="block text-xs font-medium text-gray-700"
              >
                Labor ID <span className="text-[#b91c1c]">*</span>
              </label>
              <input
                id="field-labor-id"
                type="text"
                value={values.laborId}
                onChange={(e) => updateField("laborId", e.target.value)}
                placeholder="e.g. EF13195427"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-[#0d5c52] focus:outline-none focus:ring-1 focus:ring-[#0d5c52]"
              />
              {errors.laborId && (
                <p className="mt-1 text-xs text-[#b91c1c]">{errors.laborId}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="field-passport-no"
                className="block text-xs font-medium text-gray-700"
              >
                Passport No <span className="text-[#b91c1c]">*</span>
              </label>
              <input
                id="field-passport-no"
                type="text"
                value={values.passportNo}
                onChange={(e) => updateField("passportNo", e.target.value)}
                placeholder="e.g. EQ1881726"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-[#0d5c52] focus:outline-none focus:ring-1 focus:ring-[#0d5c52]"
              />
              {errors.passportNo && (
                <p className="mt-1 text-xs text-[#b91c1c]">
                  {errors.passportNo}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="field-job-position"
                className="block text-xs font-medium text-gray-700"
              >
                Job Position <span className="text-[#b91c1c]">*</span>
              </label>
              <input
                id="field-job-position"
                type="text"
                value={values.jobPosition}
                onChange={(e) => updateField("jobPosition", e.target.value)}
                placeholder="House Maid"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-[#0d5c52] focus:outline-none focus:ring-1 focus:ring-[#0d5c52]"
              />
              {errors.jobPosition && (
                <p className="mt-1 text-xs text-[#b91c1c]">
                  {errors.jobPosition}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="field-return-status"
                className="block text-xs font-medium text-gray-700"
              >
                Return Status{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <input
                id="field-return-status"
                type="text"
                value={values.returnStatus}
                onChange={(e) => updateField("returnStatus", e.target.value)}
                placeholder="Leave blank if empty"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-[#0d5c52] focus:outline-none focus:ring-1 focus:ring-[#0d5c52]"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-2.5 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-md border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#0d5c52] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#094740] focus:outline-none focus:ring-2 focus:ring-[#0d5c52] focus:ring-offset-1"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
