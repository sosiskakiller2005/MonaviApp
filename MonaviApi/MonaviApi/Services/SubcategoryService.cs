using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MonaviApi.Data;
using MonaviApi.Dtos.Subcategories;
using MonaviApi.Models;

namespace MonaviApi.Services
{
    public class SubcategoryService(DataContext context)
    {
        public async Task<GetSubcategoriesResponse> GetSubcategoriesAsync()
        {
            List<SubcategoryDto> subCategories = await (
                from subcategory in context.Subcategories
                join category in context.Categories
                    on subcategory.CategoryId equals category.Id
                select new SubcategoryDto(
                    subcategory.Id,
                    subcategory.Name,
                    category.Name
                )
            ).ToListAsync();

            return new GetSubcategoriesResponse(subCategories);
        }
        public async Task<bool?> DeleteSubcategoryAsync(int id)
        {
            var subCategory = await context.Subcategories.FindAsync(id);
            if (subCategory is null)
            {
                return null;
            }
            context.Subcategories.Remove(subCategory);
            await context.SaveChangesAsync();
            return true;
        }
        public async Task<bool?> UpdateSubcategoyAsync(int id, SubcategoryDto SubcategoryDto)
        {
            var subCategory = await context.Subcategories.FindAsync(id);
            if (subCategory is null)
            {
                return null;
            }
            subCategory.Name = SubcategoryDto.Name;
            await context.SaveChangesAsync();
            return true;
        }
        public async Task<ActionResult<CreateSubcategoryRequest?>> CreateSubcategoryAsync(CreateSubcategoryRequest request)
        {
            if (request is null)
            {
                return null;
            }
            Subcategory newSubcategory = new Subcategory
            {
                Name = request.Name,
                CategoryId = request.CategoryId
            };
            context.Subcategories.Add(newSubcategory);
            await context.SaveChangesAsync();
            return new CreateSubcategoryRequest(request.Name, request.CategoryId);
        }
    }
}
