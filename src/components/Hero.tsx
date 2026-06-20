// Hero.tsx

const Hero = () => {
  return (
    <section
  className="h-[620px] bg-cover bg-center relative"
  style={{
    backgroundImage: "url('/Hero.png')",
  }}
>
  <div className="absolute left-[81px] top-[256px]">

    <h1 className="font-orbitron text-[72px] font-semibold leading-[100%] tracking-[0.02em] text-white w-[781px]">
      INDIA'S ULTIMATE
      <br />
      ROBOTICS ARENA
    </h1>

    <p className="text-white text-[24px] mt-6 max-w-[550px]">
      Build.Compete.Rank.The National
      Ecosystem for Robotics Arena
    </p>

    <div className="flex gap-4 mt-8">
      <button className="bg-[#FF4A4A] px-8 py-4 rounded text-white font-semibold">
        CREATE ACCOUNT
      </button>

      <button className="border border-white px-8 py-4 rounded text-white font-semibold">
        EXPLORE EVENTS
      </button>
    </div>

  </div>
</section>
  );
};

export default Hero;