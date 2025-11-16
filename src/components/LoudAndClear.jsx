import img1 from "../assets/images/Loud/img1.jpg";
import img2 from "../assets/images/Loud/img2.jpg";
import img3 from "../assets/images/Loud/img3.jpg";
import img4 from "../assets/images/Loud/img4.jpg";
import img5 from "../assets/images/Loud/img5.jpg";
import img6 from "../assets/images/Loud/img6.jpg";
import img7 from "../assets/images/Loud/img7.jpg";
import img8 from "../assets/images/Loud/img8.jpg";
import img9 from "../assets/images/Loud/img9.jpg";

const stores = [
  {
    image: img2,
    para: "New",
    heading: "AirPods Pro 3",
    price: "MRP ₹25900.00 (Incl. of all taxes)",
  },
  {
    image: img3,
    para: "New",
    heading: "AirPods 4 with Active Noise Cancellation",
    price: "MRP ₹17900.00 (Incl. of all taxes)",
  },
  {
    image: img4,
    para: "New Colour",
    heading: "Powerbeats Fit — Wireless Fitness Earbuds with Secure Fitk",
    price: "MRP ₹24900.00 (Incl. of all taxes)",
  },
  {
    image: img5,
    para: "New",
    heading: "AirPods Max - Midnight",
    price: "MRP ₹59900.00 (Incl. of all taxes)",
  },
  {
    image: img6,
    para: "New",
    heading: "HomePod-Midnight",
    price: "MRP ₹32900.00 (Incl. of all taxes)",
  },
  {
    image: img7,
    para: "New",
    heading: "Powerbeats Pro 2 – High-Performance Earbuds – Electric...",
    price: "MRP ₹29900.00 (Incl. of all taxes)",
  },
  {
    image: img8,
    para: "New",
    heading: "HomePod mini - Orange",
    price: "MRP ₹10900.00 (Incl. of all taxes)",
  },
  {
    image: img9,
    para: "New",
    heading: "Beats Pill - Wireless Bluetooth Speaker-...",
    price: "MRP ₹16900.00 (Incl. of all taxes)",
  },
];
export function LoundAndClear() {
  return (
    <div className="bg-[#F5F5F7] pb-15">
      <h1 className="text-3xl ml-15 font-bold pb-6">
        Loud and clear.
        <span className="text-gray-500 text-2x-1 ">
          Unparalleled choices for rich, high-quality sound.
        </span>
      </h1>
      {/* First images */}

      <div className="flex overflow-x-scroll no-scrollbar gap-4 ml-3">
        <div className="relative flex-shrink-0 shadow-2xl w-[400px] h-[500px] transform transition-transform duration-300 hover:scale-104">
          <div className="absolute p-8 z-10">
            <h1 className="text-[28px] font-semibold ">
              Get 3 months of Apple Music free.
            </h1>
            <p className="font-semibold text-[17px] mt-2">
              Included with the purchase of selected Apple devices.*
            </p>
          </div>
          <img
            className="rounded-2xl w-full h-full object-cover"
            src={img1}
            alt="Featured accessories"
          />
        </div>

        {/* Second image - Product cards */}
        {stores.map(function (items, index) {
          return (
            <div
              key={index}
              className="flex-shrink-0 bg-white  rounded-2xl shadow-2xl flex flex-col w-[313px] h-[500px] transform transition-transform duration-300 hover:scale-104"
            >
              <div className="flex justify-center items-center h-[280px]">
                <img
                  className=" mt-10 max-w-[230px] max-h-[230px] object-contain"
                  src={items.image}
                  alt="iPhone case"
                />
              </div>

              <div className="p-8 mt-10 flex flex-col">
                <p className="text-orange-700 ml-4 text-xs font-medium uppercase">
                  {items.para}
                </p>
                <h1 className="mt-2 text-[17px] font-semibold leading-snug">
                  {items.heading}
                </h1>
                <p className=" mt-8 text-sm text-gray-600">{items.price}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
