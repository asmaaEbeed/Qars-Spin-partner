import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import { FiTruck, FiHome, FiSearch, FiFilter } from "react-icons/fi";
import { FaMotorcycle } from "react-icons/fa";

const Showroom = () => {
  const [stats, setStats] = useState({
    carsForSale: 0,
    carsForRent: 0,
    bikesForSale: 0,
    caravansForSale: 0,
    caravansForRent: 0,
  });

  // Mock data - replace with actual API call
  useEffect(() => {
    // Simulate API call to get stats
    const fetchStats = async () => {
      // TODO: Replace with actual API call
      const mockStats = {
        carsForSale: 42,
        carsForRent: 18,
        bikesForSale: 7,
        caravansForSale: 5,
        caravansForRent: 3,
      };
      setStats(mockStats);
    };

    fetchStats();
  }, []);

  const showroomItems = [
    {
      id: "cars-sale",
      title: "Cars For Sale",
      description: "Manage your car listings for sale",
      icon: <FiTruck className="w-6 h-6 text-primary-500" />,
      count: stats.carsForSale,
      path: "/posts",
    },
    {
      id: "cars-rent",
      title: "Cars For Rent",
      description: "Manage your car rental listings",
      icon: <FiTruck className="w-6 h-6 text-blue-500" />,
      count: stats.carsForRent,
      path: "#",
    },
    {
      id: "bikes-sale",
      title: "Bikes For Sale",
      description: "Manage your bike listings for sale",
      icon: <FaMotorcycle className="w-6 h-6 text-green-500" />,
      count: stats.bikesForSale,
      path: "#",
    },
    {
      id: "caravans-sale",
      title: "Caravans For Sale",
      description: "Manage your caravan listings for sale",
      icon: <FiHome className="w-6 h-6 text-amber-500" />,
      count: stats.caravansForSale,
      path: "#",
    },
    {
      id: "caravans-rent",
      title: "Caravans For Rent",
      description: "Manage your caravan rental listings",
      icon: <FiHome className="w-6 h-6 text-purple-500" />,
      count: stats.caravansForRent,
      path: "#",
    },
  ];

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Showroom</h1>
            <p className="text-gray-600">
              Manage your vehicle listings and inventory
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {showroomItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow overflow-hidden border border-gray-200 hover:shadow-md transition-shadow duration-200"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <div
                    className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-opacity-10"
                    style={{
                      backgroundColor: `${
                        item.icon.props.className.includes("text-")
                          ? item.icon.props.className.match(
                              /text-(\w+)-\d{3}/
                            )[1]
                          : "primary"
                      }1a`,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {item.title}
                      </dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">
                          {item.count} Listings
                        </div>
                      </dd>
                    </dl>
                  </div>
                  <div className="mt-4">
                    <Link
                      disabled={item.path === "#"}
                      to={item.path}
                      className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-primary-600  ${
                        item.path === "#"
                          ? "cursor-default opacity-50 focus:ring-0"
                          : "cursor-pointer hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      } `}
                    >
                      Go<span className="sr-only"> {item.title}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Recent Activity
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Your recent showroom activities and updates.
            </p>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <div className="text-center text-gray-500 text-sm py-8">
              No recent activity to display
            </div>
            {/* Activity items will be mapped here */}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Showroom;
