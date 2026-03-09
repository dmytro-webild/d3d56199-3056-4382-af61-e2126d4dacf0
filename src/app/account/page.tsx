"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureCardSeven from "@/components/sections/feature/FeatureCardSeven";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Download, ShoppingBag, FileText, Settings } from "lucide-react";

export default function AccountPage() {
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

      <div id="account-sections" data-section="account-sections">
        <FeatureCardSeven
          title="My Account"
          description="Manage your EduShare account, view your activity, and access your purchased materials and uploads."
          tag="Account Management"
          features={[
            {
              id: 1,
              title: "My Downloads",
              description: "Access all materials you have downloaded. View download history, ratings, and reviews. Quickly find previously purchased resources.",
              imageSrc: "/placeholders/placeholder1.webp?_wi=1",
            },
            {
              id: 2,
              title: "Purchase History",
              description: "Review all your transactions, receipts, and spending. Track your purchases over time and manage payment methods securely.",
              imageSrc: "/placeholders/placeholder1.webp?_wi=2",
            },
            {
              id: 3,
              title: "My Materials",
              description: "Manage materials you have uploaded. View earnings, ratings, and download statistics for each of your uploaded resources.",
              imageSrc: "/placeholders/placeholder1.webp?_wi=3",
            },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="account-stats" data-section="account-stats">
        <MetricCardOne
          title="Your Account Statistics"
          description="Track your activity and engagement on the EduShare platform at a glance."
          metrics={[
            {
              id: "1",
              value: "24",
              title: "Downloads",
              description: "Materials downloaded by you",
              icon: Download,
            },
            {
              id: "2",
              value: "12",
              title: "Purchases",
              description: "Total materials purchased",
              icon: ShoppingBag,
            },
            {
              id: "3",
              value: "8",
              title: "Uploads",
              description: "Materials you have shared",
              icon: FileText,
            },
            {
              id: "4",
              value: "4.9",
              title: "Rating",
              description: "Your average seller rating",
              icon: Settings,
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="account-cta" data-section="account-cta">
        <ContactText
          text="Want to share your own educational materials? Start uploading and earning while helping other students and teachers succeed."
          animationType="entrance-slide"
          buttons={[
            { text: "Upload New Material", href: "/upload" },
            { text: "Browse More Materials", href: "/materials" },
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