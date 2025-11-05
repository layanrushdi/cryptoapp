/*
Copyright 2017 - 2017 Amazon.com, Inc. or its affiliates. All Rights Reserved.
Licensed under the Apache License, Version 2.0 (the "License"). You may not use this file except in compliance with the License. 
A copy of the License is located at
    http://aws.amazon.com/apache2.0/
or in the "license" file accompanying this file. This file is distributed on an "AS IS" BASIS, 
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. 
See the License for the specific language governing permissions and limitations under the License.
*/

const express = require('express')
const bodyParser = require('body-parser')
const awsServerlessExpressMiddleware = require('aws-serverless-express/middleware')

// declare a new express app
const app = express()
app.use(bodyParser.json())
app.use(awsServerlessExpressMiddleware.eventContext())

// Enable CORS for all methods
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*")
  res.header("Access-Control-Allow-Headers", "*")
  next()
});

// coins endpoint
app.get('/coins', async function(req, res) {
  let apiUrl = `https://api.coinlore.com/api/tickers?start=0&limit=10`

  if (req.apiGateway && req.apiGateway.event.queryStringParameters) {
    const { start = 0, limit = 10 } = req.apiGateway.event.queryStringParameters
    apiUrl = `https://api.coinlore.com/api/tickers/?start=${start}&limit=${limit}`
  }

  try {
    const response = await fetch(apiUrl)
    const json = await response.json()
    res.json({ coins: json.data })
  } catch (error) {
    res.json({ error: error.message })
  }
})

// new endpoint for GitHub born on date
app.get('/born', async function(req, res) {
  try {
    const username = "layanrushdi" // your GitHub username
    const apiUrl = `https://api.github.com/users/${username}`

    const response = await fetch(apiUrl)
    const data = await response.json()

    res.json({
      githubUser: data.login,
      bornOn: data.created_at
    })
  } catch (error) {
    res.json({ error: error.message })
  }
})

/**********************
 * Example get method *
 **********************/
app.get('/item', function(req, res) {
  res.json({success: 'get call succeed!', url: req.url});
});

app.get('/item/*', function(req, res) {
  res.json({success: 'get call succeed!', url: req.url});
});

/****************************
* Example post method *
****************************/
app.post('/item', function(req, res) {
  res.json({success: 'post call succeed!', url: req.url, body: req.body})
});

app.post('/item/*', function(req, res) {
  res.json({success: 'post call succeed!', url: req.url, body: req.body})
});

/****************************
* Example put method *
****************************/
app.put('/item', function(req, res) {
  res.json({success: 'put call succeed!', url: req.url, body: req.body})
});

app.put('/item/*', function(req, res) {
  res.json({success: 'put call succeed!', url: req.url, body: req.body})
});

/****************************
* Example delete method *
****************************/
app.delete('/item', function(req, res) {
  res.json({success: 'delete call succeed!', url: req.url});
});

app.delete('/item/*', function(req, res) {
  res.json({success: 'delete call succeed!', url: req.url});
});

app.listen(3000, function() {
  console.log("App started")
});

module.exports = app
