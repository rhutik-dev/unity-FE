import { STOREFRONT_CONTENT_VERSION, type StorefrontContent } from "@/lib/content/types";

/**
 * Code fallback for all storefront marketing copy.
 * Saleor PageType overrides merge on top when CONTENT_PROVIDER=saleor.
 *
 * English SoT for editorial copy — export to Configurator seed: pnpm content:export-seed
 */
export const defaultStorefrontContent = {
	version: STOREFRONT_CONTENT_VERSION,
	// Single source of truth for channel-wide facts. Copy references these via
	// `{freeShippingThreshold}` / `{returnsWindowDays}` tokens instead of baking the
	// numbers into strings, so the cart math, announcement, and trust labels never drift.
	policies: {
		shipping: {
			freeShippingThreshold: 75,
		},
		returns: {
			windowDays: 30,
		},
	},
	chrome: {
		announcementBar: {
			id: "",
			message: "Free shipping on orders over {freeShippingThreshold}",
			href: null,
			linkLabel: null,
			dismissible: true,
		},
		nav: {
			allProductsLabel: "All",
			viewAllLabel: "View all {label}",
		},
	},
	surfaces: {
		homepage: {
			hero: {
				heading: "Made to go together",
				subheading: "Clothing, bags and things for the home, in colours that work side by side.",
				primaryCtaLabel: "Shop all",
			},
			featuredCollection: {
				heading: "Featured products",
				collectionSlug: "featured-products",
				limit: 8,
			},
			categories: {
				heading: "Shop by category",
			},
			photoCredits: [],
			brandStory: {
				heading: "Our story",
				paragraphs: [
					"Unity makes a small range of things you use every day: a tee, a bag, a mug, a lamp.",
					"We keep the range short and the colours shared, so anything you add fits with what you already have.",
				],
			},
			values: {
				heading: "Why shop with us",
				columns: [
					{
						title: "Built to last",
						text: "Sturdy materials, and parts you can repair or replace.",
					},
					{
						title: "Shipping",
						text: "Standard delivery in 3 to 5 days. Free on orders over {freeShippingThreshold}.",
					},
					{
						title: "Returns",
						text: "Easy returns within {returnsWindowDays} days.",
					},
				],
				columnsDesktop: 3,
			},
			editorial: {
				heading: "Start with one good thing",
				paragraphs: ["The Everyday Tee is organic cotton, cut straight, and comes in four colours that go with the rest of the shop."],
				imagePosition: "right",
				ctaLabel: "Shop everything",
				image: null,
				imageAlt: "",
			},
		},
		products: {
			title: "All Products",
			description: "Browse our full catalog.",
		},
		cart: {
			empty: {
				title: "Your bag is empty",
				body: "Looks like you haven't added anything to your bag yet.",
				ctaLabel: "Start Shopping",
			},
			trust: {
				freeShippingPrefix: "Free delivery over",
				returnsLabel: "{returnsWindowDays}-day returns",
			},
			drawer: {
				title: "Your Bag",
				addForFreeShipping: "Add {amount} more for free shipping",
				freeShippingQualified: "You qualify for free shipping!",
			},
		},
		checkout: {
			emptyCart: {
				title: "Your cart is empty",
				body: "Looks like you haven't added anything to your cart yet.",
				startShoppingLabel: "Start Shopping",
				goBackLabel: "Go back",
			},
			emptySession: {
				title: "Your cart is empty",
				message: "Add items from the store, then return here to complete your purchase.",
			},
			marketingOptInLabel: "Email me with news and offers",
			trust: {
				secureCheckout: "Secure checkout",
				stripeProcessor: "Payments processed by Stripe",
			},
		},
	},
} satisfies StorefrontContent;
