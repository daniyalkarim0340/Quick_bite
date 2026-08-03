import { MdKeyboardArrowDown } from "react-icons/md";

const Search = ({ title, placeholder, classname, value, onChange }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between max-w-188.5 px-4 sm:px-6.75 gap-4 mb-7.5">
      {/* Title */}
      <h1 className="font-poppins font-semibold text-[32px] leading-none text-black">
        {title}
      </h1>

      {/* Search Bar */}
      <div
        className={`   flex
          items-center
          gap-2
          w-full
          sm:w-68.5
          h-13
          px-4
          bg-[#F6F6F6]
          border
          border-[#E5E7EB]
          rounded-[120px] ${classname}`}
      >
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="
            w-full
            bg-transparent
            outline-none
            font-poppins
            font-normal
            text-[16px]
            text-black
            placeholder:text-black/80
          "
        />

        <MdKeyboardArrowDown className="text-black/40 text-[22px] -rotate-90" />
      </div>
    </div>
  );
};

export default Search;

