import React, { useState, useContext } from 'react';
import { CrowdFundingContext } from '../context/CrowdFunding';
import { Logo, Menu } from '../Components/index';

const NavBar = () => {
  const { currentAccount, connectWallet } = useContext(CrowdFundingContext);
  const [activeSection, setActiveSection] = useState(null); // Track current section

  const handleMenuClick = (name) => {
    setActiveSection(name === activeSection ? null : name); // Toggle logic
  };

  const menuList = [
    { name: "White Paper" },
    { name: "Project" },
    { name: "Donation" },
    { name: "About Us" }, // Just use name, no link
  ];

  return (
    <div className="backgroundMain text-white">
      <div className="px-4 py-5 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="inline-flex items-center mr-8">
              <Logo color="text-white" />
              <span className="ml-2 text-xl font-bold tracking-wide text-gray-100 uppercase">Company</span>
            </div>

            <ul className="flex items-center space-x-8">
              {menuList.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleMenuClick(item.name)}
                    className="font-medium tracking-wide text-gray-100 transition duration-200 hover:text-teal-accent-400"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {!currentAccount && (
            <button
              onClick={connectWallet}
              className="inline-flex items-center justify-center h-12 px-6 font-medium text-white bg-purple-600 rounded hover:bg-purple-700"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </div>

      {/* Show About Us Content Below Nav */}
      {activeSection === "About Us" && (
         <div className="bg-white text-gray-800 px-6 py-12 max-w-5xl mx-auto space-y-12">
         {/* Mission Statement */}
         <section>
           <h2 className="text-2xl font-bold mb-2">Our Mission</h2>
           <p>
             We empower creators to bring innovative ideas to life by connecting them with backers who believe in their vision.
             Our platform supports social, environmental, and tech-driven projects that aim to create real-world impact.
           </p>
         </section>
   
         {/* Founder's Story */}
         <section>
           <h2 className="text-2xl font-bold mb-2">Our Story</h2>
           <p>
             Our journey began when our founder, [Your Name], saw the challenges faced by passionate creators in securing funding.
             Driven by a desire to democratize opportunities, the platform was built to bridge visionaries and supporters.
           </p>
         </section>
   
         {/* Platform Values */}
         <section>
           <h2 className="text-2xl font-bold mb-2">What We Stand For</h2>
           <ul className="list-disc list-inside space-y-1">
             <li>Transparency</li>
             <li>Trust</li>
             <li>Creativity</li>
             <li>Social Impact</li>
           </ul>
         </section>
   
         {/* How It Works */}
         <section>
           <h2 className="text-2xl font-bold mb-2">How It Works</h2>
           <p>
             Creators launch campaigns and set funding goals. Supporters can contribute securely through their wallets.
             Once goals are met, funds are released to creators. It's that simple!
           </p>
           {/* You can add an infographic or steps with icons here */}
         </section>
   
         {/* Success Metrics */}
         <section>
           <h2 className="text-2xl font-bold mb-2">Our Impact</h2>
           <ul className="space-y-1">
             <li><strong>350+</strong> Projects Funded</li>
             <li><strong>$500,000+</strong> Raised</li>
             <li><strong>25+</strong> Countries Served</li>
           </ul>
         </section>
   
         {/* Optional Team Introduction */}
         <section>
           <h2 className="text-2xl font-bold mb-2">Meet Our Team</h2>
           <p>
             A group of passionate developers, designers, and entrepreneurs driven to make a difference. [Add team photos if available]
           </p>
         </section>
   
         {/* Partnerships & Media */}
         <section>
           <h2 className="text-2xl font-bold mb-2">In The Spotlight</h2>
           <p>
             Featured in TechCrunch, partnered with NGOs like SaveTheEarth, and recognized by the Global Startup Awards.
           </p>
         </section>
   
         {/* Testimonials */}
         <section>
           <h2 className="text-2xl font-bold mb-2">What Our Community Says</h2>
           <blockquote className="border-l-4 border-teal-500 pl-4 italic">
             “I funded my first project within days. This platform gave me the support I needed to succeed.” – A. Creator
           </blockquote>
         </section>
   
         {/* CTA */}
         <section className="text-center">
           <h2 className="text-2xl font-bold mb-4">Start Your Journey</h2>
           <p className="mb-4">Explore live campaigns, or launch your own project today!</p>
           <a
             href="/projects"
             className="bg-purple-600 text-white px-6 py-3 rounded shadow hover:bg-purple-700 transition"
           >
             Explore Projects
           </a>
         </section>
       </div>
      )}
    </div>
  );
};

export default NavBar;
