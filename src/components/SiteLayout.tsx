import { Link, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Shield, LogIn, Instagram, Facebook, Clock, MessageCircle } from "lucide-react";
import { shelter } from "@/lib/adoption";
export default function SiteLayout() {
  const { isAdmin } = useAuth();
  return <div className="min-h-screen bg-background">
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="container flex items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="min-w-0 font-bold leading-tight text-foreground"><span className="block text-xs font-medium text-primary">Refugio Municipal</span><span className="text-lg">Curicó · Adopciones</span></Link>
        <nav aria-label="Navegación principal" className="hidden gap-6 text-sm font-medium md:flex"><Link to="/#perros-section" className="hover:text-primary">Perritos</Link><Link to="/#requisitos" className="hover:text-primary">Requisitos</Link><Link to="/#ubicacion" className="hover:text-primary">Ubicación y Horarios</Link></nav>
        <Button variant="outline" size="sm" asChild><Link to={isAdmin ? "/admin" : "/auth"}>{isAdmin ? <Shield className="mr-2 h-4 w-4" /> : <LogIn className="mr-2 h-4 w-4" />}{isAdmin ? "Panel Admin" : "Iniciar Sesión"}</Link></Button>
      </div>
      <nav aria-label="Navegación móvil" className="flex justify-around gap-2 border-t border-border px-3 py-3 text-sm font-medium md:hidden"><Link to="/#perros-section">Perritos</Link><Link to="/#requisitos">Requisitos</Link><Link to="/#ubicacion">Ubicación</Link></nav>
    </header>
    <Outlet />
      <footer id="ubicacion" className="scroll-mt-36 bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Address and Info */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Refugio Municipal de Curicó
              </h3>
              <p className="text-muted-foreground mb-2">
                Dando amor y hogar a los mejores amigos del hombre
              </p>
              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-foreground font-semibold">Dirección:</p>
                  <p className="text-muted-foreground">
                    {shelter.address}
                  </p>
                </div>
                <div>
                  <p className="text-foreground font-semibold">Teléfono:</p>
                  <a 
                    href="tel:+56939200250" 
                    className="text-primary hover:underline"
                  >
                    +56 9 3920 0250
                  </a>
                </div>
                <div>
                  <p className="text-foreground font-semibold flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Horarios de Visita:
                  </p>
                  <div className="text-muted-foreground text-sm space-y-1 mt-1">
                    {shelter.hours.map((hours) => <p key={hours}>{hours}</p>)}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map */}
            <div className="rounded-lg overflow-hidden shadow-lg h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3260.8747836547743!2d-71.2315135!3d-34.9954843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x96645766196feb4d%3A0x4e6915a0aff745ee!2sCanil%20municipal!5e0!3m2!1sen!2scl!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación del Refugio Municipal de Curicó"
              />
            </div>
          </div>
          
          <div className="text-center mt-8 pt-8 border-t border-border space-y-4">
            <div className="flex justify-center gap-4">
              <a
                href="https://www.facebook.com/MunicipalidadCurico"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://www.instagram.com/muni.curico/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Refugio Municipal de Curicó. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    <Button size="icon" className="fixed bottom-5 right-5 z-40 h-12 w-12 rounded-full shadow-lg" asChild><a href={`https://wa.me/${shelter.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle className="h-6 w-6" /></a></Button>
  </div>;
}
