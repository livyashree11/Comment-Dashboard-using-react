import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="mt-4 flex items-center justify-between gap-4">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="rounded-md border px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50 bg-green-400"
      >
        Previous
      </button>

      <span className="text-xs text-slate-600">
        Page <span className="font-semibold">{currentPage}</span> of{" "}
        <span className="font-semibold">{totalPages}</span>
      </span>

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="rounded-md border px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50 bg-green-400"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
