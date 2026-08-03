import { useCallback, useState } from "react";
import { Search } from "lucide-react";
import Button from "../../../../Components/UI/Button";
import Autocomplete from "../../../../Components/shared/Autocomplete";
import productApi from "../../../../api/product";

const ProductsSearchBar = ({ searchQuery, onSearch, sortField, sortOrder, onSort, placeholder }) => {
  const [value, setValue] = useState(searchQuery);

  const getSuggestions = useCallback(async (q) => {
    const { data } = await productApi.searchProducts(q);
    return (data?.product || []).slice(0, 8).map((p) => ({
      id: p._id,
      label: p.name,
    }));
  }, []);

  const handleChange = (e) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-6 flex gap-4 items-center">
      <div className="flex-1 relative">
        <Autocomplete
          value={value}
          onChange={handleChange}
          onSelect={(item) => {
            setValue(item.label);
            onSearch(item.label);
          }}
          getSuggestions={getSuggestions}
          placeholder={placeholder}
          icon={Search}
          inputClassName="!bg-gray-50 !rounded-2xl"
        />
      </div>
      <div className="flex gap-2">
        {["name", "price", "category"].map((f) => (
          <Button key={f} onClick={() => onSort(f)}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase border transition-all ${
              sortField === f ? "bg-gray-900 text-white" : "bg-white text-gray-400 border-gray-100"
            }`}>
            {f} {sortField === f && (sortOrder === "asc" ? "↑" : "↓")}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ProductsSearchBar;
