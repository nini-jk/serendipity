import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/ui/HeroSlider';
import SectionTitle from '../components/ui/SectionTitle';
import PosterCard from '../components/ui/PosterCard';
import ReviewCarousel from '../components/ui/ReviewCarousel';
import FAQAccordion from '../components/ui/FAQAccordion';
import Button from '../components/ui/Button';
import { products, reviews, faqs, galleryImages } from '../data/mockData';
import { FaWhatsapp, FaFacebook, FaInstagram } from 'react-icons/fa';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const recentReviews = reviews.slice(0, 3);
  const galleryPreview = galleryImages.slice(0, 6);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Slider */}
      <HeroSlider />

      {/* About Section */}
      <section className="py-20 md:py-32 bg-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionTitle 
                title="Crafted with Care" 
                subtitle="Our Story"
                centered={false}
              />
              <p className="font-inter text-primaryText/80 leading-relaxed mb-6">
                At Serendipity, we believe that wall art should be more than just a print. 
                That's why every piece we create is printed on premium certificate paper 
                and then carefully hand-mounted onto sustainable plywood.
              </p>
              <p className="font-inter text-primaryText/80 leading-relaxed mb-8">
                The result is a unique piece of wall art with visible wooden edges that 
                add depth, character, and a natural warmth to any space. Each poster is 
                crafted in our workshop with attention to every detail.
              </p>
              <Button href="/about" variant="primary">
                Learn More About Us
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square overflow-hidden rounded-lg shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80"
                  alt="Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Wooden edge effect */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-tl from-[#8B6F47] to-[#6B533A] rounded-lg -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Why Serendipity" 
            subtitle="The Difference"
          />
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                ),
                title: 'Premium Materials',
                description: 'Certificate paper and sustainable plywood for lasting quality.',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ),
                title: 'Handcrafted',
                description: 'Each piece is carefully mounted by hand in our workshop.',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                ),
                title: 'Unique Design',
                description: 'Visible wooden edges create a distinctive, premium look.',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-cards p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primaryBrand/10 text-primaryBrand rounded-full mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-fraunces text-xl font-semibold text-primaryText mb-3">
                  {feature.title}
                </h3>
                <p className="font-inter text-primaryText/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-32 bg-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Featured Collection" 
            subtitle="Curated Picks"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {featuredProducts.map((product, index) => (
              <PosterCard key={product.id} product={product} index={index} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/products" variant="outline" size="lg">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Custom Poster Banner */}
      <section className="py-20 md:py-32 bg-primaryBrand relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-primaryBrand to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-mono text-sm uppercase tracking-widest text-accent mb-4">
                Custom Orders
              </p>
              <h2 className="font-fraunces text-4xl md:text-5xl font-bold text-white mb-6">
                Your Design, Our Craftsmanship
              </h2>
              <p className="font-inter text-white/80 text-lg leading-relaxed mb-8">
                Have a special image or design you'd like mounted? We offer custom poster 
                services where we can mount your photos, artwork, or designs on our 
                premium wooden backing.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button href="/custom" variant="accent" size="lg">
                  Start Custom Order
                </Button>
                <a
                  href="https://wa.me/15551234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-primaryBrand transition-colors rounded-lg font-inter font-medium"
                >
                  <FaWhatsapp className="mr-2" size={20} />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="hidden md:block"
            >
              <div className="grid grid-cols-2 gap-4">
                {galleryPreview.slice(0, 4).map((image, index) => (
                  <div
                    key={image.id}
                    className={`rounded-lg overflow-hidden shadow-lg ${
                      index % 2 === 0 ? 'mt-8' : ''
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="In the Wild" 
            subtitle="Gallery"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16">
            {galleryPreview.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 md:py-32 bg-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="What Customers Say" 
            subtitle="Reviews"
          />
          <div className="mt-16">
            <ReviewCarousel reviews={reviews} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Common Questions" 
            subtitle="FAQ"
          />
          <div className="mt-16">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondaryAccent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="font-fraunces text-4xl md:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Ready to Transform Your Space?
          </motion.h2>
          <motion.p 
            className="font-inter text-white/90 text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Browse our collection and find the perfect piece for your home or office.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Button href="/products" variant="white" size="lg">
              Explore Collection
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
