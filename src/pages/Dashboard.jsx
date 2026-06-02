import { Link } from "react-router-dom";
import Header from "../components/Header";
import ScrollFloat from "../components/ScrollFloat";

export default function Dashboard() {

  return (

    <div className="min-h-screen bg-gray-100">

      <Header />

      {/* HERO SECTION */}

      <div className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-20 px-8">

        <div className="max-w-7xl mx-auto">

         <ScrollFloat
  animationDuration={1}
  ease="back.inOut(2)"
  stagger={0.03}
  textClassName="
  text-5xl
  font-bold
  mb-6
  leading-tight
  text-white
  "
>
  Welcome to Thiran360AI
</ScrollFloat>

          <p className="text-xl text-gray-200 max-w-3xl">
            A Global Software Powerhouse Where Innovation Meets Excellence.
            Empowering industries through AI, IoT, Web, Mobile, and Automation Solutions.
          </p>

          <div className="mt-8 flex gap-5">

            <Link
              to="/employees"
              className="bg-white text-blue-800 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
            >
              Manage Employees
            </Link>

            <Link
              to="/departments"
              className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-blue-800 transition"
            >
              View Departments
            </Link>

          </div>

        </div>

      </div>

      {/* DASHBOARD CARDS */}

      <div className="max-w-7xl mx-auto px-8 py-12">

        <h2 className="text-4xl font-bold mb-8 text-gray-800">
          Dashboard
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <Link
            to="/employees"
            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 border-l-8 border-blue-600"
          >

            <h2 className="text-3xl font-bold text-blue-700 mb-4">
              Employees
            </h2>

            <p className="text-gray-600">
              Manage employee profiles, records, onboarding,
              and department allocations efficiently.
            </p>

          </Link>

          <Link
            to="/attendance"
            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 border-l-8 border-green-600"
          >

            <h2 className="text-3xl font-bold text-green-700 mb-4">
              Attendance
            </h2>

            <p className="text-gray-600">
              Track daily attendance, employee working hours,
              and monitor productivity in real time.
            </p>

          </Link>

          <Link
            to="/payroll"
            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 border-l-8 border-yellow-500"
          >

            <h2 className="text-3xl font-bold text-yellow-600 mb-4">
              Payroll
            </h2>

            <p className="text-gray-600">
              Manage salary processing, employee payments,
              bonuses, and payroll reports seamlessly.
            </p>

          </Link>

        </div>

      </div>

      {/* SERVICES SECTION */}

      <div className="bg-white py-16 px-8">

        <div className="max-w-7xl mx-auto">

         <ScrollFloat
  stagger={0.02}
  textClassName="
  text-4xl
  font-bold
  text-center
  text-black
  "
>
  Our Services
</ScrollFloat>

          <p className="text-center text-gray-600 mb-12">
            We offer comprehensive technology solutions tailored to your business needs
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                Web Development
              </h3>

              <p className="text-gray-600">
                Responsive and scalable web applications built using
                React, Next.js, and Tailwind CSS.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-green-700 mb-4">
                Android & IOS Development
              </h3>

              <p className="text-gray-600">
                Cross-platform Android and iOS applications using
                Flutter and React Native.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-purple-700 mb-4">
                IoT Solutions
              </h3>

              <p className="text-gray-600">
                Smart automation systems including GPS tracking,
                home automation, and industrial monitoring.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-red-700 mb-4">
                Backend & DevOps
              </h3>

              <p className="text-gray-600">
                REST APIs, Docker, Kubernetes, CI/CD pipelines,
                and scalable backend architectures.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-yellow-600 mb-4">
                Digital Marketing
              </h3>

              <p className="text-gray-600">
                SEO, SEM, branding, and social media campaigns
                designed for business growth.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* PRODUCTS SECTION */}

      <div className="bg-gray-100 py-16 px-8">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-4">
            Our Products
          </h2>

          <p className="text-center text-gray-600 mb-12">
            Reshaping industries with automation, AI, and innovation.
          </p>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <h3 className="text-3xl font-bold text-blue-700 mb-4">
                IoT - Smart Monitoring & Automation
              </h3>

              <ul className="space-y-3 text-gray-600">

                <li>• Home and Industry Automation</li>

                <li>• Smart Monitoring System</li>

                <li>• GPS Tracking</li>

                <li>• Real-time energy monitoring</li>

                <li>• Secure door lock systems</li>

              </ul>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <h3 className="text-3xl font-bold text-green-700 mb-4">
                Corporate & Business Automation
              </h3>

              <p className="text-gray-600 leading-8">
                Streamline HR, project management, finance,
                bookings, and order management with a centralized
                automation ecosystem for modern businesses.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <h3 className="text-3xl font-bold text-purple-700 mb-4">
                Web Applications
              </h3>

              <ul className="space-y-3 text-gray-600">

                <li>• Capture360</li>

                <li>• Libro360AI</li>

                <li>• Property360</li>

              </ul>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <h3 className="text-3xl font-bold text-red-700 mb-4">
                Mobile Applications
              </h3>

              <ul className="space-y-3 text-gray-600">

                <li>• Ecom360</li>

                <li>• Thiran Telematics</li>

                <li>• Kovais</li>

              </ul>

            </div>

          </div>

        </div>

      </div>

      {/* ABOUT US */}

      <div className="bg-white py-16 px-8">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-10">
            About Us
          </h2>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-gray-50 p-8 rounded-3xl shadow-lg">

              <h3 className="text-3xl font-bold text-blue-700 mb-5">
                Our Story
              </h3>

              <p className="text-gray-600 leading-8">
                The name “Thiran” symbolizes talent and ability.
                Our 360° approach ensures holistic digital solutions
                powered by Artificial Intelligence and innovation.
              </p>

            </div>

            <div className="bg-gray-50 p-8 rounded-3xl shadow-lg">

              <h3 className="text-3xl font-bold text-green-700 mb-5">
                Vision & Mission
              </h3>

              <p className="text-gray-600 leading-8">
                To become a global leader in intelligent digital transformation
                through creativity, technology, and strategy-driven innovation.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* CEO SECTION */}

      <div className="bg-gradient-to-r from-indigo-900 to-blue-900 text-white py-16 px-8">

        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            Meet Our CEO
          </h2>

          <h3 className="text-3xl font-semibold mb-4">
            Maanickavasagar G
          </h3>

          <p className="text-xl text-gray-200 mb-4">
            Chief Executive Officer & Founder
          </p>

          <p className="text-lg italic text-gray-300">
            "At Thiran, our vision is to empower innovation through intelligence —
            creating tech that doesn't just work, but inspires."
          </p>

        </div>

      </div>

      {/* CONTACT */}

      <div className="bg-black text-white py-12 px-8">

        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            Contact Us
          </h2>

          <p className="text-gray-300 text-lg">
            Email: info@thiran360ai.com
          </p>

          <p className="text-gray-300 text-lg">
            Phone: +91 9876543210
          </p>

          <p className="text-gray-300 text-lg">
            Location: Tamil Nadu, India
          </p>

        </div>

      </div>

    </div>
  );
}