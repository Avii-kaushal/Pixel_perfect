import { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { MENU_ITEMS, TODAYS_SPECIAL } from '../../constants/menuData';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button } from '../ui/Button';

/**
 * Interactive slide-over pickup bag drawer for adding items and placing orders.
 */
export function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  onAddItem,
  onUpdateQuantity,
  onClearCart,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const quickAddList = [TODAYS_SPECIAL, ...MENU_ITEMS];

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your order bag"
    >
      <div
        className="fixed inset-0 bg-[#2b1a12]/50 backdrop-blur-[2px]"
        onClick={handleClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-[420px] h-full bg-[#fffbf6] px-[24px] py-[24px] flex flex-col justify-between shadow-2xl overflow-y-auto">
        <div className="flex flex-col gap-[24px]">
          <div className="flex items-center justify-between pb-[16px] border-b border-[#efe3d3]">
            <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-[#2b1a12]">
              Your order
            </h2>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close order bag"
              className="p-2 -mr-2 text-[#2b1a12] hover:text-[#6b3e26] cursor-pointer"
            >
              <X className="size-[22px]" />
            </button>
          </div>

          {orderPlaced ? (
            <div className="bg-white border border-[#efe3d3] rounded-[20px] p-[24px] flex flex-col gap-[12px]">
              <p className="font-display font-semibold text-[22px] leading-[1.3] text-[#2b1a12]">
                Order received
              </p>
              <p className="text-[15px] leading-[1.6] text-[#5c4a40]">
                We’re preparing your items fresh. Pick up at the counter in 10–15 minutes and skip the queue.
              </p>
              <Button
                label="Continue browsing"
                variant="secondary"
                onClick={handleClose}
                className="mt-2 w-full"
              />
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col gap-[20px]">
              <p className="text-[15px] leading-[1.6] text-[#5c4a40]">
                Your bag is empty. Add your favourites below to order ahead for pickup.
              </p>
              <div className="flex flex-col gap-[12px]">
                {quickAddList.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white border border-[#efe3d3] rounded-[16px] p-[12px] flex items-center gap-[12px]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-[52px] rounded-[12px] object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-semibold text-[16px] leading-[1.3] text-[#2b1a12] truncate">
                        {product.name}
                      </p>
                      <p className="text-[14px] font-bold text-[#6b3e26]">
                        {product.priceFormatted}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderPlaced(false);
                        onAddItem(product);
                      }}
                      className="px-[14px] py-[8px] rounded-[999px] bg-[#6b3e26] text-[#fff8f0] text-[13px] font-semibold cursor-pointer hover:bg-[#5a321e]"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-[12px]">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#efe3d3] rounded-[16px] p-[14px] flex items-center gap-[14px]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-[56px] rounded-[12px] object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold text-[16px] leading-[1.3] text-[#2b1a12] truncate">
                      {item.name}
                    </p>
                    <p className="text-[14px] font-bold text-[#6b3e26]">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                  <div className="flex items-center gap-[8px]">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="size-[28px] rounded-full border border-[#efe3d3] flex items-center justify-center text-[#2b1a12] cursor-pointer hover:bg-[#f6ebdd]"
                    >
                      <Minus className="size-[14px]" />
                    </button>
                    <span className="text-[14px] font-semibold text-[#2b1a12] min-w-[16px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="size-[28px] rounded-full border border-[#efe3d3] flex items-center justify-center text-[#2b1a12] cursor-pointer hover:bg-[#f6ebdd]"
                    >
                      <Plus className="size-[14px]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !orderPlaced && (
          <div className="pt-[20px] border-t border-[#efe3d3] flex flex-col gap-[16px]">
            <div className="flex items-center justify-between text-[16px]">
              <span className="text-[#5c4a40]">Subtotal</span>
              <span className="font-bold text-[#2b1a12]">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <Button
              label="Place pickup order"
              showIcon
              onClick={handleCheckout}
              className="w-full"
            />
          </div>
        )}
      </aside>
    </div>
  );
}
