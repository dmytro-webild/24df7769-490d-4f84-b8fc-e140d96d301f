"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import MetricCardTen from "@/components/sections/metrics/MetricCardTen";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Zap, Star, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";

export default function PortfolioPage() {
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
          title="Our Portfolio of Success Stories"
          description="Browse through our carefully curated collection of case studies showcasing real results, measurable growth, and transformative digital strategies we've executed for leading businesses across diverse industries."
          tag="Case Studies"
          tagIcon={Zap}
          tagAnimation="slide-up"
          background={{ variant: "gradient-bars" }}
          kpis={[
            { value: "500+", label: "Projects Completed" },
            { value: "10x", label: "Average Growth" },
            { value: "98%", label: "Success Rate" },
          ]}
          enableKpiAnimation={true}
          buttons={[
            { text: "Start Your Project", href: "mailto:hello@rootaccessmedia.com" },
            { text: "Back to Home", href: "/" },
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/before-and-after-comparison-of-a-website-1773666624632-6c7433b1.png"
          imageAlt="Case Study Portfolio Showcase"
          mediaAnimation="slide-up"
          imagePosition="right"
        />
      </div>

      <div id="case-studies" data-section="case-studies">
        <MetricCardTen
          title="Featured Case Studies"
          description="Explore our most impactful projects demonstrating transformative results, strategic execution, and measurable business outcomes."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Portfolio Highlights"
          tagIcon={Zap}
          tagAnimation="slide-up"
          animationType="slide-up"
          metrics={[
            {
              id: "case1",
              title: "Website Redesign",
              subtitle: "Complete Digital Transformation",
              category: "Web Design",
              value: "350% Conversion Increase",
              buttons: [{ text: "View Project", href: "#" }],
            },
            {
              id: "case2",
              title: "Marketing Campaign",
              subtitle: "Strategic Campaign Excellence",
              category: "Digital Marketing",
              value: "500% ROI Generated",
              buttons: [{ text: "View Project", href: "#" }],
            },
            {
              id: "case3",
              title: "E-Commerce Growth",
              subtitle: "Sales Optimization Success",
              category: "E-Commerce",
              value: "600% Revenue Growth",
              buttons: [{ text: "View Project", href: "#" }],
            },
            {
              id: "case4",
              title: "SEO Domination",
              subtitle: "Search Rankings Excellence",
              category: "SEO",
              value: "First Page Rankings",
              buttons: [{ text: "View Project", href: "#" }],
            },
          ]}
        />
      </div>

      <div id="client-testimonials" data-section="client-testimonials">
        <TestimonialCardTen
          title="Client Success Stories"
          description="Real feedback from businesses we've partnered with to achieve their digital growth goals."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Client Voices"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttons={[{ text: "Become Our Next Success Story", href: "mailto:hello@rootaccessmedia.com" }]}
          buttonAnimation="blur-reveal"
          testimonials={[
            {
              id: "1",
              title: "Transformed Our Online Presence",
              quote: "Root Access Media took our outdated website and marketing approach and completely revolutionized it. Within 6 months, we saw a 300% increase in qualified leads. Their team is professional, responsive, and truly understands our business goals.",
              name: "Sarah Johnson",
              role: "CEO",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-professional-headshot-of-a-confident-b-1773666620237-ff9f88f9.png?_wi=2",
              imageAlt: "Sarah Johnson - CEO",
            },
            {
              id: "2",
              title: "Outstanding ROI on Our Investment",
              quote: "We partnered with Root Access Media for our e-commerce optimization and the results exceeded our expectations. Our conversion rate improved by 250% in just 4 months. They're not just a vendor; they're a true growth partner.",
              name: "Michael Chen",
              role: "Founder & CEO",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-professional-headshot-of-a-successful--1773666618182-b64c5a21.png?_wi=2",
              imageAlt: "Michael Chen - Founder",
            },
            {
              id: "3",
              title: "Exceptional Professionalism",
              quote: "Working with Root Access Media has been seamless from day one. Their SEO strategy brought us to the first page for competitive keywords, and their social media management has significantly increased our brand awareness. Highly recommend!",
              name: "Emily Rodriguez",
              role: "Marketing Manager",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-professional-headshot-of-a-young-busin-1773666618039-c59f0b13.png?_wi=2",
              imageAlt: "Emily Rodriguez - Marketing Manager",
            },
            {
              id: "4",
              title: "True Partners in Growth",
              quote: "The team at Root Access Media goes above and beyond. They don't just execute campaigns; they provide strategic insights that have fundamentally changed how we approach digital marketing. Our year-over-year growth is up 450%.",
              name: "David Kim",
              role: "VP of Business Development",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-professional-headshot-of-a-business-pr-1773666617717-ec2cb805.png?_wi=2",
              imageAlt: "David Kim - VP of Business Development",
            },
          ]}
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