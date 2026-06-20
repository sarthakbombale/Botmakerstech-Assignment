const sponsors = [
  "NIT DELHI",
  "INDIAN BIT",
  "NIT SILCHAR",
  "DELHIVERY ROBOTICS",
  "ROBO COMPANY",
  "IIT BOMBAY",
  "GENERAL ROBOTICS",
  "ROBO COMPANY",
];

const SponsorsFooter = () => {
  return (
    <section className="w-full bg-[#090909] text-white">
      <div className="max-w-[1440px] mx-auto px-[54px] py-20">
        <h2 className="font-orbitron text-[50px] font-bold tracking-[0.04em] leading-[100%] mb-10">
          SPONSORS
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-center text-center text-[#B3B3B3]">
          {sponsors.map((name) => (
            <div key={name} className="rounded-[20px] border border-white/5 bg-[#111111] p-6">
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-white/5" />
              <p className="text-sm uppercase tracking-[0.2em]">{name}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/10 pt-10 flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <p className="text-[22px] font-semibold mb-6">QUICK LINKS</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <p>The Arena</p>
              <p>Join the Team</p>
              <p>Episodes</p>
              <p>Sponsorships</p>
              <p>National Rankings</p>
              <p>Help Center</p>
              <p>Programs</p>
              <p>Contact Us</p>
              <p>Rulebooks</p>
              <p>Legal</p>
            </div>
          </div>

          <div>
            <p className="text-[22px] font-semibold mb-6">SOCIAL MEDIA</p>
            <div className="flex gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">YT</div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">IG</div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">FB</div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">TW</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsFooter;
