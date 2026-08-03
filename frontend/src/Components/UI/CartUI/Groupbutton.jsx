import Pricebutton from "./Pricebutton";

const defaultOptions = [
  { label: "Small", price: "£21.90" },
  { label: "Medium", price: "£25.90" },
  { label: "Large", price: "£27.90" },
  { label: "XL Large with Sauces", price: "£32.90" },
];

const CardButtonsGroup = ({ options = defaultOptions, onSelect }) => {
  const firstRow = options.slice(0, 3);
  const secondRow = options.slice(3);

  return (
    <div className="flex flex-col gap-2">
      {/* First Row - 3 Buttons */}
      <div className="flex gap-2 flex-wrap md:flex-nowrap">
        {firstRow.map((option) => (
          <Pricebutton
            key={`${option.label}-${option.price}`}
            label={option.label}
            price={option.price}
            className="w-full sm:w-[182px]"
            onClick={() => onSelect?.(option)}
          />
        ))}
      </div>

      {/* Second Row - Remaining Buttons */}
      {secondRow.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {secondRow.map((option) => (
            <Pricebutton
              key={`${option.label}-${option.price}`}
              label={option.label}
              price={option.price}
              className="w-full sm:w-[279px]"
              onClick={() => onSelect?.(option)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CardButtonsGroup;
