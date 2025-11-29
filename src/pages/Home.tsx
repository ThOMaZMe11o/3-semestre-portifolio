import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="text-center px-4">
            <div className="mb-6">
              <img 
                src="/foto.jpg" 
                alt="Thomas Mello" 
                className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-lg object-cover"
              />
            </div>
            <h1 className="text-5xl font-bold text-gray-800 mb-4">Thomaz Feitosa de Mello</h1>
            <p className="text-xl text-gray-600 mb-4">Estudante de Desenvolvimento de Software Multiplataforma</p>
            <p className="text-lg text-gray-500 mb-8">3º Semestre | Fatec São José Dos Campos</p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors">
              <a href="/projects">Ver Meus Trabalhos</a>
            </button>
          </div>
        </section>
        <section className="py-16 px-4">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-semibold text-gray-800 mb-8">Bem-vindo ao Meu Portfólio</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Aqui você encontrará meus projetos, experiências e um pouco sobre mim. Explore e conheça meu trabalho.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}