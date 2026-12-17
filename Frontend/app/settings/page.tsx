import StaffNavBar from "../components/staffNavigationBar";
import Footer from "../components/footer";
import SideBar from "../components/sideBar";
import UserSettings from "../components/userSettings";

export default function SettingsPage() {
  return (
    <div>
      <StaffNavBar />
      <div className = "flex lg:flex-row flex-col">
        <SideBar />
        <UserSettings />
      </div>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
