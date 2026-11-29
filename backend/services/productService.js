const Product = require('../models/Product');
const createError = require('http-errors');

/**
 * Find products with given filter, sort, pagination.
 * @param {Object} filter Mongoose filter object.
 * @param {Object} sort   Sort specification.
 * @param {number} skip   Number of docs to skip.
 * @param {number} limit Max number of docs to return.
 */
async function findWithFilters(filter, sort, skip, limit) {
  // Populate category for client readability
  return await Product.find(filter)
    .populate('category')
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .exec();
}

/** Count documents matching filter */
async function countDocuments(filter) {
  return await Product.countDocuments(filter).exec();
}

/** Find one document matches filter */
async function findOne(filter) {
  return await Product.findOne(filter).populate('category').exec();
}

module.exports = {
  findWithFilters,
  countDocuments,
  findOne,
};
