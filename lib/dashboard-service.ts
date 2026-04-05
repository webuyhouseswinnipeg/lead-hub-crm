import { getLeads } from "./lead-service";
import {
  DashboardMetrics,
  LeadStage,
  LeadTemperature,
} from "./types";

const ALL_STAGES: LeadStage[] = [
  "new", "contacted", "offer_sent", "follow_up", "under_contract", "closed", "dead",
];
const ALL_TEMPS: LeadTemperature[] = ["hot", "warm", "cold"];

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const leads = await getLeads();
  const now = new Date();

  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const byStage = Object.fromEntries(
    ALL_STAGES.map((s) => [s, 0])
  ) as Record<LeadStage, number>;

  const byTemperature = Object.fromEntries(
    ALL_TEMPS.map((t) => [t, 0])
  ) as Record<LeadTemperature, number>;

  let overdueFollowUps = 0;
  let newLeadsThisWeek = 0;
  let newLeadsThisMonth = 0;

  for (const lead of leads) {
    byStage[lead.stage]++;
    byTemperature[lead.temperature]++;

    if (
      lead.next_follow_up_at &&
      new Date(lead.next_follow_up_at) < now &&
      lead.stage !== "closed" &&
      lead.stage !== "dead"
    ) {
      overdueFollowUps++;
    }

    const created = new Date(lead.created_at);
    if (created >= startOfWeek) newLeadsThisWeek++;
    if (created >= startOfMonth) newLeadsThisMonth++;
  }

  return {
    totalLeads: leads.length,
    byStage,
    byTemperature,
    overdueFollowUps,
    newLeadsThisWeek,
    newLeadsThisMonth,
  };
}
