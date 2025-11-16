export function Footer() {
  const disclaimerlist = [
    "∆ Apple Intelligence is available in beta. Some features may not be available in all regions or languages. For feature and language availability and system requirements, see support.apple.com/121115(opens in new window).",

    "∆∆ Testing conducted by Apple in July 2025 using AirPods Pro 3 paired with iPhone 16 with pre‑release AirPods firmware and iOS 26. Noise reduction was tested in accordance with IEC 60268-24. Comparison made against the bestselling wireless in-ear headphones commercially available at the time of testing. Performance depends on device settings, environment and many other factors.",

    "◊◊ Monthly pricing is after purchase using EMI with qualifying cards at 15.99% p.a. over a 6‑month tenure. Monthly pricing is rounded to the nearest rupee. Exact pricing will be provided by your card issuer, subject to your card issuer’s terms and conditions.",

    "§ No Cost EMI is available with the purchase of an eligible product made using qualifying cards on 3- or 6-month tenures from most leading card issuers. Monthly pricing is rounded to the nearest rupee. Exact pricing will be provided by your card issuer, subject to your card issuer’s terms and conditions. Minimum order spend applies as per your card issuer’s threshold. No Cost EMI is not available to Business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Card eligibility is subject to terms and conditions between you and your card issuer. Offer may be revised or withdrawn at any time without any prior notice. Terms apply.",

    "§§ Instant cashback is available with the purchase of an eligible product with qualifying American Express, Axis Bank and ICICI Bank cards only. Minimum transaction value of ₹10001.00 applies. Click here(opens in new window) to see instant cashback amounts and eligible devices. Instant cashback is available for up to two orders per rolling 90-day period with an eligible card. Card eligibility is subject to terms and conditions between you and your card issuer. Total transaction value is calculated after any trade-in credit or eligible discount is applied. Any subsequent order adjustment(s) or cancellation(s) may result in instant cashback being recalculated, and any refund may be adjusted to account for instant cashback clawback; this may result in no refund being made to you. Offer may be revised or withdrawn at any time without any prior notice. Additional terms apply(opens in new window). Instant cashback is not available to Business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Multiple separate orders cannot be combined for instant cashback.",

    "* Mac, iPad, and Apple Watch trade-in is available only in-store in India. Apple Retail Online in India does not offer trade-in for Mac, iPad, and Apple Watch. Trade‑in values will vary based on the condition, year and configuration of your eligible trade‑in device. Not all devices are eligible for credit. You must be at least the age of majority to be eligible to trade in for credit. Trade‑in value may be applied towards a qualifying new device purchase. Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made. Sales tax may be assessed on full value of a new device purchase. In-store trade‑in requires presentation of a valid photo ID (local law may require saving this information). Some stores may have additional requirements. Apple or its trade‑in partners reserve the right to refuse, cancel or limit the quantity of any trade‑in transaction for any reason. More details are available from Apple’s trade‑in partner for trade‑in and recycling of eligible devices. Restrictions and limitations may apply.",

    "° Apple TV+ offer available to new and qualified returning subscribers only. ₹99/month after free trial. Only one offer per Apple Account and only one offer per family if you’re part of a Family Sharing group, regardless of the number of devices that you or your family purchase. This offer is not available if you or your family have previously accepted an Apple TV+ 3 months free or 1 year free offer. Offer valid for three months after eligible device is activated. Plan automatically renews until cancelled. Restrictions and other terms apply.",

    "1. Special pricing available to qualified customers. To learn more about how to start qualifying for special pricing, talk to an Apple Specialist in a store or give us a call on 000800 040 1966",

    "⁺ New subscribers only. ₹119.00/month after trial. Offer is available for new Apple Music subscribers with a new eligible device for a limited time only. Offer redemption for eligible audio devices requires connecting or pairing to an Apple device running the latest iOS or iPadOS. Offer redemption for Apple Watch requires connecting or pairing to an iPhone running the latest iOS. Offer good for three months after eligible device activation. Only one offer per Apple Account, regardless of the number of eligible devices you purchase. Plan automatically renews until cancelled. Restrictions and other offerterms(opens in new window) apply.",

    "‡ Listed pricing is Maximum Retail Price (inclusive of all taxes).",

    "We use your location to show you delivery options faster. We found your location using your IP address or because you entered it during a previous visit to Apple.",
  ];
  const content = [
    {
      heading: "Shop and Learn",
      values: [
        "Store",
        "Mac",
        "iPad",
        "iPhone",
        "Watch",
        "AirPods",
        "TV & Home",
        "AirTag",
        "Accessories",
        "Gift Cards",
      ],
    },
    {
      heading: "Apple Wallet",
      values: ["Wallet"],
    },
    {
      heading: "Account",
      values: ["Manage Your Apple Account", "Apple Store Account", "iCloudcom"],
    },
    {
      heading: "Entertainment",
      values: [
        "Apple One",
        "Apple TV+",
        "Apple Music",
        "Apple Arcade",
        "Apple Podcasts",
        "Apple Books",
        "App Store",
      ],
    },
    {
      heading: "Apple Store",
      values: [
        "Find a Store",
        "Genius Bar",
        "Today at Apple",
        "Apple Summer Camp",
        "Ways to Buy",
        "Apple Trade In",
        "Recycling Programme",
        "Order Status",
        "Shopping Help",
      ],
    },
    {
      heading: "For Business",
      values: ["Apple and Business"],
    },
    {
      heading: "For Education",
      values: ["Apple and Education", "Shob for Education", "Shop for College"],
    },
    {
      heading: "For Healthcare",
      values: ["Apple in Healthcare", "Health on Apple Watch"],
    },
    {
      heading: "Apple Values",
      values: ["Accessibility", "Environment", "Privacy", "Supply Chain"],
    },
    {
      heading: "About Apple",
      values: [
        "Newsroom",
        "Apple Leadership",
        "Career Opportunities",
        "Investors",
        "Ethics & Compliances",
        "Events",
        "Contact Apple",
      ],
    },
  ];
  return (
    // Disclaimer list
    <div className="bg-[#F5F5F7] pl-[180px] pr-[180px] ">
      <div className="text-[#6C6C6C] text-[12px] leading-relaxed space-y-3 ">
        {disclaimerlist.map(function (items, index) {
          return <p key={index}>{items}</p>;
        })}
      </div>

      <hr className="text-[#6C6C6C] mt-3" />
      {/* Below section */}
      <div className="flex flex-row items-center gap-2">
        <i className="fa-brands fa-apple" style={{ color: "#000000" }}></i>
        <h1>&gt;</h1>
        <h1>Apple Store Online</h1>
      </div>
      {/* List of Headings and values */}
      {/* First Row */}
      {/* First Column */}
      <div className="flex justify-between">
        <div className="flex flex-col text-[14px] mt-2 space-y-1.5">
          <h1 className="font-medium mb-2">{content[0].heading}</h1>
          {content[0].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
          {/* Second column */}
          <h1 className="font-medium mb-2">{content[1].heading}</h1>
          {content[1].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
        </div>
        {/* Second Row */}
        {/* First Column */}
        <div className="flex flex-col text-[14px] mt-2 space-y-1.5">
          <h1 className="font-medium mb-2">{content[2].heading}</h1>
          {content[2].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
          {/* Second Column */}
          <h1 className="font-medium mb-2">{content[3].heading}</h1>
          {content[3].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
        </div>
        {/* Third Row  */}
        {/* First column */}
        <div className="flex flex-col text-[14px] mt-2 space-y-1.5">
          <h1 className="font-medium mb-2">{content[4].heading}</h1>
          {content[4].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
        </div>
        {/* Fourth Row */}
        {/* First Column */}
        <div className="flex flex-col text-[14px] mt-2 space-y-1.5">
          <h1 className="font-medium mb-2">{content[5].heading}</h1>
          {content[5].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
          {/* Second Column */}
          <h1 className="font-medium mb-2">{content[6].heading}</h1>
          {content[6].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
          {/* Third Column */}
          <h1 className="font-medium mb-2">{content[7].heading}</h1>
          {content[7].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
        </div>
        {/* Fifth Row */}
        <div className="flex flex-col text-[14px] mt-2 space-y-1.5">
          <h1 className="font-medium mb-2">{content[8].heading}</h1>
          {content[8].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
          {/* Second Column */}
          <h1 className="font-medium mb-2">{content[9].heading}</h1>
          {content[9].values.map(function (val, i) {
            return (
              <p className="text-[#6C6C6C] " key={i}>
                {val}
              </p>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-[#6C6C6C]">
        More ways to shop: Find an Apple Store or other retailer near you. Or
        call 000800 040 1966.
      </p>
      <hr className="mt-2 mb-4 text-[#6C6C6C]" />
      <div className=" flex text-[#6C6C6C] justify-between">
        <div className="flex space-x-3 mb-4">
          <div>
            <p>Copyright © 2025 Apple Inc. All rights reserved.</p>
          </div>
          <div>
            <ul className="flex space-x-5">
              <li>Privacy Policy | </li>
              <li>Terms of Use | </li>
              <li>Sales Policy | </li>
              <li>Legal | </li>
              <li>Site Map</li>
            </ul>
          </div>
        </div>
        <div>
          <p>India</p>
        </div>
      </div>
    </div>
  );
}
