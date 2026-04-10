const mongoose = require("mongoose");
const {Schema} = mongoose;

main()
   .then(() => console.log("connection successful"))
   .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const orderSchema = new Schema({
    item: String,
    price: Number,
});

const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref: "Order"
        },
    ]
});

// customerSchema.pre("findOneAndDelete", async() => {
//     console.log("PRE MIDDLEWARE");
// });

customerSchema.post("findOneAndDelete", async (customer) => {
    if(customer.orders.length) {
        let res = await Order.deleteMany({ _id: { $in: customer.orders } });
    }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

// const addCustomer = async() => {
//     let cust1 = new Customer({
//         name: "Rahul Kumar",
//     });

//     let order1 = await Order.findOne({item: "Chips"});
//     let order2 = await Order.findOne({item: "Choaclate"});

//     cust1.orders.push(order1);
//     cust1.orders.push(order2);

//     let result = await cust1.save();
//     console.log(result);

// }
//addCustomer();

//find customer all details by population------
// const findCustomer = async () => {
//     let result = await Customer.find({}).populate("orders");
//     // console.log(result);
//     console.log(result[0]);
// }
//findCustomer();

const addCust = async() => {
    let newCust = new Customer({
        name: "Rahul Kumar"
    });
    
    let newOrder = new Order({
        item: "sandwich",
        price: 80
    });

    newCust.orders.push(newOrder._id);

    await newOrder.save();
    await newCust.save();
    console.log("Order added successfulyy");
}
//addCust();

const delCus = async () => {
    let data = await Customer.findByIdAndDelete("68c5b0cd62a55fc610d44ec2");
    console.log(data);
}
delCus();

// const addOrders = async () => {
//     let res = await Order.insertMany(
//        [ { item: "Samosa", price: 12},
//         { item: "Chips", price: 10},
//         { item: "Choaclate", price: 40},
//     ]
//  );
//     console.log(res);
// }
// addOrders();