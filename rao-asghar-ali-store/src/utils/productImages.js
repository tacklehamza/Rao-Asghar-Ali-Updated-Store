// Reliable product images mapped by product name keywords
// Uses Unsplash with proper access parameters

const imageMap = {
  // Groceries
  'basmati rice':     'https://images.unsplash.com/photo-1536304993881-ff86e0c9b4b5?w=400&q=80',
  'rice':             'https://images.unsplash.com/photo-1536304993881-ff86e0c9b4b5?w=400&q=80',
  'cooking oil':      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80',
  'oil':              'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80',
  'sugar':            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  'flour':            'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
  'salt':             'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=400&q=80',
  'lentils':          'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=400&q=80',
  'chickpeas':        'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=400&q=80',
  'pasta':            'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&q=80',
  'ketchup':          'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&q=80',
  'tomato':           'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&q=80',
  'honey':            'https://images.unsplash.com/photo-1587049352846-4a222e784210?w=400&q=80',

  // Dairy
  'milk':             'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80',
  'eggs':             'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&q=80',
  'egg':              'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&q=80',
  'butter':           'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80',
  'cheese':           'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80',
  'yogurt':           'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',

  // Beverages
  'tea':              'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80',
  'coffee':           'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
  'juice':            'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80',
  'water':            'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80',
  'green tea':        'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',

  // Bakery
  'bread':            'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
  'rolls':            'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80',
  'cake':             'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80',

  // Snacks
  'chips':            'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80',
  'chocolate':        'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&q=80',
  'nuts':             'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=80',

  // Personal Care
  'soap':             'https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?w=400&q=80',
  'shampoo':          'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&q=80',
  'toothpaste':       'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80',

  // Household
  'dish':             'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80',
  'detergent':        'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80',
  'washing':          'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80',

  // Frozen
  'frozen':           'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80',
};

// Category fallback images
const categoryImages = {
  'Groceries':      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80',
  'Dairy':          'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80',
  'Beverages':      'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80',
  'Bakery':         'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
  'Snacks':         'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80',
  'Personal Care':  'https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?w=400&q=80',
  'Household':      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80',
  'Frozen Foods':   'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80',
};

export const getProductImage = (product) => {
  // If product has a valid non-unsplash image, use it
  if (product.image_url && !product.image_url.includes('unsplash')) {
    return product.image_url;
  }

  const nameLower = (product.name || '').toLowerCase();

  // Check name keywords
  for (const [keyword, url] of Object.entries(imageMap)) {
    if (nameLower.includes(keyword)) {
      return url;
    }
  }

  // Fallback to category image
  if (product.category && categoryImages[product.category]) {
    return categoryImages[product.category];
  }

  // Final fallback
  return 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80';
};
