import { CheckCircle, Users, Award, Clock } from "lucide-react";

const About = () => {
  const stats = [
    { icon: <Users className="h-8 w-8" />, number: "5000+", label: "Clientes Satisfeitos" },
    { icon: <Award className="h-8 w-8" />, number: "50+", label: "Produtos Disponíveis" },
    { icon: <Clock className="h-8 w-8" />, number: "24h", label: "Suporte Disponível" },
    { icon: <CheckCircle className="h-8 w-8" />, number: "98%", label: "Taxa de Satisfação" },
  ];

  const benefits = [
    "Conteúdo atualizado e de qualidade",
    "Metodologia prática e didática", 
    "Suporte especializado",
    "Entrega rápida por e-mail",
    "Garantia de satisfação",
    "Preços acessíveis"
  ];

  return (
    <section id="about" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Sobre a OfficeLab
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Somos especialistas em treinamentos do pacote Microsoft Office, oferecendo 
            conteúdo de qualidade para profissionais que querem se destacar no mercado.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Por que escolher a OfficeLab?
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-primary p-8 rounded-lg text-white">
            <h3 className="text-2xl font-bold mb-4">Nossa Missão</h3>
            <p className="text-lg leading-relaxed mb-4">
              Democratizar o acesso ao conhecimento em tecnologia, oferecendo 
              treinamentos práticos e acessíveis para que qualquer pessoa possa 
              dominar as ferramentas do Microsoft Office.
            </p>
            <p className="text-lg leading-relaxed">
              Acreditamos que o conhecimento é a chave para o crescimento 
              profissional e pessoal de cada indivíduo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;