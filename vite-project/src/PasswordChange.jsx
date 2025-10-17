import React from "react";
import { ArrowLeft, ShoppingCart, Clock, LogOut } from "lucide-react";

const ChangePasswordPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-500">
      <div className="bg-white rounded-2xl shadow-lg w-[800px] flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-1/3 bg-white border-r flex flex-col items-center py-6">
          {/* Back Button */}
          <div className="flex items-center gap-1 mb-6 self-start ml-4 cursor-pointer">
            <ArrowLeft size={18} className="text-purple-700" />
            <span className="text-xs font-semibold text-purple-700">Back</span>
          </div>

          {/* Profile Section */}
          <div className="border-2 border-blue-500 rounded-md p-6 w-40 h-40 flex flex-col items-center justify-center mb-6">
            <p className="font-semibold">Smriti Sharma</p>
            <p className="text-xs text-gray-600 mt-1">Smriti88@gmail.com</p>
          </div>

          {/* Navigation */}
          <div className="w-40 border rounded-lg p-4 space-y-4 text-gray-700">
            <div className="flex items-center gap-2 cursor-pointer hover:text-black">
              <ShoppingCart size={18} />
              <span>Your Cart</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:text-black">
              <Clock size={18} />
              <span>Order History</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:text-black">
              <LogOut size={18} />
              <span>Logout</span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-2/3 p-10 flex flex-col justify-center">
          <h2 className="text-xl font-semibold mb-6">Change Password</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Current Password :</label>
              <input
                type="password"
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">New Password :</label>
              <input
                type="password"
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Confirm New Password :</label>
              <input
                type="password"
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 text-sm"
              />
            </div>

            <button
              type="submit"
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
            >
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordPage;
