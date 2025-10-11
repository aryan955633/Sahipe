"use client";
import { CreditCard, Wallet, Banknote, Users, Building2 } from "lucide-react";

const bankingServices = [
  { name: "AEPS", icon: Wallet, href: "#",
 },
  { name: "DMT", icon: Banknote, href: "#" },
  { name: "CMS", icon: Users, href: "#" },
  { name: "Micro ATM", icon: CreditCard, href: "#" },
 ];


const ServiceCard = () => {
  return (
    <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 rounded-2xl shadow-xl p-6 w-full max-w-5xl mx-auto">
      {/* Header */}
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
        🏦 Banking Services
      </h2>

      {/* Services grid */}
      <div className="grid grid-cols-2 gap-4">
        {bankingServices.map((service, index) => {
          const Icon = service.icon;
          return (
            <a
              key={index}
              href={service.href}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-all p-3 rounded-xl group"
            >
              <Icon className="w-6 h-6 text-green-300 group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">{service.name}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceCard;
