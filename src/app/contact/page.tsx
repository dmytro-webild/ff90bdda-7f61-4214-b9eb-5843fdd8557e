"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import { Phone } from "lucide-react";

export default function ContactPage() {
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
        { label: "Twitter", href: "#" },
        { label: "LinkedIn", href: "#" },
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

        <div id="contact-form" data-section="contact-form">
          <ContactCenter
            tag="Reach Out"
            tagIcon={Phone}
            title="Let's Start Your Next Project"
            description="Have a question or ready to begin? Fill out the form below and we'll get back to you shortly."
            background={{ variant: "radial-gradient" }}
            useInvertedBackground={false}
            inputPlaceholder="Your email address"
            buttonText="Send Message"
            termsText="By sending a message, you agree to our Privacy Policy and Terms of Service."
            onSubmit={(email) => console.log("Contact form submitted with email:", email)}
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
