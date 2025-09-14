import { Mail, Phone, Clock, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  const socialLinks = [
   
    { icon: <Instagram className="h-5 w-5" />, href: "https://www.instagram.com/officelab.ofc?igsh=MTRzNm0waG1wOG94Nw==", label: "Instagram" },
  ];

  const quickLinks = [
    { label: "Início", href: "#home" },
    { label: "Produtos", href: "#products" },
    { label: "Sobre", href: "#about" },
    { label: "Contato", href: "#contact" },
  ];

  const legalLinks = [
    { label: "Política de Cookies", href: "#" },
    { label: "Termos de Uso", href: "#" },
    { label: "Política de Privacidade", href: "#" },
  ];

  return (
    <footer className="bg-gray-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Informações da Empresa */}
          <div>
            <h3 className="text-xl font-bold mb-4">OffieLab</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Especialistas em treinamentos do Microsoft Office. 
              Oferecemos ebooks, vídeos e guias para você dominar 
              as ferramentas mais utilizadas no mercado.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="p-2 bg-gray/20 hover:bg-primary transition-colors rounded-lg"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-gray-300">(19) 98744-1374</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-gray-300">OfficeLab.ofc@gmail.com</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div className="text-gray-300">
                  <p>Segunda a Sexta</p>
                  <p>10h às 13h</p>
                </div>
              </div>
            </div>
          </div>

          {/* Links Legais */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Informações Legais</h3>
            <ul className="space-y-2">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray/30 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm mb-4 md:mb-0">
              &copy; 2025 OfficeLab. Todos os direitos reservados.
            </p>
            <p className="text-gray-300 text-sm">
              Desenvolvido por <span className="text-primary font-semibold">G-Company</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;