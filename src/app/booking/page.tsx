"use client";

import { motion } from "framer-motion";
import BookingForm from "@/components/BookingForm";
import { Calendar, Clock, Users, Utensils } from "lucide-react";

export default function BookingPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-gradient-luxury relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-maroon rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-7xl font-serif text-gold mb-6 text-glow">
            Reserve Your Table
          </h1>
          <p className="text-xl md:text-2xl text-ivory/80 max-w-3xl mx-auto">
            Secure your spot for an extraordinary dining experience at LUXE
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-6 rounded-lg text-center"
          >
            <div className="bg-gold/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="text-gold" size={32} />
            </div>
            <h3 className="text-xl font-serif text-ivory mb-2">
              Flexible Booking
            </h3>
            <p className="text-ivory/70">
              Choose your preferred date and time
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass p-6 rounded-lg text-center"
          >
            <div className="bg-gold/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-gold" size={32} />
            </div>
            <h3 className="text-xl font-serif text-ivory mb-2">
              Party Size
            </h3>
            <p className="text-ivory/70">
              Intimate dinners to group celebrations
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass p-6 rounded-lg text-center"
          >
            <div className="bg-gold/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Utensils className="text-gold" size={32} />
            </div>
            <h3 className="text-xl font-serif text-ivory mb-2">
              Special Requests
            </h3>
            <p className="text-ivory/70">
              Dietary needs and preferences welcome
            </p>
          </motion.div>
        </div>

        {/* Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <BookingForm showTitle={false} />
        </motion.div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-16 glass p-8 rounded-lg max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-serif text-gold mb-6 text-center">
            Reservation Policy
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-ivory/80">
            <div>
              <h4 className="font-semibold text-ivory mb-2 flex items-center gap-2">
                <Clock className="text-gold" size={18} />
                Cancellation Policy
              </h4>
              <p className="text-sm">
                Please provide at least 24 hours notice for cancellations.
                Last-minute cancellations may incur a fee.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-ivory mb-2 flex items-center gap-2">
                <Calendar className="text-gold" size={18} />
                Confirmation
              </h4>
              <p className="text-sm">
                You'll receive an email confirmation within 15 minutes of
                booking. Please arrive 10 minutes early.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-ivory mb-2 flex items-center gap-2">
                <Users className="text-gold" size={18} />
                Large Groups
              </h4>
              <p className="text-sm">
                For parties of 9 or more, please call us directly at
                +1 (555) 123-4567 for special arrangements.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-ivory mb-2 flex items-center gap-2">
                <Utensils className="text-gold" size={18} />
                Dress Code
              </h4>
              <p className="text-sm">
                We maintain a smart casual to formal dress code to preserve
                our elegant atmosphere.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center mt-12"
        >
          <p className="text-ivory/70 mb-4">
            Need assistance or have special requirements?
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:+15551234567"
              className="glass px-6 py-3 rounded-full text-ivory hover:bg-gold/20 transition-colors inline-flex items-center gap-2"
            >
              <Clock size={18} />
              Call Us: +1 (555) 123-4567
            </a>
            <a
              href="mailto:reservations@luxerestaurant.com"
              className="glass px-6 py-3 rounded-full text-ivory hover:bg-gold/20 transition-colors"
            >
              Email Reservations
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}