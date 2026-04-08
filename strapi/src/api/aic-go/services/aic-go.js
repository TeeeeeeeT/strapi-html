'use strict';

/**
 * aic-go service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::aic-go.aic-go');
