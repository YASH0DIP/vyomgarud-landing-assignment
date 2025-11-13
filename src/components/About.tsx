import { motion } from "framer-motion";
import aboutImg from "../assets/about-drone.jpg"; // add image

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#0f1214]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={aboutImg}
            alt="VyomGarud Drone"
            className="rounded-2xl h-60 shadow-lg border border-slate-800"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-heading text-3xl mb-4">About VyomGarud</h2>
          <p className="text-slate-300 leading-relaxed">
            VyomGarud is dedicated to revolutionizing UAV technology with
            indigenous design and manufacturing expertise. Our systems deliver
            unmatched endurance, precision, and autonomy — engineered for
            defense, surveillance, and industrial missions.
          </p>
          <p className="mt-4 text-slate-400">
            From secure communication systems to AI-driven navigation, VyomGarud
            ensures every flight is safe, smart, and reliable.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
