// src/components/BookingModal.jsx
import { useState } from "react";
import { useAppContext, BUTTON_STYLES } from "../context/AppContext";

const BookingModal = () => {
  const { closeModal } = useAppContext();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    pickupDate: "",
    pickupTime: "",
    service: "laundry",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const services = [
    { value: "laundry", label: "Premium Wash & Fold" },
    { value: "dry-cleaning", label: "Deluxe Dry Cleaning" },
    { value: "express", label: "Express Laundry" },
    { value: "carpet", label: "Carpet Cleaning" },
    { value: "shoes", label: "Shoe Cleaning" },
    { value: "sofa", label: "Sofa Cleaning" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Validate all fields on client side first
      if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.pickupDate || !formData.pickupTime) {
        setError("Please fill in all required fields");
        setLoading(false);
        return;
      }

      // Send booking to backend
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        setTimeout(() => {
          closeModal();
          setSubmitted(false);
          setError("");
          setLoading(false);
          setFormData({
            name: "",
            phone: "",
            email: "",
            address: "",
            pickupDate: "",
            pickupTime: "",
            service: "laundry",
          });
        }, 2000);
      } else {
        setError(data.message || "Error submitting booking. Please try again.");
        setLoading(false);
      }
    } catch (error) {
      console.error("Booking error:", error);
      setError(error.message || "Error submitting booking. Please check your connection and try again.");
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-none md:rounded-2xl w-full max-w-md md:max-w-lg shadow-2xl p-6 md:p-8 text-center mx-2 md:mx-0">
          <div className="text-5xl mb-4">?</div>
          <h2 className="text-2xl font-bold text-blue-900 mb-2">
            Booking Confirmed!
          </h2>
          <p className="text-gray-700 mb-4">
            Thank you for booking with us. Our team will contact you soon.
          </p>
          <p className="text-sm text-gray-500">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      onClick={closeModal}
    >
      <div
        className="bg-white rounded-none md:rounded-2xl w-full max-w-3xl h-full md:h-auto shadow-2xl my-0 md:my-8 overflow-auto mx-2 md:mx-0"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8 max-h-[90vh] md:max-h-none">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-blue-900">
              Schedule Your Service
            </h2>
            <button
              onClick={closeModal}
              className="text-gray-500 hover:text-gray-700 text-3xl font-bold"
            >
              ×
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 font-semibold">❌ {error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  className="block text-gray-800 font-semibold mb-2"
                  htmlFor="name"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label
                  className="block text-gray-800 font-semibold mb-2"
                  htmlFor="phone"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div>
                <label
                  className="block text-gray-800 font-semibold mb-2"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label
                  className="block text-gray-800 font-semibold mb-2"
                  htmlFor="service"
                >
                  Service Type
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition"
                >
                  {services.map((svc) => (
                    <option key={svc.value} value={svc.value}>
                      {svc.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-2">
                <label
                  className="block text-gray-800 font-semibold mb-2"
                  htmlFor="address"
                >
                  Pickup Address
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition resize-none"
                  placeholder="Enter your complete address"
                  required
                ></textarea>
              </div>

              <div>
                <label
                  className="block text-gray-800 font-semibold mb-2"
                  htmlFor="pickupDate"
                >
                  Preferred Pickup Date
                </label>
                <input
                  type="date"
                  id="pickupDate"
                  name="pickupDate"
                  value={formData.pickupDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  required
                />
              </div>

              <div>
                <label
                  className="block text-gray-800 font-semibold mb-2"
                  htmlFor="pickupTime"
                >
                  Preferred Time
                </label>
                <select
                  id="pickupTime"
                  name="pickupTime"
                  value={formData.pickupTime}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  required
                >
                  <option value="">Select a time slot</option>
                  <option value="morning">Morning (8 AM - 12 PM)</option>
                  <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                  <option value="evening">Evening (4 PM - 8 PM)</option>
                </select>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 flex justify-end gap-4">
              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                className="px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`${BUTTON_STYLES.primary} disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading ? "Submitting..." : "Confirm Booking ✓"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
