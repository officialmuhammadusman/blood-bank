/* eslint-disable no-unused-vars */
// src/components/FAQPreviewSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const faqs = [
  {
    question: "Is blood donation safe?",
    answer:
      "Yes, blood donation is completely safe. Sterile equipment is used and disposed after each donation.",
  },
  {
    question: "How often can I donate blood?",
    answer:
      "You can donate whole blood every 56 days and platelets more frequently depending on health.",
  },
  {
    question: "What are the basic eligibility requirements?",
    answer:
      "You should be in good health, at least 17 years old, and meet minimum weight requirements.",
  },
];

const FAQPreviewSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-red-600 mb-10"
        >
          Frequently Asked Questions
        </motion.h2>

        {/* FAQ Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white shadow-lg rounded-2xl p-6 text-left border border-gray-100 hover:shadow-xl transition"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-600 text-sm">{faq.answer}</p>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.button
          whileHover={{ scale: 1.08, boxShadow: "0px 0px 20px rgba(239,68,68,0.5)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/faqs")}
          className="mt-12 inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:from-red-700 hover:to-red-800 transition-all"
        >
          View All FAQs <ChevronRight size={20} />
        </motion.button>
      </div>
    </section>
  );
};

export default FAQPreviewSection;
