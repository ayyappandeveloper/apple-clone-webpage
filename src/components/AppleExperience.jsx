import img1 from "../assets/images/Experience/img1.jpg";
import img2 from "../assets/images/Experience/img2.jpg";
import img3 from "../assets/images/Experience/img3.jpg";
import img4 from "../assets/images/Experience/img4.jpg";
import img5 from "../assets/images/Experience/img5.jpg";
import img6 from "../assets/images/Experience/img6.jpg";
export function AppleExperience() {
  return (
    <>
      <div className="bg-[#F5F5F7] pb-15">
        <h1 className="text-3xl ml-15 font-bold pb-6">
          Loud and clear.
          <span className="text-gray-500 text-2xl block">
            Unparalleled choices for rich, high-quality sound.
          </span>
        </h1>
        {/* Container */}
        <div className="overflow-x-scroll overflow-y-hidden no-scrollbar">
          <div className="flex flex-row gap-4 pl-15 pr-15">
            {/* First image */}
            <div className="relative rounded-2xl min-w-[480px] h-[500px] shadow-2xl transform transition-transform duration-300 hover:scale-104">
              <img
                className="w-full h-full rounded-2xl object-cover"
                src={img1}
                alt="Apple Intelligence"
              />
              <div className="absolute top-0 left-0 p-6">
                <h1 className="text-[28px] text-red-400 font-bold">
                  Apple Intelligence.
                </h1>
                <p className="text-[28px] font-bold">
                  write, express yourself and get things done effortlessly.
                </p>
              </div>
            </div>
            {/* Second image */}
            <div className="relative rounded-2xl min-w-[480px] h-[500px] shadow-2xl transform transition-transform duration-300 hover:scale-104">
              <img
                className="w-full h-full rounded-2xl object-cover"
                src={img2}
                alt="Apple Intelligence"
              />
              <div className="absolute top-0 left-0 p-6">
                <h1 className="text-[12px] text-gray-400 font-bold ">
                  CONTINUITY.
                </h1>
                <p className="text-[28px] font-bold">
                  Powerfull alone.Superpowered together.
                </p>
              </div>
            </div>
            {/* Third image */}
            <div className="relative rounded-2xl min-w-[480px] h-[500px] shadow-2xl transform transition-transform duration-300 hover:scale-104">
              <img
                className="w-full h-full rounded-2xl object-cover"
                src={img3}
                alt="Apple Intelligence"
              />
              <div className="absolute top-0 left-0 p-6">
                <h1 className="text-[10px] text-gray-400 font-bold">
                  APPLE STORE APP
                </h1>
                <p className="text-[28px] font-bold">
                  Let them know it's on the way.
                </p>
                <p>
                  Send a digital gift message easy to schedule fun to give and
                  fun to get.{" "}
                </p>
              </div>
            </div>
            {/* Fourth image */}
            <div className="relative rounded-2xl min-w-[480px] h-[500px] shadow-2xl transform transition-transform duration-300 hover:scale-104">
              <img
                className="w-full h-full rounded-2xl object-cover"
                src={img4}
                alt="Apple Intelligence"
              />
              <div className="absolute top-0 left-0 p-6">
                <h1 className="text-[28px]  font-bold">
                  Four Apple services. One easy subscritption
                </h1>
              </div>
            </div>
            {/* Fifth image */}
            <div className="relative rounded-2xl min-w-[480px] h-[500px] shadow-2xl transform transition-transform duration-300 hover:scale-104">
              <img
                className="w-full h-full rounded-2xl object-cover"
                src={img5}
                alt="Apple Intelligence"
              />
              <div className="absolute top-0 left-0 p-6">
                <h1 className="text-[28px]  font-bold">
                  We've got you covered.
                </h1>
                <p>
                  Apple Care+ noe comes with unlimited repairs for accidental
                  damage protection.
                </p>
              </div>
            </div>
            {/* Sixth image */}
            <div className="relative rounded-2xl min-w-[480px] h-[500px] shadow-2xl transform transition-transform duration-300 hover:scale-104">
              <img
                className="w-full h-full rounded-2xl object-cover"
                src={img6}
                alt="Apple Intelligence"
              />
              <div className="absolute top-0 left-0 p-6">
                <h1 className="text-[20px] text-gray-400 font-bold">Home</h1>
                <p className="text-[28px]">
                  See how one app can control your entire home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
