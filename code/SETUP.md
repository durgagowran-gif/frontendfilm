# Setup and Verification Guide

## Quick Start

1. **Install Dependencies**:
   ```bash
   cd code
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm start
   # or
   npm run dev
   ```

3. **Access Application**:
   - Open http://localhost:4200
   - Login with demo credentials (any name and email)
   - Select Customer or Staff role

## Project Structure Overview

### Core Application Files
- `src/main.ts` - Application bootstrap
- `src/index.html` - HTML entry point
- `src/styles.scss` - Global styles
- `src/app/app.module.ts` - Root module with all Material imports
- `src/app/app-routing.module.ts` - Application routing with lazy loading
- `src/app/app.component.*` - Root component with toolbar and sidebar

### Services
- `src/app/services/api.service.ts` - Backend API communication
- `src/app/services/role.service.ts` - User role management (localStorage)
- `src/app/services/cart.service.ts` - Frontend shopping cart (localStorage)

### Core Functionality
- `src/app/models/index.ts` - All TypeScript interfaces and models
- `src/app/guards/role.guard.ts` - Route protection based on role
- `src/app/directives/has-role.directive.ts` - Role-based visibility control

### Authentication
- `src/app/components/login/login.component.*` - Login with role selection

### Customer Features
- `src/app/features/customer/films/` - Browse films with filters
- `src/app/features/customer/film-detail/` - Film details page
- `src/app/features/customer/cart/` - Shopping cart management
- `src/app/features/customer/rentals/` - Rental history
- `src/app/features/customer/payment/` - Payment processing

### Staff Features
- `src/app/features/staff/films-manage/` - Film CRUD operations
- `src/app/features/staff/inventory/` - Inventory management
- `src/app/features/staff/rentals-manage/` - Rental management
- `src/app/features/staff/payment-manage/` - Payment analytics
- `src/app/features/staff/customers-manage/` - Customer management

### Configuration Files
- `angular.json` - Angular build configuration
- `tsconfig.json` - TypeScript configuration
- `tsconfig.app.json` - App-specific TypeScript config
- `tsconfig.spec.json` - Test TypeScript configuration
- `proxy.conf.json` - Development proxy to backend
- `package.json` - Dependencies and scripts
- `.editorconfig` - Editor formatting standards
- `.gitignore` - Git ignore patterns

## Features Implemented

### ✅ Authentication & Authorization
- [x] Login page with Customer/Staff tabs
- [x] Role selection interface
- [x] localStorage-based role persistence
- [x] Role-based route guards
- [x] Role-based visibility directives (*appHasRole)

### ✅ Customer Features
- [x] Browse all films with search
- [x] Filter films by language, price, release year
- [x] View detailed film information with actors and categories
- [x] Shopping cart (frontend only, localStorage)
- [x] Add/remove items from cart
- [x] Checkout (creates rentals via API)
- [x] View rental history
- [x] Make payments

### ✅ Staff Features
- [x] Create, read, delete films
- [x] Manage inventory (add stock)
- [x] View and update rentals
- [x] View payment history
- [x] Create customer accounts

### ✅ UI/UX
- [x] Material Design components
- [x] Responsive design (mobile, tablet, desktop)
- [x] Sidebar navigation with role-based menus
- [x] Loading spinners and error messages
- [x] Success notifications via snack bars
- [x] Form validation
- [x] Styled data tables

## Key Technologies

- **Angular 16+** - Web framework
- **Angular Material** - UI component library
- **RxJS** - Reactive programming
- **TypeScript** - Type-safe JavaScript
- **SCSS** - Advanced styling

## Backend API Requirements

The backend should provide these endpoints:

### Films
- GET `/api/films` - Get all films
- GET `/api/films/{id}` - Get film by ID
- POST `/api/films/post` - Create film
- PUT `/api/films/{id}` - Update film
- DELETE `/api/films/{id}` - Delete film

### Actors
- GET `/api/actors/lastname/{ln}` - Search by last name
- GET `/api/actors/firstname/{fn}` - Search by first name
- GET `/api/actors/toptenbyfilmcount` - Top 10 actors
- POST `/api/actors/post` - Create actor
- PUT `/api/actors/{id}/film` - Assign films

