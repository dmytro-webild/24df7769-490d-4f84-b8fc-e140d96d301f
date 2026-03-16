"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import AboutMetric from "@/components/sections/about/AboutMetric";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Zap, Target, Users, TrendingUp, Handshake, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";

export default function AboutPage() {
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

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Meet the Team Behind Your Digital Growth"
          description="Root Access Media was founded on the belief that exceptional digital strategy requires both technical expertise and genuine partnership. Our team combines years of industry experience with a passion for delivering measurable results for our clients."
          tag="About Us"
          tagIcon={Zap}
          tagAnimation="slide-up"
          background={{ variant: "gradient-bars" }}
          kpis={[
            { value: "15+", label: "Years of Experience" },
            { value: "50+", label: "Team Members" },
            { value: "500+", label: "Happy Clients" },
          ]}
          enableKpiAnimation={true}
          buttons={[
            { text: "Join Our Team", href: "mailto:careers@rootaccessmedia.com" },
            { text: "Back to Home", href: "/" },
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-dynamic-team-of-creative-professionals-1773666620578-58bc38cf.png"
          imageAlt="Creative Team Collaboration"
          mediaAnimation="slide-up"
          imagePosition="right"
        />
      </div>

      <div id="about-metrics" data-section="about-metrics">
        <AboutMetric
          title="Our Core Values & Commitments"
          useInvertedBackground={false}
          metrics={[
            { icon: Target, label: "Results-Driven", value: "ROI Focused" },
            { icon: Users, label: "Collaborative", value: "True Partnership" },
            { icon: TrendingUp, label: "Innovative", value: "Future-First" },
            { icon: Handshake, label: "Transparent", value: "Honest Reporting" },
          ]}
          metricsAnimation="slide-up"
        />
      </div>

      <div id="partners" data-section="partners">
        <SocialProofOne
          title="Recognized & Trusted By"
          description="Our work has been featured in leading industry publications and we've partnered with some of the most innovative companies in the digital space."
          tag="Industry Recognition"
          tagIcon={Handshake}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "TechCorp",
            "InnovateLab",
            "GrowthCo",
            "StartupXYZ",
            "CloudPro",
            "DataWise",
            "NexTech",
            "MarketPulse",
          ]}
          logos={[
            "http://img.b2bpic.net/free-vector/gradient-logo-template-with-abstract-shape_23-2148212042.jpg",
            "http://img.b2bpic.net/free-vector/marketing-agency-logo-template_742173-17634.jpg",
            "http://img.b2bpic.net/free-vector/gradient-accounting-logo_52683-55872.jpg",
            "http://img.b2bpic.net/free-vector/technology-logo-background_23-2148155489.jpg",
            "http://img.b2bpic.net/free-vector/logo-template-design_1195-85.jpg",
            "http://img.b2bpic.net/free-vector/professional-data-logo-template_23-2149221609.jpg",
            "http://img.b2bpic.net/free-vector/abstract-logo-gradient-style_23-2148135214.jpg",
            "http://img.b2bpic.net/free-vector/gradient-business-accounting-logo-template_23-2148832417.jpg",
          ]}
          showCard={true}
          speed={40}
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