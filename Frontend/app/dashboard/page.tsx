import StaffNavBar from "../components/staffNavigationBar";
import Footer from "../components/footer";
import SideBar from "../components/sideBar";
import GroupPage from "../components/groupPage";

export default function HomePage() {
  return (
    <div>
      <StaffNavBar />
      <div className = "flex lg:flex-row flex-col">
        <SideBar />
        <GroupPage />
      </div>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
