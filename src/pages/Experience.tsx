import Header from "../components/Header";
import Footer from "../components/Footer";
import { Briefcase, Brain } from "lucide-react";

export default function Experience() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20 px-4">
        <div className="container mx-auto max-w-4xl py-16">
          <div className="text-center mb-12">
            <Briefcase className="mx-auto mb-4 text-blue-600" size={48} />
            <h1 className="text-4xl font-bold text-gray-800">Experiência</h1>
          </div>
          <div className="space-y-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border-l-4 border-blue-600">
              <h3 className="text-xl font-semibold text-gray-800">Operador de Sistemas de IA</h3>
              <p className="text-blue-600 mb-2">Altave | Agosto 2025 - O Momento</p>
              <p className="text-gray-600 mb-3">
                Desenvolvo softwares com IA para monitoramento.
              </p>
              <div className="text-sm text-gray-500">
                <strong>Experiências:</strong> Análise de dados, Suporte Técnico, 
                Suporte de Hardware, Machine Learning e IA, Análise de dados gerados por IA,
                Desenvolvimento de Software
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border-l-4 border-green-600">
              <h3 className="text-xl font-semibold text-gray-800">Projetos Acadêmicos</h3>
              <p className="text-green-600 mb-2">Fatec | Agosto 2024 - O Momento</p>
              <p className="text-gray-600 mb-3">
                Desenvolvimento de diversos projetos práticos aplicando conhecimentos 
                de programação, design patterns e boas práticas de desenvolvimento.
              </p>
              <div className="text-sm text-gray-500">
                <strong>Principais conquistas:</strong> Desenvolvimento de Software, 
                Desenvolvimento de sistemas web completos, APIs RESTful e aplicações mobile
              </div>
            </div>

            <div className="text-center mb-12">
                <Brain className="mx-auto mb-4 text-blue-600" size={48} />
                <h1 className="text-4xl font-bold text-gray-800">Formação</h1>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border-l-4 border-purple-600">
              <h3 className="text-xl font-semibold text-gray-800">Desenvolvimento de Software Multiplataforma</h3>
              <p className="text-purple-600 mb-2">Fatec SJS | Agosto 2024 - O Momento</p>
              <p className="text-gray-600 mb-3">
                Desenvolvimento de diversos projetos práticos aplicando conhecimentos 
                de programação, design patterns e boas práticas de desenvolvimento.
              </p>
              <div className="text-sm text-gray-500">
                <strong>Áreas de foco:</strong> Python, Flask, Git/GitHub, Docker, 
                Nodejs, React, Java, Spring, Metodologias Ágeis
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border-l-4 border-orange-600">
              <h3 className="text-xl font-semibold text-gray-800">Desenvolvimento de Sistemas</h3>
              <p className="text-orange-600 mb-2">Etec SJC | Agosto 2023 - Agosto 2024</p>
              <p className="text-gray-600 mb-3">
                Aprendi a introdução ao desenvolvimento de sistemas, conhecendo diversas
                ferramentas e ambientes, lógico de programação e novas linguagens.
              </p>
              <div className="text-sm text-gray-500">
                <strong>Tecnologias estudadas:</strong> HTML, CSS, Bootstrap, JavaScript, PHP, 
                MySQL, React, Nodejs
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}