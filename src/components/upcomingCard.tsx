interface Props {
  title: string;
}

const UpcomingCard = ({ title }: Props) => {
  return (
    <div className="w-[412px] h-[230px] rounded-[10px] border border-[#FFFFFF30] bg-[#171717] p-5">

      <h3 className="text-[30px] text-white font-medium">
        {title}
      </h3>

      <div className="flex gap-10 mt-6">

        <div>
          <p className="text-gray-400">
            Date
          </p>

          <p className="text-white">
            11/11/25
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Location
          </p>

          <p className="text-white">
            BKC
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Category
          </p>

          <p className="text-white">
            Lorem
          </p>
        </div>

      </div>

      <button className="
        w-full
        h-[55px]
        bg-[#FF4A4A]
        rounded-[5px]
        text-white
        mt-10
      ">
        REGISTER
      </button>

    </div>
  );
};

export default UpcomingCard;