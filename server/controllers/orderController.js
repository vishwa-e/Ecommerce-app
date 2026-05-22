const Order = require("../models/Order");

const createOrder = async (req, res) => {
	try {
		const {
			products,
			total,
			status,
			shippingAddress,
			paymentMethod,
			paymentSummary,
		} = req.body;

		if (
			!products ||
			!products.length ||
			typeof total !== "number" ||
			!shippingAddress ||
			!paymentMethod
		) {
			return res.status(400).json({ message: "Invalid order data" });
		}

		const order = await Order.create({
			user: req.user._id,
			products,
			shippingAddress,
			paymentMethod,
			paymentSummary,
			total,
			status: status || "Pending",
		});

		return res.status(201).json(order);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Failed to create order", error: error.message });
	}
};

const getMyOrders = async (req, res) => {
	try {
		const orders = await Order.find({ user: req.user._id }).sort({
			createdAt: -1,
		});
		return res.json(orders);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Failed to fetch orders", error: error.message });
	}
};

module.exports = { createOrder, getMyOrders };
