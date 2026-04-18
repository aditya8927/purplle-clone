import { CreditCard, Smartphone, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1 */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Purplle</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-purplle transition-colors flex items-center gap-2">About Us <ExternalLink size={12} /></a></li>
              <li><a href="#" className="hover:text-purplle transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-purplle transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-purplle transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-purplle transition-colors">Sitemap</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Help & Support</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-purplle transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-purplle transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-purplle transition-colors">Shipping Support</a></li>
              <li><a href="#" className="hover:text-purplle transition-colors">Return Policy</a></li>
              <li><a href="#" className="hover:text-purplle transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Connect With Us</h4>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-purplle hover:text-white transition-all shadow-sm font-bold text-xs">FB</a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-purplle hover:text-white transition-all shadow-sm font-bold text-xs">TW</a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-purplle hover:text-white transition-all shadow-sm font-bold text-xs">IG</a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-purplle hover:text-white transition-all shadow-sm font-bold text-xs">YT</a>
            </div>
            <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Payment Methods</h4>
            <div className="flex gap-3 flex-wrap items-center">
              <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" className="h-6 object-contain bg-white rounded shadow-sm border border-gray-100" />
              <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" className="h-6 object-contain bg-white rounded shadow-sm border border-gray-100" />
              <img src="https://img.icons8.com/color/48/000000/rupay.png" alt="RuPay" className="h-6 object-contain bg-white rounded shadow-sm border border-gray-100" />
              <img src="https://img.icons8.com/color/48/000000/paytm.png" alt="Paytm" className="h-6 object-contain bg-white rounded shadow-sm border border-gray-100" />
            </div>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase">Download Our App</h4>
            <p className="text-xs text-gray-500 mb-4">Get the best experience on the Purplle App.</p>
            <div className="flex flex-col gap-3">
              <a href="#" className="flex items-center justify-center gap-2 bg-gray-900 text-white py-2 px-4 rounded-md hover:bg-gray-800 transition-colors">
                <Smartphone size={20} />
                <div className="text-left">
                  <div className="text-[10px] leading-none">GET IT ON</div>
                  <div className="text-sm font-bold leading-tight">Google Play</div>
                </div>
              </a>
              <a href="#" className="flex items-center justify-center gap-2 bg-gray-900 text-white py-2 px-4 rounded-md hover:bg-gray-800 transition-colors">
                <Smartphone size={20} />
                <div className="text-left">
                  <div className="text-[10px] leading-none">Download on the</div>
                  <div className="text-sm font-bold leading-tight">App Store</div>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 Purplle Clone. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-purplle transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-purplle transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
