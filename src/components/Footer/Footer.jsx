import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 py-10">
      <div className="max-w-7xl w-full mx-auto grid md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white">SkillScan</h2>
          <p className="mt-3 text-sm">
            Build smarter resumes and grow your career with AI-powered tools.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
           </ul>
           
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Resources</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Terms
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Follow Us</h3>
          <div className="mt-3 flex space-x-4">
            <a href="https://www.linkedin.com/in/ashish-kumar-580b9a314/" target="_blank" className="hover:text-white">
              🌐
            </a>
            <a href="" className="hover:text-white">
              🐦
            </a>
            <a href="#" className="hover:text-white">
              💼
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm">
        © 2026 SkillScan. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