### Customers
- POST `/api/customers/post` - Create customer
- GET `/api/customers/lastname/{lastName}` - Search by last name
- GET `/api/customers/firstname/{firstName}` - Search by first name
- GET `/api/customers/email/{email}` - Search by email
- GET `/api/customers/active` - Get active customers
- GET `/api/customers/inactive` - Get inactive customers
- PUT `/api/customers/update/{id}/firstname` - Update first name
- PUT `/api/customers/update/{id}/lastname` - Update last name
- PUT `/api/customers/updateemail/{id}` - Update email
- PUT `/api/customers/updatephone/{id}` - Update phone

### Rentals
- POST `/api/rentals/add` - Create rental
- GET `/api/rentals/customer/{id}` - Get rentals by customer
- GET `/api/rentals/toptenfilms` - Top 10 films
- GET `/api/rentals/toptenfilms/store/{id}` - Top 10 by store
- GET `/api/rentals/due/store/{id}` - Pending returns
- POST `/api/rentals/update/returndate/{id}` - Update return date

### Payments
- PUT `/api/payment/add` - Create payment
- GET `/api/payment/revenue/datewise` - Revenue by date
- GET `/api/payment/revenue/datewise/store/{id}` - Revenue by store
- GET `/api/payment/revenue/filmwise` - Revenue by film
- GET `/api/payment/revenue/film/{id}` - Revenue by film/store
- GET `/api/payment/revenue/films/store/{id}` - Films revenue by store

### Inventory
- POST `/api/inventory/add` - Add inventory
- GET `/api/inventory/films` - Get all inventories
- GET `/api/inventory/store/{id}` - Get by store
- GET `/api/inventory/film/{id}` - Get by film
- GET `/api/inventory/film/{filmId}/store/{storeId}` - Get specific

### Categories
- GET `/api/categories` - Get all categories

### Languages
- GET `/api/languages` - Get all languages

### Stores
- GET `/api/stores` - Get all stores
- GET `/api/stores/{id}` - Get store by ID
- POST `/api/stores/post` - Create store
- PUT `/api/stores/{id}` - Update store

### Staff
- GET `/api/staff` - Get all staff
- GET `/api/staff/{id}` - Get staff by ID
- GET `/api/staff/store/{storeId}` - Get by store
- POST `/api/staff/post` - Create staff
- PUT `/api/staff/{id}` - Update staff

## Development Tips

### Adding a New Feature
1. Create feature module in `src/app/features/[role]/[feature]/`
2. Add routing to `app-routing.module.ts`
3. Use lazy loading with `loadChildren`
4. Import necessary Material modules in feature module
5. Use RoleGuard for protection

### Adding a New Component
1. Create component files (`.ts`, `.html`, `.scss`)
2. Declare in feature module
3. Use Material components for consistency
4. Follow existing naming conventions

### Styling Best Practices
- Use SCSS variables and mixins
- Follow Material Design colors
- Implement responsive design with media queries
- Use CSS Grid and Flexbox for layout
- Apply consistent spacing and typography

### API Communication
- All API calls through `ApiService`
- Use RxJS operators (map, filter, switchMap, etc.)
- Handle errors with snackBar notifications
- Use async pipe in templates for observables

## Troubleshooting

### Backend Connection Fails
- Check backend is running on correct port
- Verify CORS is enabled on backend
- Check proxy configuration in `proxy.conf.json`

### Build Errors
- Delete `node_modules` folder
- Clear npm cache: `npm cache clean --force`
- Run `npm install` again

### Module Not Found
- Ensure feature module is properly declared
- Check routing configuration
- Verify module imports are correct

### Styles Not Applied
- Clear browser cache
- Restart development server
- Check SCSS syntax
- Verify Material theme is imported

## Performance Optimization

1. **Lazy Loading**: Feature modules are lazy-loaded by default
2. **OnPush Detection**: Consider adding in high-traffic components
3. **Unsubscribe**: Use async pipe or takeUntil operator
4. **Change Detection**: Use pure pipes when possible
5. **Bundle Size**: Angular CLI automatically optimizes

## Browser Testing

Tested and compatible with:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Security Notes

⚠️ **IMPORTANT**: This is a demo application. In production:
- Implement proper authentication (JWT, OAuth)
- Use secure HTTP-only cookies
- Validate all inputs on server
- Implement CSRF protection
- Use HTTPS everywhere
- Sanitize all user inputs
- Never store sensitive data in localStorage

## Next Steps

1. Install dependencies: `npm install`
2. Start development server: `npm start`
3. Open http://localhost:4200
4. Test with demo credentials
5. Connect to real backend API
6. Customize as needed

## Support & Documentation

- Angular: https://angular.io
- Material: https://material.angular.io
- RxJS: https://rxjs.dev
- TypeScript: https://www.typescriptlang.org
