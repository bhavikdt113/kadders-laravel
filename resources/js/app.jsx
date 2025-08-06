import "./i18n"; // must initialize before using translations
import ReactDOM from "react-dom/client";
import HeaderComponent from "./layouts/HeaderComponent";
import AppComponent from "./layouts/AppComponent";
import FooterComponent from "./layouts/FooterComponent";
import Login from "./backend/auth/Login";

// Mount helpers (you can keep these separate)
const mountIfExists = (el, Component) => {
    if (el) {
        const root = ReactDOM.createRoot(el);
        root.render(<Component />);
    }
};

const headerElement = document.getElementById("header");
const rootElement = document.getElementById("app");
const loginElement = document.getElementById("signin");
const footerElement = document.getElementById("footer");

mountIfExists(headerElement, HeaderComponent);
mountIfExists(rootElement, AppComponent);
mountIfExists(loginElement, Login);
mountIfExists(footerElement, FooterComponent);
