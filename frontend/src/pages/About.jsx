import React from "react";
import {
  MapPin,
  Camera,
  Bell,
  CheckCircle,
  Users,
  Shield,
  Smartphone,
  BarChart,
  MessageSquare,
  Clock,
  Globe,
} from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import bannerImg from "../assets/images/home-banner.jpeg"; // replace with your actual image

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const About = () => {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="container mx-auto px-6 lg:px-20 py-16 flex flex-col lg:flex-row items-center gap-10">
        <motion.div
          className="lg:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Connecting Citizens with Local Government
          </h1>
          <p className="text-lg leading-relaxed text-gray-600">
            Our civic reporting system empowers residents to easily report
            issues, track progress, and work together with local officials to
            build stronger, more responsive communities.
          </p>
        </motion.div>
        <motion.div
          className="lg:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={bannerImg}
            alt="Civic Reporting"
            className="rounded-xl shadow-lg"
          />
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-50 py-12">
        <motion.div
          className="container mx-auto px-6 lg:px-20 text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md text-gray-600">
            We believe in the power of civic engagement and transparent
            governance. Our platform bridges the gap between citizens and local
            government by providing an accessible, efficient way to report
            community issues and track their resolution. Together, we’re
            building more responsive, accountable, and livable communities.
          </p>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-6 lg:px-20 py-16 text-center">
        <h2 className="text-2xl font-semibold mb-10">How It Works</h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {[
            {
              icon: <Camera className="w-8 h-8 text-indigo-600 mb-3" />,
              title: "Report an Issue",
              desc: "Take a photo and describe the problem in your community.",
            },
            {
              icon: <MapPin className="w-8 h-8 text-indigo-600 mb-3" />,
              title: "Add Location",
              desc: "Pin the exact location on the map so officials can act quickly.",
            },
            {
              icon: <Bell className="w-8 h-8 text-indigo-600 mb-3" />,
              title: "Get Updates",
              desc: "Receive notifications as your report moves through the process.",
            },
            {
              icon: <CheckCircle className="w-8 h-8 text-indigo-600 mb-3" />,
              title: "See Results",
              desc: "Track progress and know when issues are resolved.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="p-6 bg-white rounded-lg shadow-md flex flex-col items-center hover:shadow-xl transition"
              variants={fadeInUp}
            >
              {item.icon}
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Platform Features */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 lg:px-20 text-center">
          <h2 className="text-2xl font-semibold mb-10">Platform Features</h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[
              {
                icon: <Users className="w-7 h-7 text-indigo-600 mb-2" />,
                title: "Community Engagement",
                desc: "Foster collaboration between residents and officials.",
              },
              {
                icon: <Clock className="w-7 h-7 text-indigo-600 mb-2" />,
                title: "24/7 Reporting",
                desc: "Report issues anytime, ensuring problems are addressed fast.",
              },
              {
                icon: <BarChart className="w-7 h-7 text-indigo-600 mb-2" />,
                title: "Data Analytics",
                desc: "Officials can track trends and allocate resources better.",
              },
              {
                icon: <Shield className="w-7 h-7 text-indigo-600 mb-2" />,
                title: "Secure & Private",
                desc: "Your data is protected with enterprise-grade security.",
              },
              {
                icon: <Smartphone className="w-7 h-7 text-indigo-600 mb-2" />,
                title: "Mobile-First Design",
                desc: "Optimized for smartphones for easy issue reporting.",
              },
              {
                icon: <MessageSquare className="w-7 h-7 text-indigo-600 mb-2" />,
                title: "Two-Way Communication",
                desc: "Stay informed with updates and chat with officials.",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="p-6 bg-white rounded-lg shadow-md text-center hover:shadow-xl transition"
                variants={fadeInUp}
              >
                {feature.icon}
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Impact Section with CountUp + Pop */}
      <section className="container mx-auto px-6 lg:px-20 py-16 text-center">
        <h2 className="text-2xl font-semibold mb-10">Making an Impact</h2>
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {[
            { stat: 15000, suffix: "+", label: "Issues Reported", icon: Globe },
            { stat: 89, suffix: "%", label: "Resolution Rate", icon: CheckCircle },
            { stat: 48, suffix: " hrs", label: "Avg Response Time", icon: Clock },
            { stat: 25, suffix: "+", label: "Partner Cities", icon: Users },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="p-6 bg-white rounded-lg shadow-md flex flex-col items-center hover:shadow-xl transition"
              variants={fadeInUp}
              transition={{ delay: idx * 0.3, duration: 0.6 }}
            >
              <item.icon className="w-8 h-8 text-indigo-600 mb-3" />
              <motion.h3
                className="text-2xl font-bold text-indigo-600"
                initial={{ scale: 1 }}
                whileInView={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6, delay: 2.5 + idx * 0.3 }}
                viewport={{ once: true }}
              >
                <CountUp
                  start={0}
                  end={item.stat}
                  duration={2.5}
                  suffix={item.suffix}
                  enableScrollSpy
                  scrollSpyOnce
                />
              </motion.h3>
              <p className="text-gray-600">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default About;
