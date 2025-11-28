import Header from "../components/Header";
import Footer from "../components/Footer";
import { Briefcase } from "lucide-react";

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
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800">Desenvolvedor Full Stack</h3>
              <p className="text-blue-600 mb-2">Empresa XYZ | 2023 - Presente</p>
              <p className="text-gray-600">
                Desenvolvimento de aplicações web usando React, Node.js e bancos de dados SQL.
                Colaboração em equipe ágil, implementação de novas funcionalidades e manutenção de código legado.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800">Estagiário de Desenvolvimento</h3>
              <p className="text-blue-600 mb-2">Empresa ABC | 2022 - 2023</p>
              <p className="text-gray-600">
                Aprendizado de tecnologias front-end e back-end, participação em projetos de pequeno porte,
                e suporte ao time de desenvolvimento.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}