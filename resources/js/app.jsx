import "./i18n"; // must initialize before using translations
import React from "react";
import ReactDOM from "react-dom/client";
import { useTranslation } from "react-i18next";

import HeaderComponent from "./frontend/components/layouts/HeaderComponent";
import AppComponent from "./frontend/components/layouts/AppComponent";
import FooterComponent from "./frontend/components/layouts/FooterComponent";

// Mount helpers (you can keep these separate)
const mountIfExists = (el, Component) => {
    if (el) {
        const root = ReactDOM.createRoot(el);
        root.render(<Component />);
    }
};

const headerElement = document.getElementById("header");
const rootElement = document.getElementById("app");
const footerElement = document.getElementById("footer");

mountIfExists(headerElement, HeaderComponent);
mountIfExists(rootElement, AppComponent);
mountIfExists(footerElement, FooterComponent);
