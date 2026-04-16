import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { Provider, useDispatch } from "react-redux";
import { useEffect } from "react";
import Home from "./components/Home";
import LandingPage from "./components/auth/LandingPage";
import { LoginPage } from "./components/auth/LoginPage";
import { SignupPage } from "./components/auth/SignupPage";
import AdminPanel from "./components/Admin";
import PrivateRoute from "./redux/budget_assist/privateRoute";
import store from "./redux/store";
import { checkSessionThunk } from "./redux/auth/loginThunk";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkSessionThunk());
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        <Route path="" element={<LandingPage />} />
        <Route path="login/" element={<LoginPage />} />
        <Route path="home/" element={<Home />} />
        <Route path="signup/" element={<SignupPage />} />
        <Route
          path="kdtk/admin/"
          element={
            <PrivateRoute>
              <AdminPanel />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default () => (
  <Provider store={store}>
    <App />
  </Provider>
);
