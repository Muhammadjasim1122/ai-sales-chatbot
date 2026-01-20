import Faqs from "../models/Faqs.js";
import Stripe from 'stripe';
import dotenv from 'dotenv';

export const createPaymentIntent = async (req, res) => {
    try {
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
        const { amount, payment_method_id } = req.body;
        // console.log("Received payment_method_id:", payment_method_id);

        const convertedAmount = Math.round(amount * 100);

        const paymentIntent = await stripe.paymentIntents.create({
            amount: convertedAmount,
            currency: 'aed',
            payment_method: payment_method_id,
            automatic_payment_methods: {
              enabled: true,
              allow_redirects: 'never'
            }
          });

        res.send({
            clientSecret: paymentIntent.client_secret
        });
    } catch (error) {
        console.error('Error creating payment intent:', error);
        res.status(500).send({ error: error.message });
    }
};
export const createPayment = async (req, res) => {
    const { amount, currency, customer_name } = req.body;

    try {
      const mamopayResponse = await axios.post(
        'https://api.mamopay.com/v1/payment-links',
        {
          amount,
          currency,
          customer_name,
          redirect_url: `${process.env.BASE_URL}/paymentconfirmation`,
          cancel_url: `${process.env.BASE_URL}/paymentfailed`
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.MAMOPAY_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
  
      res.json({ url: mamopayResponse.data.url });
    } catch (err) {
      console.error(err.response?.data || err.message);
      res.status(500).json({ error: 'Failed to create payment link' });
    }

};










