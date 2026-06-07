"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import TextAbout from '@/components/sections/about/TextAbout';
import TeamCardSix from '@/components/sections/team/TeamCardSix';
import { Sparkles } from "lucide-react";

export default function AboutPage() {
  const commonNavItems = [
    { name: "Work", id: "work" },
    { name: "Services", id: "services" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" }
  ];
  const commonContactButton = { text: "Get Started", href: "/contact" };

  const commonFooterColumns = [
    {
      title: "Company",      items: [
        { label: "About", href: "/about" },
        { label: "Services", href: "#services" },
        { label: "Work", href: "#work" },
        { label: "Contact", href: "/contact" }
      ]
    },
    {
      title: "Services",      items: [
        { label: "Web Development", href: "#" },
        { label: "SEO", href: "#" },
        { label: "Branding", href: "#" },
        { label: "UI/UX Design", href: "#" }
      ]
    },
    {
      title: "Connect",      items: [
        { label: "Twitter", href: "#" },        { label: "LinkedIn", href: "#" },
        { label: "Instagram", href: "#" },
        { label: "Dribbble", href: "#" }
      ]
    }
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="metallic"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
          brandName="Webild"
          navItems={commonNavItems}
          button={commonContactButton}
        />

        <div id="agency-story" data-section="agency-story">
          <TextAbout
            tag="Our Journey"
            tagIcon={Sparkles}
            title="Crafting Digital Success Stories Since 2018"
            description="At Webild, our story began with a passion for transforming visions into captivating digital realities. For over five years, we've partnered with businesses to design and develop cutting-edge websites that not only look stunning but also drive measurable results. We believe in innovation, collaboration, and a relentless pursuit of excellence, ensuring every project we undertake leaves a lasting impact."
            useInvertedBackground={false}
            className="py-20"
            buttons={[{ text: "Learn More", href: "/contact" }]}
          />
        </div>

        <div id="team-section" data-section="team-section">
          <TeamCardSix
            title="Meet the Visionaries Behind Webild"
            description="Our passionate team of designers, developers, and strategists are dedicated to bringing your digital dreams to life."
            textboxLayout="default"
            useInvertedBackground={true}
            animationType="slide-up"
            gridVariant="three-columns-all-equal-width"
            members={[
              { id: "1", name: "Sarah Miller", role: "CEO & Founder", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/team-1.webp", imageAlt: "Sarah Miller" },
              { id: "2", name: "Valentina Reyes", role: "Creative Director", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/team-2.webp", imageAlt: "Valentina Reyes" },
              { id: "3", name: "Carlos Mendoza", role: "Lead Developer", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/team-3.webp", imageAlt: "Carlos Mendoza" },
              { id: "4", name: "Emily Chen", role: "Marketing Strategist", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/team-4.webp", imageAlt: "Emily Chen" }
            ]}
            className="py-20"
          />
        </div>

        <FooterLogoEmphasis
          logoText="Webild"
          copyrightText="© 2026 | Webild"
          columns={commonFooterColumns}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}
