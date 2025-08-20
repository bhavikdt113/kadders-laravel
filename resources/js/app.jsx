import ReactDOM from "react-dom/client";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import "./i18n"; // i18n init

import HeaderComponent from "./layouts/HeaderComponent";
import AppComponent from "./layouts/AppComponent";
import FooterComponent from "./layouts/FooterComponent";
import Login from "./backend/auth/Login";
import ShopifyServiceComponent from "./layouts/ShopifyServiceComponent";
import WordpressServiceComponent from "./layouts/WordpressServiceComponent";

// Mount helper
const mountIfExists = (el, Component) => {
    if (el) {
        const root = ReactDOM.createRoot(el);
        root.render(
            <>
                <Component />
                <ToastContainer position="top-right" autoClose={4000} />
            </>
        );
    }
};

// Mount points
const headerElement = document.getElementById("header");
const rootElement = document.getElementById("app");
const loginElement = document.getElementById("signin");
const footerElement = document.getElementById("footer");

// Services
const ShopifyServiceElement = document.getElementById("services-shopify");
const WordpressServiceElement = document.getElementById("services-wordpress");

// Mount components
mountIfExists(headerElement, HeaderComponent);
mountIfExists(rootElement, AppComponent);
mountIfExists(loginElement, Login);
mountIfExists(footerElement, FooterComponent);
mountIfExists(ShopifyServiceElement, ShopifyServiceComponent);
mountIfExists(WordpressServiceElement, WordpressServiceComponent);
