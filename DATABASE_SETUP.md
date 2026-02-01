# PostgreSQL Database Setup for Art Shop

## Prerequisites

1. **PostgreSQL** installed on your local machine
2. **pgAdmin 4** for database management
3. **Node.js** and **npm** installed

## Database Setup

### 1. Create Database

Using pgAdmin 4 or psql command line:

```sql
CREATE DATABASE art_shop_db;
CREATE USER art_shop_user WITH ENCRYPTED PASSWORD 'your_password_here';
GRANT ALL PRIVILEGES ON DATABASE art_shop_db TO art_shop_user;
```

### 2. Update Environment Variables

Update the `.env` file with your database credentials:

```env
DATABASE_URL="postgresql://art_shop_user:your_password_here@localhost:5432/art_shop_db?schema=public"
```

### 3. Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This will:
- Create the database tables based on your schema
- Generate Prisma client

### 4. Seed Database (Optional)

Create a seed script to add initial data:

```bash
npx prisma db seed
```

## Database Schema

### Tables Created:

1. **users** - User management with roles
2. **projects** - Project/artwork management
3. **media** - File storage for art media
4. **comments** - User comments on projects

### User Roles:
- `ADMIN` - Full system access
- `ARTIST` - Can create and manage projects
- `CUSTOMER` - Can view and comment
- `GUEST` - Read-only access

### Project Categories:
- `FULL_STACK`, `SAAS`, `MOBILE_APP`, `DASHBOARD`
- `WEB_APP`, `CMS`, `DIGITAL_ART`, `PHOTOGRAPHY`, `DESIGN`

### Media Types:
- `IMAGE`, `VIDEO`, `DOCUMENT`

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `GET /api/projects?published=true` - Get published projects
- `GET /api/projects?featured=true` - Get featured projects

### Media
- `GET /api/media` - Get all media files
- `POST /api/media` - Upload new media file
- `GET /api/media?projectId=xxx` - Get media for specific project

### Users
- `GET /api/users` - Get all users (admin only)
- `POST /api/users` - Create new user

## File Upload Configuration

Media files are stored in `public/uploads/` directory with the following structure:
- Original filename preserved with timestamp prefix
- Database stores file metadata and path
- Support for images, videos, and documents

## Next Steps

1. **Set up Authentication**: Implement NextAuth.js for user authentication
2. **Create Admin Dashboard**: Build interface for content management
3. **Add File Validation**: Implement server-side file type and size validation
4. **Set up CDN**: Configure cloud storage for production deployment

## Testing the Integration

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Access the application at `http://localhost:3000`

3. Test API endpoints using tools like Postman or curl:

   ```bash
   # Get all published projects
   curl http://localhost:3000/api/projects?published=true

   # Create a new user
   curl -X POST http://localhost:3000/api/users \
   -H "Content-Type: application/json" \
   -d '{"email":"test@example.com","username":"testuser","password":"password123"}'
   ```

## Troubleshooting

### Common Issues:

1. **Database Connection Error**
   - Check if PostgreSQL is running
   - Verify database credentials in `.env`
   - Ensure database exists

2. **Migration Errors**
   - Drop and recreate database: `DROP DATABASE art_shop_db; CREATE DATABASE art_shop_db;`
   - Run migrations again: `npx prisma migrate dev`

3. **File Upload Issues**
   - Check `public/uploads/` directory permissions
   - Verify disk space
   - Check file size limits in Next.js config

## Production Deployment

For production deployment:
1. Use environment-specific database URL
2. Set up cloud storage (AWS S3, Cloudinary) for media files
3. Configure proper database backups
4. Set up monitoring and logging
