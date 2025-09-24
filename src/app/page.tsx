// app/airbnb/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "airbnb",
  title: "Airbnb — Hassan",
  variant: "media",
  nav: ["Places to stay", "Experiences", "Online Experiences", "Host"],
  heroTitle: "Belong anywhere",
  heroSubtitle: "Find unique places to stay and experiences — curated by Hassan.",
  heroImage: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80"
};

const Header: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b">
    <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-rose-500 to-pink-400 text-white flex items-center justify-center font-bold">
          {config.title.charAt(0)}
        </div>
        <span className="font-semibold">{config.title.split("—")[0].trim()}</span>
      </div>
      <nav className="hidden md:flex gap-6 text-sm">
        {config.nav.map((n) => (
          <a key={n} href="#" className="hover:underline">{n}</a>
        ))}
      </nav>
      <div className="hidden md:flex items-center gap-3">
        <button className="px-4 py-2 rounded-full border text-sm">Log in</button>
        <button className="px-4 py-2 rounded-full bg-rose-500 text-white text-sm">Sign up</button>
      </div>
      <div className="md:hidden">
        <button className="px-3 py-2 border rounded-lg">Menu</button>
      </div>
    </div>
  </header>
);

const SearchHero: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <section className="relative">
    <div
      className="h-[420px] md:h-[520px] w-full bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${config.heroImage})` }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-10 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold">{config.heroTitle}</h1>
          <p className="mt-2 text-slate-700">{config.heroSubtitle}</p>
          <form className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="Where are you going?" className="px-4 py-3 rounded-lg border" />
            <input placeholder="Add dates" className="px-4 py-3 rounded-lg border" />
            <button className="px-4 py-3 rounded-lg bg-rose-500 text-white">Search — Hassan</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const ListingCard: React.FC<{ i: number }> = ({ i }) => {
  const images = [
    "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"
  ];
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-md transition">
      <img src={images[i % images.length]} alt={`Listing ${i + 1}`} className="h-48 w-full object-cover" />
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">Entire place • City</div>
          <div className="text-sm font-semibold">⭐ 4.{(i % 5) + 1}</div>
        </div>
        <h3 className="mt-2 font-semibold">Cozy place {i + 1} — Hassan</h3>
        <div className="mt-2 text-sm text-slate-600">From ${(80 + i * 10)}</div>
      </div>
    </article>
  );
};

const ListingsGrid: React.FC = () => (
  <section className="max-w-7xl mx-auto px-6 py-12">
    <h2 className="text-2xl font-bold">Popular near you</h2>
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <ListingCard key={i} i={i} />
      ))}
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-slate-50 border-t">
    <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start justify-between gap-6">
      <div>
        <div className="font-bold">Hassan — Demo</div>
        <div className="text-sm text-slate-600 mt-2">With default images powered by Unsplash.</div>
      </div>
      <div className="text-sm text-slate-600">© {new Date().getFullYear()} Hassan</div>
    </div>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header config={config} />
      <SearchHero config={config} />
      <ListingsGrid />
      <Footer />
    </div>
  );
}
