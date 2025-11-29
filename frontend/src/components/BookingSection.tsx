"use client";

import Link from "next/link";
import { useState } from "react";

import { Booking } from "@/types/booking";
import bookingApi from "@/services/bookingApi";


export default function BookingSection() {
    const [form, setForm] = useState<Booking>({
        fullName: "",
        email: "",
        phone: "",
        guests: 1,
        roomType: "standard",
        checkInDate: "",
        checkOutDate: "",
        specialRequests: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (!form.fullName.trim()) {
            newErrors.fullName = "Full name is required";
        } else if (form.fullName.trim().length <= 4) {
            newErrors.fullName = "Full name should be at least 3 characters"
        };
        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
            newErrors.email = "Enter a valid email";
        }
        if (!form.phone.trim()) {
            newErrors.phone = "Phone is required";
        } else if (!/^[6-9]\d{9}$/.test(form.phone)) {
            newErrors.phone = "Enter a valid 10-digit phone number";
        }
        if (!form.checkInDate) {
            newErrors.checkInDate = "Check-in date required"
        } else if (new Date(form.checkInDate) < today) {
            newErrors.checkInDate = "Check-in date cannot be in the past";
        }
        if (!form.checkOutDate) newErrors.checkOutDate = "Check-out date required";
        if (form.checkInDate && form.checkOutDate) {
            if (new Date(form.checkOutDate) <= new Date(form.checkInDate)) {
                newErrors.checkOutDate = "Check-out must be after check-in";
            }
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: name === "guests" ? Number(value) : value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);
        setError(null);
        if (!validate()) return;
        setLoading(true);
        try {
            const res = await bookingApi.createBooking(form);
            if (!res.status) throw new Error(res.message || "Failed to submit booking");
            setMessage("Booking submitted successfully!");
            setForm({
                fullName: "",
                email: "",
                phone: "",
                guests: 1,
                roomType: "standard",
                checkInDate: "",
                checkOutDate: "",
                specialRequests: ""
            });
        } catch {
            setError("Something went wrong. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="booking-section" className="py-16 bg-slate-950 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-semibold">Book Your Stay</h2>
                    <Link href="/admin" className="text-sm underline text-emerald-400 hover:text-emerald-300">
                        View Bookings (Admin)
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 bg-slate-950/40 border border-slate-800 rounded-xl p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm mb-1">Full Name</label>
                            <input name="fullName" value={form.fullName} onChange={handleChange} className={`w-full rounded-md bg-slate-900 border px-3 py-2 text-sm  ${errors.fullName ? "border-red-500" : "border-slate-700"}`} />
                            {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Email</label>
                            <input type="email" name="email" value={form.email} onChange={handleChange} className={`w-full rounded-md bg-slate-900 border px-3 py-2 text-sm  ${errors.email ? "border-red-500" : "border-slate-700"}`} />
                            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Phone</label>
                            <input name="phone" value={form.phone} onChange={handleChange} className={`w-full rounded-md bg-slate-900 border px-3 py-2 text-sm  ${errors.phone ? "border-red-500" : "border-slate-700"}`} />
                            {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Guests</label>
                            <input type="number" min={1} name="guests" value={form.guests} onChange={handleChange} className="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm" />
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Room Type</label>
                            <select name="roomType" value={form.roomType} onChange={handleChange} className="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm">
                                <option value="standard">Standard</option>
                                <option value="deluxe">Deluxe</option>
                                <option value="suite">Suite</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Check-in</label>
                            <input type="date" name="checkInDate" value={form.checkInDate} onChange={handleChange} min={new Date().toISOString().split('T')[0]} className={`w-full rounded-md bg-slate-900 border px-3 py-2 text-sm  ${errors.checkInDate ? "border-red-500" : "border-slate-700"}`} />
                            {errors.checkInDate && <p className="text-red-400 text-xs mt-1">{errors.checkInDate}</p>}
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Check-out</label>
                            <input type="date" name="checkOutDate" value={form.checkOutDate} onChange={handleChange} min={new Date().toISOString().split('T')[0]} className={`w-full rounded-md bg-slate-900 border px-3 py-2 text-sm  ${errors.checkOutDate ? "border-red-500" : "border-slate-700"}`} />
                            {errors.checkOutDate && <p className="text-red-400 text-xs mt-1">{errors.checkOutDate}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Special Requests</label>
                        <textarea name="specialRequests" value={form.specialRequests} onChange={handleChange} rows={3} className="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm" />
                    </div>

                    {message && <p className="text-sm text-emerald-400">{message}</p>}
                    {error && <p className="text-sm text-red-400">{error}</p>}

                    <button type="submit" disabled={loading} className="w-full md:w-auto px-6 py-2 rounded-md bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-sm font-medium">
                        {loading ? "Submitting..." : "Confirm Booking"}
                    </button>
                </form>
            </div>
        </section>
    );
}
