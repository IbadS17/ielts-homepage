import React from "react";

const TestimonialCard = ({
  name,
  score,
  country,
  image,
  testimonial,
  flag,
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
      {/* Quote Icon */}
      <div className="text-blue-500 dark:text-blue-400 mb-4">
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 32 32">
          <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
        </svg>
      </div>

      {/* Testimonial Text */}
      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
        "{testimonial}"
      </p>

      {/* User Info */}
      <div className="flex items-center">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 dark:from-blue-500 dark:to-purple-600 rounded-full flex items-center justify-center mr-4">
          <span className="text-white font-bold text-lg">{name.charAt(0)}</span>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">
            {name}
          </h4>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <span className="mr-2">{flag}</span>
            <span className="mr-2">{country}</span>
            <span className="text-blue-600 dark:text-blue-400 font-semibold">
              • Band {score}
            </span>
          </div>
        </div>
      </div>

      {/* Stars */}
      <div className="flex mt-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-5 h-5 text-yellow-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    </div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      score: "8.5",
      country: "Canada",
      flag: "🇨🇦",
      testimonial:
        "IELTSPro's AI-powered speaking practice was a game-changer for me. The feedback was incredibly detailed and helped me improve my pronunciation and fluency significantly.",
    },
    {
      name: "Ahmed Hassan",
      score: "8.0",
      country: "Egypt",
      flag: "🇪🇬",
      testimonial:
        "The mock tests were exactly like the real IELTS exam. I felt completely prepared on test day thanks to the realistic practice environment and comprehensive feedback.",
    },
    {
      name: "Maria Rodriguez",
      score: "7.5",
      country: "Spain",
      flag: "🇪🇸",
      testimonial:
        "The expert guidance and personalized study plan helped me achieve my target score in just 3 months. The instructors were incredibly supportive throughout my journey.",
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hear from our students who achieved their dream IELTS scores with
            IELTSPro
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              name={testimonial.name}
              score={testimonial.score}
              country={testimonial.country}
              flag={testimonial.flag}
              testimonial={testimonial.testimonial}
            />
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 bg-blue-50 dark:bg-gray-700 rounded-2xl p-8 transition-colors duration-300">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                10,000+
              </div>
              <div className="text-gray-700 dark:text-gray-300">
                Happy Students
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                8.2
              </div>
              <div className="text-gray-700 dark:text-gray-300">
                Average Band Score
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                95%
              </div>
              <div className="text-gray-700 dark:text-gray-300">
                Success Rate
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                50+
              </div>
              <div className="text-gray-700 dark:text-gray-300">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
