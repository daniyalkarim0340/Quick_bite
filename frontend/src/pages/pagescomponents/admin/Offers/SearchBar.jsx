import { useCallback, useState } from "react";
import { useOffers } from "../../../admin/hooks/useOffers.jsx";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
import Button from "../../../../Components/UI/Button";
import Autocomplete from "../../../../Components/shared/Autocomplete";
import { api } from "../../../../api/apiinstance";

const SORT_FIELDS = ["title", "discountValue", "startTime"];

export const SearchBar = () => {
  const { t } = useTranslation();
  const { searchQuery, handleSearch } = useOffers();
  const [value, setValue] = useState(searchQuery);

  const getSuggestions = useCallback(async (q) => {
    const { data } = await api.get(
      `/offers?page=1&limit=8&search=${encodeURIComponent(q)}&admin=true`,
    );
    const list = data?.offers || data?.data || [];
    return (Array.isArray(list) ? list : []).slice(0, 8).map((o) => ({
      id: o._id,
      label: o.title,
    }));
  }, []);

  const onChange = (e) => {
    setValue(e.target.value);
    handleSearch(e.target.value);
  };

  return (
    <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-6 flex gap-4 items-center">
      <div className="flex-1 relative">
        <Autocomplete
          value={value}
          onChange={onChange}
          onSelect={(item) => {
            setValue(item.label);
            handleSearch(item.label);
          }}
          getSuggestions={getSuggestions}
          placeholder={t("admin.offers.searchPlaceholder")}
          icon={Search}
          inputClassName="!bg-gray-50 !rounded-2xl"
        />
      </div>
      
    </div>
  );
};
