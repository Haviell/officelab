import { Button } from "@/components/ui/button";
import heroBanner from "@/assets/hero-banner.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-hero text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBanner})` }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Domine o <span className="text-orange-light">Office</span> com Nossos Guias Completos
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed">
            Ebooks, vídeos e conteúdos especializados para você se tornar um expert em Excel, Word, PowerPoint e muito mais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="bg-white text-gray-dark hover:bg-gray-light font-semibold px-8 py-3 text-lg">
  <a href="#products">Ver Produtos</a>
</Button>

            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;