import { React } from "react";
import { Link } from "react-router-dom";
import { DarkThemeToggle } from "flowbite-react";
import { FaShoppingBag, FaUserShield, FaSignInAlt, FaUserPlus, FaInfoCircle } from "react-icons/fa";

const LandingPage = () => {
  return (
    <main
      className="relative min-h-screen bg-slate-900"
      style={{
        backgroundImage: "url('/images/landing/landing-bg-1.jpeg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />

      {/* Theme toggle */}
      <div className="absolute right-4 top-4 z-20">
        <DarkThemeToggle />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        {/* Hero */}
        <div className="mb-12 text-center">
          <img
            src="/logos/zw_merch_logo.png"
            className="mx-auto mb-4 h-16 drop-shadow-lg"
            alt="ZW Custom Merch"
          />
          <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            ZW Custom Merch
          </h1>
          <p className="mx-auto max-w-xl text-lg text-blue-200">
            Design it. Wear it. Own your look. Custom merchandise made in Zimbabwe — from anime hoodies to hand-painted sneakers.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mx-auto grid w-full max-w-5xl gap-5 md:grid-cols-3">
          {/* Browse Items — primary CTA */}
          <Link
            to="/home"
            className="group col-span-1 flex flex-col items-center rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-cyan-600/30 hover:shadow-lg hover:shadow-cyan-500/20 md:col-span-2"
          >
            <FaShoppingBag className="mb-4 text-4xl text-cyan-400 transition-colors group-hover:text-white" />
            <h3 className="mb-2 text-xl font-bold text-white">Browse Designs</h3>
            <p className="text-sm text-blue-200">
              Explore our full catalogue — shirts, hoodies, jeans, sneakers and more. All customizable to your taste.
            </p>
          </Link>

          {/* Admin Dashboard */}
          <Link
            to="/kdtk/admin/"
            className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-emerald-600/30 hover:shadow-lg hover:shadow-emerald-500/20"
          >
            <FaUserShield className="mb-4 text-3xl text-emerald-400 transition-colors group-hover:text-white" />
            <h3 className="mb-2 text-lg font-bold text-white">Admin Dashboard</h3>
            <p className="text-sm text-blue-200">
              Manage orders, inventory and business analytics.
            </p>
          </Link>

          {/* Sign In */}
          <Link
            to="/login"
            className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-blue-600/30 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <FaSignInAlt className="mb-4 text-3xl text-blue-400 transition-colors group-hover:text-white" />
            <h3 className="mb-2 text-lg font-bold text-white">Sign In</h3>
            <p className="text-sm text-blue-200">
              Log in to your account to manage orders and upload custom designs.
            </p>
          </Link>

          {/* Sign Up */}
          {/* <Link
            to="/signup"
            className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-violet-600/30 hover:shadow-lg hover:shadow-violet-500/20"
          >
            <FaUserPlus className="mb-4 text-3xl text-violet-400 transition-colors group-hover:text-white" />
            <h3 className="mb-2 text-lg font-bold text-white">Sign Up</h3>
            <p className="text-sm text-blue-200">
              Create an account to start ordering custom merchandise.
            </p>
          </Link> */}

          {/* About Us */}
          <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md">
            <FaInfoCircle className="mb-4 text-3xl text-amber-400" />
            <h3 className="mb-2 text-lg font-bold text-white">About Us</h3>
            <p className="text-sm text-blue-200">
              ZW Custom Merch is a marketplace based in Harare, Zimbabwe. We connect designers with customers who want unique, made-to-order apparel. Every piece is crafted with care.
            </p>
            <p className="mt-3 text-xs text-gray-400">
              Contact: +263 773 270 686 &middot; support@zw_merch.com
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-12 text-sm text-gray-400">
          © ZW Custom 2026
        </p>
      </div>
    </main>
  );
};

export default LandingPage;
