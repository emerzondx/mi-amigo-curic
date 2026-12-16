import { useState } from "react";
import { Heart } from "lucide-react";
import { HealthBadges } from "@/components/HealthBadges";
import { type MedicalStatus } from "@/lib/adoption";
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";

interface DogCardProps {
  dog: MedicalStatus & {
    id: string;
    name: string;
    breed: string;
    age: string;
    gender: string;
    size?: string;
    personality: string[];
    story: string;
    image?: string;
    images?: string[];
  };
}

export const DogCard = ({ dog }: DogCardProps) => {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const mainImage = dog.image || (dog.images ? `/src/assets/${dog.images[0]}` : "");

  return (
    <Card className="group overflow-hidden border-border transition-all duration-300 hover:shadow-[var(--shadow-soft)] animate-fade-in">
      <Link to={`/perro/${dog.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          {mainImage && failedImage !== mainImage ? <img
            src={mainImage} alt={dog.name} loading="lazy" onError={() => setFailedImage(mainImage)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          /> : <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground"><Heart className="h-10 w-10" aria-hidden="true" /><span>Foto de {dog.name} próximamente</span></div>}
          <div className="absolute top-4 right-4 flex gap-2">
            <Badge variant="secondary" className="bg-card/95 backdrop-blur">
              {dog.gender === "Macho" ? "♂" : "♀"} {dog.gender}
            </Badge>
          </div>
        </div>
        <CardContent className="p-6">
          <h3 className="mb-2 text-2xl font-bold text-foreground">{dog.name}</h3>
          <p className="mb-3 text-muted-foreground">
            {dog.breed} • {dog.age}{dog.size ? ` • ${dog.size}` : ""}
          </p>
          <div className="mb-4 flex flex-wrap gap-2">
            {dog.personality.slice(0, 3).map((trait) => (
              <Badge key={trait} variant="outline" className="border-primary/30 text-primary">
                {trait}
              </Badge>
            ))}
          </div>
          <div className="mb-4"><HealthBadges dog={dog} /></div>
          <p className="line-clamp-3 text-sm text-muted-foreground">{dog.story}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <span className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            Conocer a {dog.name}
          </span>
        </CardFooter>
      </Link>
    </Card>
  );
};
