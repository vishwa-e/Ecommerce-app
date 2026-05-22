const Product = require("../models/Product");

const sampleProducts = [
	{
		name: "Aurora Headphones",
		description: "Wireless over-ear headphones with active noise cancellation.",
		price: 129.99,
		stock: 24,
		image:
			"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
		category: "Audio",
	},
	{
		name: "Pulse Smartwatch",
		description:
			"Track workouts, sleep, and notifications with a crisp OLED display.",
		price: 179.0,
		stock: 18,
		image:
			"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
		category: "Wearables",
	},
	{
		name: "Northstar Backpack",
		description:
			"A weather-resistant everyday backpack with a padded laptop sleeve.",
		price: 84.5,
		stock: 31,
		image:
			"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
		category: "Lifestyle",
	},
	{
		name: "Studio Lamp",
		description:
			"Minimal desk lamp with adjustable color temperature and brightness.",
		price: 59.99,
		stock: 42,
		image:
			"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
		category: "Home",
	},
];

const seedProducts = async () => {
	const count = await Product.countDocuments();

	if (count === 0) {
		await Product.insertMany(sampleProducts);
		console.log("Sample products seeded");
	}
};

module.exports = seedProducts;
