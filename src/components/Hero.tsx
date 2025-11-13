import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background video or image */}
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 w-full h-full object-cover opacity-40 transition-all"
      >
        <source src="/drone.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/70 to-[#0f1214]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-white px-6 max-w-3xl"
      >
        <h1 className="text-5xl md:text-6xl font-heading font-bold">
          VyomGarud
        </h1>
        <p className="mt-4 text-xl text-brand font-semibold">
          Precision. Autonomy. Excellence.
        </p>
        <p className="mt-4 text-slate-300">
          Cutting-edge UAV systems designed for mission-critical defense and
          industrial applications — reliable, intelligent, and battle-tested.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#contact"
            className="px-6 py-3 bg-brand text-white font-semibold rounded-md hover:bg-amber-600 transition"
          >
            Request Demo
          </a>
          <a
            href="#products"
            className="px-6 py-3 border border-slate-500 text-white rounded-md hover:bg-white/10 transition"
          >
            Explore Capabilities
          </a>
        </div>
      </motion.div>
    </section>
  );
}