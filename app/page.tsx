"use client";

import { useState } from "react";
import type { RoomType } from "@/lib/booking";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AvailabilityBar } from "@/components/AvailabilityBar";
import { RoomsSection } from "@/components/RoomsSection";
import { LocationSection } from "@/components/LocationSection";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { GallerySection } from "@/components/GallerySection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedRoom, setSelectedRoom] = useState<RoomType>("Standard Room");

  const handleBookRoom = (room: RoomType) => {
    setSelectedRoom(room);
  };

  return (
    <SmoothScrollProvider>
      <Header />
      <main id="main-content">
        <HeroSection />
        <AvailabilityBar
          selectedRoom={selectedRoom}
          onSelectRoom={setSelectedRoom}
        />
        <RoomsSection onBookRoom={handleBookRoom} />
        <LocationSection />
        <AmenitiesSection />
        <GallerySection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
