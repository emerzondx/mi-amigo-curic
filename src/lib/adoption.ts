export const shelter = {
  address: "Unnamed Road, Curicó, Maule, Chile",
  phone: "+56 9 3920 0250",
  whatsapp: "56939200250",
  lat: -34.9954843,
  lng: -71.2315135,
  hours: ["Lunes a Viernes: 9:00 - 13:00 / 14:30 - 18:00", "Sábados: 10:00 - 14:00", "Domingos y Festivos: 10:00 - 17:00"],
};
export function dogWhatsAppUrl(name: string) {
  return `https://wa.me/${shelter.whatsapp}?text=${encodeURIComponent(`¡Hola! Vi a ${name} en la página del Refugio Municipal de Curicó y me gustaría saber más sobre su proceso de adopción.`)}`;
}
export const medicalFields = [
  { key: "sterilized", label: "Esterilizado/a" },
  { key: "vaccinated", label: "Vacunas al día" },
  { key: "dewormed", label: "Desparasitado/a" },
  { key: "microchipped", label: "Con microchip" },
] as const;
export type MedicalStatus = Partial<Record<typeof medicalFields[number]["key"], boolean | null>>;
export function confirmedCare(dog: MedicalStatus) {
  return medicalFields.filter(({ key }) => dog[key] === true);
}
export const ageFilters = [
  { value: "puppy", label: "Cachorro · menos de 1 año", min: 0, max: 12 },
  { value: "young", label: "Joven · 1 a menos de 3 años", min: 12, max: 36 },
  { value: "adult", label: "Adulto · 3 a menos de 8 años", min: 36, max: 96 },
  { value: "senior", label: "Senior · 8 años o más", min: 96, max: undefined },
];
export function ageBounds(value: string) {
  return ageFilters.find((filter) => filter.value === value);
}
export function safeNameSearch(value: string) {
  return value.trim().replace(/[\\%_]/g, (character) => `\\${character}`);
}
