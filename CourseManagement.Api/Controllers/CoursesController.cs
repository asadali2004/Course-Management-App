using CourseManagement.Api.Data;
using CourseManagement.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;

namespace CourseManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CoursesController : ControllerBase
{
    private readonly ApplicationDbContext _dbContext;

    public CoursesController(ApplicationDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Course>>> GetAll()
    {
        var courses = await _dbContext.Courses
            .OrderBy(c => c.Id)
            .ToListAsync();

        return Ok(courses);
    }

    [HttpPost]
    public async Task<ActionResult<Course>> Add(CreateCourseRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title) ||
            string.IsNullOrWhiteSpace(request.Instructor) ||
            string.IsNullOrWhiteSpace(request.Duration))
        {
            return BadRequest("Title, Instructor and Duration are required.");
        }

        var course = new Course
        {
            Title = request.Title.Trim(),
            Instructor = request.Instructor.Trim(),
            Duration = request.Duration.Trim()
        };

        _dbContext.Courses.Add(course);
        await _dbContext.SaveChangesAsync();

        return CreatedAtAction(nameof(GetAll), new { id = course.Id }, course);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var course = await _dbContext.Courses.FirstOrDefaultAsync(c => c.Id == id);
        if (course is null)
        {
            return NotFound();
        }

        _dbContext.Courses.Remove(course);
        await _dbContext.SaveChangesAsync();

        return NoContent();
    }
}