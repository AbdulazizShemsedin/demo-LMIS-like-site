import type { ContractRecord } from "../data/contractsData";

export type ContractColumnKey =
  | "laborName"
  | "laborId"
  | "jobPosition"
  | "passportNo"
  | "returnStatus";

export interface TableVariationOptions {
  reorderColumns: boolean;
  altHeadings: boolean;
  omitOptionalColumns: boolean;
  columnWidthMode: "default" | "narrow" | "wide";
}

export const DEFAULT_VARIATION_OPTIONS: TableVariationOptions = {
  reorderColumns: false,
  altHeadings: false,
  omitOptionalColumns: false,
  columnWidthMode: "default",
};

interface ContractsTableProps {
  records: ContractRecord[];
  isEditing: boolean;
  variation?: TableVariationOptions;
  onEditRow: (record: ContractRecord) => void;
  onDeleteRow: (record: ContractRecord) => void;
}

const DEFAULT_ORDER: ContractColumnKey[] = [
  "laborName",
  "laborId",
  "jobPosition",
  "passportNo",
  "returnStatus",
];

const REORDERED_ORDER: ContractColumnKey[] = [
  "passportNo",
  "returnStatus",
  "laborName",
  "jobPosition",
  "laborId",
];

const STANDARD_LABELS: Record<ContractColumnKey, string> = {
  laborName: "Labor Name",
  laborId: "Labor ID",
  jobPosition: "Job Position",
  passportNo: "Passport No",
  returnStatus: "Return Status",
};

const ALT_LABELS: Record<ContractColumnKey, string> = {
  laborName: "Worker Name",
  laborId: "Labour Reference",
  jobPosition: "Occupation",
  passportNo: "Passport Number",
  returnStatus: "Return Information",
};

export function ContractsTable({
  records,
  isEditing,
  variation = DEFAULT_VARIATION_OPTIONS,
  onEditRow,
  onDeleteRow,
}: ContractsTableProps) {
  const baseOrder = variation.reorderColumns ? REORDERED_ORDER : DEFAULT_ORDER;
  const visibleColumns = variation.omitOptionalColumns
    ? baseOrder.filter(
        (key) => key !== "jobPosition" && key !== "returnStatus"
      )
    : baseOrder;

  const labels = variation.altHeadings ? ALT_LABELS : STANDARD_LABELS;

  const getColumnWidthClass = (key: ContractColumnKey): string => {
    if (variation.columnWidthMode === "narrow") {
      return key === "laborName" ? "min-w-[160px] max-w-[180px]" : "min-w-[90px] max-w-[110px]";
    }
    if (variation.columnWidthMode === "wide") {
      return key === "laborName" ? "min-w-[340px]" : "min-w-[190px]";
    }
    switch (key) {
      case "laborName":
        return "min-w-[240px]";
      case "laborId":
        return "min-w-[125px]";
      case "jobPosition":
        return "min-w-[125px]";
      case "passportNo":
        return "min-w-[125px]";
      case "returnStatus":
        return "min-w-[115px]";
    }
  };

  return (
    <div className="mt-3 w-full overflow-x-auto bg-white">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-gray-200">
            {visibleColumns.map((colKey) => (
              <th
                key={colKey}
                scope="col"
                className={`py-3.5 pr-4 pl-2 text-[13.5px] font-medium whitespace-nowrap text-[#717a88] ${getColumnWidthClass(colKey)}`}
              >
                {labels[colKey]}
              </th>
            ))}
            {isEditing && (
              <th
                scope="col"
                className="min-w-[130px] py-3.5 pr-2 pl-3 text-right text-[13.5px] font-medium whitespace-nowrap text-[#717a88]"
              >
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {records.length === 0 ? (
            <tr>
              <td
                colSpan={visibleColumns.length + (isEditing ? 1 : 0)}
                className="py-10 text-center text-sm text-gray-500"
              >
                No contract records found. Use Add to create a record or Edit to
                restore the sample dataset.
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <tr
                key={record.id}
                className={`border-b border-gray-100 transition-colors ${
                  isEditing ? "hover:bg-teal-50/30" : ""
                }`}
              >
                {visibleColumns.map((colKey) => (
                  <td
                    key={colKey}
                    className={`py-[18px] pr-4 pl-2 text-[14px] text-[#111827] ${
                      variation.columnWidthMode === "narrow"
                        ? "break-words"
                        : "whitespace-nowrap"
                    }`}
                  >
                    {record[colKey]}
                  </td>
                ))}
                {isEditing && (
                  <td className="py-3.5 pr-2 pl-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEditRow(record)}
                        className="rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#0d5c52]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRow(record)}
                        className="rounded border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-[#b91c1c] hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-[#b91c1c]"
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
