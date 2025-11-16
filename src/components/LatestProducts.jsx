import iphone from "../assets/images/LatestProduct/store-card-Iphone.jpg";
import macbook from "../assets/images/LatestProduct/store-card-macbook-pro.jpg";
import iphoneair from "../assets/images/LatestProduct/store-card-40-iphone-air.jpg";
import ipadpro from "../assets/images/LatestProduct/store-card-ipad-pro.jpg";
import iphone17 from "../assets/images/LatestProduct/store-card-macbook-pro.jpg";
import applewatch11 from "../assets/images/LatestProduct/store-card-iphone-17.jpg";
import applewatchseries from "../assets/images/LatestProduct/store-card-watch-s11.jpg";
import applewatchultra from "../assets/images/LatestProduct/store-card-watch-se.jpg";
import airpods3 from "../assets/images/LatestProduct/store-card-watch-ultra.jpg";
import iphoneAccess from "../assets/images/LatestProduct/store-card-macbook-pro.jpg";

const products = [
  {
    heading1: "iPhone 17 Pro",
    heading2: "All out Pro",
    price: "From 134900.00",
    product: iphone,
    textClass: "text-white",
  },
  {
    heading1: "MacBook Pro 14",
    heading2: "Supercharged by M5",
    price: "From 169900.00",
    product: macbook,
    textClass: "text-white",
  },
  {
    heading1: "iPhone Air",
    heading2: "The thinnest iPhone ever",
    price: "From 119900.00",
    product: iphoneair,
    textClass: "text-black",
  },
  {
    heading1: "iPadpro",
    heading2: "Mmmmm.Power",
    price: "From 99900.00",
    product: ipadpro,
    textClass: "text-white",
  },
  {
    heading1: "iPhone 17",
    heading2: "Magichromatic",
    price: "From 82900.00",
    product: iphone17,
    textClass: "text-white",
  },
  {
    heading1: "Apple Watch Series 11",
    heading2: "The ultimate way to watch your health",
    price: "From 46900.00",
    product: applewatch11,
    textClass: "text-black",
  },
  {
    heading1: "Apple Watch SE 3",
    heading2: "Walk it. Talk it. Track it. Love it.",
    price: "From 25900.00",
    product: applewatchseries,
    textClass: "text-black",
  },
  {
    heading1: "Apple Watch Ultra 3",
    heading2: "Personal beast",
    price: "From 89900.00",
    product: applewatchultra,
    textClass: "text-black",
  },
  {
    heading1: "AirPods Pro 3",
    heading2: "The world's best in-ear Active Noise Cancellation.",
    price: "From 25900.00",
    product: airpods3,
    textClass: "text-white",
  },
  {
    heading1: "Explore iPhone accessories",
    heading2: "",
    price: "",
    product: iphoneAccess,
    textClass: "text-white",
  },
];
import { useRef } from "react";

export function Lproduct() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <div className="bg-[#F5F5F7] pl-16 pb-16 relative">
      <div className="px-4">
        <h1 className="text-3xl font-bold pb-2">
          The latest.{" "}
          <span className="text-gray-500 text-2x-1">
            a look at what's new right now.
          </span>
        </h1>

        {/* Arrows */}
        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black  text-white p-2 rounded-full z-20 ${ textClass:} "
        >
          &#8592;
        </button>
        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black text-white p-2 rounded-full z-20"
        >
          &#8594;
        </button>

        {/* Slider Container */}
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-hidden scrollbar-hide scroll-smooth  p-5"
        >
          {products.map((item, index) => (
            <div
              key={index}
              className="min-w-[400px] h-[500px] bg-black relative rounded-4xl overflow-hidden shadow-2xs transform transition-transform duration-300 hover:scale-104"
            >
              {/* Text Overlay */}
              <div className={`absolute p-8 z-10 ${item.textClass} `}>
                <h1 className="font-bold text-xl md:text-2xl">
                  {item.heading1}
                </h1>
                <h3 className="font-semibold text-sm md:text-base">
                  {item.heading2}
                </h3>
                <p className="text-xs md:text-sm">{item.price}</p>
              </div>

              {/* Product Image */}
              <img
                src={item.product}
                className="h-full w-full object-cover"
                alt={item.heading1}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
