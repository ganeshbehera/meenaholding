"use client";

import Link from "next/link";
import { FormEvent } from "react";

export default function Home() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Non-functional form
  };

  return (
    <>
      <header className="w-full flex justify-center items-center h-24 border-b border-gray-800/50 bg-[#0a0e27]/80 backdrop-blur-sm fixed top-0 z-50">
        <Link href="/" className="flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/1.png" alt="Meena Capital" className="h-12 w-auto object-contain hover:opacity-80 transition-opacity" />
        </Link>
      </header>

      <main className="flex-auto flex items-center justify-center pt-24 min-h-[calc(100vh-300px)] relative overflow-hidden">
        {/* Background Gradients/Glows to mimic the "Modern" feel of Meena Tech */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-900/10 rounded-full blur-3xl -z-10"></div>

        <div className="container max-w-md mx-auto px-4 py-12 relative z-10">
          <div className="bg-[#111827] rounded-lg shadow-xl p-8 border border-gray-800">

            <form onSubmit={handleSubmit} className="mb-8">
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-4 py-2 bg-[#1a1a2e] border border-gray-700 rounded text-gray-200 focus:outline-none focus:border-[#f472b6] focus:ring-1 focus:ring-[#f472b6] transition-colors"
                  placeholder=""
                />
              </div>
              <div className="mb-6">
                <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-2">Password</label>
                <input
                  id="password"
                  type="password"
                  className="w-full px-4 py-2 bg-[#1a1a2e] border border-gray-700 rounded text-gray-200 focus:outline-none focus:border-[#f472b6] focus:ring-1 focus:ring-[#f472b6] transition-colors"
                  placeholder=""
                />
              </div>

              <button type="submit" className="w-full py-3 px-4 rounded bg-[#1a1a2e] text-white font-semibold transition-all duration-300 border border-transparent hover:border-[#f472b6] hover:shadow-[0_0_15px_rgba(244,114,182,0.3)]">
                Log In
              </button>

              <div className="mt-4 flex justify-end">
                <Link href="#" className="text-sm text-gray-400 hover:text-[#f472b6] transition-colors">
                  Forgot password?
                </Link>
              </div>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-800">
              <p className="font-semibold text-white mb-4">
                Meena Capital (www.meena-capital.com) is by invitation only
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-400">
                <li>If you have received an invitation, you must first create a login by following the link provided in the email sent to you.</li>
                <li>If you have not received an invitation, and think you should have, please contact your Meena Capital representatives.</li>
              </ul>
            </div>

            <div className="mt-8 text-xs text-gray-500 leading-relaxed">
              Meena capital is the only official Meena Capital LLC website. Neither Meena Capital nor any of its affiliates operates any other publicly available website. Other websites purporting to be associated with our firm or our funds are not legitimate.
            </div>

          </div>
        </div>
      </main>

      <footer className="w-full py-12 bg-black border-t border-gray-900 text-sm text-gray-500">
        <div className="container max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <Link href="/" className="mb-4 md:mb-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/1.png" alt="Meena Capital" className="h-8 w-auto object-contain hover:opacity-80 transition-opacity" />
            </Link>
            <div className="flex space-x-6">
              <span className="cursor-not-allowed hover:text-gray-400">Privacy Policies</span>
              <span className="cursor-not-allowed hover:text-gray-400">Support</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-900 pt-8 text-xs">
            <div className="text-center md:text-right md:order-2 mb-4 md:mb-0">
              © 2026 Meena Capital LLC. United Arab Emirates. All Rights Reserved.
            </div>
          </div>

          <div className="mt-8 text-center text-xs max-w-3xl mx-auto space-y-4">
            <p>
              The materials on this website are for illustration and discussion purposes only and do not constitute an offering. An offering may be made only by delivery of a confidential offering memorandum to appropriate investors. PAST PERFORMANCE IS NO GUARANTEE OF FUTURE RESULTS.
            </p>
            <p>
              Meena capital is the only official Meena Capital LLC UAE, website. Neither Meena Capital nor any of its affiliates operates any other publicly available website. Other websites purporting to be associated with our firm or our funds are not legitimate
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
