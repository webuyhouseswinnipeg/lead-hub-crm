import { getActivitiesByLeadId } from "@/lib/activity-service";

const typeIcons: Record<string, string> = {
  call: "phone",
  text: "sms",
  email: "mail",
  meeting: "group",
  note: "note",
};

const typeColors: Record<string, string> = {
  call: "bg-green-100 text-green-700",
  text: "bg-blue-100 text-blue-700",
  email: "bg-purple-100 text-purple-700",
  meeting: "bg-amber-100 text-amber-700",
  note: "bg-zinc-100 text-zinc-700",
};

export default async function ActivityTimeline({
  leadId,
}: {
  leadId: string;
}) {
  const activities = await getActivitiesByLeadId(leadId);

  if (activities.length === 0) {
    return (
      <p className="text-sm text-zinc-400">No activity logged yet.</p>
    );
  }

  return (
    <div className="space-y-3">
      {activities.map((a) => (
        <div key={a.id} className="flex items-start gap-3">
          <span
            className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${typeColors[a.type] ?? typeColors.note}`}
          >
            {a.type}
          </span>
          <div className="flex-1">
            <p className="text-sm text-zinc-800">{a.summary}</p>
            <p className="text-xs text-zinc-400">
              {new Date(a.happened_at).toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
