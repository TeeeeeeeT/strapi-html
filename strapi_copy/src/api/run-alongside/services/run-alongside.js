'use strict';

/**
 * run-alongside service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::run-alongside.run-alongside');
