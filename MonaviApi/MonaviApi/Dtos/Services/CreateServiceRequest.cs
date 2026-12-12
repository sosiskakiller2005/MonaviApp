namespace MonaviApi.Dtos.Services
{
    public record CreateServiceRequest(string Name, int SubcategoryId, int Length, decimal Price, string Description);

}
