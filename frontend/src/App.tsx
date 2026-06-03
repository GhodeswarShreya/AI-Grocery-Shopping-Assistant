import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import HomePage
from "./pages/HomePage";

import OrdersPage
from "./pages/OrdersPage";

import ProfilePage
from "./pages/ProfilePage";

import CheckoutPage
from "./pages/CheckoutPage";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/orders"
          element={<OrdersPage />}
        />

        <Route
          path="/profile"
          element={<ProfilePage />}
        />

        <Route
          path="/checkout"
          element={<CheckoutPage />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;