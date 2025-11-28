import Header from "../components/Header";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20 px-4">
        <div className="container mx-auto max-w-4xl py-16">
          <div className="text-center mb-12">
            <Mail className="mx-auto mb-4 text-blue-600" size={48} />
            <h1 className="text-4xl font-bold text-gray-800">Contato</h1>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Entre em Contato</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="text-blue-600 mr-3" size={20} />
                  <span>seuemail@example.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="text-blue-600 mr-3" size={20} />
                  <span>+55 11 99999-9999</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="text-blue-600 mr-3" size={20} />
                  <span>São Paulo, Brasil</span>
                </div>
              </div>
            </div>
            <div>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Nome"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <textarea
                  placeholder="Mensagem"
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}