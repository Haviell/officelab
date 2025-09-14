import { useState } from "react";
import { X, FileText, Play, BookOpen, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "./ProductCarousel";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  if (!isOpen || !product) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case "ebook": return <FileText className="h-6 w-6" />;
      case "video": return <Play className="h-6 w-6" />;
      case "guide": return <BookOpen className="h-6 w-6" />;
      default: return <FileText className="h-6 w-6" />;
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const processOrder = async () => {
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // PIX fixo para todos os produtos
      const pixCode = "00020126330014BR.GOV.BCB.PIX011136992945678520400005303986540510.005802BR5920OFFIELAB TECNOLOGIA6011SAO PAULO62070503***63044D2E";
      
      toast({
        title: "Pedido Confirmado!",
        description: `PIX gerado para ${formData.name}. Após o pagamento, envie o comprovante para nosso WhatsApp. Produto será enviado em até 42h úteis.`,
      });

      // Dados do pedido para processamento
      console.log("Dados do pedido:", {
        product: product.title,
        customer: formData,
        pixCode,
        amount: product.price,
        instructions: "Enviar comprovante para (11) 99999-9999 ou contato@offielab.com"
      });

    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível processar o pedido. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.whatsapp) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive"
      });
      return;
    }

    processOrder();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background rounded-lg shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              {getIcon(product.type)}
            </div>
            <div>
              <Badge variant="secondary" className="mb-2">
                {getTypeLabel(product.type)}
              </Badge>
              <h2 className="text-2xl font-bold text-foreground">{product.title}</h2>
            </div>
          </div>

          <p className="text-muted-foreground mb-6">{product.description}</p>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">O que você vai receber:</h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-primary/5 p-4 rounded-lg mb-6">
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium">Valor:</span>
              <span className="text-3xl font-bold text-primary">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Nome Completo *</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Seu nome completo"
                required
              />
            </div>

            <div>
              <Label htmlFor="email">E-mail *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <Label htmlFor="whatsapp">WhatsApp *</Label>
              <Input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                value={formData.whatsapp}
                onChange={handleInputChange}
                placeholder="(11) 99999-9999"
                required
              />
            </div>

            <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
              <h4 className="font-semibold text-primary mb-2">PIX para Pagamento:</h4>
              <div className="bg-white p-3 rounded border font-mono text-sm break-all">
               4a630439-0021-4ad6-ad58-d43797d03b71
                 </div>
              <p className="text-xs text-muted-foreground mt-2">
                Valor: R$ {product.price.toFixed(2).replace('.', ',')} • Use este PIX para pagamento
              </p>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                ✅ Após o pagamento, envie o comprovante para nosso WhatsApp: (19) 98744-1374<br/>
                ✅ Produto será enviado para seu e-mail em até 42h úteis<br/>
                ✅ Pagamento 100% seguro via PIX<br/>
                ✅ Suporte apenas em horário comercial: Seg-Sex 10h-13h
              </p>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-gradient-primary hover:shadow-orange text-lg py-3"
              disabled={isLoading}
            >
              {isLoading ? "Processando..." : "Confirmar Pedido"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;