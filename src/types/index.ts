import "next-auth"

export interface ProjectProps {
  title: string;
  category: string;
  description: string;
  demoLink: string;
  sourceLink: string;
  tech: string;
  categoryColor: string;
  image: string;
  artType: 'virtual' | 'physical';
}

export interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  skills: string[];
  bgColor: string;
  iconColor: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface NavbarProps {
  isScrolled: boolean;
  onNavigate: (sectionId: string) => void;
  isPortfolioPage?: boolean;
}

export interface ArtUploadData {
  title: string;
  description: string;
  artType: 'virtual' | 'physical';
  designType: string;
  category: string;
  price?: number;
  isForSale: boolean;
  file: File | null;
  altText?: string;
  tags?: string[];
  dimensions?: {
    width?: string;
    height?: string;
    depth?: string;
  };
  materials?: string[];
 DigitalFormat?: {
    resolution?: string;
    fileSize?: string;
    format?: string;
  };
}

export interface DesignTypeOption {
  value: string;
  label: string;
}

export interface ArtCategoryOption {
  value: string;
  label: string;
}
