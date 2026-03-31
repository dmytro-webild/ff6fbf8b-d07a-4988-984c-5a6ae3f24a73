"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeLargeTitles"
        background="none"
        cardStyle="subtle-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reservations",
          id: "contact",
        },
      ]}
      brandName="Buen"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Generous portions, genuine warmth, twenty years strong"
      description="Buen brings together authentic Asian cuisine and Norwegian comfort in Lørenskog's most loved neighbourhood gathering place. Cosy, friendly, and always full."
      buttons={[
        {
          text: "Reserve Your Table",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-young-woman-using-digital-tablet-restaurant-table_23-2147936094.jpg",
          imageAlt: "Cozy restaurant interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vegetable-salad-with-olives-cheese_140725-4327.jpg",
          imageAlt: "Asian fusion platter",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-authentic-dining-room-interior-design_53876-129844.jpg",
          imageAlt: "Elegant restaurant decor",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/friends-having-food-bar_107420-94816.jpg",
          imageAlt: "Warm dining atmosphere",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bar-concept-with-coffee-cups_23-2147798093.jpg",
          imageAlt: "Gourmet food plating",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/group-beautiful-young-women-enjoying-dinner-together_23-2148454134.jpg",
          imageAlt: "Group dining",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="Two decades of local tradition"
      description="For 20 years, Buen has been the heart of Lørenskog. We blend the vibrant, authentic flavours of Chinese and Asian cuisine with the hearty comforts locals love, creating a space where every guest feels like family."
      bulletPoints={[
        {
          title: "Authentic Flavours",
          description: "Centuries-old recipes perfected in our kitchen.",
        },
        {
          title: "Generous Servings",
          description: "Portions made to satisfy and share.",
        },
        {
          title: "Local Gathering Spot",
          description: "The perfect backdrop for celebrations.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-smiley-man-holding-laptop_23-2149097899.jpg"
      imageAlt="Our restaurant team welcoming guests"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Wok Delight",
          price: "245 NOK",
          imageSrc: "http://img.b2bpic.net/free-photo/chinese-vegetable-stew-tofu-with-berry-rice_1339-8179.jpg",
          imageAlt: "Wok dish",
        },
        {
          id: "p2",
          name: "Norwegian Salmon Fusion",
          price: "285 NOK",
          imageSrc: "http://img.b2bpic.net/free-photo/roasted-carrot-lentil-salad-with-feta-yogurt-dill_127032-3544.jpg",
          imageAlt: "Fusion meal",
        },
        {
          id: "p3",
          name: "Traditional Hand-pulled Noodles",
          price: "225 NOK",
          imageSrc: "http://img.b2bpic.net/free-photo/chopped-spring-onion-black-plate-with-chili-tomatoes-garlic_1150-25608.jpg",
          imageAlt: "Noodle dish",
        },
      ]}
      title="Our Signature Dishes"
      description="Discover the favourites that have kept Lørenskog coming back for twenty years."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Lars Nilsen",
          role: "Regular Guest",
          testimonial: "Best asian food in Lørenskog, hands down. The portions are huge and the staff is wonderful!",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-pizza-side-view_23-2149872410.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Mette Hagen",
          role: "Local Resident",
          testimonial: "We celebrate every family birthday here. It feels like home every time we walk in.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-female-staff-standing-airport_107420-85078.jpg",
        },
        {
          id: "3",
          name: "Erik Solberg",
          role: "Business Owner",
          testimonial: "Consistent, delicious, and friendly. I recommend the fusion dishes to all my clients.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-waitress-holding-tray_23-2147985007.jpg",
        },
        {
          id: "4",
          name: "Ingrid Berg",
          role: "Event Planner",
          testimonial: "Excellent service for large groups. They always handle our reservations perfectly.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-friends-eating-restaurant_23-2150491776.jpg",
        },
        {
          id: "5",
          name: "Jonas Vinter",
          role: "Food Critic",
          testimonial: "A masterclass in fusion cuisine. The atmosphere is just as impressive as the food.",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-pizza-side-view_23-2149872410.jpg?_wi=2",
        },
      ]}
      title="Loved by locals"
      description="See why our neighbours have made Buen their go-to dining destination for two decades."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Reservations"
      title="Book your table today"
      description="Planning a large party or a cozy family dinner? We are ready to welcome you. Fill in the form and we will confirm your reservation."
      imageSrc="http://img.b2bpic.net/free-photo/getting-ready-dinner-young-dark-haired-woman-serving-table-kitchen_259150-59705.jpg"
      mediaAnimation="slide-up"
      inputPlaceholder="Enter your email for reservation updates"
      buttonText="Reserve Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Buen Restaurant"
      copyrightText="© 2025 Buen Restaurant | Lørenskog"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
