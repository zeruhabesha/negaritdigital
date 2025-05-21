import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-black">
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <h3 className="text-pink-500 uppercase font-semibold mb-2">OUR HAPPY CUSTOMERS</h3>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Some of our Clients</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <div className="bg-gray-800 rounded-lg p-8 flex items-center justify-center">
            <Image
              src="/placeholder.svg?height=100&width=200"
              alt="Client Logo 1"
              width={200}
              height={100}
              className="opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
          <div className="bg-gray-800 rounded-lg p-8 flex items-center justify-center">
            <Image
              src="/placeholder.svg?height=100&width=200"
              alt="Client Logo 2"
              width={200}
              height={100}
              className="opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
          <div className="bg-gray-800 rounded-lg p-8 flex items-center justify-center">
            <Image
              src="/placeholder.svg?height=100&width=200"
              alt="Client Logo 3"
              width={200}
              height={100}
              className="opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
          <div className="bg-gray-800 rounded-lg p-8 flex items-center justify-center">
            <Image
              src="/placeholder.svg?height=100&width=200"
              alt="Client Logo 4"
              width={200}
              height={100}
              className="opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
          <div className="bg-gray-800 rounded-lg p-8 flex items-center justify-center">
            <Image
              src="/placeholder.svg?height=100&width=200"
              alt="Client Logo 5"
              width={200}
              height={100}
              className="opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>

        <div className="text-center mt-16">
          <h3 className="text-3xl font-bold mb-8">
            <span className="text-gray-300">We</span> Promise. <span className="text-gray-300">We</span> Deliver.
          </h3>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-orange-400 to-pink-500 text-white px-8 py-3 rounded-full font-medium hover:from-orange-500 hover:to-pink-600 transition-all group"
          >
            Let's Work Together{" "}
            <ArrowRight className="inline ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  )
}
