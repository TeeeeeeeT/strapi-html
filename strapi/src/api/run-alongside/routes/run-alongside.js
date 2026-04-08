'use strict';

/**
 * run-alongside router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::run-alongside.run-alongside');
