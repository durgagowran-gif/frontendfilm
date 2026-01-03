# Film Rental Store - Angular Frontend

A complete Angular 16+ frontend for a Film Rental Store with Material UI. This application integrates with a Spring Boot backend API.

## Features

### Customer Features
- **Browse Films**: View all films with filters (language, price, year, etc.)
- **Film Details**: View detailed information about each film including actors and categories
- **Shopping Cart**: Frontend-only cart management with persistent storage
- **Rentals**: View rental history
- **Payments**: Make and track payments

### Staff Features
- **Manage Films**: Create, read, and delete films
- **Inventory Management**: Manage film stock across stores
- **Manage Rentals**: View and update rental information
- **Manage Payments**: View payment history and revenue analytics
- **Manage Customers**: Create and manage customer accounts

## Technology Stack

- **Framework**: Angular 16+
- **UI**: Angular Material
- **HTTP**: HttpClientModule
- **Routing**: Angular Router with Lazy Loading
- **Forms**: Reactive Forms
- **State Management**: RxJS Observables
- **Styling**: SCSS

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── login/               # Login component with role selection
│   ├── directives/
│   │   └── has-role.directive.ts # Role-based visibility directive
│   ├── guards/
│   │   └── role.guard.ts        # Role-based route guard
│   ├── services/
│   │   ├── api.service.ts       # Backend API communication
│   │   ├── role.service.ts      # Role management (localStorage)
│   │   └── cart.service.ts      # Shopping cart (frontend only)
│   ├── features/
│   │   ├── customer/
│   │   │   ├── films/           # Browse films
│   │   │   ├── film-detail/     # Film details
│   │   │   ├── cart/            # Shopping cart
│   │   │   ├── rentals/         # Rental history
│   │   │   └── payment/         # Payment management
│   │   └── staff/
│   │       ├── films-manage/    # Film CRUD
│   │       ├── inventory/       # Inventory management
│   │       ├── rentals-manage/  # Rental management
│   │       ├── payment-manage/  # Payment analytics
│   │       └── customers-manage/# Customer management
│   ├── models/                  # TypeScript interfaces
│   ├── app.module.ts            # Root module
│   ├── app-routing.module.ts    # Routing configuration
│   ├── app.component.ts         # Root component
│   └── styles.scss              # Global styles
├── index.html                   # HTML entry point
├── main.ts                      # Application bootstrap
└── styles.scss                  # Global styling
```

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm
- Angular CLI 16+

### Installation

1. **Navigate to project directory**:
   ```bash
   cd code
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Configuration

1. **Backend API Configuration**:
   - Update the API base URL in `src/app/services/api.service.ts` if needed
   - The default proxy target is `http://localhost:8080`

2. **Proxy Configuration** (optional):
   - Edit `proxy.conf.json` to point to your backend server:
   ```json
   {
     "/api": {
       "target": "http://localhost:8080",
       "secure": false,
       "changeOrigin": true
     }
   }
   ```

### Development Server

1. **Start the development server**:
   ```bash
   npm run dev
   # or
   npm start
   ```

2. **Access the application**:
   - Open http://localhost:4200 in your browser
   - The app will automatically reload on code changes

### Building for Production

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Build output**:
   - Production files will be in `dist/film-rental-store/`

## Usage Guide

### Login

1. **Select Role**: Choose between "Customer" or "Staff" tab
2. **Enter Credentials**: Fill in your name and email
3. **Login**: Click the login button

> **Note**: This is a demo without actual authentication. The role is stored in localStorage.

### Customer Features

#### Browse Films
- Navigate to "Browse Films" from the sidebar
- Use filters to search by language, price range, and release year
- Click "Details" to view film information
- Click "Add to Cart" to add to shopping cart

#### Shopping Cart
- Click the cart icon in the toolbar
- Review items and update quantities
- Click "Proceed to Checkout" to create a rental
- Cart data is saved in browser localStorage

#### View Rentals
- Click "Rental History" from the sidebar
- See all your past and current rentals

#### Make Payments
- Click "Payments" from the sidebar
- Enter rental ID and payment amount
- Submit to process payment

### Staff Features

#### Manage Films
- Navigate to "Manage Films"
- Fill in film details to add new films
- View all films in the table
- Delete films using the delete button

#### Manage Inventory
- Navigate to "Inventory"
- Add stock for film-store combinations
- View current inventory levels

#### Other Staff Features
- **Manage Rentals**: View all rentals and update return dates
- **Manage Payments**: View payment history and analytics
- **Manage Customers**: Create new customer accounts

## Key Services

### RoleService
Manages user authentication state and roles (stored in localStorage)
```typescript
roleService.setUser(user);        // Set logged-in user
roleService.getRole();             // Get current role
roleService.hasRole(role);         // Check if user has role
roleService.logout();              // Logout user
```

### CartService
Frontend-only shopping cart management
```typescript
cartService.addToCart(film, quantity, rentalDate, returnDate);
cartService.removeFromCart(filmId);
cartService.updateQuantity(filmId, quantity);
cartService.getCart();
cartService.getCartTotal();
cartService.clearCart();
```

### ApiService
Communicates with backend API
```typescript
apiService.getAllFilms();
apiService.createRental(rentalDto);
apiService.createPayment(paymentDto);
// ... and many more
```

## Directives

### HasRole Directive
Conditionally display content based on user role:
```html
<div *appHasRole="'CUSTOMER'">
  <!-- Only visible to customers -->
</div>

<div *appHasRole="'STAFF'">
  <!-- Only visible to staff -->
</div>
```

## Guards

### RoleGuard
Protects routes based on user role:
```typescript
{
  path: 'films',
  component: FilmsComponent,
  canActivate: [RoleGuard],
  data: { role: 'CUSTOMER' }
}
```

## Styling

- **Color Scheme**: Blue primary (#1976d2), Material theme
- **Responsive**: Mobile-first design with breakpoints at 600px and 960px
- **Material Components**: Cards, tables, forms, dialogs, and more
- **Custom Utilities**: Grid, flexbox, spacing, and text utilities

## Troubleshooting

### Backend Connection Issues
- Ensure Spring Boot backend is running on `http://localhost:8080`
- Check CORS configuration on backend
- Verify proxy settings in `proxy.conf.json`

### Build Errors
- Delete `node_modules` and `dist` directories
- Run `npm install` again
- Clear Angular cache: `ng cache clean`

### Development Server Issues
- Try `npm run dev --poll 2000` for file watch issues
- Use `ng serve --open` to automatically open browser

## Backend API Endpoints

The application expects the following API endpoints:

- `/api/films` - Film CRUD operations
- `/api/actors` - Actor management
- `/api/categories` - Category management
- `/api/languages` - Language management
- `/api/customers` - Customer management
- `/api/rentals` - Rental management
- `/api/payment` - Payment processing
- `/api/inventory` - Inventory management
- `/api/stores` - Store management
- `/api/staff` - Staff management

## Notes

- **Authentication**: Backend has no JWT/Spring Security. Role handling is frontend-only.
- **Cart**: Fully frontend implementation using localStorage
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Lazy Loading**: Feature modules are lazy-loaded for better performance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues or questions, refer to Angular documentation:
- https://angular.io/docs
- https://material.angular.io/
- https://www.builder.io/c/docs/projects
