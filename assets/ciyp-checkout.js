/* Single place to set the Coach in Your Pocket Stripe Payment Link. */
const STRIPE_CIYP_CHECKOUT_URL = 'https://buy.stripe.com/6oUbIUd3yfmGgk34im7ok03';

(function () {
  document.querySelectorAll('[data-ciyp-checkout]').forEach(function (el) {
    el.setAttribute('href', STRIPE_CIYP_CHECKOUT_URL);
  });
})();
