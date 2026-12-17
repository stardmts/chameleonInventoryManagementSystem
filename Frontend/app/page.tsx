import NavBar from "./components/navigationBar";
import Footer from "./components/footer";
import HomePage from "./components/homePage";

export default function Home() {
  return (
    <div>
      <NavBar />
      <div>
        <HomePage />
      </div>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
