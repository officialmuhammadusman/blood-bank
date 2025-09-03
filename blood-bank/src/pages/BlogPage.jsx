// BlogPostPage.jsx
import React from "react";
import { Calendar, User, BookOpen } from "lucide-react";

const BlogPostPage = () => {
  // Example post data (later you can fetch dynamically)
  const post = {
    title: "The Science Behind Blood Types: What Every Donor Should Know",
    category: "Education",
    date: "August 25, 2025",
    author: "Dr. Emily Carter",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    content: `
      Understanding blood compatibility is crucial for safe transfusions.
      The ABO blood group system divides blood into four main types: A, B, AB, and O.
      Each type is further classified by the Rh factor as positive or negative.

      • Type O- is the universal donor, as it can be given to almost anyone.  
      • Type AB+ is the universal recipient, as they can receive from any type.  
      • Knowing your type helps in both emergencies and regular donations.  

      Beyond compatibility, understanding blood types can help in pregnancy, organ transplants,
      and personalized medical treatments. Donors who know their type play a vital role in saving lives.
    `,
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r mt-4 from-red-600 to-red-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm opacity-90">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>{post.category}</span>
            </div>
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>{post.date}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-start">
        {/* Left Image */}
        <div className="w-full">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 md:h-full object-cover rounded-2xl shadow-xl"
          />
        </div>

        {/* Right Content */}
        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border-l-4 border-red-600">
          <h2 className="text-2xl md:text-3xl font-bold text-red-700 mb-4">
            {post.title}
          </h2>
          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
            {post.content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
