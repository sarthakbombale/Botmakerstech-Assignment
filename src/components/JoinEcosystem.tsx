const cards = [
  { title: "BECOME IN JUDGE" },
  { title: "VOLUNTEER" },
  { title: "COMMUNITY MEMBER" },
];

const JoinEcosystem = () => {
  return (
    <section className="w-full bg-[#090909] text-white">
      <div className="max-w-[1440px] mx-auto px-[54px] py-20">
        <h2 className="font-orbitron text-[50px] font-bold tracking-[0.04em] leading-[100%] mb-12">
          JOIN THE ECOSYSTEM
        </h2>

        <div className="grid gap-8 lg:grid-cols-3">
          {cards.map((card) => (
            <div key={card.title} className="rounded-[20px] border border-white/10 bg-[#111111] p-8">
              <h3 className="text-[26px] font-semibold tracking-[0.02em] mb-8">
                {card.title}
              </h3>
              <div className="space-y-4">
                <input
                  className="w-full rounded-[12px] border border-white/10 bg-[#0F0F0F] px-4 py-4 text-white outline-none placeholder:text-[#777]"
                  placeholder="Name"
                />
                <input
                  className="w-full rounded-[12px] border border-white/10 bg-[#0F0F0F] px-4 py-4 text-white outline-none placeholder:text-[#777]"
                  placeholder="Location"
                />
                <input
                  className="w-full rounded-[12px] border border-white/10 bg-[#0F0F0F] px-4 py-4 text-white outline-none placeholder:text-[#777]"
                  placeholder="Enroll"
                />
              </div>
              <button className="mt-10 w-full rounded-[12px] bg-[#FF4A4A] px-6 py-4 text-[20px] font-semibold text-white hover:bg-[#ff5c5c] transition">
                SIGN UP
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JoinEcosystem;
