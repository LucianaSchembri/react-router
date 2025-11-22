import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Header() {
    const navLinks = [
        {
            title: "Home",
            path: "/",
        },
        {
            title: "Chi Siamo",
            path: "/chisiamo",
        },
        {
            title: "Prodotti",
            path: "/prodotti",
        },
    ];
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">Fake Store API</Link>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav">
                        <ul className="navbar-nav">
                            {navLinks.map((link, index) => (
                                <li className="nav-item" key={index}>
                                    <NavLink className="nav-link" aria-current="page" to={link.path}>
                                        {link.title}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    )
}