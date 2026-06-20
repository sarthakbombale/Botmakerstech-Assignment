// Journey.tsx

import {
  WrenchOff,
  Church,
  Podium,
  Users,
} from "lucide-react";

const Journey = () => {
  const steps = [
    {
      icon: <WrenchOff size={55} strokeWidth={1.8} />,
      step: "STEP 1",
      title: "BUILD YOUR TEAM",
    },

    {
      icon: <Church size={58} strokeWidth={1.8} />,
      step: "STEP 2",
      title: "COMPETE ACROSS INDIA",
    },

    {
      icon: <Podium size={60} strokeWidth={1.8} />,
      step: "STEP 3",
      title: "EARN NATIONAL RANKING & VALUE",
    },

    {
      icon: <Users size={65} strokeWidth={1.8} />,
      step: "STEP 4",
      title: "JOIN THE LEAGUE",
    },
  ];

  return (
    <section className="w-full max-w-[1200px] mx-auto rounded-[10px] bg-black pt-[60px] text-white px-6 md:px-0">

      {/* USER JOURNEY */}

      <p className="
    text-[#FF4A4A]
    text-center
    text-[35px]
    font-medium
  ">
    USER JOURNEY
  </p>

      {/* Heading */}

      <h2 className="
    font-orbitron
    text-center
    text-[45px]
    font-bold
    tracking-[0.02em]
    mt-3
  ">
    YOUR PATH TO THE LEAGUE
  </h2>

      {/* Subtitle */}

      <p className="
    text-center
    text-[#5E5E5E]
    text-[25px]
    font-medium
    mt-4
  ">
    Lorem Ipsum Lorem Ipsum Lorem Ipsum
  </p>

      {/* Steps */}

      <div className="relative flex flex-col items-center gap-16 mt-20 lg:flex-row lg:justify-center">

        {/* Horizontal Blue Line */}

        <div className="hidden lg:block absolute top-[70px] left-[14%] w-[72%] h-[4px] bg-[#1F1FFF] z-0" />

        {steps.map((item, index) => (
          <div key={index} className="flex flex-col items-center relative z-10">

            {/* Outer Circle */}

            <div
              className="
              w-[140px]
              h-[140px]
              rounded-full
              bg-[#1E1E1E]
              flex
              items-center
              justify-center
            "
            >

              {/* Inner Circle */}

              <div
                className="
                w-[110px]
                h-[110px]
                rounded-full
                border-[4px]
                border-[#1F1FFF]
                bg-black
                flex
                items-center
                justify-center
                text-white
              "
              >
                {item.icon}
              </div>

            </div>

            {/* Vertical Line */}

            <div className="w-[2px] h-[30px] bg-[#8F8F8F] mt-1"></div>

            {/* STEP */}

            <p
              className="
              text-[#FF4A4A]
              text-[25px]
              font-medium
              tracking-[0.02em]
              mt-4
            "
            >
              {item.step}
            </p>

            {/* Title */}

            <p className="text-center text-[24px] md:text-[26px] font-medium leading-[110%] tracking-[0.02em] max-w-[220px] mt-4">
              {item.title}
            </p>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Journey;