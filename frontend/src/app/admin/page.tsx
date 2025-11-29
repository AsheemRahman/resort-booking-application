"use client";

import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import { Calendar, Mail, Phone, Users, Bed, Clock, ArrowRight, Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";

import bookingApi from "@/services/bookingApi";
import { Booking } from "@/types/booking";
import Pagination from "@/components/Pagination";

type SortField = "createdAt" | "checkInDate" | "fullName" | "guests";
type SortOrder = "asc" | "desc";

export default function AdminPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [roomTypeFilter, setRoomTypeFilter] = useState<string>("all");
    const [sortField, setSortField] = useState<SortField>("createdAt");
    const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
    const [showFilters, setShowFilters] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await bookingApi.listBooking();
                if (res.status && res.booking) {
                    setBookings(res.booking);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, roomTypeFilter]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    };

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const calculateNights = (checkIn: string, checkOut: string) => {
        const start = new Date(checkIn);
        const end = new Date(checkOut);
        const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        return nights;
    };

    const roomTypes = useMemo(() => {
        const types = new Set(bookings.map(b => b.roomType));
        return Array.from(types);
    }, [bookings]);

    const { paginatedBookings, totalFilteredBookings } = useMemo(() => {
        const filtered = bookings.filter((booking) => {
            const matchesSearch =
                booking.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.phone.includes(searchTerm);
            const matchesRoomType = roomTypeFilter === "all" || booking.roomType === roomTypeFilter;
            return matchesSearch && matchesRoomType;
        });

        filtered.sort((a, b) => {
            let comparison = 0;
            switch (sortField) {
                case "createdAt":
                    comparison = new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
                    break;
                case "checkInDate":
                    comparison = new Date(a.checkInDate).getTime() - new Date(b.checkInDate).getTime();
                    break;
                case "fullName":
                    comparison = a.fullName.localeCompare(b.fullName);
                    break;
                case "guests":
                    comparison = a.guests - b.guests;
                    break;
            }
            return sortOrder === "asc" ? comparison : -comparison;
        });

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginated = filtered.slice(startIndex, endIndex);

        return {
            paginatedBookings: paginated,
            totalFilteredBookings: filtered.length
        };
    }, [bookings, searchTerm, roomTypeFilter, sortField, sortOrder, currentPage, itemsPerPage]);


    return (
        <main className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 px-4 py-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            Bookings Dashboard
                        </h1>
                        <p className="text-slate-400 mt-1">
                            Manage and view all property bookings
                        </p>
                    </div>
                    <Link href="/" className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-sm font-medium border border-slate-700">
                        ← Back to site
                    </Link>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400"></div>
                    </div>
                ) : (
                    <>
                        <div className="bg-slate-900/50 rounded-xl border border-slate-800 p-4 mb-6 space-y-4">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search by name, email, or phone..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    />
                                </div>
                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors flex items-center gap-2 justify-center"
                                >
                                    <SlidersHorizontal className="w-4 h-4" />
                                    <span>Filters</span>
                                </button>
                            </div>

                            {showFilters && (
                                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 border-t border-slate-800">
                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2">Room Type</label>
                                        <select value={roomTypeFilter} onChange={(e) => setRoomTypeFilter(e.target.value)} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500">
                                            <option value="all">All Rooms</option>
                                            {roomTypes.map((type) => (
                                                <option key={type} value={type} className="capitalize">
                                                    {type}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2">Sort By</label>
                                        <select value={sortField} onChange={(e) => setSortField(e.target.value as SortField)}
                                            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        >
                                            <option value="createdAt">Booking Date</option>
                                            <option value="checkInDate">Check-in Date</option>
                                            <option value="fullName">Guest Name</option>
                                            <option value="guests">Number of Guests</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2">Order</label>
                                        <button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")} className="w-full px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-100 transition-colors flex items-center justify-center gap-2">
                                            <ArrowUpDown className="w-4 h-4" />
                                            <span>{sortOrder === "asc" ? "Ascending" : "Descending"}</span>
                                        </button>
                                    </div>

                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2">Items per page</label>
                                        <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                                            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        >
                                            <option value={5}>5</option>
                                            <option value={10}>10</option>
                                            <option value={20}>20</option>
                                            <option value={50}>50</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2">Actions</label>
                                        <button className="w-full px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-100 transition-colors"
                                            onClick={() => {
                                                setSearchTerm("");
                                                setRoomTypeFilter("all");
                                                setSortField("createdAt");
                                                setSortOrder("desc");
                                                setCurrentPage(1);
                                            }}
                                        >
                                            Reset Filters
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {bookings.length === 0 ? (
                            <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800">
                                <Calendar className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                                <p className="text-slate-400 text-lg">No bookings yet</p>
                            </div>
                        ) : totalFilteredBookings === 0 ? (
                            <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800">
                                <Search className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                                <p className="text-slate-400 text-lg">No bookings match your filters</p>
                                <button className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors text-sm"
                                    onClick={() => {
                                        setSearchTerm("");
                                        setRoomTypeFilter("all");
                                        setCurrentPage(1);
                                    }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="grid gap-4">
                                    {paginatedBookings.map((b) => (
                                        <div key={b._id} className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-800 hover:border-slate-700 transition-all p-6 hover:shadow-lg hover:shadow-emerald-500/5">
                                            <div className="grid md:grid-cols-3 gap-6">
                                                <div className="space-y-3">
                                                    <h3 className="font-semibold text-lg text-slate-100">
                                                        {b.fullName}
                                                    </h3>
                                                    <div className="space-y-2 text-sm">
                                                        <div className="flex items-center gap-2 text-slate-400">
                                                            <Mail className="w-4 h-4" />
                                                            <span>{b.email}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-slate-400">
                                                            <Phone className="w-4 h-4" />
                                                            <span>{b.phone}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <Bed className="w-5 h-5 text-emerald-400" />
                                                        <span className="font-medium capitalize text-slate-200">
                                                            {b.roomType}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-slate-400">
                                                        <Users className="w-4 h-4" />
                                                        <span>
                                                            {b.guests} {b.guests === 1 ? "Guest" : "Guests"}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3 border border-slate-700">
                                                        <Calendar className="w-5 h-5 text-cyan-400 shrink-0" />
                                                        <div className="flex items-center gap-2 text-sm min-w-0">
                                                            <span className="font-medium text-slate-200 whitespace-nowrap">
                                                                {formatDate(b.checkInDate)}
                                                            </span>
                                                            <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                                                            <span className="font-medium text-slate-200 whitespace-nowrap">
                                                                {formatDate(b.checkOutDate)}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center justify-between text-xs">
                                                        <span className="text-slate-500">
                                                            {calculateNights(b.checkInDate, b.checkOutDate)}{" "}
                                                            {calculateNights(b.checkInDate, b.checkOutDate) === 1 ? "night" : "nights"}
                                                        </span>
                                                        <div className="flex items-center gap-1 text-slate-500">
                                                            <Clock className="w-3 h-3" />
                                                            <span>
                                                                {b.createdAt ? formatDateTime(b.createdAt) : "-"}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Pagination
                                    currentPage={currentPage}
                                    totalItems={totalFilteredBookings}
                                    itemsPerPage={itemsPerPage}
                                    onPageChange={setCurrentPage}
                                    className="bg-slate-900/50 rounded-lg px-4 py-3 border border-slate-800"
                                />
                            </div>
                        )}
                    </>
                )}
            </div>
        </main>
    );
}