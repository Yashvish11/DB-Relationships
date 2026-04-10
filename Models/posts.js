const mongoose = require("mongoose");
const { Schema} = mongoose;

main()
   .then(() => console.log("connection successful"))
   .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const userSchema = new Schema({
    username: String,
    email: String
});

const postSchema = new Schema({
    content: String,
    likes: Number,
    user: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

const addData = async () => {
     user1 = new User({
        username: "rahulkumar",
        email: "rahul@gmail.com"
    });

    // let post1 = new Post({
    //     content: "Hello World",  
    //     likes: 70
    // });
    // post1.user = user1;

    let post2 = new Post({
        content: "Bye",
        likes: 50,
    });
    post2.user = user1;

    // await user1.save();
    // await post2.save();
}
//addData();

// const del = async() => {
//     await Post.findByIdAndDelete(["68bd8723d6dc2cf80098ffac","68c4371739fb80e29537aa08","68c4366ca811e33110d379f9","68c4371739fb80e29537aa08"]);
//     await User.findByIdAndDelete(["68bd8723d6dc2cf80098ffac","68c4371739fb80e29537aa08","68c4366ca811e33110d379f9","68bf197573dc9a59d1ba69cc"]);
// }
// del();

const getData = async() => {
    let result = await Post.findOne({}).populate("user","username");
    console.log(result);
}
getData();