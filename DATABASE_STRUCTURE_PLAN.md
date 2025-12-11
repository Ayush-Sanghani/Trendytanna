# Trendytanna E-Commerce Database Structure Plan

## Overview
This document outlines the comprehensive database structure for the Trendytanna e-commerce platform, designed based on the Ekka template analysis. The database supports both single-vendor and multi-vendor operations with full admin and user functionality.

---

## Database Architecture Principles

1. **Scalability**: Designed to handle growth from small to large-scale operations
2. **Multi-vendor Support**: Full support for marketplace operations
3. **Data Integrity**: Foreign key constraints and validation rules
4. **Audit Trail**: Timestamps and soft deletes where appropriate
5. **Performance**: Indexed fields for common queries
6. **Flexibility**: Support for various product types and configurations

---

## Core Tables Overview

### 1. **User & Authentication Tables**
- `User` - Core user accounts (customers, admins, vendors)
- `Account` - OAuth/third-party authentication accounts
- `Session` - User sessions for authentication
- `VerificationToken` - Email verification and password reset tokens

### 2. **Vendor Management Tables**
- `Vendor` - Vendor/seller profiles
- `VendorSettings` - Vendor-specific configurations
- `VendorDocument` - Vendor verification documents

### 3. **Product Management Tables**
- `Category` - Main product categories (hierarchical)
- `Brand` - Product brands/manufacturers
- `Product` - Core product information
- `ProductImage` - Product images (multiple per product)
- `ProductVariant` - Product variations (size, color, etc.)
- `ProductAttribute` - Product attributes (material, dimensions, etc.)
- `ProductTag` - Tags for product organization
- `ProductReview` - Customer reviews and ratings
- `ProductComparison` - User product comparison lists

### 4. **Inventory Management Tables**
- `Inventory` - Stock levels and warehouse information
- `InventoryMovement` - Stock movement history (in/out)

### 5. **Shopping & Cart Tables**
- `Cart` - Shopping cart sessions
- `CartItem` - Items in shopping cart
- `Wishlist` - User wishlists
- `WishlistItem` - Items in wishlist

### 6. **Order Management Tables**
- `Order` - Customer orders
- `OrderItem` - Individual items in orders
- `OrderStatusHistory` - Order status change history
- `OrderNote` - Internal notes on orders
- `Invoice` - Generated invoices
- `Shipment` - Shipping information and tracking

### 7. **Address & Shipping Tables**
- `Address` - User shipping/billing addresses
- `ShippingZone` - Shipping zones for delivery
- `ShippingMethod` - Available shipping methods
- `ShippingRate` - Shipping rates by zone/method

### 8. **Payment Tables**
- `Payment` - Payment records
- `PaymentMethod` - Saved payment methods
- `Refund` - Refund records
- `Transaction` - Financial transactions

### 9. **Content Management Tables**
- `BlogPost` - Blog articles
- `BlogCategory` - Blog categories
- `Page` - Static pages (About, Terms, Privacy, etc.)
- `Banner` - Promotional banners
- `Coupon` - Discount coupons and codes

### 10. **Analytics & Tracking Tables**
- `UserActivity` - User activity logs
- `PageView` - Page view analytics
- `SearchQuery` - Search query tracking
- `SalesReport` - Aggregated sales data (for reporting)

### 11. **Notification Tables**
- `Notification` - User notifications
- `EmailTemplate` - Email templates
- `EmailLog` - Email sending history

### 12. **Settings & Configuration Tables**
- `SiteSettings` - Global site settings
- `TaxRate` - Tax rates by region
- `Currency` - Supported currencies
- `Language` - Multi-language support

---

## Detailed Table Specifications

### User & Authentication

#### User
- **Purpose**: Core user accounts for customers, admins, and vendors
- **Key Fields**:
  - id, email, name, password (hashed), phone, image
  - role (CUSTOMER, ADMIN, VENDOR, SUPER_ADMIN)
  - emailVerified, phoneVerified
  - isActive, isBanned
  - createdAt, updatedAt, lastLoginAt
- **Relationships**:
  - One-to-many: Orders, Addresses, Cart, Wishlist, Reviews
  - One-to-one: Vendor (if vendor)

#### Account (OAuth)
- **Purpose**: Third-party authentication (Google, GitHub, etc.)
- **Key Fields**: userId, provider, providerAccountId, accessToken, refreshToken
- **Relationships**: Many-to-one: User

#### Session
- **Purpose**: User session management
- **Key Fields**: userId, sessionToken, expires
- **Relationships**: Many-to-one: User

