"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="h-screen flex items-center justify-between px-12 bg-white overflow-hidden">
      {/* Kiri: teks */}
      <div className="max-w-xl space-y-4">
        <h1 className="text-5xl font-bold text-gray-800 leading-snug">
          Marketplace <br />
          <span className="text-primary">Jejak Rempah</span>
        </h1>

        <p className="text-gray-600">
          Menyusuri Warisan Budaya dan Petualangan Aromatik di Jalan
          Rempah-Rempah
        </p>
        <div className="flex gap-4">
          <button className="bg-primary text-white px-6 py-3 rounded-md font-semibold">
            <Link href="/products" className="flex items-center">
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </button>

          <button className="border border-gray-300 px-6 py-3 rounded-md font-semibold">
            <Link href="/seller" className="flex items-center">
              Become a Seller
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </button>
        </div>
      </div>

      {/* Kanan: gambar */}
      <div className="flex-1 flex justify-center items-center">
        <Image
          src="/hero.png"
          alt="Jalur Rempah"
          width={600}
          height={600}
          className="object-contain object-top w-3/4 h-full"
          priority
        />
      </div>
    </section>
  );
}
