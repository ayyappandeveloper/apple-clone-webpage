import { useState } from "react";

export function Nav() {
  const [nav, setnav] = useState(false);

  function handlevisible() {
    setnav(!nav);
  }

  const navbar = [
    { name: "Apple", icon: "fa-brands fa-apple", showtext: false },
    { name: "Store" },
    { name: "Mac" },
    { name: "iPad" },
    { name: "iPhone" },
    { name: "Watch" },
    { name: "AirPods" },
    { name: "TV & Home" },
    { name: "Entertainment" },
    { name: "Accessories" },
    { name: "Support" },
    {
      name: "Search",
      icon: "fa-solid fa-magnifying-glass",
      style: { color: "#818097" },
      showtext: false,
    },
    {
      name: "Bag",
      icon: "fa-solid fa-bag-shopping",
      style: { color: "#7a798b" },
      showtext: false,
    },
  ];

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <nav className="relative">
        <ul className="flex text-sm bg-[#F5F5F7] justify-center items-center md:gap-9 py-3 px-5 cursor-pointer relative">
          {/* Apple logo - always visible on left */}
          <li className="block absolute left-5 md:static">
            <i className={navbar[0].icon} style={{ fontSize: "20px" }}></i>
          </li>

          {/* Middle menu items - hidden on small screens, centered on desktop */}
          {navbar.slice(1, -2).map((item, index) => (
            <li className="hidden md:block" key={index}>
              {item.icon && <i className={item.icon} style={item.style}></i>}
              {item.showtext !== false && <span>{item.name}</span>}
            </li>
          ))}

          {/* Last 2 icons - visible on desktop only, hidden on mobile */}
          <li className="hidden md:block">
            <i className={navbar[11].icon} style={navbar[11].style}></i>
          </li>
          <li className="hidden md:block">
            <i className={navbar[12].icon} style={navbar[12].style}></i>
          </li>

          {/* Hamburger with search and cart - visible only on small screens */}
          <div className="flex items-center gap-4 absolute right-5 md:hidden">
            <li className="block">
              <i className={navbar[11].icon} style={navbar[11].style}></i>
            </li>
            <li className="block">
              <i className={navbar[12].icon} style={navbar[12].style}></i>
            </li>
            <li className="block">
              <i
                onClick={handlevisible}
                className="fa-solid fa-bars text-xl"
                style={{ color: "#999b9f" }}
              ></i>
            </li>
          </div>
        </ul>

        <h3 className="text-center my-3 text-sm p-3">
          Get up to 6 months of No Cost EMI Footnote § plus up to ₹10000.00
          instant cashback §§ on selected products with eligible cards. See
          offers
          <i
            className="fa-solid fa-circle-plus ml-1"
            style={{ color: "#4b84e7" }}
          ></i>
        </h3>
      </nav>

      {/* Side navigation */}
      {nav && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={handlevisible}
          ></div>

          {/* Side menu */}
          <div className="fixed top-0 left-0 w-80 h-full bg-white z-50 flex flex-col p-6 gap-5 font-semibold text-3xl shadow-2xl overflow-y-auto">
            <button
              className="text-end text-4xl mb-4 hover:opacity-70"
              onClick={handlevisible}
            >
              ×
            </button>
            <h1 className="hover:text-gray-600 cursor-pointer">Store</h1>
            <h1 className="hover:text-gray-600 cursor-pointer">Mac</h1>
            <h1 className="hover:text-gray-600 cursor-pointer">iPad</h1>
            <h1 className="hover:text-gray-600 cursor-pointer">iPhone</h1>
            <h1 className="hover:text-gray-600 cursor-pointer">Watch</h1>
            <h1 className="hover:text-gray-600 cursor-pointer">AirPods</h1>
            <h1 className="hover:text-gray-600 cursor-pointer">TV & Home</h1>
            <h1 className="hover:text-gray-600 cursor-pointer">
              Entertainment
            </h1>
            <h1 className="hover:text-gray-600 cursor-pointer">Accessories</h1>
            <h1 className="hover:text-gray-600 cursor-pointer">Support</h1>
          </div>
        </>
      )}
    </>
  );
}
