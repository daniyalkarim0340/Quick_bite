import { Outlet } from "react-router";
import Header from "../UI/Header";
import Footer from "../UI/Footer";
import FoodBotWidget from "../../pages/ai.chatbot";


const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="shrink-0">
        <Header />
      </div>
      <main className="flex-1">
        <Outlet />
      </main>
      <div className="shrink-0">
        <Footer />
      </div>
      
      {/* Floating global chatbot widget */}
      <FoodBotWidget/>
    </div>
  );
};

export default Layout;