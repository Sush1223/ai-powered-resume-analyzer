import React from 'react'
import {Link} from "react-router";

const Navbar = ({ actions }: { actions?: React.ReactNode }) => {
    return (
        <nav className="navbar">
            <Link to="/">
                <p className="text-2xl font-bold text-gradient">RESUMIND</p>
            </Link>
            <div className="flex items-center gap-4">
                <Link to="/upload" className="primary-button w-fit">
                    Upload Resume
                </Link>
                {actions}
            </div>
        </nav>
    )
}
export default Navbar