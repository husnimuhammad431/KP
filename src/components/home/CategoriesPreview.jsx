import { motion } from "framer-motion";
import {
  Cpu,
  Briefcase,
  Heart,
  Factory,
  Zap,
  Home,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import SectionHeading from "@/components/ui/SectionHeading";

const categories = [
  {
    icon: Cpu,
    title: "Elektronik, Komputer & Komunikasi",
    description: "Solusi perangkat keras IT dan komunikasi yang komprehensif",
  },
  {
    icon: Briefcase,
    title: "Jasa Profesional",
    description: "Konsultasi ahli dan layanan teknologi bisnis",
  },
  {
    icon: Factory,
    title: "Peralatan & Mesin Industri",
    description: "Solusi otomasi industri dan mesin",
  },
  {
    icon: Zap,
    title: "Peralatan Listrik & Telekomunikasi",
    description: "Sistem tenaga dan infrastruktur telekomunikasi",
  },
  {
    icon: Home,
    title: "Peralatan Rumah Tangga & Kantor",
    description: "Solusi pintar untuk rumah dan kantor",
  },
];

export default function CategoriesPreview() {
  return (
    <section className="">
      
    </section>
  );
}
