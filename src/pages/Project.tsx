import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FolderOpen, ExternalLink, X } from "lucide-react";

interface Project {
  title: string;
  description: string;
  detailedDescription: string;
  contributions?: string;
  features: string[];
  technologies: string[];
  softSkills?: string[];
  image: string;
  github: string;
  demo?: string;
  category: string;
}

export default function Project() {
  const projects = [
    {
      title: "App para gerenciamento de vans",
      description: "Aplicativo móvel para agendamento e gerenciamento de rotas de vans.",
      detailedDescription: "Aplicativo móvel desenvolvido em React Native que permite aos usuários agendar e gerenciar rotas de vans de forma eficiente. O app oferece funcionalidades como seleção de horários, pontos de embarque e desembarque, além de integração com sistemas de pagamento via Abacatepay. Projeto atualmente em fase de desenvolvimento.",
      contributions: "Desenvolvimento do front-end do aplicativo, integração com APIs de geolocalização e sistema de pagamento.",
      features: ["Agendamento de rotas", "Sistema de pagamento integrado", "Geolocalização em tempo real", "Painel administrativo"],
      technologies: ["React Native", "Nodejs", "Abacatepay", "Mongodb"],
      softSkills: ["Resolução de problemas complexos", "Trabalho em equipe", "Gestão de tempo", "Comunicação eficaz"],
      image: "/vanbora.png",
      github: "",
      category: "Fullstack"
    },
    {
      title: "Taskmanager by Debbugers para GSW",
      description: "Sistema de gerenciamento de tarefas com filosofia de permissão aberta.",
      detailedDescription: "Software para controle de equipes Desenvolvimento de uma aplicação web focada na gestão colaborativa e ágil de equipes e projetos. A plataforma adota uma filosofia de 'permissão aberta' (autogestão), eliminando hierarquias rígidas de acesso. O objetivo é maximizar a produtividade e reduzir gargalos burocráticos, permitindo que todos os membros tenham autonomia total.",
      contributions: "Atuei como Product Owner, definindo requisitos, priorizando funcionalidades e coordenando a equipe de desenvolvimento para garantir a entrega dentro do prazo.",
      features: ["Gest\u00e3o colaborativa de tarefas", "Permiss\u00f5es abertas (autogest\u00e3o)", "Anexo de arquivos", "Dashboard em tempo real"],
      technologies: ["React", "ChakraUI", "Java", "Spring", "Mongodb"],
      softSkills: ["Lideran\u00e7a", "Vis\u00e3o estrat\u00e9gica", "Gest\u00e3o", "Tomada de decis\u00e3o", "Comunica\u00e7\u00e3o estrat\u00e9gica"],
      image: "/taskmanager.png",
      github: "https://github.com/debuggersFatec/API-3",
      category: "Product Owner"
    },
    {
      title: "Fincash App de genrenciamento de finanças pessoais",
      description: "Aplicativo web para controle financeiro pessoal com diversas funcionalidades.",
      detailedDescription: "Aplicativo web desenvolvido em React e TailwindCSS que oferece uma solução completa para o gerenciamento de finanças pessoais. O Fincash permite aos usuários controlar suas receitas e despesas, visualizar gráficos interativos, categorizar transações automaticamente e gerar relatórios financeiros detalhados. O back-end é construído com Nodejs, Express e Mongodb, garantindo uma experiência rápida e segura.",
      contributions: "Desenvolvimento do front-end e back-end, implementação de funcionalidades de categorização automática e geração de relatórios.",
      features: ["Controle de receitas e despesas", "Gráficos interativos", "Categorização automática", "Relatórios financeiros"],
      technologies: ["React", "TailwindCSS", "Nodejs", "Express", "Mongodb"],
      softSkills: ["Vis\u00e3o estrat\u00e9gica", "Resolu\u00e7\u00e3o de problemas complexos", "Comunica\u00e7\u00e3o t\u00e9cnica", "Adaptabilidade"],
      image: "/fincash.png",
      github: "https://github.com/NEW-FINCASH",
      category: "Fullstack"
    }
  ];

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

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
              <div 
                key={index} 
                onClick={() => openModal(project)}
                className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer transform hover:scale-105 relative pb-12"
              >
                <div className="relative">
                  <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                  <div className="absolute top-3 right-3">
                    <span className="bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 pb-2">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-3 text-sm leading-relaxed">{project.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Tecnologias:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 text-center py-3 bg-gradient-to-t from-white to-transparent">
                  <span className="text-blue-600 text-sm font-medium">Clique para ver detalhes</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50 p-4"
          style={{ backdropFilter: 'blur(8px)', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        >
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">{selectedProject.title}</h2>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              
              <div className="mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {selectedProject.category}
                </span>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Sobre o Projeto</h3>
                <p className="text-gray-600 leading-relaxed">{selectedProject.detailedDescription}</p>
              </div>
              
              {selectedProject.contributions && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Contribuições Pessoais</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedProject.contributions}</p>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Funcionalidades</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedProject.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Tecnologias Utilizadas</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, index) => (
                    <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {selectedProject.softSkills && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Soft Skills Desenvolvidas</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.softSkills.map((skill, index) => (
                      <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedProject.github && (
                <div>
                  <a 
                    href={selectedProject.github} 
                    className="flex items-center justify-center bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Ver no GitHub
                  </a>
                </div>
              )}
              
              {!selectedProject.github && (
                <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-yellow-800 text-sm">
                    🚧 Projeto em desenvolvimento - Código será disponibilizado em breve
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </div>
  );
}