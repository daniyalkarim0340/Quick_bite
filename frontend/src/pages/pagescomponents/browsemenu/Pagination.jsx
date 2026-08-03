import React from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../Components/UI/Button";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const { t } = useTranslation();
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4 mt-10 mb-6">
      <Button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-5 py-2 rounded-full border text-sm font-semibold transition
                   bg-white text-gray-700 border-gray-300 hover:bg-gray-100
                   disabled:opacity-40 disabled:cursor-not-allowed"
      >
        ‹ {t("home.browse.prev")}
      </Button>
      <span className="text-sm font-semibold text-gray-500">
        {currentPage} / {totalPages}
      </span>
      <Button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-5 py-2 rounded-full border text-sm font-semibold transition
                   bg-white text-gray-700 border-gray-300 hover:bg-gray-100
                   disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {t("home.browse.next")} ›
      </Button>
    </div>
  );
};

export default Pagination;
