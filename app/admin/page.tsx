'use client';

import { useState } from 'react';

type RoomStatus = 'ON_MEETING' | 'FREE' | 'TO_STUDY';

interface StatusOption {
  value: RoomStatus;
  label: string;
  description: string;
  color: string;
}

const statusOptions: StatusOption[] = [
  {
    value: 'FREE',
    label: '空室',
    description: 'めっちゃ暇',
    color: 'bg-green-100 border-green-400 text-green-700',
  },
  {
    value: 'ON_MEETING',
    label: '会議中',
    description: 'ミーティング中',
    color: 'bg-red-100 border-red-400 text-red-700',
  },
  {
    value: 'TO_STUDY',
    label: '勉強',
    description: '勉強中です',
    color: 'bg-yellow-100 border-yellow-400 text-yellow-700',
  },
];

export default function Admin() {
  const [selectedStatus, setSelectedStatus] = useState<RoomStatus>('FREE');
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const updateStatus = async () => {
    setIsUpdating(true);
    setMessage(null);

    try {
      const response = await fetch('https://eh1p73qnhc.execute-api.ap-northeast-1.amazonaws.com/prod/admin', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: selectedStatus,
        }),
      });

      if (response.status === 200) {
        setMessage({
          text: 'ステータスを更新しました',
          isError: false,
        });
      } else {
        throw new Error('更新に失敗しました');
      }
    } catch (error) {
      setMessage({
        text: '更新に失敗しました。もう一度お試しください。',
        isError: true,
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-8">
            <h2 className="text-center text-3xl font-bold mb-8">会議室ステータス管理</h2>

            <div className="space-y-4">
              {statusOptions.map((option) => (
                <div
                  key={option.value}
                  className={`relative flex items-center p-4 rounded-lg border ${option.color} ${
                    selectedStatus === option.value ? 'ring-2 ring-offset-2 ring-indigo-500' : ''
                  }`}
                >
                  <div className="flex items-center h-5">
                    <input
                      id={option.value}
                      name="status"
                      type="radio"
                      checked={selectedStatus === option.value}
                      onChange={() => setSelectedStatus(option.value)}
                      className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="ml-3 flex flex-col">
                    <label htmlFor={option.value} className="font-medium">
                      {option.label}
                    </label>
                    <span className="text-sm">{option.description}</span>
                  </div>
                </div>
              ))}

              <div className="mt-8">
                <button
                  onClick={updateStatus}
                  disabled={isUpdating}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUpdating ? '更新中...' : 'ステータスを更新'}
                </button>
              </div>

              {message && (
                <div
                  className={`mt-4 p-4 rounded-md ${
                    message.isError ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
                  }`}
                >
                  {message.text}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}