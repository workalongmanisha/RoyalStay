import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import SearchForm from "../../components/SearchForm/SearchForm";
import HotDeals from "../../components/HotDeals/HotDeals";
import Footer from "../../components/Footer/Footer";
import PopularDestinations from "../../components/PopularDestinations/PopularDestinations";
import BestTime from "../../components/BestTime/BestTime";

function Home() {
  return (
    <>
   <Header />

<Hero />

<SearchForm />

<HotDeals />
<BestTime/>

<PopularDestinations />

<Footer />
    </>
  );
}

export default Home;