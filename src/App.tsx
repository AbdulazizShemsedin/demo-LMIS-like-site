import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AccountHeader } from "./components/AccountHeader";
import { ConfirmDialog } from "./components/ConfirmDialog";
import {
  ContractsTable,
  DEFAULT_VARIATION_OPTIONS,
} from "./components/ContractsTable";
import {
  DeveloperTestPanel,
  type DeveloperTestState,
} from "./components/DeveloperTestPanel";
import { GracePeriodBanner } from "./components/GracePeriodBanner";
import {
  ApplicantDetailDemoPage,
  type IssuedMilestoneState,
} from "./components/ApplicantDetailDemoPage";
import {
  RecordFormModal,
  type ContractFormValues,
} from "./components/RecordFormModal";
import {
  cloneInitialRecords,
  createRecordId,
  loadContractRecords,
  saveContractRecords,
  type ContractRecord,
} from "./data/contractsData";

const EMPTY_FORM_VALUES: ContractFormValues = {
  laborName: "",
  laborId: "",
  jobPosition: "",
  passportNo: "",
  returnStatus: "",
};

const PAGE_SIZE = 8;

type DemoPortalView = "contracts" | "detail";

function getInitialViewFromLocation(): DemoPortalView {
  if (typeof window === "undefined") return "contracts";
  const params = new URLSearchParams(window.location.search);
  const path = window.location.pathname.toLowerCase();
  if (params.get("view") === "detail" || path.includes("applicant-detail")) {
    return "detail";
  }
  return "contracts";
}

function getInitialIssuedStateFromLocation(): IssuedMilestoneState | undefined {
  if (typeof window === "undefined") return undefined;
  const raw = new URLSearchParams(window.location.search).get("issued");
  if (raw === "pending" || raw === "unknown" || raw === "completed") {
    return raw;
  }
  return undefined;
}

function isTestModeFromLocation(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.get("test") === "1";
}

function buildExtraPaginationRecords(count: number): ContractRecord[] {
  const names = [
    "SELAMAWIT TADESSE BEKELE",
    "ZAHARA MOHAMMED HASSEN",
    "MERON ALEMU DESTA",
    "RAHEL GETACHEW WORKU",
    "FATUMA IBRAHIM AHMED",
    "TIGIST TESFAYE KASSA",
    "MEKDEM GIRMA ASSEFA",
    "HALIMA YUSUF OMER",
    "BETHLEHEM SOLOMON HAILE",
    "AMINA ABDURAHMAN ALI",
    "GENET BELAYNEH TEKLE",
    "SOPHIA DAWIT NEGASH",
    "KEDIJA HUSSEIN ABDI",
    "YESHIWAS MELAKU AYELE",
    "NEJAT KEMAL SULTAN",
  ];
  return Array.from({ length: count }, (_, idx) => {
    const num = idx + 10;
    return {
      id: `test-extra-${num}`,
      laborName: names[idx % names.length],
      laborId: `EF1400${String(num).padStart(4, "0")}`,
      jobPosition: "House Maid",
      passportNo: `EQ90${String(10000 + num)}`,
      returnStatus: idx % 4 === 0 ? "Returned" : "",
    };
  });
}

