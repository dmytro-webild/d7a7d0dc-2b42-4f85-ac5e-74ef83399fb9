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
              name: "About",
              href: "#about-tilted-photo-story"
            },
            {
              name: "Book Us",
              href: "#contact-band-form"
            },
            {
              name: "Reviews",
              href: "#testimonial-bubble-carousel"
            },
            {
              name: "FAQ",
              href: "#faq-pop-rows"
            }
          ]}
          cta={{
            text: "Book Us Today",
            href: "#contact-band-form"
          }}
          note="Authentic, hot, and ready empanadas in Greenville"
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
              text: "Home",
              href: "#"
            },
            {
              text: "About",
              href: "#about-tilted-photo-story"
            },
            {
              text: "Reviews",
              href: "#testimonial-bubble-carousel"
            },
            {
              text: "Book Us",
              href: "#contact-band-form"
            }
          ]}
          copyright="© 2026 U WANNA EMPANADA. All rights reserved."
          tagline="Authentic, hot, and ready empanadas based in Greenville, serving the entire Upstate."
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874954-vq8q4y7c.png?_wi=1",
              imageAlt: "U Wanna Empanada black and red food truck parked at sunset"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874956-cg2yh2fu.png?_wi=1",
              imageAlt: "Customer ordering hot empanadas at the food truck window"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874957-561tvncr.png?_wi=1",
              imageAlt: "U Wanna Empanada food truck lit up with serving window open at dusk"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874958-ibzeijhs.png?_wi=1",
              imageAlt: "Close-up of the U Wanna Empanada food truck front grille"
            }
          ]}
        />
      </footer>
    </div>
  );
}
