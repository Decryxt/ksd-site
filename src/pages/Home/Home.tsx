import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import hero from "../../assets/MainHero3.png";
import heroLogo from "../../assets/KSDTransparentWhite.png";

import diamondPearl from "../../assets/products/diamonds/Diamond And Pearl Necklace.png";
import diamondBezel from "../../assets/products/diamonds/Diamond Bezel Pendant.png";
import diamondCross from "../../assets/products/diamonds/Diamond Cross Necklace.png";
import doubleDiamond from "../../assets/products/diamonds/Double Diamond Earrings.png";

const luxuryEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const diamonds = [
  { name: "Diamond & Pearl Necklace", image: diamondPearl, slug: "diamond-and-pearl-necklace", price: 719 },
  { name: "Diamond Bezel Pendant", image: diamondBezel, slug: "diamond-bezel-pendant", price: 505 },
  { name: "Diamond Cross Necklace", image: diamondCross, slug: "diamond-cross-necklace", price: 193 },
  { name: "Double Diamond Earrings", image: doubleDiamond, slug: "double-diamond-earrings", price: 298 },
];

export default function Home() {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (!hasScrolled && latest > 2) setHasScrolled(true);
    if (hasScrolled && latest <= 0) setHasScrolled(false);
  });

  const overlayOpacity = useTransform(scrollY, [0, 35], [1, 0]);
  const overlayY = useTransform(scrollY, [0, 35], [0, -10]);

  return (
    <div className="-mt-16">
      <motion.div
        initial={false}
        animate={{
          opacity: 0,
          pointerEvents: "none",
        }}
        transition={{ duration: 0.55, ease: luxuryEase }}
        className="fixed inset-0 z-[100] bg-white"
      />

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${hero})` }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/35" />

        <motion.div
          className="absolute inset-0 flex items-center justify-center -translate-y-20"
          style={{ opacity: overlayOpacity, y: overlayY }}
        >
          <div className="flex flex-col items-center px-6 text-center">
            <img
              src={heroLogo}
              alt="Katherine Sterling Designs"
              className="w-[320px] max-w-[70vw] select-none"
              draggable={false}
            />

            <p className="mt-4 text-[11px] uppercase tracking-[0.34em] text-white/90">
              Hand crafted luxury jewelry, refined in detail.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.32em] text-white/80"
          animate={{ opacity: hasScrolled ? 0 : 1 }}
          transition={{ duration: 0.25 }}
        >
          Scroll
        </motion.div>
      </section>

      {/* DIAMOND COLLECTION */}
      <section className="overflow-hidden bg-[#171513] text-[#f4eee5]">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: luxuryEase }}
            className="mb-12 text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.38em] text-[#c7a56b]">
              The Diamond Collection
            </p>
            <h2 className="mt-4 text-5xl leading-tight md:text-7xl"
                style={{ fontFamily: '"Perandory", serif' }}>
              A little more brilliance
            </h2>
            <div className="mx-auto mt-6 h-px w-20 bg-[#c7a56b]/60" />
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#f4eee5]/75 md:text-base">
              Discover our collection of lab-grown diamonds, luminous pearls,
              and delicate gold details, made for moments worth celebrating.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6">
            {diamonds.map((product, index) => (
              <motion.button
                key={product.slug}
                type="button"
                onClick={() => navigate(`/product/diamonds/${product.slug}?img=${encodeURIComponent(product.image)}`)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: index * 0.07, ease: luxuryEase }}
                className="group text-left"
              >
                <div className="overflow-hidden border border-[#c7a56b]/20 bg-[#26221e]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 text-lg leading-snug md:text-xl"
                    style={{ fontFamily: '"Perandory", serif' }}>
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-[#c7a56b]">{"$"}{product.price}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* NEW YEAR'S SALE */}
      <section className="relative overflow-hidden border-t border-[#c7a56b]/30 bg-[#211c18] text-[#f4eee5]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(199,165,107,0.20),transparent_65%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: luxuryEase }}
          className="relative mx-auto max-w-4xl px-6 py-20 text-center md:py-28"
        >
          <p className="text-[11px] uppercase tracking-[0.38em] text-[#c7a56b]">
            A New Year's Celebration
          </p>
          <h2 className="mt-5 text-6xl leading-none md:text-8xl"
              style={{ fontFamily: '"Perandory", serif' }}>
            25% Off
          </h2>
          <p className="mt-4 text-xl uppercase tracking-[0.22em] md:text-2xl">
            Sitewide
          </p>
          <div className="mx-auto mt-7 h-px w-24 bg-[#c7a56b]/60" />
          <p className="mt-6 text-sm uppercase tracking-[0.24em] text-[#c7a56b]">
            December 31 – January 2
          </p>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#f4eee5]/75 md:text-base">
            Ring in the new year with 25% off the entire collection.
            A little luxury to start the year beautifully.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
