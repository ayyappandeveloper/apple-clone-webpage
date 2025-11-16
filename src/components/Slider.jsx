import Mac from "../assets/images/Mac.png";
import iPhone from "../assets/images/iPhone.png";
import iPad from "../assets/images/iPad.png";
import Applewatch from "../assets/images/Applewatch.png";
import Airpods from "../assets/images/Airpods.png";
import Airtag from "../assets/images/Airtag.png";
import Appletv4k from "../assets/images/Appletv4k.png";
import Homepod from "../assets/images/Homepod.png";
import Accessories from "../assets/images/Accessories.png";

const slider = [
  { name: "Mac", source: Mac },
  { name: "iPhone", source: iPhone },
  { name: "iPad", source: iPad },
  { name: "Apple Watch", source: Applewatch },
  { name: "Air pods", source: Airpods },
  { name: "Air Tag", source: Airtag },
  { name: "Apple TV 4K", source: Appletv4k },
  { name: "HomePod", source: Homepod },
  { name: "Accessories", source: Accessories },
];

export function Slider() {
  return (
    <>
      <div className="flex p-4 justify-center gap-5 bg-[#F5F5F7] pb-[62px] ">
        {slider.map(function (items, index) {
          return (
            <div className="text-center" key={index}>
              <img className="w-32 h-[78px]" src={items.source}></img>
              <a className=" inline-block m-3 font-bold" href="#">
                {items.name}
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
}
