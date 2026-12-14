"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type DemoRole = "business" | "driver";

export type DeliveryStatus =
  | "unpaid"
  | "awaiting_pickup"
  | "in_transit"
  | "delivered"
  | "cancelled";

export interface DemoDelivery {
  id: string;
  trackingCode: string;
  collectionCode: string;
  businessName: string;
  pickupAddress: string;
  pickupLandmark: string;
  recipientName: string;
  recipientPhone: string;
  recipientEmail?: string;
  destinationAddress: string;
  city: string;
  state: string;
  lga?: string;
  landmark?: string;
  packageNote: string;
  packageSize: "Small" | "Medium" | "Large";
  samplePrice: string;
  status: DeliveryStatus;
  createdAt: string;
  declinedByDriver?: boolean;
}

export interface BusinessAccount {
  businessName: string;
  businessType: string;
  ownerName: string;
  ownerEmail: string;
  phone: string;
  pickupAddress: string;
  pickupCity: string;
  pickupLandmark: string;
}

export interface DriverAccount {
  fullName: string;
  phone: string;
  email: string;
  nin: string;
  bvn: string;
  livenessPassed: boolean;
  vehicleType: string;
  vehiclePlate: string;
  guarantorName: string;
  guarantorPhone: string;
  approved: boolean;
}

export interface SavedRecipient {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  lga: string;
  landmark: string;
}

export interface PendingAuth {
  role: DemoRole;
  method: "phone" | "email";
  contact: string;
  redirectTo: string;
}

interface DemoState {
  role: DemoRole | null;
  businessAccount: BusinessAccount;
  driverAccount: DriverAccount;
  deliveries: DemoDelivery[];
  savedRecipients: SavedRecipient[];
  pendingAuth: PendingAuth | null;
  driverEarnings: number;
}

const STORAGE_KEY = "twale-demo-state-v1";

const INITIAL_DELIVERIES: DemoDelivery[] = [
  {
    id: "del-1",
    trackingCode: "TW-2026-000012",
    collectionCode: "2468",
    businessName: "Zainab Fabrics (Sample)",
    pickupAddress: "14 Allen Avenue, Ikeja",
    pickupLandmark: "Yellow gate beside the pharmacy",
    recipientName: "Greatness Demo",
    recipientPhone: "+234 801 000 0012",
    destinationAddress: "22 Obafemi Awolowo Way, Ikeja",
    city: "Ikeja",
    state: "Lagos",
    landmark: "Blue gate, after the mast, opposite the chemist",
    packageNote: "2 Ankara bundles",
    packageSize: "Small",
    samplePrice: "₦2,500",
    status: "unpaid",
    createdAt: "Today, 10:15 AM",
  },
  {
    id: "del-2",
    trackingCode: "TW-2026-000009",
    collectionCode: "4821",
    businessName: "Zainab Fabrics (Sample)",
    pickupAddress: "14 Allen Avenue, Ikeja",
    pickupLandmark: "Yellow gate beside the pharmacy",
    recipientName: "Tokunbo Sample",
    recipientPhone: "+234 801 000 0009",
    destinationAddress: "8 Admiralty Way, Lekki Phase 1",
    city: "Lagos",
    state: "Lagos",
    landmark: "Opposite the white plaza",
    packageNote: "Packaged shoes",
    packageSize: "Medium",
    samplePrice: "₦3,800",
    status: "awaiting_pickup",
    createdAt: "Today, 9:40 AM",
  },
  {
    id: "del-3",
    trackingCode: "TW-2026-000008",
    collectionCode: "7319",
    businessName: "Zainab Fabrics (Sample)",
    pickupAddress: "14 Allen Avenue, Ikeja",
    pickupLandmark: "Yellow gate beside the pharmacy",
    recipientName: "Banke Sample",
    recipientPhone: "+234 801 000 0008",
    destinationAddress: "5 Bode Thomas Street, Surulere",
    city: "Ikeja",
    state: "Lagos",
    landmark: "Beside the corner bakery",
    packageNote: "Skincare gift box",
    packageSize: "Small",
    samplePrice: "₦2,500",
    status: "unpaid",
    createdAt: "Yesterday",
  },
  {
    id: "del-4",
    trackingCode: "TW-2026-000007",
    collectionCode: "9104",
    businessName: "Zainab Fabrics (Sample)",
    pickupAddress: "14 Allen Avenue, Ikeja",
    pickupLandmark: "Yellow gate beside the pharmacy",
    recipientName: "Fawibe Sample",
    recipientPhone: "+234 801 000 0007",
    destinationAddress: "19 Ring Road, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    landmark: "Near Challenge roundabout",
    packageNote: "Fabric roll",
    packageSize: "Large",
    samplePrice: "₦5,200",
    status: "cancelled",
    createdAt: "Yesterday",
  },
  {
    id: "del-5",
    trackingCode: "TW-2026-000005",
    collectionCode: "5512",
    businessName: "Zainab Fabrics (Sample)",
    pickupAddress: "14 Allen Avenue, Ikeja",
    pickupLandmark: "Yellow gate beside the pharmacy",
    recipientName: "Chidi Sample",
    recipientPhone: "+234 801 000 0005",
    destinationAddress: "11 Aminu Kano Crescent, Wuse II",
    city: "Abuja",
    state: "FCT",
    landmark: "Green gate after the junction",
    packageNote: "Tailored shirt",
    packageSize: "Small",
    samplePrice: "₦6,000",
    status: "delivered",
    createdAt: "2 days ago",
  },
];

