interface Props {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlighted?: boolean;
}

const CategoryCard = ({
  icon,
  title,
  description,
  highlighted = false,
}: Props) => {
  return (
    <div
      className={`
        min-h-[391px]
        rounded-[20px]
        border
        p-8
        flex
        flex-col
        justify-between
        ${
          highlighted
            ? "border-[#FFC702] bg-[#1F1A10] shadow-[0_0_0_2px_rgba(255,199,2,0.35)] ring-2 ring-[#8A3CFF]/25"
            : "border-white/10 bg-[#1D1D1D]"
        }
      `}
    >
      <div>
        <div className="inline-flex items-center justify-center w-[96px] h-[96px] rounded-[24px] border border-[#FFC702]/25 bg-[#26221B] text-[#FFC702] mb-8">
          {icon}
        </div>

        <h3 className="font-orbitron text-[30px] font-bold leading-[1.05] text-white whitespace-pre-line">
          {title}
        </h3>

        <p className="text-[#B8B8B8] text-[18px] font-medium mt-5 leading-[1.6] max-w-[260px]">
          {description}
        </p>
      </div>

      <button className="text-[#FF4A4A] text-[24px] font-semibold tracking-[0.02em] flex items-center gap-3 hover:text-[#ff6a6a] transition-colors">
        LEARN MORE
        <span>→</span>
      </button>
    </div>
  );
};

export default CategoryCard;