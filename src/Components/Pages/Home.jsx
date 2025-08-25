import React from 'react'
import Silk from './Silk'
import SpotlightCard from '../SpotlightCard'
import { useState } from "react";
import VideoPlayer from '../VideoPlayer';
import Navbar from '../Navbar';

function Home() {
  return (
  
   
<>
<Navbar/> 
  <meta charSet="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AgroSmart - Automated Agriculture Solution</title>
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
  />
  <style
    dangerouslySetInnerHTML={{
      __html:
        "\n        @keyframes fadeIn {\n            from { opacity: 0; transform: translateY(20px); }\n            to { opacity: 1; transform: translateY(0); }\n        }\n        \n        .animate-fade-in {\n            animation: fadeIn 1s ease-out forwards;\n        }\n        \n        /* Custom gradient */\n        .hero-gradient {\n            background: linear-gradient(135deg, #38A169 0%, #68D391 50%, #9AE6B4 100%);\n        }\n        \n        /* Sensor animation */\n        @keyframes pulse {\n            0% { transform: scale(1); }\n            50% { transform: scale(1.05); }\n            100% { transform: scale(1); }\n        }\n        \n        .pulse-animation {\n            animation: pulse 3s infinite;\n        }\n        \n        /* Responsive adjustments */\n        @media (max-width: 640px) {\n            .mobile-stack {\n                flex-direction: column;\n            }\n        }\n    "
    }}
  />

  {/* Hero Section */}
  <div className="hero-gradient text-white">
    <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
      <div className="text-center animate-fade-in">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Revolutionizing Agriculture with Automation
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-xl">
          Our IoT-based automated agriculture system optimizes crop growth,
          reduces water waste, and increases yields using smart sensors and AI.
        </p>
        <div className="mt-10 flex justify-center space-x-4">
          <a
            href="#demo"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-green-700 bg-white hover:bg-green-50"
          >
            <i className="fas fa-play-circle mr-2" /> Watch Demo
          </a>
          <a
            href="#system"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-800 bg-opacity-80 hover:bg-opacity-100"
          >
            <i className="fas fa-info-circle mr-2" /> Learn More
          </a>
        </div>
      </div>
    </div>

  </div>
  {/* Features Section */}
  <div id="features" className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl animate-fade-in">
          Smart Agriculture Features
        </h2>
        <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
          Our system provides comprehensive solutions for modern agricultural
          challenges
        </p>
      </div>
      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center h-12 w-12 rounded-md bg-green-600 text-white items-center mb-4">
            <i className="fas fa-water text-xl" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Automated Irrigation
          </h3>
          <p className="text-gray-600">
            Smart soil moisture sensors trigger watering only when needed,
            reducing water usage by up to 40% compared to traditional methods.
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center h-12 w-12 rounded-md bg-green-600 text-white items-center mb-4">
            <i className="fas fa-leaf text-xl" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Plant Health Monitoring
          </h3>
          <p className="text-gray-600">
            Computer vision analyzes plant leaves for early detection of
            diseases and nutrient deficiencies, allowing for prompt treatment.
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center h-12 w-12 rounded-md bg-green-600 text-white items-center mb-4">
            <i className="fas fa-mobile-alt text-xl" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Mobile Dashboard
          </h3>
          <p className="text-gray-600">
            Real-time field data accessible from anywhere through our mobile app
            with alerts and recommendations for optimal crop management.
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center h-12 w-12 rounded-md bg-green-600 text-white items-center mb-4">
            <i className="fas fa-cloud-sun text-xl" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Weather Integration
          </h3>
          <p className="text-gray-600">
            Local weather forecasts automatically adjust irrigation schedules
            and provide frost warnings to protect sensitive crops.
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center h-12 w-12 rounded-md bg-green-600 text-white items-center mb-4">
            <i className="fas fa-chart-pie text-xl" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Yield Prediction
          </h3>
          <p className="text-gray-600">
            Advanced algorithms analyze growth patterns and environmental
            factors to predict harvest yields with remarkable accuracy.
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center h-12 w-12 rounded-md bg-green-600 text-white items-center mb-4">
            <i className="fas fa-robot text-xl" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Automation Control
          </h3>
          <p className="text-gray-600">
            Remotely control greenhouses, irrigation systems, and other farm
            equipment through our unified automation platform.
          </p>
        </div>
      </div>
    </div>
  </div>
  {/* Technology Stack */}
  <div id="technology" className="py-16 bg-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl animate-fade-in">
          Our Technology Stack
        </h2>
        <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
          Combining cutting-edge technologies for agricultural innovation
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
        <div className="col-span-2 md:col-span-4 flex justify-center mb-8">
          <div className="relative w-full h-48 bg-white rounded-xl shadow-md flex items-center justify-center">
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg pulse-animation">
              <i className="fas fa-microchip text-white text-2xl" />
            </div>
            <div className="absolute -bottom-6 left-1/4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg pulse-animation">
              <i className="fas fa-satellite-dish text-white text-2xl" />
            </div>
            <div className="absolute -top-6 right-1/4 w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg pulse-animation">
              <i className="fas fa-cloud text-white text-2xl" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center shadow-lg pulse-animation">
              <i className="fas fa-brain text-white text-2xl" />
            </div>
            <div className="text-center p-6 mt-8">
              <h3 className="text-xl font-bold text-gray-800">
                Integrated Smart System
              </h3>
              <p className="text-gray-600 mt-2">
                IoT, Cloud Computing, and AI working together
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center mb-4">
            <i className="fas fa-sensor-on text-green-600 text-4xl" />
          </div>
          <h3 className="text-lg font-medium text-center text-gray-900">
            IoT Sensors
          </h3>
          <ul className="mt-4 text-gray-600 text-sm space-y-2">
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Soil moisture, temperature, and humidity</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Low-power, long-range wireless</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Solar-powered options available</span>
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center mb-4">
            <i className="fas fa-network-wired text-blue-600 text-4xl" />
          </div>
          <h3 className="text-lg font-medium text-center text-gray-900">
            Connectivity
          </h3>
          <ul className="mt-4 text-gray-600 text-sm space-y-2">
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>LoRaWAN for wide-area coverage</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>4G/5G cellular connectivity</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Edge computing capabilities</span>
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center mb-4">
            <i className="fas fa-brain text-purple-600 text-4xl" />
          </div>
          <h3 className="text-lg font-medium text-center text-gray-900">
            AI &amp; Analytics
          </h3>
          <ul className="mt-4 text-gray-600 text-sm space-y-2">
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Machine learning for predictions</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Computer vision for plant health</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Customizable decision algorithms</span>
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition duration-300">
          <div className="flex justify-center mb-4">
            <i className="fas fa-cloud text-blue-400 text-4xl" />
          </div>
          <h3 className="text-lg font-medium text-center text-gray-900">
            Cloud Platform
          </h3>
          <ul className="mt-4 text-gray-600 text-sm space-y-2">
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Real-time data visualization</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>Historical data analysis</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check text-green-500 mt-1 mr-2" />
              <span>API for integration with other systems</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-12 bg-white rounded-xl shadow-md overflow-hidden">
        <div className="md:flex">
          <div className="md:flex-shrink-0 md:w-1/2 bg-green-600 flex items-center justify-center p-8">
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789"
              alt="Smart farming"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="p-8 md:w-1/2">
            <div className="uppercase tracking-wide text-sm text-green-600 font-semibold">
              System Architecture
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-gray-900">
              How It Works
            </h2>
            <p className="mt-4 text-gray-600">
              Our automated agriculture system collects sensor data from the
              field and processes it through our intelligent decision engine.
            </p>
            <div className="mt-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-green-100 rounded-md p-2">
                  <i className="fas fa-1 text-green-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Data Collection
                  </h3>
                  <p className="mt-1 text-gray-600">
                    Network of IoT sensors deployed across the field collect
                    real-time environmental and plant data.
                  </p>
                </div>
              </div>
              <div className="flex items-start mt-6">
                <div className="flex-shrink-0 bg-green-100 rounded-md p-2">
                  <i className="fas fa-2 text-green-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Data Processing
                  </h3>
                  <p className="mt-1 text-gray-600">
                    Edge computing processes raw data and our cloud platform
                    analyzes trends using machine learning models.
                  </p>
                </div>
              </div>
              <div className="flex items-start mt-6">
                <div className="flex-shrink-0 bg-green-100 rounded-md p-2">
                  <i className="fas fa-3 text-green-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Automated Actions
                  </h3>
                  <p className="mt-1 text-gray-600">
                    The system automatically triggers irrigation, alerts farmers
                    about issues, and provides recommendations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Demo Video */}
  <div id="demo" className="py-16 bg-green-800 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl animate-fade-in">
          System Demonstration
        </h2>
        <p className="mt-4 max-w-2xl text-xl text-green-100 mx-auto">
          See our automated agriculture system in action
        </p>
      </div>
      <VideoPlayer />
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 text-center">
        <div className="bg-green-900 bg-opacity-50 p-6 rounded-lg">
          <div className="text-green-300 text-4xl mb-4">
            <i className="fas fa-water" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Water Savings</h3>
          <p className="text-green-100">
            Up to 60% reduction in water usage while maintaining optimal crop
            growth conditions.
          </p>
        </div>
        <div className="bg-green-900 bg-opacity-50 p-6 rounded-lg">
          <div className="text-green-300 text-4xl mb-4">
            <i className="fas fa-chart-line" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Yield Increase</h3>
          <p className="text-green-100">
            Average 20-30% increase in crop yields through precise environmental
            control.
          </p>
        </div>
        <div className="bg-green-900 bg-opacity-50 p-6 rounded-lg">
          <div className="text-green-300 text-4xl mb-4">
            <i className="fas fa-clock" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Labor Reduction</h3>
          <p className="text-green-100">
            50-70% reduction in manual labor requirements for field monitoring.
          </p>
        </div>
      </div>
    </div>
  </div>
  {/* Team Section */}
  <div id="team" className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl animate-fade-in">
          Our Team
        </h2>
        <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
          Development of Soft Programmable Logic Controllers for Precision Agriculture Applications
        </p>
      </div>
      <div className="mt-12 flex justify-center grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 ">
        
        <div className="text-center">
          <div className="h-48 w-48 mx-auto rounded-full overflow-hidden shadow-lg mb-4">
            <img
              src="../../images/niduwara.jpg"
              alt="Team member"
              className="h-full w-full object-cover"
            />
          </div>
          <h3 className="text-lg font-medium text-gray-900">N.N.J. Gamage (E/20/111)</h3>
          <p className="text-green-600">Department of Electronic and Electrical Engineering</p>
          <p className="mt-2 text-gray-600">Backend Systems</p>
          <div className="mt-3 flex justify-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fab fa-linkedin" />
            </a>
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fab fa-github" />
            </a>
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fas fa-envelope" />
            </a>
          </div>
        </div>
        <div className="text-center">
          <div className="h-48 w-48 mx-auto rounded-full overflow-hidden shadow-lg mb-4">
            <img
              src="../../images/marlon.jpg"
              alt="Team member"
              className="h-full w-full object-cover"
            />
          </div>
          <h3 className="text-lg font-medium text-gray-900">Marlon Ekanayake</h3>
          <p className="text-green-600">Department of Electronic and Electrical Engineering</p>
          <p className="mt-2 text-gray-600">
            Hardware
          </p>
          <div className="mt-3 flex justify-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fab fa-linkedin" />
            </a>
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fab fa-github" />
            </a>
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fas fa-envelope" />
            </a>
          </div>
        </div>
        <div className="text-center">
          <div className="h-48 w-48 mx-auto rounded-full overflow-hidden shadow-lg mb-4">
            <img
              src="../../images/pasindu.jpg"
              alt="Team member"
              className="h-full w-full object-cover"
            />
          </div>
          <h3 className="text-lg font-medium text-gray-900">P.M.Wickramanayake</h3>
          <p className="text-green-600">Department of Electronic and Electrical Engineering</p>
          <p className="mt-2 text-gray-600">UX/UI , Frontend</p>
          <div className="mt-3 flex justify-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fab fa-linkedin" />
            </a>
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fab fa-github" />
            </a>
            <a href="#" className="text-gray-400 hover:text-green-600">
              <i className="fas fa-envelope" />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-16 text-center">
        <h3 className="text-xl font-medium text-gray-900">Project Advisors</h3>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="text-lg font-medium text-gray-900">
              Prof. Lilantha Samaranayake
            </h4>
            <p className="text-green-600">Dean - Faculty of Engineering</p>
            <p className="mt-2 text-gray-600">Main Supervisor</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="text-lg font-medium text-gray-900">
              Prof. Janaka Ekanayake
            </h4>
            <p className="text-green-600">Department of Electronic and Electrical Engineering</p>
            <p className="mt-2 text-gray-600">
              
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Contact Section */}
  <div id="contact" className="py-16 bg-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl animate-fade-in">
          Contact Us
        </h2>
        <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
          Interested in our project? Get in touch with our team
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="bg-white p-8 rounded-xl shadow-md">
          <h3 className="text-xl font-medium text-gray-900 mb-6">
            Send us a message
          </h3>
          <form>
            <div className="mb-6">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="John Doe"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="john@example.com"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Inquiry about your project"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Your message here..."
                defaultValue={""}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
        <div>
          <div className="bg-white p-8 rounded-xl shadow-md mb-8">
            <h3 className="text-xl font-medium text-gray-900 mb-6">
              Project Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                  <i className="fas fa-university text-green-600 text-xs" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">
                    [Your University Name]
                  </p>
                  <p className="text-sm text-gray-500">
                    Computer Engineering Department
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                  <i className="fas fa-calendar-alt text-green-600 text-xs" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">
                    Project Duration
                  </p>
                  <p className="text-sm text-gray-500">
                    September 2023 - May 2024
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                  <i className="fas fa-envelope text-green-600 text-xs" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">Email</p>
                  <p className="text-sm text-gray-500">
                    agrosmart@university.edu
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h3 className="text-xl font-medium text-gray-900 mb-6">
              GitHub Repository
            </h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="flex items-center">
                <i className="fab fa-github text-gray-700 text-3xl mr-4" />
                <div>
                  <p className="font-medium">AgroSmart</p>
                  <p className="text-sm text-gray-600">
                    Automated Agriculture System
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  <i className="fas fa-star mr-1" /> 128 stars
                </span>
                <span className="text-gray-500">
                  <i className="fas fa-code-branch mr-1" /> 42 forks
                </span>
              </div>
              <a
                href="#"
                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-800 hover:bg-gray-700"
              >
                <i className="fab fa-github mr-2" /> View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Footer */}
  <footer className="bg-gray-900 text-white">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">AgroSmart</h3>
          <p className="text-gray-400">
            An IoT-based automated agriculture system developed as a final year
            project by Computer Engineering students at [Your University].
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#features"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#technology"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                Technology
              </a>
            </li>
            <li>
              <a
                href="#team"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                Team
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-twitter text-xl" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-linkedin text-xl" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-github text-xl" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-youtube text-xl" />
            </a>
          </div>
          <div className="mt-6">
            <a
              href="#"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-gray-900 bg-white hover:bg-gray-200"
            >
              <i className="fas fa-download mr-2" /> Download Project Report
            </a>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
        <p>© 2024 AgroSmart - Final Year Project. All rights reserved.</p>
      </div>
    </div>
  </footer>
  {/* Back to top button */}
  <button
    id="back-to-top"
    className="fixed bottom-8 right-8 bg-green-600 text-white p-3 rounded-full shadow-lg opacity-0 invisible transition-all duration-300"
  >
    <i className="fas fa-arrow-up" />
  </button>
</>


    
    
  )
}

export default Home