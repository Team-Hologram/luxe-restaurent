"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Calendar, Clock, Users, Mail, Phone, User, CheckCircle } from "lucide-react";

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

export default function BookingForm({ showTitle = true }: { showTitle?: boolean }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<BookingFormData>();

  const onSubmit = async (data: BookingFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Booking data:", data);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 5000);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass p-12 rounded-lg text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
        >
          <CheckCircle className="text-gold mx-auto mb-6" size={80} />
        </motion.div>
        <h3 className="text-3xl font-serif text-gold mb-4">Reservation Confirmed!</h3>
        <p className="text-ivory/80 text-lg">
          Thank you for choosing LUXE. We've sent a confirmation to your email.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-lg"
    >
      {showTitle && (
        <h3 className="text-3xl font-serif text-gold mb-6 text-center">
          Reserve Your Table
        </h3>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-ivory mb-2 flex items-center gap-2">
              <User size={18} className="text-gold" />
              Full Name
            </label>
            <input
              {...register("name", { required: "Name is required" })}
              className="w-full bg-charcoal-light border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold transition-colors"
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-ivory mb-2 flex items-center gap-2">
              <Mail size={18} className="text-gold" />
              Email
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              type="email"
              className="w-full bg-charcoal-light border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold transition-colors"
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-ivory mb-2 flex items-center gap-2">
              <Phone size={18} className="text-gold" />
              Phone
            </label>
            <input
              {...register("phone", { required: "Phone is required" })}
              type="tel"
              className="w-full bg-charcoal-light border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold transition-colors"
              placeholder="+1 (555) 000-0000"
            />
            {errors.phone && (
              <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          {/* Guests */}
          <div>
            <label className="block text-ivory mb-2 flex items-center gap-2">
              <Users size={18} className="text-gold" />
              Number of Guests
            </label>
            <select
              {...register("guests", { required: "Please select number of guests" })}
              className="w-full bg-charcoal-light border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold transition-colors"
            >
              <option value="">Select guests</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Guest" : "Guests"}
                </option>
              ))}
              <option value="9+">9+ Guests</option>
            </select>
            {errors.guests && (
              <p className="text-red-400 text-sm mt-1">{errors.guests.message}</p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block text-ivory mb-2 flex items-center gap-2">
              <Calendar size={18} className="text-gold" />
              Date
            </label>
            <input
              {...register("date", { required: "Date is required" })}
              type="date"
              min={new Date().toISOString().split("T")[0]}
              className="w-full bg-charcoal-light border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold transition-colors"
            />
            {errors.date && (
              <p className="text-red-400 text-sm mt-1">{errors.date.message}</p>
            )}
          </div>

          {/* Time */}
          <div>
            <label className="block text-ivory mb-2 flex items-center gap-2">
              <Clock size={18} className="text-gold" />
              Time
            </label>
            <select
              {...register("time", { required: "Please select a time" })}
              className="w-full bg-charcoal-light border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold transition-colors"
            >
              <option value="">Select time</option>
              <option value="17:00">5:00 PM</option>
              <option value="17:30">5:30 PM</option>
              <option value="18:00">6:00 PM</option>
              <option value="18:30">6:30 PM</option>
              <option value="19:00">7:00 PM</option>
              <option value="19:30">7:30 PM</option>
              <option value="20:00">8:00 PM</option>
              <option value="20:30">8:30 PM</option>
              <option value="21:00">9:00 PM</option>
            </select>
            {errors.time && (
              <p className="text-red-400 text-sm mt-1">{errors.time.message}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-ivory mb-2">
            Special Requests (Optional)
          </label>
          <textarea
            {...register("message")}
            rows={4}
            className="w-full bg-charcoal-light border border-gold/30 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-gold transition-colors resize-none"
            placeholder="Any dietary restrictions, occasion, or special requests..."
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gold text-charcoal py-4 rounded-full font-semibold text-lg hover:bg-gold-light transition-colors"
        >
          Confirm Reservation
        </motion.button>
      </form>
    </motion.div>
  );
}