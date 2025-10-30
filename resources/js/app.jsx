import ReactDOM from "react-dom/client";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./i18n"; // i18n init

import HeaderComponent from "./layouts/HeaderComponent";
import AppComponent from "./layouts/AppComponent";
import FooterComponent from "./layouts/FooterComponent";
import Login from "./backend/auth/Login";

import ShopifyHeaderComponent from "./layouts/ShopifyHeaderComponent";
import ShopifyServiceComponent from "./layouts/ShopifyServiceComponent";

import WordpressHeaderComponent from "./layouts/WordpressHeaderComponent";
import WordpressServiceComponent from "./layouts/WordpressServiceComponent";

import WoocommerceHeaderComponent from "./layouts/WoocommerceHeaderComponent";
import WoocommerceServiceComponent from "./layouts/WoocommerceServiceComponent";

import PhpHeaderComponent from "./layouts/PhpHeaderComponent";
import PhpServiceComponent from "./layouts/PhpServiceComponent";

import PricingHeaderComponent from "./layouts/PricingHeaderComponent";
import PricingServiceComponent from "./layouts/PricingServiceComponent";

import PrivacyHeaderComponent from "./layouts/PrivacyHeaderComponent";
import PrivacyServiceComponent from "./layouts/PrivacyServiceComponent";
import TermsServiceComponent from "./layouts/TermsServiceComponent";
import TechnologiesComponent from "./layouts/TechnologiesComponent";

import AboutUsComponent from "./layouts/AboutUsComponent";
import ContactUsComponent from "./layouts/ContactUsComponent";
import NotFoundComponent from "./layouts/NotFoundComponent";
import OurWorkComponent from "./layouts/OurWorkComponent";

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
const ShopifyHeaderElement = document.getElementById("shopify-header");
const ShopifyServiceElement = document.getElementById("services-shopify");
const WordpressHeaderElement = document.getElementById("wordpress-header");
const WordpressServiceElement = document.getElementById("services-wordpress");
const WoocommerceHeaderElement = document.getElementById("woocommerce-header");
const WoocommerceServiceElement = document.getElementById(
    "services-woocommerce"
);
const PhpHeaderElement = document.getElementById("php-header");
const PhpServiceElement = document.getElementById("services-php");

// pricing
const PricingHeaderElement = document.getElementById("pricing-header");
const PricingServiceElement = document.getElementById("pricing");

const PrivacyHeaderElement = document.getElementById("common-header");
const PrivacyServiceElement = document.getElementById("privacy");
const TermsServiceElement = document.getElementById("terms");
const TechnologiesElement = document.getElementById("technologies");
const OurWorkElement = document.getElementById("ourwork");

const AboutUsElement = document.getElementById("about_us");
const ContactUsElement = document.getElementById("contact_us");
const NotFoundElement = document.getElementById("notfound");

// Mount components
mountIfExists(headerElement, HeaderComponent);
mountIfExists(rootElement, AppComponent);
mountIfExists(loginElement, Login);
mountIfExists(footerElement, FooterComponent);

// services
mountIfExists(ShopifyHeaderElement, ShopifyHeaderComponent);
mountIfExists(ShopifyServiceElement, ShopifyServiceComponent);
mountIfExists(WordpressHeaderElement, WordpressHeaderComponent);
mountIfExists(WordpressServiceElement, WordpressServiceComponent);
mountIfExists(WoocommerceHeaderElement, WoocommerceHeaderComponent);
mountIfExists(WoocommerceServiceElement, WoocommerceServiceComponent);
mountIfExists(PhpHeaderElement, PhpHeaderComponent);
mountIfExists(PhpServiceElement, PhpServiceComponent);

// pricing
mountIfExists(PricingHeaderElement, PricingHeaderComponent);
mountIfExists(PricingServiceElement, PricingServiceComponent);

mountIfExists(PrivacyHeaderElement, PrivacyHeaderComponent);
mountIfExists(PrivacyServiceElement, PrivacyServiceComponent);
mountIfExists(TermsServiceElement, TermsServiceComponent);
mountIfExists(TechnologiesElement, TechnologiesComponent);
mountIfExists(OurWorkElement, OurWorkComponent);
mountIfExists(AboutUsElement, AboutUsComponent);
mountIfExists(ContactUsElement, ContactUsComponent);
mountIfExists(NotFoundElement, NotFoundComponent);
