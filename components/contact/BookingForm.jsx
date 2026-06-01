"use client";

/**
 * =========================================================
 * BOOKING FORM SECTION
 * Premium Luxury Booking Experience
 * Production Grade — Formspree Integrated
 * =========================================================
 *
 * Create File:
 * components/contact/BookingForm.jsx
 *
 * Usage:
 * <BookingForm />
 *
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    FiCalendar,
    FiMapPin,
    FiUsers,
    FiMessageSquare,
    FiPhone,
    FiUser,
    FiArrowRight,
    FiCheckCircle,
    FiAlertCircle,
    FiLoader,
} from "react-icons/fi";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xjgzqopo";

const INITIAL_FORM_DATA = {
    name: "",
    phone: "",
    destination: "",
    travellers: "",
    date: "",
    message: "",
};

// Indian phone number validation
// Accepts: +91XXXXXXXXXX, 91XXXXXXXXXX, 0XXXXXXXXXX, XXXXXXXXXX (10 digits starting with 6-9)
const INDIAN_PHONE_REGEX = /^(?:\+91|91|0)?[6-9]\d{9}$/;

export default function BookingForm() {

    const [formData, setFormData] = useState(INITIAL_FORM_DATA);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});

    // ================================= //
    // Handle Input Change               //
    // ================================= //

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({ ...prev, [name]: value }));

        // Clear field-level error on change
        if (fieldErrors[name]) {
            setFieldErrors((prev) => ({ ...prev, [name]: "" }));
        }

        // Clear global error on any change
        if (error) setError("");
    };

    // ================================= //
    // Validate Form                     //
    // ================================= //

    const validateForm = () => {
        const errors = {};

        if (!formData.name.trim()) {
            errors.name = "Full name is required.";
        }

        if (!formData.phone.trim()) {
            errors.phone = "Phone number is required.";
        } else if (!INDIAN_PHONE_REGEX.test(formData.phone.trim())) {
            errors.phone = "Enter a valid Indian phone number (e.g. +91 9876543210).";
        }

        if (!formData.destination.trim()) {
            errors.destination = "Destination is required.";
        }

        if (!formData.travellers.trim()) {
            errors.travellers = "Group size is required.";
        }

        if (!formData.date) {
            errors.date = "Travel date is required.";
        }

        if (!formData.message.trim()) {
            errors.message = "Please share some details about your trip.";
        }

        return errors;
    };

    // ================================= //
    // Handle Submit                     //
    // ================================= //

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            setError("Please fix the errors below before submitting.");
            return;
        }

        setLoading(true);
        setError("");
        setFieldErrors({});

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    // Form fields
                    name: formData.name.trim(),
                    phone: formData.phone.trim(),
                    destination: formData.destination.trim(),
                    travellers: formData.travellers.trim(),
                    date: formData.date,
                    message: formData.message.trim(),

                    // Hidden metadata fields
                    _business: "Shree Swami Samartha Tours & Travels",
                    _website: "https://www.samarthajourneys.in",
                    _lead_source: "Website Booking Form",
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess(true);
                setFormData(INITIAL_FORM_DATA);
            } else {
                // Formspree returned an error
                const formspreeError =
                    data?.errors?.map((err) => err.message).join(", ") ||
                    data?.error ||
                    "Something went wrong. Please try again.";
                setError(formspreeError);
            }
        } catch (networkError) {
            setError(
                "Network error. Please check your connection and try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // ================================= //
    // Handle Send Another               //
    // ================================= //

    const handleReset = () => {
        setSuccess(false);
        setError("");
        setFieldErrors({});
        setFormData(INITIAL_FORM_DATA);
    };

    // ================================= //
    // Shared input wrapper classes      //
    // ================================= //

    const inputWrapperClass = (field) =>
        `flex items-center gap-3 rounded-2xl border bg-black/30 px-5 py-4 transition-colors duration-200 ${fieldErrors[field]
            ? "border-red-500/60"
            : "border-white/10 focus-within:border-yellow-400/40"
        }`;

    return (
        <section className="relative overflow-hidden bg-[#050505] py-20 text-white md:py-28">

            {/* ================================= */}
            {/* Ambient Background */}
            {/* ================================= */}

            <div className="absolute inset-0 overflow-hidden">

                <div className="absolute left-[-10%] top-0 h-[300px] w-[300px] rounded-full bg-yellow-500/10 blur-3xl"></div>

                <div className="absolute bottom-0 right-[-10%] h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-3xl"></div>

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_65%)]"></div>
            </div>

            {/* ================================= */}
            {/* Main Container */}
            {/* ================================= */}

            <div className="container-custom relative z-10">

                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">

                    {/* ================================= */}
                    {/* LEFT CONTENT */}
                    {/* ================================= */}

                    <div>

                        {/* Label */}
                        <div className="mb-6 inline-flex items-center gap-4">

                            <div className="h-[1px] w-10 bg-yellow-400"></div>

                            <span className="text-[11px] uppercase tracking-[0.35em] text-yellow-400">
                                Travel Booking
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-4xl font-light leading-tight sm:text-5xl md:text-6xl">

                            Plan Your
                            <span className="block italic text-yellow-400">
                                Premium Journey
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-8 max-w-xl text-base leading-8 text-white/55 md:text-lg">

                            Book premium group travel experiences across
                            Maharashtra &amp; Goa with comfort, safety,
                            cinematic road trips, and unforgettable memories.
                        </p>

                        {/* Small Features */}
                        <div className="mt-12 space-y-5">

                            {[
                                "Custom Maharashtra & Goa Trips",
                                "Family & Group Tours",
                                "Comfortable Premium Travel",
                                "Quick WhatsApp Confirmation",
                            ].map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-center gap-4"
                                >

                                    <div className="h-2 w-2 rounded-full bg-yellow-400"></div>

                                    <p className="text-sm text-white/65 md:text-base">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ================================= */}
                    {/* FORM CONTAINER */}
                    {/* ================================= */}

                    <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.3 }}
                        className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-8"
                    >

                        {/* Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/[0.04] via-transparent to-transparent"></div>

                        {/* ================================= */}
                        {/* SUCCESS STATE */}
                        {/* ================================= */}

                        <AnimatePresence mode="wait">
                            {success ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.4 }}
                                    className="relative z-10 flex min-h-[480px] flex-col items-center justify-center gap-6 text-center"
                                >

                                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-yellow-400/30 bg-yellow-500/10">
                                        <FiCheckCircle className="h-9 w-9 text-yellow-400" />
                                    </div>

                                    <div>
                                        <h3 className="text-2xl font-light text-white">
                                            Inquiry Received!
                                        </h3>

                                        <p className="mt-4 max-w-sm text-sm leading-7 text-white/55">
                                            Thank you! Your travel inquiry has been received.
                                            Our team will contact you shortly.
                                        </p>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={handleReset}
                                        className="mt-2 flex items-center gap-3 rounded-full border border-yellow-400/30 bg-yellow-500/10 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-yellow-400 transition-colors hover:bg-yellow-500/20"
                                    >
                                        Submit Another Inquiry
                                        <FiArrowRight />
                                    </motion.button>
                                </motion.div>
                            ) : (

                                // ================================= //
                                // FORM STATE                        //
                                // ================================= //

                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    onSubmit={handleSubmit}
                                    noValidate
                                    className="relative z-10"
                                >

                                    {/* Honeypot — anti-spam */}
                                    <input
                                        type="text"
                                        name="_gotcha"
                                        style={{ display: "none" }}
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />

                                    {/* ================================= */}
                                    {/* Global Error Banner */}
                                    {/* ================================= */}

                                    <AnimatePresence>
                                        {error && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -8 }}
                                                transition={{ duration: 0.25 }}
                                                className="mb-6 flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4"
                                            >
                                                <FiAlertCircle className="mt-0.5 shrink-0 text-red-400" />
                                                <p className="text-xs leading-6 text-red-400">
                                                    {error}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* ================================= */}
                                    {/* GRID */}
                                    {/* ================================= */}

                                    <div className="grid gap-5 md:grid-cols-2">

                                        {/* Name */}
                                        <div>
                                            <label className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-white/45">
                                                Full Name
                                            </label>

                                            <div className={inputWrapperClass("name")}>
                                                <FiUser className="shrink-0 text-yellow-400" />

                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="Enter your name"
                                                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
                                                />
                                            </div>

                                            {fieldErrors.name && (
                                                <p className="mt-2 text-[11px] text-red-400">
                                                    {fieldErrors.name}
                                                </p>
                                            )}
                                        </div>

                                        {/* Phone */}
                                        <div>
                                            <label className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-white/45">
                                                Phone Number
                                            </label>

                                            <div className={inputWrapperClass("phone")}>
                                                <FiPhone className="shrink-0 text-yellow-400" />

                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    placeholder="+91 9876543210"
                                                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
                                                />
                                            </div>

                                            {fieldErrors.phone && (
                                                <p className="mt-2 text-[11px] text-red-400">
                                                    {fieldErrors.phone}
                                                </p>
                                            )}
                                        </div>

                                        {/* Destination */}
                                        <div>
                                            <label className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-white/45">
                                                Destination
                                            </label>

                                            <div className={inputWrapperClass("destination")}>
                                                <FiMapPin className="shrink-0 text-yellow-400" />

                                                <input
                                                    type="text"
                                                    name="destination"
                                                    value={formData.destination}
                                                    onChange={handleChange}
                                                    placeholder="Where do you want to travel?"
                                                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
                                                />
                                            </div>

                                            {fieldErrors.destination && (
                                                <p className="mt-2 text-[11px] text-red-400">
                                                    {fieldErrors.destination}
                                                </p>
                                            )}
                                        </div>

                                        {/* Group Size */}
                                        <div>
                                            <label className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-white/45">
                                                Group Size
                                            </label>

                                            <div className={inputWrapperClass("travellers")}>
                                                <FiUsers className="shrink-0 text-yellow-400" />

                                                <input
                                                    type="text"
                                                    name="travellers"
                                                    value={formData.travellers}
                                                    onChange={handleChange}
                                                    placeholder="Number of travellers"
                                                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
                                                />
                                            </div>

                                            {fieldErrors.travellers && (
                                                <p className="mt-2 text-[11px] text-red-400">
                                                    {fieldErrors.travellers}
                                                </p>
                                            )}
                                        </div>

                                        {/* Travel Date */}
                                        <div className="md:col-span-2">
                                            <label className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-white/45">
                                                Travel Date
                                            </label>

                                            <div className={inputWrapperClass("date")}>
                                                <FiCalendar className="shrink-0 text-yellow-400" />

                                                <input
                                                    type="date"
                                                    name="date"
                                                    value={formData.date}
                                                    onChange={handleChange}
                                                    className="w-full bg-transparent text-sm text-white outline-none [color-scheme:dark]"
                                                />
                                            </div>

                                            {fieldErrors.date && (
                                                <p className="mt-2 text-[11px] text-red-400">
                                                    {fieldErrors.date}
                                                </p>
                                            )}
                                        </div>

                                        {/* Message */}
                                        <div className="md:col-span-2">
                                            <label className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-white/45">
                                                Additional Details
                                            </label>

                                            <div
                                                className={`flex gap-3 rounded-2xl border bg-black/30 px-5 py-4 transition-colors duration-200 ${fieldErrors.message
                                                    ? "border-red-500/60"
                                                    : "border-white/10 focus-within:border-yellow-400/40"
                                                    }`}
                                            >
                                                <FiMessageSquare className="mt-1 shrink-0 text-yellow-400" />

                                                <textarea
                                                    rows="5"
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    placeholder="Tell us about your trip plans..."
                                                    className="w-full resize-none bg-transparent text-sm text-white outline-none placeholder:text-white/30"
                                                ></textarea>
                                            </div>

                                            {fieldErrors.message && (
                                                <p className="mt-2 text-[11px] text-red-400">
                                                    {fieldErrors.message}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* ================================= */}
                                    {/* BUTTON */}
                                    {/* ================================= */}

                                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                        <p className="text-xs leading-6 text-white/40">
                                            Our team will contact you shortly
                                            for premium travel planning &amp; booking confirmation.
                                        </p>

                                        <motion.button
                                            whileHover={loading ? {} : { scale: 1.03 }}
                                            whileTap={loading ? {} : { scale: 0.97 }}
                                            type="submit"
                                            disabled={loading}
                                            className="flex shrink-0 items-center justify-center gap-3 rounded-full bg-yellow-500 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-black shadow-[0_0_30px_rgba(250,204,21,0.18)] transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
                                        >

                                            {loading ? (
                                                <>
                                                    <FiLoader className="animate-spin" />
                                                    Sending Inquiry...
                                                </>
                                            ) : (
                                                <>
                                                    Submit Inquiry
                                                    <FiArrowRight />
                                                </>
                                            )}
                                        </motion.button>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}