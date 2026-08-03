import React, { useCallback } from "react";
import { Search, X } from "lucide-react";
import Autocomplete from "../../../Components/shared/Autocomplete";
import Button from "../../../Components/UI/Button";
import productApi from "../../../api/product";

const BrowseHeader = ({
  searchInput,
  handleSearch,
  handleClear,
  activeCategory,
  handleCategory,
  categories,
  catRef,
  t,
}) => {
  const getSuggestions = useCallback(async (q) => {
    const { data } = await productApi.searchProducts(q);
    return (data?.product || []).slice(0, 8).map((p) => ({
      id: p._id,
      label: p.name,
    }));
  }, []);

  return (
    <div className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
      <div className="w-full max-w-5xl mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Search input */}
          <Autocomplete
            value={searchInput}
            onChange={handleSearch}
            onSelect={(item) => handleSearch({ target: { value: item.label } })}
            getSuggestions={getSuggestions}
            placeholder={t("home.browse.searchPlaceholder")}
            icon={Search}
            inputClassName="!bg-gray-50 !py-2.5 !rounded-xl"
            emptyText={t("home.browse.noResults", "No results")}
            endAdornment={
              searchInput && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1 px-3 text-gray-400 hover:text-gray-600 transition"
                >
                  <X size={16} />
                </button>
              )
            }
          />

          {/* Category pills */}
          <div
            ref={catRef}
            className="flex gap-2 overflow-x-auto shrink-0 w-[55%]"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((cat) => (
              <Button
                key={cat}
                type="button"
                data-active={activeCategory === cat}
                onClick={() => handleCategory(cat)}
                className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full border
                            text-sm font-semibold transition-all duration-150
                            ${
                              activeCategory === cat
                                ? "bg-[#E63946] text-white border-[#E63946] shadow-sm"
                                : "bg-gray-50 text-gray-600 border-gray-300 hover:border-[#E63946] hover:text-[#E63946]"
                            }`}
              >
                {cat === "All" ? t("home.browse.all") : cat}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseHeader;

