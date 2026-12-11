using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Mvc;
using MonaviApi.Dtos.Categories;
using MonaviApi.Services;

namespace MonaviApi.Controllers
{
    [Microsoft.AspNetCore.Mvc.Route("api/[controller]")]
    [ApiController]
    public class CategoryController(CategoryService service) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<GetCategoriesResponse>> GetCategories()
            => Ok(await service.GetCategoriesAsync());

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteCategory(int id)
        {
            var result = await service.DeleteCategoryAsync(id);
            if (result is null)
            {
                return NotFound("Выбранная категория не найдена");
            }
            return Ok("Категория успешно удалена");
        }

        [HttpPost]
        public async Task<ActionResult> CreateCategory(CreateCategoryRequest request)
        {
            var category = await service.CreateCategoryAsync(request);
            return StatusCode(StatusCodes.Status201Created, category);
        }
    }
}
