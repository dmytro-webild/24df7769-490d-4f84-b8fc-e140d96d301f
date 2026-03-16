"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import AboutMetric from '@/components/sections/about/AboutMetric';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import MetricCardTen from '@/components/sections/metrics/MetricCardTen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterCard from '@/components/sections/footer/FooterCard';
import Link from "next/link";
import { Zap, Sparkles, Target, Users, TrendingUp, Star, Rocket, Handshake, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";

export default function HomePage() {
  const navItems = [
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Pricing", id: "pricing" },
    { name: "Case Studies", id: "caseStudies" },
    { name: "Contact", id: "contact" }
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
            href: "/contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Digital growth, simplified and amplified"
          description="Root Access Media combines strategic marketing, stunning web design, and SEO mastery to unlock your business's full online potential. We're the partners who actually deliver results."
          tag="Digital Solutions"
          tagIcon={Zap}
          tagAnimation="slide-up"
          background={{
            variant: "gradient-bars"
          }}
          kpis={[
            {
              value: "500+",
              label: "Projects Delivered"
            },
            {
              value: "98%",
              label: "Client Satisfaction"
            },
            {
              value: "10x",
              label: "Average ROI Growth"
            }
          ]}
          enableKpiAnimation={true}
          buttons={[
            {
              text: "Start Your Growth Journey",
              href: "/contact"
            },
            {
              text: "View Our Work",
              href: "/"
            }
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-modern-digital-agency-dashboard-interf-1773666619246-c8e9270a.png"
          imageAlt="Digital Agency Dashboard Interface"
          mediaAnimation="slide-up"
          imagePosition="right"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwelve
          title="Comprehensive Digital Services"
          description="We offer a full suite of digital marketing, web design, and SEO services tailored to accelerate your business growth and online presence."
          tag="Our Services"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          buttons={[
            {
              text: "Explore All Services",
              href: "/"
            }
          ]}
          buttonAnimation="blur-reveal"
          features={[
            {
              id: "marketing",
              label: "Digital Marketing",
              title: "Strategic Marketing Solutions",
              items: [
                "Social Media Management",
                "Content Marketing & Strategy",
                "Email Campaign Management",
                "Marketing Analytics & Reporting",
                "Influencer Collaboration",
                "Brand Awareness Campaigns"
              ]
            },
            {
              id: "webdesign",
              label: "Web Design",
              title: "Modern Web Design",
              items: [
                "Responsive Website Design",
                "E-commerce Development",
                "User Experience Optimization",
                "Landing Page Creation",
                "Website Maintenance",
                "Performance Optimization"
              ]
            },
            {
              id: "seo",
              label: "SEO",
              title: "Search Engine Optimization",
              items: [
                "Keyword Research & Strategy",
                "On-Page SEO Optimization",
                "Link Building & Authority",
                "Local SEO Services",
                "Technical SEO Audit",
                "Rank Tracking & Reporting"
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Why Root Access Media Stands Out"
          useInvertedBackground={false}
          metrics={[
            {
              icon: Target,
              label: "Results-Driven Approach",
              value: "Focused on ROI"
            },
            {
              icon: Users,
              label: "Dedicated Team",
              value: "Expert Professionals"
            },
            {
              icon: TrendingUp,
              label: "Proven Track Record",
              value: "500+ Success Stories"
            },
            {
              icon: Zap,
              label: "Fast Implementation",
              value: "Quick Turnaround"
            }
          ]}
          metricsAnimation="slide-up"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Transparent Pricing for Every Budget"
          description="Choose the plan that fits your business needs. All plans include dedicated support and monthly performance reporting."
          tag="Flexible Plans"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          buttons={[
            {
              text: "Get Started Today",
              href: "/contact"
            }
          ]}
          buttonAnimation="blur-reveal"
          plans={[
            {
              id: "startup",
              badge: "Perfect for Startups",
              badgeIcon: Rocket,
              price: "$2,999",
              subtitle: "/month - Billed annually",
              features: [
                "Social media management (2 platforms)",
                "Monthly content calendar",
                "Basic SEO optimization",
                "Monthly performance report",
                "Email support"
              ]
            },
            {
              id: "growth",
              badge: "Most Popular",
              badgeIcon: Sparkles,
              price: "$5,999",
              subtitle: "/month - Billed annually",
              features: [
                "Full social media management (5 platforms)",
                "Content creation & strategy",
                "Advanced SEO services",
                "Website optimization",
                "Weekly performance reports",
                "Priority support"
              ]
            },
            {
              id: "enterprise",
              badge: "For Scale",
              badgeIcon: Rocket,
              price: "$9,999",
              subtitle: "/month - Billed annually",
              features: [
                "Complete digital marketing suite",
                "Custom web design & development",
                "Enterprise-level SEO",
                "E-commerce optimization",
                "Real-time analytics dashboard",
                "Dedicated account manager"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="What Our Clients Say"
          description="Real success stories from businesses we've helped transform their digital presence and accelerate growth."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Client Success"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "See More Case Studies",
              href: "/"
            }
          ]}
          buttonAnimation="blur-reveal"
          testimonials={[
            {
              id: "1",
              title: "Transformed Our Online Presence",
              quote: "Root Access Media took our outdated website and marketing approach and completely revolutionized it. Within 6 months, we saw a 300% increase in qualified leads. Their team is professional, responsive, and truly understands our business goals.",
              name: "Sarah Johnson",
              role: "CEO",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-professional-headshot-of-a-confident-b-1773666620237-ff9f88f9.png?_wi=1",
              imageAlt: "Sarah Johnson - CEO"
            },
            {
              id: "2",
              title: "Outstanding ROI on Our Investment",
              quote: "We partnered with Root Access Media for our e-commerce optimization and the results exceeded our expectations. Our conversion rate improved by 250% in just 4 months. They're not just a vendor; they're a true growth partner.",
              name: "Michael Chen",
              role: "Founder & CEO",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-professional-headshot-of-a-successful--1773666618182-b64c5a21.png?_wi=1",
              imageAlt: "Michael Chen - Founder"
            },
            {
              id: "3",
              title: "Exceptional Professionalism",
              quote: "Working with Root Access Media has been seamless from day one. Their SEO strategy brought us to the first page for competitive keywords, and their social media management has significantly increased our brand awareness. Highly recommend!",
              name: "Emily Rodriguez",
              role: "Marketing Manager",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-professional-headshot-of-a-young-busin-1773666618039-c59f0b13.png?_wi=1",
              imageAlt: "Emily Rodriguez - Marketing Manager"
            },
            {
              id: "4",
              title: "True Partners in Growth",
              quote: "The team at Root Access Media goes above and beyond. They don't just execute campaigns; they provide strategic insights that have fundamentally changed how we approach digital marketing. Our year-over-year growth is up 450%.",
              name: "David Kim",
              role: "VP of Business Development",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-professional-headshot-of-a-business-pr-1773666617717-ec2cb805.png?_wi=1",
              imageAlt: "David Kim - VP of Business Development"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTen
          title="Our Impact by the Numbers"
          description="Proven results across our portfolio of successful client partnerships and campaigns."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Track Record"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          animationType="slide-up"
          metrics={[
            {
              id: "clients",
              title: "500+",
              subtitle: "Successful Projects",
              category: "Completed",
              value: "Delivered Excellence",
              buttons: [
                {
                  text: "View Portfolio",
                  href: "/"
                }
              ]
            },
            {
              id: "growth",
              title: "10x",
              subtitle: "Average ROI Growth",
              category: "Performance",
              value: "Results Proven",
              buttons: [
                {
                  text: "Learn More",
                  href: "/contact"
                }
              ]
            },
            {
              id: "satisfaction",
              title: "98%",
              subtitle: "Client Satisfaction",
              category: "Rating",
              value: "Industry Leading",
              buttons: [
                {
                  text: "Read Reviews",
                  href: "/"
                }
              ]
            },
            {
              id: "experience",
              title: "15+",
              subtitle: "Years Combined Experience",
              category: "Expertise",
              value: "Seasoned Professionals",
              buttons: [
                {
                  text: "Meet Our Team",
                  href: "/"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="We've partnered with innovative companies across industries to deliver exceptional digital growth."
          tag="Client Partners"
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
            "MarketPulse"
          ]}
          logos={[
            "http://img.b2bpic.net/free-vector/gradient-logo-template-with-abstract-shape_23-2148212042.jpg",
            "http://img.b2bpic.net/free-vector/marketing-agency-logo-template_742173-17634.jpg",
            "http://img.b2bpic.net/free-vector/gradient-accounting-logo_52683-55872.jpg",
            "http://img.b2bpic.net/free-vector/technology-logo-background_23-2148155489.jpg",
            "http://img.b2bpic.net/free-vector/logo-template-design_1195-85.jpg",
            "http://img.b2bpic.net/free-vector/professional-data-logo-template_23-2149221609.jpg",
            "http://img.b2bpic.net/free-vector/abstract-logo-gradient-style_23-2148135214.jpg",
            "http://img.b2bpic.net/free-vector/gradient-business-accounting-logo-template_23-2148832417.jpg"
          ]}
          showCard={true}
          speed={40}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Ready to Grow?"
          tagIcon={Rocket}
          tagAnimation="slide-up"
          title="Let's Unlock Your Business's Digital Potential"
          description="Book a free consultation with our team to discuss your digital growth strategy. No obligation, just genuine expertise and personalized recommendations."
          buttons={[
            {
              text: "Schedule Free Consultation",
              href: "/contact"
            },
            {
              text: "Learn More",
              href: "/contact"
            }
          ]}
          buttonAnimation="blur-reveal"
          background={{
            variant: "sparkles-gradient"
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Root Access Media"
          copyrightText="© 2025 Root Access Media. All rights reserved."
          socialLinks={[
            {
              icon: Linkedin,
              href: "https://linkedin.com",
              ariaLabel: "LinkedIn"
            },
            {
              icon: Twitter,
              href: "https://twitter.com",
              ariaLabel: "Twitter"
            },
            {
              icon: Instagram,
              href: "https://instagram.com",
              ariaLabel: "Instagram"
            },
            {
              icon: Facebook,
              href: "https://facebook.com",
              ariaLabel: "Facebook"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}