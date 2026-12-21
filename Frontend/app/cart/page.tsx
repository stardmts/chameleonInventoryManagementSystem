import NavBar from "../components/navigationBar";
import Footer from "../components/footer";
import Cart from "../components/cartPage";

export default function Home() {
  return (
    <div>
      <NavBar />
      <div>
        <Cart />
      </div>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}