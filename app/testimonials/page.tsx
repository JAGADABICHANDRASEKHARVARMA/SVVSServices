import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"
import WhatsAppFloat from "@/components/whatsapp-float"

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "California, USA",
      service: "Pooja Mandir",
      rating: 5,
      text: "The mandir I ordered is absolutely beautiful! The craftsmanship is exceptional and it arrived safely packed. It's now the centerpiece of our prayer room. Highly recommend Sairav Deliverence!",
      date: "December 2024",
    },
    {
      name: "Rajesh Patel",
      location: "Texas, USA",
      service: "Shopping Assistance",
      rating: 5,
      text: "They helped me shop for my daughter's wedding from India. Everything was perfect - from sarees to jewelry. The personal touch and attention to detail was amazing. Thank you so much!",
      date: "November 2024",
    },
    {
      name: "Meera Reddy",
      location: "New York, USA",
      service: "Homemade Pickles",
      rating: 5,
      text: "The pickles taste exactly like my grandmother's! The gongura pickle especially brought back so many memories. Fresh, authentic, and delivered with care. Will definitely order again.",
      date: "October 2024",
    },
    {
      name: "Suresh Kumar",
      location: "Florida, USA",
      service: "Parcel Delivery",
      rating: 5,
      text: "Reliable and trustworthy service. They collected a parcel from my mother in Hyderabad and delivered it safely to me in Florida. Great communication throughout the process.",
      date: "September 2024",
    },
    {
      name: "Lakshmi Iyer",
      location: "New Jersey, USA",
      service: "Traditional Snacks",
      rating: 5,
      text: "The dry fruit laddus and murukulu were absolutely delicious! Perfect for Diwali celebrations. My family loved them. The packaging was also very professional.",
      date: "August 2024",
    },
    {
      name: "Venkat Rao",
      location: "Washington, USA",
      service: "Clothing Orders",
      rating: 5,
      text: "Ordered traditional wear for my son's thread ceremony. The quality and fit were perfect. Sailaja aunty understood exactly what we needed. Excellent service!",
      date: "July 2024",
    },
    {
      name: "Divya Nair",
      location: "Illinois, USA",
      service: "Festival Shopping",
      rating: 5,
      text: "They helped me get all the items for Ganesh Chaturthi celebration. From decorations to prasadam ingredients, everything was sourced perfectly. Saved me so much time and effort!",
      date: "June 2024",
    },
    {
      name: "Arun Krishnan",
      location: "Georgia, USA",
      service: "Custom Mandir",
      rating: 5,
      text: "The custom mandir design exceeded our expectations. They incorporated all our requirements and the final product is stunning. Worth every penny!",
      date: "May 2024",
    },
  ]

  const stats = [
    { number: "500+", label: "Happy Customers" },
    { number: "1000+", label: "Successful Deliveries" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "3+", label: "Years of Service" },
  ]

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Customer Testimonials</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Read what our satisfied customers have to say about their experience with SVVS Deliverence
          </p>
        </div>

        {/* Stats Section */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-orange-200">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-orange-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-gray-200">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {testimonial.service}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <div className="relative">
                    <Quote className="w-6 h-6 text-gray-300 absolute -top-2 -left-1" />
                    <p className="text-gray-700 italic pl-6 mb-3">{testimonial.text}</p>
                  </div>

                  <p className="text-xs text-gray-500">{testimonial.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center py-16 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Join Our Happy Customers</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the same quality service and authentic products that have made hundreds of customers happy
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/services"
              className="inline-flex items-center justify-center px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Explore Our Services
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors"
            >
              Get Started Today
            </a>
          </div>
        </section>

        {/* Review Form CTA */}
        <section className="mt-16 p-8 bg-gray-50 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4 text-gray-900">Share Your Experience</h3>
          <p className="text-gray-600 mb-6">Have you used our services? We'd love to hear about your experience!</p>
          <a
            href="#"
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Leave a Review
          </a>
        </section>
      </div>
      <WhatsAppFloat />
    </div>
  )
}
