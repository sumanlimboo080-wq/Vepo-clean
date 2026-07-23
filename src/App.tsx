import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { ZipCodeModal } from './components/ZipCodeModal';
import { BookingSuccessModal } from './components/BookingSuccessModal';
import { BookingDetails } from './types';

export default function App() {
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>(
    undefined
  );
  const [showZipModal, setShowZipModal] = useState<boolean>(false);
  const [completedBooking, setCompletedBooking] = useState<BookingDetails | null>(null);

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceForBooking(serviceId);
    }
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingComplete = (details: BookingDetails) => {
    setCompletedBooking(details);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Sticky Top Header */}
      <Header
        onOpenBooking={handleOpenBooking}
        onOpenZipModal={() => setShowZipModal(true)}
      />

      {/* Main Page Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onOpenZipModal={() => setShowZipModal(true)}
        />

        {/* 2. About Section */}
        <About onOpenBooking={() => handleOpenBooking()} />

        {/* 3. Services Section */}
        <Services onOpenBooking={handleOpenBooking} />

        {/* 4. Why Choose Us Section */}
        <WhyChooseUs />

        {/* 5. Gallery Section */}
        <Gallery />

        {/* 6. Customer Reviews Section */}
        <Reviews />

        {/* 7. Interactive Instant Estimator & Booking Section */}
        <BookingSection
          initialServiceId={selectedServiceForBooking}
          onBookingComplete={handleBookingComplete}
        />

        {/* 8. Contact & Map Section */}
        <ContactSection />

        {/* 9. FAQ Accordion */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenZipModal={() => setShowZipModal(true)}
      />

      {/* Modals */}
      {showZipModal && (
        <ZipCodeModal
          onClose={() => setShowZipModal(false)}
          onBookNow={() => handleOpenBooking()}
        />
      )}

      {completedBooking && (
        <BookingSuccessModal
          details={completedBooking}
          onClose={() => setCompletedBooking(null)}
        />
      )}
    </div>
  );
}
