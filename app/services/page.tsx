"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

export default function ServicesPage() {
  // Ensure page starts at the top when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="bg-charcoal-900 text-white">
      {/* Hero Section */}
      <section className="relative bg-charcoal-900 pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Our Core <span className="text-yellow">Services.</span>
              </h1>
              <p className="text-gray-300 mb-6 max-w-lg">
                At ነጋሪት, we specialize in full digital marketing and website development, helping businesses grow their
                online presence with tailored solutions. Our services include: Website Design &amp; Development, SEO
                &amp; Content Marketing, Social Media &amp; PPC Management.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Get Started Today
              </Link>
            </div>
            <div className="md:w-1/2 flex justify-end">
              <div className="w-full max-w-md">
                <Image
                  src="/images/hero-digital.jpeg"
                  alt="Digital Marketing Services"
                  width={400}
                  height={400}
                  className="rounded-lg w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-charcoal-800 transform -skew-y-2 origin-left z-0"></div>
      </section>

      {/* ERP and CRM Section */}
      <section className="bg-charcoal-800 py-16 relative" id="market">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 flex justify-center">
              <div className="w-full max-w-sm">
                <Image
                  src="/images/team-meeting.jpeg"
                  alt="ERP and CRM System"
                  width={400}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-4 text-yellow">Market Research</h2>
              <p className="text-gray-300 mb-6">
                Gain a competitive edge with data-driven insights into your market, competitors, and customers. Our
                research methodologies—from surveys to competitor analysis—help you identify opportunities, mitigate
                risks, and make informed business decisions.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Web Design Section */}
      <section className="bg-charcoal-900 py-16" id="web">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-4 text-yellow">Web Design & Development</h2>
              <p className="text-gray-300 mb-6">
                Transform your digital presence with sleek, high-performance websites and apps designed to convert. From
                responsive designs to seamless functionality, we handle every step—including hosting, testing, and
                debugging—to deliver flawless user experiences.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Discover More
              </Link>
            </div>
            <div className="md:w-1/2 order-1 md:order-2 flex justify-center">
              <div className="w-full max-w-sm">
                <Image
                  src="/images/seo-visualization.jpeg"
                  alt="Web Design and Development"
                  width={400}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branding Section */}
      <section className="bg-charcoal-800 py-16" id="graphic">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 flex justify-center">
              <div className="w-full max-w-sm">
                <Image
                  src="/images/digital-marketing-icons.jpeg"
                  alt="Branding and Graphic Design"
                  width={400}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-4 text-yellow">International Graphic Design</h2>
              <p className="text-gray-300 mb-6">
                Elevate your brand with visually striking and strategically crafted designs that capture attention and
                convey your message seamlessly. Our expertise ensures your visuals leave a lasting impression.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* US Tiktok Section */}
      <section className="bg-charcoal-900 py-16" id="us">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-4 text-yellow">US Tiktok Account Installation</h2>
              <p className="text-gray-300 mb-6">
                Establish a strong TikTok presence in the competitive US market with a fully optimized account designed
                for maximum visibility and engagement. Our service includes strategic account setup, tailored content
                planning, targeted hashtag research, and geotargeting to ensure your content reaches the right audience.
                Perfect for brands and creators looking to grow their influence and connect with US-based users.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Discover More
              </Link>
            </div>
            <div className="md:w-1/2 order-1 md:order-2 flex justify-center">
              <div className="w-full max-w-sm">
                <Image
                  src="/images/analytics-3d.jpeg"
                  alt="US Tiktok Account Installation"
                  width={400}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SMM */}
      <section className="bg-charcoal-800 py-16" id="social">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 flex justify-center">
              <div className="w-full max-w-sm">
                <Image
                  src="/images/social-media-laptop.jpeg"
                  alt="Social Media Marketing"
                  width={400}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-4 text-yellow">Social Media Marketing</h2>
              <p className="text-gray-300 mb-6">
                Boost your brand's visibility and foster meaningful engagement with tailored social media strategies.
                Our experts craft platform-specific campaigns, high-quality content, and proactive community management
                to grow your audience and drive results. Paid social advertising ensures targeted reach for maximum
                impact.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Video Editing Section */}
      <section className="bg-charcoal-900 py-16" id="video">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-4 text-yellow">Professional Video Editing</h2>
              <p className="text-gray-300 mb-6">
                Turn raw footage into polished, engaging videos that captivate your audience. Our expert editing
                services include cutting-edge motion graphics, precise color correction, and professional audio mixing
                to ensure your content stands out. Ideal for businesses, influencers, and marketers aiming to deliver
                high-quality visual stories.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Discover More
              </Link>
            </div>
            <div className="md:w-1/2 order-1 md:order-2 flex justify-center">
              <div className="w-full max-w-sm">
                <Image
                  src="/images/digital-globe.jpeg"
                  alt="Professional Video Editing"
                  width={400}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="bg-charcoal-900 py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Additional <span className="text-yellow">Services.</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              We provide a wide range of professional services to help your business grow and succeed online. Our team
              of experts is dedicated to delivering high-quality solutions tailored to your specific needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-charcoal-800 p-4 rounded-lg inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Website Content Creation</h3>
              <p className="text-gray-300">
                Our skilled content creators craft engaging and SEO-friendly content that resonates with your audience
                and drives conversions.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-charcoal-800 p-4 rounded-lg inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Digital Marketing & Consulting</h3>
              <p className="text-gray-300">
                We help you develop effective marketing strategies to reach your target audience and achieve your
                business goals.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-charcoal-800 p-4 rounded-lg inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Website Maintenance</h3>
              <p className="text-gray-300">
                We provide ongoing website maintenance services to ensure your site remains secure, up-to-date, and
                performing optimally.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Value-Added Services Section */}
      <section className="bg-charcoal-800 py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Value-Added <span className="text-yellow">Services.</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Enhance your online presence with our specialized services designed to give your business a competitive
              edge in the digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-charcoal-700 p-4 rounded-lg inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Design System Creation</h3>
              <p className="text-gray-300">
                We develop comprehensive design systems that ensure brand consistency across all digital touchpoints.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-charcoal-700 p-4 rounded-lg inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Microsoft Cloud Solutions</h3>
              <p className="text-gray-300">
                We implement and manage Microsoft cloud services to improve your business productivity and
                collaboration.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-charcoal-700 p-4 rounded-lg inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Photography Hub</h3>
              <p className="text-gray-300">
                We offer professional photography services to showcase your products, services, and team in the best
                light.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-charcoal-700 p-4 rounded-lg inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14v-4z"
                  />
                  <rect x="3" y="6" width="12" height="12" rx="2" ry="2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Film Studio Production</h3>
              <p className="text-gray-300">
                We create high-quality video content that tells your brand story and engages your audience effectively.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
            >
              Schedule a Discovery Session
            </Link>
          </div>
        </div>
      </section>

      {/* The WubSites Difference Section */}
      <section className="bg-charcoal-900 py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              The <span className="text-yellow">ነጋሪት</span> Difference
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              We deliver high-quality solutions that set us apart from the competition. Our commitment to excellence and
              customer satisfaction is at the core of everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-charcoal-800 p-4 rounded-full inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Expertise in UX/UI Design</h3>
              <p className="text-gray-300">
                Our team of experienced designers creates intuitive and engaging user experiences that drive results.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-charcoal-800 p-4 rounded-full inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Focus on Local Businesses</h3>
              <p className="text-gray-300">
                We specialize in helping local businesses establish a strong online presence and compete effectively.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-charcoal-800 p-4 rounded-full inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Client Support</h3>
              <p className="text-gray-300">
                We provide round-the-clock support to ensure your digital assets are always performing at their best.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-charcoal-800 p-4 rounded-full inline-block mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Agile Focused Approach</h3>
              <p className="text-gray-300">
                Our agile methodology ensures quick iterations and continuous improvement throughout the project
                lifecycle.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
            >
              Learn More About Our Approach
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-charcoal-800 py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
              <div className="w-full max-w-sm">
                <Image
                  src="/images/user-profiles.jpeg"
                  alt="Professional pointing at viewer"
                  width={400}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="md:w-1/2 md:pl-12">
              <h2 className="text-4xl font-bold mb-4">
                Are You Ready to <br />
                <span className="text-yellow">Get Started?</span>
              </h2>
              <p className="text-gray-300 mb-6">
                Take the first step towards transforming your online presence. Our team is ready to help you achieve
                your business goals with our comprehensive digital solutions.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Client List Section */}
      <section className="bg-charcoal-700 py-16 rounded-lg mx-4 md:mx-8 my-16 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h3 className="text-yellow font-medium mb-2">Are you prepared to join our next success story?</h3>
              <h2 className="text-3xl font-bold mb-4">Join Our Client List</h2>
              <p className="text-gray-300 mb-6">
                Join our growing list of satisfied clients who have transformed their online presence with our expert
                services. We're committed to helping businesses of all sizes succeed in the digital landscape.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-yellow text-charcoal-900 font-medium rounded-full hover:bg-yellow-400 transition-colors"
              >
                Contact Us
              </Link>
            </div>
            <div className="md:w-1/2 flex justify-end">
              <div className="w-full max-w-sm">
                <Image
                  src="/images/growth-chart.jpeg"
                  alt="Client Growth Chart"
                  width={400}
                  height={300}
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
