import CategoryCard from "./CategoryCard";

import {
  CircleDashed,
  Lightbulb,
  UserCog,
  Brain,
} from "lucide-react";

const Categories = () => {
  const cards = [
    {
      icon: <CircleDashed size={48} strokeWidth={2} />,
      title: "MINI\nMAKERS",
      description: "Where Creativity Meets Logic.",
      highlighted: true,
    },
    {
      icon: <Lightbulb size={48} strokeWidth={2} />,
      title: "JUNIOR\nINNOVATORS",
      description: "Engineering & Strategy Fundamentals.",
    },
    {
      icon: <UserCog size={48} strokeWidth={2} />,
      title: "YOUNG\nENGINEERS",
      description: "Advanced Wireless & Autonomous Control.",
    },
    {
      icon: <Brain size={48} strokeWidth={2} />,
      title: "ROBO\nMINDS",
      description: "Elite Professional Sports & Robotics.",
    },
  ];

  return (
    <section className="w-full bg-[#121212] text-white">
      <div className="max-w-[1440px] mx-auto px-[54px] py-16">
      {/* Heading */}

      <h2
        className="
          font-orbitron
          text-[50px]
          font-bold
          tracking-[0.04em]
          leading-[100%]
          text-white
          mb-12
        "
      >
        CATEGORIES
      </h2>

        <div className="grid gap-6 xl:grid-cols-4 lg:grid-cols-2">
          {cards.map((card, index) => (
            <CategoryCard
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              highlighted={card.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;