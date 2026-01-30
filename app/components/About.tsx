export default function About() {
  const services = [
    {
      title: 'Dogsitting & Pet Care',
      description: 'Experienced, loving care for your dogs while you\'re away. I\'ll keep your pets happy, well-exercised, and on their regular routine, including walks, feeding, playtime, and lots of attention.',
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop',
      features: ['Daily walks & exercise', 'Feeding & medication', 'Playtime & companionship', 'Regular photo updates'],
    },
    {
      title: 'Home Care',
      description: 'Your home stays secure and well-maintained while you\'re away. I\'ll look after your property, water plants, collect mail, and ensure everything runs smoothly.',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      features: ['Home security presence', 'Plant watering', 'Mail & package collection', 'General home maintenance'],
    },
    {
      title: 'Garden Maintenance',
      description: 'Keep your garden looking great while you\'re away or just need a helping hand. From mowing lawns to general tidying and seasonal care.',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop',
      features: ['Lawn mowing', 'Weeding & tidying', 'Plant care', 'Seasonal maintenance'],
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">What I Offer</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Quality care for your pets, home, and garden in exchange for accommodation
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-64">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-accent-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose This Arrangement Section */}
        <div className="bg-gradient-to-br from-accent-primary to-accent-hover rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-6">Why This Exchange Works</h3>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div>
              <div className="text-4xl font-bold mb-2">No Cost</div>
              <div className="text-white/90">Free accommodation exchange</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Trusted</div>
              <div className="text-white/90">References available</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Flexible</div>
              <div className="text-white/90">Various duration options</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Peace of Mind</div>
              <div className="text-white/90">Your home & pets cared for</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
