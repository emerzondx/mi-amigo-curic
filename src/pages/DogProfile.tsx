import { useQuery } from "@tanstack/react-query";
import { DogCard } from "@/components/DogCard";
import { HealthBadges } from "@/components/HealthBadges";
import { dogWhatsAppUrl } from "@/lib/adoption";
import { dogSelection } from "@/lib/dog-queries";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ImageGallery } from "@/components/ImageGallery";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Heart, Share2, Calendar, Ruler, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const DogProfile = () => {
  const { id } = useParams();
  const validId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id || "");
  const { data: dog, isPending, isError, refetch } = useQuery({
    queryKey: ["dog", id], enabled: validId,
    queryFn: async () => {
      const { data, error } = await supabase.from("dogs").select(dogSelection).eq("id", id!).eq("status", "available").maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const { data: related = [], isError: relatedError, refetch: retryRelated } = useQuery({
    queryKey: ["related-dogs", id], enabled: !!dog,
    queryFn: async () => {
      const { data, error } = await supabase.from("dogs").select(dogSelection).eq("status", "available").neq("id", id!).order("created_at", { ascending: false }).order("id").limit(3);
      if (error) throw error;
      return data.map((item) => ({ ...item, image: [...item.dog_images].sort((a, b) => a.display_order - b.display_order)[0]?.image_url || "" }));
    },
  });
  const loading = validId && isPending;
  const images = dog ? [...dog.dog_images].sort((a, b) => a.display_order - b.display_order).map((image) => image.image_url) : [];
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <p className="text-muted-foreground">Cargando...</p>
      </div>
    );
  }

  if (isError) return <main className="container py-16 text-center"><p role="alert">No pudimos cargar este perfil.</p><Button onClick={() => refetch()}>Reintentar</Button></main>;

  if (!dog) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <h1 className="text-2xl font-bold mb-4">Perro no encontrado</h1>
            <p className="text-muted-foreground mb-6">
              Lo sentimos, no pudimos encontrar este perrito.
            </p>
            <Button asChild>
              <Link to="/">Volver al inicio</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleShare = async () => {
    try {
      if (navigator.share) await navigator.share({ title: `Adopta a ${dog.name}`, text: dog.story, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); toast.success("Enlace copiado"); }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) toast.error("No pudimos compartir el enlace. Puedes copiarlo desde la barra de direcciones.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" asChild>
              <Link to="/" className="flex items-center gap-2">
                <ArrowLeft className="h-5 w-5" />
                Volver
              </Link>
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" aria-label="Compartir perfil" onClick={handleShare}>
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Dog Info */}
          <div className="animate-fade-in">
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                {dog.name}
              </h1>
              <p className="text-xl text-muted-foreground">{dog.breed}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Edad</p>
                    <p className="font-semibold">{dog.age}</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <Ruler className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Tamaño</p>
                    <p className="font-semibold">{dog.size}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-6">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  Personalidad
                </h2>
                <div className="flex flex-wrap gap-2">
                  {dog.personality.map((trait) => (
                    <Badge key={trait} variant="secondary" className="text-sm">
                      {trait}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Su Historia</h2>
                <p className="text-muted-foreground leading-relaxed">{dog.story}</p>
              </CardContent>
            </Card>

            <Card className="mb-6"><CardContent className="p-6"><h2 className="mb-4 text-xl font-bold">Salud y cuidados</h2><HealthBadges dog={dog} showUnknown /></CardContent></Card>
            <Button size="lg" className="h-auto min-h-11 w-full whitespace-normal text-base" asChild>
              <a href={dogWhatsAppUrl(dog.name)} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-5 w-5 shrink-0" />Consultar por WhatsApp sobre {dog.name}</a>
            </Button>

          </div>

          {/* Image Gallery */}
          <div className="animate-fade-in md:sticky md:top-24 self-start">
            {images.length > 0 ? (
              <ImageGallery images={images} />
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground">
                    No hay imágenes disponibles
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              ¿Listo para Adoptar?
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Visítanos en el Refugio Municipal de Curicó para conocer a {dog.name} en persona.
              Nuestro equipo te ayudará con todo el proceso de adopción y responderá todas tus preguntas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-auto min-h-11 whitespace-normal" asChild><a href={dogWhatsAppUrl(dog.name)} target="_blank" rel="noopener noreferrer">Iniciar Proceso de Adopción por WhatsApp</a></Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/">Ver Más Perritos</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        {related.length > 0 && <section className="mt-12"><h2 className="mb-6 text-2xl font-bold">Otros perritos que buscan hogar</h2><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map((item) => <DogCard dog={item} key={item.id} />)}</div></section>}
        {relatedError && <div className="mt-8 text-center"><p>No pudimos cargar otros perritos.</p><Button variant="outline" onClick={() => retryRelated()}>Reintentar recomendaciones</Button></div>}
      </main>
    </div>
  );
};

export default DogProfile;
