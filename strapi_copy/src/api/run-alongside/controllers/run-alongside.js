'use strict';

/**
 * run-alongside controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::run-alongside.run-alongside');
