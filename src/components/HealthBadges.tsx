import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { confirmedCare, type MedicalStatus } from "@/lib/adoption";
export function HealthBadges({ dog, showUnknown = false }: { dog: MedicalStatus; showUnknown?: boolean }) {
  const care = confirmedCare(dog);
  return <div className="flex flex-wrap gap-2" aria-label="Cuidados confirmados">
    {care.map(({ key, label }) => <Badge key={key} variant="secondary"><Check className="mr-1 h-3 w-3" aria-hidden="true" />{label}</Badge>)}
    {showUnknown && care.length < 4 && <p className="w-full text-sm text-muted-foreground">Consulta con el equipo los cuidados pendientes o aún no confirmados.</p>}
  </div>;
}
