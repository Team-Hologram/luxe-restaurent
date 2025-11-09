import Hero from "@/components/Hero";
import About from "@/components/About";
import Dishes from "@/components/Dishes";
import Testimonials from "@/components/Testimonials";
import BookingForm from "@/components/BookingForm";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Dishes />
      <Testimonials />
      <section id="reservations" className="py-24 bg-gradient-luxury">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-5xl font-serif text-center mb-4 text-gold">
            Reserve Your Table
          </h2>
          <p className="text-center text-ivory/80 mb-12">
            Secure your spot for an unforgettable dining experience
          </p>
          <BookingForm />
        </div>
      </section>
      <Contact />
    </>
  );
}