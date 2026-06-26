export async function sendOrderConfirmation(email: string, orderId: string): Promise<void> {
  if (!email.includes("@")) {
    throw new Error("Invalid email address");
  }

  // Simulated external email provider call.
  await new Promise((resolve) => setTimeout(resolve, 10));
  console.log(`Sent Fitxaa order confirmation ${orderId} to ${email}`);
}
