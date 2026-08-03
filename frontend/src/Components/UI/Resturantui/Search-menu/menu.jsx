import React, { useCallback } from "react";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import Autocomplete from "../../../shared/Autocomplete";
import productApi from "../../../../api/product";

const Searchmenu = ({
  value = "",
  onChange,
  onSelect,
  title,
  rightContent,
}) => {
  const { t } = useTranslation();
  const displayTitle = title || t("home.restaurant.defaultTitle");

  const getSuggestions = useCallback(async (q) => {
    const { data } = await productApi.searchProducts(q);
    return (data?.product || []).slice(0, 8).map((p) => ({
      id: p._id,
      label: p.name,
    }));
  }, []);

  return (
    <div className="w-full mt-[32px] md:mt-[64px] mb-[24px] md:mb-[46px] bg-white pt-8 md:pt-12 pb-6 md:pb-8">
      <div className="max-w-[1538px] mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
        {displayTitle && (
          <h1 className="font-poppins font-bold text-[#1F2937] text-[24px] md:text-[32px] text-center lg:text-left leading-tight">
            {displayTitle}
          </h1>
        )}

        <div className="flex flex-col sm:flex-row items-center w-full lg:w-auto gap-4">
          <div className="relative w-full max-w-[440px]">
            <Autocomplete
              value={value}
              onChange={onChange}
              onSelect={(item) => {
                onSelect?.(item);
                onChange?.({ target: { value: item.label } });
              }}
              getSuggestions={getSuggestions}
              placeholder={t("home.restaurant.searchPlaceholder")}
              icon={Search}
              inputClassName="!h-[54px] md:!h-[58px] !rounded-full !pl-14 !pr-6 !border-gray-300 !bg-white font-poppins text-[16px]"
              emptyText={t("home.restaurant.noResults", "No results")}
            />
          </div>
          {rightContent && (
            <div className="w-full sm:w-auto">
              {rightContent}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Searchmenu;

