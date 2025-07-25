import ReactDOM from 'react-dom/client';
import HeaderComponent from './frontend/components/layouts/HeaderComponent';
import AppComponent from './frontend/components/layouts/AppComponent';
import FooterComponent from './frontend/components/layouts/FooterComponent';

const headerElement = document.getElementById('header');
const rootElement = document.getElementById('app');
const footerElement = document.getElementById('footer');

if (headerElement) {
    const root = ReactDOM.createRoot(headerElement);
    root.render(<HeaderComponent />);
}

if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<AppComponent />);
}

if (footerElement) {
    const root = ReactDOM.createRoot(footerElement);
    root.render(<FooterComponent />);
}