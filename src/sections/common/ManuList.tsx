import React from 'react';
import { Link } from 'react-router';
import { useLocation } from 'react-router';
const ManuList: React.FC = () => {
    const pathName: string = useLocation().pathname;
    const isCurrent = (pathArray: string[]): boolean => {
        return pathArray.includes(pathName);
    };
    return (
        <ul className="main-menu__list">
            <li className={`${isCurrent(["/"]) ? 'current' : ''}`}>
                <Link to="/">Home</Link>
            </li>
            <li className={`dropdown ${isCurrent(["/services", "/corporate-legal", "/contract", "/investment-legal", "/digital-legal"]) ? 'current' : ''}`}>
                <a href="#">Services</a>
                <ul>
                    <li><Link to="/services">All Services</Link></li>
                    <li><Link to="/corporate-legal">Corporate Legal Advisory</Link></li>
                    <li><Link to="/contract">Contract Drafting & Review</Link></li>
                    <li><Link to="/investment-legal">Investment Legal Services</Link></li>
                    <li><Link to="/digital-legal">Digital Business Legal</Link></li>
                </ul>
            </li>
            <li className={`${isCurrent(["/clients"]) ? 'current' : ''}`}>
                <Link to="/clients">Clients</Link>
            </li>
            <li className={`${isCurrent(["/events"]) ? 'current' : ''}`}>
                <Link to="/events">Events</Link>
            </li>
            <li className={`dropdown ${isCurrent(["/about", "/contact", "/blog"]) ? 'current' : ''}`}>
                <a href="#">About</a>
                <ul>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/blog">Blog</Link></li>
                </ul>
            </li>
        </ul>
    );
}
export default ManuList;