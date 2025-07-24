import ReactDOM from 'react-dom/client';
import HeaderComponent from './frontend/components/layouts/HeaderComponent';
import TopmenuComponent from './frontend/components/layouts/TopmenuComponent';
import AppComponent from './frontend/components/layouts/AppComponent';
import FooterComponent from './frontend/components/layouts/FooterComponent';

const headerElement = document.getElementById('header');
const topmenuElement = document.getElementById('topmenu');
const rootElement = document.getElementById('app');
const footerElement = document.getElementById('footer');

if (headerElement) {
    const root = ReactDOM.createRoot(headerElement);
    root.render(<HeaderComponent />);
}

if (topmenuElement) {
    const root = ReactDOM.createRoot(topmenuElement);
    root.render(<TopmenuComponent />);
}

if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<AppComponent />);
}

if (footerElement) {
    const root = ReactDOM.createRoot(footerElement);
    root.render(<FooterComponent />);
}