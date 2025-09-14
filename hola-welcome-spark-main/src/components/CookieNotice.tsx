import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Cookie } from "lucide-react";

const CookieNotice = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieAccepted = localStorage.getItem("cookieAccepted");
    if (!cookieAccepted) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookieAccepted", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 bg-background border border-border rounded-lg shadow-lg p-4 max-w-md mx-auto">
      <div className="flex items-start gap-3">
        <Cookie className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">Cookies</h3>
          <p className="text-sm text-muted-foreground mb-3">
            Utilizamos cookies para melhorar sua experiência e processar pagamentos via PIX com segurança.
          </p>
          <div className="flex gap-2">
            <Button 
              onClick={acceptCookies}
              className="bg-gradient-primary hover:shadow-orange text-sm"
              size="sm"
            >
              Aceitar
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsVisible(false)}
              size="sm"
            >
              Fechar
            </Button>
          </div>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default CookieNotice;