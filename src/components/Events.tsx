import LiveNowCard from "./LiveNowCard";
import PastResults from "./PastResults";
import UpcomingCard from "./upcomingCard";

const Events = () => {
  return (
    <section className="bg-[#1A1919] px-6 md:px-[50px] py-20 text-white">

      {/* Heading */}
      <h2 className="font-orbitron text-[42px] md:text-[50px] font-bold tracking-[0.02em]">
        COMPETITIONS & EVENTS
      </h2>

      {/* Titles */}
      <div className="flex flex-col gap-6 mt-10 md:flex-row md:items-end md:gap-8">
        <h3 className="text-[#FF4A4A] text-[26px] md:text-[30px]">
          LIVE NOW
        </h3>

        <h3 className="text-[26px] md:text-[30px]">
          UPCOMING
        </h3>

        <h3 className="text-[26px] md:text-[30px]">
          PAST RESULTS
        </h3>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-8 mt-5 xl:flex-row xl:items-start">

        {/* LIVE NOW */}
        <div className="w-full xl:w-[480px]">
          <LiveNowCard />
        </div>

        {/* UPCOMING */}
        <div className="w-full xl:w-[412px] flex flex-col gap-8">
          <UpcomingCard title="Event in Mumbai" />
          <UpcomingCard title="Event in Delhi" />
        </div>

        {/* PAST RESULTS */}
        <div className="w-full xl:w-[409px]">
          <PastResults />
        </div>

      </div>

    </section>
  );
};

export default Events;