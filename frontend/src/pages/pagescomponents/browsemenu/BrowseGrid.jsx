import React from "react";
import Resturantcard from "../../../Components/UI/Resturantcard";
import { RestaurantCardSkeleton } from "../../../Components/reactkeleton";
import Pagination from "./Pagination";

const BrowseGrid = ({
  loading,
  error,
  products,
  searchTerm,
  activeCategory,
  total,
  currentPage,
  totalPages,
  handlePageChange,
  t,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 mt-6 pb-10 min-h-[40vh]">
      {!loading && !error && products.length > 0 && (
        <p className="text-sm text-gray-400 mb-4">
          {searchTerm
            ? t("home.browse.resultsFor", { term: searchTerm })
            : activeCategory !== "All"
              ? t("home.browse.showing", { category: activeCategory })
              : t("home.browse.allItems")}{" "}
          —{" "}
          <span className="font-medium text-gray-600">
            {t("home.browse.found", { count: total })}
          </span>
        </p>
      )}

      {error && <p className="text-center text-red-500 mt-12">{error}</p>}

      {!error && (
        <>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <RestaurantCardSkeleton count={9} noWrapper />
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center mt-24 text-gray-400 gap-3">
              <span className="text-5xl">🍽️</span>
              <p className="text-lg font-medium text-gray-500">
                {t("home.browse.noItemsFound")}
              </p>
              <p className="text-sm">{t("home.browse.tryDifferent")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((item) => (
                <Resturantcard key={item.id} {...item} />
              ))}
            </div>
          )}

          {!loading && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
};

export default BrowseGrid;
