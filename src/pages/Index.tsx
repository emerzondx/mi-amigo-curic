import { useEffect, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useLocation, useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DogCardSkeleton } from "@/components/DogCardSkeleton";
import { fetchDogPage } from "@/lib/dog-queries";
import { ageFilters } from "@/lib/adoption";
import { DogCard } from "@/components/DogCard";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import { AdoptionInfoModal } from "@/components/AdoptionInfoModal";

const Index = () => {
  const [adoptionModalOpen, setAdoptionModalOpen] = useState(false);
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const filters = { search: params.get("search") || "", size: params.get("size") || "", age: params.get("age") || "", gender: params.get("gender") || "" };
  const updateFilter = (key: string, value: string) => setParams((previous) => {
    const next = new URLSearchParams(previous);
    if (value) next.set(key, value); else next.delete(key);
    return next;
  }, { replace: true });
  const { data, isPending: loading, isError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["dogs", filters], initialPageParam: 0,
    queryFn: ({ pageParam }) => fetchDogPage(filters, pageParam),
    getNextPageParam: (last, pages) => last.length ? pages.reduce((sum, page) => sum + page.length, 0) : undefined,
  });
  const dogs = data?.pages.flat() || [];
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [location.hash]);
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroBanner})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold">Refugio Municipal de Curicó</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Dale una Segunda Oportunidad a un Amigo Fiel
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Cada uno de nuestros perritos tiene una historia única y está esperando encontrar
              un hogar lleno de amor. Conoce sus historias y encuentra a tu compañero perfecto.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg" onClick={() => {
                document.getElementById("perros-section")?.scrollIntoView({ behavior: "smooth" });
              }}>
                <Heart className="mr-2 h-5 w-5" />
                Conocer a Nuestros Perritos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Dogs Grid Section */}
      <section id="perros-section" className="scroll-mt-36 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Perritos en Adopción
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada perrito tiene su propia personalidad y está listo para llenar tu vida de alegría
            </p>
          </div>

          <div className="mx-auto mb-8 max-w-7xl rounded-lg border border-border bg-card p-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div><Label htmlFor="dog-search">Buscar por nombre</Label><Input id="dog-search" placeholder="¿A quién buscas?" value={filters.search} onChange={(e) => updateFilter("search", e.target.value)} /></div>
              <div><Label htmlFor="dog-size">Tamaño</Label><select id="dog-size" className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={filters.size} onChange={(e) => updateFilter("size", e.target.value)}><option value="">Todos los tamaños</option>{["Pequeño", "Mediano", "Grande"].map((size) => <option key={size}>{size}</option>)}</select></div>
              <div><Label htmlFor="dog-age">Edad</Label><select id="dog-age" className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={filters.age} onChange={(e) => updateFilter("age", e.target.value)}><option value="">Todas las edades</option>{ageFilters.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}</select></div>
              <div><Label htmlFor="dog-gender">Género</Label><select id="dog-gender" className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={filters.gender} onChange={(e) => updateFilter("gender", e.target.value)}><option value="">Todos</option><option>Macho</option><option>Hembra</option></select></div>
            </div>
            {Object.values(filters).some(Boolean) && <Button className="mt-3" variant="ghost" onClick={() => setParams((previous) => { const next = new URLSearchParams(previous); ["search", "size", "age", "gender"].forEach((key) => next.delete(key)); return next; })}>Limpiar filtros</Button>}
          </div>
          {loading ? (
            <div role="status" aria-label="Cargando perritos" className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"><span className="sr-only">Cargando perritos...</span>{Array.from({ length: 3 }, (_, i) => <DogCardSkeleton key={i} />)}</div>
          ) : isError ? (
            <div role="alert" className="py-12 text-center"><p>No pudimos cargar los perritos. Inténtalo nuevamente.</p><Button className="mt-4" onClick={() => refetch()}>Reintentar</Button></div>
          ) : dogs.length === 0 ? (
            <p role="status" className="py-12 text-center text-muted-foreground">{Object.values(filters).some(Boolean) ? "No encontramos perritos con estos filtros. Prueba otra búsqueda." : "No hay perritos disponibles para adopción en este momento"}</p>
          ) : (
            <><p className="mb-4 text-sm text-muted-foreground" role="status">{dogs.length} perritos encontrados</p><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">{dogs.map((dog) => <DogCard key={dog.id} dog={dog} />)}</div>{hasNextPage && <div className="mt-8 text-center"><Button variant="outline" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>{isFetchingNextPage ? "Cargando..." : "Ver más perritos"}</Button></div>}</>
          )}
        </div>
      </section>

      <section id="requisitos" className="scroll-mt-36 bg-card py-16 md:py-20">
        <div className="container px-4"><div className="mx-auto mb-10 max-w-2xl text-center"><p className="mb-2 font-semibold text-primary">Un hogar para toda la vida</p><h2 className="mb-4 text-3xl font-bold md:text-4xl">¿Cómo adoptar?</h2><p className="text-muted-foreground">El equipo del refugio te acompañará en cada paso. Confirma directamente los requisitos y la disponibilidad antes de tu visita.</p></div>
          <ol className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">{[
            ["Conoce y elige", "Explora las historias y personalidades. Busca un compañero que se adapte a tu hogar y tu estilo de vida."],
            ["Conversa con el equipo", "Consulta por WhatsApp los requisitos, la documentación y cómo coordinar una visita para conocerlo."],
            ["Prepara su bienvenida", "Acuerda con el refugio los próximos pasos y prepara un hogar seguro, con tiempo y cuidados para tu nuevo amigo."],
          ].map(([title, description], i) => <li key={title} className="rounded-lg border border-border bg-background p-6"><span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">{i + 1}</span><h3 className="mb-3 text-xl font-bold">{title}</h3><p className="leading-relaxed text-muted-foreground">{description}</p></li>)}</ol>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              ¿Listo para Cambiar una Vida?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              La adopción es un acto de amor que cambia dos vidas: la del perrito que adoptas
              y la tuya. Visítanos en el Refugio Municipal de Curicó y conoce a tu nuevo mejor amigo.
            </p>
            <Button 
              size="lg" 
              variant="default" 
              className="text-lg"
              onClick={() => setAdoptionModalOpen(true)}
            >
              Información sobre Adopción
            </Button>
            <AdoptionInfoModal 
              open={adoptionModalOpen} 
              onOpenChange={setAdoptionModalOpen} 
            />
          </div>
        </div>
      </section>


    </div>
  );
};

export default Index;
