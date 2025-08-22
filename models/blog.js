const {Schema, model } = require("mongoose");

const blogSchema = new Schema({

    title:{//blog contains it title
        type:String,
        required: true,
    },
    body:{//its body means the content 
        type:String,
        required:true,
    },
    
        coverImageURL:{// its images or links if given 
         type:String ,
         required: false,
        },
        createdBy:{//who created it 
            type:Schema.Types.ObjectId,
            ref:"user",
        },

},
    {timestamps: true,}// when a particular blog is got created 
);


const Blog = model('blog', blogSchema)

module.exports = Blog;
