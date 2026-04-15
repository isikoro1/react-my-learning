export type TicketStatus = "todo" | "in_progress" | "done";
export type TicketPriority = "low" | "medium" | "high";

export type Ticket = {
  id: number;
  title: string;
  description: string;
  team: string;
  owner: string;
  status: TicketStatus;
  priority: TicketPriority;
  dueDate: string;
};

export type TicketDraft = Omit<Ticket, "id">;
