import Slider from "react-slick";
import ProductCard from "./ProductCard";

import drone1 from "../assets/auto-recon.jpg";
import drone2 from "../assets/swarm-suite.jpg";
import drone3 from "../assets/payload-integration.jpg";
import drone4 from "../assets/control-sys.jpg";

export default function Products() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  const items = [
    {
      title: "Autonomous Recon UAV",
      desc: "High-altitude endurance drone with encrypted comms and AI navigation.",
      img: drone1,
    },
    {
      title: "Swarm Coordination Suite",
      desc: "Multi-UAV swarm intelligence for synchronized missions.",
      img: drone2,
    },
    {
      title: "Payload Integration",
      desc: "EO/IR, LIDAR, SIGINT, and other modular payloads.",
      img: drone3,
    },
    {
      title: "Ground Control Systems",
      desc: "Portable control stations with secure real-time telemetry.",
      img: drone4,
    },
  ];

  return (
    <section id="products" className="py-20 bg-[#111418]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="font-heading text-3xl mb-10 text-white">Capabilities & Products</h2>

        <Slider {...settings}>
          {items.map((i) => (
            <div key={i.title} className="px-3">
              <ProductCard title={i.title} desc={i.desc} img={i.img} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}