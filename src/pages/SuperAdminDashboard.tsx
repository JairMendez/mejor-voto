import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Shield, Users, Database, Settings, BarChart3, Lock } from "lucide-react";
import { authService } from "@/lib/auth";
import { dataStore } from "@/lib/dataStore";
import { ModeToggle } from "@/components/ModeToggle";
import { Badge } from "@/components/ui/badge";

const SuperAdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const currentUser = authService.getCurrentUser();
  const [stats, setStats] = useState({
    totalVotes: 0,
    totalCandidates: 0,
    totalAdmins: 2, // admin + super
  });

  useEffect(() => {
    // Verificar autenticación
    if (!authService.isAuthenticated() || !authService.hasRole('superadmin')) {
      navigate("/admin/login");
      return;
    }

    // Cargar estadísticas
    loadStats();
  }, [navigate]);

  const loadStats = () => {
    const votes = dataStore.getVotes();
    const candidates = dataStore.getCandidates();
    
    setStats({
      totalVotes: votes.length,
      totalCandidates: candidates.length,
      totalAdmins: 2,
    });
  };

  const handleLogout = () => {
    authService.logout();
    toast({
      title: "Sesión cerrada",
      description: "Has cerrado sesión exitosamente.",
      className: "bg-success text-white border-none",
    });
    navigate("/admin/login");
  };

  const handleResetSystem = () => {
    if (confirm("⚠️ ADVERTENCIA: Esto eliminará TODOS los datos del sistema. ¿Estás seguro?")) {
      if (confirm("Esta acción es IRREVERSIBLE. ¿Confirmas que deseas continuar?")) {
        localStorage.clear();
        toast({
          title: "Sistema reiniciado",
          description: "Todos los datos han sido eliminados.",
          className: "bg-destructive text-white border-none",
        });
        setTimeout(() => {
          window.location.href = "/";
        }, 2000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-institutional/10 rounded-lg">
              <Shield className="h-6 w-6 text-institutional" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Panel de Super Administrador</h1>
              <p className="text-sm text-muted-foreground">Control total del sistema</p>
            </div>
            <Badge variant="default" className="bg-institutional ml-2">
              Super Admin
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <ModeToggle />
            <Button onClick={handleLogout} variant="outline" size="sm">
              <LogOut className="h-4 w-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Estadísticas */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-institutional/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total de Votos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalVotes}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Votos registrados en el sistema
              </p>
            </CardContent>
          </Card>

          <Card className="border-success/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Candidatos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalCandidates}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Candidatos en todas las categorías
              </p>
            </CardContent>
          </Card>

          <Card className="border-warning/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Administradores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalAdmins}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Usuarios con acceso administrativo
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs de gestión */}
        <Tabs defaultValue="usuarios" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="usuarios">
              <Users className="h-4 w-4 mr-2" />
              Usuarios
            </TabsTrigger>
            <TabsTrigger value="base-datos">
              <Database className="h-4 w-4 mr-2" />
              Base de Datos
            </TabsTrigger>
            <TabsTrigger value="seguridad">
              <Lock className="h-4 w-4 mr-2" />
              Seguridad
            </TabsTrigger>
            <TabsTrigger value="configuracion">
              <Settings className="h-4 w-4 mr-2" />
              Configuración
            </TabsTrigger>
          </TabsList>

          <TabsContent value="usuarios" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Gestión de Usuarios</CardTitle>
                <CardDescription>
                  Administra cuentas de administradores y votantes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">admin</p>
                      <p className="text-sm text-muted-foreground">Administrador Normal</p>
                    </div>
                    <Badge variant="outline">Admin</Badge>
                  </div>
                </div>
                <div className="border rounded-lg p-4 bg-institutional/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">super</p>
                      <p className="text-sm text-muted-foreground">Super Administrador</p>
                    </div>
                    <Badge className="bg-institutional">Super Admin</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="base-datos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Gestión de Base de Datos</CardTitle>
                <CardDescription>
                  Operaciones avanzadas sobre los datos del sistema
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Exportar datos completos</p>
                      <p className="text-sm text-muted-foreground">
                        Descargar backup completo del sistema
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Database className="h-4 w-4 mr-2" />
                      Exportar
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Importar datos</p>
                      <p className="text-sm text-muted-foreground">
                        Restaurar desde backup previo
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Database className="h-4 w-4 mr-2" />
                      Importar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="seguridad" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Configuración de Seguridad</CardTitle>
                <CardDescription>
                  Gestiona la seguridad y permisos del sistema
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                  <p className="font-medium flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Estado de Seguridad
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Autenticación:</p>
                      <p className="font-medium text-success">Activa</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Encriptación:</p>
                      <p className="font-medium text-warning">Básica</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg bg-destructive/5">
                  <div>
                    <p className="font-medium text-destructive">Reiniciar Sistema Completo</p>
                    <p className="text-sm text-muted-foreground">
                      Elimina TODOS los datos (votos, candidatos, configuración)
                    </p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={handleResetSystem}>
                    Reiniciar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="configuracion" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Configuración General</CardTitle>
                <CardDescription>
                  Ajustes avanzados del sistema electoral
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Modo mantenimiento</p>
                      <p className="text-sm text-muted-foreground">
                        Deshabilitar temporalmente el sistema de votación
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Activar
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Ver dashboard normal</p>
                      <p className="text-sm text-muted-foreground">
                        Acceder al panel de administrador estándar
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => navigate("/admin/dashboard")}
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Ir al Dashboard
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
