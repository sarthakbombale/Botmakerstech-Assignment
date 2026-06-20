import {
  Medal,
  Gavel,
  Briefcase,
  Zap,
} from "lucide-react";

const items = [
  {
    icon: <Medal size={28} />,
    title: "NATIONAL RECOGNITION",
    description: "Benchmark your skills on India’s official robotics leaderboard.",
  },
  {
    icon: <Gavel size={28} />,
    title: "FAIR JUDGING",
    description: "Compete with confidence under standardized, expert-led evaluation.",
  },
  {
    icon: <Briefcase size={28} />,
    title: "CAREER OPS",
    description: "Bridge the gap between arena victories and top-tier tech placements.",
  },
  {
    icon: <Zap size={28} />,
    title: "HIGH-ENERGY ECO",
    description: "Join a nationwide community of elite innovators and robotics athletes.",
  },
];

const leaderboard = [
  { rank: 1, name: "Player Name", score: "508754", color: "bg-[#F7C948]" },
  { rank: 2, name: "Player Name", score: "22000", color: "bg-[#3B82F6]" },
  { rank: 3, name: "Player Name", score: "20030", color: "bg-[#6D28D9]" },
  { rank: 4, name: "Player Name", score: "19500", color: "bg-[#EC4899]" },
  { rank: 5, name: "Player Name", score: "15060", color: "bg-[#EC4899]" },
  { rank: 6, name: "Player Name", score: "13865", color: "bg-[#EC4899]" },
  { rank: 7, name: "Player Name", score: "10954", color: "bg-[#EC4899]" },
  { rank: 8, name: "Player Name", score: "9057", color: "bg-[#EC4899]" },
];

const WhyRegister = () => {
  return (
    <section className="w-full bg-[#090909] text-white">
      <div className="max-w-[1440px] mx-auto px-[54px] py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <div>
            <p className="text-[#FF4A4A] text-[20px] uppercase tracking-[0.35em] font-semibold mb-4">
              WHY REGISTER?
            </p>
            <h2 className="font-orbitron text-[52px] font-bold tracking-[0.04em] leading-[1.02]">
              THE LEAGUE ADVANTAGE
            </h2>

            <div className="grid gap-6 mt-12">
              {items.map((item) => (
                <div key={item.title} className="flex gap-5 items-start">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF4A4A]/15 text-[#FF4A4A]">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-[26px] font-semibold tracking-[0.02em]">
                      {item.title}
                    </h3>
                    <p className="text-[#B0B0B0] text-[18px] mt-2 max-w-[520px] leading-[1.7]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-[#121212] p-8 shadow-[0_0_60px_rgba(255,255,255,0.04)]">
            <div className="mb-8">
              <p className="text-[#B0B0B0] uppercase tracking-[0.35em] text-sm mb-4">
                LEADERBOARD
              </p>
              <div className="rounded-[24px] bg-[#1F1F1F] p-6">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-[#9D9D9D] text-sm uppercase tracking-[0.35em]">
                      #01
                    </p>
                    <p className="text-[26px] font-semibold text-white mt-2">
                      Player Name
                    </p>
                  </div>
                  <div className="rounded-[16px] bg-[#FFC702] px-4 py-3 text-black font-semibold">
                    508754
                  </div>
                </div>
                <div className="space-y-3">
                  {leaderboard.slice(1).map((entry) => (
                    <div key={entry.rank} className="flex items-center justify-between rounded-[14px] border border-white/10 bg-[#131313] px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`${entry.color} h-9 w-9 rounded-full`} />
                        <div>
                          <p className="text-white font-medium">{entry.name}</p>
                          <p className="text-[#7F7F7F] text-sm">#{entry.rank}</p>
                        </div>
                      </div>
                      <p className="text-[#DADADA] font-semibold">{entry.score}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyRegister;
