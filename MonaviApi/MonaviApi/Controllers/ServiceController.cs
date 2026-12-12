using Microsoft.AspNetCore.Mvc;
using MonaviApi.Dtos.Categories;
using MonaviApi.Dtos.Services;
using MonaviApi.Services;
using ServiceProvider = MonaviApi.Services.ServiceProvider;

namespace MonaviApi.Controllers
{
    [Microsoft.AspNetCore.Mvc.Route("api/[controller]")]
    [ApiController]
    public class ServiceController(ServiceProvider service) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<GetServicesResponse>> GetServices()
            => Ok(await service.GetServicesAsync());

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteService(int id)
        {
            var result = await service.DeleteServiceAsync(id);
            if (result is null)
            {
                return NotFound("Выбранная услуга не найдена");
            }
            return Ok("услуга успешно удалена");
        }

        [HttpPost]
        public async Task<ActionResult> CreateService(CreateServiceRequest request)
        {
            var result = await service.CreateServiceAsync(request);
            return StatusCode(StatusCodes.Status201Created, result);
        }
    }
}
