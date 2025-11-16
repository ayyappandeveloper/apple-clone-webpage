import { Nav } from "../components/Nav";
import { Header } from "../components/Header";
import { Slider } from "../components/Slider";
import { Lproduct } from "../components/LatestProducts";
import { Footer } from "../components/Footer";
import { Helpishere } from "../components/HelpisHere";
import { QuickLink } from "../components/QuickLinks";
import { Accessories } from "../components/Accessories";
import { LoundAndClear } from "../components/LoudAndClear";
import { Store } from "../components/Store";
import { AppleExperience } from "../components/AppleExperience";
import { SpecialStores } from "../components/SpecialStores";

export function Home() {
  return (
    <>
      <Nav />
      <Header />
      <Slider />
      <Lproduct />
      <Helpishere />
      <Store />
      <Accessories />
      <LoundAndClear />
      <AppleExperience />
      <SpecialStores />
      <QuickLink />
      <Footer />
    </>
  );
}
