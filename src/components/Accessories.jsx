import img1 from "../assets/images/Accessories/img1.jpg";
import img2 from "../assets/images/Accessories/img2.jpg";
import img3 from "../assets/images/Accessories/img3.jpg";
import img4 from "../assets/images/Accessories/img4.jpg";
import img5 from "../assets/images/Accessories/img5.jpg";
import img6 from "../assets/images/Accessories/img6.jpg";
import img7 from "../assets/images/Accessories/img7.jpg";
import img8 from "../assets/images/Accessories/img8.jpg";
import img9 from "../assets/images/Accessories/img9.jpg";

const stores = [
  {
    image: img2,
    para: "New",
    heading: "iPhone 17 Pro Max TechWoven Case with MagSafe - Blue",
    price: "MRP ₹5900.00 (Incl. of all taxes)",
  },
  {
    image: img3,
    para: "New",
    heading: "iPhone 17 Pro Silicone Case with MagSafe – Orange",
    price: "MRP ₹5900.00 (Incl. of all taxes)",
  },
  {
    image: img4,
    para: "New Colour",
    heading: "Magic Keyboard for iPad Air 13 (M3) - US English - Black",
    price: "MRP ₹29900.00 (Incl. of all taxes)",
  },
  {
    image: img5,
    para: "New",
    heading: "Crossbody Strap - Light Blue",
    price: "MRP ₹5900.00 (Incl. of all taxes)",
  },
  {
    image: img6,
    para: "New",
    heading: "iPhonr Air Bumper - Light Blue",
    price: "MRP ₹3900.00 (Incl. of all taxes)",
  },
  {
    image: img7,
    para: "New",
    heading: "46mm Neon Yellow Sport Loop",
    price: "MRP ₹4500.00 (Incl. of all taxes)",
  },
  {
    image: img8,
    para: "New",
    heading: "46mm Anchor Blue Sport Band-M/L",
    price: "MRP ₹4500.00 (Incl. of all taxes)",
  },
  {
    image: img9,
    para: "New",
    heading: "iPhone Air MagSafe Battery",
    price: "MRP ₹11900.00 (Incl. of all taxes)",
  },
];
export function Accessories() {
  return (
    <>
      <div className="bg-[#F5F5F7] pb-15 ">
        <h1 className="text-3xl ml-15 font-bold pb-8">
          Accessories.
          <span className="text-gray-500 text-2x-1">
            Essentials that pair perfectly with your favourite devices.
          </span>
        </h1>

        {/* First image */}
        <div className="flex overflow-x-scroll overflow-y-hidden no-scrollbar gap-4 ml-3">
          <div className="relative flex-shrink-0 shadow-2xl w-[400px] h-[500px] transform transition-transform duration-300 hover:scale-104">
            <div className="absolute p-8 z-10">
              <h1 className="text-[28px] font-semibold ">In with the new</h1>
              <p className="font-semibold text-[17px] mt-2">
                The accessories you love, in a new mix of colours and textures.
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
                className="flex-shrink-0 bg-white rounded-2xl shadow-2xl flex flex-col w-[313px] h-[500px] transform transition-transform duration-300 hover:scale-104"
              >
                <div className="flex justify-center items-center h-[280px]">
                  <img
                    className=" mt-10 max-w-[230px] max-h-[230px] object-contain"
                    src={items.image}
                    alt="iPhone case"
                  />
                </div>

                <div className="p-6 mt-10 flex flex-col">
                  <p className="text-orange-700 ml-4 text-xs font-medium uppercase">
                    {items.para}
                  </p>
                  <h1 className="mt-2 text-center text-[17px] font-semibold leading-snug">
                    {items.heading}
                  </h1>
                  <p className=" text-center mt-4 text-sm text-gray-600">
                    {items.price}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Third image */}
          <div className="relative flex-shrink-0 shadow-2xl w-[400px] h-[500px]">
            <div className="absolute p-8 z-10">
              <h1 className="text-[28px] font-semibold text-white">
                Explore All Accessories
              </h1>
            </div>
            <img
              className="rounded-2xl w-full h-full object-cover"
              src={img9}
              alt="Featured accessories"
            />
          </div>
        </div>
      </div>
    </>
  );
}
