import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldCheck, Vote } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ModeToggle } from "@/components/ModeToggle";

const Verificacion = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    dni: "",
    nombre: "",
    fechaNacimiento: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.dni || !formData.nombre || !formData.fechaNacimiento) {
      toast({
        variant: "destructive",
        title: "Campos incompletos",
        description: "Por favor, completa todos los campos antes de continuar.",  
      });
      return;
    }

    if (formData.dni.length !== 8) {
      toast({
        variant: "destructive",
        title: "DNI inválido",
        description: "El número de DNI debe tener 8 dígitos.",  
      });
      return;
    }

    // Simulación de verificación exitosa
    toast({
      title: "Verificación exitosa",
      description: "Tu identidad ha sido verificada. Serás redirigido a la página de votación.",
      className: "bg-green-50 border-green-200 text-green-900 dark:bg-green-900/90 dark:border-green-900 dark:text-white",
    });
    setTimeout(() => {
      navigate("/votacion");
    }, 1500);
  };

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
      
      <div className="flex items-center justify-center px-4 py-12 min-h-[calc(100vh-73px)]">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <ShieldCheck className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Verificación de Identidad</h1>
          <p className="text-muted-foreground">
            Ingresa tus datos para verificar tu elegibilidad
          </p>
        </div>

        <Card className="shadow-elevated">
          <CardHeader>
            <CardTitle>Datos del Votante</CardTitle>
            <CardDescription>
              Todos los campos son obligatorios para la verificación
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="dni">Número de DNI</Label>
                <Input
                  id="dni"
                  type="text"
                  placeholder="12345678"
                  maxLength={8}
                  value={formData.dni}
                  onChange={(e) => setFormData({ ...formData, dni: e.target.value.replace(/\D/g, "") })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre Completo</Label>
                <Input
                  id="nombre"
                  type="text"
                  placeholder="Juan Pérez García"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fechaNacimiento">Fecha de Nacimiento</Label>
                <Input
                  id="fechaNacimiento"
                  type="date"
                  value={formData.fechaNacimiento}
                  onChange={(e) => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                  required
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                Verificar y Continuar
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
          >
            Volver al Inicio
          </Button>
        </div>
        {/* Información adicional */}
        <Card className="mt-6 bg-muted/50">
          <CardContent className="pt-6">
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <span>Tu información está protegida y encriptada</span>
              </p>
              <p className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <span>Solo puedes votar una vez por DNI</span>
              </p>
              <p className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <span>El voto es anónimo y confidencial</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
      </div>
    </div>
  );
};

export default Verificacion;
