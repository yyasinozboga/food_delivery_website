import React from "react";
import { Routes, Route, BrowserRouter } from "react-router";
import HomePage from "./pages/homePage";
import LoginPage from "./pages/loginPage";
import Layout from "./components/layout";
import SignupPage from "./pages/signupPage";
import MapPage from "./pages/mapPage";
import PartnerRegisterPage from "./pages/partnerRegisterPage";
import AccountPage from "./pages/accountPage";
import PartnerPage from "./pages/partnerPage";
import PartnerLoginPage from "./pages/partnerLoginPage";
import RestaurantDetailPage from "./pages/restaurantDetail";

const App = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/register" element={<SignupPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/auth/partner" element={<PartnerRegisterPage />} />
          <Route path="/auth/partner/login" element={<PartnerLoginPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/partner" element={<PartnerPage />} />
          <Route
            path="/restaurants/:restaurant_name"
            element={<RestaurantDetailPage />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
