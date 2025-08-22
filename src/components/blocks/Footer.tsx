'use client'

import Link from 'next/link'

export function Footer() {
  const footerSections = [
    {
      title: "Empresa",
      links: [
        { name: "Sobre Nós", href: "/quem-somos" },
        { name: "Contato", href: "/contato" },
        { name: "Carreiras", href: "/carreiras" },
      ]
    },
    {
      title: "Soluções",
      links: [
        { name: "PaperCut", href: "/solucoes/papercut" },
        { name: "MegaGED", href: "/solucoes/megaged" },
        { name: "KPAX", href: "/solucoes/kpax" },
        { name: "Wiki Alphabet", href: "/solucoes/wiki-alphabet" },
      ]
    },
    {
      title: "Setores",
      links: [
        { name: "Educação", href: "/setores/educacao" },
        { name: "Saúde", href: "/setores/saude" },
        { name: "Jurídico", href: "/setores/juridico" },
        { name: "Indústria", href: "/setores/industria" },
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-primary-blue mb-4">KSC</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Katun Solution Center - Expertise, tecnologia e inteligência a favor da transformação digital.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary-blue transition-colors">
                <span className="text-2xl">📧</span>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary-blue transition-colors">
                <span className="text-2xl">📱</span>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary-blue transition-colors">
                <span className="text-2xl">🌐</span>
              </a>
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-primary-blue transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-gray-300">
                <p>📧 contato@ksc.com.br</p>
                <p>📱 +55 (11) 9999-9999</p>
                <p>💬 WhatsApp: +55 (11) 9999-9999</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Endereço</h4>
              <p className="text-gray-300">
                São Paulo, SP - Brasil<br />
                CEP: 00000-000
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 KSC - Katun Solution Center. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
