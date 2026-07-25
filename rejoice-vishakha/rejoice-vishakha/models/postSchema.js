const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
    caption: { type: String, required: true },
    image: { type: String, required: true },

    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'user', 
        required: true 
    },

    comments: [
        {
            text: String,
            userId: { 
                type: mongoose.Schema.Types.ObjectId, 
                ref: 'user' 
            }
        }
    ]

},{ timestamps: true });

const postTable = mongoose.model("post",postSchema);

module.exports=postTable;