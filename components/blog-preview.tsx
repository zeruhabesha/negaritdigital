import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const blogPosts = [
  {
    id: 1,
    title: "10 SEO Strategies That Actually Work in 2024",
    excerpt:
      "Discover the most effective SEO strategies that are driving results in 2024, backed by data and case studies.",
    image: "/placeholder.svg?height=300&width=600",
    category: "SEO",
    date: "June 15, 2024",
    author: "Alex Johnson",
    authorImage: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    title: "The Complete Guide to Social Media Marketing for B2B Companies",
    excerpt:
      "Learn how B2B companies can leverage social media to generate leads, build brand awareness, and drive business growth.",
    image: "/placeholder.svg?height=300&width=600",
    category: "Social Media",
    date: "June 10, 2024",
    author: "Sophia Chen",
    authorImage: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    title: "How to Create a PPC Campaign That Converts: Step-by-Step Guide",
    excerpt:
      "Follow this comprehensive guide to create high-converting PPC campaigns that maximize your ROI and drive qualified leads.",
    image: "/placeholder.svg?height=300&width=600",
    category: "PPC",
    date: "June 5, 2024",
    author: "Marcus Williams",
    authorImage: "/placeholder.svg?height=40&width=40",
  },
]

export default function BlogPreview() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogPosts.map((post) => (
        <Card key={post.id} className="bg-gray-900 border-gray-800 overflow-hidden group">
          <div className="relative overflow-hidden">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              width={600}
              height={300}
              className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <Badge className="absolute top-4 left-4 bg-pink-500 hover:bg-pink-600">{post.category}</Badge>
          </div>
          <CardContent className="p-6">
            <div className="text-sm text-gray-400 mb-2">{post.date}</div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-pink-500 transition-colors">{post.title}</h3>
            <p className="text-gray-400 mb-4 line-clamp-2">{post.excerpt}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full overflow-hidden mr-2">
                  <Image
                    src={post.authorImage || "/placeholder.svg"}
                    alt={post.author}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-sm">{post.author}</div>
              </div>
              <Link
                href={`/blog/${post.id}`}
                className="text-pink-500 hover:text-pink-600 transition-colors flex items-center"
              >
                Read More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
