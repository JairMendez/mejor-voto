import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Newspaper, RefreshCw, Loader2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

// 1. Datos de respaldo por si falla la API (Hardcoded)
const FALLBACK_NEWS = [
  {
    title: "Congreso aprueba nueva ley de reforma electoral para 2026",
    link: "https://elcomercio.pe/politica",
    pubDate: new Date().toISOString(),
    description: "El pleno del Congreso aprobó anoche el dictamen que modifica las reglas para las próximas elecciones generales...",
    author: "Redacción EC"
  },
  {
    title: "Ejecutivo observa norma sobre elecciones primarias",
    link: "https://elcomercio.pe/politica",
    pubDate: new Date(Date.now() - 86400000).toISOString(),
    description: "El Gobierno envió sus observaciones al parlamento indicando que la medida vulnera la participación ciudadana...",
    author: "Redacción EC"
  },
  {
    title: "JNE actualiza padrón electoral con nuevos votantes",
    link: "https://elcomercio.pe/politica",
    pubDate: new Date(Date.now() - 172800000).toISOString(),
    description: "Más de 200,000 jóvenes se incorporan al padrón electoral tras cumplir la mayoría de edad este año...",
    author: "Redacción EC"
  }
];

interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  author: string;
  description: string;
  thumbnail?: string;
  enclosure?: { 
    link: string;
    type: string;
  };
}

export const NewsSection = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const { toast } = useToast();

  const fetchNews = async () => {
    setLoading(true);
    setUsingFallback(false);
    
    try {
      const RSS_URL = "https://andina.pe/agencia/rss/politica";
      const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`;

      console.log("Intentando conectar a:", API_URL);

      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.status === "ok" && data.items) {
        const politicalKeywords = [
          'congreso', 'ejecutivo', 'gobierno', 'elecciones', 'presidente', 
          'ministr', 'ley', 'pleno', 'bancada', 'partido', 'voto', 
          'democracia', 'canciller', 'junta', 'jne', 'onpe', 'fiscal',
          'constitucional', 'reforma', 'dictamen'
        ];

        const filteredNews = data.items.filter((item: NewsItem) => {
          const text = (item.title + " " + item.description).toLowerCase();
          return politicalKeywords.some(keyword => text.includes(keyword));
        });

        const finalNews = filteredNews.length >= 3 ? filteredNews : data.items;

        setNews(finalNews.slice(0, 6));
      } else {
        throw new Error("Feed vacío o error de API");
      }
    } catch (error) {
      console.error("Error fetching news:", error);
      setNews(FALLBACK_NEWS);
      setUsingFallback(true);
      toast({
        variant: "destructive",
        title: "Modo sin conexión",
        description: "No se pudo conectar con El Comercio. Mostrando noticias de ejemplo.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <section className="py-20 px-4 bg-slate-100 dark:bg-slate-800/50 border-y border-slate-200 dark:border-slate-700">
      <div className="container mx-auto max-w-6xl">

        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white dark:bg-slate-900 shadow-sm rounded-xl border border-slate-200">
              <Newspaper className="h-8 w-8 text-institutional" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground">Actualidad Política</h2>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-muted-foreground text-sm">
                  Fuente: <span className="font-semibold">Agencia Andina</span>
                </p>
                {usingFallback && (
                  <Badge variant="outline" className="text-yellow-600 border-yellow-600 bg-yellow-50 text-[10px] gap-1">
                    <AlertCircle className="h-3 w-3" />
                    Modo Simulado
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={fetchNews} 
            disabled={loading}
            className="gap-2"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            {loading ? "Cargando..." : "Actualizar Noticias"}
          </Button>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="h-48 animate-pulse bg-muted/50 border-none shadow-none" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item, index) => (
                <Card key={index} className="flex flex-col hover:shadow-lg transition-all duration-300 border-t-4 border-t-institutional group overflow-hidden">
                    {(item.thumbnail || item.enclosure?.link) && (
                        <div className="w-full h-48 overflow-hidden relative">
                        <img 
                            src={item.thumbnail || item.enclosure?.link} 
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                            // Ocultar imagen si falla la carga
                            (e.target as HTMLImageElement).style.display = 'none';
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    )}
                    <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-2 mb-2">
                        <Badge variant="secondary" className="text-[10px] bg-slate-100 text-slate-600 hover:bg-slate-200">
                        {new Date(item.pubDate).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}
                        </Badge>
                    </div>
                    <CardTitle className="text-lg leading-snug line-clamp-2 group-hover:text-institutional transition-colors">
                        <a href={item.link} target="_blank" rel="noopener noreferrer">
                        {item.title}
                        </a>
                    </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between gap-4">
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                        {/* Limpieza básica de HTML en descripción */}
                        {item.description?.replace(/<[^>]*>?/gm, '') || "Sin descripción disponible."}
                    </p>
                    <Button asChild variant="ghost" size="sm" className="w-full mt-auto justify-between text-institutional hover:text-institutional hover:bg-institutional/5">
                        <a href={item.link} target="_blank" rel="noopener noreferrer">
                        Leer nota completa
                        <ExternalLink className="h-3 w-3 ml-2 opacity-50" />
                        </a>
                    </Button>
                    </CardContent>
                </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};