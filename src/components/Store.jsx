export function Store() {
  const cards = [
    {
      icon: (
        <i
          className="fa-solid fa-credit-card text-4xl"
          style={{ color: "#075606" }}
        ></i>
      ),
      stylepara: "text-2xl font-semibold",
      para: " No Cost EMI. Plus Instant Cashback.",
    },
    {
      icon: (
        <i
          className="fa-solid fa-laptop-file text-4xl"
          style={{ color: "#38a3f5" }}
        ></i>
      ),
      spanpara: " Exchange your smartphone,",
      stylespan: "text-2xl font-semibold text-blue-500",
      para: " get 3350.00 - 64000.00 in credit towards a new one.*",
      stylepara: "text-2xl font-semibold",
    },
    {
      icon: (
        <i
          className="fa-brands fa-apple text-4xl"
          style={{ color: "#e86026" }}
        ></i>
      ),
      stylepara: "text-2xl font-semibold text-orange-500",
      para: "Customize your Mac",
    },
    {
      icon: (
        <i
          className="fa-solid fa-face-smile text-4xl"
          style={{ color: "#B197FC" }}
        ></i>
      ),
      spanpara: " Make them yours.",
      stylespan: "text-2xl font-semibold text-black",
      para: " Engrave a mix of emoji, names and numbers for free.",
      stylepara: "text-2xl font-semibold text-purple-500",
    },
    {
      icon: (
        <i
          className="fa-regular fa-truck text-4xl"
          style={{ color: "#219c4c" }}
        ></i>
      ),
      spanpara: " Enjoy free delivery, or easy pickup. ",
      stylespan: "text-2xl font-semibold text-[#008009]",
      para: "from an Apple Store",
      stylepara: "text-2xl font-semibold text-black",
    },
    {
      icon: (
        <i
          className="fa-solid fa-laptop-file text-4xl"
          style={{ color: "#38a3f5" }}
        ></i>
      ),
      spanpara:
        "Trade in your eligible Mac, Apple Watch or iPad for instant credit.* ",
      stylespan: "text-2xl font-semibold text-blue-500",
      para: "in-store only.",
      stylepara: "text-2xl font-semibold text-black",
    },
  ];

  return (
    <div className="bg-[#F5F5F7] ">
      <h1 className="text-3xl font-bold pb-7 pt-10 pl-16">
        The Apple Store difference.
        <span className="text-gray-500 text-2xl">
          {" "}
          Even more reasons to shop with us.
        </span>
      </h1>

      <div className="flex flex-nowrap gap-7 pl-10 pb-[60px] overflow-auto scroll-smooth no-scrollbar">
        {cards.map((items, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-white shadow-2xl transform transition-transform duration-300 hover:scale-104 flex-shrink-0"
            style={{ width: "313px", height: "240px" }}
          >
            <div className="mb-4">{items.icon}</div>
            <p className={items.stylepara}>
              <span className={items.stylespan}>{items.spanpara}</span>
              {items.para}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
