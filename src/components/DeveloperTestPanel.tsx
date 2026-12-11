import type { TableVariationOptions } from "./ContractsTable";

export interface DeveloperTestState {
  variation: TableVariationOptions;
  includeUnrelatedTables: boolean;
  enablePagination: boolean;
  simulatedPath: string;
}

interface DeveloperTestPanelProps {
  state: DeveloperTestState;
  currentPage: number;
  totalPages: number;
  totalRows: number;
  onChange: (next: DeveloperTestState) => void;
  onAddDynamicRow: (delayed: boolean) => void;
  onExitTestMode: () => void;
}

const PATH_OPTIONS = [
  "/lmis-demo?test=1",
  "/contracts/list?test=1",
  "/portal/employment-requests?test=1",
];

export function DeveloperTestPanel({
  state,
  currentPage,
  totalPages,
  totalRows,
  onChange,
  onAddDynamicRow,
  onExitTestMode,
}: DeveloperTestPanelProps) {
  const updateVariation = <K extends keyof TableVariationOptions>(
    key: K,
    value: TableVariationOptions[K]
  ) => {
    onChange({
      ...state,
      variation: {
        ...state.variation,
        [key]: value,
      },
    });
  };

  return (
    <aside
      aria-label="Developer Test Variations"
      className="mt-6 rounded-lg border border-amber-300 bg-amber-50/70 p-4 text-xs text-gray-800"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 pb-2.5">
        <div>
          <span className="inline-block rounded bg-amber-200 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
            DEV TEST MODE (?test=1)
          </span>
          <span className="ml-2 text-gray-600">
            Simulate LMIS DOM layout &amp; route variations ({totalRows} total
            rows{state.enablePagination ? `, page ${currentPage}/${totalPages}` : ""})
          </span>
        </div>
        <button
          type="button"
          onClick={onExitTestMode}
          className="rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
        >
          Return to Default Page
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={state.variation.reorderColumns}
            onChange={(e) => updateVariation("reorderColumns", e.target.checked)}
            className="rounded border-gray-300"
          />
          <span>Reordered columns</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={state.variation.altHeadings}
            onChange={(e) => updateVariation("altHeadings", e.target.checked)}
            className="rounded border-gray-300"
          />
          <span>Alternative column headings</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={state.variation.omitOptionalColumns}
            onChange={(e) =>
              updateVariation("omitOptionalColumns", e.target.checked)
            }
            className="rounded border-gray-300"
          />
          <span>Omit optional columns</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={state.includeUnrelatedTables}
            onChange={(e) =>
              onChange({ ...state, includeUnrelatedTables: e.target.checked })
            }
            className="rounded border-gray-300"
          />
          <span>Include unrelated tables</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={state.enablePagination}
            onChange={(e) =>
              onChange({ ...state, enablePagination: e.target.checked })
            }
            className="rounded border-gray-300"
          />
          <span>Simulate long paginated table</span>
        </label>

        <div className="flex items-center gap-2">
          <span className="text-gray-600">Widths:</span>
          <select
            value={state.variation.columnWidthMode}
            onChange={(e) =>
              updateVariation(
                "columnWidthMode",
                e.target.value as TableVariationOptions["columnWidthMode"]
              )
            }
            className="rounded border border-gray-300 bg-white px-2 py-0.5 text-xs"
          >
            <option value="default">Default</option>
            <option value="narrow">Narrow</option>
            <option value="wide">Wide</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-amber-200 pt-2.5">
        <button
          type="button"
          onClick={() => onAddDynamicRow(false)}
          className="rounded border border-amber-400 bg-white px-2.5 py-1 font-medium text-amber-900 hover:bg-amber-100"
        >
          + Append Dynamic Row Now
        </button>
        <button
          type="button"
          onClick={() => onAddDynamicRow(true)}
          className="rounded border border-amber-400 bg-white px-2.5 py-1 font-medium text-amber-900 hover:bg-amber-100"
        >
          + Append Row After 1.5s
        </button>

        <div className="ml-auto flex items-center gap-1.5">
          <span className="text-gray-600">Path:</span>
          <select
            value={state.simulatedPath}
            onChange={(e) =>
              onChange({ ...state, simulatedPath: e.target.value })
            }
            className="rounded border border-gray-300 bg-white px-2 py-0.5 text-xs"
          >
            {PATH_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>
    </aside>
  );
}
