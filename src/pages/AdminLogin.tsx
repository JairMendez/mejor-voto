import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Shield, Loader2 } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";
import { authService } from "@/lib/auth";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 800));

    const user = authService.login(username, password);

    if (!user) {
      setIsLoading(false);
      toast({
        variant: "destructive",
        title: "Error de Autenticación",
        description: "Usuario o contraseña incorrectos. Por favor, verifica tus credenciales.",
      });
      return;
    }

    // Autenticación exitosa
    toast({
      title: "Inicio de sesión exitoso",
      description: `Bienvenido, ${user.displayName}`,
      className: "bg-success text-white border-none",
    });

    setIsLoading(false);

    // Redirigir según el rol
    setTimeout(() => {
      if (user.role === 'superadmin') {
        navigate("/admin/super-dashboard");
      } else {
        navigate("/admin/dashboard");
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-institutional/5 via-background to-accent/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-elevated">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-institutional/10 rounded-full flex items-center justify-center mb-2">
            <Shield className="h-6 w-6 text-institutional" />
          </div>
          <CardTitle className="text-2xl">Panel de Administración</CardTitle>
          <CardDescription>
            Ingresa tus credenciales para acceder al sistema
          </CardDescription>
          <div className="absolute right-4 top-4">
            <ModeToggle />
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Usuario</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingresa tu usuario"
                required
                disabled={isLoading}
                autoComplete="username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={isLoading}
                autoComplete="current-password"
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Iniciando sesión...
                </>
              ) : (
                'Iniciar Sesión'
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => navigate("/")}
              disabled={isLoading}
            >
              Volver al Inicio
            </Button>
          </form>

          {/* Credenciales de demo (QUITAR EN PRODUCCIÓN) */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
            <p className="text-xs font-semibold text-muted-foreground mb-2">
              Credenciales de prueba:
            </p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>👤 Admin: <code className="bg-background px-1 py-0.5 rounded">admin / admin123</code></p>
              <p>🔐 Super Admin: <code className="bg-background px-1 py-0.5 rounded">super / super123</code></p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLogin;
