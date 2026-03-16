"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import FeatureCardTwelve from "@/components/sections/feature/FeatureCardTwelve";
import MetricCardTen from "@/components/sections/metrics/MetricCardTen";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterCard from "@/components/sections/footer/FooterCard";
import Link from "next/link";
import { Sparkles, TrendingUp, Rocket, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";

export default function ServicesPage() {
  const navItems = [
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Pricing", id: "pricing" },
    { name: "Case Studies", id: "caseStudies" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="largeSmallSizeMediumTitles"
      background="none"
      cardStyle="layered-gradient"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Root Access Media"
          navItems={navItems}
          button={{
            text: "Start Your Growth Journey",
            href: "#contact",
          }}
        />
      </div>

      <div id="services-detail" data-section="services-detail">
        <FeatureCardTwelve
          title="Our Complete Digital Service Suite"
          description="Discover how our comprehensive services work together to create a unified digital strategy that drives real business results. Each service is designed to complement and amplify the others."
          tag="Service Details"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          buttons={[{ text: "Get Started", href: "#contact" }]}
          buttonAnimation="blur-reveal"
          features={[
            {
              id: "marketing-advanced",
              label: "Digital Marketing",
              title: "Strategic Marketing Solutions",
              items: [
                "Social Media Management across all major platforms",
                "Data-driven content marketing & strategy",
                "Automated email campaign management",
                "Advanced marketing analytics & reporting",
                "Influencer collaboration & partnerships",
                "Targeted brand awareness campaigns",
              ],
            },
            {
              id: "webdesign-advanced",
              label: "Web Design",
              title: "Modern Web Design & Development",
              items: [
                "Fully responsive website design",
                "Custom e-commerce solutions",
                "Advanced user experience optimization",
                "High-converting landing page creation",
                "Ongoing website maintenance",
                "Speed & performance optimization",
              ],
            },
            {
              id: "seo-advanced",
              label: "SEO",
              title: "Comprehensive Search Optimization",
              items: [
                "In-depth keyword research & strategy",
                "On-page & technical SEO optimization",
                "Strategic link building & authority",
                "Local SEO for geographic targeting",
                "Complete technical SEO audit",
                "Real-time rank tracking & reporting",
              ],
            },
          ]}
        />
      </div>

      <div id="case-studies-metrics" data-section="case-studies-metrics">
        <MetricCardTen
          title="Proven Success Across Industries"
          description="Our data-driven approach has delivered exceptional results for businesses of all sizes. See how we've transformed digital strategies into measurable growth."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Client Results"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          animationType="slide-up"
          metrics={[
            {
              id: "website-redesign",
              title: "Website Redesign Success",
              subtitle: "E-Commerce Platform",
              category: "Case Study",
              value: "250% Conversion Increase",
              buttons: [{ text: "Read Full Case", href: "#" }],
            },
            {
              id: "seo-growth",
              title: "SEO Campaign Victory",
              subtitle: "B2B Technology Company",
              category: "Case Study",
              value: "First Page Rankings in 6 Months",
              buttons: [{ text: "Read Full Case", href: "#" }],
            },
            {
              id: "marketing-campaign",
              title: "Social Media Growth",
              subtitle: "SaaS Startup",
              category: "Case Study",
              value: "500% Follower Growth, 400% Engagement",
              buttons: [{ text: "Read Full Case", href: "#" }],
            },
            {
              id: "brand-awareness",
              title: "Brand Awareness Campaign",
              subtitle: "Local Service Business",
              category: "Campaign",
              value: "600% More Qualified Leads",
              buttons: [{ text: "Read Full Case", href: "#" }],
            },
          ]}
        />
      </div>

      <div id="contact-services" data-section="contact-services">
        <ContactCTA
          tag="Ready to Transform?"
          tagIcon={Rocket}
          tagAnimation="slide-up"
          title="Start Your Digital Transformation Today"
          description="Schedule a consultation with our digital strategy experts. We'll assess your current situation and create a customized roadmap for your business growth."
          buttons={[
            { text: "Book Free Consultation", href: "mailto:hello@rootaccessmedia.com" },
            { text: "Back to Home", href: "/" },
          ]}
          buttonAnimation="blur-reveal"
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Root Access Media"
          copyrightText="© 2025 Root Access Media. All rights reserved."
          socialLinks={[
            { icon: Linkedin, href: "https://linkedin.com", ariaLabel: "LinkedIn" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" },
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}