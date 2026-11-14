
import Button from "./Button";
import Badge from "./Badge";

function OpportunityCard({ opportunity, isSaved, onToggleSave }) {
  const {
    title,
    category,
    city,
    date,
    description,
    capacity,
    availableSeats,
    price,
    featured,
  } = opportunity;

  const formattedDate = new Date(
    `${date}T00:00:00`
  ).toLocaleDateString("en-RW", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Card header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Badge>{category}</Badge>

        {featured && (
          <Badge variant="featured">
            ★ Featured
          </Badge>
        )}
      </div>

      {/* Opportunity information */}
      <h3 className="mb-2 text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="mb-4 text-sm leading-6 text-slate-600">
        {description}
      </p>

      {/* Location and date */}
      <div className="mb-4 space-y-2 text-sm text-slate-500">
        <p className="flex items-center gap-2">
          <span>📍</span>
          {city}, Rwanda
        </p>

        <p className="flex items-center gap-2">
          <span>📅</span>
          {formattedDate}
        </p>
      </div>

      {/* Availability */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {availableSeats === 0 ? (
          <Badge variant="full">
            Fully booked
          </Badge>
        ) : (
          <Badge variant="available">
            {availableSeats} places available
          </Badge>
        )}

        {price === 0 ? (
          <Badge variant="free">Free</Badge>
        ) : (
          <Badge variant="paid">
            {price.toLocaleString("en-RW")} RWF
          </Badge>
        )}
      </div>

      <p className="mb-5 text-xs text-slate-500">
        Total capacity: {capacity} participants
      </p>

      {/* Save button */}
      <div className="mt-auto border-t border-slate-100 pt-4">
        <Button
          variant={isSaved ? "secondary" : "primary"}
          onClick={() => onToggleSave(opportunity.id)}
        >
          {isSaved ? "♥ Saved" : "♡ Save opportunity"}
        </Button>
      </div>
    </article>
  );
}

export default OpportunityCard;
