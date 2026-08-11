"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuantitySelector from "@/components/QuantitySelector";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  const hasItems = cart.length > 0;
  const checkoutLabel = hasItems ? "Proceed to checkout" : "Add toys to your cart";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar cartCount={totalItems} />
      <main className="space-y-12 px-6 py-8 sm:px-8 lg:px-10">
        <section className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-500">Your cart</p>
              <h1 className="text-4xl font-semibold">Ready to check out?</h1>
            </div>
            <div className="rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950">
              {totalItems} item(s)
            </div>
          </div>

          {hasItems ? (
            <div className="grid gap-8 xl:grid-cols-[1.5fr_0.8fr]">
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="relative h-28 w-28 overflow-hidden rounded-3xl bg-slate-100">
                        <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 space-y-3">
                        <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{item.name}</h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{item.category}</p>
                        <div className="flex flex-wrap items-center gap-3">
                          <QuantitySelector
                            quantity={item.quantity}
                            max={item.stock}
                            onChange={(value) => updateQuantity(item.id, value)}
                          />
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="rounded-3xl bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-200 dark:bg-rose-500/10 dark:text-rose-300"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-slate-950 dark:text-white">{formatPrice(item.price * item.quantity)}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{formatPrice(item.price)} each</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Order summary</h2>
                <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Items</span>
                    <span>{totalItems}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="rounded-3xl bg-slate-50 px-4 py-4 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    Shipping and taxes calculated at checkout.
                  </div>
                </div>
                <button className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400">
                  {checkoutLabel}
                </button>
              </aside>
            </div>
          ) : (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xl font-semibold text-slate-950 dark:text-white">Your cart is empty</p>
              <p className="mt-3 text-slate-600 dark:text-slate-400">Choose a toy from the shop and start building your wishlist.</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
