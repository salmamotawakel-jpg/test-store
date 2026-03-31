"use server";

import { CartItem } from "@/store";
import { createClient } from "next-sanity";

export interface GroupedCartItems {
  product: CartItem["product"];
  quantity: number;
}

// ✅ دالة الدفع النقدي (Cash on Delivery)
export async function createCashOrder(data: {
  items: GroupedCartItems[];
  total: number;
  customerName: string;
  customerEmail: string;
  clerkUserId?: string;
  phone: string;
  address: string;
}) {
  try {
    if (!data.clerkUserId) {
      throw new Error("clerkUserId is required");
    }

    // إنشاء عميل للكتابة مع التوكن
    const WriteClient = createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: "2026-03-12",
      useCdn: false,
      token: process.env.SANITY_API_WRITE_TOKEN,
    });

    const orderDoc = {
      _type: "order",
      orderNumber: crypto.randomUUID(),
      clerkUserId: data.clerkUserId,
      customerName: data.customerName,
      email: data.customerEmail,
      products: data.items.map((item) => ({
        _key: crypto.randomUUID(),
        product: {
          _type: "reference",
          _ref: item.product?._id,
        },
        quantity: item.quantity,
      })),
      totalPrice: data.total,
      currency: "MAD",
      amountDiscount: 0,
      address: {
        name: data.customerName,
        address: data.address,
        city: "",
        state: "",
        zip: "",
      },
      phone: data.phone,
      status: "pending",
      orderDate: new Date().toISOString(),
      stripeCheckoutSessionId: "",
      stripeCustomerId: "",
      stripePaymentIntentId: "",
      invoice: {},
    };

    const result = await WriteClient.create(orderDoc);
    console.log("Order created:", result);
    return { success: true };
  } catch (error) {
    console.error("Error creating cash order:", error);

    if (error && typeof error === "object" && "response" in error) {
      console.error(
        "Sanity response:",
        JSON.stringify((error as any).response, null, 2)
      );
    }

    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`Failed to create order: ${errorMessage}`);
  }
}