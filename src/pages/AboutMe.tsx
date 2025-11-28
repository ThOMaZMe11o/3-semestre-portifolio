import Header from "../components/Header";
import Footer from "../components/Footer";
import { User } from "lucide-react";

export default function AboutMe() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20 px-4">
        <div className="container mx-auto max-w-4xl py-16">
          <div className="text-center mb-12">
            <User className="mx-auto mb-4 text-blue-600" size={48} />
            <h1 className="text-4xl font-bold text-gray-800">Sobre Mim</h1>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Minha História</h2>
              <p className="text-gray-600 leading-relaxed">
                Sou um desenvolvedor apaixonado por tecnologia e design. Com experiência em desenvolvimento web,
                foco em criar soluções elegantes e funcionais. Adoro aprender novas tecnologias e enfrentar desafios.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Habilidades</h2>
              <ul className="text-gray-600 space-y-2">
                <li>• React & TypeScript</li>
                <li>• Node.js & Express</li>
                <li>• Tailwind CSS</li>
                <li>• Git & Version Control</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}