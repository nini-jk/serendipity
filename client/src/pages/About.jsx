import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';

const About = () => {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="bg-cards py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle 
              title="Our Story" 
              subtitle="About Serendipity"
            />
            <p className="font-inter text-primaryText/80 max-w-3xl mx-auto mt-6 text-lg leading-relaxed">
              We create premium wooden-mounted posters that transform spaces and inspire moments of joy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-fraunces text-3xl font-bold text-primaryText mb-6">
                How It All Started
              </h3>
              <div className="space-y-4 font-inter text-primaryText/80 leading-relaxed">
                <p>
                  Serendipity began with a simple observation: beautiful prints deserved 
                  better presentation. Too often, amazing artwork was let down by cheap 
                  frames or flimsy mounting.
                </p>
                <p>
                  We wanted to create something different – wall art that celebrates both 
                  the image and its physical presence. By mounting premium certificate 
                  paper on solid plywood, we've created pieces that have depth, warmth, 
                  and character.
                </p>
                <p>
                  Every piece that leaves our workshop is handcrafted with care. The 
                  visible wooden edges aren't just functional – they're a design element 
                  that adds natural beauty and makes each poster uniquely Serendipity.
                </p>
              </div>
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
                  src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80"
                  alt="Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-tl from-accent to-primaryBrand rounded-lg -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-background p-8 rounded-xl shadow-md"
            >
              <h3 className="font-fraunces text-2xl font-bold text-primaryText mb-4">
                Our Mission
              </h3>
              <p className="font-inter text-primaryText/80 leading-relaxed">
                To create accessible, premium wall art that combines quality materials 
                with thoughtful craftsmanship. We believe everyone deserves beautiful 
                spaces, and that starts with art that's made to last.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-background p-8 rounded-xl shadow-md"
            >
              <h3 className="font-fraunces text-2xl font-bold text-primaryText mb-4">
                Our Vision
              </h3>
              <p className="font-inter text-primaryText/80 leading-relaxed">
                A world where every wall tells a story. We envision homes and offices 
                filled with meaningful art that sparks conversation, inspires creativity, 
                and brings daily joy to those who experience it.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Production Process */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="How We Make It" 
            subtitle="The Process"
          />
          <div className="mt-16 grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Print',
                description: 'Your chosen design is printed on premium certificate paper using high-quality inks for vibrant, long-lasting colors.',
                image: 'https://images.unsplash.com/photo-1560419015-7c427e8ae3a8?w=400&q=80',
              },
              {
                step: '02',
                title: 'Prepare',
                description: 'Sustainable plywood is cut to size and sanded smooth, creating the perfect foundation for mounting.',
                image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&q=80',
              },
              {
                step: '03',
                title: 'Mount',
                description: 'The print is carefully aligned and adhered to the plywood using professional adhesives for a bubble-free finish.',
                image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80',
              },
              {
                step: '04',
                title: 'Finish',
                description: 'Edges are sealed and inspected. Each piece is carefully packaged and prepared for its new home.',
                image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-lg mb-4 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-primaryBrand text-white rounded-full flex items-center justify-center font-mono font-bold">
                    {item.step}
                  </div>
                </div>
                <h4 className="font-fraunces text-xl font-semibold text-primaryText mb-2">
                  {item.title}
                </h4>
                <p className="font-inter text-primaryText/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Gallery */}
      <section className="py-20 bg-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Our Workshop" 
            subtitle="Behind the Scenes"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {[
              'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&q=80',
              'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80',
              'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
              'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80',
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`aspect-square overflow-hidden rounded-lg shadow-md ${
                  index === 0 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <img
                  src={image}
                  alt="Workshop"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-primaryBrand text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="font-mono text-sm uppercase tracking-widest text-accent mb-4">
              What We Believe
            </p>
            <h2 className="font-fraunces text-4xl font-bold">Our Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Quality First',
                description: 'We never compromise on materials or craftsmanship. Every piece meets our high standards.',
              },
              {
                title: 'Sustainability',
                description: 'We source sustainable plywood and use eco-friendly processes whenever possible.',
              },
              {
                title: 'Customer Care',
                description: 'Every order is personal. We\'re here to help you find or create the perfect piece.',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="font-fraunces text-xl font-semibold mb-4">{value.title}</h3>
                <p className="font-inter text-white/80 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
