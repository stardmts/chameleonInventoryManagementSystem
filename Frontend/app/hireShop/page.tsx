import NavBar from "../components/navigationBar";
import Footer from "../components/footer";
import ShopPage from "../components/shopPage";

export default function Home() {
  return (
    <div>
      <header>
        <NavBar />
      </header>
      <div>
        <ShopPage />
      </div>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
