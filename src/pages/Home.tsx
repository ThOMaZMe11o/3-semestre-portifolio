import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="text-center px-4">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">Olá, eu sou [Seu Nome]</h1>
            <p className="text-xl text-gray-600 mb-8">Desenvolvedor Full Stack | Criador de Experiências Digitais</p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors">
              Ver Meus Trabalhos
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