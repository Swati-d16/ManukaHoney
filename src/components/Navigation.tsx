
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, ShoppingCart, Search, User } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Desktop Navigation */}
 

          {/* Card/Button before Shop */}
          <button className="px-4 py-2 border border-gray-400 rounded-full text-xs tracking-widest uppercase hover:bg-gray-100 transition">
            Which Manuka is for me?
          </button>
          <div className="hidden md:block">
          <div className="ml-10 flex items-center space-x-8">
            <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">Shop</a> 
            <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">Explore</a> 

            {/* Logo placed between Explore & About */}
            <div className="flex-shrink-0">
              <img 
                src="https://newzealandhoneyco.ae/cdn/shop/files/NZ_Honey_Co_Logo_BLK.png?height=628&pad_color=fff&v=1692230979&width=1200"  // replace with actual logo path
                alt="New Zealand Honey Co." 
                className="h-12 w-auto"
              />
            </div>

            <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">About</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">Rewards</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">Contact</a>

          </div>
        </div>


          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                2
              </span>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-foreground hover:text-primary focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t border-border">
              <a href="#" className="block px-3 py-2 text-foreground hover:text-primary transition-smooth font-medium">Shop</a>
              <a href="#" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-smooth">Explore</a>
              <a href="#" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-smooth">About</a>
              <a href="#" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-smooth">Health Benefits</a>
              <a href="#" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-smooth">Contact</a>
              <div className="flex items-center space-x-4 px-3 py-2">
                <Button variant="ghost" size="icon">
                  <Search className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    2
                  </span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      </div>
    </nav>
  );
};

export default Navigation;