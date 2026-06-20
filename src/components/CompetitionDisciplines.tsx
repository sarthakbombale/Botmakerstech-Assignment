const disciplines = [
  {
    title: "Robo Race",
    subtitle: "High-speed autonomous racing.",
    from: "#1B1B1B",
    to: "#3D1F1F",
  },
  {
    title: "Line Follower",
    subtitle: "Precision navigation challenges.",
    from: "#111318",
    to: "#242C42",
  },
  {
    title: "RC Racing",
    subtitle: "Remote-control endurance battles.",
    from: "#131A1F",
    to: "#2D2A3E",
  },
  {
    title: "FPV Drone Racing & Aeromodelling",
    subtitle: "Aerial agility & speed.",
    from: "#151312",
    to: "#2F2436",
  },
  {
    title: "Robo Hockey",
    subtitle: "Robots, strategy, and team play.",
    from: "#151715",
    to: "#23342C",
  },
  {
    title: "Robo War",
    subtitle: "Competitive robotics combat.",
    from: "#161519",
    to: "#3A2331",
  },
];

const CompetitionDisciplines = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-[54px] py-16 text-white">
      <div className="mb-12">
        <p className="text-[#FF4A4A] text-[18px] font-semibold uppercase tracking-[0.3em] mb-4">
          SPORTS
        </p>
        <h2 className="font-orbitron text-[50px] font-bold tracking-[0.04em] leading-[100%] max-w-[900px]">
          COMPETITION DISCIPLINES
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {disciplines.map((discipline) => (
          <div
            key={discipline.title}
            className="rounded-[20px] overflow-hidden border border-white/10 bg-[#121212] shadow-[0_24px_90px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1"
          >
            <div
              className="h-[220px] bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(180deg, ${discipline.from}, ${discipline.to})`,
              }}
            />
            <div className="p-6">
              <h3 className="text-[26px] font-semibold tracking-[0.02em] text-white">
                {discipline.title}
              </h3>
              <p className="text-[#B0B0B0] text-[16px] mt-4 leading-[1.6]">
                {discipline.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompetitionDisciplines;
