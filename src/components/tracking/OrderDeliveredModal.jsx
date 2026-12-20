import React from 'react';
import { CheckCircle, MapPin, Bike } from 'lucide-react';
import { naira } from '../../api/marketplace';

// Shown once when the server reports the order as completed. Only real order
// values are displayed. Feedback is not offered because the marketplace has no
// rating endpoint.
export function OrderDeliveredModal({
  isOpen,
  onClose,
  orderNumber,
  riderName,
  destinationAddress,
  totalAmount,
  onReturnHome,
}) {
  if (!isOpen) return null;

  const done = () => {
    onClose?.();
    onReturnHome?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle className="text-emerald-600" size={32} />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-gray-900">Order delivered</h2>
          {orderNumber && <p className="text-sm text-gray-500">Order #{orderNumber}</p>}
        </div>

        <div className="mt-6 space-y-3 text-sm text-gray-700">
          {riderName && (
            <div className="flex items-center gap-3">
              <Bike size={16} className="text-orange-500" />
              <span>Delivered by <strong>{riderName}</strong></span>
            </div>
          )}
          {destinationAddress && (
            <div className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 text-orange-500" />
              <span>{destinationAddress}</span>
            </div>
          )}
          {totalAmount != null && (
            <div className="flex justify-between border-t pt-3">
              <span className="text-gray-500">Total paid</span>
              <strong>{naira(totalAmount)}</strong>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={done}
          className="mt-6 w-full rounded-2xl bg-[#FF6B00] py-3 font-bold text-white"
        >
          Done
        </button>
      </div>
    </div>
  );
}

export default OrderDeliveredModal;
