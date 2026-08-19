import Image from "/src/assets/components/Image";
import Info from "/src/assets/components/Info";
import About from "/src/assets/components/About";
import Interests from "/src/assets/components/Interests";
import Footer from "/src/assets/components/Footer";

export default function Card() {
  return (
    <div className="card">
      <Image />
      <Info />
      <About />
      <Interests />
      <Footer />
    </div>
  );
}
