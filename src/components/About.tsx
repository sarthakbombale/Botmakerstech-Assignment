// About.tsx

const features = [
  {
    no: "1.",
    title: "STRUCTURED EVENTS",
    desc: `"From one-off events to a year-round competitive season."`,
  },

  {
    no: "2.",
    title: "DIGITAL IDENTITY",
    desc: `"Your professional robotics legacy, tracked and verified."`,
  },

  {
    no: "3.",
    title: "NATIONAL RANKING",
    desc: `"Benchmark your skills against the best engineers in India."`,
  },

  {
    no: "4.",
    title: "CAREER PATHWAY",
    desc: `"Turning arena victories into real-world industry opportunities."`,
  },
];

const About = () => {
  return (
    <section className="w-full max-w-[1440px] bg-[#161616] mx-auto px-6 md:px-[60px] py-20 text-white">
      {/* Heading */}

      <h2
        className="
        font-orbitron
        text-[50px]
        font-bold
        tracking-[0.02em]
        leading-[100%]
      "
      >
        WHAT IS BOTLEAGUE?
      </h2>

      {/* Features + Image */}

      <div className="flex flex-col gap-12 mt-20 lg:flex-row lg:items-center lg:justify-between">

        {/* Left Side */}

        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-2 lg:gap-x-32">

          {features.map((item) => (

            <div key={item.no} className="w-full max-w-[420px]">

              {/* Number */}

              <p
                className="
                text-[#FF4A4A]
                text-[40px]
                font-semibold
              "
              >
                {item.no}
              </p>

              {/* Title */}

              <h3
                className="
                text-white
                text-[40px]
                font-semibold
                tracking-[0.02em]
                leading-[100%]
                mt-2
              "
              >
                {item.title}
              </h3>

              {/* Description */}

              <p
                className="
                text-[#9D9D9D]
                text-[24px]
                font-medium
                mt-4
                leading-[130%]
              "
              >
                {item.desc}
              </p>

            </div>

          ))}

        </div>

        {/* Right Side Illustration */}

        <img
          src="/about-image.png"
          alt="Botleague Illustration"
          className="w-full max-w-[375px] h-auto object-contain mx-auto lg:mx-0"
        />

      </div>

    </section>
  );
};

export default About;