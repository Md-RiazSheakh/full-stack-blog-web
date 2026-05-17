# Blog App

Simple full-stack blog application with separate `backend` (Express + MongoDB) and `frontend` (Vite + React) folders.

## Prerequisites
- Node.js (16+ recommended)
- MongoDB instance (local or cloud)

## Setup
1. Install backend dependencies

```bash
cd backend
npm install
```

2. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## Running

- Start backend (uses `nodemon`):

```bash
cd backend
npm start
```

- Start frontend dev server:

```bash
cd frontend
npm run dev
```

## Build (frontend)

```bash
cd frontend
npm run build
```

## Notes
- Backend main file: `server.js` in the `backend` folder.
- Frontend uses Vite and React entry in `frontend/src`.
- Configure environment variables (e.g., MongoDB URI, JWT secret, Cloudinary) via `.env` files in `backend` and `frontend` as needed.

## Authentication API

### User Register
`POST /user/register`

**Request:**
- Multipart form-data
- Fields:
  - image
  - email
  - userName
  - password

**Response:**
```json
{
  "msg": "User registered successfully",
  "user": {
    "_id": "123",
    "email": "john@example.com",
    "userName": "John"
  }
}
```

---

### User Login
`POST /user/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

**Response:**
```json
{
  "msg": "Login successful",
  "user": {
    "_id": "123",
    "email": "john@example.com",
    "userName": "John",
    "imageUrl": "image-url"
  }
}
```

**Cookies Set:**
- token
- userName
- imageUrl

---

### User Logout
`GET /user/logout`

**Response:**
```json
{
  "msg": "Logout successful"
}
```

---

## Admin Authentication API

### Admin Register
`POST /admin/register`

**Response:**
```json
{
  "msg": "Admin registered successfully",
  "admin": {
    "_id": "123",
    "email": "admin@example.com",
    "userName": "Admin"
  }
}
```

**Cookie Set:**
- token

---

### Admin Login
`POST /admin/login`

**Body:**
```json
{
  "email": "admin@example.com",
  "password": "123456"
}
```

**Response:**
```json
{
  "msg": "Login successful",
  "admin": {
    "_id": "123",
    "email": "admin@example.com",
    "userName": "Admin"
  }
}
```

**Cookie Set:**
- token

---

### Admin Logout
`GET /admin/logout`

**Response:**
```json
{
  "msg": "Logout successful"
}
```

## Contact API

### Submit Contact
`POST /contact-post`

**Body:**
```json
{
  "name": "John",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "Hello"
}
```

**Response:**
```json
{
  "msg": "Contact submitted",
  "contact": {}
}
```

---

### Get All Contacts
`GET /contact`

**Response:**
```json
{
  "msg": "Contact list",
  "contact": []
}
```

---

### Delete Contact
`DELETE /contact-delete/:id`

**Response:**
```json
{
  "msg": "Contact deleted",
  "contact": {}
}
```

## Comments API

### Get All Comments
`GET /comment`

**Response:**
```json
{
  "msg": "Comments fetched successfully",
  "comment": []
}
```

---

### Get Comment Count
`GET /comment-count`

**Response:**
```json
{
  "msg": "Comment count",
  "count": 10
}
```

---

### Get Comments by Blog ID
`GET /comment/:id`

**Description:**
Returns a blog with populated comments.

**Response:**
```json
{
  "msg": "Comments fetched successfully",
  "comment": {}
}
```

---

### Create Comment
`POST /comment-post`

**Authentication Required:**
- User token cookie (`userMiddleware`)

**Body:**
```json
{
  "commentText": "Nice blog!",
  "blogId": "blog_id"
}
```

**Response:**
```json
{
  "msg": "Comment created successfully",
  "comment": {}
}
```

---

### Delete Comment
`DELETE /comment-delete/:id`

**Authentication Required:**
- User token cookie

**Response:**
```json
{
  "msg": "Comment deleted successfully",
  "comment": {}
}
```

## Categories API

### Create Category
`POST /create-category`

**Authentication Required:**
- Admin token

**Request:**
- Multipart form-data
- Supports image upload

**Response:**
```json
{
  "msg": "Category created successfully",
  "category": {}
}
```

---

### Get All Categories
`GET /get-category`

**Response:**
```json
{
  "msg": "Categories fetched successfully",
  "category": []
}
```

---

### Get Single Category
`GET /get-category/:id`

**Response:**
```json
{
  "msg": "Category fetched successfully",
  "category": {}
}
```

---

### Delete Category
`DELETE /delete-category/:id`

**Authentication Required:**
- Admin token

**Response:**
```json
{
  "msg": "Category deleted successfully",
  "category": {}
}
```

---

### Update Category
`PUT /update-category/:id`

**Authentication Required:**
- Admin token

**Request:**
- Supports image upload

**Response:**
```json
{
  "msg": "Category updated successfully",
  "category": {}
}
```

---

### Get Category Count
`GET /get-category-count`

**Response:**
```json
{
  "msg": "Category count",
  "count": 10
}
```

---

### Get Latest Categories
`GET /get-category-latest`

**Description:**
Returns latest 2 categories.

**Response:**
```json
{
  "msg": "Latest categories fetched",
  "latest": []
}
```

## Blogs API

### Create Blog
`POST /create-blog`

**Authentication Required:**
- Admin token

**Request:**
- Multipart form-data
- Fields:
  - title
  - description
  - category
  - image

**Response:**
```json
{
  "msg": "Blog created successfully",
  "blog": {}
}
```

---

### Get All Blogs
`GET /get-blog`

**Description:**
Returns all blogs with populated category.

**Response:**
```json
{
  "msg": "Blogs fetched successfully",
  "blog": []
}
```

---

### Get Blog Count
`GET /get-blog-count`

**Response:**
```json
{
  "msg": "Blog count",
  "count": 10
}
```

---

### Get Latest Blogs
`GET /get-blog-latest`

**Description:**
Returns latest 2 blogs.

**Response:**
```json
{
  "msg": "Latest blogs fetched",
  "latest": []
}
```

---

### Get Single Blog
`GET /get-blog/:id`

**Description:**
Returns blog with populated category and comments.

**Response:**
```json
{
  "msg": "Blog fetched successfully",
  "blog": {}
}
```

---

### Delete Blog
`DELETE /delete-blog/:id`

**Authentication Required:**
- Admin token

**Response:**
```json
{
  "msg": "Blog deleted successfully",
  "blog": {}
}
```

---

### Update Blog
`PUT /update-blog/:id`

**Authentication Required:**
- Admin token

**Request:**
- Supports image replacement

**Response:**
```json
{
  "msg": "Blog updated successfully",
  "blog": {}
}
```

---

### Blog Count
`GET /blog-count`

**Response:**
```json
{
  "msg": "Blog count",
  "count": 10
}
```

---

### Top Blogs
`GET /top-blog`

**Description:**
Returns last 5 recent blogs.

**Response:**
```json
{
  "msg": "Top blogs fetched",
  "blog": []
}
```

---

### Get Blogs by Category
`GET /category-blog/:category`

**Description:**
Filter blogs by category ID or category name.

**Response:**
```json
{
  "msg": "Blogs fetched successfully",
  "blogs": []
}
```

---

### Get Latest N Blogs
`GET /latest-blog/:n`

**Description:**
Returns latest N blogs.

**Response:**
```json
{
  "msg": "Latest blogs fetched",
  "blogs": []
}
```

---

### Like / Unlike Blog
`POST /blog-like`

**Authentication Required:**
- User token cookie (`userMiddleware`)

**Body:**
```json
{
  "blog": "blog_id"
}
```

**Response (Like):**
```json
{
  "msg": "blog liked",
  "like": {}
}
```

**Response (Unlike):**
```json
{
  "msg": "unlike blog post"
}
```

---

### Get Other Blogs
`GET /other-blog/:id`

**Description:**
Returns blogs excluding the provided blog ID.

**Response:**
```json
{
  "msg": "Blog fetched successfully",
  "OtherBlog": []
}
```

## Authentication & Cookie Notes

### Admin Protected Routes
- Protected routes use `authMiddleware.authMiddleware`
- Requires a valid admin token cookie
- Token cookie is set automatically after admin login

---

### User Protected Routes
- User actions such as:
  - Comments
  - Likes
- Use `userMiddleware.userMiddleware`
- Requires a valid user token cookie
- Token cookie is set automatically after user login

---

### Multipart Form Data
Many create/update endpoints expect `multipart/form-data`.

**Image field:**
```javascript
req.files.imageUrl
```

Examples:
- Create Blog
- Update Blog
- Create Category
- Update Category
- User Register

## License
This project has no license specified.