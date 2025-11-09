import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-gold/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-serif text-gold mb-4">LUXE</h3>
            <p className="text-ivory/70">
              Elevating the art of fine dining to new heights of excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold text-ivory mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/menu" className="text-ivory/70 hover:text-gold transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="/gallery" className="text-ivory/70 hover:text-gold transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="/booking" className="text-ivory/70 hover:text-gold transition-colors">
                  Reservations
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xl font-semibold text-ivory mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-gold/20 p-3 rounded-full hover:bg-gold hover:text-charcoal transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-gold/20 p-3 rounded-full hover:bg-gold hover:text-charcoal transition-all"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-gold/20 p-3 rounded-full hover:bg-gold hover:text-charcoal transition-all"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8 text-center text-ivory/60">
          <p>&copy; 2024 LUXE Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}