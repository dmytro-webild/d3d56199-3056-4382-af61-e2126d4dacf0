"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureCardSeven from "@/components/sections/feature/FeatureCardSeven";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import Link from "next/link";
import { Folders, BookOpen, Users, Star, Shield } from "lucide-react";

export default function CategoriesPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Materials", id: "/materials" },
    { name: "Categories", id: "/categories" },
    { name: "About", id: "/about" },
  ];

  const navItemsForFooter = [
    { label: "Home", href: "/" },
    { label: "Materials", href: "/materials" },
    { label: "Categories", href: "/categories" },
    { label: "About", href: "/about" },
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
          button={{
            text: "Upload Material",
            href: "/upload",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="categories" data-section="categories">
        <FeatureCardSeven
          features={[
            {
              id: 1,
              title: "Slides & Presentations",
              description: "Professional presentation slides and lecture materials from expert educators. Covers diverse subjects and education levels.",
              imageSrc: "http://img.b2bpic.net/free-vector/back-school-objects_23-2147501391.jpg?_wi=4",
              imageAlt: "presentation slides icon educational category",
            },
            {
              id: 2,
              title: "Course Works",
              description: "Comprehensive coursework assignments, projects, and study guides. Perfect reference materials for academic success.",
              imageSrc: "http://img.b2bpic.net/free-vector/set-back-school-cards-flat-style_23-2147847363.jpg?_wi=3",
              imageAlt: "coursework materials icon academic symbol",
            },
            {
              id: 3,
              title: "Presentations",
              description: "Business and academic presentations with professional designs. Ready-to-use templates and completed materials.",
              imageSrc: "http://img.b2bpic.net/free-vector/online-education-infographics_1284-6999.jpg?_wi=4",
              imageAlt: "presentation icon educational materials category",
            },
            {
              id: 4,
              title: "Diploma Works",
              description: "Thesis and diploma project examples, research papers, and academic writing samples for higher education.",
              imageSrc: "http://img.b2bpic.net/free-vector/modern-education-concept-with-flat-design_23-2147915761.jpg?_wi=2",
              imageAlt: "diploma thesis icon academic graduation",
            },
          ]}
          animationType="blur-reveal"
          title="Popular Categories"
          description="Explore our comprehensive collection of educational materials organized by category. Find exactly what you need for your studies or teaching."
          tag="Browse"
          tagIcon={Folders}
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="why-us" data-section="why-us">
        <MetricCardOne
          metrics={[
            {
              id: "1",
              value: "50000",
              title: "Materials",
              description: "Comprehensive collection of quality educational resources",
              icon: BookOpen,
            },
            {
              id: "2",
              value: "25000",
              title: "Active Users",
              description: "Students and teachers using our platform daily",
              icon: Users,
            },
            {
              id: "3",
              value: "4.8",
              title: "Rating",
              description: "Average platform satisfaction from user reviews",
              icon: Star,
            },
            {
              id: "4",
              value: "99",
              title: "% Secure",
              description: "Encrypted payments and protected user data",
              icon: Shield,
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="scale-rotate"
          title="Why Choose EduShare"
          description="Join thousands of students and teachers who trust our platform for quality educational materials and secure transactions."
          tag="Trust & Quality"
          tagIcon={Shield}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="cta" data-section="cta">
        <ContactText
          text="Ready to access quality educational materials or share your expertise? Join our community of students and teachers today."
          animationType="entrance-slide"
          buttons={[
            {
              text: "Start Exploring",
              href: "/materials",
            },
            {
              text: "Become Creator",
              href: "/upload",
            },
          ]}
          background={{
            variant: "circleGradient",
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Platform",
              items: [
                {
                  label: "Home",
                  href: "/",
                },
                {
                  label: "Materials Library",
                  href: "/materials",
                },
                {
                  label: "Categories",
                  href: "/categories",
                },
                {
                  label: "Upload Material",
                  href: "/upload",
                },
              ],
            },
            {
              title: "Account",
              items: [
                {
                  label: "My Account",
                  href: "/account",
                },
                {
                  label: "My Downloads",
                  href: "/account/downloads",
                },
                {
                  label: "Purchases",
                  href: "/account/purchases",
                },
                {
                  label: "My Materials",
                  href: "/account/materials",
                },
              ],
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "/about",
                },
                {
                  label: "Contact",
                  href: "/contact",
                },
                {
                  label: "Blog",
                  href: "/blog",
                },
                {
                  label: "FAQ",
                  href: "/faq",
                },
              ],
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy Policy",
                  href: "#",
                },
                {
                  label: "Terms of Service",
                  href: "#",
                },
                {
                  label: "Cookie Policy",
                  href: "#",
                },
                {
                  label: "Support",
                  href: "/support",
                },
              ],
            },
          ]}
          bottomLeftText="© 2025 EduShare. All rights reserved. Educational marketplace for students and teachers."
          bottomRightText="Made with Webild • Powered by Next.js"
        />
      </div>
    </ThemeProvider>
  );
}