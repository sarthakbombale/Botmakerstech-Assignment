const PastResults = () => {
  return (
    <div className="w-[409px] h-[480px] rounded-[10px] border border-[#FFFFFF30] bg-[#171717] p-5">

      {[1, 2, 3].map((item) => (

        <div key={item} className="mb-10">

          <h3 className="text-[30px] text-white font-medium">
            Bengaluru Regionals
          </h3>

          <p className="text-gray-400 text-xl">
            Lorem Ipsum
          </p>

          <hr className="border-[#FFFFFF30] mt-5" />

        </div>

      ))}
    </div>
  );
};

export default PastResults;