import {
  CheckCircleIcon,
  TruckIcon,
  CubeIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import { Cog, Layers, SlidersHorizontal, Blocks } from "lucide-react";

function InventoryDashboard() {
  const fittingsData = [
  { label: "Elastic Rail Clips", total: "10,00,00,000", lowStock: 2000, icon: Cog, color: "bg-blue-100" },
  { label: "Rail Pads", total: "8,50,00,000", lowStock: 500, icon: Layers, color: "bg-green-100" },
  { label: "Liners", total: "5,00,00,000", lowStock: 1000, icon: SlidersHorizontal, color: "bg-yellow-100" },
  { label: "Sleepers", total: "1,50,00,000", lowStock: 150, icon: Blocks, color: "bg-purple-100" },
];

  const activityData = [
    { label: "To be Packed (Depot Dispatch)", value: 228, icon: CubeIcon, color: "bg-blue-100" },
    { label: "Packages to be Shipped (Divisions)", value: 6, icon: TruckIcon, color: "bg-yellow-100" },
    { label: "Packages to be Delivered (Field)", value: 10, icon: TruckIcon, color: "bg-green-100" },
    { label: "Qty Issued / Installed (on Tracks)", value: 474, icon: CheckCircleIcon, color: "bg-purple-100" },
  ];

  const summaryData = [
    { label: "Quantity in Hand", value: "10,458", icon: CubeIcon, color: "bg-blue-100" },
    { label: "Quantity to be Received", value: "168", icon: TruckIcon, color: "bg-yellow-100" },
    { label: "Damaged / Defective Items", value: "112", icon: ExclamationCircleIcon, color: "bg-red-100" },
  ];

  const productDetailsData = [
    { label: "Low Stock Items", value: "3 (ERC @ Chennai, Rail Pads @ Salem)", color: "text-red-600" },
    { label: "All Item Groups", value: "4 (ERC, Liners, Rail Pads, Sleepers)" },
    { label: "Total SKUs", value: "262" },
    { label: "Unconfirmed Items (Pending Inspection)", value: "121", color: "text-yellow-600" },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        🚉 Track Fittings Inventory Management
      </h1>

      {/* Fittings Overview */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4"> Fittings Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {fittingsData.map((item, idx) => (
            <div key={idx} className="bg-white shadow rounded-2xl p-6 flex flex-col items-start space-y-4">
              <div className={`p-3 rounded-full ${item.color}`}>
                <item.icon className="h-8 w-8 text-gray-700" />
              </div>
              <div>
                <div className="text-lg font-medium text-gray-800">{item.total}</div>
                <div className="text-sm text-gray-500">{item.label}</div>
              </div>
              <div className="text-sm text-red-600">Low Stock: {item.lowStock}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Sales / Issue Activity */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4"> Sales / Issue Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {activityData.map((item, idx) => (
            <div key={idx} className="bg-white shadow rounded-2xl p-6 flex items-center space-x-4">
              <div className={`p-3 rounded-full ${item.color}`}>
                <item.icon className="h-8 w-8 text-gray-700" />
              </div>
              <div>
                <div className="text-lg font-medium text-gray-800">{item.value}</div>
                <div className="text-sm text-gray-500">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory Summary */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Inventory Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {summaryData.map((item, idx) => (
            <div key={idx} className="bg-white shadow rounded-2xl p-6 flex items-center space-x-4">
              <div className={`p-3 rounded-full ${item.color}`}>
                <item.icon className="h-8 w-8 text-gray-700" />
              </div>
              <div>
                <div className="text-lg font-medium text-gray-800">{item.value}</div>
                <div className="text-sm text-gray-500">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

     {/* Product Details */}
<section className="mb-8">
  <h2 className="text-2xl font-semibold text-gray-700 mb-4"> Product Details</h2>
  <div className="bg-white shadow rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[
      { label: "Low Stock Items", value: "Elastic Rail Clips ( Unit : Chennai )  ", color: "text-purple-700" },
      { label: "All Item Groups", value: "ERC, Liners, Rail Pads, Sleepers", color: "text-pink-500" },
      { label: "Total Stock Keeping Unit", value: "262" , color: "text-red-600"},
      { label: "Unconfirmed Items (Pending Inspection)", value: "121", color: "text-orange-600" },
      { label: "Total Vendors", value: "241", color: "text-yellow-600" },
      { label: "Pending Inspections", value: "57" , color: "text-green-600" },
      { label: "Warranty Expiry Alerts", value: "12", color: "text-red-600" },
      { label: "Items Installed", value: "474", color: "text-blue-600"  },
      { label: "Damaged / Defective Items", value: "112", color: "text-red-600" },
    ].map((item, idx) => (
      <div key={idx} className="border rounded-xl p-4 flex flex-col space-y-1">
        <div className="text-gray-700 font-medium">{item.label}</div>
        <div className={`text-lg font-bold ${item.color || ""}`}>{item.value}</div>
      </div>
    ))}
  </div>
</section>

    </div>
  );
}

export default InventoryDashboard;