const INITIAL_STATE: DemoState = {
  role: null,
  businessAccount: {
    businessName: "Zainab Fabrics (Sample)",
    businessType: "Fashion & Apparel",
    ownerName: "Zainab Sample",
    ownerEmail: "zainab@sample-demo.ng",
    phone: "+234 801 234 5678",
    pickupAddress: "14 Allen Avenue, Ikeja",
    pickupCity: "Lagos",
    pickupLandmark: "Yellow gate beside the pharmacy",
  },
  driverAccount: {
    fullName: "Musa Rider (Sample)",
    phone: "+234 802 345 6789",
    email: "musa@sample-demo.ng",
    nin: "1234 5678 901 (Sample)",
    bvn: "2210 9876 543 (Sample)",
    livenessPassed: false,
    vehicleType: "Dispatch Bike (200cc)",
    vehiclePlate: "LSD-000XY (Sample)",
    guarantorName: "Suleiman Sample",
    guarantorPhone: "+234 803 000 0000",
    approved: false,
  },
  deliveries: INITIAL_DELIVERIES,
  savedRecipients: [
    {
      id: "rec-1",
      name: "Greatness Demo",
      phone: "8010000012",
      address: "22 Obafemi Awolowo Way, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      lga: "Ikeja",
      landmark: "Blue gate, after the mast, opposite the chemist",
    },
    {
      id: "rec-2",
      name: "Tunde Sample",
      phone: "8030000044",
      address: "19 Ring Road, Ibadan",
      city: "Ibadan",
      state: "Oyo",
      lga: "Ibadan South-West",
      landmark: "Opposite the petrol station",
    },
  ],
  pendingAuth: null,
  driverEarnings: 6000,
};