export function App() {
  const [records, setRecords] = useState<ContractRecord[]>(() =>
    loadContractRecords()
  );
  const [isEditing, setIsEditing] = useState(false);

  // Add / Edit modal state
  const [formModalState, setFormModalState] = useState<{
    open: boolean;
    mode: "add" | "edit";
    editingId: string | null;
    initialValues: ContractFormValues;
  }>({
    open: false,
    mode: "add",
    editingId: null,
    initialValues: EMPTY_FORM_VALUES,
  });

  // Delete confirmation modal state
  const [recordToDelete, setRecordToDelete] = useState<ContractRecord | null>(
    null
  );

  const [activeView, setActiveView] = useState<DemoPortalView>(() =>
    getInitialViewFromLocation()
  );
  const [initialIssuedState] = useState<IssuedMilestoneState | undefined>(() =>
    getInitialIssuedStateFromLocation()
  );
  const [initialDetailFlags] = useState<{
    showPassport?: boolean;
    showExplicitLaborId?: boolean;
  }>(() => {
    if (typeof window === "undefined") {
      return {};
    }
    const params = new URLSearchParams(window.location.search);
    const passportParam = params.get("passport");
    const laborIdParam = params.get("labor_id");
    return {
      showPassport:
        passportParam === "1"
          ? true
          : passportParam === "0"
            ? false
            : undefined,
      showExplicitLaborId:
        laborIdParam === "1"
          ? true
          : laborIdParam === "0"
            ? false
            : undefined,
    };
  });

  // Restore confirmation modal state
  const [confirmRestoreOpen, setConfirmRestoreOpen] = useState(false);

  // Optional developer test mode (?test=1)
  const [isTestMode, setIsTestMode] = useState<boolean>(() =>
    isTestModeFromLocation()
  );
  const [testState, setTestState] = useState<DeveloperTestState>(() => ({
    variation: DEFAULT_VARIATION_OPTIONS,
    includeUnrelatedTables: false,
    enablePagination: false,
    simulatedPath:
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : "/lmis-demo?test=1",
  }));
  const [dynamicTestRows, setDynamicTestRows] = useState<ContractRecord[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const delayedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveContractRecords(records);
  }, [records]);

  useEffect(() => {
    return () => {
      if (delayedTimerRef.current !== null) {
        window.clearTimeout(delayedTimerRef.current);
      }
    };
  }, []);

  const handleOpenAdd = () => {
    setFormModalState({
      open: true,
      mode: "add",
      editingId: null,
      initialValues: EMPTY_FORM_VALUES,
    });
  };

  const handleOpenEdit = (record: ContractRecord) => {
    setFormModalState({
      open: true,
      mode: "edit",
      editingId: record.id,
      initialValues: {
        laborName: record.laborName,
        laborId: record.laborId,
        jobPosition: record.jobPosition,
        passportNo: record.passportNo,
        returnStatus: record.returnStatus,
      },
    });
  };

  const handleSaveModal = (values: ContractFormValues) => {
    if (formModalState.mode === "add") {
      const nextRecord: ContractRecord = {
        id: createRecordId(),
        ...values,
      };
      setRecords((prev) => [...prev, nextRecord]);
    } else if (formModalState.editingId) {
      const targetId = formModalState.editingId;
      setRecords((prev) =>
        prev.map((item) =>
          item.id === targetId ? { ...item, ...values } : item
        )
      );
      setDynamicTestRows((prev) =>
        prev.map((item) =>
          item.id === targetId ? { ...item, ...values } : item
        )
      );
    }
    setFormModalState((prev) => ({ ...prev, open: false }));
  };

  const handleConfirmDelete = () => {
    if (!recordToDelete) return;
    const targetId = recordToDelete.id;
    setRecords((prev) => prev.filter((item) => item.id !== targetId));
    setDynamicTestRows((prev) => prev.filter((item) => item.id !== targetId));
    setRecordToDelete(null);
  };

  const handleConfirmRestore = () => {
    const restored = cloneInitialRecords();
    setRecords(restored);
    saveContractRecords(restored);
    setConfirmRestoreOpen(false);
  };

  const handleTestStateChange = useCallback((next: DeveloperTestState) => {
    setTestState((prev) => {
      if (
        prev.simulatedPath !== next.simulatedPath &&
        typeof window !== "undefined"
      ) {
        window.history.replaceState(null, "", next.simulatedPath);
      }
      if (prev.enablePagination !== next.enablePagination) {
        setCurrentPage(1);
      }
      return next;
    });
  }, []);

  const appendDynamicRow = useCallback(() => {
    const seq = Date.now().toString().slice(-4);
    const next: ContractRecord = {
      id: createRecordId(),
      laborName: `Dynamic Test Worker ${seq}`,
      laborId: `EM199${seq}`,
      jobPosition: "House Maid",
      passportNo: `EQ88${seq}0`,
      returnStatus: "",
    };
    setDynamicTestRows((prev) => [...prev, next]);
  }, []);

  const handleAddDynamicRow = useCallback(
    (delayed: boolean) => {
      if (!delayed) {
        appendDynamicRow();
        return;
      }
      if (delayedTimerRef.current !== null) {
        window.clearTimeout(delayedTimerRef.current);
      }
      delayedTimerRef.current = window.setTimeout(() => {
        appendDynamicRow();
        delayedTimerRef.current = null;
      }, 1500);
    },
    [appendDynamicRow]
  );

  const handleExitTestMode = () => {
    setIsTestMode(false);
    setDynamicTestRows([]);
    setCurrentPage(1);
    setTestState({
      variation: DEFAULT_VARIATION_OPTIONS,
      includeUnrelatedTables: false,
      enablePagination: false,
      simulatedPath: "/",
    });
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/");
    }
  };

  const combinedTestRecords = useMemo(() => {
    if (!isTestMode) return records;
    const base = [...records, ...dynamicTestRows];
    if (!testState.enablePagination) return base;
    const needed = Math.max(0, 24 - base.length);
    return [...base, ...buildExtraPaginationRecords(needed)];
  }, [isTestMode, records, dynamicTestRows, testState.enablePagination]);

  const totalPages = useMemo(() => {
    if (!isTestMode || !testState.enablePagination) return 1;
    return Math.max(1, Math.ceil(combinedTestRecords.length / PAGE_SIZE));
  }, [isTestMode, testState.enablePagination, combinedTestRecords.length]);

  const safePage = Math.min(currentPage, totalPages);

  const displayedRecords = useMemo(() => {
    if (!isTestMode || !testState.enablePagination) {
      return combinedTestRecords;
    }
    const start = (safePage - 1) * PAGE_SIZE;
    return combinedTestRecords.slice(start, start + PAGE_SIZE);
  }, [isTestMode, testState.enablePagination, combinedTestRecords, safePage]);

    return (
    <div
      className={`min-h-screen text-[#1f2937] ${
        activeView === "detail" ? "bg-[#f8fafb]" : "bg-white"
      }`}
    >
      <main
        className={`mx-auto px-4 pt-3 pb-10 sm:px-6 ${
          activeView === "detail" ? "max-w-[1180px]" : "max-w-[960px]"
        }`}
      >
        {activeView === "contracts" && (
          <>
            <AccountHeader />

            <GracePeriodBanner />
          </>
        )}

        <nav
          aria-label="Demo Portal Sections"
          className={`${
            activeView === "detail" ? "mt-1 mb-4" : "mt-4"
          } flex flex-wrap items-center gap-2 border-b border-gray-200 pb-3`}
        >
          <button
            type="button"
            onClick={() => {
              setActiveView("contracts");
              if (typeof window !== "undefined") {
                const url = new URL(window.location.href);
                url.searchParams.delete("view");
                window.history.replaceState({}, "", url.toString());
              }
            }}
            className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeView === "contracts"
                ? "border-[#0d5c52] bg-[#0d5c52] text-white"
                : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Contracts Table (Mode A)
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveView("detail");
              if (typeof window !== "undefined") {
                const url = new URL(window.location.href);
                url.searchParams.set("view", "detail");
                window.history.replaceState({}, "", url.toString());
              }
            }}
            className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeView === "detail"
                ? "border-[#0d5c52] bg-[#0d5c52] text-white"
                : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Applicant Detail Page (Mode B)
          </button>
        </nav>

        {activeView === "detail" ? (
          <ApplicantDetailDemoPage
            initialIssuedState={initialIssuedState}
            initialShowPassport={initialDetailFlags.showPassport}
            initialShowExplicitLaborId={initialDetailFlags.showExplicitLaborId}
          />
        ) : (
          <>

        {isTestMode && testState.includeUnrelatedTables && (
          <section className="mt-6 rounded border border-gray-200 p-4">
            <h2 className="text-sm font-semibold text-gray-700">
              Recent Commission Payments
            </h2>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="py-2 pr-4 font-medium">Reference</th>
                    <th className="py-2 pr-4 font-medium">Payment Date</th>
                    <th className="py-2 pr-4 font-medium">Amount (ETB)</th>
                    <th className="py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">TXN-90412</td>
                    <td className="py-2 pr-4">2026-12-04</td>
                    <td className="py-2 pr-4">12,500.00</td>
                    <td className="py-2">Pending</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">TXN-89941</td>
                    <td className="py-2 pr-4">2026-11-28</td>
                    <td className="py-2 pr-4">25,000.00</td>
                    <td className="py-2">Paid</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className="mt-6" aria-labelledby="contracts-heading">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1
              id="contracts-heading"
              className="text-[22px] font-bold tracking-tight text-[#0d5c52]"
            >
              Contracts
            </h1>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#0d5c52] ${
                  isEditing
                    ? "border-[#0d5c52] bg-[#0d5c52] text-white hover:bg-[#094740]"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {isEditing ? "Done" : "Edit"}
              </button>
              <button
                type="button"
                onClick={handleOpenAdd}
                className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#0d5c52]"
              >
                Add
              </button>
            </div>
          </div>

          {isEditing && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-teal-200 bg-teal-50/60 px-3.5 py-2.5 text-xs text-[#0d5c52]">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-[#0d5c52]" />
                <span className="font-semibold">Editing Mode Active</span>
                <span className="hidden text-teal-800/80 sm:inline">
                  — Choose a row to edit its fields or remove it.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmRestoreOpen(true)}
                  className="rounded border border-teal-300 bg-white px-2.5 py-1 text-xs font-medium text-[#0d5c52] hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-[#0d5c52]"
                >
                  Restore Original Sample Data
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded bg-[#0d5c52] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#094740] focus:outline-none focus:ring-2 focus:ring-[#0d5c52]"
                >
                  Finish Editing
                </button>
              </div>
            </div>
          )}

          <ContractsTable
            records={displayedRecords}
            isEditing={isEditing}
            variation={
              isTestMode ? testState.variation : DEFAULT_VARIATION_OPTIONS
            }
            onEditRow={handleOpenEdit}
            onDeleteRow={(rec) => setRecordToDelete(rec)}
          />

          {isTestMode && testState.enablePagination && (
            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-600">
              <span>
                Showing {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, combinedTestRecords.length)} of{" "}
                {combinedTestRecords.length} rows
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="rounded border border-gray-300 bg-white px-2.5 py-1 font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span>
                  Page {safePage} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="rounded border border-gray-300 bg-white px-2.5 py-1 font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </section>

        {isTestMode && testState.includeUnrelatedTables && (
          <section className="mt-6 rounded border border-gray-200 p-4">
            <h2 className="text-sm font-semibold text-gray-700">
              Portal Activity Log
            </h2>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="py-2 pr-4 font-medium">Event</th>
                    <th className="py-2 pr-4 font-medium">Timestamp</th>
                    <th className="py-2 font-medium">Operator</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">Grace Period Notice Issued</td>
                    <td className="py-2 pr-4">2026-12-05 09:15</td>
                    <td className="py-2">System</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {isTestMode && (
          <DeveloperTestPanel
            state={testState}
            currentPage={safePage}
            totalPages={totalPages}
            totalRows={combinedTestRecords.length}
            onChange={handleTestStateChange}
            onAddDynamicRow={handleAddDynamicRow}
            onExitTestMode={handleExitTestMode}
          />
        )}
          </>
        )}
      </main>

      <RecordFormModal
        open={formModalState.open}
        mode={formModalState.mode}
        initialValues={formModalState.initialValues}
        onSave={handleSaveModal}
        onCancel={() =>
          setFormModalState((prev) => ({ ...prev, open: false }))
        }
      />

      <ConfirmDialog
        open={recordToDelete !== null}
        title="Remove Contract Record"
        message="Are you sure you want to remove this record?"
        detail={
          recordToDelete
            ? `${recordToDelete.laborName} (${recordToDelete.laborId} • ${recordToDelete.passportNo})`
            : undefined
        }
        confirmLabel="Remove"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setRecordToDelete(null)}
      />

      <ConfirmDialog
        open={confirmRestoreOpen}
        title="Restore Original Sample Data"
        message="Are you sure you want to restore the original nine sample records? Any added, edited, or removed rows will be replaced."
        confirmLabel="Restore"
        confirmVariant="primary"
        onConfirm={handleConfirmRestore}
        onCancel={() => setConfirmRestoreOpen(false)}
      />
    </div>
  );
}

export default App;
