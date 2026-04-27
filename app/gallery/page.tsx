import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import WhatsAppFloat from "@/components/whatsapp-float"

export default function GalleryPage() {
  const galleryItems = [
    {
      category: "Pooja Mandirs",
      items: [
        {
          src: "/images/pooja-mandir-1.png",
          alt: "Traditional Wooden Mandir",
          title: "Traditional Wooden Mandir",
        },
        {
          src: "/images/pooja-mandir-2.png",
          alt: "Compact Home Mandir",
          title: "Compact Home Mandir",
        },
        {
          src: "/images/pooja-mandir-3.png",
          alt: "Carved Temple Design",
          title: "Carved Temple Design",
        },
        {
          src: "/images/pooja-mandir-4.png",
          alt: "Modern Mandir Style",
          title: "Modern Mandir Style",
        },
      ],
    },
    {
      category: "Pickles & Snacks",
      items: [
        {
          src: "/images/pickle-collection.png",
          alt: "Homemade Pickle Collection",
          title: "Homemade Pickle Collection",
        },
        {
          src: "/images/traditional-snacks.png",
          alt: "Traditional Snack Box",
          title: "Traditional Snack Box",
        },
        {
          src: "/images/pickle-collection.png",
          alt: "Mango Pickle",
          title: "Fresh Mango Pickle",
        },
        {
          src: "/images/traditional-snacks.png",
          alt: "Dry Fruit Laddu",
          title: "Dry Fruit Laddu",
        },
      ],
    },
    {
      category: "Clothing",
      items: [
        {
          src: "/images/designer-saree.png",
          alt: "Designer Saree",
          title: "Designer Festival Saree",
        },
        {
          src: "/images/kids-traditional.png",
          alt: "Kids Traditional Wear",
          title: "Kids Traditional Wear",
        },
        {
          src: "/images/kurta-collection.png",
          alt: "Kurta Collection",
          title: "Men's Kurta Collection",
        },
        {
          src: "/images/bridal-lehenga.png",
          alt: "Lehenga Set",
          title: "Bridal Lehenga Set",
        },
      ],
    },
    {
      category: "Gift Bundles",
      items: [
        {
          src: "/images/festival-gift-box.png",
          alt: "Festival Gift Box",
          title: "Festival Gift Box",
        },
        {
          src: "/images/wedding-package.png",
          alt: "Wedding Package",
          title: "Wedding Package",
        },
        {
          src: "/images/birthday-gifts.png",
          alt: "Birthday Bundle",
          title: "Birthday Bundle",
        },
        {
          src: "/images/parcel-delivery.png",
          alt: "Parcel Delivery",
          title: "Secure Parcel Delivery",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Gallery</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of delivered mandirs, homemade delicacies, traditional clothing, and happy customer
            moments
          </p>
        </div>

        {galleryItems.map((section, sectionIndex) => (
          <section key={sectionIndex} className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{section.category}</h2>
              <Badge variant="secondary" className="text-sm">
                {section.items.length} items
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {section.items.map((item, itemIndex) => (
                <Card key={itemIndex} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="relative group">
                      <img
                        src={item.src || "/placeholder.svg"}
                        alt={item.alt}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        crossOrigin="anonymous"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-end">
                        <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h3 className="font-semibold text-lg">{item.title}</h3>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}

        {/* Call to Action */}
        <section className="text-center py-16 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Love What You See?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            These are just a few examples of our work. Every order is crafted with care and delivered with love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/services"
              className="inline-flex items-center justify-center px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Browse Our Services
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors"
            >
              Get Custom Quote
            </a>
          </div>
        </section>
      </div>
      <WhatsAppFloat />
    </div>
  )
}
