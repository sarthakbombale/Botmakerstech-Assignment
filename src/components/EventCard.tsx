interface Props {
  title: string;
     image: string;
 status: string;
}

const EventCard = ({ title, image, status }: Props) => {
  return (
    <div className="w-[480px] h-[480px] rounded-[10px] border border-[#333] overflow-hidden bg-[#1A1919]">

      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-[280px] object-cover"
      />

      {/* Content */}
      <div className="p-6">

       <div className="w-[121px] h-[40px] rounded-[5px] bg-[#FFFFFF63] flex items-center justify-center gap-2">
  <span className="w-2 h-2 rounded-full bg-red-500"></span>

  <span className="text-white text-[14px] font-medium">
    {status}
  </span>
</div>

        <h3 className="
          text-white
          text-[30px]
          font-medium
          tracking-[0.02em]
          mt-4
        ">
          {title}
        </h3>

        <button className="mt-8 bg-[#FF4A4A] px-6 py-3 rounded text-white">
          WATCH LIVE
        </button>

      </div>
    </div>
  );
};

export default EventCard;