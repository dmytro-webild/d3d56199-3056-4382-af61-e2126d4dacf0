"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureCardSeven from "@/components/sections/feature/FeatureCardSeven";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Zap, Globe, Heart, Lock } from "lucide-react";

export default function AboutPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Materials", id: "/materials" },
    { name: "Categories", id: "/categories" },
    { name: "About", id: "/about" },
  ];

  const navButton = {
    text: "Upload Material",
    href: "/upload",
  };

  const footerColumns = [
    {
      title: "Platform",
      items: [
        { label: "Home", href: "/" },
        { label: "Materials Library", href: "/materials" },
        { label: "Categories", href: "/categories" },
        { label: "Upload Material", href: "/upload" },
      ],
    },
    {
      title: "Account",
      items: [
        { label: "My Account", href: "/account" },
        { label: "My Downloads", href: "/account/downloads" },
        { label: "Purchases", href: "/account/purchases" },
        { label: "My Materials", href: "/account/materials" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" },
        { label: "Support", href: "/support" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="medium"
      sizing="largeSmallSizeLargeTitles"
      background="circleGradient"
      cardStyle="outline"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={navItems}
          brandName="EduShare"
          button={navButton}
          animateOnLoad={true}
        />
      </div>

      <div id="about-mission" data-section="about-mission">
        <FeatureCardSeven
          title="About EduShare"
          description="EduShare is a modern educational marketplace connecting students and teachers worldwide. We believe in democratizing access to quality educational materials through a trusted, secure, and user-friendly platform."
          tag="Our Mission"
          features={[
            {
              id: 1,
              title: "Quality Assurance",
              description: "Every material on our platform is reviewed and rated by our community. We maintain high standards to ensure only quality educational content reaches students.",
              imageSrc: "/placeholders/placeholder1.webp?_wi=4",
            },
            {
              id: 2,
              title: "Fair Compensation",
              description: "Teachers and content creators are fairly compensated for their work. Transparent pricing and instant payments ensure educators are valued for their contributions.",
              imageSrc: "/placeholders/placeholder1.webp?_wi=5",
            },
            {
              id: 3,
              title: "Secure Platform",
              description: "Your transactions, personal data, and intellectual property are protected with enterprise-grade encryption and security measures.",
              imageSrc: "/placeholders/placeholder1.webp?_wi=6",
            },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="about-values" data-section="about-values">
        <MetricCardOne
          title="Our Core Values"
          description="The principles that guide everything we do at EduShare and define our commitment to our community."
          metrics={[
            {
              id: "1",
              value: "100",
              title: "%",
              description: "Community-driven platform decisions and feedback",
              icon: Heart,
            },
            {
              id: "2",
              value: "24",
              title: "Hour",
              description: "Support response time for all inquiries",
              icon: Zap,
            },
            {
              id: "3",
              value: "99.9",
              title: "%",
              description: "Platform uptime and reliability guarantee",
              icon: Globe,
            },
            {
              id: "4",
              value: "AES",
              title: "256",
              description: "Military-grade encryption for all data",
              icon: Lock,
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="about-cta" data-section="about-cta">
        <ContactText
          text="Join our community of educators and learners. Experience the EduShare difference with quality materials, fair pricing, and a platform built for education."
          animationType="entrance-slide"
          buttons={[
            { text: "Get Started Today", href: "/materials" },
            { text: "Share Your Materials", href: "/upload" },
          ]}
          background={{ variant: "circleGradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={footerColumns}
          bottomLeftText="© 2025 EduShare. All rights reserved. Educational marketplace for students and teachers."
          bottomRightText="Made with Webild • Powered by Next.js"
        />
      </div>
    </ThemeProvider>
  );
}