---

### Vendor Management

#### Vendor
- **Purpose**: Vendor/seller profiles for multi-vendor marketplace
- **Key Fields**:
  - id, userId, businessName, businessEmail, businessPhone
  - description, logo, coverImage
  - status (PENDING, APPROVED, SUSPENDED, REJECTED)
  - rating, totalSales, totalProducts
  - commissionRate, paymentEmail
  - createdAt, updatedAt
- **Relationships**:
  - One-to-one: User
  - One-to-many: Products, Orders (vendor orders)

#### VendorSettings
- **Purpose**: Vendor-specific configurations
- **Key Fields**: vendorId, settings (JSON), notificationPreferences
- **Relationships**: One-to-one: Vendor

---

### Product Management

#### Category
- **Purpose**: Hierarchical product categories
- **Key Fields**:
  - id, name, slug, description, image
  - parentId (for subcategories)
  - isActive, sortOrder
  - createdAt, updatedAt
- **Relationships**:
  - Self-referential: parent/children
  - One-to-many: Products

#### Brand
- **Purpose**: Product brands/manufacturers
- **Key Fields**: id, name, slug, logo, description, isActive
- **Relationships**: One-to-many: Products

#### Product
- **Purpose**: Core product information
- **Key Fields**:
  - id, name, slug, description, shortDescription
  - sku, barcode
  - basePrice, compareAtPrice, costPrice
  - status (DRAFT, ACTIVE, INACTIVE, ARCHIVED)
  - isFeatured, isNew, isOnSale
  - stockStatus (IN_STOCK, OUT_OF_STOCK, BACKORDER)
  - weight, dimensions
  - vendorId (for multi-vendor)
  - categoryId, brandId
  - metaTitle, metaDescription (SEO)
  - createdAt, updatedAt, publishedAt
- **Relationships**:
  - Many-to-one: Category, Brand, Vendor
  - One-to-many: Images, Variants, Reviews, OrderItems

#### ProductImage
- **Purpose**: Multiple images per product
- **Key Fields**: id, productId, url, alt, sortOrder, isPrimary
- **Relationships**: Many-to-one: Product

#### ProductVariant
- **Purpose**: Product variations (size, color, material, etc.)
- **Key Fields**:
  - id, productId, sku, name (e.g., "Red - Large")
  - price, compareAtPrice, costPrice
  - stockQuantity, stockStatus
  - attributes (JSON: {color: "Red", size: "Large"})
  - imageId
  - isDefault
- **Relationships**: Many-to-one: Product

#### ProductAttribute
- **Purpose**: Product attributes (material, dimensions, etc.)
- **Key Fields**: id, productId, name, value
- **Relationships**: Many-to-one: Product

#### ProductTag
- **Purpose**: Tags for product organization and filtering
- **Key Fields**: id, name, slug
- **Relationships**: Many-to-many: Products

#### ProductReview
- **Purpose**: Customer reviews and ratings
- **Key Fields**:
  - id, productId, userId, orderId
  - rating (1-5), title, comment
  - isVerifiedPurchase, isApproved
  - helpfulCount
  - createdAt, updatedAt
- **Relationships**: Many-to-one: Product, User, Order

---

### Inventory Management

#### Inventory
- **Purpose**: Stock levels and warehouse information
- **Key Fields**:
  - id, productId, variantId (optional)
  - warehouseLocation, quantity, reservedQuantity
  - lowStockThreshold, reorderPoint
  - lastRestockedAt
- **Relationships**: Many-to-one: Product, ProductVariant

#### InventoryMovement
- **Purpose**: Stock movement history
- **Key Fields**:
  - id, inventoryId, type (IN, OUT, ADJUSTMENT)
  - quantity, reason, referenceId (orderId, etc.)
  - createdAt
- **Relationships**: Many-to-one: Inventory

---

### Shopping & Cart

#### Cart
- **Purpose**: Shopping cart sessions
- **Key Fields**: id, userId (nullable for guest), sessionId, expiresAt
- **Relationships**: One-to-many: CartItems

#### CartItem
- **Purpose**: Items in shopping cart
- **Key Fields**:
  - id, cartId, productId, variantId (optional)
  - quantity, price (snapshot at add time)
  - createdAt, updatedAt
- **Relationships**: Many-to-one: Cart, Product, ProductVariant

#### Wishlist
- **Purpose**: User wishlists
- **Key Fields**: id, userId, name (default: "My Wishlist"), isPublic
- **Relationships**: One-to-many: WishlistItems

