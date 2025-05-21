import { StarIcon } from "lucide-react"

export default function ReviewPage() {
  return (
    <main className="min-h-screen bg-black">
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <h3 className="text-pink-500 uppercase font-semibold mb-2">CLIENT TESTIMONIALS</h3>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">What Our Clients Say</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-gray-900 rounded-lg p-8">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon key={star} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 mb-6">
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse faucibus, risus sit amet auctor
                sodales, justo erat tempor eros."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-700 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold">Client Name</h4>
                  <p className="text-gray-400 text-sm">Company Position</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
