"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-32 bg-charcoal">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif text-gold mb-6 text-glow">
            Visit Us
          </h2>
          <p className="text-xl text-ivory/80">
            We look forward to welcoming you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden h-96"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076684379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1586804724912!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <MapPin className="text-gold mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-ivory mb-2">Address</h3>
                <p className="text-ivory/70">
                  123 Gourmet Street<br />
                  Downtown District<br />
                  New York, NY 10001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-gold mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-ivory mb-2">Phone</h3>
                <p className="text-ivory/70">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-gold mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-ivory mb-2">Email</h3>
                <p className="text-ivory/70">reservations@luxerestaurant.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-gold mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-ivory mb-2">Hours</h3>
                <p className="text-ivory/70">
                  Monday - Thursday: 5:00 PM - 10:00 PM<br />
                  Friday - Saturday: 5:00 PM - 11:00 PM<br />
                  Sunday: 4:00 PM - 9:00 PM
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}