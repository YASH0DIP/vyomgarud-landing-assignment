interface ProductCardProps {
  title: string;
  desc: string;
  img?: string;
}

export default function ProductCard({ title, desc, img }: ProductCardProps) {
  return (
    <div className="bg-[#1a1d21] text-white rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
      {img && (
        <img
          src={img}
          alt={title}
          className="h-56 w-full object-cover opacity-90 hover:opacity-100 transition"
        />
      )}
      <div className="p-6 text-left">
        <h3 className="text-xl font-semibold mb-2 text-[#ff7b00]">{title}</h3>
        <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}