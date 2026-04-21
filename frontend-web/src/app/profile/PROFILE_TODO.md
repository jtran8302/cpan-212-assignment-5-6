# Christian — Own Profile View & Edit

Your job: make profile view and edit pages complete with validation and feedback.

## Frontend files to edit:

1. frontend-web/src/app/profile/page.tsx
   - add "Edit Profile" button linking to /profile/edit
   - make sure all fields from spec are displayed:
     username, full name, email, phone, roles, account status, user type, city, country
   - (the suspend button is jayden's job — dont add it)

2. frontend-web/src/app/profile/edit/page.tsx
   - add try/catch around the apiRequest for error handling
   - if error, show error message on the page (use a state variable)
   - on success, show a brief success message before redirecting to /profile

3. frontend-web/src/components/forms/ProfileForm.tsx
   - add input validation before submitting:
     - firstName and lastName required (cant be empty)
     - email required and must include @ and .
   - add error state and display error messages below each invalid field
   - clear field error when user starts typing in that field

## Backend files to edit:

4. backend-api/src/validators/profileValidator.js
   - optionally make validation stricter (e.g. firstName notEmpty instead of optional)

5. backend-api/src/services/profileService.js
   - in updateOwnProfile, strip dangerous fields before saving:
     delete updates.roles / delete updates.accountStatus / delete updates.username / delete updates.passwordHash
   - this prevents someone from sneaking in role changes through the profile edit endpoint

DO NOT touch: authMiddleware, roleMiddleware, admin routes, rbac routes, account-status, userAdminController.
