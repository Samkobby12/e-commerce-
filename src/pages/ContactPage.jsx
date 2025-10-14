import React from "react";
import { Facebook, Instagram, Twitter} from "lucide-react";
import { Link } from "react-router-dom"

function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6">
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        Contact <span className="text-blue-600">GoalConnect</span>
      </h1>
      <p className="text-center mb-12 max-w-2xl mx-auto text-gray-700 text-lg">
        Have a question, suggestion, or feedback? Reach out to us using the information below 
        or connect with us on social media.
      </p>

      <div className="max-w-2xl mx-auto space-y-8 text-center">
        <div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Address</h2>
          <p className="text-gray-600">
            Veddeler Brückenstraße 10, Hamburg, Germany
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Email</h2>
          <p className="text-gray-600">support@GoalConnect.com</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Phone</h2>
          <p className="text-gray-600">+49 123 456 789</p>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Follow Us</h2>
          <div className="flex justify-center space-x-6 text-gray-700 dark:text-gray-300">
            <Link to="/facebook" className="hover:text-blue-600 transition"><Facebook className="h-6 w-6" /></Link>
            <Link to="/instagram" className="hover:text-blue-600 transition"><Instagram  className="h-6 w-6" /></Link>
            <Link to="/twitter" className="hover:text-blue-600 transition"><Twitter className="h-6 w-6" /></Link>
          </div>
        </div>
      </div>
    </div>
    </main>
  );
}

export default ContactPage;
