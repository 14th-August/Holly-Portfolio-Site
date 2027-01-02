import Philosophy from "../components/ui/Philosophy";
import AboutMe from "../components/ui/AboutMe";
import Services from "../components/ui/Services";
import PastEvents from "../components/ui/PastEvents";
import InstagramFeed from "../components/ui/InstagramFeed";
import Footer from "../components/ui/Footer";
import { site } from "../utils/site";

export default function Home() {
  return (
    <div className="bridal-paper relative isolate">
      {/* Main heading for screen readers and search engines; not visible */}
      <h1 className="sr-only">{`${site.name}, ${site.role}`}</h1>
      <Philosophy />
      <AboutMe />
      <Services />
      <PastEvents />
      <InstagramFeed />
      <Footer />
    </div>
  );
}
