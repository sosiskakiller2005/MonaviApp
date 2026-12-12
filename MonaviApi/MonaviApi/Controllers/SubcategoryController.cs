using Microsoft.AspNetCore.Mvc;
using MonaviApi.Dtos.Categories;
using MonaviApi.Dtos.Subcategories;
using MonaviApi.Services;

namespace MonaviApi.Controllers
{
    [Microsoft.AspNetCore.Mvc.Route("api/[controller]")]
    [ApiController]
    public class SubcategoryController(SubcategoryService service) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<GetSubcategoriesResponse>> GetSubcategories()
            => Ok(await service.GetSubcategoriesAsync());

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteSubcategory(int id)
        {
            var result = await service.DeleteSubcategoryAsync(id);
            if (result is null)
            {
                return NotFound("Выбранная категория не найдена");
            }
            return Ok("Категория успешно удалена");
        }

        [HttpPost]
        public async Task<ActionResult> CreateSubcategory(CreateSubcategoryRequest request)
        {
            var category = await service.CreateSubcategoryAsync(request);
            return StatusCode(StatusCodes.Status201Created, category);
        }
    }
}
