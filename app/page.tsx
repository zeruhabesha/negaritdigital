"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import TestimonialCarousel from "@/components/testimonial-carousel";
import ClientLogos from "@/components/client-logos";
import ServiceCard from "@/components/service-card";
import QuoteButton from "@/components/quote-button";
import CountUp from "@/components/count-up";

export default function Home() {
  // Ensure page starts at the top when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-charcoal">
      {/* Hero Section - Centered text without image */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-charcoal">
        {/* Background gradient */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-charcoal to-charcoal-800"></div>

        {/* Content */}
        <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-r from-yellow-400 to-yellow rounded-full px-4 py-2 flex space-x-2 animate-pulse">
                <span className="w-6 h-6 flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="w-6 h-6 flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="2"
                      y="3"
                      width="20"
                      height="14"
                      rx="2"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 21H16"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 17V21"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="w-6 h-6 flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 8V16"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 12H16"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="w-6 h-6 flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 7L12 13L21 7"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeIn">
              We Transform Social Media into a Sales Engine That Showcases{" "}
              <span className="text-yellow">Your Brand's Value !</span>
            </h1>

            <div className="flex items-center justify-center mb-6 animate-fadeIn animation-delay-100">
              <span className="text-gray-400">
                ...and Converts Followers into Customers
              </span>
              <svg
                className="ml-2"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 17L9 11L13 15L21 7"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 7H21V11"
                  stroke="#F5B731"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="text-gray-300 mb-8 max-w-2xl mx-auto animate-fadeIn animation-delay-200">
              Our proven social media strategies drive qualified leads, nurture
              relationships, and ultimately increase your bottom line. Let's
              build a social sales funnel that works for you.
            </p>

            <div className="flex justify-center animate-fadeIn animation-delay-300">
              <QuoteButton />
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Video Section */}
      <section id="video-section" className="relative w-full bg-charcoal">
        <div className="w-full">
          <div className="relative w-full aspect-video">
            <video className="w-full h-full object-cover" controls poster="">
              <source src="videos/negarit.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 border-y border-charcoal-800 bg-charcoal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-xl font-medium text-gray-400">
              Trusted by over 20+ companies
            </h2>
          </div>
          <ClientLogos />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 bg-charcoal">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
            >
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-heading animate-fadeIn">
              Comprehensive Digital Marketing Solutions
            </h2>
            <p className="text-lg text-gray-400 animate-fadeIn animation-delay-100">
              We offer a full spectrum of digital marketing services tailored to
              your business goals and target audience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="animate-fadeIn animation-delay-100 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="social"
                title="Social Media Marketing"
                description="Build brand awareness and engage your audience with strategic social media campaigns."
                features={[
                  "Platform Strategy",
                  "Content Creation",
                  "Community Management",
                  "Paid Social",
                ]}
              />
            </div>
            <div className="animate-fadeIn animation-delay-200 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="code"
                title="Web & App development"
                description="Create stunning, conversion-focused websites and apps that deliver awesome results."
                features={[
                  "Technology Deep Dives",
                  "Responsive Design",
                  "Hosting service",
                  "Testing & Debugging",
                ]}
              />
            </div>
            <div className="animate-fadeIn animation-delay-300 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="search"
                title="Market Research"
                description="Uncover hidden opportunities and minimize risks by understanding your market, competitors, and customers intimately."
                features={[
                  "Competitor Analysis",
                  "Taget Audience Identification",
                  "Surveys & Focus Groups",
                  "Data Analysis & Reporting",
                ]}
              />
            </div>
            <div className="animate-fadeIn animation-delay-400 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="paint"
                title="International Graphics design"
                description="Captivate your audience and communicate your message effectively with visually stunning and strategic design"
                features={[
                  "Logo Design",
                  "Marketing Collateral",
                  "Web Graphics",
                  "Brand Style Guides",
                ]}
              />
            </div>
            <div className="animate-fadeIn animation-delay-500 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="pen"
                title="Content Marketing"
                description="Establish authority and drive engagement with high-quality, strategic content."
                features={[
                  "Content Strategy",
                  "Blog Writing",
                  "Ebooks & Guides",
                  "Content Distribution",
                ]}
              />
            </div>
            <div className="animate-fadeIn animation-delay-600 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="target"
                title="Paid Advertising"
                description="Maximize your ROI with targeted PPC campaigns across Google, Bing, and social platforms."
                features={[
                  "Campaign Strategy",
                  "Ad Creation",
                  "Conversion Tracking",
                  "Performance Optimization",
                ]}
                featured
              />
            </div>
            <div className="animate-fadeIn animation-delay-700 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="install"
                title="US Tiktok Account Installation"
                description="Establish a successful TikTok presence in the US market with a strategically designed account for maximum visibility and engagement.."
                features={[
                  "Account Setup and Optimization",
                  "Content Strategy US Market",
                  " Targeted Hashtag Research",
                  "Geotargeting Configuration",
                ]}
              />
            </div>
            <div className="animate-fadeIn animation-delay-800 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="video"
                title="Professional Video Editing"
                description="Transform raw footage into compelling stories that resonate with your viewers and leave a lasting impression."
                features={[
                  "Raw Footage Editing",
                  "Motion Graphics and Animation",
                  "Color Correction & Grading",
                  "Audio Mixing & Mastering",
                ]}
              />
            </div>
            <div className="animate-fadeIn animation-delay-900 hover:translate-y-[-8px] transition-transform duration-300">
              <ServiceCard
                icon="brand"
                title="Branding"
                description="Build a powerful and recognizable identity that connects with your audience and fosters long-term loyalty."
                features={[
                  "Brand Strategy Development",
                  "Brand Messaging",
                  "Visual Identity Design",
                  "Brand Guidelines Creation:",
                ]}
              />
            </div>
          </div>

          <div className="text-center mt-12 animate-fadeIn animation-delay-1000">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-full border border-gray-700 hover:bg-charcoal-800 text-white transition-all hover:scale-105"
            >
              View All Services <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How We Work Section - Text on left, cards on right */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-charcoal to-charcoal-800">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fadeIn">
              <Badge
                variant="outline"
                className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
              >
                Our Process
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-heading">
                How We Drive Results
              </h2>
              <p className="text-lg text-gray-400 mb-8">
                Our proven 4-step process ensures we deliver measurable results
                for your business.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-charcoal-800 rounded-xl p-6 hover:bg-charcoal-700 transition-colors animate-fadeIn hover:scale-105 transition-transform duration-300">
                <div className="flex gap-4 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow/20 flex items-center justify-center text-yellow font-bold">
                    01
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">
                      Discovery & Analysis
                    </h3>
                    <p className="text-gray-400 text-sm">
                      We start by understanding your business, goals, and
                      audience.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-charcoal-800 rounded-xl p-6 hover:bg-charcoal-700 transition-colors animate-fadeIn animation-delay-100 hover:scale-105 transition-transform duration-300">
                <div className="flex gap-4 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow/20 flex items-center justify-center text-yellow font-bold">
                    02
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">
                      Strategy Development
                    </h3>
                    <p className="text-gray-400 text-sm">
                      We create a customized strategy aligned with your
                      objectives.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-charcoal-800 rounded-xl p-6 hover:bg-charcoal-700 transition-colors animate-fadeIn animation-delay-200 hover:scale-105 transition-transform duration-300">
                <div className="flex gap-4 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow/20 flex items-center justify-center text-yellow font-bold">
                    03
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">Implementation</h3>
                    <p className="text-gray-400 text-sm">
                      Our team executes with precision and attention to detail.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-charcoal-800 rounded-xl p-6 hover:bg-charcoal-700 transition-colors animate-fadeIn animation-delay-300 hover:scale-105 transition-transform duration-300">
                <div className="flex gap-4 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow/20 flex items-center justify-center text-yellow font-bold">
                    04
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">Optimization</h3>
                    <p className="text-gray-400 text-sm">
                      We continuously monitor and optimize for maximum results.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Client List Section */}
      <section className="py-16 bg-charcoal-900 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="max-w-xl animate-fadeIn">
              <h3 className="text-yellow text-lg font-medium mb-2">
                Ready to redefine what's possible with innovative marketing
                solutions?
              </h3>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Partner With Our Firm
              </h2>
              <p className="text-gray-300 mb-6">
                Beyond tactical execution lies strategic foresight. We empower
                your business with data-driven campaigns, crafting engaging
                content that amplifies your influence, enhances your digital
                footprint and optimizes your customer acquisition to achieve
                sustained growth and maximize your ROI.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-full bg-yellow text-charcoal hover:bg-yellow-600 transition-colors hover:scale-105 transition-transform duration-300"
              >
                Contact us
              </Link>
            </div>

            <div className="relative animate-fadeIn animation-delay-200">
              <div className="relative h-[450px] w-full">
                {/* Client support team images - using the provided images with increased sizes */}
                <div className="absolute top-[10%] left-[10%] w-36 h-36 rounded-full overflow-hidden border-3 border-white shadow-lg hover:scale-110 transition-transform duration-300">
                  <Image
                    src="/client-support-1.png"
                    alt="Client Support Team Member"
                    width={144}
                    height={144}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute top-[25%] right-[15%] w-40 h-40 rounded-full overflow-hidden border-3 border-white shadow-lg hover:scale-110 transition-transform duration-300">
                  <Image
                    src="/client-support-2.png"
                    alt="Client Support Team Member"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute bottom-[10%] left-[20%] w-44 h-44 rounded-full overflow-hidden border-3 border-white shadow-lg hover:scale-110 transition-transform duration-300">
                  <Image
                    src="/client-support-3.png"
                    alt="Client Support Team Member"
                    width={176}
                    height={176}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Review cards */}
                <div className="absolute top-[15%] right-[30%] bg-white p-4 rounded-lg shadow-lg animate-float">
                  <div className="flex mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="#F5B731"
                        stroke="#F5B731"
                        strokeWidth="1"
                        className="mr-1"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    ))}
                  </div>
                  <div className="text-sm text-charcoal font-medium">
                    Best Service
                  </div>
                </div>

                <div className="absolute bottom-[30%] right-[10%] bg-white p-4 rounded-lg shadow-lg animate-float animation-delay-500">
                  <div className="flex mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="#F5B731"
                        stroke="#F5B731"
                        strokeWidth="1"
                        className="mr-1"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    ))}
                  </div>
                  <div className="text-sm text-charcoal font-medium">
                    Swift Delivery
                  </div>
                </div>

                {/* Analytics icons */}
                <div className="absolute top-[60%] left-[15%] bg-blue-500 p-4 rounded-lg text-white shadow-lg animate-float animation-delay-200">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 3v18h18"></path>
                    <path d="M18 17V9"></path>
                    <path d="M13 17V5"></path>
                    <path d="M8 17v-3"></path>
                  </svg>
                </div>

                <div className="absolute top-[20%] left-[40%] bg-yellow p-4 rounded-lg text-charcoal shadow-lg animate-float animation-delay-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20V10"></path>
                    <path d="M18 20V4"></path>
                    <path d="M6 20v-4"></path>
                  </svg>
                </div>

                <div className="absolute bottom-[10%] right-[30%] bg-pink-600 p-4 rounded-lg text-white shadow-lg animate-float animation-delay-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-charcoal-800 to-charcoal">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fadeIn">
            <Badge
              variant="outline"
              className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
            >
              Our Impact
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-heading">
              Driving Measurable Results
            </h2>
            <p className="text-lg text-gray-400">
              Our track record speaks for itself. Here's what we've achieved for
              our clients.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 animate-fadeIn hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-yellow mb-2">
                <CountUp end={2} suffix="x" />
              </div>
              <div className="text-gray-300">ROI Growth</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 animate-fadeIn animation-delay-100 hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-yellow mb-2">
                <CountUp end={40} suffix="%" />
              </div>
              <div className="text-gray-300">Lower CAC</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 animate-fadeIn animation-delay-200 hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-yellow mb-2">
                <CountUp end={60} suffix="%" />
              </div>
              <div className="text-gray-300">Brand Recognition</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 animate-fadeIn animation-delay-300 hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-yellow mb-2">
                <CountUp end={95} suffix="%" />
              </div>
              <div className="text-gray-300">Client Retention Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-charcoal">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fadeIn">
            <Badge
              variant="outline"
              className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
            >
              Testimonials
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-heading">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-400">
              Don't just take our word for it. Here's what our clients have to
              say about working with us.
            </p>
          </div>

          <div className="animate-fadeIn animation-delay-200">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-yellow relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-64 h-64 bg-charcoal/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-charcoal/10 rounded-full filter blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-charcoal/90 backdrop-blur-sm rounded-3xl p-12 max-w-4xl mx-auto animate-fadeIn">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
                Ready to Grow Your Business?
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Let's discuss how our digital marketing strategies can help you
                achieve your business goals.
              </p>
              <Link
                href="https://t.me/Negaritdigital"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-full bg-charcoal-800 text-white hover:bg-charcoal-700 border border-yellow/30 transition-all group hover:scale-105"
              >
                <span className="mr-3">Contact us on Telegram</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-yellow group-hover:translate-x-1 transition-transform"
                >
                  <path d="M22 2L11 13"></path>
                  <path d="M22 2l-7 20-4-9-9-4 20-7z"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
