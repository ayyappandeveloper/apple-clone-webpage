import first from "../assets/images/HelpisHere/first.jpg";
import second from "../assets/images/HelpisHere/second.jpg";
import third from "../assets/images/HelpisHere/third.jpg";
import fourth from "../assets/images/HelpisHere/fourth.jpg";
import fifth from "../assets/images/HelpisHere/fifth.jpg";
import sixth from "../assets/images/HelpisHere/sixth.jpg";
import seventh from "../assets/images/HelpisHere/seventh.jpg";

export function Helpishere() {
  return (
    <div className="bg-[#F5F5F7]">
      <h1 className="text-3xl px-19 font-bold pb-2">
        Help is here.
        <span className="text-gray-500 text-2x-1">
          Whenever and however you need it
        </span>
      </h1>

      <div className="flex flex-nowrap overflow-auto scroll-smooth no-scrollbar gap-5 p-2 ">
        {/* First image */}
        <div className="relative  flex-none p-0 transform transition-transform duration-300 hover:scale-104">
          <div className="absolute p-[30px]">
            <h1 className="text-[28px] font-semibold">
              Shop with a Specialist over video.
            </h1>
            <p className="text-[17px]">
              Choose your next device in a guided, one-way video session.
            </p>
          </div>
          <img className="w-[480px] h-[500px] rounded-3xl " src={first} />
        </div>
        {/* Second image */}
        <div className="relative flex-none transform transition-transform duration-300 hover:scale-104">
          <div className="absolute p-[30px]">
            <p className="text-[14px]">APPLE SPECALIST</p>
            <h1 className="text-[28px] font-semibold">
              Shop one on one with a Specialist online.
            </h1>
          </div>
          <img className="w-[480px] h-[500px] rounded-3xl " src={second} />
        </div>
        {/* Third image */}
        <div className="relative flex-none transform transition-transform duration-300 hover:scale-104">
          <div className="absolute p-[30px]">
            <p className="text-[14px]">TODAY AT APPLE</p>
            <h1 className="text-[28px] font-semibold">
              Explore Apple Intelligence
            </h1>
            <p>
              Come and try it for Yourself in a free session at the Apple Store.
            </p>
          </div>
          <img className="w-[480px] h-[500px] rounded-3xl " src={third} />
        </div>
        {/* Fourth image */}
        <div className="relative flex-none transform transition-transform duration-300 hover:scale-104">
          <div className="absolute p-[30px]">
            <p className="text-[14px]">TODAY AT APPLE</p>
            <h1 className="text-[28px] font-semibold">
              Join free session at your Apple Store
            </h1>
            <p>
              Learn about the latest features and how to go further with your
              Apple devices.
            </p>
          </div>
          <img className="w-[480px] h-[500px] rounded-3xl " src={fourth} />
        </div>
        {/* Fifth image */}
        <div className="relative flex-none transform transition-transform duration-300 hover:scale-104">
          <div className="absolute p-[30px]">
            <p className="text-[14px] text-gray-500 ">SMALL BUSINESS</p>
            <h1 className="text-[28px] text-white font-semibold">
              From enterprise to small business, we'll work with you.
            </h1>
          </div>
          <img className="w-[480px] h-[500px] rounded-3xl " src={fifth} />
        </div>
        {/* Sixth image */}
        <div className="relative flex-none transform transition-transform duration-300 hover:scale-104">
          <div className="absolute p-[30px]">
            <p className="text-[14px] text-gray-500 ">PERSONAL SETUP</p>
            <h1 className="text-[28px] font-semibold">
              Set up your new device with help from a specalist.
            </h1>
            <p>
              Let us guide you through data transfer, the latest features and
              more, in a online,one-to-one session.
            </p>
          </div>
          <img className="w-[480px] h-[500px] rounded-3xl " src={sixth} />
        </div>
        {/* Seventh image */}
        <div className="relative flex-none transform transition-transform duration-300 hover:scale-104">
          <div className="absolute p-[30px]">
            <p className="text-[14px] text-gray-500 ">WATCH AND LEARN</p>
            <h1 className="text-[28px]  font-semibold">
              Need support? Our teams are here for you.
            </h1>
          </div>
          <div className="absolute bottom-0 rounded-b-2xl w-full bg-white p-7 m-0">
            <p>Get a quick overview of the Apple Support App in this video</p>
          </div>
          <img
            className="w-[480px] h-[500px] object-cover  rounded-3xl "
            src={seventh}
          />
        </div>
      </div>
    </div>
  );
}
