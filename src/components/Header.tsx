import logo from '../assets/investment-calculator-logo.png';
function Header() {
    return (
        <header id="header">
            <img src={logo} alt="Investment calculator logo" />
            <h2>Investment calculator</h2>
        </header>
    );
}

export { Header };
