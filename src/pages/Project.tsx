import Header from "../components/Header";
import Footer from "../components/Footer";
import { FolderOpen, ExternalLink } from "lucide-react";

export default function Project() {
  const projects = [
    {
      title: "E-commerce Platform",
      description: "Uma plataforma de e-commerce completa com React e Node.js.",
      image: "https://via.placeholder.com/300x200?text=E-commerce",
      link: "#"
    },
    {
      title: "Task Manager App",
      description: "Aplicativo de gerenciamento de tarefas com interface intuitiva.",
      image: "https://via.placeholder.com/300x200?text=Task+Manager",
      link: "#"
    },
    {
      title: "Portfolio Website",
      description: "Site de portfólio responsivo usando Tailwind CSS.",
      image: "https://via.placeholder.com/300x200?text=Portfolio",
      link: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Dashboard interativo para previsão do tempo com APIs externas.",
      image: "https://via.placeholder.com/300x200?text=Weather",
      link: "#"
    },
    {
      title: "Blog CMS",
      description: "Sistema de gerenciamento de conteúdo para blogs pessoais.",
      image: "https://via.placeholder.com/300x200?text=Blog+CMS",
      link: "#"
    },
    {
      title: "Social Media Clone",
      description: "Clone de rede social com funcionalidades básicas de postagem.",
      image: "https://via.placeholder.com/300x200?text=Social+Media",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20 px-4">
        <div className="container mx-auto max-w-4xl py-16">
          <div className="text-center mb-12">
            <FolderOpen className="mx-auto mb-4 text-blue-600" size={48} />
            <h1 className="text-4xl font-bold text-gray-800">Projetos</h1>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <a href={project.link} className="flex items-center text-blue-600 hover:text-blue-800">
                    <ExternalLink size={16} className="mr-1" />
                    Ver Projeto
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}