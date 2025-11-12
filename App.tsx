
import React from 'react';
import { GithubIcon, LinkedinIcon, EmailIcon, BriefcaseIcon, UniversityIcon, LocationIcon, PhoneIcon } from './components/Icons';

// User data object
const user = {
  name: "Het KamalKumar Kachhiya",
  photoUrl: "https://i.imgur.com/k2oUgEb.jpeg",
  title: "BCA Student & Aspiring Software Developer",
  qualification: "Currently pursuing BCA Third Year",
  college: "Shri D. N. Institute of Computer Applications (DNICA)",
  address: "Ali Shri Mali Sheri, Khambhat (Home)",
  contactNo: "+91 9624829157",
  email: "het.kachhiya.dev@example.com", // Placeholder, user can change
  githubUrl: "#", // Placeholder
  linkedinUrl: "#", // Placeholder
};

// Helper component for displaying detail cards, defined outside the main App component
interface DetailCardProps {
  icon: React.ReactNode;
  title: string;
  text: string;
}

const DetailCard: React.FC<DetailCardProps> = ({ icon, title, text }) => (
  <div className="bg-slate-800/50 p-6 rounded-2xl backdrop-blur-sm border border-slate-700/50 transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-cyan-500/20">
    <div className="flex items-start sm:items-center gap-4 flex-col sm:flex-row">
      <div className="text-cyan-400 bg-slate-900 p-3 rounded-full">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
        <p className="text-slate-400">{text}</p>
      </div>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-cyan-500 selection:text-black">
      <div className="relative isolate overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute top-0 left-0 -z-10 h-96 w-96 rounded-full bg-gradient-to-tr from-cyan-900 to-slate-900 opacity-50 blur-3xl animate-[spin_20s_linear_infinite]"></div>
        <div className="absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-gradient-to-bl from-blue-900 to-slate-900 opacity-50 blur-3xl animate-[spin_25s_linear_infinite_reverse]"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="max-w-4xl mx-auto">
            
            <header className="flex flex-col items-center text-center mb-12">
              <div className="relative group">
                <img
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-slate-700 shadow-2xl transition-all duration-300 group-hover:border-cyan-400"
                  src={user.photoUrl}
                  alt={user.name}
                />
                <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold mt-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-400">
                {user.name}
              </h1>
              <p className="text-lg sm:text-xl text-cyan-400 mt-2">
                {user.title}
              </p>
            </header>

            <main className="space-y-12">
              <section id="about">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 border-l-4 border-cyan-400 pl-4 text-slate-100">About Me</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailCard 
                    icon={<BriefcaseIcon />} 
                    title="Qualification" 
                    text={user.qualification} 
                  />
                  <DetailCard 
                    icon={<UniversityIcon />} 
                    title="College" 
                    text={user.college} 
                  />
                </div>
              </section>

              <section id="contact">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 border-l-4 border-cyan-400 pl-4 text-slate-100">Contact Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailCard 
                    icon={<LocationIcon />} 
                    title="Address" 
                    text={user.address} 
                  />
                  <DetailCard 
                    icon={<PhoneIcon />} 
                    title="Contact No" 
                    text={user.contactNo} 
                  />
                </div>
              </section>
            </main>

            <footer className="mt-20 text-center">
              <p className="text-slate-400 mb-4">Get in touch</p>
              <div className="flex justify-center items-center space-x-6">
                <a href={user.githubUrl} className="text-slate-400 hover:text-cyan-400 transition-colors duration-300" target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="w-8 h-8" />
                </a>
                <a href={user.linkedinUrl} className="text-slate-400 hover:text-cyan-400 transition-colors duration-300" target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon className="w-8 h-8" />
                </a>
                <a href={`mailto:${user.email}`} className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
                  <EmailIcon className="w-8 h-8" />
                </a>
              </div>
              <p className="text-slate-600 mt-8 text-sm">
                &copy; {new Date().getFullYear()} Het KamalKumar Kachhiya. All rights reserved.
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
