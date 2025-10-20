# APP like Tinder API'S

# authRouter
- Post/signup
- Post/login
- Post/logout

# profileRouter
- Get/profile/view
- Patch/profile/edit
- Patch/profile/password

# connectionRequestRouter
- Post/request/send/:status/:userid
- Post/request/review/rejected/:userid

{{{
// Sender's POV
- Post/request/send/interestesd/:userid
- Post/request/send/ignored/:userid
- [] Above two apis can. be make one  = Post/request/send/:status/:userid

// Reciever's POV
- Post/request/review/accepted/:userid
- Post/request/review/rejected/:userid
- [] Above two apis can. be make one  = Post/request/review/rejected/:userid
}}}

# userRouter
- Get/requests
- Get/connections
- Get/feed  - get the profile of other users on  platform


# status can be ignore, interested, accepted, rejected

#  ALL THE API'S MUST NOT BE IN THE SINGLE file (its not appropriate way)
# Good practice is we list all the Api's and group them into some groups (in each groups Api's which are similiar are grouped togeter and controller by the Router)

## Now for different API'S we group them into a kind and create a router for them 
## That router manages all the Apis's written in that Router 


