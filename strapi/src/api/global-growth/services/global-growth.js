'use strict';

/**
 * global-growth service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::global-growth.global-growth');
