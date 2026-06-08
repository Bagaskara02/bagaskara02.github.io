const Footer = () => {
  return (
    <div className="py-10 pb-28 md:pb-10 bg-[#0B1120] relative flex justify-center mt-[-2px]">
      <div className="flex flex-wrap justify-center gap-4 md:gap-6 items-center px-4 max-w-[300px] md:max-w-none">
        <a 
          href="https://www.linkedin.com/in/muhammad-bagaskara-daffa-aryanto-989630326/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-2.5 border border-gray-600 rounded-full text-white text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          LinkedIn
        </a>
        <a 
          href="https://www.instagram.com/bagaskara_dff/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-2.5 border border-gray-600 rounded-full text-white text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Instagram
        </a>
        <a 
          href="https://github.com/Bagaskara02" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-2.5 border border-gray-600 rounded-full text-white text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Github
        </a>
      </div>
    </div>
  )
}

export default Footer;
