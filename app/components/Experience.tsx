'use client';

export default function Experience() {
  const testimonials = [
    {
      name: 'Sarah & James',
      text: 'We were nervous about leaving our dogs for 3 weeks, but this arrangement worked brilliantly! Our two labs were so happy and well-cared for. The garden looked amazing when we got back too. Highly recommend!',
      service: 'Dogsitting & Garden Care',
      rating: 5,
    },
    {
      name: 'The Thompson Family',
      text: 'Perfect arrangement for our month-long trip abroad. Our home was secure, plants thriving, and our dog Bella was clearly loved and exercised daily. Great communication throughout with regular photo updates.',
      service: 'Home & Pet Care',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      text: 'This exchange saved us kennel fees and gave us peace of mind. Our rescue dog can be anxious with new people, but the care and patience shown was wonderful. Came home to a beautifully maintained garden too!',
      service: 'Dogsitting & Garden',
      rating: 5,
    },
    {
      name: 'Emma Davies',
      text: 'We travel for work frequently and this arrangement is ideal. Our cocker spaniel gets constant companionship rather than being alone, and our home is always in great condition when we return.',
      service: 'Pet & Home Care',
      rating: 5,
    },
    {
      name: 'Robert & Lucy',
      text: 'Fantastic experience! Our dogs were walked daily, the lawn was mowed weekly, and we had complete peace of mind during our holiday. Much better than a kennel and saved us a fortune.',
      service: 'Full Home Care',
      rating: 5,
    },
    {
      name: 'Lisa Anderson',
      text: 'This arrangement works so well for everyone. Our high-energy Border Collie got the exercise she needs, and we came home to a tidy garden. Would definitely arrange this again for our next trip!',
      service: 'Dogsitting & Garden',
      rating: 5,
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Past Exchange Experiences</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from homeowners who have used this accommodation exchange arrangement
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-accent-primary">{testimonial.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
