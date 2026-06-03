/** Verified working Unsplash URLs — do not use removed/broken photo IDs */
export const images = {
  hospital: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
  hospitalCorridor: "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
  doctorPatient: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",
  medicalExam: "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
  cardiology: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56",
  laboratory: "https://images.unsplash.com/photo-1582719471384-894fbb16e074",
  pediatrics: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063",
  parentChild: "https://images.unsplash.com/photo-1544776193-352d25ca82cd",
  newborn: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4",
  doctorFemale: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2",
  doctorFemale2: "https://images.unsplash.com/photo-1594824476967-48c8b964273f",
  doctorMale: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  doctorMale2: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
  doctorMale3: "https://images.unsplash.com/photo-1560250097-0b93528c311a",
  doctorMale4: "https://images.unsplash.com/photo-1582750433449-648ed127bb54",
  dental: "https://images.unsplash.com/photo-1606811971618-4486d14f46ea",
} as const;

export function unsplash(
  id: keyof typeof images,
  width: number,
  quality = 80
): string {
  return `${images[id]}?w=${width}&q=${quality}&auto=format&fit=crop`;
}
