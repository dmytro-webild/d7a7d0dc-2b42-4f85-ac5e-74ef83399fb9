import { Outlet } from "react-router-dom";
import NavbarPillMenu from "@/components/navbars/NavbarPillMenu";
import FooterJuggleWordmark from "@/components/sections/footer/FooterJuggleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="sticker" data-card="sticker" data-pattern="dots">
      <header data-webild-section="Header">
        <NavbarPillMenu
          brand="U WANNA EMPANADA"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485176681-yy806j8t.webp"
          navItems={[
            {
              name: "Empanadas",
              href: "#product-sticker-shelf"
            },
            {
              name: "Packages",
              href: "#menu-gingham-cards"
            },
            {
              name: "Reviews",
              href: "#testimonial-bubble-carousel"
            },
            {
              name: "Contact",
              href: "#contact-band-form"
            }
          ]}
          cta={{
            text: "Book Catering",
            href: "#contact-band-form"
          }}
          note="Authentic, hot, and ready empanadas in Upstate SC"
        />
      </header>
      <main className="flex-grow" data-button="sticker" data-card="sticker" data-pattern="dots">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="contact" data-section="footer">
        <FooterJuggleWordmark
          brand="U WANNA EMPANADA"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485176681-yy806j8t.webp"
          links={[
            {
              text: "Menu",
              href: "#menu"
            },
            {
              text: "Our Story",
              href: "#about-tilted-photo-story"
            },
            {
              text: "Catering",
              href: "#menu-gingham-cards"
            },
            {
              text: "Book Us",
              href: "#contact-band-form"
            }
          ]}
          copyright="© 2026 U WANNA EMPANADA. All rights reserved."
          tagline="Authentic, hot, and ready empanadas serving Upstate South Carolina."
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-customer-reaching-food-from-vendor_329181-20738.jpg?_wi=2",
              imageAlt: "Customer ordering hot empanadas at the food truck"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-people-eating-outdoors_23-2149525566.jpg",
              imageAlt: "Guests enjoying hot empanadas at an outdoor festival"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/friends-cooking-together-barbecue_23-2149071399.jpg?_wi=2",
              imageAlt: "Kitchen team preparing fresh artisan empanadas"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-courier-yellow-uniform-cape-holding-little-delivery-food-package-light-pink-background_140725-40432.jpg?_wi=2",
              imageAlt: "Empanadas packaged and ready for event catering"
            }
          ]}
        />
      </footer>
    </div>
  );
}
