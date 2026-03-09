"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import Link from "next/link";
import { Star, BookOpen, Users, Shield } from "lucide-react";

export default function UploadPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Materials", id: "/materials" },
    { name: "Categories", id: "/categories" },
    { name: "About", id: "/about" },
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

      <div id="featured" data-section="featured">
        <ProductCardOne
          products={[
            {
              id: "1",
              name: "Advanced Biology Slides 2025",
              price: "2,500 сум",
              imageSrc: "http://img.b2bpic.net/free-vector/flat-design-english-lessons-kids-youtube-channel-art_23-2149252646.jpg?_wi=3",
              imageAlt: "Advanced Biology presentation slides",
            },
            {
              id: "2",
              name: "Business Strategy Presentation",
              price: "3,000 сум",
              imageSrc: "http://img.b2bpic.net/free-vector/flat-design-business-workshop-geometric-facebook-post_23-2149406379.jpg?_wi=3",
              imageAlt: "Business strategy presentation materials",
            },
            {
              id: "3",
              name: "Complete Economics Coursework",
              price: "4,500 сум",
              imageSrc: "http://img.b2bpic.net/free-photo/technology-desk-concept-with-slate-bottom_23-2147731433.jpg?_wi=3",
              imageAlt: "Economics coursework complete package",
            },
          ]}
          title="Featured Materials"
          description="Trending and top-rated educational resources curated for you. Browse our most popular slides, presentations, and academic materials."
          tag="Top Rated"
          tagIcon={Star}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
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