import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Home, ShoppingBag, Utensils, Shirt, Package, ExternalLink } from "lucide-react"
import WhatsAppFloat from "@/components/whatsapp-float"

export default function ServicesPage() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions connecting India and USA with authentic products and reliable delivery
          </p>
        </div>

        {/* Pooja Mandir Section */}
        <section id="mandir" className="mb-16">
          <Card className="border-orange-200">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50">
              <div className="flex items-center gap-4">
                <Home className="w-8 h-8 text-orange-600" />
                <div>
                  <CardTitle className="text-2xl text-gray-900">🛕 Pooja Mandir Making & Delivery to USA</CardTitle>
                  <CardDescription className="text-lg">
                    Custom-crafted traditional mandirs for your sacred space
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <img
                    src="/images/pooja-mandir-1.png"
                    alt="Custom Pooja Mandir"
                    className="w-full rounded-lg shadow-md mb-4"
                    crossOrigin="anonymous"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Features:</h3>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <Badge variant="secondary">✓</Badge>
                      <span>Handcrafted by skilled artisans</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Badge variant="secondary">✓</Badge>
                      <span>Premium quality wood and materials</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Badge variant="secondary">✓</Badge>
                      <span>Custom sizes and designs</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Badge variant="secondary">✓</Badge>
                      <span>Safe packaging and delivery to USA</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Badge variant="secondary">✓</Badge>
                      <span>Assembly instructions included</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Fill Google Form to Order Your Custom Mandir
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Shopping Assistance Section */}
        <section id="shopping" className="mb-16">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center gap-4">
                <ShoppingBag className="w-8 h-8 text-blue-600" />
                <div>
                  <CardTitle className="text-2xl text-gray-900">🛍️ Shopping Assistance in India</CardTitle>
                  <CardDescription className="text-lg">
                    Personal shopping for weddings, birthdays, and festivals
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <img
                    src="/images/Wedding-Shopping.png"
                    alt="Wedding Shopping"
                    className="w-full rounded-lg shadow-md mb-3"
                    crossOrigin="anonymous"
                  />
                  <h4 className="font-semibold text-gray-900">Wedding Essentials</h4>
                  <p className="text-sm text-gray-600">Sarees, jewelry, decorations</p>
                </div>
                <div className="text-center">
                  <img
                    src="/images/festival-items.png"
                    alt="Festival Items"
                    className="w-full rounded-lg shadow-md mb-3"
                    crossOrigin="anonymous"
                  />
                  <h4 className="font-semibold text-gray-900">Festival Items</h4>
                  <p className="text-sm text-gray-600">Puja items, decorations, gifts</p>
                </div>
                <div className="text-center">
                  <img
                    src="/images/birthday-gifts.png"
                    alt="Birthday Gifts"
                    className="w-full rounded-lg shadow-md mb-3"
                    crossOrigin="anonymous"
                  />
                  <h4 className="font-semibold text-gray-900">Birthday Gifts</h4>
                  <p className="text-sm text-gray-600">Traditional toys, clothes, sweets</p>
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <ExternalLink className="w-4 h-4 mr-2" />
                Send Us Your Shopping List
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Food Section */}
        <section id="food" className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pickles */}
            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <Utensils className="w-6 h-6 text-green-600" />🍗 Homemade Pickles
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <img
                  src="/images/pickle-collection.png"
                  alt="Homemade Pickle Collection"
                  className="w-full rounded-lg shadow-md mb-4"
                  crossOrigin="anonymous"
                />
                <div className="mb-4">
                  <h4 className="font-semibold mb-2 text-gray-900">Vegetarian Pickles:</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Mango Pickle (Aam ka Achaar)</li>
                    <li>• Gongura Pickle</li>
                    <li>• Mixed Vegetable Pickle</li>
                    <li>• Lemon Pickle</li>
                  </ul>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold mb-2 text-gray-900">Non-Vegetarian Pickles:</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Chicken Pickle</li>
                    <li>• Mutton Pickle</li>
                    <li>• Prawns Pickle</li>
                  </ul>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Order Pickles Now
                </Button>
              </CardContent>
            </Card>

            {/* Snacks */}
            <Card className="border-yellow-200">
              <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <Utensils className="w-6 h-6 text-yellow-600" />🍘 Homemade Snacks
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <img
                  src="/images/traditional-snacks.png"
                  alt="Traditional Snack Box"
                  className="w-full rounded-lg shadow-md mb-4"
                  crossOrigin="anonymous"
                />
                <div className="mb-4">
                  <h4 className="font-semibold mb-2 text-gray-900">Traditional Sweets & Snacks:</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Dry Fruit Laddu</li>
                    <li>• Peanut Chikki</li>
                    <li>• Murukulu (Rice Crackers)</li>
                    <li>• Mixture</li>
                    <li>• Boorelu</li>
                    <li>• Kajjikayalu</li>
                  </ul>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  All snacks are made with traditional recipes using premium ingredients
                </p>
                <Button className="w-full bg-yellow-600 hover:bg-yellow-700">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Get Your Snack Box
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Clothing Section */}
        <section id="clothing" className="mb-16">
          <Card className="border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="flex items-center gap-4">
                <Shirt className="w-8 h-8 text-purple-600" />
                <div>
                  <CardTitle className="text-2xl text-gray-900">👚 Clothing Orders</CardTitle>
                  <CardDescription className="text-lg">Authentic Indian clothing for all occasions</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold mb-3 text-gray-900">Festival Wear</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Designer Sarees</li>
                    <li>• Lehengas</li>
                    <li>• Kurta Sets</li>
                    <li>• Sherwanis</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-gray-900">Daily Wear</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Cotton Sarees</li>
                    <li>• Salwar Suits</li>
                    <li>• Kurtis</li>
                    <li>• Casual Wear</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-gray-900">Baby Clothing</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Traditional Outfits</li>
                    <li>• Festival Dresses</li>
                    <li>• Cotton Wear</li>
                    <li>• Accessories</li>
                  </ul>
                </div>
              </div>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                <ExternalLink className="w-4 h-4 mr-2" />
                Order Clothes
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Parcel Service Section */}
        <section id="parcel" className="mb-16">
          <Card className="border-red-200">
            <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50">
              <div className="flex items-center gap-4">
                <Package className="w-8 h-8 text-red-600" />
                <div>
                  <CardTitle className="text-2xl text-gray-900">📦 Parcel Collection & Delivery</CardTitle>
                  <CardDescription className="text-lg">Reliable parcel services connecting loved ones</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">How It Works:</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Badge className="bg-red-100 text-red-800">1</Badge>
                      <div>
                        <h4 className="font-medium text-gray-900">Collection</h4>
                        <p className="text-sm text-gray-600">We collect parcels from your loved ones in India</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="bg-red-100 text-red-800">2</Badge>
                      <div>
                        <h4 className="font-medium text-gray-900">Packaging</h4>
                        <p className="text-sm text-gray-600">Secure packaging and documentation</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="bg-red-100 text-red-800">3</Badge>
                      <div>
                        <h4 className="font-medium text-gray-900">Delivery</h4>
                        <p className="text-sm text-gray-600">Safe delivery to your doorstep in USA</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <img
                    src="/images/parcel-delivery.png"
                    alt="Parcel Delivery Service"
                    className="w-full rounded-lg shadow-md mb-4"
                    crossOrigin="anonymous"
                  />
                  <Button className="w-full bg-red-600 hover:bg-red-700">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Schedule a Pickup or Delivery
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
      <WhatsAppFloat />
    </div>
  )
}
