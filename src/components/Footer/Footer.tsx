import { Coffee } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
      <div className="container mx-auto px-4">
        {/* Informações da OAB */}
        <div className="text-center mb-6">
          <p className="text-sm text-gray-400">
            OAB/SP 123.456 | OAB/RJ 789.012
          </p>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} - Todos os direitos reservados
          </p>
          <p className="text-sm mt-2">
            Desenvolvido por{" "}
            <a
              href="https://github.com/eracksonsouza"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors duration-300 font-medium"
            >
              Erackson Souza 
              <Coffee className="inline-block w-4 h-4 ml-1 mb-0.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
