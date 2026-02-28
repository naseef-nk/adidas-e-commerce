const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['men', 'women', 'kid', 'collections']
  },
  type: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Type',
    default: null
  },
  typeName: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    required: true
  },
  new_price: {
    type: Number,
    required: true,
    min: 0
  },
  old_price: {
    type: Number,
    min: 0
  },
  description: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);

