import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingBag, Utensils, Shirt, Home, Phone } from "lucide-react"
import WhatsAppFloat from "@/components/whatsapp-float"

export default function HomePage() {
  const services = [
    {
      icon: Home,
      title: "Pooja Mandir Orders",
      description: "Custom-made traditional mandirs delivered to USA",
      href: "/services#mandir",
    },
    {
      icon: ShoppingBag,
      title: "Shop for Me",
      description: "Personal shopping assistance for weddings, festivals & more",
      href: "/services#shopping",
    },
    {
      icon: Utensils,
      title: "Pickles & Snacks",
      description: "Homemade authentic Indian pickles and traditional snacks",
      href: "/services#food",
    },
    {
      icon: Shirt,
      title: "Clothing Orders",
      description: "Festival wear, daily wear, and baby clothing from India",
      href: "/services#clothing",
    },
    {
      icon: Package,
      title: "Parcel Collection & Delivery",
      description: "Reliable parcel services connecting India and USA",
      href: "/services#parcel",
    },
    {
      icon: Phone,
      title: "Contact Us",
      description: "Get in touch for any custom requirements",
      href: "/contact",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-red-50 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-72 h-48 mx-auto bg-gradient-to-br from-orange-200 to-red-200 rounded-lg shadow-lg mb-6 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">🏠</div>
                <p className="text-orange-800 font-semibold">SVVS Deliverence</p>
              </div>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">SVVS Deliverence</h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            {"Delivering more than just parcels - Connecting hearts across continents"}
          </p>
          <p className="text-lg text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
            From custom pooja mandirs to homemade pickles, from festival shopping to parcel delivery - we bridge the gap
            between India and USA with love, care, and authentic service. Your trusted partner for all things Indian,
            delivered with devotion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700">
              <Link href="/services">Explore Our Services</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-orange-100">
                <CardHeader className="text-center">
                  <service.icon className="w-12 h-12 mx-auto mb-4 text-orange-600" />
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-600 mb-4">{service.description}</CardDescription>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href={service.href}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">Why Choose SVVS Deliverence?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Reliable Delivery</h3>
              <p className="text-gray-600">Safe and timely delivery to USA with tracking</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Authentic Quality</h3>
              <p className="text-gray-600">Handcrafted mandirs and homemade delicacies</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Personal Touch</h3>
              <p className="text-gray-600">Dedicated support and customized solutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience Our Services?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of satisfied customers who trust us with their precious deliveries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/services">Browse Services</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-orange-600 border-white hover:bg-white bg-transparent"
            >
              <Link href="/testimonials">Read Reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
    </div>
  )
}
