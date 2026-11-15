
import { useState, useEffect } from "react";
import seedOpportunities from "./data/seedOpportunities";
import OpportunityList from "./components/OpportunityList";
import OpportunityForm from "./components/OpportunityForm";
import Button from "./components/Button";

function App() {
  const [activePage, setActivePage] = useState("home");

  // Load opportunities from localStorage
  const [opportunities, setOpportunities] = useState(() => {
    try {
      const stored = localStorage.getItem("opportunities");
      return stored ? JSON.parse(stored) : seedOpportunities;
    } catch {
      return seedOpportunities;
    }
  });

  // Load saved opportunities from localStorage
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const stored = localStorage.getItem("savedIds");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [sortBy, setSortBy] = useState("date");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [demoStatus, setDemoStatus] = useState("ready");

  // Automatically save opportunities
  useEffect(() => {
    localStorage.setItem(
      "opportunities",
      JSON.stringify(opportunities)
    );
  }, [opportunities]);

  // Automatically save saved opportunities
  useEffect(() => {
    localStorage.setItem(
      "savedIds",
      JSON.stringify(savedIds)
    );
  }, [savedIds]);

  // Save and unsave opportunities
  function handleToggleSave(id) {
    setSavedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  // Reset all filters
  function handleResetFilters() {
    setSearch("");
    setCategory("All categories");
    setSortBy("date");
    setAvailableOnly(false);
    setSavedOnly(false);
  }

  // Add a new opportunity
  function handleAddOpportunity(newOpportunity) {
    setOpportunities((previous) => [
      newOpportunity,
      ...previous,
    ]);

    handleResetFilters();
    setDemoStatus("ready");
    setActivePage("explore");
  }

  // Search, filter and sort opportunities
  const filteredOpportunities = opportunities
    .filter((item) => {
      const term = search.trim().toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(term) ||
        item.city.toLowerCase().includes(term);

      const matchesCategory =
        category === "All categories" ||
        item.category === category;

      const matchesAvailability =
        !availableOnly || item.availableSeats > 0;

      const matchesSaved =
        !savedOnly || savedIds.includes(item.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesAvailability &&
        matchesSaved
      );
    })
    .sort((a, b) => {
      if (sortBy === "date") {
        return a.date.localeCompare(b.date);
      }

      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }

      if (sortBy === "seats") {
        return b.availableSeats - a.availableSeats;
      }

      return 0;
    });

  // Dashboard statistics
  const totalCount = opportunities.length;

  const availableCount = opportunities.filter(
    (item) => item.availableSeats > 0
  ).length;

  const featuredCount = opportunities.filter(
    (item) => item.featured
  ).length;

  const savedCount = savedIds.length;

  const statistics = [
    {
      title: "Total Opportunities",
      value: totalCount,
      icon: "🌍",
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Available",
      value: availableCount,
      icon: "✓",
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Featured",
      value: featuredCount,
      icon: "★",
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Saved",
      value: savedCount,
      icon: "♥",
      color: "bg-purple-50 text-purple-700",
    },
  ];

  // Latest opportunities
  const latestOpportunities = [...opportunities]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  // Featured opportunities
  const featuredOpportunities = opportunities
    .filter((item) => item.featured)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <button
            onClick={() => setActivePage("home")}
            className="flex items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-2xl">
              🇷🇼
            </span>

            <span className="text-left">
              <span className="block text-lg font-extrabold text-slate-900">
                Rwanda<span className="text-indigo-600">Connect</span>
              </span>

              <span className="block text-xs text-slate-500">
                Opportunities Explorer
              </span>
            </span>
          </button>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-7 md:flex">
            {[
              { id: "home", label: "Home" },
              { id: "explore", label: "Explore Opportunities" },
              { id: "create", label: "Create Opportunity" },
            ].map((menu) => (
              <button
                key={menu.id}
                onClick={() => setActivePage(menu.id)}
                className={`border-b-2 py-2 text-sm font-semibold transition ${
                  activePage === menu.id
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-600 hover:text-indigo-600"
                }`}
              >
                {menu.label}
              </button>
            ))}
          </div>

          {/* SAVED COUNT */}
          <button
            onClick={() => {
              setSavedOnly(true);
              setActivePage("explore");
            }}
            className="rounded-full bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-700"
          >
            ♥ {savedCount} Saved
          </button>
        </div>

        {/* MOBILE MENU */}
        <div className="flex gap-2 overflow-x-auto border-t border-slate-100 px-4 py-3 md:hidden">
          {[
            { id: "home", label: "Home" },
            { id: "explore", label: "Explore" },
            { id: "create", label: "+ Create" },
          ].map((menu) => (
            <button
              key={menu.id}
              onClick={() => setActivePage(menu.id)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold ${
                activePage === menu.id
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {menu.label}
            </button>
          ))}
        </div>
      </nav>

      {/* HOME PAGE */}
      {activePage === "home" && (
        <main>

          {/* HERO */}
          <section className="bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700">
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">

              <div className="max-w-3xl">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-indigo-100">
                  ✨ Discover. Learn. Grow.
                </span>

                <h1 className="mt-8 text-4xl font-extrabold leading-tight text-white sm:text-6xl">
                  Discover Opportunities
                  <span className="block text-indigo-300">
                    Across Rwanda
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-indigo-100 sm:text-lg">
                  Find workshops, career events, community activities
                  and short courses. Connect with opportunities that
                  help you develop your skills and build your future.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Button
                    onClick={() => setActivePage("explore")}
                    className="bg-white !text-indigo-700 hover:!bg-indigo-50"
                  >
                    Explore Opportunities →
                  </Button>

                  <Button
                    onClick={() => setActivePage("create")}
                    variant="secondary"
                  >
                    + Create Opportunity
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

            <div className="mb-7">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Dashboard Overview
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Overview of opportunities in our community.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {statistics.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-slate-500">
                      {stat.title}
                    </p>

                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                      {stat.icon}
                    </span>
                  </div>

                  <h3 className="mt-4 text-3xl font-extrabold text-slate-900">
                    {stat.value}
                  </h3>
                </div>
              ))}
            </div>
          </section>

          {/* FEATURED OPPORTUNITIES */}
          <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-indigo-600">
                  Handpicked for you
                </p>

                <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                  Featured Opportunities
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Explore our highlighted opportunities.
                </p>
              </div>

              <Button
                variant="secondary"
                onClick={() => setActivePage("explore")}
              >
                View all →
              </Button>
            </div>

            <OpportunityList
              opportunities={featuredOpportunities}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
            />
          </section>

          {/* LATEST OPPORTUNITIES */}
          <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Latest Opportunities
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Discover upcoming activities around Rwanda.
                </p>
              </div>

              <Button
                variant="secondary"
                onClick={() => setActivePage("explore")}
              >
                Explore all →
              </Button>
            </div>

            <OpportunityList
              opportunities={latestOpportunities}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
            />
          </section>

          {/* CREATE OPPORTUNITY BANNER */}
          <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-5 rounded-2xl bg-indigo-50 p-7 sm:flex-row sm:items-center">

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Have an opportunity to share?
                </h2>

                <p className="mt-2 text-sm text-slate-600">
                  Help others discover workshops, events and learning activities.
                </p>
              </div>

              <Button onClick={() => setActivePage("create")}>
                + Create Opportunity
              </Button>
            </div>
          </section>
        </main>
      )}

      {/* EXPLORE PAGE */}
      {activePage === "explore" && (
        <main className="mx-auto min-h-screen max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                Discover opportunities
              </p>

              <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
                Explore Opportunities
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Find opportunities that match your interests.
              </p>
            </div>

            <Button onClick={() => setActivePage("create")}>
              + Create Opportunity
            </Button>
          </div>

          {/* DEMO STATES */}
          <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <span className="text-sm font-semibold text-slate-700">
              Demo states:
            </span>

            <Button
              variant="secondary"
              onClick={() => setDemoStatus("ready")}
            >
              Ready
            </Button>

            <Button
              variant="secondary"
              onClick={() => setDemoStatus("loading")}
            >
              Loading
            </Button>

            <Button
              variant="secondary"
              onClick={() => setDemoStatus("error")}
            >
              Error
            </Button>
          </div>

          {/* LOADING AND ERROR */}
          {demoStatus === "loading" ? (
            <div className="rounded-xl bg-blue-50 p-10 text-center text-blue-800">
              <p className="font-bold">Loading opportunities...</p>
            </div>
          ) : demoStatus === "error" ? (
            <div className="rounded-xl bg-red-50 p-10 text-center text-red-800">
              <p className="font-bold">Something went wrong!</p>

              <p className="mt-2 text-sm">
                This is a demonstration error.
              </p>

              <button
                onClick={() => setDemoStatus("ready")}
                className="mt-3 underline"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              {/* SEARCH AND FILTERS */}
              <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="grid gap-5 md:grid-cols-3">

                  <div>
                    <label htmlFor="search" className="mb-2 block text-sm font-semibold text-slate-700">
                      Search
                    </label>

                    <input
                      id="search"
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search title or city..."
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>

                  <div>
                    <label htmlFor="category" className="mb-2 block text-sm font-semibold text-slate-700">
                      Category
                    </label>

                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
                    >
                      <option>All categories</option>
                      <option>Workshop</option>
                      <option>Career Event</option>
                      <option>Community Activity</option>
                      <option>Short Course</option>
                      <option>Training</option>
                      <option>Conference</option>
                      <option>Hackathon</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sortBy" className="mb-2 block text-sm font-semibold text-slate-700">
                      Sort by
                    </label>

                    <select
                      id="sortBy"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
                    >
                      <option value="date">Earliest date</option>
                      <option value="title">Title A to Z</option>
                      <option value="seats">Most available places</option>
                    </select>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">

                  <div className="flex flex-wrap gap-6">

                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        checked={availableOnly}
                        onChange={(e) => setAvailableOnly(e.target.checked)}
                        className="accent-indigo-600"
                      />
                      Available only
                    </label>

                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        checked={savedOnly}
                        onChange={(e) => setSavedOnly(e.target.checked)}
                        className="accent-indigo-600"
                      />
                      Saved only
                    </label>
                  </div>

                  <Button
                    variant="secondary"
                    onClick={handleResetFilters}
                  >
                    Reset filters
                  </Button>
                </div>
              </section>

              {/* RESULT COUNT */}
              <div className="mb-5">
                <p className="text-sm font-medium text-slate-500">
                  Showing {filteredOpportunities.length} of {totalCount} opportunities
                </p>
              </div>

              {/* OPPORTUNITY LIST */}
              <OpportunityList
                opportunities={filteredOpportunities}
                savedIds={savedIds}
                onToggleSave={handleToggleSave}
              />
            </>
          )}
        </main>
      )}

      {/* CREATE PAGE */}
      {activePage === "create" && (
        <main className="min-h-screen bg-slate-50 px-4 py-10">

          <div className="mx-auto max-w-2xl">

            <button
              onClick={() => setActivePage("explore")}
              className="mb-5 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              ← Back to opportunities
            </button>

            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Share with the community
              </p>

              <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
                Create Opportunity
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Add a new opportunity for people across Rwanda.
              </p>
            </div>

            <OpportunityForm
              onAddOpportunity={handleAddOpportunity}
              onClose={() => setActivePage("explore")}
            />
          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950 px-4 py-8 text-center text-white">
        <h2 className="text-lg font-extrabold">
          Rwanda<span className="text-indigo-400">Connect</span>
        </h2>

        <p className="mt-2 text-xs text-slate-400">
          Connecting people with opportunities across Rwanda.
        </p>

        <p className="mt-4 text-xs text-slate-500">
          © 2026 RwandaConnect. Educational sample project.
        </p>
      </footer>

    </div>
  );
}

export default App;
