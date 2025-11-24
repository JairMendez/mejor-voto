import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Vote } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ModeToggle } from "@/components/ModeToggle";

const Confirmacion = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="bg-white dark:bg-slate-950 border-b border-border/40">
        <div className="container mx-auto max-w-6xl px-4 py-4 flex items-center gap-3">
          <img 
              src="/votodigital-logo.png" 
              alt="VotoDigital Logo" 
              className="h-12 w-auto object-contain" 
            />
        </div>
        <div className="absolute right-4 top-4">
          <ModeToggle />
        </div>
      </nav>
      
      <div className="flex items-center justify-center px-4 min-h-[calc(100vh-73px)]">
      <Card className="w-full max-w-md shadow-elevated">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 inline-flex p-4 bg-accent/10 rounded-full">
            <CheckCircle2 className="h-16 w-16 text-accent" />
          </div>
          <CardTitle className="text-3xl">¡Voto Registrado!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <p className="text-muted-foreground text-lg">
            Tu voto ha sido registrado de forma segura y anónima.
          </p>
          <p className="text-sm text-muted-foreground">
            Gracias por participar en el proceso democrático. Tu voto es importante
            para el futuro de nuestro país.
          </p>
          <div className="pt-4">
            <Button
              size="lg"
              onClick={() => navigate("/")}
              className="w-full"
            >
              Volver al Inicio
            </Button>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default Confirmacion;
