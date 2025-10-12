const mongoose = require ('mongoose');
const ProductSchemma = new mongoose.Schema ({
    name : {
        type : String,
        required : true,
    },

    category : {
        type : String,
        required : true,
        enum : ['electronics', 'fashion', 'home', 'books'],

    },
    price : {
        type : Number,
        required : true,
        min : 1,
    },

    inStock :{
        type : Boolean,
        default : true,

    },
    
    releaseDate : {
        type : Date,

    },

    reviews  : [{
        type : mongoose.Schema.Types.objectId,
        ref : 'Review'
    }
]});

const ReviewSchema = new mongoose.Schema ({
    reviwerName : {
        type : String,
        required : true,
    },

    rating : {
        type : Number,
        required : true,
        min : 1,
        max : 5,
    },

    comment : {
        type : String,
       
    },

createdAt : {
     type : Date,
    default : Date.now,
},

product : {
    type : mongoose.Schema.Types.objectId,
    ref : 'Product',
    required : true,
},



});

const product = mongoose.model ("product" , ProductSchemma);
const review = mongoose.model ("review" , ReviewSchema);

module.exports = {product , review};
