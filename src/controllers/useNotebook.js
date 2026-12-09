
import { useState } from "react";

function useNotebook(totalPages) {
  const [currentPage, setCurrentPage] = useState(0);

  function nextPage() {
    setCurrentPage((page) =>
      Math.min(page + 1, totalPages - 1)
    );
  }

  function previousPage() {
    setCurrentPage((page) =>
      Math.max(page - 1, 0)
    );
  }

  function goToPage(pageIndex) {
    if (pageIndex >= 0 && pageIndex < totalPages) {
      setCurrentPage(pageIndex);
    }
  }

  return {
    currentPage,
    nextPage,
    previousPage,
    goToPage,
  };
}

export default useNotebook;
