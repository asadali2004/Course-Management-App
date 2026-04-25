# Course Management App

A simple full-stack Course Management System built for learning.

## Tech Stack
- Backend: ASP.NET Core Web API (.NET 10)
- Frontend: Angular 17 (Standalone Components)
- Data Access: Entity Framework Core (Code First)
- Database: SQL Server (local SQLEXPRESS)

## Features
- Display all courses
- Add a new course
- Delete a course

## Course Model
- Id
- Title
- Instructor
- Duration

## Project Structure
- `CourseManagement.Api` - Web API + EF Core migrations
- `CourseManagement.Client` - Angular 17 app using HttpClient + RxJS

## Run Locally
### 1) Start API
```bash
dotnet run --project CourseManagement.Api/CourseManagement.Api.csproj
```
API default URL: `http://localhost:5216`

### 2) Start Angular Client
```bash
npm --prefix CourseManagement.Client install
npm --prefix CourseManagement.Client start
```
Client default URL: `http://localhost:4200`

## Notes
- CORS is enabled in the API for `http://localhost:4200`.
- If database schema is not created yet, run migration update from API folder:
```bash
dotnet dotnet-ef database update
```
