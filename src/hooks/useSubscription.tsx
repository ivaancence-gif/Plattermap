import { createContext, useContext, ReactNode } from "react";
import { toast } from "@/hooks/use-toast";

// Stripe tier identifiers. Kept so the existing feature gates (which compare
// against these product ids) keep compiling, and so paid tiers can be
// reintroduced later. The purchase UI (Pricing page) has been removed.
export const TIERS = {
  premium: {
    price_id: "price_1STHJ4D8GbFj4s72Wi3Ybj6i",
    product_id: "prod_TQ7YIIpXK9EbNi",
    name: "Premium",
    price: "$9.99",
  },
  pro: {
    price_id: "price_1STHKTD8GbFj4s72nFXPnm9f",
    product_id: "prod_TQ7ZlldnS8aLyF",
    name: "Pro",
    price: "$19.99",
  },
} as const;

// PlatterMap is currently 100% free — every feature is unlocked for everyone.
// This provider reports the account as fully unlocked (Pro) so all the feature
// gates spread across the app pass; the Stripe purchase flow is gone. The paid
// edge functions and prior logic remain in git history for when tiers return.
interface SubscriptionContextType {
  subscribed: boolean;
  productId: string | null;
  subscriptionEnd: string | null;
  loading: boolean;
  checkSubscription: () => Promise<void>;
  createCheckout: (priceId: string) => Promise<void>;
  manageSubscription: () => Promise<void>;
  getTierName: () => string | null;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const SubscriptionProvider = ({ children }: { children: ReactNode }) => {
  const freeNotice = async () => {
    toast({
      title: "PlatterMap is free",
      description: "You already have access to every feature.",
    });
  };

  return (
    <SubscriptionContext.Provider
      value={{
        subscribed: true,
        productId: TIERS.pro.product_id,
        subscriptionEnd: null,
        loading: false,
        checkSubscription: async () => {},
        createCheckout: freeNotice,
        manageSubscription: freeNotice,
        getTierName: () => TIERS.pro.name,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error("useSubscription must be used within a SubscriptionProvider");
  }
  return context;
};
