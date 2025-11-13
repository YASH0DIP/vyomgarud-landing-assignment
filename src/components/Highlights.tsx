import { motion } from "framer-motion";
import { ShieldCheckIcon, CpuChipIcon, LockClosedIcon } from "@heroicons/react/24/outline";

const items = [
  { icon: <ShieldCheckIcon className="w-8 h-8 text-brand" />, title: "Mission Reliability", desc: "Rugged design tested in extreme environments." },
  { icon: <CpuChipIcon className="w-8 h-8 text-brand" />, title: "AI Autonomy", desc: "Real-time path planning & obstacle avoidance." },
  { icon: <LockClosedIcon className="w-8 h-8 text-brand" />, title: "Secure Links", desc: "Encrypted, interference-resistant communication." },
];

export default function Highlights() {
  return (
    <section className="py-20 bg-[#0f1214]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-[#0b0d0e] p-8 rounded-xl border border-slate-800 hover:bg-[#151a1d] transition"
          >
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
            <p className="text-slate-400 text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}