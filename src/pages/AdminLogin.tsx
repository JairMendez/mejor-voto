import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Shield } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple authentication - in production use proper auth
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("admin_authenticated", "true");
      toast({
        title: "Éxito",
        description: "Has iniciado sesión correctamente",
        className: "bg-green-500 text-white",
      })
      navigate("/admin/dashboard");
    } else {
      toast({
        variant: "destructive",
        title: "Error de Autenticación",
        description: "Usuario o contraseña incorrectos",
        className: "bg-red-500 text-white",
      })
    }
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
            Ingresa tus credenciales para acceder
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
                placeholder="admin"
                required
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
              />
            </div>
            <Button type="submit" className="w-full">
              Iniciar Sesión
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => navigate("/")}
            >
              Volver al Inicio
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLogin;
