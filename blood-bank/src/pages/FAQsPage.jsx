import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "How often can I donate blood?",
          a: "You can donate whole blood every 8 weeks (56 days). Platelet donors can donate every 7 days, up to 24 times per year.",
        },
        {
          q: "How long does the donation process take?",
          a: "The entire process typically takes 45-60 minutes, including registration, health screening, donation (10-15 minutes), and recovery time.",
        },
        {
          q: "Is blood donation safe?",
          a: "Yes, blood donation is completely safe. We use sterile, single-use needles and follow strict safety protocols approved by the FDA.",
        },
      ],
    },
    {
      category: "Eligibility",
      questions: [
        {
          q: "What are the basic eligibility requirements?",
          a: "You must be at least 18 years old (16-17 with parental consent), weigh at least 110 pounds, and be in good general health.",
        },
        {
          q: "Can I donate if I have tattoos or piercings?",
          a: "Yes, but you must wait 3 months after getting a tattoo or piercing from an unlicensed facility. Licensed facilities may have shorter waiting periods.",
        },
        {
          q: "Can I donate if I'm taking medication?",
          a: "Most medications don't prevent donation. However, some medications like blood thinners may require a waiting period. Please consult with our staff.",
        },
      ],
    },
    {
      category: "After Donation",
      questions: [
        {
          q: "What should I do after donating?",
          a: "Rest for 10-15 minutes, drink plenty of fluids, avoid heavy lifting for 24 hours, and eat iron-rich foods to help replenish your iron stores.",
        },
        {
          q: "Are there any side effects?",
          a: "Most people feel fine after donating. Some may experience mild dizziness or fatigue. Serious side effects are extremely rare.",
        },
        {
          q: "How is my donated blood used?",
          a: "Your blood is separated into components (red cells, plasma, platelets) and can help up to 3 different patients with various medical needs.",
        },
      ],
    },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl opacity-90">
            Find answers to common questions about blood donation
          </p>
        </div>
      </div>

      {/* FAQ Sections */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-center text-red-700">
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.questions.map((faq, index) => {
                  const faqId = `${categoryIndex}-${index}`;
                  return (
                    <div
                      key={index}
                      className="bg-white border border-red-200 rounded-xl shadow-lg overflow-hidden"
                    >
                      <button
                        onClick={() =>
                          setOpenFAQ(openFAQ === faqId ? null : faqId)
                        }
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-red-50 transition-colors"
                      >
                        <span className="font-semibold text-lg">{faq.q}</span>
                        <ChevronDown
                          className={`h-5 w-5 text-red-600 transition-transform ${
                            openFAQ === faqId ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openFAQ === faqId && (
                        <div className="px-6 pb-6">
                          <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Still Have Questions */}
      <div className="bg-red-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-xl mb-8 opacity-90">
            Our team is here to help you every step of the way
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-red-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Call Us: 1-800-BLOOD-HELP
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-red-600 px-8 py-3 rounded-lg transition-all">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
