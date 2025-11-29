import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-8 mt-16">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://github.com/ThOMaZMe11o" className="text-gray-600 hover:text-blue-600 transition-colors">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/thomazfeitosa/" className="text-gray-600 hover:text-blue-600 transition-colors">
            <Linkedin size={24} />
          </a>
          <a href="mailto:thomazmello1912@gmail.com" className="text-gray-600 hover:text-blue-600 transition-colors">
            <Mail size={24} />
          </a>
        </div>
        <p className="text-gray-500">&copy; 2025 Thomas Mello. Portfólio Acadêmico - Fatec.</p>
      </div>
    </footer>
  );
}