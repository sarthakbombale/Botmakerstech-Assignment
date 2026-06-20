const LiveNowCard = () => {
  return (
    <div className="w-full h-[480px] max-w-full rounded-[10px] border border-[#FFFFFF30] bg-[#171717] p-5 overflow-hidden">

      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-white text-[30px] font-medium">
            Bengaluru Regionals
          </h3>

          <p className="text-gray-400 text-xl">
            Lorem Ipsum
          </p>
        </div>

        <div className="w-[121px] h-[40px] rounded-[5px] bg-[#FF4A4A] flex items-center justify-center text-white">
          Ongoing
        </div>
      </div>

      <hr className="border-[#FFFFFF30] mt-5" />

      {/* Bracket */}
      <div className="mt-10 h-[250px] flex items-center justify-center">
        <p className="text-gray-500">
          Tournament Bracket
        </p>
      </div>

    </div>
  );
};

export default LiveNowCard;