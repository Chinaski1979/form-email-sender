const { CONFIG_ENV } = require('../config');
const { Router } = require('express');
const { ErrorResponseObject } = require('../common/http');
const { uvitaInsiderCommonTemplate } = require('../email/template/uvita-insider');
const { sharedJsonSender } = require('../common/sharedJsonSender');

const PROD_ORIGIN = 'https://uvitainsider.com';
const r = Router();

r.post('/', async (req, res) => {
  try {
    await sharedJsonSender({
      req,
      res,
      subject: 'Nuevo mensaje de contacto — Uvita Insider',
      fromText: 'Uvita Insider Contacto',
      PROD_URL: PROD_ORIGIN,
      fnTemplate: uvitaInsiderCommonTemplate,
      TO_EMAIL: CONFIG_ENV.UVITA_INSIDER_TO_EMAIL,
      SENDER_EMAIL: CONFIG_ENV.UVITA_INSIDER_SENDER_EMAIL,
      SENDER_PASSWORD: CONFIG_ENV.UVITA_INSIDER_SENDER_PASSWORD,
    });
  } catch (e) {
    console.error('Error on prepare the email', e);
    return res
      .status(403)
      .json(new ErrorResponseObject('Error on prepare the email'));
  }
});

module.exports = r;
