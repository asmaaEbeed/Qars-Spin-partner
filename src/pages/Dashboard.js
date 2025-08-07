import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import StatisticsWidget from '../components/dashboard/StatisticsWidget';
import Chart from '../components/dashboard/Chart';
import MainLayout from '../components/layout/MainLayout';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    visits: 0,
    activePosts: 0,
    followers: 0,
    avgRating: 0,
  });
  const [followersData, setFollowersData] = useState({
    labels: [],
    values: [],
  });
  const [visitsData, setVisitsData] = useState({
    labels: [],
    values: [],
  });

  useEffect(() => {
    // Mock data fetching - replace with real API calls later
    const fetchStats = async () => {
      try {
        // Mock statistics data
        setStats({
          visits: 123456,
          activePosts: 456,
          followers: 7890,
          avgRating: 4.5,
        });

        // Mock chart data for last 12 months
        const months = Array.from({ length: 12 }, (_, i) => {
          const date = new Date();
          date.setMonth(date.getMonth() - i);
          return date.toLocaleString('default', { month: 'short' });
        }).reverse();

        setFollowersData({
          labels: months,
          values: Array.from({ length: 12 }, () => Math.floor(Math.random() * 1000)),
        });

        setVisitsData({
          labels: months,
          values: Array.from({ length: 12 }, () => Math.floor(Math.random() * 5000)),
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchStats();
  }, []);

  // Get current time for welcome message
  const currentTime = new Date();
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <MainLayout>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatisticsWidget
              title="Page Visits"
              value={stats.visits}
              icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>}
            />
            <StatisticsWidget
              title="Active Posts"
              value={stats.activePosts}
              icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>}
            />
            <StatisticsWidget
              title="Followers"
              value={stats.followers}
              icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>}
            />
            <StatisticsWidget
              title="Average Rating"
              value={stats.avgRating}
              icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>}
            />
          </div>

          <div className="mt-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                <div className="p-5">
                  <h3 className="text-lg font-medium text-gray-900">Followers By Month (Last 12 Months)</h3>
                  <div className="mt-4">
                    <Chart
                      title="Followers"
                      data={followersData}
                      type="line"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                <div className="p-5">
                  <h3 className="text-lg font-medium text-gray-900">Page Visits By Month (Last 12 Months)</h3>
                  <div className="mt-4">
                    <Chart
                      title="Visits"
                      data={visitsData}
                      type="line"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </MainLayout>
  );
}
