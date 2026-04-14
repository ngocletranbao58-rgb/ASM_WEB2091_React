

const ClientFooter = () => {
  return (
    <div>
      <div>
        <div className="h-50" />
        <div className="relative">
          <div className="flex justify-center">
            <section className="bg-black py-8 px-10 max-w-7xl rounded-2xl absolute bottom-97">
              <div className="max-w-5xl mx-auto px-4 flex gap-20">
                <h2 className="!text-white !text-4xl md:text-2xl !font-bold ">
                  STAY UPTO DATE ABOUT OUR LATEST OFFERS
                </h2>
                <div className="text-center grid gap-5">
                  <div className="relative">
                    <button className="absolute left-2 top-2"><img src="/images/Frame.png" /></button>
                    <input type="text" placeholder="Enter your email address" className="pl-10 px-4 py-2 bg-white text-black w-full md:w-80 rounded-full" />
                  </div>
                  <button className="bg-white text-black px-4 py-2 w-80 rounded-full">
                    Subscribe to Newsletter
                  </button>
                </div>
              </div>
            </section>
          </div>
          <footer className="bg-gray-100 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4">
              <div className="h-20" />
              {/* TOP */}
              <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-10">
                {/* LOGO */}
                <div className="col-span-2 ">
                  <h2 className="text-4xl !font-black mb-3">SHOP.CO</h2>
                  <p className="text-gray-500 text-sm w-65">
                    We have clothes that suits your style and
                    which you're proud to wear. From
                    wonmen to men.
                  </p>
                  <br />
                  {/* social */}
                  <div className="flex gap-3 mt-4">
                    <img src="/images/Social.png" />
                  </div>
                </div>
                {/* COLUMN */}
                <div>
                  <h1 className="font-semibold mb-3">COMPANY</h1>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">About</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Features</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Works</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Career</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">HELP</h3>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Customer Support</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Delivery Details</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Terms &amp; Conditions</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Privacy Policy</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">FAQ</h3>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Account</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Manage Deliveries</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Orders</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Payments</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">RESOURCES</h3>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Free eBooks</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Development Tutorial</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">How to Blog</a></li>
                    <li className="py-1"><a href="#" className="!text-gray-500 text-sm">Youtube Playlist</a></li>
                  </ul>
                </div>
              </div>
              {/* BOTTOM */}
              <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-gray-500">
                  Shop.co © 2000-2023, All Rights Reserved
                </p>
                {/* payment */}
                <div>
                  <img src="/images/Frame 53.png" className="h-13" />
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>


    </div>
  )
}

export default ClientFooter