#### WishlistItem
- **Purpose**: Items in wishlist
- **Key Fields**: id, wishlistId, productId, variantId (optional), createdAt
- **Relationships**: Many-to-one: Wishlist, Product

---

### Order Management

#### Order
- **Purpose**: Customer orders
- **Key Fields**:
  - id, orderNumber, userId, vendorId (for multi-vendor)
  - status (PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, CANCELLED, REFUNDED)
  - paymentStatus (PENDING, PAID, FAILED, REFUNDED)
  - subtotal, tax, shipping, discount, total
  - currency, paymentMethod, paymentIntentId (Stripe)
  - shippingAddressId, billingAddressId
  - notes, trackingNumber
  - createdAt, updatedAt, shippedAt, deliveredAt
- **Relationships**:
  - Many-to-one: User, Vendor, Address (shipping/billing)
  - One-to-many: OrderItems, StatusHistory, Notes, Invoices, Shipments

#### OrderItem
- **Purpose**: Individual items in orders
- **Key Fields**:
  - id, orderId, productId, variantId (optional)
  - productName, productSku (snapshot)
  - quantity, price, total
  - createdAt
- **Relationships**: Many-to-one: Order, Product

#### OrderStatusHistory
- **Purpose**: Order status change history
- **Key Fields**: id, orderId, status, note, changedBy, createdAt
- **Relationships**: Many-to-one: Order

#### OrderNote
- **Purpose**: Internal notes on orders
- **Key Fields**: id, orderId, note, isInternal, createdBy, createdAt
- **Relationships**: Many-to-one: Order

#### Invoice
- **Purpose**: Generated invoices
- **Key Fields**:
  - id, orderId, invoiceNumber
  - pdfUrl, htmlContent
  - issuedAt, dueAt, paidAt
- **Relationships**: Many-to-one: Order

#### Shipment
- **Purpose**: Shipping information and tracking
- **Key Fields**:
  - id, orderId, carrier, trackingNumber
  - status, shippedAt, estimatedDelivery, deliveredAt
  - shippingAddress (JSON)
- **Relationships**: Many-to-one: Order

---

### Address & Shipping

#### Address
- **Purpose**: User shipping/billing addresses
- **Key Fields**:
  - id, userId, type (SHIPPING, BILLING, BOTH)
  - firstName, lastName, company
  - addressLine1, addressLine2
  - city, state, zipCode, country
  - phone, isDefault
  - createdAt, updatedAt
- **Relationships**: Many-to-one: User

#### ShippingZone
- **Purpose**: Shipping zones for delivery
- **Key Fields**: id, name, countries (array), isActive
- **Relationships**: One-to-many: ShippingMethods

#### ShippingMethod
- **Purpose**: Available shipping methods
- **Key Fields**:
  - id, name, description, carrier
  - isActive, estimatedDays
  - createdAt, updatedAt
- **Relationships**: Many-to-many: ShippingZones

#### ShippingRate
- **Purpose**: Shipping rates by zone/method
- **Key Fields**:
  - id, zoneId, methodId
  - minWeight, maxWeight, minPrice, maxPrice
  - rate, freeShippingThreshold
- **Relationships**: Many-to-one: ShippingZone, ShippingMethod

---

### Payment

#### Payment
- **Purpose**: Payment records
- **Key Fields**:
  - id, orderId, userId
  - amount, currency, status
  - paymentMethod, paymentIntentId (Stripe)
  - transactionId, receiptUrl
  - createdAt, processedAt
- **Relationships**: Many-to-one: Order, User

#### PaymentMethod
- **Purpose**: Saved payment methods
- **Key Fields**:
  - id, userId, type (CARD, PAYPAL, etc.)
  - provider, last4, brand, expiryMonth, expiryYear
  - isDefault, isActive
- **Relationships**: Many-to-one: User

#### Refund
- **Purpose**: Refund records
- **Key Fields**:
  - id, orderId, paymentId, amount, reason
  - status, refundId (Stripe), processedAt
  - createdAt
- **Relationships**: Many-to-one: Order, Payment

---

### Content Management

#### BlogPost
- **Purpose**: Blog articles
- **Key Fields**:
  - id, title, slug, excerpt, content
  - featuredImage, authorId
  - categoryId, status (DRAFT, PUBLISHED)
  - metaTitle, metaDescription
  - publishedAt, createdAt, updatedAt
- **Relationships**: Many-to-one: User (author), BlogCategory

