import { useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home, MessageCircle } from "lucide-react";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page introuvable — Rédacteur Mémoire";
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, follow");
    return () => {
      robots?.setAttribute("content", "index, follow");
    };
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-lg">
        <CardContent className="pt-8 pb-8">
          <div className="flex items-center mb-4 gap-3">
            <AlertCircle className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Page introuvable</h1>
          </div>
          <p className="text-gray-700 mb-6">
            La page que vous cherchez n'existe pas ou a été déplacée. Notre site a récemment
            été refondu — voici les sections principales pour vous orienter :
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            <Link href="/services"><Button variant="outline" size="sm">Nos services</Button></Link>
            <Link href="/services/memoire/france"><Button variant="outline" size="sm">Aide mémoire</Button></Link>
            <Link href="/services/these/france"><Button variant="outline" size="sm">Aide thèse</Button></Link>
            <Link href="/tfe-infirmier"><Button variant="outline" size="sm">TFE infirmier</Button></Link>
            <Link href="/services/vae"><Button variant="outline" size="sm">VAE</Button></Link>
            <Link href="/tarifs"><Button variant="outline" size="sm">Tarifs</Button></Link>
            <Link href="/blog"><Button variant="outline" size="sm">Blog</Button></Link>
          </div>
          <div className="flex flex-wrap gap-3 pt-4 border-t">
            <Link href="/">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Home className="w-4 h-4 mr-2" />
                Accueil
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
