import BrandCarousel from "./BrandCarousel";
import Standouts from "./Standouts";
import StandoutBrands from "./StandoutBrands";
import NewsletterForm from "./NewsletterForm";
function Homepage() {
  return (
    <main id="main">
      <BrandCarousel />
      <br />
      <Standouts />
      <StandoutBrands />
      <NewsletterForm />
    </main>
  );
}

export default Homepage;
