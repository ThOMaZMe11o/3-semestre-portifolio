import { Link } from "react-router-dom";
import { Home, User, Briefcase, FolderOpen } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-10">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-xl font-bold text-gray-800">Portifolio</div>
        <ul className="flex space-x-6">
          <li>
            <Link to="/" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
              <Home size={18} />
              <span>Home</span>
            </Link>
          </li>
          <li>
            <Link to="/about" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
              <User size={18} />
              <span>About</span>
            </Link>
          </li>
          <li>
            <Link to="/experience" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
              <Briefcase size={18} />
              <span>Experience</span>
            </Link>
          </li>
          <li>
            <Link to="/projects" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
              <FolderOpen size={18} />
              <span>Projects</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}