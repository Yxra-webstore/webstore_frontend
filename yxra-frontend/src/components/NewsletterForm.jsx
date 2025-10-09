import React, { useState } from "react";

const NewsletterForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (formData.firstName && formData.lastName && formData.email) {
      console.log("Form submitted:", formData);
      alert("Thank you for subscribing!");
      setFormData({ firstName: "", lastName: "", email: "" });
    } else {
      alert("Please fill in all fields");
    }
  };

  return (
    <div className="w-full bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white border border-gray-300 shadow-sm p-8 md:p-12">
        {/* Logo/Brand */}
        <div className="text-center mb-6">
          <p className="text-sm tracking-widest text-gray-600">Y X | R A</p>
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-serif text-center text-gray-900 mb-8">
          Join our news letter
        </h1>

        {/* Form Fields */}
        <div className="space-y-6">
          {/* First Name and Last Name Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* First Name */}
            <div>
              <label
                htmlFor="firstName"
                className="block text-lg font-serif text-gray-900 mb-2"
              >
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-400 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Last Name */}
            <div>
              <label
                htmlFor="lastName"
                className="block text-lg font-serif text-gray-900 mb-2"
              >
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-lg font-serif text-gray-900 mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              onClick={handleSubmit}
              className="w-full md:w-auto px-12 py-3 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors duration-200"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterForm;
