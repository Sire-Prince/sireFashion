'use client';

import Price from '@/components/common/price';
import { CartItem, useCart } from '@/lib/cart-store';
import { DEFAULT_OPTION } from '@/lib/constants';
import { Dialog, Transition } from '@headlessui/react';
import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import CloseCart from './close-cart';
import { EditItemQuantityButton } from './edit-item-quantity-button';
import OpenCart from './open-cart';

export default function CartModal() {
  const { cart, updateItemQuantity, removeItem } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const quantityRef = useRef(cart.length);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  useEffect(() => {
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalQuantity !== quantityRef.current) {
      if (!isOpen) setIsOpen(true);
      quantityRef.current = totalQuantity;
    }
  }, [cart, isOpen]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <button
        aria-label="Open cart"
        onClick={openCart}
        className="header-link ml-4 [&>*]:transition-all [&>*]:duration-300 hover:[&>*]:opacity-50"
      >
        <OpenCart quantity={totalItems} />
      </button>

      <Transition show={isOpen}>
        <Dialog onClose={closeCart} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="fixed bottom-0 right-0 top-0 flex h-full w-full flex-col border-l border-lightPurple bg-white/70 px-4 pb-6 pt-2 text-darkPurple backdrop-blur-lg md:w-[390px]">
              <div className="flex items-center justify-between">
                <p className="font-lora text-[28px] font-bold">My Cart</p>
                <button aria-label="Close cart" onClick={closeCart}>
                  <CloseCart />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="mt-20 flex w-full flex-col items-center justify-center overflow-hidden">
                  <Image src="/images/cart.png" width={36} height={36} alt="cart" />
                  <p className="mt-6 text-center font-quicksand text-2xl font-bold">
                    Your cart is empty.
                  </p>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between overflow-hidden p-1">
                  <ul className="flex-grow overflow-auto py-4">
                    {cart.map((item: CartItem) => (
                      <li key={item.id} className="flex w-full flex-col border-b border-purple">
                        <div className="relative flex w-full flex-row justify-between px-1 py-4">
                          <div className="absolute z-40 -mt-2 ml-[55px]">
                            <button onClick={() => removeItem(item.id)}>Remove</button>
                          </div>
                          <div className="z-30 flex flex-row space-x-4">
                            <div className="relative h-16 w-16 cursor-pointer overflow-hidden rounded-md bg-neutral-300">
                              <Image
                                className="h-full w-full object-cover"
                                width={64}
                                height={64}
                                alt={item.title}
                                src={item.image}
                              />
                            </div>

                            <div className="flex flex-1 flex-col">
                              <span className="font-lora text-base font-bold leading-tight">
                                {item.title}
                              </span>
                              <p className="text-sm font-bold text-purple">
                                {DEFAULT_OPTION?.name && DEFAULT_OPTION?.value
                                  ? `${DEFAULT_OPTION.name}: ${DEFAULT_OPTION.value}`
                                  : ''}
                              </p>
                            </div>
                          </div>

                          <div className="flex h-16 flex-col justify-between">
                            <Price
                              className="flex justify-end space-y-2 text-right text-sm font-medium"
                              amount={item.price.toString()}
                              currencyCode="GHS"
                            />
                            <div className="ml-auto flex h-9 flex-row items-center rounded-[8px] bg-lightPurple">
                              <EditItemQuantityButton item={item} type="minus" />
                              <p className="w-6 border-x-2 border-purple/50 text-center font-lora font-bold leading-[1]">
                                {item.quantity}
                              </p>
                              <EditItemQuantityButton item={item} type="plus" />
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="py-4 font-lora text-sm font-bold">
                    <div className="mb-3 flex items-center justify-between border-b border-purple pb-1">
                      <p>Total Items:</p>
                      <span className="text-right">{totalItems}</span>
                    </div>
                    <div className="mb-3 flex items-center justify-between border-b border-purple pb-1 pt-1">
                      <p>Total Price:</p>
                      <Price
                        className="text-right text-base"
                        amount={totalPrice.toString()}
                        currencyCode="GHS"
                      />
                    </div>
                  </div>
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}
