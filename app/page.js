import HeroSection from "@/components/pages/Home/HeroSection";
import { Box } from "@mui/material";
import AboutSection from "@/components/pages/About/AboutSection";
import ContactForm from "@/components/pages/Contact/ContactForm";

export default function Home() {
  return (
    <Box component={"div"}>
      <HeroSection />
      <AboutSection />
      <ContactForm />
    </Box>
  );
}
