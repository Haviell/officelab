import { useState } from "react";
import { ChevronLeft, ChevronRight, FileText, Play, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  type: "ebook" | "video" | "guide";
  image: string;
  features: string[];
}

interface ProductCarouselProps {
  onProductClick: (product: Product) => void;
}

const ProductCarousel = ({ onProductClick }: ProductCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const products: Product[] = [
    {
      id: "1",
      title: "Excel Avançado - Guia Completo",
      description: "Domine fórmulas, tabelas dinâmicas e automação no Excel",
      price: 49.90,
      type: "ebook",
      image: "/placeholder.svg",
      features: ["500+ páginas", "Exercícios práticos", "Planilhas de exemplo", "Suporte 30 dias"]
    },
    {
      id: "2",
      title: "PowerPoint Profissional",
      description: "Crie apresentações impactantes e profissionais",
      price: 39.90,
      type: "video",
      image: "/placeholder.svg",
      features: ["10h de vídeo", "Templates exclusivos", "Técnicas de design", "Certificado"]
    },
    {
      id: "3",
      title: "Word para Documentos Corporativos",
      description: "Formatação profissional e produtividade no Word",
      price: 34.90,
      type: "guide",
      image: "/placeholder.svg",
      features: ["Guia ilustrado", "Modelos prontos", "Dicas de formatação", "Atalhos essenciais"]
    },
    {
      id: "4",
      title: "Pacote Office Completo",
      description: "Todos os programas do Office em um só curso",
      price: 89.90,
      type: "ebook",
      image: "/placeholder.svg",
      features: ["Excel + Word + PowerPoint", "1000+ páginas", "Vídeos bônus", "Suporte 60 dias"]
    },
    {
      id: "5",
      title: "Outlook e Produtividade",
      description: "Gerencie emails e organize sua agenda como um profissional",
      price: 29.90,
      type: "video",
      image: "/placeholder.svg",
      features: ["6h de conteúdo", "Técnicas de organização", "Automação de emails", "Templates"]
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "ebook": return <FileText className="h-5 w-5" />;
      case "video": return <Play className="h-5 w-5" />;
      case "guide": return <BookOpen className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "ebook": return "E-book";
      case "video": return "Vídeo";
      case "guide": return "Guia";
      default: return "Produto";
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
  };

  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % products.length;
      visible.push(products[index]);
    }
    return visible;
  };

  return (
    <section id="products" className="py-16 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos Produtos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Escolha entre nossos ebooks, vídeos e guias especializados para dominar o pacote Office
          </p>
        </div>

        <div className="relative">
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="h-12 w-12 rounded-full border-border hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="h-12 w-12 rounded-full border-border hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getVisibleProducts().map((product) => (
              <Card 
                key={product.id} 
                className="hover:shadow-orange transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                onClick={() => onProductClick(product)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {getIcon(product.type)}
                      {getTypeLabel(product.type)}
                    </Badge>
                    <span className="text-2xl font-bold text-primary">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <CardTitle className="text-xl mb-2">{product.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {product.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="text-center mb-4">
                    <div className="text-xs text-muted-foreground">
                      +2.500 clientes satisfeitos ⭐⭐⭐⭐⭐
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-primary hover:shadow-orange">
                    Ver Mais
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center mt-8 gap-2">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? 'bg-primary' : 'bg-border'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;