interface DemoContextValue {
  state: DemoState;
  setRole: (role: DemoRole) => void;
  setPendingAuth: (auth: PendingAuth | null) => void;
  completeBusinessSignup: (account: BusinessAccount) => void;
  completeDriverSignup: (account: DriverAccount) => void;
  approveDriverDemo: () => void;
  createDelivery: (
    input: Omit<
      DemoDelivery,
      | "id"
      | "trackingCode"
      | "collectionCode"
      | "businessName"
      | "pickupAddress"
      | "pickupLandmark"
      | "status"
      | "createdAt"
    >
  ) => DemoDelivery;
  payDelivery: (id: string) => void;
  advanceDeliveryStatus: (id: string) => void;
  acceptDriverJob: (id: string) => void;
  declineDriverJob: (id: string) => void;
  completeDriverJob: (id: string, code: string) => boolean;
  clearBusinessDeliveries: () => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        setState(JSON.parse(raw) as DemoState);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state, hydrated]);

  const setRole = (role: DemoRole) =>
    setState((prev) => ({ ...prev, role }));

  const setPendingAuth = (pendingAuth: PendingAuth | null) =>
    setState((prev) => ({ ...prev, pendingAuth }));

  const completeBusinessSignup = (businessAccount: BusinessAccount) =>
    setState((prev) => ({
      ...prev,
      role: "business",
      businessAccount,
    }));

  const completeDriverSignup = (driverAccount: DriverAccount) =>
    setState((prev) => ({
      ...prev,
      role: "driver",
      driverAccount,
    }));

  const approveDriverDemo = () =>
    setState((prev) => ({
      ...prev,
      role: "driver",
      driverAccount: { ...prev.driverAccount, approved: true },
    }));

  const createDelivery: DemoContextValue["createDelivery"] = (input) => {
    const nextNum = state.deliveries.length + 13;
    const newDelivery: DemoDelivery = {
      ...input,
      id: `del-${Date.now()}`,
      trackingCode: `TW-2026-0000${nextNum}`,
      collectionCode: String(2400 + (nextNum % 99)),
      businessName: state.businessAccount.businessName,
      pickupAddress: state.businessAccount.pickupAddress,
      pickupLandmark: state.businessAccount.pickupLandmark,
      status: "awaiting_pickup",
      createdAt: "Just now",
    };

    setState((prev) => ({
      ...prev,
      deliveries: [newDelivery, ...prev.deliveries],
    }));

    return newDelivery;
  };

  const payDelivery = (id: string) =>
    setState((prev) => ({
      ...prev,
      deliveries: prev.deliveries.map((d) =>
        d.id === id ? { ...d, status: "awaiting_pickup" } : d
      ),
    }));

  const advanceDeliveryStatus = (id: string) =>
    setState((prev) => ({
      ...prev,
      deliveries: prev.deliveries.map((d) => {
        if (d.id !== id) return d;
        if (d.status === "unpaid") return { ...d, status: "awaiting_pickup" };
        if (d.status === "awaiting_pickup")
          return { ...d, status: "in_transit" };
        if (d.status === "in_transit") return { ...d, status: "delivered" };
        return d;
      }),
    }));

  const acceptDriverJob = (id: string) =>
    setState((prev) => ({
      ...prev,
      deliveries: prev.deliveries.map((d) =>
        d.id === id ? { ...d, status: "in_transit" } : d
      ),
    }));

  const declineDriverJob = (id: string) =>
    setState((prev) => ({
      ...prev,
      deliveries: prev.deliveries.map((d) =>
        d.id === id ? { ...d, declinedByDriver: true } : d
      ),
    }));

  const completeDriverJob = (id: string, code: string) => {
    const target = state.deliveries.find((d) => d.id === id);
    if (!target || target.collectionCode !== code.trim()) {
      return false;
    }
    setState((prev) => ({
      ...prev,
      driverEarnings: prev.driverEarnings + 2500,
      deliveries: prev.deliveries.map((d) =>
        d.id === id ? { ...d, status: "delivered" } : d
      ),
    }));
    return true;
  };

  const clearBusinessDeliveries = () =>
    setState((prev) => ({ ...prev, deliveries: [] }));

  const resetDemo = () => {
    setState(INITIAL_STATE);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <DemoContext.Provider
      value={{
        state,
        setRole,
        setPendingAuth,
        completeBusinessSignup,
        completeDriverSignup,
        approveDriverDemo,
        createDelivery,
        payDelivery,
        advanceDeliveryStatus,
        acceptDriverJob,
        declineDriverJob,
        completeDriverJob,
        clearBusinessDeliveries,
        resetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemo must be used inside DemoProvider");
  }
  return ctx;
}
