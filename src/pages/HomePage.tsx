import HeroPopTrio from "@/components/sections/hero/HeroPopTrio";
import AboutTiltedPhotoStory from "@/components/sections/about/AboutTiltedPhotoStory";
import ProductStickerShelf from "@/components/sections/product/ProductStickerShelf";
import MenuGinghamCards from "@/components/sections/menu/MenuGinghamCards";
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
          description="Authentic, hot, and ready empanadas bringing the taste of Upstate SC to your doorstep. We cater events, parties, and festivals!"
          cta={{
            text: "Book Us Today",
            href: "#contact-band-form"
          }}
          introDelay={1.1}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798483917976-caze5869.jpg",
              imageAlt: ""
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-customer-reaching-food-from-vendor_329181-20738.jpg?_wi=1",
              imageAlt: "woman receiving food from truck window"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/friends-cooking-together-barbecue_23-2149071399.jpg?_wi=1",
              imageAlt: "two men preparing food together"
            }
          ]}
          sticker={{
            imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-courier-yellow-uniform-cape-holding-little-delivery-food-package-light-pink-background_140725-40432.jpg?_wi=1",
            imageAlt: "man holding a food package"
          }}
        />
      </div>

      <div id="about-tilted-photo-story" data-webild-section="AboutTiltedPhotoStory" data-webild-section-id="AboutTiltedPhotoStory-1" data-section="about-tilted-photo-story">
        <AboutTiltedPhotoStory
          label="Our Story"
          title="Hot Golden Empanadas"
          description="Bringing the most authentic, crispy, and flavourful empanadas to Upstate South Carolina. Our secret recipe is served hot and ready every single time."
          facts={[
            "5,000+ Served",
            "100+ Events",
            "99% Satisfaction"
          ]}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798483918767-ixw46kda.png",
              imageAlt: ""
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-doing-contactless-payment-fries_329181-20763.jpg",
              imageAlt: "Young man doing contactless payment for fries"
            }
          ]}
          sticker={{
            imageSrc: "https://img.b2bpic.net/free-photo/top-view-from-afar-chicken-pie-chicken-wings-pie-french-fries-with-ketchup-cutting-board_140725-118581.jpg",
            imageAlt: "Top view from afar chicken and pie chicken wings pie and french fries with ketchup on the cutting board",
            cutout: false
          }}
        />
      </div>

      <div id="product-sticker-shelf" data-webild-section="ProductStickerShelf" data-webild-section-id="ProductStickerShelf-1" data-section="product-sticker-shelf">
        <ProductStickerShelf
          buyText="Book Catering"
          title="Empanada Delights"
          items={[
            {
              name: "Classic Beef",
              description: "Savory beef with fresh herbs.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798483919133-udhudklv.png",
              imageAlt: "Classic Beef",
              href: "#contact-band-form"
            },
            {
              name: "Spicy Chicken",
              description: "Tender chicken with a kick.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798483918978-htj8bgjw.png",
              imageAlt: "Spicy Chicken",
              href: "#contact-band-form"
            },
            {
              name: "Cheese & Corn",
              description: "Golden crispy perfection.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1798483920070-elujwynn.png",
              imageAlt: "Cheese & Corn",
              href: "#contact-band-form"
            },
            {
              name: "Veggie Mix",
              description: "Fresh garden vegetables.",
              imageSrc: "https://img.b2bpic.net/free-photo/tuna-pie-wooden-tableempanada-gallega-traditional-spanish-foodxa_123827-34067.jpg",
              imageAlt: "Tuna pie on wooden tableempanada gallega Traditional spanish foodxA",
              href: "#contact-band-form"
            },
            {
              name: "Black Bean",
              description: "Protein packed and flavorful.",
              imageSrc: "https://img.b2bpic.net/free-photo/rustic-meat-pie-baked-with-savory-onions-generated-by-ai_188544-9582.jpg",
              imageAlt: "Rustic meat pie baked with savory onions generated by AI",
              href: "#contact-band-form"
            },
            {
              name: "Spinach Cream",
              description: "Rich and savory goodness.",
              imageSrc: "https://img.b2bpic.net/free-photo/pumpkin-empanadillas-halloween-thanksgivings-day_123827-33744.jpg",
              imageAlt: "Pumpkin empanadillas for Halloween or Thanksgivings Day",
              href: "#contact-band-form"
            },
            {
              name: "Sweet Guava",
              description: "A perfect dessert finish.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-delicious-pastry-inside-plate-yellow-table-bake-sweet-tea-fruit-pastry_140725-24491.jpg",
              imageAlt: "Front view delicious pastry inside plate on the yellow table, bake sweet tea fruit pastry",
              href: "#contact-band-form"
            }
          ]}
          topColor="var(--background)"
          edges="both"
        />
      </div>

      <div id="menu-gingham-cards" data-webild-section="MenuGinghamCards" data-webild-section-id="MenuGinghamCards-1" data-section="menu-gingham-cards">
        <MenuGinghamCards
          itemsLabel="packages"
          title="Booking Packages"
          categories={[
            {
              title: "Event Packages",
              items: [
                {
                  name: "Basic Event Package",
                  price: "Get Quote",
                  tag: "Basic",
                  description: "On-site food truck service for small parties and gatherings up to 50 guests.",
                  imageSrc: "https://img.b2bpic.net/free-photo/close-up-hand-holding-paper-bag_23-2149005425.jpg",
                  imageAlt: "Close up hand holding paper bag"
                },
                {
                  name: "Standard Party Package",
                  price: "Get Quote",
                  tag: "Standard",
                  description: "Custom food truck service for corporate events and gatherings up to 150 guests.",
                  imageSrc: "https://img.b2bpic.net/free-photo/making-pasta_23-2147985284.jpg",
                  imageAlt: "Making pasta"
                },
                {
                  name: "Premium Event Package",
                  price: "Get Quote",
                  tag: "Premium",
                  description: "Full service food truck experience with priority booking and complete event coverage.",
                  imageSrc: "https://img.b2bpic.net/free-photo/happy-people-party_23-2148231994.jpg",
                  imageAlt: "Happy people at a party"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial-bubble-carousel" data-webild-section="TestimonialBubbleCarousel" data-webild-section-id="TestimonialBubbleCarousel-1" data-section="testimonial-bubble-carousel">
        <TestimonialBubbleCarousel
          label="Love from Locals"
          title="What Fans Say"
          ariaLabel="Customer testimonials"
          items={[
            {
              quote: "The best empanadas we have ever had at an event in Upstate SC. Crispy, hot, and delicious!",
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
              quote: "Hands down the tastiest food truck in the Upstate area. Consistent quality and top tier service every time.",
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
              answer: "Follow our social media pages for our daily route updates in Upstate SC!"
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
          edges="top"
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
          title="Book Our Truck"
          topColor="var(--secondary)"
          edges="both"
        />
      </div>
    </>
  );
}
