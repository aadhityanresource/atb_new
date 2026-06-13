var express = require('express');
var router = express.Router();
const { Botlogin } = require('../../../controllers/authentication/central/Botlogin')
const { Callbackprocessor } = require('../../../controllers/authentication/central/Callbackprocessor')
const { Logout } = require('../../../controllers/authentication/central/Logout')
const {Downloadinstruments} = require("../../../controllers/ordercontroller/helpers/Downloadinstruments")
const {Algooptionbot} = require("../../../controllers/ordercontroller/central/Algooptionbot")



router.post('/atbearn',Botlogin)
router.get('/callback',Callbackprocessor)
router.post('/logout',Logout)
router.post('/downloadinstruments',Downloadinstruments)
router.post('/run',Algooptionbot)






module.exports = router;