import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="bg-slate-900 text-white shadow-md">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            
            {/* Logo / Title */}
            <Link to="/" className="hover:opacity-90 transition">
            <h1 className="text-xl md:text-2xl font-bold tracking-wide">
                React Redux Shopping Cart
            </h1>
            </Link>

            {/* Navigation */}
            <ul className="flex items-center gap-6">
            <li>
                <Link
                to="/"
                className="text-sm md:text-base font-medium hover:text-emerald-400 transition"
                >
                Home
                </Link>
            </li>

            <li>
                <Link
                to="/cart"
                className="text-sm md:text-base font-medium hover:text-emerald-400 transition"
                >
                Cart
                </Link>
            </li>
            </ul>

        </nav>
        </header>
    );
}
