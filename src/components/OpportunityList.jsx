
import OpportunityCard from "./OpportunityCard";

function OpportunityList({
  opportunities,
  savedIds,
  onToggleSave,
}) {
  if (opportunities.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <div className="mb-3 text-4xl">🔍</div>

        <h3 className="text-lg font-bold text-slate-800">
          No opportunities found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {opportunities.map((item) => (
        <OpportunityCard
          key={item.id}
          opportunity={item}
          isSaved={savedIds.includes(item.id)}
          onToggleSave={onToggleSave}
        />
      ))}
    </div>
  );
}

export default OpportunityList;
