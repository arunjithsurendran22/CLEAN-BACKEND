## About this project

Aramsol is primarily an e-commerce platform that operates on a direct selling model.

Apart from purchasing products from the platform, users can also earn money through a referral program, viewing ads, and even from their own purchases.

The platform offers different distributor packages to help users earn money, though some packages require a payment to activate. 

## Customer Application Features

### **User Management System**

- **Sign In / Sign Out**
    - Secure authentication and authorization
- **Profile Management**
    - Edit personal information (name, email, address, etc.)
    - Manage preferences and settings
    - Upload and update profile picture

### Dashboard

- Display a promotional banner.
- List some product categories.
- Show a larger banner for key promotions or highlights.
- Highlight certain categories with some product insights.
- Provide access to all categories, allowing users to navigate to all products from the dashboard.
- Enable navigation to the Ad World (Ad and Earn feature) from the dashboard.
- There should be good access to other feature rom dashboard.

### E-commerce System

- **Product and Category Management**
    - Users should be able to view products and categories added by the admin.
    - Users should be able to add products to their cart, enter their address, and place orders. Please refer to the process on any popular e-commerce platform for more details.
    - Razorpay is the preferred payment platform as per client requirements.
- **Order Management System**
    - Users should be able to view the list of their placed orders.
    - Display order details such as delivery date, order amount, order items with titles, and the price of each item. Refer to other platforms for a detailed layout.
- P**romotions and Offers Management**
    - Display banner promotions on the dashboard.
    - Include a field for users to enter offer codes when placing an order.

### Advertisement Management System (Ad World)

- A certain number of ads will be allocated to users daily based on their membership level.
- Users should be able to see how many ads they have watched and how many are pending. This can be displayed using a progress bar.
- If the ad is interrupted or not fully watched, it should not be counted towards the daily allocation.

### Wallet Management System

- **Redeem Money**
    - Redeem funds to bank accounts or other payment methods
    - Track wallet balance and transaction history
    - Display PV count

### Distributor Package Management System (Membership)

- Initially, when a user creates an account, they will be assigned the status of an individual member.
- There should be different views for each membership level. For example, Crown Members should have a distinct experience compared to individual members, reflecting their elevated status.
- **Purchase Packages**
    - View available distributor packages
- **Ad Revenue Activation**
    - Activate and manage ad revenue streams
- **Referral Revenue and Benefits Activation**
    - Track referral activities and earnings
    - Activate and manage referral benefits

### Referral User Management

- Each user should have a unique referral ID.
- List all users referred by the active user.
    - Display basic details such as Name, Profile Picture, and User ID.
    - Include the user's PV (Purchase Value) count with these details, as many calculations are based on PV. This helps users understand if they are eligible for performance bonuses.

### Support System

- **Ticket Management**
    - Create and manage support tickets
    - Track ticket status and responses
- **Support via Ticket, Email, and Direct Call**
    - Provide multiple support channels

## Admin Features

- **Customer Management System**
    - List all customers with various filter options:
        - Membership filter (Crown, Diamond, etc.)
        - Filter Ceiling Achievers based on membership
    - Customer details page:
        - Display basic details and pathway to achieve the ceiling
        - Show transaction history
        - Display wallet balance and related information
- **Support Management System**
    - List all tickets with filter options such as date range, ticket ID, and status (closed or open)
    - Close tickets and chat with customers regarding their tickets
- **E-commerce Management System**
    - **Product and Category Management**
        - Add, edit, and delete products and categories
        - Organize products into categories and subcategories
    - **Order Management System**
        - Manage and track orders
        - Monitor order status and updates
    - **Stock Management System**
        - Track and manage inventory levels
        - Update stock quantities
- **Platform Revenue Management System**
    - List all transactions with filter options such as date range and customer ID
- **Advertisement Management System**
    - List, add, update, and delete advertisements