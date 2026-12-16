# Umoja Community — Core Architecture Design

## 1. User Stories
1. **As a user**, I want to create a new community so that people with shared interests can connect.
2. **As a user**, I want to list all available communities so that I can explore groups to join.
3. **As a user**, I want to search communities by name so that I can quickly find a specific group.
4. **As a user**, I want to view a single community's details by ID before joining.
5. **As a community admin**, I want to manage community settings and moderate member activity.
6. **As a community member**, I want to create posts and comment on discussions inside a community.

## 2. Roles
* **Admin**: Community creator or moderator. Can edit community details, manage roles, and moderate posts/comments.
* **Member**: Standard community participant. Can view community content, publish posts, and write comments.

## 3. Entities
1. **User**
   * `id`: string
   * `name`: string
   * `email`: string
   * `createdAt`: Date
2. **Community**
   * `id`: string
   * `name`: string
   * `description`: string
   * `type`: string
   * `createdAt`: Date
3. **Membership**
   * `id`: string
   * `userId`: string
   * `communityId`: string
   * `role`: `'admin' | 'member'`
   * `joinedAt`: Date
4. **Post**
   * `id`: string
   * `communityId`: string
   * `authorId`: string
   * `title`: string
   * `content`: string
   * `createdAt`: Date
5. **Comment**
   * `id`: string
   * `postId`: string
   * `authorId`: string
   * `content`: string
   * `createdAt`: Date

## 4. API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/communities` | Retrieve all communities (supports optional `?search=` query by name) |
| `GET` | `/api/communities/:id` | Retrieve a single community by ID (returns `404` if not found) |
| `POST` | `/api/communities` | Create and return a new community |
