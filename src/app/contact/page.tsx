"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import Link from "next/link";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Materials", id: "/materials" },
    { name: "Categories", id: "/categories" },
    { name: "About", id: "/about" },
  ];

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
          button={{ text: "Upload Material", href: "/upload" }}
          animateOnLoad={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Have questions about our platform? Contact our support team for assistance with materials, accounts, or any other inquiries. We're here to help you succeed."
          animationType="entrance-slide"
          buttons={[
            { text: "Send Message", href: "#" },
            { text: "View FAQ", href: "#" },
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