using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MonaviApi.Data;
using MonaviApi.Dtos.Categories;
using MonaviApi.Models;

namespace MonaviApi.Services
{
    public class CategoryService(DataContext context)
    {
        public async Task<GetCategoriesResponse> GetCategoriesAsync()
        {
            List<CategoryDto> categories = await context.Categories.Select(c => new CategoryDto(c.Id, c.Name)).ToListAsync();
            return new GetCategoriesResponse(categories);
        }

        public async Task<bool?> DeleteCategoryAsync(int id)
        {
            var category = await context.Categories.FindAsync(id);
            if (category is null)
            {
                return null;
            }
            context.Categories.Remove(category);
            await context.SaveChangesAsync();
            return true;
        }

        public async Task<bool?> UpdateCategoyAsync(int id, CategoryDto categoryDto)
        {
            var category = await context.Categories.FindAsync(id);
            if (category is null)
            {
                return null;
            }
            category.Name = categoryDto.Name;
            await context.SaveChangesAsync();
            return true;
        }
        public async Task<ActionResult<CreateCategoryRequest?>> CreateCategoryAsync(CreateCategoryRequest request)
        {
            if (request is null)
            {
                return null;
            }
            Category newCategory = new Category
            {
                Name = request.Name
            };
            context.Categories.Add(newCategory);
            await context.SaveChangesAsync();
            return new CreateCategoryRequest(request.Name);
        }
    }
}
