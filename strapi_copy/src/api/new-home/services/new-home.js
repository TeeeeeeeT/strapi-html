'use strict';

/**
 * new-home service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::new-home.new-home');
