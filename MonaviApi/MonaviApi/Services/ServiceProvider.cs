using Microsoft.EntityFrameworkCore;
using MonaviApi.Data;
using MonaviApi.Dtos.Categories;
using MonaviApi.Dtos.Services;
using MonaviApi.Models;

namespace MonaviApi.Services
{
    public class ServiceProvider(DataContext context)
    {
        public async Task<GetServicesResponse> GetServicesAsync()
        {
            List<ServiceDto> services = await context.Services.Select(s => new ServiceDto(s.Id, s.Name, s.SubcategoryId, s.Length, s.Price, s.Description)).ToListAsync();
            return new GetServicesResponse(services);
        }
        public async Task<bool?> DeleteServiceAsync(int id)
        {
            var service = await context.Services.FindAsync(id);
            if (service is null)
            {
                return null;
            }
            context.Services.Remove(service);
            await context.SaveChangesAsync();
            return true;
        }
        public async Task<CreateServiceRequest> CreateServiceAsync(CreateServiceRequest request)
        {
            if (request is null)
            {
                return null;
            }
            Service newService = new Service
            {
                Name = request.Name,
                SubcategoryId = request.SubcategoryId,
                Length = request.Length,
                Price = request.Price,
                Description = request.Description

            };
            context.Services.Add(newService);
            await context.SaveChangesAsync();
            return new CreateServiceRequest(request.Name, request.SubcategoryId, request.Length, request.Price, request.Description);
        }
    }
}
