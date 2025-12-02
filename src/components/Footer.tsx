export function Footer() {
  const links = [
    'About Pamme',
    'Contact us',
    'Shipping & Return',
    'Privacy Policy',
    'Terms & Conditions'
  ];
  
  return (
    <footer className="bg-gray-200 py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-600">
          {links.map((link, index) => (
            <span key={link}>
              <button className="hover:text-gray-800 transition-colors">
                {link}
              </button>
              {index < links.length - 1 && (
                <span className="ml-4 text-gray-400">·</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
