"use client"

import { useEffect } from "react"
import Image from "next/image"
import { ArrowRight, Lock } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function ContactPage() {
  // Ensure page starts at the top when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="min-h-screen bg-charcoal pt-20">
      <section className="relative py-20 md:py-32 bg-charcoal">
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-charcoal to-charcoal-800"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="max-w-xl">
              <Badge
                variant="outline"
                className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
              >
                GET IN TOUCH
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-white">
                Have Questions? Write a Message
              </h2>

              <form className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      className="w-full bg-charcoal-800 border border-charcoal-700 rounded p-3 text-white focus:border-yellow focus:outline-none focus:ring-1 focus:ring-yellow"
                      placeholder="Full Name"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      className="w-full bg-charcoal-800 border border-charcoal-700 rounded p-3 text-white focus:border-yellow focus:outline-none focus:ring-1 focus:ring-yellow"
                      placeholder="Email Address"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <input
                      type="tel"
                      className="w-full bg-charcoal-800 border border-charcoal-700 rounded p-3 text-white focus:border-yellow focus:outline-none focus:ring-1 focus:ring-yellow"
                      placeholder="Contact Number"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      className="w-full bg-charcoal-800 border border-charcoal-700 rounded p-3 text-white focus:border-yellow focus:outline-none focus:ring-1 focus:ring-yellow"
                      placeholder="Subject"
                    />
                  </div>
                </div>

                <div>
                  <textarea
                    className="w-full bg-charcoal-800 border border-charcoal-700 rounded p-3 text-white min-h-[150px] focus:border-yellow focus:outline-none focus:ring-1 focus:ring-yellow"
                    placeholder="Message"
                  ></textarea>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="terms"
                    className="h-5 w-5 accent-yellow bg-charcoal-800 border border-charcoal-700 rounded mr-3"
                  />
                  <label htmlFor="terms" className="text-gray-300">
                    I agree to the{" "}
                    <a href="#" className="text-yellow hover:underline">
                      Terms & Conditions
                    </a>{" "}
                    of Business Name.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow text-charcoal px-8 py-3 rounded-full font-medium hover:bg-yellow-600 transition-all flex items-center justify-center"
                >
                  Submit <ArrowRight className="inline ml-1 h-4 w-4" />
                </button>

                <div className="text-center text-gray-400 text-sm">
                  <Lock className="inline h-4 w-4 mr-1" /> We hate spam, and we respect your privacy.
                </div>
              </form>
            </div>

            <div className="flex items-center justify-center">
              <div className="bg-charcoal-800 p-8 rounded-lg w-full max-w-md">
                <h3 className="text-xl font-bold mb-6 text-white">Contact Information</h3>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-yellow font-medium mb-2">Email Us</h4>
                    <a href="mailto:negaritagency@gmail.com" className="text-gray-300 hover:text-white">
                      negaritagency@gmail.com
                    </a>
                  </div>

                  <div>
                    <h4 className="text-yellow font-medium mb-2">Call Us</h4>
                    <a href="tel:+251908271805" className="text-gray-300 hover:text-white">
                      +251 908 271 805  
                    </a>
                  </div>

                  <div>
                    <h4 className="text-yellow font-medium mb-2">Telegram</h4>
                    <a href="https://t.me/NegaritDigital" className="text-gray-300 hover:text-white flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mr-2"
                      >
                        <path d="M21.5 4.5L2.5 12.5L11.5 14.5L14.5 21.5L21.5 4.5Z"></path>
                        <path d="M11.5 14.5L14.5 21.5"></path>
                        <path d="M11.5 14.5L17 9"></path>
                      </svg>
                      @NegaritDigital
                    </a>
                  </div>


                  

                  <div>
                    <h4 className="text-yellow font-medium mb-2">Business Hours</h4>
                    <p className="text-gray-300">
                      Monday - Friday: 7:00 AM - 9:00 PM
                      <br />
                      Saturday - Sunday: Closed
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-charcoal-700">
                  <h4 className="text-yellow font-medium mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="text-gray-300 hover:text-yellow">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                      </svg>
                    </a>
                    <a href="#" className="text-gray-300 hover:text-yellow">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                      </svg>
                    </a>
                    <a href="#" className="text-gray-300 hover:text-yellow">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </a>
                    <a href="#" className="text-gray-300 hover:text-yellow">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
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
          <div className="bg-charcoal/90 backdrop-blur-sm rounded-3xl p-12 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading text-white">
                Let's Start Your Digital Journey
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Ready to transform your online presence? Our team is here to help you achieve your business goals.
              </p>
              <a
                href="tel:+251908271805"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-full bg-yellow text-charcoal hover:bg-yellow-600 transition-colors"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
