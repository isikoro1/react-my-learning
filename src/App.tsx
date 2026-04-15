import { useDeferredValue, useEffect, useState } from "react";
import { DashboardHeader } from "./components/DashboardHeader";
import { TicketDetail } from "./components/TicketDetail";
import { TicketFilters } from "./components/TicketFilters";
import { TicketForm } from "./components/TicketForm";
import { TicketList } from "./components/TicketList";
import { TicketStats } from "./components/TicketStats";
import { mockTickets } from "./data/mockTickets";
import type { Ticket, TicketDraft, TicketPriority, TicketStatus } from "./types";

type StatusFilter = TicketStatus | "all";
type PriorityFilter = TicketPriority | "all";

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(
    mockTickets[0]?.id ?? null,
  );

  const deferredKeyword = useDeferredValue(keyword);

  const visibleTickets = tickets.filter((ticket) => {
    const matchesKeyword =
      ticket.title.toLowerCase().includes(deferredKeyword.toLowerCase()) ||
      ticket.description.toLowerCase().includes(deferredKeyword.toLowerCase()) ||
      ticket.owner.toLowerCase().includes(deferredKeyword.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || ticket.status === statusFilter;
    const matchesPriority =
      priorityFilter === "all" || ticket.priority === priorityFilter;

    return matchesKeyword && matchesStatus && matchesPriority;
  });

  const selectedTicket =
    tickets.find((ticket) => ticket.id === selectedTicketId) ?? null;

  useEffect(() => {
    if (visibleTickets.length === 0) {
      setSelectedTicketId(null);
      return;
    }

    const hasSelectedTicket = visibleTickets.some(
      (ticket) => ticket.id === selectedTicketId,
    );

    if (!hasSelectedTicket) {
      setSelectedTicketId(visibleTickets[0].id);
    }
  }, [selectedTicketId, visibleTickets]);

  function handleCreateTicket(draft: TicketDraft) {
    const nextTicket: Ticket = {
      ...draft,
      id: Date.now(),
    };

    setTickets((current) => [nextTicket, ...current]);
    setSelectedTicketId(nextTicket.id);
  }

  return (
    <main className="app-shell">
      <DashboardHeader
        totalCount={tickets.length}
        visibleCount={visibleTickets.length}
      />

      <TicketStats tickets={tickets} />

      <div className="content-grid">
        <div className="main-column">
          <TicketFilters
            keyword={keyword}
            status={statusFilter}
            priority={priorityFilter}
            onKeywordChange={setKeyword}
            onStatusChange={setStatusFilter}
            onPriorityChange={setPriorityFilter}
          />

          <TicketList
            tickets={visibleTickets}
            selectedTicketId={selectedTicketId}
            onSelect={setSelectedTicketId}
          />
        </div>

        <aside className="side-column">
          <TicketDetail ticket={selectedTicket} />
          <TicketForm onCreate={handleCreateTicket} />
        </aside>
      </div>
    </main>
  );
}
