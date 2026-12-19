import { useEffect, useMemo, useState } from "react";
import type { FlightTicketData } from "../data/applicantDetailData";

interface FlightTicketsPanelProps {
  flightTicket: FlightTicketData;
}

function TicketPreviewModal({
  open,
  flightTicket,
  onClose,
}: {
  open: boolean;
  flightTicket: FlightTicketData;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(90);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setZoom(90);
    const timer = window.setTimeout(() => setLoading(false), 240);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const { itinerary } = flightTicket;

  const handleDownloadText = () => {
    const summary = [
      itinerary.tripHeader,
      `PREPARED FOR: ${itinerary.preparedFor}`,
      `RESERVATION CODE: ${flightTicket.pnr}`,
      `FLIGHT: ${itinerary.flightNumber} (${itinerary.originCode} ${itinerary.originCity} -> ${itinerary.destinationCode} ${itinerary.destinationCity})`,
      `DEPARTURE: ${itinerary.departureDateTime}`,
      `ARRIVAL: ${itinerary.arrivalDateTime}`,
      `DURATION: ${itinerary.duration} | CABIN: ${itinerary.cabin} | STATUS: ${itinerary.status} | STOPS: ${itinerary.stops}`,
      `PASSENGER: ${itinerary.preparedFor} | eTicket Receipt: ${flightTicket.bookingReference}`,
      `AGENCY: ${itinerary.agencyName} | ${itinerary.agencyEmail} | ${itinerary.agencyPhone}`,
    ].join("\n");

    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `flight_ticket_${flightTicket.pnr}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Flight Ticket PDF Viewer"
    >
      <div className="flex h-[84vh] w-full max-w-[660px] flex-col overflow-hidden rounded-lg border border-gray-300 bg-[#f3f4f6] shadow-2xl">
        {/* PDF Viewer Toolbar */}
        <div className="flex items-center justify-between border-b border-gray-300 bg-[#f9fafb] px-4 py-2 text-xs text-gray-700">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-gray-300 bg-white text-[10px]">
              📄
            </span>
            <span className="font-mono text-xs font-medium text-gray-700">
              1 / 1
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(70, z - 10))}
              className="rounded border border-gray-300 bg-white px-2 py-0.5 font-bold hover:bg-gray-100"
              aria-label="Zoom out"
            >
              −
            </button>
            <span className="w-11 text-center font-medium">{zoom}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(130, z + 10))}
              className="rounded border border-gray-300 bg-white px-2 py-0.5 font-bold hover:bg-gray-100"
              aria-label="Zoom in"
            >
              +
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleDownloadText}
              title="Download Ticket Summary"
              className="rounded border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-medium hover:bg-gray-100"
            >
              Download
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              title="Print Ticket"
              className="rounded border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-medium hover:bg-gray-100"
            >
              Print
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-gray-700 hover:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        <div className="flex-1 overflow-auto p-5">
          {loading ? (
            <div className="flex h-full min-h-[360px] items-center justify-center rounded bg-white shadow-sm">
              <div
                aria-label="Loading ticket"
                className="h-9 w-9 animate-spin rounded-full border-2 border-gray-300 border-t-[#3e5456]"
              />
            </div>
          ) : (
            <div
              className="mx-auto origin-top rounded bg-white p-8 text-[#1f2937] shadow-md transition-transform"
              style={{
                transform: `scale(${zoom / 100})`,
                width: "100%",
              }}
            >
              <p className="text-[13px] font-medium text-[#374151]">
                {itinerary.tripHeader}
              </p>

              <div className="mt-3 space-y-0.5 text-[11px]">
                <p className="font-semibold uppercase tracking-wide text-[#4b5563]">
                  PREPARED FOR{" "}
                  <span className="font-bold text-[#111827]">
                    {itinerary.preparedFor}
                  </span>
                </p>
                <p className="text-[#4b5563]">
                  RESERVATION CODE:{" "}
                  <span className="font-semibold text-[#111827]">
                    {flightTicket.pnr}
                  </span>
                </p>
              </div>

              {/* Departure Header */}
              <div className="mt-5 flex items-center gap-2.5 border-t border-gray-200 pt-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5 text-[#4b5563]"
                  aria-hidden="true"
                >
                  <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                </svg>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#111827]">
                    DEPARTURE
                  </p>
                  <p className="text-[10px] text-[#6b7280]">
                    {itinerary.departureDayLabel}{" "}
                    <span className="ml-2">
                      Please verify flight times prior to your departure
                    </span>
                  </p>
                </div>
              </div>

              {/* Trip Summary Bar */}
              <div className="mt-3 rounded-t border border-gray-200 bg-[#e5e7eb] px-3 py-1.5 text-[10px] text-[#374151]">
                <span className="font-bold text-[#111827]">
                  {itinerary.tripTag}
                </span>{" "}
                <span className="ml-2">
                  Duration: {itinerary.duration} Cabin: {itinerary.cabin} Status:{" "}
                  {itinerary.status} Stops: {itinerary.stops}
                </span>
              </div>

              {/* Flight Leg Details */}
              <div className="grid grid-cols-3 items-center rounded-b border border-t-0 border-gray-200 bg-[#fafafa] px-4 py-4 text-[11px]">
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 flex-col overflow-hidden rounded border border-gray-200"
                  >
                    <span className="h-1/3 w-full bg-[#16a34a]" />
                    <span className="h-1/3 w-full bg-[#facc15]" />
                    <span className="h-1/3 w-full bg-[#dc2626]" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#111827]">
                      {itinerary.originCode}
                    </p>
                    <p className="text-[10px] text-[#4b5563]">
                      {itinerary.originCity}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#4b5563]">
                      {itinerary.departureDateTime}
                    </p>
                    <p className="text-[10px] font-semibold text-[#111827]">
                      {itinerary.flightNumber}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center text-center">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#22c55e]/20 text-[#15803d]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </span>
                  <span className="mt-1 text-[10px] text-[#4b5563]">
                    {itinerary.duration}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-xs font-bold text-[#111827]">
                    {itinerary.destinationCode}
                  </p>
                  <p className="text-[10px] text-[#4b5563]">
                    {itinerary.destinationCity}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#4b5563]">
                    {itinerary.arrivalDateTime}
                  </p>
                </div>
              </div>

              {/* Passenger & eTicket Table */}
              <div className="mt-5 overflow-x-auto border-t border-b border-gray-200 py-2">
                <table className="w-full text-left text-[10px]">
                  <thead>
                    <tr className="text-[#4b5563]">
                      <th className="py-1 font-semibold">Passenger Name</th>
                      <th className="py-1 font-semibold">Seats</th>
                      <th className="py-1 font-semibold">Frequent Flyer #</th>
                      <th className="py-1 text-right font-semibold">
                        eTicket Receipt(s)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="text-[#111827]">
                      <td className="py-1.5 font-medium">
                        {itinerary.preparedFor}
                      </td>
                      <td className="py-1.5">—</td>
                      <td className="py-1.5">—</td>
                      <td className="py-1.5 text-right font-mono">
                        {flightTicket.bookingReference}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Agency Footer */}
              <div className="mt-4 space-y-0.5 text-[10px] text-[#374151]">
                <p>
                  <span className="font-semibold">Agency Name:</span>{" "}
                  {itinerary.agencyName}
                </p>
                <p>
                  <span className="font-semibold">Agent Name:</span>{" "}
                  {itinerary.agentName}
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  {itinerary.agencyEmail}
                </p>
                <p>
                  <span className="font-semibold">Phone:</span>{" "}
                  {itinerary.agencyPhone}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function QrPreviewModal({
  open,
  flightTicket,
  onClose,
}: {
  open: boolean;
  flightTicket: FlightTicketData;
  onClose: () => void;
}) {
  const matrix = useMemo(() => {
    const size = 21;
    const seedStr = `${flightTicket.pnr}|${flightTicket.bookingReference}|${flightTicket.laborId}`;
    let hash = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      hash ^= seedStr.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    const isFinder = (r: number, c: number) => {
      const inTopLeft = r < 7 && c < 7;
      const inTopRight = r < 7 && c >= size - 7;
      const inBottomLeft = r >= size - 7 && c < 7;
      if (!inTopLeft && !inTopRight && !inBottomLeft) return null;
      const lr = r >= size - 7 ? r - (size - 7) : r;
      const lc = c >= size - 7 ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };

    const grid: boolean[][] = [];
    for (let r = 0; r < size; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < size; c++) {
        const finder = isFinder(r, c);
        if (finder !== null) {
          row.push(finder);
        } else {
          hash ^= (r * 31 + c * 17) & 0xff;
          hash = Math.imul(hash, 16777619);
          row.push((hash & 1) === 1);
        }
      }
      grid.push(row);
    }
    return grid;
  }, [flightTicket.pnr, flightTicket.bookingReference, flightTicket.laborId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Flight Ticket QR Code"
    >
      <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 text-center shadow-xl">
        <h3 className="text-base font-bold text-[#1e293b]">
          Flight Ticket QR Code
        </h3>
        <p className="mt-1 text-xs text-[#6b7280]">
          PNR: <span className="font-mono font-semibold">{flightTicket.pnr}</span>{" "}
          • Ref:{" "}
          <span className="font-mono font-semibold">
            {flightTicket.bookingReference}
          </span>
        </p>

        <div className="mx-auto mt-4 inline-block rounded-lg border border-gray-200 bg-white p-3">
          <svg
            viewBox="0 0 21 21"
            className="h-44 w-44"
            shapeRendering="crispEdges"
            aria-label={`QR code for PNR ${flightTicket.pnr}`}
          >
            <rect width="21" height="21" fill="#ffffff" />
            {matrix.map((row, r) =>
              row.map((filled, c) =>
                filled ? (
                  <rect
                    key={`${r}-${c}`}
                    x={c}
                    y={r}
                    width="1"
                    height="1"
                    fill="#111827"
                  />
                ) : null
              )
            )}
          </svg>
        </div>

        <p className="mt-3 text-xs font-medium text-[#111827]">
          {flightTicket.fullName}
        </p>
        <p className="text-[11px] text-[#6b7280]">
          {flightTicket.destination} • {flightTicket.itinerary.flightNumber}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-md bg-[#3e5456] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2f4244]"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export function FlightTicketsPanel({ flightTicket }: FlightTicketsPanelProps) {
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  return (
    <div className="space-y-4">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[18px] font-bold text-[#1e293b]">
            Flight Tickets
          </h3>
          <p className="mt-0.5 text-[12px] text-[#6b7280]">
            Manage flight bookings for this contract
          </p>
        </div>

        <button
          type="button"
          disabled
          className="cursor-default rounded-md bg-[#7c9491] px-4 py-2 text-[12px] font-medium text-white"
        >
          {flightTicket.headerActionLabel}
        </button>
      </div>

      {/* Main Ticket Card */}
      <div className="rounded-lg border border-gray-200/90 bg-white p-5">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#4b5563]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </span>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[13.5px] font-semibold text-[#1e293b]">
                  Flight Ticket
                </span>
                <span className="rounded bg-[#2b4c47] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                  {flightTicket.activeBadge}
                </span>
              </div>
              <p className="mt-0.5 text-[11.5px] text-[#6b7280]">
                PNR: {flightTicket.pnr}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded bg-[#dbf4e4] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1f6f43]">
              {flightTicket.bookedBadge}
            </span>
            <span className="rounded bg-[#dbf4e4] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1f6f43]">
              {flightTicket.paidBadge}
            </span>
          </div>
        </div>

        {/* Passenger Information */}
        <div className="mt-4">
          <h4 className="text-[12.5px] font-semibold text-[#1e293b]">
            Passenger Information
          </h4>
          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] text-[#6b7280]">Full Name</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.fullName}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Labor ID</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.laborId}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Gender</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.gender}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Passport No.</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.passportNo}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Birth Date</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.birthDate}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Destination</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.destination}
              </dd>
            </div>
          </dl>
        </div>

        {/* Booking & Payment Details */}
        <div className="mt-5 border-t border-gray-100 pt-4">
          <h4 className="text-[12.5px] font-semibold text-[#1e293b]">
            Booking &amp; Payment Details
          </h4>
          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] text-[#6b7280]">Booking Reference</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.bookingReference}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Payment Reference</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.paymentReference}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Paid By</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.paidBy}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Created At</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium tabular-nums text-[#111827]">
                {flightTicket.createdAt}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Paid At</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium tabular-nums text-[#111827]">
                {flightTicket.paidAt}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Ticketed At</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium tabular-nums text-[#111827]">
                {flightTicket.ticketedAt}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Expires At</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium tabular-nums text-[#111827]">
                {flightTicket.expiresAt}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Last Updated</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium tabular-nums text-[#111827]">
                {flightTicket.lastUpdated}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6b7280]">Ticket Link</dt>
              <dd className="mt-0.5 text-[12.5px] font-medium text-[#111827]">
                {flightTicket.ticketLink}
              </dd>
            </div>
          </dl>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setTicketModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-md bg-[#3e5456] px-4 py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#314547]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V9z" />
              <path d="M13 7v10" strokeDasharray="2 2" />
            </svg>
            <span>Get Ticket</span>
          </button>

          <button
            type="button"
            onClick={() => setQrModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-md bg-[#3e5456] px-4 py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#314547]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 21h2M20 14v2" />
            </svg>
            <span>Get QR</span>
          </button>
        </div>
      </div>

      <TicketPreviewModal
        open={ticketModalOpen}
        flightTicket={flightTicket}
        onClose={() => setTicketModalOpen(false)}
      />

      <QrPreviewModal
        open={qrModalOpen}
        flightTicket={flightTicket}
        onClose={() => setQrModalOpen(false)}
      />
    </div>
  );
}
