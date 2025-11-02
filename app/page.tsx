import { Suspense } from 'react';
import RoomStatus from './components/RoomStatus';
import Loading from './components/Loading';

export default function Public() {
  return (
    <Suspense fallback={<Loading />}>
      <RoomStatus />
    </Suspense>
  );
}