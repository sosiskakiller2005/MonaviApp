namespace MonaviApi.Models
{
    public class Service
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int SubcategoryId { get; set; }
        public int Length { get; set; }
        public decimal Price { get; set; }
        public string Description { get; set; }
    }
}
