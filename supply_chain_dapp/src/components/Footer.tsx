const Footer = () => {
    return (
      <footer className="bg-gray-900 text-gray-200 py-10 px-4 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo + About */}
          <div>
            <h2 className="text-xl font-bold text-white">SupplyChainDApp</h2>
            <p className="text-sm mt-2 text-gray-400">
              A decentralized platform to track and trace products from farm to fork, ensuring transparency and trust across every stage.
            </p>
          </div>
  
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-blue-400 transition">Home</a></li>
              <li><a href="#batches" className="hover:text-blue-400 transition">Batches</a></li>
              <li><a href="#products" className="hover:text-blue-400 transition">Products</a></li>
              <li><a href="#track" className="hover:text-blue-400 transition">Track Product</a></li>
            </ul>
          </div>
  
          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#whitepaper" className="hover:text-blue-400 transition">Whitepaper</a></li>
              <li><a href="#faq" className="hover:text-blue-400 transition">FAQ</a></li>
              <li><a href="#docs" className="hover:text-blue-400 transition">Documentation</a></li>
              <li><a href="#support" className="hover:text-blue-400 transition">Support</a></li>
            </ul>
          </div>
  
          {/* Socials */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Connect</h3>
            <div className="flex space-x-4 mt-2">
              <a href="https://twitter.com" target="_blank" className="hover:text-blue-400 transition">
                <i className="fab fa-twitter"></i> {/* Use react-icons or font-awesome */}
              </a>
              <a href="https://discord.com" target="_blank" className="hover:text-indigo-400 transition">
                <i className="fab fa-discord"></i>
              </a>
              <a href="https://github.com" target="_blank" className="hover:text-gray-400 transition">
                <i className="fab fa-github"></i>
              </a>
              <a href="mailto:support@supplychaindapp.com" className="hover:text-green-400 transition">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
        </div>
  
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} SupplyChainDApp. Built with ❤️ by Enoch Promise.
        </div>
      </footer>
    );
  };
  
  export default Footer;
  