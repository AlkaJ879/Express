var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
    var welcomeMessage = "Welcome to Our Travel Website"

  var places = [
    { name: "Paris", country: "France", isPopular: true },
    { name: "Bali", country: "Indonesia", isPopular: true },
    { name: "Manali", country: "India", isPopular: false }
  ];
  res.render('index', { welcomeMessage : welcomeMessage , places : places });
});

module.exports = router;
