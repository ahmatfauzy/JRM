-- Insert sample categories
INSERT INTO "Category" (id, name, description, image, "createdAt", "updatedAt") VALUES
('cat-1', 'Electronics', 'Latest gadgets and electronic devices', '/placeholder.svg?height=200&width=200', NOW(), NOW()),
('cat-2', 'Fashion', 'Trendy clothing and accessories', '/placeholder.svg?height=200&width=200', NOW(), NOW()),
('cat-3', 'Home & Garden', 'Everything for your home and garden', '/placeholder.svg?height=200&width=200', NOW(), NOW()),
('cat-4', 'Sports & Fitness', 'Sports equipment and fitness gear', '/placeholder.svg?height=200&width=200', NOW(), NOW()),
('cat-5', 'Books & Media', 'Books, movies, and educational content', '/placeholder.svg?height=200&width=200', NOW(), NOW());

-- Insert sample users (sellers)
INSERT INTO "User" (id, name, email, role, "emailVerified") VALUES
('user-1', 'TechStore Pro', 'techstore@example.com', 'SELLER', NOW(), Now()),
('user-2', 'Fashion Hub', 'fashion@example.com', 'SELLER', NOW(), Now()),
('user-3', 'Home Essentials', 'home@example.com', 'SELLER', NOW(), Now()),
('user-4', 'Sports World', 'sports@example.com', 'SELLER', NOW(), Now()),
('user-5', 'Book Corner', 'books@example.com', 'SELLER', NOW(), Now());

-- Insert sample products
INSERT INTO "Product" (id, name, description, price, image, stock, "categoryId", "sellerId", "createdAt", "updatedAt") VALUES
('prod-1', 'Wireless Bluetooth Headphones', 'Premium quality wireless headphones with noise cancellation and 30-hour battery life', 89.99, '/placeholder.svg?height=300&width=300', 50, 'cat-1', 'user-1', NOW(), NOW()),
('prod-2', 'Smart Fitness Watch', 'Advanced fitness tracking with heart rate monitor, GPS, and smartphone integration', 199.99, '/placeholder.svg?height=300&width=300', 30, 'cat-1', 'user-1', NOW(), NOW()),
('prod-3', 'Portable Phone Charger', 'High-capacity power bank with fast charging and multiple USB ports', 29.99, '/placeholder.svg?height=300&width=300', 100, 'cat-1', 'user-1', NOW(), NOW());

-- Insert sample reviews
INSERT INTO "Review" (id, "userId", "productId", rating, comment, "createdAt", "updatedAt") VALUES
('rev-1', 'user-1', 'prod-1', 5, 'Amazing sound quality and battery life!', NOW(), NOW()),
('rev-2', 'user-2', 'prod-1', 4, 'Great headphones, very comfortable to wear.', NOW(), NOW()),
('rev-3', 'user-3', 'prod-2', 5, 'Perfect for fitness tracking!', NOW(), NOW()),
('rev-4', 'user-4', 'prod-3', 4, 'Very handy charger, compact and reliable.', NOW(), NOW());
