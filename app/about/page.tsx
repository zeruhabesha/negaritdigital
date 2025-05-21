"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import QuoteButton from "@/components/quote-button"

export default function AboutPage() {
  // Ensure page starts at the top when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="min-h-screen bg-charcoal">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-charcoal pt-20">
        {/* Background gradient */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-charcoal to-charcoal-800"></div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white">
                GET THE RIGHT PEOPLE, SKILLS, AND TOOLS - <span className="text-yellow">ALL THE TIME</span>
              </h1>
              <p className="text-gray-300 mb-8">
                Whether it's PPC, SEO, CRO, or analytics, we have the right people with the right skills and tools to
                get the job done. We're committed to providing transparent marketing services that help you succeed.
                We're not just another digital marketing agency.
              </p>
              <QuoteButton />
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <Image
                  src="/images/social-media-laptop.jpeg"
                  alt="Digital marketing analytics on laptop"
                  width={500}
                  height={500}
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Disruptive Section */}
      <section className="bg-yellow text-charcoal py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Meet Disruptive Advertising: The #1 Most Reviewed Digital Marketing Agency
          </h2>
          <p className="text-xl max-w-3xl mx-auto">
            We empower marketers to be authentic and experience transformative breakthroughs in their personal lives,
            careers, and communities.
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-charcoal text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-charcoal-800 rounded-full p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Authenticity</h3>
              <p className="text-gray-300 text-sm">
                We are transparent and honest in all our dealings. We believe in building trust through authentic
                relationships with our clients.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-charcoal-800 rounded-full p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Top Talent</h3>
              <p className="text-gray-300 text-sm">
                We hire and develop the best digital marketing professionals who are passionate about delivering
                exceptional results.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-charcoal-800 rounded-full p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <path d="M12 20V10"></path>
                  <path d="M18 20V4"></path>
                  <path d="M6 20v-4"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Strategy</h3>
              <p className="text-gray-300 text-sm">
                We develop customized strategies based on data and insights to help our clients achieve their business
                objectives.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-charcoal-800 rounded-full p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Breakthroughs</h3>
              <p className="text-gray-300 text-sm">
                We constantly push boundaries and find innovative solutions to help our clients break through plateaus
                and achieve new heights.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-charcoal-800 rounded-full p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Exclusivity</h3>
              <p className="text-gray-300 text-sm">
                We provide exclusive attention and customized solutions for each client, ensuring they receive the focus
                they deserve.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-full bg-yellow text-charcoal hover:bg-yellow-600 transition-colors"
            >
              TALK TO DISRUPTIVE
            </Link>
          </div>
        </div>
      </section>


      {/* Meet Our Team Section */}
      <section className="bg-charcoal py-20 border-t border-charcoal-700">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge
                variant="outline"
                className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
              >
                Our Team
              </Badge>
              <h2 className="text-3xl font-bold mb-4 text-white">Meet Our Team</h2>
              <p className="text-gray-300 mb-6">
                We're driven by a team of passionate digital marketing experts dedicated to delivering exceptional
                results. With a blend of creativity, data-driven strategies, and industry expertise, we work
                collaboratively to craft campaigns that drive growth and maximize ROI for your business.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-6 py-2 text-base font-medium rounded-full bg-yellow text-charcoal hover:bg-yellow-600 transition-colors"
              >
                LEARN MORE
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <Image
                  src="/images/designer-working.jpeg"
                  alt="Designer working on digital marketing project"
                  width={500}
                  height={500}
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="bg-charcoal py-20 border-t border-charcoal-700">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <Image
                  src="/images/team-meeting.jpeg"
                  alt="Team meeting discussing marketing strategy"
                  width={500}
                  height={500}
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
            </div>
            <div>
              <Badge
                variant="outline"
                className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
              >
                Our Purpose
              </Badge>
              <h2 className="text-3xl font-bold mb-4 text-white">Our Mission</h2>
              <p className="text-gray-300 mb-6">
                We exist to empower marketers to be authentic and experience transformative breakthroughs in their
                personal lives, careers, and communities. We're committed to creating lasting growth opportunities for
                our people and driving business results for our clients.
              </p>
              <Link
                href="/mission"
                className="inline-flex items-center justify-center px-6 py-2 text-base font-medium rounded-full bg-yellow text-charcoal hover:bg-yellow-600 transition-colors"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-charcoal py-20 border-t border-charcoal-700">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full">
              Our Principles
            </Badge>
            <h2 className="text-3xl font-bold text-white">Core Values</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-charcoal-800 rounded-full p-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Authentic</h3>
              <p className="text-gray-300 text-sm">
                We are genuine in our approach and transparent in our communications.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-charcoal-800 rounded-full p-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Inside Out</h3>
              <p className="text-gray-300 text-sm">
                We focus on internal growth that naturally extends to external success.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-charcoal-800 rounded-full p-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Proactive</h3>
              <p className="text-gray-300 text-sm">
                We anticipate challenges and take initiative to find solutions before problems arise.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-charcoal-800 rounded-full p-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-full"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                  <line x1="9" y1="9" x2="9.01" y2="9"></line>
                  <line x1="15" y1="9" x2="15.01" y2="9"></line>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-yellow">Win / Win / Win</h3>
              <p className="text-gray-300 text-sm">
                We create solutions where our clients, our team, and our company all succeed together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-charcoal py-20 border-t border-charcoal-700">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge
                variant="outline"
                className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
              >
                Our Vision
              </Badge>
              <h2 className="text-3xl font-bold mb-4 text-white">
                WE ENVISION A WORLD WHERE <span className="text-yellow">ONLY AUTHENTIC BRANDS WIN</span>
              </h2>
              <p className="text-gray-300 mb-6">
                We strive to create a fair, open, and honest marketplace where authentic brands thrive and inauthentic
                ones fail. We believe in transparency and integrity in all marketing efforts.
              </p>
              <div className="flex mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="#F5B731"
                    className="mr-1"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                ))}
              </div>
              <Link
                href="/vision"
                className="inline-flex items-center justify-center px-6 py-2 text-base font-medium rounded-full bg-yellow text-charcoal hover:bg-yellow-600 transition-colors"
              >
                LEARN MORE ABOUT US
              </Link>
            </div>
            <div>{/* Intentionally left empty to match the layout in the image */}</div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="bg-charcoal py-20 border-t border-charcoal-700">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge
                variant="outline"
                className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
              >
                Join Our Team
              </Badge>
              <h2 className="text-3xl font-bold mb-4 text-white">Careers</h2>
              <p className="text-gray-300 mb-6">
                Being a successful digital agency means we are at the forefront of the world of marketing and we are
                constantly creating an environment where we can thrive - professionally and personally.
              </p>
              <p className="text-gray-300 mb-6">
                We believe for our people to be their best, engaged, and proud of the growth they experience at
                Disruptive.
              </p>
              <Link
                href="/careers"
                className="inline-flex items-center justify-center px-6 py-2 text-base font-medium rounded-full bg-yellow text-charcoal hover:bg-yellow-600 transition-colors"
              >
                VIEW OPEN POSITIONS
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <Image
                  src="/images/analytics-visualization.jpeg"
                  alt="Data-driven marketing analytics"
                  width={500}
                  height={500}
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Let's Do This Section */}
      <section className="bg-yellow text-charcoal py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Let's Do This</h2>
              <p className="text-xl mb-6">READY TO GET IN TOUCH? GIVE US A SHOUT OR DROP US A LINE.</p>
            </div>
            <div className="flex justify-end"></div>
          </div>
        </div>
      </section>
    </main>
  )
}
