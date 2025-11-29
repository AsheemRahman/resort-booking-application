import { ChevronLeft, ChevronRight } from "lucide-react";


interface PaginationProps {
    currentPage: number;
    totalItems: number;
    itemsPerPage: number;
    onPageChange: (page: number) => void;
    className?: string;
}


export default function Pagination({ currentPage, totalItems, itemsPerPage, onPageChange, className = "" }: PaginationProps) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const maxVisible = 5;
        if (totalPages <= maxVisible + 2) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);
            if (currentPage <= 3) {
                for (let i = 2; i <= Math.min(maxVisible, totalPages - 1); i++) {
                    pages.push(i);
                }
                pages.push("ellipsis-end");
            } else if (currentPage >= totalPages - 2) {
                pages.push("ellipsis-start");
                for (let i = Math.max(totalPages - maxVisible + 1, 2); i < totalPages; i++) {
                    pages.push(i);
                }
            } else {
                pages.push("ellipsis-start");
                for (let i = currentPage - 1; i <= currentPage + 1; i++) {
                    pages.push(i);
                }
                pages.push("ellipsis-end");
            }
            pages.push(totalPages);
        }
        return pages;
    };

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            onPageChange(page);
        }
    };

    // if (totalPages <= 1) return null;

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    return (
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}>
            <div className="text-sm text-slate-400">
                Showing <span className="text-emerald-400 font-semibold">{startItem}</span> to{" "}
                <span className="text-emerald-400 font-semibold">{endItem}</span> of{" "}
                <span className="text-emerald-400 font-semibold">{totalItems}</span> results
            </div>

            <div className="flex items-center gap-1">
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page"
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-800 transition-colors"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1 mx-2">
                    {getPageNumbers().map((page, index) => {
                        if (typeof page === "string") {
                            return (
                                <span key={`${page}-${index}`} className="px-3 py-2 text-slate-500">
                                    ...
                                </span>
                            );
                        }
                        return (
                            <button key={page} onClick={() => handlePageChange(page)}
                                className={`min-w-10 px-3 py-2 rounded-lg border transition-colors ${currentPage === page ? "bg-emerald-500 border-emerald-500 text-white font-semibold" : "bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300"}`}
                            >
                                {page}
                            </button>
                        );
                    })}
                </div>

                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Next page"
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-800 transition-colors"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}