'use client';

import { useEffect, useState } from 'react';

type RoomStatus = 'LOADING' | 'ON_MEETING' | 'FREE' | 'TO_STUDY';

interface StatusConfig {
  canEnter: boolean;
  statusText: string;
  bgColor: string;
  textColor: string;
}

const statusConfigs: Record<RoomStatus, StatusConfig> = {
  LOADING: {
    canEnter: false,
    statusText: '読み込み中',
    bgColor: 'bg-gray-200',
    textColor: 'text-gray-600'
  },
  ON_MEETING: {
    canEnter: false,
    statusText: 'ミーティング中',
    bgColor: 'bg-red-100',
    textColor: 'text-red-600'
  },
  FREE: {
    canEnter: true,
    statusText: 'めっちゃ暇',
    bgColor: 'bg-green-100',
    textColor: 'text-green-600'
  },
  TO_STUDY: {
    canEnter: false,
    statusText: '勉強中です',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-600'
  }
};

export default function RoomStatus() {
  const [status, setStatus] = useState<RoomStatus>('LOADING');

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('/api/status');
        if (!response.ok) {
          throw new Error('Failed to fetch status');
        }
        const data = await response.json();
        setStatus(data as RoomStatus);
      } catch (error) {
        console.error('Error fetching status:', error);
        setStatus('LOADING');
      }
    };

  fetchStatus();
  // Poll more frequently so updates from the admin panel appear quicker in the UI
  const interval = setInterval(fetchStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  const currentConfig = statusConfigs[status];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className={`rounded-lg shadow-lg overflow-hidden ${currentConfig.bgColor}`}>
          <div className="px-6 py-8">
            <h2 className="text-center text-3xl font-bold mb-8 text-gray-700">部屋のステータス</h2>
            
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-lg font-medium text-gray-700 mb-2">入室</div>
                <div className="text-2xl font-bold">
                  {currentConfig.canEnter ? (
                    <span className="text-green-600">可</span>
                  ) : (
                    <span className="text-red-600">不可</span>
                  )}
                </div>
              </div>

              <div className="text-center">
                <div className="text-lg font-medium text-gray-700 mb-2">STATUS</div>
                <div className={`text-2xl font-bold ${currentConfig.textColor}`}>
                  {currentConfig.statusText}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center text-sm text-gray-500">
          ※ ステータスは30秒ごとに更新されます
        </div>
      </div>
    </div>
  );
}