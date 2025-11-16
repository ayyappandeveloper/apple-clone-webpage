import img1 from "../assets/images/SpecialStore/img1.jpg";

export function SpecialStores() {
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
            <h1 className="text-[14px]  text-gray-400font-semibold ">
              EDUCATION
            </h1>
            <p className="font-semibold text-[28px] mt-2">
              Buy a new Mac or iPad with education savings.
            </p>
          </div>
          <img
            className="rounded-2xl w-full h-full object-cover"
            src={img1}
            alt="Featured accessories"
          />
        </div>
      </div>
    </div>
  );
}
