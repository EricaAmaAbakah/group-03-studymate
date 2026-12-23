# StudyMate Database Schema

**Database Developer:** Alvin Afoakwa  
**Role:** Designs and manages where users, study groups, and messages are stored.

## Core Tables

### 1. `users`
Stores student and admin accounts.
- `id` (PK)
- `university_email` (unique, required)
- `full_name`
- `password_hash`
- `role` (`student` or `admin`)
- `created_at`

### 2. `study_groups`
Stores study sessions created by students.
- `id` (PK)
- `course_code` (indexed for search)
- `title`
- `description`
- `session_mode` (`online` or `in-person`)
- `meeting_time`
- `venue`
- `max_members`
- `created_by` (FK → `users.id`)
- `created_at`

### 3. `group_members`
Links users to the groups they join.
- `group_id` (FK → `study_groups.id`)
- `user_id` (FK → `users.id`)
- `joined_at`
- Primary key: (`group_id`, `user_id`), so a student can only join a group once

### 4. `group_comments`
Stores comments/messages inside each study group.
- `id` (PK)
- `group_id` (FK → `study_groups.id`)
- `user_id` (FK → `users.id`)
- `body`
- `is_pinned` (true for updates like a venue or time change, shown at the top of the chat)
- `created_at`

### 5. `session_reminders`
Tracks the 1-hour pre-session reminders.
- `id` (PK)
- `group_id` (FK → `study_groups.id`)
- `user_id` (FK → `users.id`), the student being reminded
- `remind_at` (`meeting_time` minus 1 hour)
- `status` (`pending` or `sent`)
