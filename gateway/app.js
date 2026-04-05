const express = require('express')
const expressProxy = require('express-http-proxy')
/*Express proxy means your Express app works as a middle layer 
between the client and another server. It receives a request from the client, 
forwards it to the actual server or API, gets the response, and then sends that response back to the client. */
const app = express()


app.use('/user', expressProxy('http://localhost:3001'))
app.use('/captain', expressProxy('http://localhost:3002'))
app.use('/ride', expressProxy('http://localhost:3003'))


app.listen(3000, () => {
    console.log('Gateway server listening on port 3000')
})