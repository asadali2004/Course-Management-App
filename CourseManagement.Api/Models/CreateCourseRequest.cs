namespace CourseManagement.Api.Models;

public class CreateCourseRequest
{
    public string Title { get; set; } = string.Empty;
    public string Instructor { get; set; } = string.Empty;
    public string Duration { get; set; } = string.Empty;
}