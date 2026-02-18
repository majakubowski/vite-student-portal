import { Link } from "@tanstack/react-router";

export default function Logo() {
    return (
        <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold">
                <span className="text-myuni-red">My</span>
                <span className="text-myuni-blue">Uni</span>
            </span>
        </Link>
    );
}
