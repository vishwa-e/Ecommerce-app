const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
	{
		product: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Product",
			required: true,
		},
		name: {
			type: String,
			required: true,
		},
		image: {
			type: String,
			default: "",
		},
		price: {
			type: Number,
			required: true,
		},
		quantity: {
			type: Number,
			required: true,
			default: 1,
		},
	},
	{
		_id: false,
	},
);

const shippingAddressSchema = new mongoose.Schema(
	{
		fullName: {
			type: String,
			required: true,
		},
		email: {
			type: String,
			required: true,
		},
		phone: {
			type: String,
			required: true,
		},
		addressLine1: {
			type: String,
			required: true,
		},
		addressLine2: {
			type: String,
			default: "",
		},
		city: {
			type: String,
			required: true,
		},
		state: {
			type: String,
			required: true,
		},
		postalCode: {
			type: String,
			required: true,
		},
		country: {
			type: String,
			required: true,
		},
	},
	{
		_id: false,
	},
);

const orderSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		products: [orderItemSchema],
		shippingAddress: {
			type: shippingAddressSchema,
			required: true,
		},
		paymentMethod: {
			type: String,
			required: true,
			enum: ["card", "paypal", "cod"],
		},
		paymentSummary: {
			last4: {
				type: String,
				default: "",
			},
			cardholderName: {
				type: String,
				default: "",
			},
		},
		total: {
			type: Number,
			required: true,
		},
		status: {
			type: String,
			enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
			default: "Pending",
		},
	},
	{
		timestamps: true,
	},
);

module.exports = mongoose.model("Order", orderSchema);
