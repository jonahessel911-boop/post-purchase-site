const logos = [
  "Vattenfall",
  "Ziggo",
  "Allianz",
  "ING",
  "Eneco",
  "Centraal Beheer",
  "Budget Energie",
  "ANWB",
  "Bol.com",
  "Coolblue",
  "KPN",
  "ASR",
];

export function LogoWall() {
  return (
    <section className="border-y border-border bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-12 text-center text-[13px] font-medium uppercase tracking-[0.2em] text-muted">
          Powering monetization for industry leaders
        </p>
        <div className="grid grid-cols-3 gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-6">
          {logos.map((name) => (
            <div
              key={name}
              className="flex items-center justify-center opacity-40 grayscale transition-all duration-300 hover:opacity-70"
            >
              <span className="text-center text-sm font-bold tracking-tight text-foreground sm:text-base">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatsBar() {
  const stats = [
    { value: "$48M+", label: "Revenue generated" },
    { value: "15M+", label: "Transactions processed" },
    { value: "3ms", label: "Average match time" },
    { value: "2,100+", label: "Active campaigns" },
  ];

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
