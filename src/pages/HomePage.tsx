import HeroPopTrio from "@/components/sections/hero/HeroPopTrio";
import AboutTiltedPhotoStory from "@/components/sections/about/AboutTiltedPhotoStory";
import TestimonialBubbleCarousel from "@/components/sections/testimonial/TestimonialBubbleCarousel";
import FaqPopRows from "@/components/sections/faq/FaqPopRows";
import ContactBandForm from "@/components/sections/contact/ContactBandForm";
import LoaderStackLayers from "@/components/loaders/LoaderStackLayers";

export default function HomePage() {
  return (
    <>
      <LoaderStackLayers
        label="Frying up fresh empanadas..."
      />

      <div id="menu" data-webild-section="HeroPopTrio" data-webild-section-id="HeroPopTrio-1" data-section="menu">
        <HeroPopTrio
          label="U WANNA EMPANADA"
          title="Hot Fresh Empanadas"
          description="Authentic, hot, and ready empanadas bringing the taste of Greenville to your doorstep. We cater events, parties, and festivals!"
          cta={{
            text: "Book Us Today",
            href: "#contact-band-form"
          }}
          introDelay={1.1}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874954-vq8q4y7c.png?_wi=2",
              imageAlt: "U Wanna Empanada black and red food truck parked at sunset"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874956-cg2yh2fu.png?_wi=2",
              imageAlt: "Customer ordering at the U Wanna Empanada food truck window"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874957-561tvncr.png?_wi=2",
              imageAlt: "Side view of the U Wanna Empanada food truck with serving awning open at dusk"
            }
          ]}
          sticker={{
            imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874958-ibzeijhs.png?_wi=2",
            imageAlt: "Close-up of the U Wanna Empanada food truck front grille"
          }}
        />
      </div>

      <div id="about-tilted-photo-story" data-webild-section="AboutTiltedPhotoStory" data-webild-section-id="AboutTiltedPhotoStory-1" data-section="about-tilted-photo-story">
        <AboutTiltedPhotoStory
          title="Hot Golden Empanadas"
          description="Bringing the most authentic, crispy, and flavourful empanadas to Greenville and across the Upstate. Our secret recipe is served hot and ready every single time."
          facts={[
            "5,000+ Served",
            "100+ Events",
            "99% Satisfaction"
          ]}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874957-561tvncr.png?_wi=3",
              imageAlt: "U Wanna Empanada food truck lit up and open for service at dusk"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874956-cg2yh2fu.png?_wi=3",
              imageAlt: "Customer picking up hot empanadas from the food truck window"
            }
          ]}
          sticker={{
            imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874958-ibzeijhs.png?_wi=3",
            imageAlt: "Front grille of the U Wanna Empanada food truck",
            cutout: false
          }}
        />
      </div>

      <div id="contact-band-form" data-webild-section="ContactBandForm" data-webild-section-id="ContactBandForm-1" data-section="contact-band-form">
        <ContactBandForm
          submitText="Book Event Now"
          sentText="Inquiry received!"
          sendingText="Sending..."
          errorText="Error, try again"
          fields={{
            name: "Your name",
            email: "Your email address",
            message: "Event date and location details"
          }}
          title="Book our truck for your event"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798485874954-vq8q4y7c.png?_wi=3"
          imageAlt="U Wanna Empanada food truck ready to cater your Greenville event"
          topColor="var(--background)"
          edges="both"
        />
      </div>

      <div id="testimonial-bubble-carousel" data-webild-section="TestimonialBubbleCarousel" data-webild-section-id="TestimonialBubbleCarousel-1" data-section="testimonial-bubble-carousel">
        <TestimonialBubbleCarousel
          label="Love from Locals"
          title="What Fans Say"
          ariaLabel="Customer testimonials"
          items={[
            {
              quote: "The best empanadas we have ever had at an event in Greenville. Crispy, hot, and delicious!",
              name: "Tyler Hayes",
              source: "Google"
            },
            {
              quote: "U Wanna Empanada catered our office lunch and everyone loved the authentic flavors. Highly recommend!",
              name: "Grace Morales",
              source: "Instagram"
            },
            {
              quote: "Fresh, piping hot empanadas served fast. The chicken and beef options were both incredible crowd pleasers.",
              name: "Ethan Reid",
              source: "Tripadvisor"
            },
            {
              quote: "Super professional food truck team and amazing food for our party in Greenville. We will book again!",
              name: "Holly Foster",
              source: "Google"
            },
            {
              quote: "Hands down the tastiest food truck in the Greenville area. Consistent quality and top tier service every time.",
              name: "Daniel Price",
              source: "Instagram"
            }
          ]}
        />
      </div>

      <div id="faq-pop-rows" data-webild-section="FaqPopRows" data-webild-section-id="FaqPopRows-1" data-section="faq-pop-rows">
        <FaqPopRows
          label="Booking FAQ"
          title="Frequently Asked Questions"
          items={[
            {
              question: "Where can we find you?",
              answer: "Follow our social media pages for our daily route updates in Greenville!"
            },
            {
              question: "Can I book you for a private event?",
              answer: "Absolutely! Reach out via the booking form and we'll check our calendar."
            },
            {
              question: "Do you offer vegan options?",
              answer: "Yes, we have a selection of vegetable empanadas perfect for all dietary preferences."
            },
            {
              question: "How much notice do I need to give?",
              answer: "We recommend booking at least 2 weeks in advance to secure your preferred date."
            }
          ]}
          topColor="var(--background)"
          edges="both"
        />
      </div>
    </>
  );
}
