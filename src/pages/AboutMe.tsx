import Header from "../components/Header";
import Footer from "../components/Footer";
import { User, Github, Linkedin, Instagram } from "lucide-react";

export default function AboutMe() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20 px-4">
        <div className="container mx-auto max-w-4xl py-16">
          <div className="text-center mb-12">
            <User className="mx-auto mb-4 text-blue-600" size={48} />
            <h1 className="text-4xl font-bold text-gray-800">Sobre Mim</h1>
            <div className="flex justify-center space-x-4 mt-6">
              <a 
                href="https://github.com/ThOMaZMe11o" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Github size={20} />
                <span>GitHub</span>
              </a>
              <a 
                href="https://linkedin.com/in/thomazfeitosa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
              <a 
                href="https://instagram.com/thomaz_mellux" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors"
              >
                <Instagram size={20} />
                <span>Instagram</span>
              </a>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Sobre Mim</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                🚀 Estudante de Programação | Aspirante a Desenvolvedor Front-End | Apaixonado por Tecnologia

                Tenho 19 anos e sou um estudante de programação determinado a construir uma carreira sólida na indústria de tecnologia. Possuo um forte interesse em desenvolvimento Front-End e estou constantemente trabalhando para aprimorar minhas habilidades a fim de enfrentar desafios do mundo real.

                Com uma mentalidade proativa e um forte desejo de aprender, estou sempre explorando novas tecnologias e metodologias para criar soluções eficientes e inovadoras. Valorizo o trabalho em equipe, a comunicação clara e a busca por experiências que promovam o conhecimento e o crescimento profissional.

                Atualmente, estou em busca da minha primeira oportunidade de estágio ou emprego na área de tecnologia, onde possa aplicar meu conhecimento, desenvolver novas habilidades e contribuir para projetos impactantes.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Competências Técnicas</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Conhecimento</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>• JavaScript</li>
                    <li>• TypeScript</li>
                    <li>• React & React Native</li>
                    <li>• Nextjs</li>
                    <li>• Tailwindcss</li>
                    <li>• HTML5 & CSS3</li>
                    <li>• Python</li>
                    <li>• Django</li>
                    <li>• Flask</li>
                    <li>• Selenium</li>
                    <li>• Java</li>
                    <li>• Spring</li>
                    <li>• Nodejs</li>
                    <li>• Express</li>
                    <li>• Git & Github</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}