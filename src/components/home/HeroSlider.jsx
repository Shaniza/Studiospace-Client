"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1600&q=80",
    title: "Find the light for your next shoot",
    text: "Cyc walls, natural-light lofts and pro photo studios, ready by the hour.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1600&q=80",
    title: "Record where the sound is right",
    text: "Treated podcast rooms and music suites with the gear already set up.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1600&q=80",
    title: "Make a mess in a real workshop",
    text: "Art workshops and open stages for ideas that need more room.",
  },
];

export default function HeroSlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination, EffectFade]}
      effect="fade"
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      loop
      className="h-[28rem] w-full sm:h-[34rem]"
    >
      {slides.map((s) => (
        <SwiperSlide key={s.title}>
          <div className="relative h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-0 flex items-center">
              <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
                <h1 className="max-w-2xl text-4xl font-semibold text-white sm:text-5xl">
                  {s.title}
                </h1>
                <p className="mt-4 max-w-xl text-lg text-white/85">{s.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/studios" className="btn btn-primary">
                    Explore Studios
                  </Link>
                  <Link
                    href="/studios"
                    className="btn border-white bg-transparent text-white hover:bg-white hover:text-black"
                  >
                    Host Your Space
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}