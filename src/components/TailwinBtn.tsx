import "./Tailwind.css";

const TailwindBtn = () => {
  return (
    <button
      className="px-4 py-1 bg-[#3a10e5] rounded-[8px] text-white font-bold m-[20px] 
      cursor-pointer
      flex items-center gap-[8px]
     hover:bg-[#3A10E5E5]
      active:bg-[#3007DA]"
    >
      <span className="text-2xl pb-[5px]">+</span> ADD NEW TEST
    </button>
  );
};

export default TailwindBtn;
