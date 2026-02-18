import React from 'react';
import { Link } from '@tanstack/react-router';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-myuni-blue text-white py-6 md:py-8 mt-12">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
                <div className="mb-4 md:mb-0">
                    <p>&copy; {currentYear} MyUni. All rights reserved.</p>
                </div>
                <nav>
                    <ul className="flex space-x-4">
                        <li>
                            <Link to="/privacy" className="hover:underline">
                                Privacy Policy
                            </Link>
                        </li>
                        <li>
                            <Link to="/terms" className="hover:underline">
                                Terms of Service
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className="hover:underline">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;
