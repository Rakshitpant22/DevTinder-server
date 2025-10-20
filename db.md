# now think in my send req api 10 users send 100 requests so it makes very time taking task
- to handle all the db operations and the querying in db will become expensive
- to tackle such issue INDEXING is required

// ex when i do User.findOne() -> this will be very slow on scaling the Db for this  indexing is required:


# Indexing in db 
An index in a database is a data structure that makes searching for data much faster — kind of like the index in a book.
Instead of scanning every page (row) to find something, you jump directly to where it is.

In databases:
	•	Without an index → the DB must scan every document/row (full collection scan / full table scan).
	•	With an index → the DB can jump to the relevant documents quickly.

// ex if we found in my db table users with name Rahul then querying will be vvslow
// but if we provide indexing iin DB it takes less time

# How indexing is done
1.	MongoDB automatically creates one index for every collection → on the _id field.
2.	This _id index ensures uniqueness and fast lookups by _id.
3.  we can create indexing in mongoose via : index 
4. MongoDB automatically creates a unique index when unique: true is set in a schema — this is a     built‑in feature.       

## example : How to index in Schema
emailId:{
    type:String,
    index:true,    - creates the index
    required:true, - creates the new index automatically(mongoDB has this feature)
    unique:true,
},

-  Now indexing can be done like this for example we found users generally by email in social apps
# Query
 User.findOne({ email: "test@example.com" });
# Index
userSchema.index({ email: 1 }, { unique: true });   // You can search users by email fast.


# Compound index:
- When indexing is applied on more than 1 parameter:
# Query
Product.find({ category: "Electronics", brand: "Apple" });
# Index
productSchema.index({ category: 1, brand: 1 }); // 1 -> Ascending (oldest->newest) & -1 Descending


// pre function 
// read about indexes, how when , compound indexing
// read about (inverse logic queries queries)


# Refrencing & Populate in Mongo DB (How to link 2 collections)
// here connectionrequests gives all the documents which satisfy the below query:

  const connectionrequests= await ConnectionRequest.find({
    toUserId:loggedInUser._id,
    status: "interested"
   })

// But int the ConnectionRequest schema if we give reference of User schema to fromUserId then without extra querying instead of documents we can also get the details of user that are fromuserID

- This is how it can be done:

# In connectionRequestSchema
fromUserId: {
   type: mongoose.Schema.Types.ObjectId,
   ref:"User",  //~ Reference to the User colelction
   required: true,
 },

# Details of that user is fetched through populate("a",[b]); 
-  a -> field from where ref is given 
-  b -> jis schema ka ref diya uski konsi properties populate krvani hai

const connectionrequests= await ConnectionRequest.find({
    toUserId:loggedInUser._id,
    status: "interested"
   }).populate("fromUserId",["firstName","lastName"]);


# .skip() and .limit()
# .select() 