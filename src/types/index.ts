// === Layout Components ===

export interface NavbarProps {
  sections: { id: string; label: string }[];
  activeSection: string;
}

// === Hero Section ===

export interface HeroSectionProps {
  studioName: string;
  location: string;
  businessHours: BusinessHours[];
}

export interface BusinessHours {
  day: string;
  open: string;
  close: string;
}

// === Portfolio Section ===

export interface PortfolioSectionProps {
  artists: Artist[];
  artworkData: ArtworkItem[];
}

export interface Artist {
  name: string;
  handle: string;
  instagramUrl: string;
}

export interface ArtworkItem {
  id: string;
  artistName: string;
  artistHandle: string;
  imageUrl: string;
  altText: string;
}

export interface ArtistFilterBarProps {
  artists: Artist[];
  selectedArtist: string | null;
  onFilterChange: (artistName: string | null) => void;
}

export interface PortfolioGridProps {
  items: ArtworkItem[];
  visibleCount: number;
  onLoadMore: () => void;
  hasMore: boolean;
}

// === Scheduling Section ===

export type SchedulingStep = 'artist' | 'details' | 'date' | 'confirmation';

export type TattooSize =
  | 'Small (under 2 inches)'
  | 'Medium (2–5 inches)'
  | 'Large (5–8 inches)'
  | 'Extra Large (over 8 inches)';

export interface SchedulingFormData {
  artistPreference: 'Ivonne' | 'Rob' | 'No Preference';
  tattooStyle: string;
  tattooPlacement: string;
  tattooSize: TattooSize;
  preferredDate: string;
}

export interface SchedulingStepProps {
  formData: SchedulingFormData;
  errors: Record<string, string>;
  onUpdate: (field: keyof SchedulingFormData, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

// === Contact Form ===

export interface ContactFormData {
  name: string;
  email: string;
  concept: string;
  placement: string;
  phone?: string;
  artistPreference?: string;
}

export interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<SubmitResult>;
}

export interface SubmitResult {
  success: boolean;
  message: string;
}

// === Footer ===

export interface FooterProps {
  studioAddress: string;
  mapEmbedUrl: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