#### BlogCategory
- **Purpose**: Blog categories
- **Key Fields**: id, name, slug, description
- **Relationships**: One-to-many: BlogPosts

#### Page
- **Purpose**: Static pages (About, Terms, Privacy, etc.)
- **Key Fields**: id, title, slug, content, isPublished, createdAt, updatedAt

#### Banner
- **Purpose**: Promotional banners
- **Key Fields**:
  - id, title, image, link, position
  - isActive, startDate, endDate
  - createdAt, updatedAt

#### Coupon
- **Purpose**: Discount coupons and codes
- **Key Fields**:
  - id, code, type (PERCENTAGE, FIXED)
  - value, minPurchase, maxDiscount
  - usageLimit, usedCount
  - startDate, endDate, isActive
  - createdAt, updatedAt

---

### Analytics & Tracking

#### UserActivity
- **Purpose**: User activity logs
- **Key Fields**:
  - id, userId, action, entityType, entityId
  - ipAddress, userAgent, metadata (JSON)
  - createdAt
- **Relationships**: Many-to-one: User

#### PageView
- **Purpose**: Page view analytics
- **Key Fields**:
  - id, url, userId (nullable), sessionId
  - referrer, ipAddress, userAgent
  - createdAt
- **Relationships**: Many-to-one: User

#### SearchQuery
- **Purpose**: Search query tracking
- **Key Fields**: id, query, userId, resultsCount, createdAt
- **Relationships**: Many-to-one: User

---

### Notifications

#### Notification
- **Purpose**: User notifications
- **Key Fields**:
  - id, userId, type, title, message
  - link, isRead, readAt
  - createdAt
- **Relationships**: Many-to-one: User

---

### Settings & Configuration

#### SiteSettings
- **Purpose**: Global site settings
- **Key Fields**: id, key, value (JSON), description, updatedAt

#### TaxRate
- **Purpose**: Tax rates by region
- **Key Fields**: id, country, state, rate, isActive

---

## Indexes & Performance

### Recommended Indexes:
1. **User**: email (unique), role
2. **Product**: slug (unique), categoryId, brandId, vendorId, status, isFeatured
3. **Order**: userId, vendorId, status, paymentStatus, createdAt
4. **Category**: slug (unique), parentId
5. **Cart**: userId, sessionId
6. **Address**: userId
7. **ProductReview**: productId, userId, isApproved

---

## Data Relationships Summary

### Key Relationships:
- **User** → Orders, Addresses, Cart, Wishlist, Reviews
- **Vendor** → Products, Orders (vendor orders)
- **Product** → Category, Brand, Images, Variants, Reviews, OrderItems
- **Order** → User, Vendor, OrderItems, Addresses, Payments, Shipments
- **Category** → Products (hierarchical with parent/children)

---

## Multi-Vendor Support

The database structure fully supports multi-vendor operations:
- Products are linked to vendors
- Orders can be split by vendor
- Each vendor has their own profile and settings
- Vendor-specific analytics and reporting
- Commission tracking per vendor

---

## Scalability Considerations

1. **Soft Deletes**: Consider soft deletes for Products, Orders (for audit trail)
2. **Archiving**: Archive old orders after retention period
3. **Partitioning**: Consider partitioning Orders table by date for large datasets
4. **Caching**: Cache frequently accessed data (categories, brands, site settings)
5. **Search**: Consider full-text search indexes for Products, BlogPosts

---

## Security Considerations

1. **Password Hashing**: Use bcrypt/argon2 for password storage
2. **Sensitive Data**: Encrypt payment information, personal data
3. **Access Control**: Role-based access control (RBAC) via User.role
4. **Audit Logs**: Track all admin actions via UserActivity
5. **Rate Limiting**: Track and limit API requests per user

---

## Migration Strategy

1. **Phase 1**: Core tables (User, Product, Category, Order)
2. **Phase 2**: Shopping features (Cart, Wishlist)
3. **Phase 3**: Multi-vendor support (Vendor, VendorSettings)
4. **Phase 4**: Advanced features (Analytics, Notifications)
5. **Phase 5**: Content management (Blog, Pages)

---

## Notes

- All monetary values stored as Decimal for precision
- Timestamps use DateTime with timezone support
- JSON fields used for flexible data (attributes, settings, metadata)
- UUIDs or CUIDs recommended for IDs (better than auto-increment for distributed systems)
- Consider using Prisma's enum types for status fields

---

**Last Updated**: 2024
**Version**: 1.0
**Based on**: Ekka Ecommerce Template Analysis
