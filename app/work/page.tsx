"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function WorkPage() {
  // Ensure page starts at the top when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="min-h-screen bg-charcoal pt-20">
      <section className="relative py-20 md:py-32 bg-charcoal">
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-charcoal to-charcoal-800"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full">
              OUR WORK
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-heading text-white">
              Our Latest Creative Work
            </h2>
            <p className="text-lg text-gray-300">
              Explore our portfolio of successful projects that have helped our clients achieve their business goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-charcoal-800 rounded-lg overflow-hidden group">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=500&width=800"
                  alt="Web Design Project"
                  width={800}
                  height={500}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">E-commerce Website Redesign</h3>
                    <p className="text-gray-300 mb-4">
                      A complete redesign that increased conversion rates by 45% and improved user experience.
                    </p>
                    <Link
                      href="/work/ecommerce-redesign"
                      className="inline-flex items-center text-yellow hover:text-yellow-400"
                    >
                      View Case Study <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-charcoal-800 rounded-lg overflow-hidden group">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=500&width=800"
                  alt="Social Media Campaign"
                  width={800}
                  height={500}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">Social Media Campaign</h3>
                    <p className="text-gray-300 mb-4">
                      A strategic campaign that increased engagement by 200% and grew the client's follower base.
                    </p>
                    <Link
                      href="/work/social-media-campaign"
                      className="inline-flex items-center text-yellow hover:text-yellow-400"
                    >
                      View Case Study <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-charcoal-800 rounded-lg overflow-hidden group">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=500&width=800"
                  alt="SEO Optimization"
                  width={800}
                  height={500}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">SEO Optimization</h3>
                    <p className="text-gray-300 mb-4">
                      A comprehensive SEO strategy that increased organic traffic by 150% in just 6 months.
                    </p>
                    <Link
                      href="/work/seo-optimization"
                      className="inline-flex items-center text-yellow hover:text-yellow-400"
                    >
                      View Case Study <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-charcoal-800 rounded-lg overflow-hidden group">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=500&width=800"
                  alt="Brand Identity"
                  width={800}
                  height={500}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">Brand Identity</h3>
                    <p className="text-gray-300 mb-4">
                      A complete brand overhaul that helped the client establish a strong market presence.
                    </p>
                    <Link
                      href="/work/brand-identity"
                      className="inline-flex items-center text-yellow hover:text-yellow-400"
                    >
                      View Case Study <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-4 px-4 py-1 border-yellow/50 bg-yellow/10 text-yellow rounded-full"
              >
                CLIENT RESULTS
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading text-white">Success Stories</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-charcoal-800 rounded-lg p-8 border border-charcoal-700">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                    <Image
                      src="/placeholder.svg?height=64&width=64"
                      alt="Client"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Tech Innovators</h3>
                    <p className="text-gray-400">Software Company</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-4xl font-bold text-yellow">+320%</div>
                  <p className="text-gray-300">Increase in qualified leads</p>
                </div>
                <p className="text-gray-400">
                  "The strategic approach to our digital marketing has transformed our business. We're now connecting
                  with the right audience and seeing real results."
                </p>
              </div>

              <div className="bg-charcoal-800 rounded-lg p-8 border border-charcoal-700">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                    <Image
                      src="/placeholder.svg?height=64&width=64"
                      alt="Client"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Wellness Collective</h3>
                    <p className="text-gray-400">Health & Wellness</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-4xl font-bold text-yellow">+180%</div>
                  <p className="text-gray-300">Growth in online sales</p>
                </div>
                <p className="text-gray-400">
                  "Our e-commerce performance has skyrocketed since implementing the new digital strategy. The ROI has
                  exceeded our expectations."
                </p>
              </div>

              <div className="bg-charcoal-800 rounded-lg p-8 border border-charcoal-700">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                    <Image
                      src="/placeholder.svg?height=64&width=64"
                      alt="Client"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Urban Dwellings</h3>
                    <p className="text-gray-400">Real Estate</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-4xl font-bold text-yellow">+95%</div>
                  <p className="text-gray-300">Increase in website traffic</p>
                </div>
                <p className="text-gray-400">
                  "The SEO and content strategy has dramatically improved our visibility. We're now the go-to resource
                  in our market."
                </p>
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
                Ready to Be Our Next Success Story?
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Let's discuss how we can help you achieve your business goals with our proven digital marketing
                strategies.
              </p>
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-between rounded-full bg-charcoal-800/80 border border-gray-700 text-white hover:bg-charcoal-700 transition-colors"
              >
                <span className="pl-6 pr-16 py-3 text-sm">Get a quote now</span>
                <span className="absolute right-1 flex h-full w-12 items-center justify-center rounded-full bg-yellow">
                  <ArrowRight className="h-5 w-5 text-charcoal" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
