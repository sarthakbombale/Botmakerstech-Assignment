import LiveNowCard from "./LiveNowCard";
import PastResults from "./PastResults";
import UpcomingCard from "./upcomingCard";

const Events = () => {
  return (
    <section className="bg-[#1A1919] px-[50px] py-20 text-white">

      {/* Heading */}
      <h2 className="font-orbitron text-[50px] font-bold tracking-[0.02em]">
        COMPETITIONS & EVENTS
      </h2>

      {/* Titles */}
      <div className="flex gap-8 mt-10">
        <h3 className="w-[480px] text-[#FF4A4A] text-[30px]">
          LIVE NOW
        </h3>

        <h3 className="w-[480px] text-[30px]">
          UPCOMING
        </h3>

        <h3 className="w-[409px] text-[30px]">
          PAST RESULTS
        </h3>
      </div>

      {/* Cards */}
      <div className="flex gap-8 mt-5 items-start">

        {/* LIVE NOW */}
        <div className="w-[480px]">
          <LiveNowCard />
        </div>

        {/* UPCOMING */}
        <div className="w-[412px] flex flex-col gap-8">
          <UpcomingCard
            title="Event in Mumbai"
          />

          <UpcomingCard
            title="Event in Delhi"
          />
        </div>

        {/* PAST RESULTS */}
        <div className="w-[409px]">
          <PastResults />
        </div>

      </div>

    </section>
  );
};

export default Events;