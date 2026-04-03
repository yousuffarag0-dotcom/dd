
export interface PaymentDetailsResponse  {
  status: string;
  session: PaymentDetails;
}

export interface PaymentDetails {
  id: string;
  url: string;
}
