import { Monitor, Twitter, Linkedin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0b] border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 mb-12">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center font-bold text-xs italic text-white">JDS</div>
              <span className="text-white font-bold tracking-tight text-lg">
                DISPLAYS<span className="text-blue-500">.CA</span>
              </span>
            </div>
            <p className="text-zinc-500 text-xs mb-6 max-w-sm leading-relaxed">
              Transforming spaces and engaging audiences through cutting-edge digital signage technology. Canada's premier display partner.
            </p>
            <div className="flex gap-4 text-zinc-500">
              <a href="#" className="hover:text-blue-500 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Instagram className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-6">Solutions</h4>
            <ul className="space-y-3 text-xs text-zinc-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Commercial Video Walls</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Interactive Kiosks</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Digital Menu Boards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Outdoor LEDs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Content Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-3 text-xs text-zinc-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Work</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-6">Contact Us</h4>
            <ul className="space-y-3 text-xs text-zinc-400 font-medium">
              <li>1-800-555-0199</li>
              <li>info@jdsdisplays.ca</li>
              <li className="pt-2 leading-relaxed">
                123 Tech Avenue Suite 400<br/>
                Toronto, ON M5V 2T6<br/>
                Canada
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
          <div className="flex gap-6">
            <span>© {new Date().getFullYear()} JDS DISPLAYS CANADA INC.</span>
            <span className="hidden md:inline">VANCOUVER / TORONTO / MONTREAL</span>
          </div>
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><span className="w-1 h-1 bg-blue-500 rounded-full"></span> 150+ Hardware Variants</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 bg-blue-500 rounded-full"></span> 3-Year Standard Warranty</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
