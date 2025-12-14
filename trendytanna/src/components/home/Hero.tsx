"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export interface HeroSlide {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  link: string;
  buttonText?: string;
}

interface HeroProps {
  slides?: HeroSlide[];
}

const defaultSlides: HeroSlide[] = [
  {
    id: "1",
    title: "Summer Collection 2024",
    subtitle: "New Arrivals",
    description: "Discover the latest fashion trends and styles",
    image: "/hero-1.jpg",
    link: "/shop?collection=summer",
    buttonText: "Shop Now",
  },
  {
    id: "2",
    title: "Electronics Sale",
    subtitle: "Up to 50% Off",
    description: "Get the best deals on electronics and gadgets",
    image: "/hero-2.jpg",
    link: "/shop?category=electronics",
    buttonText: "Explore Deals",
  },
  {
    id: "3",
    title: "Home & Garden",
    subtitle: "Transform Your Space",
    description: "Everything you need to make your home beautiful",
    image: "/hero-3.jpg",
    link: "/shop?category=home-garden",
    buttonText: "Shop Now",
  },
];

const Hero: React.FC<HeroProps> = ({ slides = defaultSlides }) => {
  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px]">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={slide.id === "1"}
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="container relative z-10 mx-auto flex h-full items-center px-4">
                <div className="max-w-2xl text-white">
                  {slide.subtitle && (
                    <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary-300">
                      {slide.subtitle}
                    </p>
                  )}
                  <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                  {slide.description && (
                    <p className="mb-6 text-lg text-gray-200 md:text-xl">
                      {slide.description}
                    </p>
                  )}
                  <Link href={slide.link}>
                    <Button
                      size="lg"
                      variant="primary"
                      className="group gap-2 bg-white text-gray-900 hover:bg-gray-100"
                    >
                      {slide.buttonText || "Shop Now"}
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;

