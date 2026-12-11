export interface ContractRecord {
  id: string;
  laborName: string;
  laborId: string;
  jobPosition: string;
  passportNo: string;
  returnStatus: string;
}

export const STORAGE_KEY = "lmis_demo_contracts_records_v1";

export const INITIAL_CONTRACT_RECORDS: readonly ContractRecord[] = [
  {
    id: "sample-1",
    laborName: "EMAN AMINU ABARAGO",
    laborId: "EF13195427",
    jobPosition: "House Maid",
    passportNo: "EQ1881726",
    returnStatus: "",
  },
  {
    id: "sample-2",
    laborName: "MUNIR MUZEMIL SULEMAN",
    laborId: "EM13008165",
    jobPosition: "House Maid",
    passportNo: "E00769798",
    returnStatus: "",
  },
  {
    id: "sample-3",
    laborName: "HIKMA MUHABAW BESHR",
    laborId: "EF12953946",
    jobPosition: "House Maid",
    passportNo: "EQ00735877",
    returnStatus: "",
  },
  {
    id: "sample-4",
    laborName: "TIRNGO BAYKEFAW MENGISTIE",
    laborId: "EF12897165",
    jobPosition: "House Maid",
    passportNo: "EQ2661177",
    returnStatus: "",
  },
  {
    id: "sample-5",
    laborName: "ANUWAR KASIMA ABDELA",
    laborId: "EM11161899",
    jobPosition: "House Maid",
    passportNo: "EQ1193320",
    returnStatus: "",
  },
  {
    id: "sample-6",
    laborName: "Yehualashet Wendimu Fentaye",
    laborId: "EM12780844",
    jobPosition: "House Maid",
    passportNo: "E00397010",
    returnStatus: "",
  },
  {
    id: "sample-7",
    laborName: "Jewar Nesha Abafogi",
    laborId: "EM12660264",
    jobPosition: "House Maid",
    passportNo: "EQ02669825",
    returnStatus: "",
  },
  {
    id: "sample-8",
    laborName: "FEDILA RESHID ABABULGU",
    laborId: "EF13069038",
    jobPosition: "House Maid",
    passportNo: "E00967241",
    returnStatus: "",
  },
  {
    id: "sample-9",
    laborName: "Imran Nuredin Abdu",
    laborId: "EM13167182",
    jobPosition: "House Maid",
    passportNo: "E00939192",
    returnStatus: "",
  },
];

export function cloneInitialRecords(): ContractRecord[] {
  return INITIAL_CONTRACT_RECORDS.map((record) => ({ ...record }));
}

function isValidContractRecord(item: unknown): item is ContractRecord {
  if (!item || typeof item !== "object") return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    candidate.id.length > 0 &&
    typeof candidate.laborName === "string" &&
    typeof candidate.laborId === "string" &&
    typeof candidate.jobPosition === "string" &&
    typeof candidate.passportNo === "string" &&
    typeof candidate.returnStatus === "string"
  );
}

export function loadContractRecords(): ContractRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const defaults = cloneInitialRecords();
      saveContractRecords(defaults);
      return defaults;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isValidContractRecord)) {
      console.warn(
        "[LMIS Demo] Corrupted or incompatible data found in localStorage; restoring original sample dataset."
      );
      const defaults = cloneInitialRecords();
      saveContractRecords(defaults);
      return defaults;
    }
    return parsed;
  } catch (error) {
    console.warn(
      "[LMIS Demo] Failed to read localStorage; restoring original sample dataset.",
      error
    );
    const defaults = cloneInitialRecords();
    saveContractRecords(defaults);
    return defaults;
  }
}

export function saveContractRecords(records: ContractRecord[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (error) {
    console.error("[LMIS Demo] Unable to persist records to localStorage:", error);
  }
}

export function createRecordId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `rec-${crypto.randomUUID()}`;
  }
  return `rec-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
