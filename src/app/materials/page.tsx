"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FeatureCardSeven from "@/components/sections/feature/FeatureCardSeven";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import Link from "next/link";
import { Star, Folders, Search } from "lucide-react";

export default function MaterialsPage() {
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
      {/* Navbar */}
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Home", id: "/" },
            { name: "Materials", id: "/materials" },
            { name: "Categories", id: "/categories" },
            { name: "About", id: "/about" },
          ]}
          brandName="EduShare"
          button={{
            text: "Upload Material",
            href: "/upload",
          }}
          animateOnLoad={true}
        />
      </div>

      {/* All Materials Section */}
      <div id="all-materials" data-section="all-materials">
        <ProductCardOne
          title="Browse All Materials"
          description="Explore our complete library of educational resources. Filter by category, ratings, and price to find exactly what you need."
          tag="Complete Library"
          tagIcon={Star}
          products={[
            {
              id: "1",
              name: "Advanced Mathematics Lectures",
              price: "3,500 сум",
              imageSrc: "http://img.b2bpic.net/free-photo/tablet-books-arrangement_23-2149765756.jpg?_wi=2",
              imageAlt: "Mathematics lecture materials",
            },
            {
              id: "2",
              name: "Physics Lab Experiments Guide",
              price: "2,800 сум",
              imageSrc: "http://img.b2bpic.net/free-vector/flat-design-english-lessons-kids-youtube-channel-art_23-2149252646.jpg?_wi=2",
              imageAlt: "Physics experiments guide",
            },
            {
              id: "3",
              name: "Chemistry Course Complete",
              price: "4,200 сум",
              imageSrc: "http://img.b2bpic.net/free-vector/flat-design-business-workshop-geometric-facebook-post_23-2149406379.jpg?_wi=2",
              imageAlt: "Chemistry course materials",
            },
            {
              id: "4",
              name: "Literature Essay Collection",
              price: "2,000 сум",
              imageSrc: "http://img.b2bpic.net/free-photo/technology-desk-concept-with-slate-bottom_23-2147731433.jpg?_wi=2",
              imageAlt: "Literature essays",
            },
            {
              id: "5",
              name: "History Timeline Presentation",
              price: "1,500 сум",
              imageSrc: "http://img.b2bpic.net/free-vector/back-school-objects_23-2147501391.jpg?_wi=2",
              imageAlt: "History timeline presentation",
            },
            {
              id: "6",
              name: "Programming Fundamentals",
              price: "5,000 сум",
              imageSrc: "http://img.b2bpic.net/free-vector/online-education-infographics_1284-6999.jpg?_wi=2",
              imageAlt: "Programming course",
            },
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      {/* Materials by Category */}
      <div id="materials-categories" data-section="materials-categories">
        <FeatureCardSeven
          title="Browse by Material Type"
          description="Find materials organized by type. Each category contains curated collections from verified educators and students."
          tag="Organization"
          tagIcon={Folders}
          features={[
            {
              id: 1,
              title: "Exam Preparation",
              description:
                "Comprehensive exam guides, practice tests, and sample papers. Get ready for your exams with proven study materials.",
              imageSrc: "http://img.b2bpic.net/free-vector/back-school-objects_23-2147501391.jpg?_wi=3",
            },
            {
              id: 2,
              title: "Research Papers",
              description:
                "Academic research papers, theses, and scholarly articles across multiple disciplines for advanced study.",
              imageSrc: "http://img.b2bpic.net/free-vector/set-back-school-cards-flat-style_23-2147847363.jpg?_wi=2",
            },
            {
              id: 3,
              title: "Project Templates",
              description:
                "Ready-made project templates, case studies, and implementation guides for real-world learning applications.",
              imageSrc: "http://img.b2bpic.net/free-vector/online-education-infographics_1284-6999.jpg?_wi=3",
            },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      {/* Call to Action */}
      <div id="materials-cta" data-section="materials-cta">
        <ContactText
          text="Have quality educational materials to share? Upload your content and start earning while helping other students and teachers succeed."
          animationType="entrance-slide"
          buttons={[
            { text: "Upload Your Material", href: "/upload" },
            { text: "View Guidelines", href: "/" },
          ]}
          background={{ variant: "circleGradient" }}
          useInvertedBackground={false}
        />
      </div>

      {/* Footer */}
      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Platform",
              items: [
                { label: "Home", href: "/" },
                { label: "Materials Library", href: "/materials" },
                { label: "Categories", href: "/" },
                { label: "Upload Material", href: "/upload" },
              ],
            },
            {
              title: "Account",
              items: [
                { label: "My Account", href: "/" },
                { label: "My Downloads", href: "/" },
                { label: "Purchases", href: "/" },
                { label: "My Materials", href: "/" },
              ],
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "/" },
                { label: "Contact", href: "/" },
                { label: "Blog", href: "/" },
                { label: "FAQ", href: "/" },
              ],
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Support", href: "/" },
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