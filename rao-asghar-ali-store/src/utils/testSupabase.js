import { supabase } from '../config/supabase';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';

/**
 * Test Supabase connection and basic operations
 * Run this in development to verify setup
 */
export const testSupabaseConnection = async () => {
  console.log('🧪 Testing Supabase Connection...\n');
  
  const results = {
    connection: false,
    products: false,
    orders: false,
    auth: false
  };

  // Test 1: Basic Connection
  try {
    console.log('Test 1: Checking connection...');
    const { data, error } = await supabase.from('products').select('count');
    if (error) throw error;
    results.connection = true;
    console.log('✅ Connection successful\n');
  } catch (error) {
    console.error('❌ Connection failed:', error.message, '\n');
    return results;
  }

  // Test 2: Fetch Products
  try {
    console.log('Test 2: Fetching products...');
    const products = await productService.getAll();
    results.products = true;
    console.log(`✅ Fetched ${products.length} products`);
    if (products.length > 0) {
      console.log('Sample product:', {
        id: products[0].id,
        name: products[0].name,
        price: products[0].price,
        stock: products[0].stock
      });
    }
    console.log('');
  } catch (error) {
    console.error('❌ Failed to fetch products:', error.message, '\n');
  }

  // Test 3: Fetch Orders
  try {
    console.log('Test 3: Fetching orders...');
    const orders = await orderService.getAll();
    results.orders = true;
    console.log(`✅ Fetched ${orders.length} orders\n`);
  } catch (error) {
    console.error('❌ Failed to fetch orders:', error.message, '\n');
  }

  // Test 4: Check Auth
  try {
    console.log('Test 4: Checking authentication...');
    const { data: { session } } = await supabase.auth.getSession();
    results.auth = true;
    if (session) {
      console.log('✅ User authenticated:', session.user.email);
    } else {
      console.log('⚠️  No active session (this is normal for guest users)');
    }
    console.log('');
  } catch (error) {
    console.error('❌ Auth check failed:', error.message, '\n');
  }

  // Summary
  console.log('📊 Test Summary:');
  console.log('─────────────────────────────');
  console.log(`Connection: ${results.connection ? '✅' : '❌'}`);
  console.log(`Products:   ${results.products ? '✅' : '❌'}`);
  console.log(`Orders:     ${results.orders ? '✅' : '❌'}`);
  console.log(`Auth:       ${results.auth ? '✅' : '❌'}`);
  console.log('─────────────────────────────\n');

  const allPassed = Object.values(results).every(r => r);
  if (allPassed) {
    console.log('🎉 All tests passed! Supabase is properly configured.\n');
  } else {
    console.log('⚠️  Some tests failed. Check your Supabase configuration.\n');
  }

  return results;
};

/**
 * Test product CRUD operations
 */
export const testProductOperations = async () => {
  console.log('🧪 Testing Product Operations...\n');

  try {
    // Test: Get all products
    console.log('1. Getting all products...');
    const allProducts = await productService.getAll();
    console.log(`✅ Found ${allProducts.length} products\n`);

    if (allProducts.length === 0) {
      console.log('⚠️  No products found. Run database.sql to insert sample data.\n');
      return;
    }

    // Test: Get single product
    console.log('2. Getting single product...');
    const singleProduct = await productService.getById(allProducts[0].id);
    console.log('✅ Product details:', singleProduct.name, '\n');

    // Test: Search products
    console.log('3. Searching products...');
    const searchResults = await productService.search('rice');
    console.log(`✅ Found ${searchResults.length} products matching "rice"\n`);

    // Test: Get categories
    console.log('4. Getting categories...');
    const categories = await productService.getCategories();
    console.log('✅ Categories:', categories.join(', '), '\n');

    console.log('🎉 All product operations successful!\n');
  } catch (error) {
    console.error('❌ Product operations failed:', error.message, '\n');
  }
};

/**
 * Check environment variables
 */
export const checkEnvironmentVariables = () => {
  console.log('🔍 Checking Environment Variables...\n');

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  console.log('VITE_SUPABASE_URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
  console.log('VITE_SUPABASE_ANON_KEY:', supabaseKey ? '✅ Set' : '❌ Missing');

  if (!supabaseUrl || !supabaseKey) {
    console.log('\n⚠️  Environment variables are missing!');
    console.log('Please create a .env file with:');
    console.log('VITE_SUPABASE_URL=your_url_here');
    console.log('VITE_SUPABASE_ANON_KEY=your_key_here\n');
    return false;
  }

  console.log('\n✅ Environment variables are properly configured!\n');
  return true;
};

/**
 * Run all tests
 */
export const runAllTests = async () => {
  console.clear();
  console.log('═══════════════════════════════════════');
  console.log('  SUPABASE CONNECTION TEST SUITE');
  console.log('═══════════════════════════════════════\n');

  // Check environment first
  const envOk = checkEnvironmentVariables();
  if (!envOk) return;

  // Run connection tests
  await testSupabaseConnection();

  // Run product operation tests
  await testProductOperations();

  console.log('═══════════════════════════════════════');
  console.log('  TEST SUITE COMPLETE');
  console.log('═══════════════════════════════════════\n');
};
